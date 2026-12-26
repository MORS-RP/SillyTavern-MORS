import { connectPromptManager, setBlockEnabled, showBlocks } from './prompts.js';
import { connectManual, renderManualControls } from './manual.js';
import { context, library, selection, configure, setManual, describe, importFile, removeFile, openPreset, openBooks, fileName } from './library.js';
import { activateImportedPreset, connectPresets, selectedPresetId, showChatPreset, syncPresets, unlinkPreset } from './presets.js';
import { connectWorlds, openWorld, syncWorlds, unlinkWorld, withWorlds } from './worlds.js';
import { prepare, reprocessLast, withLore } from './bridge.js';
import { checkStateTarget, isCurrent, readState } from './state.js';
import { renderVariables } from './state-editor.js';
import { mountTraceSettings, refreshTraceButtons } from './trace-viewer.js';

const el = id => document.getElementById('mors_' + id);
let revision = 0;

function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text != null) element.textContent = text;
    if (className) element.className = className;
    return element;
}

function status(message = '', failed = false) {
    if (!el('status')) return;
    el('status').textContent = message;
    el('status').classList.toggle('mors-error', failed);
}

/**
 * @param {Error} error
 * @param {string} [message] Optional fixed message for the toast.
 */
export function report(error, message = 'MORS could not finish. Check the extension panel.') {
    status(error.message, true);
    // Keep diagnostics and file names out of toastr's HTML path.
    globalThis.toastr?.error(message, 'MORS');
}

function clearPreview() {
    el('output').replaceChildren();
    el('output').hidden = true;
    status();
}

/** @param {object} plan */
export function summarize(plan) {
    const names = new Map(library().map(f => [f.id, f.name]));
    const lines = [];
    if (plan.budget) {
        const { used, limit, windowSize, reply, measured, overflowed } = plan.budget;
        if (overflowed) lines.push('Over the prompt budget by ' + (used - limit) + (used - limit === 1 ? ' token.' : ' tokens.'));
        lines.push((measured ? 'Prompt tokens (SillyTavern)' : 'Estimated prompt tokens') + ' · ' + used + (limit == null ? '' : ' / ' + limit));
        if (reply != null) lines.push('Context · ' + windowSize + '  /  Reserved for reply · ' + reply);
        const removed = plan.turn.assembly.removed;
        const skipped = removed.filter(r => r.kind === 'history').reduce((n, r) => n + r.count, 0);
        if (skipped) lines.push('Older messages omitted from prompt · ' + skipped);
        if (overflowed) {
            lines.push(used < windowSize ? 'Reduce the response length or disable optional preset blocks.'
                : 'Disable optional preset blocks or use a shorter preset.');
        }
    }
    if (plan.diagnostics.length) lines.push(describe(plan.diagnostics));
    lines.push('Activated entries · ' + plan.activated.length);
    for (const ref of plan.activated.slice(0, 20)) {
        const [id, ...entry] = ref.split('/');
        lines.push((names.get(id) ?? id) + ' / ' + entry.join('/'));
    }
    status(lines.join('\n'), plan.budget?.overflowed || plan.diagnostics.some(d => d.level === 'error'));
}

function button(icon, title, action) {
    const control = node('button', null, 'menu_button fa-solid fa-' + icon);
    control.type = 'button';
    control.title = title;
    control.setAttribute('aria-label', title);
    control.onclick = async () => {
        control.disabled = true;
        try { await action(); } catch (error) { report(error); }
        finally { control.disabled = false; }
    };
    return control;
}

function downloadFile(file) {
    const link = node('a');
    link.href = '/user/files/' + fileName(file.id);
    link.download = file.name + '.' + file.kind + '.mors.json';
    link.click();
}

