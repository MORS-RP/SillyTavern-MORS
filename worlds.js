import { KEY, context, library, readDocument, saveDocument } from './library.js';
import { menuName } from './presets.js';

const slots = ['before_character', 'after_character', 'author_note_top', 'author_note_bottom', 'at_depth', 'before_examples', 'after_examples', 'named'];
const roles = ['system', 'user', 'assistant'];
const logic = ['and_any', 'not_all', 'not_any', 'and_all'];
const books = () => library().filter(file => file.kind === 'lore');
const keyText = key => typeof key === 'string' ? key : key.text;
const keywords = triggers => triggers.flatMap(t => t.type === 'keyword' ? t.keys : []);
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const links = new Map();
const editorEntries = new Map();
const renames = new Map();
let wi;
let running = false;
let pending = Promise.resolve();

/** Native editable fields. Keep the original MORS document for fields with no ST equivalent. */
export function worldEntry(entry, uid, template = {}) {
    const a = entry.activation ?? {};
    const triggers = a.triggers ?? [];
    const keys = keywords(triggers);
    const p = entry.placement ?? {};
    const position = slots.indexOf(p.slot);
    return {
        ...structuredClone(template), uid, [KEY]: { id: entry.id, uid },
        comment: entry.title ?? entry.id, content: entry.content, disable: entry.enabled === false,
        constant: a.mode === 'always',
        key: triggers.flatMap(t => t.type === 'regex' ? ['/' + t.pattern + '/' + (t.flags ?? '')]
            : t.type === 'keyword' ? t.keys.map(keyText) : []),
        keysecondary: a.secondary?.keys.map(keyText) ?? [], selective: true,
        selectiveLogic: Math.max(0, logic.indexOf(a.secondary?.logic)),
        caseSensitive: keys.length && keys.every(k => k.case_sensitive === true) ? true : null,
        matchWholeWords: a.scan?.whole_words ?? null,
        scanDepth: Number.isInteger(a.scan?.depth) ? a.scan.depth : null,
        order: entry.order ?? 100, position: position < 0 ? 1 : position,
        role: Math.max(0, roles.indexOf(p.role)), depth: p.depth ?? 4, outletName: p.name ?? '',
        probability: (a.probability ?? 1) * 100, useProbability: true,
        ignoreBudget: a.budget_exempt ?? false,
        excludeRecursion: a.recursion?.triggerable_by_lore === false,
        preventRecursion: a.recursion?.can_trigger === false,
        group: a.group?.names.join(', ') ?? '', groupWeight: a.group?.weight ?? 100,
        groupOverride: a.group?.select === 'order', useGroupScoring: a.group?.select === 'score' ? true : null,
        sticky: a.timing?.sticky ?? null, cooldown: a.timing?.cooldown ?? null, delay: a.window?.min_messages ?? null,
    };
}

function updateKeys(values, originals, row, changed) {
    return values.filter(Boolean).map(text => {
        const old = originals.find(key => keyText(key) === text);
        if (old && !changed('caseSensitive') && !changed('matchWholeWords')) return old;
        const key = typeof old === 'object' ? { ...old } : { text };
        if (changed('caseSensitive') || !old) {
            if (row.caseSensitive) key.case_sensitive = true;
            else delete key.case_sensitive;
        }
        if (changed('matchWholeWords')) delete key.whole_words;
        return Object.keys(key).length === 1 ? text : key;
    });
}

function updateTriggers(row, original, changed) {
    const oldKeys = keywords(original);
    const next = original.filter(t => t.type === 'tag');
    const words = [];
    for (const value of row.key) {
        const match = /^\/(.+)\/([a-z]*)$/s.exec(value);
        if (match && !oldKeys.some(key => keyText(key) === value)) {
            next.push({ type: 'regex', pattern: match[1], flags: match[2] });
        } else words.push(value);
    }
    const keys = updateKeys(words, oldKeys, row, changed);
    if (keys.length) next.push({ type: 'keyword', keys });
    return next;
}

function optional(object, group, key, value) {
    if (value != null) (object[group] ??= {})[key] = value;
    else if (object[group]) {
        delete object[group][key];
        if (!Object.keys(object[group]).length) delete object[group];
    }
}

