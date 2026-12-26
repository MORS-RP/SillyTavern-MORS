import { KEY, configure, context, library, selection } from './library.js';

const APIs = ['openai', 'textgenerationwebui', 'kobold', 'novel'];
const current = () => context().getPresetManager?.();
const presets = () => library().filter(f => f.kind === 'preset');
let pending = Promise.resolve();
let pendingChoice;
const lastNative = {};

// ST stores indexed presets for Chat Completion and named presets for Text Completion.
function getPreset(manager, name) {
    const { presets, preset_names: names } = manager.getPresetList();
    const index = Array.isArray(names) ? names.indexOf(name) : Object.hasOwn(names, name) ? names[name] : -1;
    return presets[index];
}

function link(manager, name) {
    return getPreset(manager, name)?.extensions?.[KEY]?.id;
}

/** Only a verified library link qualifies, even when a native preset has the same title. */
export function exportPresetFile(api, name) {
    if (!APIs.includes(api)) return;
    const manager = context().getPresetManager?.(api);
    if (!manager) return;
    const selected = manager.getSelectedPresetName();
    if (name !== undefined && selected !== name) return;
    const id = link(manager, selected);
    return id && presets().find(file => file.id === id);
}

/** Chat Completion editors can also be opened from the welcome screen. */
export function selectedPresetId() {
    const manager = current();
    if (manager?.apiId !== 'openai') return;
    const id = link(manager, manager.getSelectedPresetName());
    return presets().find(file => file.id === id)?.id;
}

function linkedName(manager, id) {
    const saved = presets().find(f => f.id === id)?.menus?.[manager.apiId];
    if (saved && link(manager, saved) === id) return saved;
    return manager.getAllPresets().find(name => link(manager, name) === id);
}

/** Produce a portable, unique preset filename without interpreting file metadata as HTML.
 * @param {string} title
 * @param {string[]} names
 */
