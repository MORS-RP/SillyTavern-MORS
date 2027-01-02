import { assemble, activate, commit, displayMessage, processMessage, reprocess } from './vendor/engine/index.js';
import { withWorlds } from './worlds.js';
import { KEY, context, openBooks, openPreset, selection } from './library.js';
import { carryMessageBatches, historyOf, stateInput, syncActive } from './state.js';
import { keepTraces, recordAction, recordReply, traceOptions, traceSettings } from './trace.js';

export { historyOf } from './state.js';

function examples(text, user, char) {
    return (text || '').split(/<START>/i).map(block => {
        const rows = [];
        for (const line of block.trim().split(/\r?\n/)) {
            const speaker = [user, char].find(name => name && line.startsWith(name + ':'));
            if (speaker) rows.push({ role: speaker === user ? 'user' : 'assistant', content: line.slice(speaker.length + 1).trimStart() });
            else if (rows.length) rows.at(-1).content += '\n' + line;
            else if (line) rows.push({ role: 'system', content: line });
        }
        return rows;
    }).filter(rows => rows.length);
}

function hostInput(ctx, settings) {
    const fields = ctx.getCharacterCardFields();
    const card = ctx.characters[ctx.characterId];
    const depth = card?.data?.extensions?.depth_prompt;
    const group = ctx.groups?.find(g => g.id === ctx.groupId);
    const memberName = id => ctx.characters.find(c => c.avatar === id)?.name ?? id;
    const cc = ctx.mainApi === 'openai';
    const windowSize = Number(cc ? ctx.chatCompletionSettings.openai_max_context : ctx.maxContext);
    const memory = ctx.extensionPrompts?.['1_memory']?.value || '';
    return {
        history: historyOf(ctx.chat, settings.preset),
        selections: settings.options[settings.preset] ?? {},
        persona: { name: ctx.name1, description: fields.persona },
        card: {
            name: ctx.name2, description: fields.description, personality: fields.personality,
            scenario: fields.scenario, system_prompt: fields.system, post_history_instructions: fields.jailbreak,
            tags: card?.tags ?? [], examples: examples(fields.mesExamples, ctx.name1, ctx.name2),
            depth_prompt: fields.charDepthPrompt ? {
                prompt: fields.charDepthPrompt, depth: depth?.depth ?? 4,
                role: ['user', 'assistant'].includes(depth?.role) ? depth.role : 'system',
            } : undefined,
        },
        group: group ? {
            members: group.members.map(memberName),
            active: group.members.filter(id => !group.disabled_members?.includes(id)).map(memberName),
        } : null,
        memory, channels: { summary: memory },
        authorNote: ctx.chatMetadata.note_prompt ?? '',
        model: {
            id: cc ? ctx.getChatCompletionModel?.() ?? null : null,
            context: windowSize > 0 ? windowSize : null,
            prefill: !cc || Boolean(ctx.chatCompletionSettings.continue_prefill),
        },
        clock: { instant: new Date().toISOString(), zone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC' },
    };
}

async function soloLore(input, type) {
    const history = input.history.slice();
    if (['continue', 'swipe'].includes(type)) history.pop();
    const { card, persona, model } = input;
    return activate(input.books, {
        seed: String(crypto.getRandomValues(new BigUint64Array(1))[0]),
        names: { user: persona.name, char: card.name },
        chat: history.map(m => ({ name: m.name, role: m.role, text: m.content, hidden: m.hidden, activated: m.activated })),
        sources: {
            character: [card.description, card.personality].join('\n'), scenario: card.scenario, persona: persona.description,
        },
        context: model.context ? { tokens: model.context } : undefined,
        ...input.loreSettings,
        placed: { outlets: [] },
    });
}

// Only use SillyTavern's own tokenizer. A preview must never contact a model provider.
async function countChatTokens(ctx, messages) {
    if (ctx.mainApi !== 'openai' || !ctx.getTokenizerModel || !ctx.getRequestHeaders) return null;
    try {
        const model = ctx.getTokenizerModel();
        if (!model) return null;
        const response = await fetch('/api/tokenizers/openai/count?model=' + encodeURIComponent(model), {
            method: 'POST', headers: ctx.getRequestHeaders(), body: JSON.stringify(messages),
            signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) return null;
        const { token_count: count } = await response.json();
        return Number.isSafeInteger(count) && count > 0 ? count : null;
    } catch {
        return null;
    }
}

async function assemblePrompt(ctx, input, preset, settings, limit) {
    const windowSize = input.model.context;
    // The generation interceptor already receives the prompt budget after the reply reservation.
    // Reclaim space only when we can identify that exact reservation and cap the outgoing reply.
    const cap = settings.sampling && preset.json.budget?.reply_tokens;
    const reserve = Number(ctx.chatCompletionSettings?.openai_max_tokens);
    if (ctx.mainApi === 'openai' && windowSize && limit === windowSize - reserve && cap > 0 && cap < reserve) {
        limit = windowSize - cap;
    }
    const reply = windowSize && limit != null ? Math.max(0, windowSize - limit) : null;
    if (limit != null) limit = Math.max(0, limit);
    const lastAttempt = 3;
    let limitTokens = limit;
    let seed;
    for (let attempt = 0; ; attempt++) {
        const request = { ...input, preset, seed, budget: { limitTokens } };
        let turn;
        try { turn = await assemble(request); }
        catch (error) {
            if (!input.trace) throw error;
            // A trace projection failure must not block a working preset.
            input.trace = undefined;
            turn = await assemble({ ...request, trace: undefined });
        }
        const messages = turn.toChatMessages({ api: 'openai' }).messages;
        if (!messages.length) throw Error('The MORS prompt is empty.');
        const measured = await countChatTokens(ctx, messages);
        const estimate = turn.assembly.budget;
        const used = measured ?? estimate.used;
        const overflowed = limit != null && used > limit;
        const budget = { used, limit, windowSize, reply, measured: measured != null, overflowed };
        // MORS owns history, example boundaries, depth insertion and the minimum retained turns.
        // Tighten its estimate only if the final messages are still too large. Keep random choices stable.
        if (!overflowed || measured == null || estimate.overflowed || attempt >= lastAttempt || !canTrim(turn, preset)) {
            return { turn, messages, budget };
        }
        seed = turn.seed;
        // On the last retry, let the engine keep only what the preset requires.
        limitTokens = attempt + 1 === lastAttempt ? 0 : Math.max(0, Math.floor(estimate.used * limit / measured) - 1);
    }
}

function canTrim(turn, preset) {
    const { trim_order = ['history', 'examples'], history } = preset.json.budget ?? {};
    const messages = turn.assembly.messages;
    return (trim_order.includes('history') && messages.filter(m => m.origin.history).length > (history?.keep_min_messages ?? 2))
        || (trim_order.includes('examples') && messages.some(m => m.origin.examples));
}

/** Prepare an isolated snapshot for a generation or a read-only preview.
 * @param {object} ctx
 * @param {object} settings
 * @param {string} type
 * @param {number|null} limit Prompt budget after reserving response tokens.
 * @param {string} probe Optional unsent user message for a preview.
 * @param {boolean} record Set only for a real generation.
 */
export async function prepare(ctx, settings, type = 'normal', limit = null, probe = '', record = false) {
    if (settings.missing) throw Error('A selected file is missing. Select the files again.');
    const input = hostInput(ctx, settings);
    const recording = record && !probe ? traceOptions(ctx, settings) : undefined;
    // NovelAI may cap the configured window based on the model and subscription.
    if (ctx.mainApi === 'novel') {
        const { getMaxContextTokens } = await import('/script.js');
        input.model.context = getMaxContextTokens();
    }
    input.gen = { type, group: Boolean(input.group), speaker: ctx.name2 };
    input.loreSettings = { greeting: ctx.chat[0]?.swipe_id ?? 0, manual: settings.manual };
    if (probe) input.history.push({ id: 'preview', name: ctx.name1, role: 'user', content: probe });
    if (type === 'continue') {
        if (input.history.at(-1)?.role !== 'assistant') throw Error('Select an assistant message to continue.');
        input.model.prefill = true;
    }
    // SillyTavern already deleted the original reply. Keep any earlier assistant turns.
    if (type === 'regenerate') input.history.push({ role: 'assistant', id: 'removed', content: '' });
    input.books = await openBooks(settings.books);
    if (!settings.preset) {
        const lore = await soloLore(input, type);
        return { lore, recording, activated: lore.activated, diagnostics: [...input.books.diagnostics, ...lore.diagnostics] };
    }
    const preset = await openPreset(settings.preset, settings.options[settings.preset]);
    try {
        if (globalThis.crypto?.subtle) input.trace = recording;
        Object.assign(input, stateInput(ctx, settings.preset, preset));
        const { turn, messages, budget } = await assemblePrompt(ctx, input, preset, settings, limit);
        const text = ctx.mainApi === 'openai' ? null : await textPrompt(ctx, messages, turn);
        return {
            preset, turn, messages, text, budget, recording, activated: turn.activated,
            traceError: globalThis.crypto?.subtle ? undefined : 'crypto',
            diagnostics: [...preset.diagnostics, ...input.books.diagnostics, ...turn.diagnostics]
                .filter(d => d.code !== 'budget.overflow'),
        };
    } catch (error) {
        preset.free();
        throw error;
    }
}

async function textPrompt(ctx, messages, turn) {
    const { name1, name2 } = ctx;
    const body = messages.slice(0, messages.length - turn.prefillMessages.length);
    const name = role => role === 'system' ? '' : role === 'user' ? name1 : name2;
    if (ctx.powerUserSettings.instruct?.enabled && ctx.mainApi !== 'novel') {
        // Format the roles without evaluating arbitrary MORS text as SillyTavern macros.
        const { formatInstructModeChat, formatInstructModePrompt } = await import('/scripts/instruct-mode.js');
        return body.map(m => formatInstructModeChat(name(m.role), m.content, m.role === 'user', m.role === 'system', '', name1, name2, false)).join('')
            + formatInstructModePrompt(name2, false, '', name1, name2, false, false) + turn.prefill;
    }
    return body.map(m => (name(m.role) ? name(m.role) + ': ' : '') + m.content + '\n').join('') + name2 + ': ' + turn.prefill;
}

/** Add lore to a native Chat Completion prompt without replacing messages or attachments.
 * @param {object[]} native
 * @param {object} lore
 */
export function withLore(native, lore) {
    const result = native.slice();
    const depth = [];
    const front = [];
    const middle = [];
    const system = content => ({ role: 'system', content });
    for (const [slot, text] of Object.entries(lore.texts)) {
        if (!text) continue;
        if (slot.startsWith('at_depth:')) {
            for (const e of lore.placed[slot]) if (e.content) depth.push(e);
        } else if (slot === 'prompt_top') front.unshift(system(text));
        else if (slot === 'before_character') front.push(system(text));
        else if (slot !== 'prompt_bottom') middle.push(system(text));
    }
    let start = native.findIndex(m => m.role !== 'system');
    if (start < 0) start = native.length;
    depth.sort((a, b) => a.depth - b.depth || b.order - a.order);
    for (const e of depth) {
        const index = Math.max(start, native.length - e.depth);
        result.splice(index, 0, { role: e.role, content: e.content });
    }
    result.splice(start, 0, ...middle);
    result.unshift(...front);
    if (lore.texts.prompt_bottom) result.push(system(lore.texts.prompt_bottom));
    return result;
}

/** @param {object} data SillyTavern generation data.
 * @param {object} plan Prepared turn or activation.
 */
export function applyPrompt(data, plan) {
    if (Array.isArray(data.prompt)) {
        data.prompt = plan.turn ? plan.messages : withLore(data.prompt, plan.lore);
        return;
    }
    const key = typeof data.prompt === 'string' ? 'prompt' : 'input';
    if (typeof data[key] !== 'string') throw Error('Unsupported prompt format.');
    if (plan.turn) data[key] = plan.text;
    else {
        const prefix = withLore([], plan.lore).map(m => m.content).join('\n');
        if (prefix) data[key] = prefix + '\n' + data[key];
    }
}

/** Apply only known sampling fields already supported by the current request.
 * @param {object} data
 * @param {object} preset
 */
export function applySampling(data, preset) {
    const hints = preset.json.sampling ?? {};
    for (const key of ['temperature', 'top_p', 'top_k', 'min_p', 'top_a', 'frequency_penalty', 'presence_penalty', 'repetition_penalty']) {
        if (Number.isFinite(hints[key]) && Number.isFinite(data[key])) data[key] = hints[key];
    }
    const cap = preset.json.budget?.reply_tokens;
    if (cap) {
        for (const key of ['max_tokens', 'max_completion_tokens', 'max_new_tokens', 'max_length']) {
            if (Number.isFinite(data[key])) data[key] = Math.min(cap, data[key]);
        }
    }
}

// Continue and reprocess replace one preset's commit on the same message.
// A freshly generated swipe must never inherit these records.
function keepOtherState(data, previous) {
    if (!previous) return;
    keepTraces(data, previous);
    if (previous.manual) data.manual = previous.manual;
    const commits = { ...previous.commits };
    if (previous.preset && previous.commit) commits[previous.preset] = previous.commit;
    delete commits[data.preset];
    if (Object.keys(commits).length) data.commits = commits;
}

function replyRecord(job, done) {
    const data = { activated: job.plan.activated, preset: job.settings.preset, commit: done.commit };
    if (done.raw !== done.stored) data.raw = done.raw;
    if (job.plan.preset.transforms.some(t => t.effects.includes('display'))) {
        if (done.display !== done.stored) data.display = done.display;
        if (done.reasoning && done.reasoning.display !== done.reasoning.stored) {
            data.reasoningDisplay = done.reasoning.display;
        }
    }
    return data;
}

/** ST emits one MESSAGE_RECEIVED even for multiple completions. All choices
 * share the original assembly, but captures and stored text belong to one swipe. */
export async function acceptAlternatives(job, message, index, start) {
    const ctx = context();
    const count = message.swipes?.length ?? 0;
    let changed = false;
    for (let swipe = start; swipe < count; swipe++) {
        const info = message.swipe_info?.[swipe];
        const text = message.swipes[swipe];
        if (!info || typeof text !== 'string') continue;
        const done = await commit(job.plan.turn, { id: 'm' + index, text, reasoning: info.extra?.reasoning });
        if (context().chat[index] !== message) return false;
        if (!done.commit || message.swipe_info[swipe] !== info || message.swipes[swipe] !== text) continue;
        const data = replyRecord(job, done);
        await recordReply(data, job.plan, done);
        if (context().chat[index] !== message || message.swipe_info[swipe] !== info || message.swipes[swipe] !== text) continue;
        carryMessageBatches(data, message, swipe);
        const extra = info.extra ??= {};
        extra[KEY] = data;
        if (done.reasoning?.stored != null) extra.reasoning = done.reasoning.stored;
        message.swipes[swipe] = done.stored;
        if (message.swipe_id === swipe) {
            message.mes = done.stored;
            (message.extra ??= {})[KEY] = structuredClone(extra[KEY]);
            if (done.reasoning?.stored != null) message.extra.reasoning = done.reasoning.stored;
            ctx.updateMessageBlock(index, message);
        }
        changed = true;
    }
    return changed;
}

/** @param {object} job @param {number} index */
export async function acceptReply(job, index) {
    const ctx = context();
    const message = ctx.chat[index];
    if (!message || message.is_user || message.is_system || ctx.streamingProcessor?.isStopped) return;
    const { plan } = job;
    let data = { activated: plan.activated };
    const original = message.mes;
    const originalReasoning = message.extra?.reasoning;
    const swipe = message.swipe_id;
    if (plan.turn) {
        if (!original.startsWith(job.prefix)) throw Error('The continued message changed during generation.');
        const done = await commit(plan.turn, {
            id: 'm' + index, text: original.slice(job.prefix.length),
            reasoning: message.extra?.reasoning?.slice(job.reasoningPrefix.length),
        });
        if (context().chat[index] !== message || message.mes !== original || !done.commit) return;
        data = replyRecord(job, done);
        await recordReply(data, plan, done);
        if (context().chat[index] !== message || message.mes !== original || message.swipe_id !== swipe) return;
        message.mes = done.stored;
        if (done.reasoning?.stored != null) (message.extra ??= {}).reasoning = done.reasoning.stored;
        plan.diagnostics.push(...done.diagnostics);
    } else await recordReply(data, plan);
    if (job.type === 'continue') keepOtherState(data, message.extra?.[KEY]);
    else carryMessageBatches(data, message, swipe);
    (message.extra ??= {})[KEY] = data;
    syncActive(message);
    // Non-streaming inserts the DOM node after this event. Streaming already rendered it.
    if (ctx.streamingProcessor && (message.mes !== original || data.display != null
        || data.reasoningDisplay != null || message.extra?.reasoning !== originalReasoning)) {
        ctx.updateMessageBlock(index, message);
    }
    return message;
}

// Reasoning is edited separately in ST. Never replay captures or stored transforms here.
export async function refreshReasoning(index) {
    const ctx = context();
    const m = ctx.chat[index];
    const data = m?.extra?.[KEY];
    if (!data?.preset) return;
    const settings = withWorlds(selection(ctx), ctx);
    const reasoning = m.extra.reasoning;
    const hadDisplay = data.reasoningDisplay != null;
    delete data.reasoningDisplay;
    if (settings.enabled && !settings.missing && settings.preset === data.preset && reasoning) {
        const input = hostInput(ctx, settings);
        input.books = await openBooks(settings.books);
        const preset = await openPreset(settings.preset, settings.options[settings.preset]);
        try {
            if (preset.transforms.some(t => t.effects.includes('display') && t.inputs.includes('reasoning'))) {
                const shown = await displayMessage({ ...input, ...stateInput(ctx, settings.preset, preset), preset }, 'm' + index);
                if (context().chat[index]?.extra?.[KEY] !== data || m.extra.reasoning !== reasoning) return;
                if (shown.reasoning !== reasoning) data.reasoningDisplay = shown.reasoning;
            }
        } finally { preset.free(); }
    }
    if (context().chat[index]?.extra?.[KEY] !== data || m.extra.reasoning !== reasoning) return;
    if (!hadDisplay && data.reasoningDisplay == null) return;
    syncActive(m, false);
    ctx.updateMessageBlock(index, m, { rerenderMessage: false });
    await ctx.saveChat();
}

/** Run MORS stored transforms on user sends and edits. An edit keeps the existing commit,
 * except that captures whose tags stay in the text are read again (MORS State §10.1).
 * @param {number} index
 * @param {boolean} edit
 */
export async function processStored(index, edit) {
    const ctx = context();
    const settings = withWorlds(selection(ctx), ctx);
    const m = ctx.chat[index];
    if (!settings.enabled || !settings.preset || settings.missing || !m || m.is_system || (!edit && !m.is_user)) return;
    const input = hostInput(ctx, settings);
    const record = input.history[index];
    if (!edit) input.history.length = index;
    input.books = await openBooks(settings.books);
    const preset = await openPreset(settings.preset, settings.options[settings.preset]);
    try {
        const done = await processMessage({ ...input, ...stateInput(ctx, settings.preset, preset), preset }, record, edit);
        if (context().chat[index] !== m || m.mes !== record.content || selection().preset !== settings.preset) return;
        const old = m.extra?.[KEY];
        if (edit && old) {
            delete old.raw;
            delete old.display;
        }
        const show = done.display !== done.stored && preset.transforms.some(t => t.effects.includes('display'));
        const trace = traceSettings(ctx).enabled;
        // A send may update State even when no transform ran and Trace is off. An edit
        // returns a commit only when a re-read capture changed its result.
        const captured = edit ? Boolean(done.commit) : Object.keys(done.commit ?? {}).length > 0;
        if (show || trace || captured) {
            const extra = m.extra ??= {};
            const data = extra[KEY] ??= { preset: settings.preset };
            if (captured) {
                if (data.preset === settings.preset) data.commit = done.commit;
                else (data.commits ??= {})[settings.preset] = done.commit;
                if (!edit && done.stored !== record.content && data.preset === settings.preset) data.raw = record.content;
                if (!trace) data.traceDisabled = true;
            }
            if (show && data.preset === settings.preset) data.display = done.display;
            if (trace) recordAction(m, data, done.event, settings.preset);
        }
        if (show || trace || captured || done.stored !== m.mes) {
            m.mes = done.stored;
            syncActive(m);
            if (!edit) await ctx.saveChat();
        } else if (edit) syncActive(m);
    } finally {
        preset.free();
    }
}

/** @param {object} settings @param {number} [target] Active message index, defaulting to the last assistant reply. */
export async function reprocessLast(settings, target) {
    const ctx = context();
    if (ctx.isGenerating?.()) throw Error('Wait for generation to finish.');
    const input = hostInput(ctx, settings);
    const index = target ?? input.history.findLastIndex(m => m.role === 'assistant' && !m.hidden);
    if (input.history[index]?.role !== 'assistant') throw Error('No assistant message found.');
    const message = ctx.chat[index];
    const swipe = message.swipe_id;
    input.books = await openBooks(withWorlds(settings, ctx).books);
    const preset = await openPreset(settings.preset, settings.options[settings.preset]);
    try {
        const result = await reprocess({ ...input, ...stateInput(ctx, settings.preset, preset), preset }, 'm' + index);
        if (context().chat[index] !== message || message.mes !== input.history[index].content
            || message.swipe_id !== swipe || selection().preset !== settings.preset) return;
        if (result.commit && !result.commit.capture_errors?.length && !result.diagnostics.some(d => d.code === 'capture.error')) {
            const extra = message.extra ??= {};
            const data = { preset: settings.preset, activated: input.history[index].activated, commit: result.commit };
            keepOtherState(data, extra[KEY]);
            if (preset.transforms.some(t => t.effects.includes('display'))) {
                input.history[index].commit = result.commit;
                const shown = await displayMessage({ ...input, ...stateInput(ctx, settings.preset, preset), preset }, 'm' + index);
                if (context().chat[index] !== message || message.mes !== input.history[index].content
                    || message.swipe_id !== swipe || selection().preset !== settings.preset) return;
                if (shown.display !== message.mes) data.display = shown.display;
                if (shown.reasoning != null && shown.reasoning !== extra.reasoning) data.reasoningDisplay = shown.reasoning;
            }
            recordAction(message, data, result.event, settings.preset);
            extra[KEY] = data;
            syncActive(message, false);
            ctx.updateMessageBlock?.(index, message);
            await ctx.saveChat();
        }
        return result.diagnostics;
    } finally {
        preset.free();
    }
}