function editEntry(original, row, id) {
    const entry = structuredClone(original ?? { id, content: '', activation: { mode: 'triggered' } });
    entry.id = id;
    const before = worldEntry(entry, row.uid);
    const changed = (...fields) => fields.some(field => row[field] !== undefined && !equal(row[field], before[field]));
    if (changed('comment')) entry.title = row.comment;
    if (changed('content')) entry.content = row.content;
    if (changed('disable')) entry.enabled = !row.disable;
    if (changed('order')) entry.order = row.order;
    if (changed('position') || (row.position === 4 && changed('role', 'depth')) || (row.position === 7 && changed('outletName'))) {
        const slot = slots[row.position];
        entry.placement = slot === 'at_depth' ? { slot, depth: row.depth, role: roles[row.role] }
            : slot === 'named' ? { slot, name: row.outletName } : { slot };
    }
    const a = entry.activation ?? { mode: 'triggered' };
    if (changed('constant') || a.mode !== 'manual' && changed('key') && row.key.length) a.mode = row.constant ? 'always' : 'triggered';
    if (changed('key', 'caseSensitive', 'matchWholeWords')) {
        const triggers = updateTriggers(row, a.triggers ?? [], changed);
        if (triggers.length) a.triggers = triggers;
        else delete a.triggers;
    }
    if (changed('keysecondary', 'selectiveLogic', 'selective', 'caseSensitive', 'matchWholeWords')) {
        const keys = updateKeys(row.keysecondary, a.secondary?.keys ?? [], row, changed);
        if (keys.length && row.selective !== false) a.secondary = { logic: logic[row.selectiveLogic], keys };
        else delete a.secondary;
    }
    if (changed('probability', 'useProbability')) a.probability = row.useProbability ? row.probability / 100 : 1;
    if (changed('ignoreBudget')) a.budget_exempt = row.ignoreBudget;
    if (changed('group', 'groupWeight', 'groupOverride', 'useGroupScoring')) {
        const names = [...new Set(row.group.split(',').map(s => s.trim()).filter(Boolean))];
        if (names.length) a.group = { names, weight: row.groupWeight, select: row.groupOverride ? 'order' : row.useGroupScoring ? 'score' : 'weight' };
        else delete a.group;
    }
    if (changed('excludeRecursion')) optional(a, 'recursion', 'triggerable_by_lore', !row.excludeRecursion);
    if (changed('preventRecursion')) optional(a, 'recursion', 'can_trigger', !row.preventRecursion);
    if (changed('matchWholeWords')) optional(a, 'scan', 'whole_words', row.matchWholeWords);
    if (changed('scanDepth')) optional(a, 'scan', 'depth', row.scanDepth);
    if (changed('delay')) optional(a, 'window', 'min_messages', row.delay);
    for (const key of ['sticky', 'cooldown']) if (changed(key)) optional(a, 'timing', key, row[key]);
    if (entry.activation || Object.keys(a).length > 1 || a.mode !== 'triggered') entry.activation = a;
    return entry;
}

/** Resolve the same stable IDs for the editor and for saves, including newly duplicated rows. */
function resolveEntries(json, world) {
    const byId = new Map(json.entries.map(entry => [entry.id, entry]));
    const rows = Object.values(world.entries);
    const reserved = new Set(rows.map(row => row[KEY]?.id));
    const used = new Set();
    return rows.map(row => {
        let id = row[KEY]?.id;
        const source = byId.get(id);
        if (!source || row[KEY].uid !== row.uid || used.has(id)) {
            id = 'wi_' + row.uid;
            while (reserved.has(id) || used.has(id)) id += '_';
        }
        used.add(id);
        return { row, id, source: byId.get(id) ?? source };
    });
}

export function mergeWorld(json, world) {
    const entries = resolveEntries(json, world).map(({ row, id, source }) => editEntry(source, row, id));
    return { ...json, entries };
}

function indexBook(fileId, data, json) {
    const entries = new Map();
    for (const { row, id, source } of resolveEntries(json, data)) {
        if (!source) continue;
        entries.set(row.uid, {
            fileId, id, uid: row.uid, ref: fileId + '/' + id, manual: source.activation?.mode === 'manual',
            constant: Boolean(row.constant), vectorized: Boolean(row.vectorized),
            disabled: source.enabled === false, title: row.comment || id, content: row.content || '',
            keys: [...(row.key ?? []), ...(row.keysecondary ?? [])],
        });
    }
    editorEntries.set(fileId, entries);
}

