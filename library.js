import { init, loadLorebooks, loadPreset } from './vendor/engine/index.js';

export const KEY = 'mors_st';
export const context = () => SillyTavern.getContext();
const documents = new Map();

/** @returns {Array<{id:string, name:string, kind:string, count:number}>} */
export function library() {
    return context().extensionSettings[KEY]?.files ?? [];
}

/** Resolve only local library IDs. Chat metadata may have come from an imported chat. */
export function selection(ctx = context()) {
    const saved = ctx.chatMetadata?.[KEY] ?? {};
    const hasChat = Boolean(ctx.getCurrentChatId());
    const preset = library().find(item => item.kind === 'preset' && item.id === saved.preset);
    const lore = library().filter(item => item.kind === 'lore');
    const books = lore.filter(item => Array.isArray(saved.books) && saved.books.includes(item.id));
    return {
        hasChat, enabled: hasChat && saved.enabled === true,
        preset: preset?.id ?? '', books: books.map(item => item.id),
        manual: Array.isArray(saved.manual) ? saved.manual.filter(ref => lore.some(b => typeof ref === 'string' && ref.startsWith(b.id + '/'))) : [],
        options: saved.options ?? {}, sampling: saved.sampling === true,
        missing: Boolean(saved.preset && !preset) || (saved.books?.length ?? 0) > books.length,
    };
}

/** @param {object} changes Partial settings for the open chat. */
export function configure(changes) {
    const ctx = context();
    if (!ctx.getCurrentChatId()) return;
    const { enabled, preset, books, manual, options, sampling } = selection(ctx);
    const start = ctx.chatMetadata[KEY]?.start;
    ctx.chatMetadata[KEY] = { enabled, preset, books, manual, options, sampling, ...(start && { start }), ...changes };
    ctx.saveMetadataDebounced();
}

/** The request is local to this chat. The entry stays enabled or disabled for the whole library. */
export function setManual(ref, value) {
    const current = selection();
    if (!current.hasChat) return;
    const manual = new Set(current.manual);
    if (value) manual.add(ref);
    else manual.delete(ref);
    configure({ manual: [...manual] });
}

/** @param {object[]} diagnostics */
export function describe(diagnostics) {
    const others = diagnostics.filter(d => d.code !== 'foreign_template');
    const foreign = diagnostics.length - others.length;
    const lines = others.slice(0, 10).map(d => [d.code, d.path, d.ref, d.id, d.data?.check, d.data?.slot, d.pos?.line && 'Line ' + d.pos.line].filter(Boolean).join(' · '));
    if (foreign) lines.unshift('Templates like <% … %> are sent as plain text. Convert the SillyTavern version of the preset. Occurrences · ' + foreign);
    return lines.join('\n');
}

function check(result) {
    if (!result.ok) {
        result.preset?.free();
        throw Error(describe(result.diagnostics));
    }
    return result;
}

/** @param {string} source UTF-8 MORS document. */
export async function inspectDocument(source) {
    let json;
    try {
        json = JSON.parse(source.replace(/^\uFEFF/, ''));
    } catch {
        throw Error('Invalid JSON.');
    }
    if (!(json?.format === 'mors.preset' && json.version === '0.1')
        && !(json?.format === 'mors.lore' && ['0.1', '0.2'].includes(json.version))) {
        throw Error('Expected MORS Preset 0.1 or MORS Lore 0.1 / 0.2.');
    }
    await init();
    if (json.format === 'mors.preset') {
        const { preset, diagnostics } = check(loadPreset(json));
        preset.free();
        return { kind: 'preset', name: json.name, count: json.blocks.length, diagnostics };
    }
    const { diagnostics } = check(loadLorebooks([{ json, binding: 'import', kind: 'chat' }]));
    return { kind: 'lore', name: json.book.name, count: json.entries.length, diagnostics };
}

export function fileName(id) {
    if (!/^mors-[a-f0-9]{32}$/.test(id)) throw Error('Invalid MORS file ID.');
    return id + '.json';
}

async function post(action, body) {
    const response = await fetch('/api/files/' + action, {
        method: 'POST', headers: context().getRequestHeaders(), body: JSON.stringify(body),
    });
    if (!response.ok && !(action === 'delete' && response.status === 404)) {
        throw Error('Could not save library changes. HTTP ' + response.status);
    }
}