function fileActions(file) {
    const download = button('download', 'Download MORS file', () => downloadFile(file));
    const remove = button('trash-can', 'Delete from library', async () => {
        const ctx = context();
        const text = node('div');
        text.append(node('b', file.name), node('p', 'Delete this file from the library for all chats?'));
        const result = await ctx.callGenericPopup(text, ctx.POPUP_TYPE.CONFIRM, '', { okButton: 'Delete from library', cancelButton: 'Keep file' });
        if (result !== ctx.POPUP_RESULT.AFFIRMATIVE) return;
        if (file.kind === 'preset') await unlinkPreset(file);
        else await unlinkWorld(file);
        await removeFile(file.id);
        await refresh();
    });
    if (file.kind === 'lore') {
        return [button('pen', 'Edit in World Info', async () => {
            await syncWorlds([file.id]);
            openWorld(file.id);
        }), download, remove];
    }
    return [download, remove];
}

function optionField(option, settings, title) {
    const { id, type, label, fallback } = option;
    const saved = settings.options[settings.preset] ?? {};
    const value = Object.hasOwn(saved, id) ? saved[id] : fallback;
    const field = node('label', label || title || id);
    field.title = option.question || option.description || '';
    const input = node(type === 'choice' ? 'select' : 'input');
    input.dataset.option = id;
    if (type !== 'toggle') input.className = 'text_pole';
    if (type === 'choice') {
        input.multiple = option.max > 1;
        if (!input.multiple && !option.min) input.add(new Option('—', ''));
        for (const choice of option.choices) {
            const item = new Option(choice.label || choice.value, choice.value);
            item.title = choice.description || '';
            item.selected = input.multiple ? value?.includes(choice.value) : value === choice.value;
            input.add(item);
        }
        field.append(input);
    } else if (type === 'toggle') {
        input.type = 'checkbox';
        input.checked = value;
        field.className = 'checkbox_label';
        field.prepend(input);
    } else {
        input.type = type;
        input.value = value ?? '';
        input.placeholder = option.placeholder ?? '';
        if (type === 'number') {
            input.min = option.minimum ?? '';
            input.max = option.maximum ?? '';
            input.step = option.integer ? 1 : 'any';
            input.required = true;
        }
        field.append(input);
    }
    input.onchange = () => {
        if (!input.reportValidity()) return;
        let next = input.value;
        if (type === 'number') next = input.valueAsNumber;
        if (type === 'toggle') next = input.checked;
        if (type === 'choice') {
            next = input.multiple ? Array.from(input.selectedOptions, opt => opt.value) : input.value || null;
            if (input.multiple && (next.length < option.min || next.length > option.max)) {
                status('Allowed selections · ' + option.min + '–' + option.max, true);
                return;
            }
        }
        if (type === 'text' && [...next].length > option.max_length) {
            status('Maximum length · ' + option.max_length, true);
            return;
        }
        const { options, preset } = selection();
        if (preset !== settings.preset) return;
        configure({ options: { ...options, [preset]: { ...options[preset], [id]: next } } });
        if (type === 'toggle') setBlockEnabled(id, next);
        clearPreview();
    };
    return field;
}

async function manualEntries(s, current) {
    if (!s.books.length) return;
    const books = await openBooks(s.books);
    if (current !== revision) return;
    const rows = books.entries.filter(e => e.a.mode === 'manual' && e.data.enabled !== false);
    if (!rows.length) return;
    const section = node('details');
    section.append(node('summary', 'Manual entries'));
    for (const { ref, data, book } of rows) {
        const input = node('input');
        input.type = 'checkbox';
        input.checked = s.manual.includes(ref);
        input.dataset.ref = ref;
        input.onchange = () => {
            setManual(ref, input.checked);
            renderManualControls();
            clearPreview();
        };
        const label = node('label', book.json.book.name + ' · ' + (data.title || data.id), 'checkbox_label');
        label.prepend(input);
        section.append(label);
    }
    el('manual').append(section);
}

function previewSettings(s = selection()) {
    return withWorlds({ ...s, enabled: true });
}

function updateBooks(s) {
    const current = previewSettings(s);
    el('preview').disabled = !s.hasChat || !(s.preset || current.books.length);
    el('manual').replaceChildren();
    manualEntries(current, revision).catch(report);
}