export function menuName(title, names) {
    const text = title.normalize('NFC').replace(/[<>:"/\\|?*\u0000-\u001f\u007f-\u009f]/g, ' ').replace(/\s+/g, ' ').trim();
    const base = 'MORS · ' + (Array.from(text).slice(0, 55).join('').replace(/[. ]+$/, '') || 'Preset');
    const used = new Set(names.map(s => s.normalize('NFC').toLowerCase()));
    let name = base;
    for (let n = 2; used.has(name.toLowerCase()); n++) name = base + ' (' + n + ')';
    return name;
}

function makePreset(manager, id) {
    // Keep prompts, URLs, credentials and other extensions out of the generated preset.
    const preset = { extensions: { [KEY]: { id } } };
    // These two loaders reset omitted sliders. Supply numeric controls and sampler order only.
    if (['kobold', 'novel'].includes(manager.apiId)) {
        const settings = manager.getPresetSettings();
        for (const [key, value] of Object.entries(settings)) {
            if (Number.isFinite(value) || typeof value === 'boolean' || (key === 'order' && Array.isArray(value))) {
                preset[key] = value;
            }
        }
    }
    return preset;
}

function remember(file, api, name) {
    if (file.menus?.[api] === name) return;
    (file.menus ??= {})[api] = name;
    context().saveSettingsDebounced();
}

async function register(manager, file) {
    const api = manager.apiId;
    let name = linkedName(manager, file.id);
    if (!name) {
        name = menuName(file.name, manager.getAllPresets());
        const preset = makePreset(manager, file.id);
        // updateList() would apply each preset as it is imported, changing the active connection.
        await manager.savePreset(name, preset, { skipUpdate: true });
        if (manager.findPreset(name) == null) {
            const { presets, preset_names: names } = manager.getPresetList();
            const index = presets.push(preset) - 1;
            const keyed = Array.isArray(names);
            if (keyed) names[index] = name;
            else names[name] = index;
            manager.select[0].add(new Option(name, keyed ? name : String(index)));
        }
    }
    remember(file, api, name);
}

// Serialize API changes and imports so they cannot create duplicate menu entries.
function queue(task) {
    const result = pending.then(task);
    pending = result.catch(() => {});
    return result;
}

/** Populate the current API from the existing library, without selecting anything.
 * @param {string[]} imported Explicit reimports restore entries deleted in the ST menu.
 */
export function syncPresets(imported = []) {
    const manager = current();
    if (!manager || !APIs.includes(manager.apiId)) return;
    return queue(async () => {
        for (const file of presets()) {
            if (file.menus?.[manager.apiId] === false && !imported.includes(file.id)) continue;
            await register(manager, file);
        }
    });
}

async function choose(manager, name) {
    if (!name || name === manager.getSelectedPresetName()) return;
    const value = manager.findPreset(name);
    if (value != null) await manager.selectPreset(value);
}

function previous(manager) {
    const names = manager.getAllPresets().filter(name => !link(manager, name));
    const last = lastNative[manager.apiId] ?? context().extensionSettings[KEY]?.previous?.[manager.apiId];
    return names.includes(last) ? last : names[0];
}

/** Mirror the per-chat switch in the preset menu. Never change APIs or select a different chat. */
export async function showChatPreset() {
    const manager = current();
    const s = selection();
    if (!manager || !APIs.includes(manager.apiId)) return;
    const name = manager.getSelectedPresetName();
    const selected = link(manager, name);
    if (!selected && name) lastNative[manager.apiId] = name;
    if (!s.hasChat) return;
    if (s.enabled && s.preset) {
        if (selected === s.preset) return;
        const target = linkedName(manager, s.preset);
        if (target) await choose(manager, target);
    } else if (selected) {
        await choose(manager, previous(manager));
    }
}

/** User selection, slash commands and Connection Profiles all arrive through PRESET_CHANGED. */
function onChoice({ apiId, name }) {
    const manager = current();
    if (!manager || manager.apiId !== apiId || !APIs.includes(apiId)) return;
    if (name !== manager.getSelectedPresetName() && name !== 'gui') return;
    const id = link(manager, name);
    if (!id) {
        lastNative[apiId] = manager.getSelectedPresetName();
        pendingChoice = undefined;
    }
    const s = selection();
    if (id && lastNative[apiId]) {
        const settings = context().extensionSettings[KEY];
        if (settings && settings.previous?.[apiId] !== lastNative[apiId]) {
            (settings.previous ??= {})[apiId] = lastNative[apiId];
            context().saveSettingsDebounced();
        }
    }
    if (!s.hasChat) {
        pendingChoice = id && apiId;
        return;
    }
    if (id) {
        if (!presets().some(f => f.id === id)) {
            configure({ preset: '', enabled: false });
            throw Error('This preset needs a MORS file from another library. Import the original MORS file.');
        }
        if (!s.enabled || s.preset !== id) configure({ preset: id, enabled: true });
    } else if (s.enabled && s.preset) {
        configure({ preset: '', enabled: s.books.length > 0 });
    }
}

/** Remove only the generated links. Never delete an unrelated preset with the same name.
 * @param {object} file
 */
export function unlinkPreset(file) {
    return queue(async () => {
        for (const api of APIs) {
            const name = file.menus?.[api];
            const manager = context().getPresetManager?.(api);
            if (!name || !manager || link(manager, name) !== file.id) continue;
            const preset = getPreset(manager, name);
            // A user may have updated the link with their own ST settings, or added other extensions.
            const generated = makePreset(manager, file.id);
            if (Object.keys(preset.extensions).length !== 1 || Object.keys(preset).some(k => !Object.hasOwn(generated, k))) continue;
            if (name === manager.getSelectedPresetName()) await choose(manager, previous(manager));
            if (!await manager.deletePreset(name)) throw Error('Could not remove the preset from SillyTavern.');
        }
    });
}

/** Register the native preset menu integration after SillyTavern has loaded its preset lists.
 * @param {object} callbacks
 */
export async function connectPresets({ refresh, report, importFiles }) {
    const { eventSource, eventTypes } = context();
    const handle = fn => async data => {
        try { await fn(data); } catch (error) { report(error); }
    };
    eventSource.on(eventTypes.PRESET_CHANGED, handle(async event => {
        if (event.apiId !== current()?.apiId) return;
        onChoice(event);
        await refresh();
    }));
    eventSource.on(eventTypes.PRESET_RENAMED, ({ apiId, oldName, newName }) => {
        const file = presets().find(f => f.menus?.[apiId] === oldName);
        if (file) remember(file, apiId, newName);
    });
    eventSource.on(eventTypes.PRESET_DELETED, handle(async ({ apiId, name }) => {
        const file = presets().find(f => f.menus?.[apiId] === name);
        if (!file) return;
        remember(file, apiId, false);
        if (apiId === current()?.apiId && selection().preset === file.id) {
            const s = selection();
            configure({ preset: '', enabled: s.enabled && s.books.length > 0 });
            await refresh();
        }
    }));
    eventSource.on(eventTypes.MAIN_API_CHANGED, handle(async () => {
        await syncPresets();
        await showChatPreset();
        await refresh();
    }));
    eventSource.on(eventTypes.CHAT_CHANGED, handle(async () => {
        if (pendingChoice && pendingChoice === current()?.apiId && selection().hasChat) {
            const apiId = pendingChoice;
            pendingChoice = undefined;
            onChoice({ apiId, name: current().getSelectedPresetName() });
        }
        await showChatPreset();
        await refresh();
    }));
    bindFileActions(importFiles, report);
    await syncPresets();
    await showChatPreset();
}

function bindFileActions(importFiles, report) {
    for (const api of APIs) {
        const selector = api === 'openai' ? '#openai_preset_import_file' : 'input[data-preset-manager-file="' + api + '"]';
        const input = document.querySelector(selector);
        if (!input) continue;
        input.accept += ',.mors,.preset';
        // Let ST handle all ordinary JSON and settings imports unchanged.
        input.addEventListener(api === 'openai' ? 'input' : 'change', event => {
            const file = input.files[0];
            if (!file || !/\.(?:mors(?:\.json)?|preset)$/i.test(file.name)) return;
            event.stopImmediatePropagation();
            input.value = '';
            importFiles([file], true).catch(report);
        }, true);
    }
}

/** ST's own import action also selects the uploaded preset, even before a chat is opened.
 * @param {string} id
 */
export async function activateImportedPreset(id) {
    const manager = current();
    if (!manager || !APIs.includes(manager.apiId)) return;
    const name = linkedName(manager, id);
    if (!name) return;
    if (name === manager.getSelectedPresetName()) onChoice({ apiId: manager.apiId, name });
    else await choose(manager, name);
}