/** Resolve by book and UID. Names, titles and the displayed sort order can all change. */
export function editorBook(name) {
    if (running && links.has(name) && wi?.world_names?.includes(name)) return editorEntries.get(links.get(name));
}

export function editorEntry(name, uid) {
    return editorBook(name)?.get(uid);
}

export function changeMode(json, entryId, mode) {
    if (!['always', 'triggered', 'manual'].includes(mode)) throw Error('Unknown activation mode.');
    const entry = json.entries.find(item => item.id === entryId);
    if (!entry) throw Error('This entry is no longer available.');
    return { ...json, entries: json.entries.map(item => item === entry
        ? { ...item, activation: { ...item.activation, mode } } : item) };
}

/** The MORS document owns Manual. ST has no native flag for it. Keep all existing triggers. */
export function setWorldMode(name, uid, mode) {
    const entry = editorEntry(name, uid);
    if (!entry) return Promise.reject(Error('This entry is no longer available.'));
    const { id, fileId } = entry;
    entry.manual = mode === 'manual';
    return queue(async () => {
        if (editorEntry(name, uid)?.id !== id || links.get(name) !== fileId) return;
        const json = await readDocument(fileId);
        const next = changeMode(json, id, mode);
        try {
            if (!equal(next, json)) await saveDocument(fileId, next);
        } catch (error) {
            const current = editorEntry(name, uid);
            if (current?.id === id) current.manual = json.entries.find(item => item.id === id)?.activation?.mode === 'manual';
            throw error;
        }
    });
}

/** Resolve ST's global, chat, persona and character links without persisting global choices in chat metadata. */
export function withWorlds(settings, ctx = context()) {
    if (!running || !wi || !settings.hasChat || !links.size) return settings;
    reconcileNames();
    const character = ctx.characters[ctx.characterId];
    const avatar = character?.avatar?.replace(/\.[^/.]+$/, '');
    const extra = wi.world_info.charLore?.find(item => item.name === avatar)?.extraBooks ?? [];
    const names = new Set([...wi.selected_world_info, ctx.chatMetadata[wi.METADATA_KEY],
        ctx.powerUserSettings.persona_description_lorebook, character?.data?.extensions?.world, ...extra]);
    const selected = [...names].filter(name => links.has(name) && wi.world_names.includes(name)).map(name => links.get(name));
    if (!selected.length) return settings;
    const ids = [...new Set([...(settings.enabled ? settings.books : []), ...selected])];
    return { ...settings, enabled: true, books: ids, preset: settings.enabled ? settings.preset : '',
        missing: settings.enabled && settings.missing, manual: settings.manual.filter(ref => ids.some(id => ref.startsWith(id + '/'))) };
}

function queue(fn) {
    const result = pending.then(fn);
    pending = result.catch(() => {});
    return result;
}

function bind(file, name) {
    if (links.get(file.world) === file.id) links.delete(file.world);
    links.set(name, file.id);
    if (file.world === name) return;
    file.world = name;
    context().saveSettingsDebounced();
}

// ST renames a book by saving under the new name and then deleting the old file.
// Do not let a copy or an imported World Info file take ownership of the original.
function reconcileNames() {
    for (const [id, name] of renames) {
        const file = books().find(item => item.id === id);
        if (!wi.world_names.includes(name)) continue;
        if (!file || wi.world_names.includes(file.world)) {
            renames.delete(id);
            continue;
        }
        bind(file, name);
        renames.delete(id);
    }
}

/** Register existing library files once, without changing active books or replacing a namesake. */
export function syncWorlds(imported = []) {
    return queue(async () => {
        reconcileNames();
        const ctx = context();
        const names = ctx.getWorldInfoNames();
        const created = new Map();
        const errors = [];
        for (const file of books()) {
            try {
                if (file.world && names.includes(file.world)) {
                    const data = await ctx.loadWorldInfo(file.world);
                    if (data?.[KEY]?.id === file.id) {
                        const json = await readDocument(file.id);
                        indexBook(file.id, data, json);
                        bind(file, file.world);
                        continue;
                    }
                }
                if (links.get(file.world) === file.id) links.delete(file.world);
                if (file.world && !names.includes(file.world) && !imported.includes(file.id)) continue;
                const name = menuName(file.name, names);
                const json = await readDocument(file.id);
                const entries = json.entries.map((entry, uid) => worldEntry(entry, uid, wi.newWorldInfoEntryTemplate));
                const data = { [KEY]: { id: file.id }, entries: Object.fromEntries(entries.map(e => [e.uid, e])) };
                await ctx.saveWorldInfo(name, data, true);
                names.push(name);
                indexBook(file.id, data, json);
                created.set(file, name);
            } catch (error) {
                errors.push(file.name + ' · ' + error.message);
            }
        }
        if (created.size) {
            await ctx.updateWorldInfoList();
            const saved = new Set(ctx.getWorldInfoNames());
            for (const [file, name] of created) {
                if (saved.has(name)) bind(file, name);
                else errors.push(name + ' · Could not save the MORS lorebook to World Info.');
            }
        }
        if (errors.length) throw Error(errors.join('\n'));
    });
}