async function refresh() {
    const current = ++revision;
    const s = selection();
    clearPreview();
    const available = s.hasChat && Boolean(s.preset || s.books.length);
    el('enabled').disabled = !s.hasChat || (!available && !s.enabled);
    el('enabled').checked = s.enabled;
    el('sampling').checked = s.sampling;
    el('preset').disabled = !s.hasChat;
    el('mode').textContent = !s.hasChat ? 'Open a chat to select files.'
        : s.preset ? 'The MORS preset replaces the SillyTavern prompt.'
            : 'Selected lorebooks supplement the SillyTavern prompt.';
    if (s.missing) status('A selected file is missing. Select the files again.', true);
    const files = library();
    el('preset').replaceChildren(new Option('SillyTavern preset', ''));
    el('actions').replaceChildren();
    el('books').replaceChildren();
    for (const file of files) {
        if (file.kind === 'preset') {
            el('preset').add(new Option(file.name, file.id, false, file.id === s.preset));
            if (file.id === s.preset) el('actions').append(...fileActions(file));
        } else {
            const input = node('input');
            input.type = 'checkbox';
            input.value = file.id;
            input.checked = s.books.includes(file.id);
            input.disabled = !s.hasChat;
            input.onchange = () => {
                const books = Array.from(el('books').querySelectorAll('input:checked'), item => item.value);
                change({ books });
            };
            const label = node('label', file.name + ' · ' + file.count, 'checkbox_label');
            label.prepend(input);
            const row = node('div', null, 'mors-row');
            row.append(label, ...fileActions(file));
            el('books').append(row);
        }
    }
    if (!el('books').childElementCount) el('books').append(node('small', 'No MORS lorebooks imported.'));
    el('fields').replaceChildren();
    updateBooks(s);
    renderManualControls();
    el('options').hidden = !s.preset;
    refreshState();
    const selected = selectedPresetId();
    const editor = selected ? { ...s, preset: selected, enabled: true } : s;
    if (!editor.preset) {
        showBlocks(editor);
        return;
    }
    const preset = await openPreset(editor.preset);
    try {
        if (revision !== current) return;
        showBlocks(editor, preset.json);
        if (editor.preset !== s.preset) return;
        if (!s.missing && preset.diagnostics.length) status(describe(preset.diagnostics));
        const titles = new Map(preset.json.blocks.map(b => [b.id, b.title]));
        for (const option of preset.options) {
            if (!option.invalid) el('fields').append(optionField(option, s, titles.get(option.id)));
        }
    } finally { preset.free(); }
}

function change(partial) {
    const next = { ...selection(), ...partial };
    if (!next.preset && !next.books.length) partial.enabled = false;
    configure(partial);
    if ('enabled' in partial || 'preset' in partial) showChatPreset().catch(report);
    refresh().catch(report);
}

async function importFiles(files, native = false) {
    if (!files.length || el('import').disabled) return;
    const chat = context().getCurrentChatId();
    const api = context().mainApi;
    el('import').disabled = true;
    const imported = [];
    const lines = [];
    let failed = false;
    try {
        for (const file of files) {
            try {
                const result = await importFile(file);
                imported.push(result);
                lines.push((result.existing ? 'Already imported' : 'Imported') + ' · ' + result.name);
                if (result.diagnostics.length) lines.push(describe(result.diagnostics));
            } catch (error) {
                failed = true;
                lines.push(file.name + ' — ' + error.message);
            }
        }
        const presetIds = imported.filter(f => f.kind === 'preset').map(f => f.id);
        const bookIds = imported.filter(f => f.kind === 'lore').map(f => f.id);
        if (presetIds.length) await syncPresets(presetIds);
        if (bookIds.length) await syncWorlds(bookIds);
        const s = selection();
        if (native && presetIds.length && api === context().mainApi && chat === context().getCurrentChatId()) {
            await activateImportedPreset(presetIds[0]);
        } else if (native && bookIds.length) {
            openWorld(bookIds[0]);
        } else if (chat && chat === context().getCurrentChatId() && !s.enabled && imported.length) {
            configure({
                preset: s.preset || imported.find(f => f.kind === 'preset')?.id || '',
                books: [...new Set([...s.books, ...imported.filter(f => f.kind === 'lore').map(f => f.id)])],
            });
        }
        await refresh();
        status(lines.join('\n'), failed);
        if (native && failed) globalThis.toastr?.error('MORS could not finish. Check the extension panel.', 'MORS');
        if (native && !failed) globalThis.toastr?.success('Imported', 'MORS');
    } finally {
        el('file').value = '';
        el('import').disabled = false;
    }
}

