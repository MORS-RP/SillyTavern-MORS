import { connectExports } from './exports.js';
import { context, KEY, library, removeFile, selection } from './library.js';
import { acceptAlternatives, acceptReply, applyPrompt, applySampling, prepare, processStored, refreshReasoning } from './bridge.js';
import { mount, report, summarize } from './panel.js';
import { renderManualControls } from './manual.js';
import { unlinkPreset } from './presets.js';
import { enableWorlds, unlinkWorld, withWorlds } from './worlds.js';
import { presetApplied, showBlocks } from './prompts.js';
import { connectTrace, refreshTraceButtons } from './trace-viewer.js';

let pending;
let awaitingSwipes;
let enabled = false;
let registered = false;
let skipBackground = false;

function cancel() {
    pending?.plan?.preset?.free();
    pending = undefined;
    awaitingSwipes?.job.plan.preset.free();
    awaitingSwipes = undefined;
}

function sameChat(job) {
    const ctx = context();
    return ctx.getCurrentChatId() === job.chatId && ctx.groupId === job.groupId && ctx.chat === job.chat;
}

async function intercept(_chat, limit, abort, type = 'normal') {
    if (!enabled) return;
    skipBackground = !['normal', 'swipe', 'regenerate', 'continue'].includes(type);
    if (skipBackground) return;
    cancel();
    const ctx = context();
    const settings = withWorlds(selection(ctx), ctx);
    if (!settings.enabled || (!settings.missing && !settings.preset && !settings.books.length)) return;
    const tail = ctx.chat.at(-1);
    const replace = type === 'continue' || type === 'swipe';
    const job = {
        chat: ctx.chat, chatId: ctx.getCurrentChatId(), groupId: ctx.groupId, settings, type,
        expected: ctx.chat.length - Number(replace),
        prefix: type === 'continue' ? tail?.mes ?? '' : '',
        reasoningPrefix: type === 'continue' ? tail?.extra?.reasoning ?? '' : '',
    };
    pending = job;
    try {
        const plan = await prepare(ctx, settings, type, limit, '', true);
        if (pending !== job || !sameChat(job)) {
            plan.preset?.free();
            abort(true);
            return;
        }
        job.plan = plan;
        summarize(plan);
        if (plan.budget?.overflowed) {
            cancel();
            abort(true);
            globalThis.toastr?.warning('Prompt too long. Check the token counts in MORS.', 'MORS');
        }
    } catch (error) {
        if (pending === job) cancel();
        abort(true);
        report(error);
    }
}

function onData(data, dryRun) {
    if (dryRun) return;
    if (skipBackground) {
        skipBackground = false;
        return;
    }
    const job = pending;
    if (!job?.plan || job.applied || !sameChat(job)) return;
    try {
        applyPrompt(data, job.plan);
        job.applied = true;
        job.multiple = data.n > 1;
        if (job.plan.preset && job.settings.sampling && !Array.isArray(data.prompt)) applySampling(data, job.plan.preset);
    } catch (error) {
        cancel();
        context().stopGeneration();
        report(error);
    }
}

function onSettings(data) {
    const job = pending;
    if (!job?.applied || !job.plan.preset || job.requested || !sameChat(job)) return;
    // ST filters the message array before this event, retaining the message objects.
    if (!data.messages?.includes(job.plan.messages[0])) return;
    job.requested = true;
    job.multiple = data.n > 1;
    if (job.settings.sampling) applySampling(data, job.plan.preset);
}

async function received(index, type) {
    const job = pending;
    if (!job?.applied || index !== job.expected || !sameChat(job) || type === 'first_message') return;
    pending = undefined;
    try {
        const message = await acceptReply(job, index);
        if (message && job.plan.turn && job.type !== 'continue' && sameChat(job)) {
            const start = (message.swipe_id ?? 0) + 1;
            if (message.swipes?.length > start) {
                // Streaming already appended the additional choices. ST saves after this event.
                await acceptAlternatives(job, message, index, start);
            } else if (job.multiple && !job.ended) {
                // Non-streaming appends them after MESSAGE_RECEIVED and saves before GENERATION_ENDED.
                awaitingSwipes = { job, message, index, start };
            }
        }
        if (sameChat(job)) summarize(job.plan);
    } catch (error) { report(error); }
    finally { if (awaitingSwipes?.job !== job) job.plan.preset?.free(); }
}