/** The association belongs to the editor book, independent of activation in this chat. */
export function exportWorldFile(name) {
    reconcileNames();
    const id = running && links.get(name);
    return id && books().find(file => file.id === id && file.world === name);
}

/** ST updates its cache on input, before the debounced WORLDINFO_UPDATED event.
 * Merge that snapshot with the full document after pending Manual and library edits.
 */
export function exportWorldSnapshot(file) {
    const name = file.world;
    const live = context().loadWorldInfo(name);
    return queue(async () => {
        const data = await live;
        if (links.get(name) !== file.id || data?.[KEY]?.id !== file.id || !data.entries) {
            throw Error('This MORS file has changed. Reload the page before editing it.');
        }
        return mergeWorld(await readDocument(file.id), data);
    });
}

/** Remove only the World Info file belonging to this library item. */
export function unlinkWorld(file) {
    return queue(async () => {
        if (!wi) return;
        reconcileNames();
        const name = file.world;
        renames.delete(file.id);
        if (name && wi.world_names.includes(name)) {
            const data = await context().loadWorldInfo(name);
            if (data?.[KEY]?.id === file.id && !await wi.deleteWorldInfo(name)) {
                throw Error('Could not delete the MORS lorebook from World Info.');
            }
        }
        editorEntries.delete(file.id);
        if (links.get(name) === file.id) links.delete(name);
    });
}

/** Keep ST in charge of all World Info books while the extension is disabled. */
export function enableWorlds(value) {
    running = value;
}

/** Use the native editor for both new imports and existing files. */
export async function connectWorlds({ importFiles, refresh, report }) {
    wi = await import('/scripts/world-info.js');
    const { eventSource, eventTypes } = context();
    globalThis.jQuery('#world_editor_select').on('change.mors_st', reconcileNames);
    eventSource.on(eventTypes.WORLDINFO_UPDATED, (name, data) => {
        if (!running) return;
        const owner = books().find(file => file.id === data?.[KEY]?.id);
        if (owner?.world && name !== owner.world && links.get(owner.world) === owner.id) {
            renames.set(owner.id, name);
            reconcileNames();
        }
        const id = links.get(name);
        if (!id || data?.[KEY]?.id !== id) {
            if (id) links.delete(name);
            return;
        }
        const snapshot = structuredClone(data);
        return queue(async () => {
            if (links.get(name) !== id) return;
            const json = await readDocument(id);
            const next = mergeWorld(json, snapshot);
            const changed = !equal(next, json);
            if (changed) await saveDocument(id, next);
            indexBook(id, snapshot, next);
            if (changed) await refresh();
        }).catch(report);
    });
    eventSource.on(eventTypes.GENERATION_STARTED, () => pending);
    eventSource.on(eventTypes.WORLDINFO_ENTRIES_LOADED, groups => {
        if (!running) return;
        // ST and MORS can select the same book. Let only mors-js process its templates and keys.
        for (const entries of Object.values(groups)) {
            for (let i = entries.length - 1; i >= 0; i--) {
                if (links.has(entries[i].world)) entries.splice(i, 1);
            }
        }
    });
    const input = document.getElementById('world_import_file');
    input.accept += ',.mors,.lore';
    input.addEventListener('change', event => {
        if (!running) return;
        const file = input.files[0];
        if (!file || !/\.(?:mors(?:\.json)?|lore)$/i.test(file.name)) return;
        event.stopImmediatePropagation();
        input.value = '';
        importFiles([file], true).catch(report);
    }, true);
    await syncWorlds();
}

export function openWorld(id) {
    const file = books().find(item => item.id === id);
    if (file && links.get(file.world) === id) wi.openWorldInfoEditor(file.world);
}