async function preview() {
    const ctx = context();
    const current = revision;
    const { getMaxPromptTokens } = await import('/script.js');
    if (revision !== current) return;
    const limit = getMaxPromptTokens();
    const plan = await prepare(ctx, previewSettings(), 'normal', limit, el('probe').value.trim());
    try {
        if (revision !== current) return;
        clearPreview();
        summarize(plan);
        const box = el('output');
        box.hidden = false;
        if (plan.text) box.append(node('p', plan.text));
        else for (const m of plan.messages ?? withLore([], plan.lore)) box.append(node('b', m.role), node('p', m.content));
        if (!box.childElementCount) box.append(node('small', 'No active entries.'));
    } finally { plan.preset?.free(); }
}

/** Mount the extension settings once. */
export async function mount() {
    const ctx = context();
    const folder = decodeURIComponent(new URL('.', import.meta.url).pathname.split('/').at(-2));
    const html = await ctx.renderExtensionTemplateAsync('third-party/' + folder, 'settings');
    document.querySelector('#extensions_settings2').insertAdjacentHTML('beforeend', html);
    mountTraceSettings(() => {
        clearPreview();
        refreshState();
    });
    el('import').onclick = () => el('file').click();
    el('file').onchange = () => importFiles([...el('file').files]).catch(report);
    const panel = el('st').querySelector('.mors-body');
    for (const event of ['dragover', 'dragleave', 'drop']) {
        panel.addEventListener(event, e => {
            e.preventDefault();
            e.stopPropagation();
            panel.classList.toggle('mors-drag', event === 'dragover');
            if (event === 'drop') importFiles([...e.dataTransfer.files]).catch(report);
        });
    }
    el('enabled').onchange = () => change({ enabled: el('enabled').checked });
    el('preset').onchange = () => change({ preset: el('preset').value });
    el('sampling').onchange = () => {
        configure({ sampling: el('sampling').checked });
        clearPreview();
    };
    el('reset').onclick = () => {
        const { options, preset } = selection();
        change({ options: { ...options, [preset]: {} } });
    };
    el('reprocess').onclick = async () => {
        try {
            const diagnostics = await reprocessLast(selection());
            refreshTraceButtons();
            refreshState();
            clearPreview();
            if (diagnostics) status(describe(diagnostics) || 'Last reply reprocessed.');
        } catch (error) { report(error); }
    };
    el('preview').onclick = async () => {
        el('preview').disabled = true;
        try { await preview(); } catch (error) { report(error); }
        finally { el('preview').disabled = !(selection().preset || previewSettings().books.length); }
    };
    el('probe').oninput = clearPreview;
    el('state').ontoggle = () => refreshState();
    for (const event of ['MESSAGE_RECEIVED', 'MESSAGE_SENT', 'MESSAGE_SWIPED', 'MESSAGE_DELETED', 'MESSAGE_SWIPE_DELETED', 'MESSAGE_EDITED', 'MESSAGE_UPDATED', 'GENERATION_ENDED']) {
        if (ctx.eventTypes[event]) ctx.eventSource.on(ctx.eventTypes[event], scheduleStateRefresh);
    }
    ctx.eventSource.on(ctx.eventTypes.CHAT_CHANGED, () => { el('probe').value = ''; });
    await connectPromptManager({
        refresh, report,
        onToggle(id, value) {
            const input = el('fields').querySelector('[data-option="' + CSS.escape(id) + '"]');
            if (input) input.checked = value;
            clearPreview();
        },
    }).catch(report);
    // A missing file in the last chat must not prevent registration of the import controls.
    await connectPresets({ refresh, importFiles, report }).catch(report);
    await connectWorlds({ refresh, importFiles, report }).catch(report);
    connectManual({
        report, refresh,
        onToggle(ref, value) {
            for (const input of el('manual').querySelectorAll('input')) {
                if (input.dataset.ref === ref) input.checked = value;
            }
            clearPreview();
        },
        onMode() {
            updateBooks(selection());
            clearPreview();
        },
    });
    await refresh().catch(report);
    ctx.eventSource.on(ctx.eventTypes.WORLDINFO_SETTINGS_UPDATED, () => {
        updateBooks(selection());
        clearPreview();
    });
}