export async function readSource(id) {
    const file = fileName(id);
    if (!documents.has(id)) {
        const response = await fetch('/user/files/' + file, { cache: 'no-store' });
        if (!response.ok) throw Error('Could not load a MORS file. HTTP ' + response.status);
        documents.set(id, await response.text());
    }
    return documents.get(id);
}

/** Read a separate working copy, including all MORS-only fields. */
export async function readDocument(id) {
    return JSON.parse((await readSource(id)).replace(/^\uFEFF/, ''));
}

function saveLibrary(files) {
    const ctx = context();
    ctx.extensionSettings[KEY] = { ...ctx.extensionSettings[KEY], files };
    ctx.saveSettingsDebounced();
}

async function upload(id, source) {
    const data = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(reader.error);
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.readAsDataURL(new Blob([source], { type: 'application/json' }));
    });
    await post('upload', { name: fileName(id), data });
    documents.set(id, source);
}

/** Save a validated edit to the imported copy. An old tab must not silently overwrite newer edits.
 * @param {string} id
 * @param {object} json
 */
export async function saveDocument(id, json) {
    const file = library().find(f => f.id === id);
    if (!file) throw Error('A selected file is missing. Select the files again.');
    const source = JSON.stringify(json, null, 2) + '\n';
    const result = await inspectDocument(source);
    if (result.kind !== file.kind) throw Error('The edited document has a different MORS format.');
    const onServer = await fetch('/user/files/' + fileName(id), { cache: 'no-store' });
    if (!onServer.ok || await onServer.text() !== documents.get(id)) {
        throw Error('This MORS file has changed. Reload the page before editing it.');
    }
    await upload(id, source);
    if (file.count !== result.count) {
        file.count = result.count;
        context().saveSettingsDebounced();
    }
}

/** @param {File} file */
export async function importFile(file) {
    const source = await file.text();
    const { diagnostics, ...info } = await inspectDocument(source);
    info.name = info.name.trim() || file.name;
    const matches = library().filter(item => item.kind === info.kind && (item.originalName ?? item.name) === info.name);
    for (const existing of matches) {
        if (await readSource(existing.id) === source) return { ...existing, diagnostics, existing: true };
    }
    let i = 2;
    const base = info.name;
    if (matches.length) info.originalName = base;
    while (library().some(item => item.kind === info.kind && item.name === info.name)) {
        info.name = base + ' (' + i++ + ')';
    }
    const id = 'mors-' + Array.from(crypto.getRandomValues(new Uint8Array(16)), x => x.toString(16).padStart(2, '0')).join('');
    await upload(id, source);
    saveLibrary([...library(), { id, ...info }]);
    return { id, ...info, diagnostics };
}

/** @param {string} id */
export async function removeFile(id) {
    if (!library().some(file => file.id === id)) return;
    await post('delete', { path: '/user/files/' + fileName(id) });
    documents.delete(id);
    const ctx = context();
    delete ctx.extensionSettings[KEY]?.globals?.[id];
    delete ctx.chatMetadata?.[KEY]?.start?.[id];
    saveLibrary(library().filter(item => item.id !== id));
    const { options } = selection();
    const next = { ...options };
    delete next[id];
    const current = selection();
    configure({ options: next, enabled: current.enabled && Boolean(current.preset || current.books.length) });
}

/** @param {string} id Caller owns the returned preset until free().
 * @param {object} [choices] Per-chat block switches from the prompt manager.
 */
export async function openPreset(id, choices) {
    await init();
    const source = await readSource(id);
    if (!choices || !Object.values(choices).includes(false)) return check(loadPreset(source)).preset;
    const json = JSON.parse(source.replace(/^\uFEFF/, ''));
    // A block without a declared switch can be disabled in ST, including a dynamic history source.
    // Keep its position, source and dependencies intact. Never change the library copy for a toggle.
    for (const block of json.blocks) {
        if (!block.toggle && choices[block.id] === false) block.toggle = { default: true };
    }
    return check(loadPreset(json)).preset;
}

/** @param {string[]} ids */
export async function openBooks(ids) {
    await init();
    const inputs = await Promise.all(ids.map(async binding => ({ kind: 'chat', binding, json: await readSource(binding) })));
    return check(loadLorebooks(inputs));
}