async function finishSwipes() {
    if (!awaitingSwipes) return;
    const { job, message, index, start } = awaitingSwipes;
    awaitingSwipes = undefined;
    try {
        if (sameChat(job) && await acceptAlternatives(job, message, index, start) && sameChat(job)) {
            await context().saveChat();
        }
    } finally { job.plan.preset.free(); }
}

function display(text, { messageId, isReasoning }) {
    if (!enabled || messageId < 0) return text;
    const ctx = context();
    const active = ctx.chatMetadata?.[KEY];
    const message = ctx.chat[messageId];
    const data = message?.extra?.[KEY];
    if (!active?.enabled || !active.preset || data?.preset !== active.preset) return text;
    if (isReasoning) {
        const stored = message.extra.reasoning;
        const source = ctx.powerUserSettings.trim_spaces ? stored?.trim() : stored;
        return text === source ? data.reasoningDisplay ?? text : text;
    }
    return message.mes === text ? data.display ?? text : text;
}

/** SillyTavern extension activation hook. */
export function onActivate() {
    enabled = true;
    enableWorlds(true);
    globalThis.morsPrepareGeneration = intercept;
    if (registered) {
        refreshTraceButtons();
        renderManualControls();
        document.dispatchEvent(new Event('mors-world-modes'));
        return;
    }
    registered = true;
    connectExports(() => enabled, report);
    const { eventSource, eventTypes, messageFormatter } = context();
    eventSource.on(eventTypes.OAI_PRESET_CHANGED_AFTER, () => presetApplied().catch(report));
    eventSource.on(eventTypes.APP_READY, () => { mount().catch(report); });
    eventSource.on(eventTypes.CHAT_CHANGED, cancel);
    eventSource.on(eventTypes.GENERATE_AFTER_DATA, onData);
    eventSource.on(eventTypes.CHAT_COMPLETION_SETTINGS_READY, onSettings);
    eventSource.on(eventTypes.MESSAGE_RECEIVED, received);
    eventSource.on(eventTypes.MESSAGE_SWIPED, index => {
        // ST keeps the previous extra on a new, empty swipe until a reply arrives.
        // The previous swipe already has its own copy, even if this generation stops.
        const message = context().chat[index];
        if (enabled && message?.swipes && message.swipe_id === message.swipes.length) delete message.extra?.[KEY];
    });
    eventSource.on(eventTypes.GENERATION_STOPPED, cancel);
    eventSource.on(eventTypes.GENERATION_ENDED, () => {
        // Streaming unlocks the UI just before emitting MESSAGE_RECEIVED.
        const current = pending;
        if (current) current.ended = true;
        finishSwipes().catch(report);
        setTimeout(() => { if (pending === current) cancel(); }, 0);
    });
    eventSource.on(eventTypes.MESSAGE_SENT, id => enabled && processStored(id, false).catch(report));
    eventSource.on(eventTypes.MESSAGE_EDITED, id => enabled && processStored(id, true).catch(report));
    for (const event of [eventTypes.MESSAGE_REASONING_EDITED, eventTypes.MESSAGE_REASONING_DELETED]) {
        if (event) eventSource.on(event, id => enabled && refreshReasoning(id).catch(report));
    }
    messageFormatter?.addHook(display, { stage: messageFormatter.stage.BEFORE_REGEX });
    connectTrace(() => enabled, report);
}

/** SillyTavern extension disable hook. */
export function onDisable() {
    enabled = false;
    refreshTraceButtons();
    enableWorlds(false);
    renderManualControls();
    document.dispatchEvent(new Event('mors-world-modes'));
    cancel();
    showBlocks({ enabled: false });
    context().saveSettingsDebounced();
    delete globalThis.morsPrepareGeneration;
}

/** Remove library files and settings when the user confirms SillyTavern's clean operation. */
export async function onClean() {
    cancel();
    showBlocks({ enabled: false });
    const ctx = context();
    for (const file of library()) {
        if (file.kind === 'preset') await unlinkPreset(file);
        else await unlinkWorld(file);
        await removeFile(file.id);
    }
    delete ctx.extensionSettings[KEY];
    delete ctx.chatMetadata[KEY];
    ctx.saveSettingsDebounced();
    if (ctx.getCurrentChatId()) ctx.saveMetadataDebounced();
}
