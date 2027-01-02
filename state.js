import { manual, stateStep } from './vendor/engine/index.js';
import { fits } from './vendor/engine/preset.js';
import { KEY, context, openBooks, openPreset, selection } from './library.js';
import { withWorlds } from './worlds.js';
import { recordAction } from './trace.js';

function manualBatches(value) {
    if (!Array.isArray(value)) return undefined;
    return value.filter(batch => Array.isArray(batch?.ops));
}

// Engine 0.1 applied the entire flat capture list as one atomic batch. Keep that
// boundary when reading old swipes. Never re-run rules or modify saved records.
function engineCommit(commit) {
    if (!Array.isArray(commit?.captures) || !commit.captures.length) return commit;
    if (commit.captures.every(part => Array.isArray(part?.ops))) return commit;
    return { ...commit, captures: [{ capture: 'legacy', ops: commit.captures }] };
}

/** SillyTavern mirrors the selected swipe's text and extra on the message itself.
 * @param {object[]} chat
 * @param {string} presetId Library ID, independent of the file's author-supplied ID.
 */
export function historyOf(chat, presetId) {
    return chat.map((m, i) => {
        const extra = m.extra ?? {};
        const data = extra[KEY];
        const samePreset = presetId && data?.preset === presetId;
        return {
            id: 'm' + i, name: m.name, content: m.mes ?? '', hidden: Boolean(m.is_system),
            role: m.is_user ? 'user' : extra.type === 'narrator' ? 'narrator' : 'assistant',
            reasoning: extra.reasoning || undefined,
            activated: data?.activated,
            commit: engineCommit(samePreset ? data.commit : data?.commits?.[presetId]),
            manual: manualBatches(data?.manual?.[presetId]),
            raw: samePreset ? data.raw : undefined,
        };
    });
}

export function syncActive(message, syncText = true) {
    const index = message.swipe_id;
    if (index == null || !message.swipes || !message.swipe_info?.[index]) return;
    if (syncText) message.swipes[index] = message.mes;
    message.swipe_info[index].extra = structuredClone(message.extra);
}

// Engine 0.2 derives the head from the opening journal and the active path.
export function stateInput(ctx, id, preset) {
    const opening = manualBatches(ctx.chatMetadata[KEY]?.start?.[id]);
    // A preset can only read its own explicitly declared profile preferences.
    const stored = ctx.extensionSettings[KEY]?.globals?.[id] ?? {};
    const global = Object.fromEntries(Object.entries(preset.defaults.global).map(([name, value]) =>
        [name, Object.hasOwn(stored, name) ? stored[name] : value]));
    return { stateLevel: 'S2', start: opening?.length ? { manual: opening } : {}, global };
}

function location(ctx, id) {
    const tail = ctx.chat.at(-1);
    return { id, chatId: ctx.getCurrentChatId(), group: ctx.groupId, character: ctx.characterId,
        length: ctx.chat.length, tail, swipe: tail?.swipe_id };
}

export function isCurrent(view, ctx = context()) {
    const current = location(ctx, selection(ctx).preset);
    return Boolean(current.chatId) && Object.keys(current).every(key => view[key] === current[key]);
}

/** A read-only view of committed values. Never run templates or draw new picks here. */
export async function readState() {
    const ctx = context();
    const id = selection(ctx).preset;
    if (!id || !ctx.getCurrentChatId()) return;
    const preset = await openPreset(id);
    try {
        // ST may finish initializing swipe_id while MESSAGE_RECEIVED listeners
        // run. Read the actual active path only once the preset is ready.
        const books = await openBooks(withWorlds(selection()).books);
        const currentCtx = context();
        if (selection(currentCtx).preset !== id || !currentCtx.getCurrentChatId()) return;
        const view = location(currentCtx, id);
        const input = stateInput(currentCtx, id, preset);
        const { global } = input;
        const { state: current, diagnostics } = await stateStep({
            ...input, preset: preset.json, history: historyOf(currentCtx.chat, id),
            books: books.books.filter(b => b.json.version === '0.2'),
        }, { kind: 'head' });
        if (!isCurrent(view)) return;
        return { ...view, ...current, global, presetId: preset.json.id, types: preset.types, variables: preset.json.variables ?? [],
            captures: Boolean(preset.json.captures?.length), diagnostics };
    } finally { preset.free(); }
}

function validateValue(type, value) {
    if (!fits(type, value)) throw Error('Expected variable type · ' + type);
    JSON.stringify(value, (_, item) => {
        if (item === undefined || (typeof item === 'number' && !Number.isFinite(item))) {
            throw Error('Enter a valid JSON value with finite numbers.');
        }
        return item;
    });
}

