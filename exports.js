import { context, inspectDocument, readSource, selection } from './library.js';
import { exportPresetFile, menuName } from './presets.js';
import { exportPromptSnapshot } from './prompts.js';
import { exportWorldFile, exportWorldSnapshot } from './worlds.js';

// Only explicitly edited controls with a MORS equivalent. Never serialize ST's full settings.
const numeric = new Map([
    ['temp', 'temperature'], ['top_p', 'top_p'], ['top_k', 'top_k'], ['top_a', 'top_a'],
    ['min_p', 'min_p'], ['freq_pen', 'frequency_penalty'], ['pres_pen', 'presence_penalty'],
    ['presence_pen', 'presence_penalty'], ['rep_pen', 'repetition_penalty'],
    ['openai_max_tokens', 'reply_tokens'], ['amount_gen', 'reply_tokens'],
    ['openai_max_context', 'context_tokens'], ['max_context', 'context_tokens'],
]);


function recordControl(event) {
    const input = event.target;
    const id = input.dataset.for || input.id;
    const key = numeric.get(id.replace(/_(openai|textgenerationwebui|novel)$/, ''));
    if (!key || input.value === '' || !Number.isFinite(Number(input.value))) return;
    // RedBird's controls use jQuery to change the corresponding ST input. Ignore
    // simulated input during preset loading, which would copy unrelated model defaults.
    if (!event.originalEvent && !document.activeElement?.closest('.rbt-ps') && !globalThis.event?.target?.closest?.('.rbt-ps')) return;
    const api = context().getPresetManager?.()?.apiId;
    if ((api === 'openai') !== (id.endsWith('_openai') || id.startsWith('openai_'))) return;
    const file = exportPresetFile(api);
    if (!file) return;
    const controls = (file.exportSettings ??= {})[api] ??= {};
    const value = Number(input.value);
    if (controls[key] === value) return;
    controls[key] = value;
    context().saveSettingsDebounced();
}

/** Copy declared option values into a portable preset. Do not write defaults back to the library. */
export function presetDefaults(json, options, sliders = {}) {
    const doc = structuredClone(json);
    for (const option of doc.options ?? []) {
        if (!Object.hasOwn(options, option.id)) continue;
        const value = options[option.id];
        if (option.type === 'choice' && value === null) delete option.default;
        else option.default = structuredClone(value);
    }
    for (const block of doc.blocks) {
        const value = options[block.id];
        if (typeof value !== 'boolean' || value === (block.toggle?.default ?? true)) continue;
        block.toggle = { ...block.toggle, default: value };
    }
    for (const key of numeric.values()) {
        const value = sliders[key];
        if (!Number.isFinite(value)) continue;
        if (key === 'reply_tokens' || key === 'context_tokens') {
            if (Number.isInteger(value) && value > 0) (doc.budget ??= {})[key] = value;
        } else (doc.sampling ??= {})[key] = value;
    }
    return doc;
}

/** Ignore ST's generated prefix and collision suffix, but keep explicit editor renames. */
export function renamedTitle(file, name) {
    if (!name) return;
    const generated = menuName(file.name, []);
    if (name === generated || (name.startsWith(generated) && /^ \(\d+\)$/.test(name.slice(generated.length)))) return;
    return name.replace(/^MORS · /, '').trim() || undefined;
}

export async function exportSource(file, api, title) {
    // Capture the active editor and chat before waiting for disk or any queued saves.
    const options = file.kind === 'preset' ? structuredClone(selection().options[file.id] ?? {}) : {};
    const sliders = { ...file.exportSettings?.[api] };
    const snapshot = file.kind === 'lore' ? exportWorldSnapshot(file) : exportPromptSnapshot(file.id, options);
    const [live, original] = await Promise.all([snapshot, readSource(file.id)]);
    const base = JSON.parse(original.replace(/^\uFEFF/, ''));
    const json = file.kind === 'preset' ? presetDefaults(live ?? base, options, sliders) : live;
    if (title) {
        if (file.kind === 'preset') json.name = title;
        else json.book = { ...json.book, name: title };
    }
    // An untouched document remains byte-for-byte identical for import deduplication.
    const source = JSON.stringify(json) === JSON.stringify(base) ? original : JSON.stringify(json, null, 2) + '\n';
    const result = await inspectDocument(source);
    if (result.kind !== file.kind) throw Error('The exported document has a different MORS format.');
    return source;
}