let stateRevision = 0;
let shownState;
let stateTimer;

function scheduleStateRefresh() {
    if (!el('state').open) return;
    clearTimeout(stateTimer);
    stateTimer = setTimeout(() => refreshState(), 0);
}

function stateStatus(message = '', failed = false) {
    el('state_status').textContent = message;
    el('state_status').classList.toggle('mors-error', failed);
}

function stateButton(title, action) {
    const control = node('button', title, 'menu_button');
    control.type = 'button';
    control.onclick = async () => {
        const revision = stateRevision;
        control.disabled = true;
        try {
            const message = await action();
            refreshTraceButtons();
            if (stateRevision !== revision) return;
            clearPreview();
            refreshState(message);
        } catch (error) {
            if (stateRevision === revision) stateStatus(error.message, true);
        } finally { control.disabled = false; }
    };
    return control;
}

function reprocessField(view) {
    const replies = node('select', null, 'text_pole');
    replies.setAttribute('aria-label', 'Reply to reprocess');
    const messages = context().chat;
    for (let i = messages.length - 1; i >= 0; i--) {
        const m = messages[i];
        if (m.is_user || m.is_system || m.extra?.type === 'narrator') continue;
        replies.add(new Option('#' + i + ' · ' + (m.mes ?? '').slice(0, 70), String(i)));
    }
    if (!replies.length) return;
    const row = node('div', null, 'mors-row');
    row.append(replies, stateButton('Reprocess reply', async () => {
        checkStateTarget(view);
        const diagnostics = await reprocessLast(selection(), Number(replies.value));
        return diagnostics && (describe(diagnostics) || 'Reply reprocessed.');
    }));
    el('variables').append(row);
}

async function refreshState(message = '') {
    const box = el('state');
    const settings = selection();
    box.hidden = !settings.preset || !settings.hasChat;
    const current = ++stateRevision;
    if (box.hidden || !box.open || !shownState || !isCurrent(shownState)) {
        el('variables').replaceChildren();
        stateStatus();
        shownState = undefined;
    }
    if (box.hidden || !box.open) return;
    try {
        const view = await readState();
        if (!view || current !== stateRevision) return;
        const values = s => JSON.stringify([s.chat, s.global, s.picks, s.types, s.variables, s.diagnostics]);
        // Unrelated settings updates must not discard a draft in the same chat.
        if (!message && shownState && values(view) === values(shownState) && el('variables').querySelector('[data-variable][open]')) return;
        shownState = view;
        const fields = el('variables');
        fields.replaceChildren();
        renderVariables(fields, view, 'mors_panel_edit', stateButton);
        if (!fields.childElementCount) fields.append(node('small', 'This preset has no variables or picks.'));
        if (view.captures) reprocessField(view);
        stateStatus([message, describe(view.diagnostics)].filter(Boolean).join('\n'), Boolean(view.diagnostics.length));
    } catch (error) {
        if (current === stateRevision) stateStatus(error.message, true);
    }
}