export function checkStateTarget(view) {
    if (!isCurrent(view)) throw Error('The chat, reply or preset changed. Reopen State.');
    if (view.source) {
        const message = context().chat[view.source.index];
        if (message?.extra?.[KEY] !== view.source.data || (message.swipe_id ?? 0) !== view.source.swipe) {
            throw Error('The source message changed. Reopen Trace.');
        }
    }
    if (context().isGenerating?.()) throw Error('Wait for generation to finish.');
}

/** MORS State §10.2: a manual commit of scope `message` holds for every swipe of its message.
 * ST keeps one `extra` per swipe, so each swipe carries a copy of those commits.
 * @param {object} message
 * @param {number} [except] A swipe to skip, such as a fresh one.
 * @returns {Record<string, object[]>} The commits of scope `message`, by library preset ID.
 */
export function messageBatches(message, except) {
    const out = {};
    const seen = {};
    const extras = message.swipe_info?.length ? message.swipe_info.map(info => info?.extra) : [message.extra];
    for (const [i, extra] of extras.entries()) {
        if (i === except) continue;
        for (const [id, value] of Object.entries(extra?.[KEY]?.manual ?? {})) {
            for (const batch of manualBatches(value) ?? []) {
                if (batch.scope !== 'message') continue;
                const key = JSON.stringify(batch);
                if ((seen[id] ??= new Set()).has(key)) continue;
                seen[id].add(key);
                (out[id] ??= []).push(structuredClone(batch));
            }
        }
    }
    return out;
}

/** A freshly generated swipe starts with its message's commits of scope `message`. */
export function carryMessageBatches(data, message, swipe) {
    const batches = messageBatches(message, swipe);
    if (!Object.keys(batches).length) return;
    data.manual = { ...data.manual };
    for (const [id, list] of Object.entries(batches)) {
        data.manual[id] = [...list, ...(manualBatches(data.manual[id]) ?? []).filter(b => b.scope !== 'message')];
    }
}

/** Only an explicit user edit may write a profile value. A reset removes its override.
 * @param {'message'|'swipe'} [manualScope] MORS State §10.2. `message`, the default, holds on every swipe.
 */
export async function saveVariable(view, scope, name, value, reset = false, manualScope = 'message') {
    checkStateTarget(view);
    const id = view.id;
    const preset = await openPreset(id);
    try {
        checkStateTarget(view);
        const ctx = context();
        if (!['chat', 'global'].includes(scope) || !Object.hasOwn(preset.types[scope], name)) {
            throw Error('Unknown variable.');
        }
        if (reset) value = preset.defaults[scope][name];
        else validateValue(preset.types[scope][name], value);
        if (scope === 'global') {
            const globals = ctx.extensionSettings[KEY].globals ??= {};
            const values = { ...globals[id] };
            if (reset) delete values[name];
            else values[name] = structuredClone(value);
            globals[id] = values;
            ctx.saveSettingsDebounced();
            return;
        }
        const { tail, length, swipe } = view;
        const op = { op: 'set', var: 'chat.' + name, value };
        const batchScope = tail ? (manualScope === 'swipe' ? 'swipe' : 'message') : undefined;
        const { manual: batch, event } = manual(preset, { chat: view.chat, picks: view.picks }, [op],
            tail ? 'm' + (length - 1) : null, swipe, batchScope);
        if (tail) {
            const extra = tail.extra ??= {};
            const data = extra[KEY] ??= {};
            data.manual = { ...data.manual, [id]: [...(manualBatches(data.manual?.[id]) ?? []), batch] };
            recordAction(tail, data, event, id);
            // Editing state must not replace the original greeting's ST macros.
            syncActive(tail, false);
            if (batch.scope === 'message') {
                for (const [i, info] of (tail.swipe_info ?? []).entries()) {
                    if (!info || i === (tail.swipe_id ?? 0)) continue;
                    const other = (info.extra ??= {})[KEY] ??= {};
                    other.manual = { ...other.manual, [id]: [...(manualBatches(other.manual?.[id]) ?? []), structuredClone(batch)] };
                }
            }
        } else {
            const metadata = ctx.chatMetadata[KEY];
            metadata.start = { ...metadata.start, [id]: [...(manualBatches(metadata.start?.[id]) ?? []), batch] };
        }
        await ctx.saveChat();
    } finally { preset.free(); }
}