export function exportName(file) {
    const title = file.name.replace(/[<>:"/\\|?*\u0000-\u001f\u007f-\u009f]/g, ' ').replace(/\s+/g, ' ').trim();
    // Bound the UTF-8 size, including a suffix for the extension's native import buttons.
    const encoder = new TextEncoder();
    let base = '';
    for (const char of title) {
        if (encoder.encode(base + char).length > 215) break;
        base += char;
    }
    return (base.replace(/[. ]+$/, '') || 'MORS') + '.' + file.kind + '.mors.json';
}

async function download(file, api) {
    const name = file.kind === 'lore' ? file.world : context().getPresetManager(api).getSelectedPresetName();
    const title = renamedTitle(file, name);
    const source = await exportSource(file, api, title);
    const output = new File([source], exportName({ ...file, name: title || file.name }), { type: 'application/json' });
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (ios && navigator.canShare?.({ files: [output] })) {
        try { await navigator.share({ files: [output] }); return; }
        catch (error) { if (error.name === 'AbortError') return; }
    }
    const a = document.createElement('a');
    a.download = output.name;
    a.href = URL.createObjectURL(output);
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}

// RedBird renders the desktop menu next to its opener, and the mobile sheet under body.
// Match only the header menu of this exact book/preset, never another export icon.
function redBirdTarget(item) {
    if (!item.querySelector('.fa-file-export')) return;
    const sheet = item.closest('.rbt-asheet');
    const selector = '.rbt-wi-head > .rbt-more > button.rbt-more-btn[aria-expanded="true"]';
    const candidates = sheet
        ? [...document.querySelectorAll(selector)].filter(b => b.closest('.rbt-wi-head').querySelector('.rbt-wi-title-h')?.title === sheet.getAttribute('aria-label'))
        : [item.closest('.rbt-more-menu')?.parentElement?.querySelector(selector)];
    if (candidates.length !== 1 || !candidates[0]) return;
    const opener = candidates[0];
    const head = opener.closest('.rbt-wi-head');
    const name = head.querySelector('.rbt-wi-title-h')?.title;
    if (!name) return;
    const editor = head.closest('.rbt-wi, .rbt-ps');
    if (!editor) return;
    const preset = editor.classList.contains('rbt-ps');
    const file = preset ? exportPresetFile('openai', name) : exportWorldFile(name);
    if (file) return { file, api: preset ? 'openai' : undefined, opener };
}

function targetOf(target) {
    const preset = target.closest('#export_oai_preset, [data-preset-manager-export]');
    if (preset) {
        const api = preset.dataset.presetManagerExport || 'openai';
        return { api, file: exportPresetFile(api) };
    }
    if (target.closest('#world_popup_export')) {
        const select = document.getElementById('world_editor_select');
        const name = select?.value && select.selectedOptions[0]?.textContent;
        return name ? { file: exportWorldFile(name) } : undefined;
    }
    const item = target.closest('button[role="menuitem"]');
    if (item) return redBirdTarget(item);
}

export function connectExports(enabled, report) {
    globalThis.jQuery(document).on('input.mors_export change.mors_export', '#left-nav-panel input', event => {
        if (enabled()) recordControl(event);
    });
    document.addEventListener('click', event => {
        if (!enabled() || !(event.target instanceof Element)) return;
        const target = targetOf(event.target);
        if (!target?.file) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const { file, api, opener } = target;
        download(file, api).catch(error => {
            report(error, 'MORS export failed. Check the latest edits and try again.');
        });
        if (opener) {
            opener.click();
            opener.focus({ preventScroll: true });
        }
    }, true);
}
