import { selectedPresetId } from './presets.js';
import { configure, context, readDocument, saveDocument, selection } from './library.js';

const rowPattern = /^mors_st_mors-[a-f0-9]{32}_[a-z][a-z0-9_]{0,63}$/;
const isRow = item => rowPattern.test(item?.identifier);
const field = key => document.getElementById('completion_prompt_manager_popup_entry_form_' + key);
const title = block => block.title || block.toggle?.label || block.id;
const enabled = (block, options) => options?.[block.id] ?? block.toggle?.default ?? true;
let manager;
let active;
let editing;
let writing = false;
let native;
let background;
let inlineSave = Promise.resolve();

/** Native rows are presentation only. Never let ST expand MORS Logic as ST macros, including in dry runs.
 * @param {string} id Library id
 * @param {object} block
 */
export function promptRow(id, block) {
    const placement = block.placement?.default ?? block.placement;
    return {
        identifier: 'mors_st_' + id + '_' + block.id,
        name: title(block), role: placement?.role ?? block.role ?? 'system',
        content: block.content ?? (block.source && block.source.from !== 'history' ? '{{ source }}' : ''),
        system_prompt: true, injection_trigger: ['mors_st'],
        injection_position: placement?.position === 'depth' ? 1 : 0,
        injection_depth: placement?.depth ?? 4, injection_order: placement?.order ?? 100,
    };
}

/** Apply only fields supported by this block. Preserve conditions, phase, captures and dynamic placement.
 * @param {object} block
 * @param {object} form Native Prompt Manager form values
 */
export function editBlock(block, form) {
    const next = structuredClone(block);
    const history = block.source?.from === 'history';
    if (form.name.trim() !== title(block)) next.title = form.name.trim() || block.id;
    if (!history) {
        if (block.source && form.content === '{{ source }}' && block.content === undefined) delete next.content;
        else if (block.source && !form.content) delete next.content;
        else next.content = form.content;
    }
    const before = promptRow('', block);
    if (!history && !block.placement?.by) {
        if (before.role !== form.role) {
            if (next.placement?.role) next.placement.role = form.role;
            else next.role = form.role;
        }
        if (form.injection_position === 1) {
            if (before.injection_position !== 1 || before.injection_depth !== form.injection_depth || before.injection_order !== form.injection_order) {
                next.placement = { ...next.placement, position: 'depth', depth: form.injection_depth, order: form.injection_order };
            }
        } else if (before.injection_position === 1) {
            if (next.placement.role) next.role = next.placement.role;
            delete next.placement;
        }
    }
    if (!form.injection_trigger.length) delete next.on;
    else next.on = form.injection_trigger;
    return next;
}

function clearEditor() {
    if (!editing) return;
    editing = null;
    document.getElementById('mors_edit_note')?.remove();
    field('role').disabled = false;
    field('injection_position').disabled = false;
    field('prompt').disabled = false;
    field('save').removeAttribute('aria-busy');
}

/** Strip only our display rows. The original prompts remain in place for ST background requests.
 * @param {object} settings
 */
export function stripRows(settings) {
    if (settings?.prompts?.some(isRow)) settings.prompts = settings.prompts.filter(p => !isRow(p));
    for (const list of settings?.prompt_order ?? []) {
        if (list.order?.some(isRow)) list.order = list.order.filter(p => !isRow(p));
    }
}

function sameSelection(view) {
    const ctx = context();
    const s = selection(ctx);
    return view && active === view && ctx.mainApi === 'openai' && ctx.getCurrentChatId() === view.chat
        && ((s.enabled && s.preset === view.id) || selectedPresetId() === view.id);
}

function promptSettings(cc) {
    return { prompts: cc.prompts, prompt_order: cc.prompt_order };
}

function restoreNative(cc) {
    if (!native && !cc.prompts?.some(isRow)) return;
    if (native) Object.assign(cc, native);
    native = background = undefined;
    stripRows(cc);
    // After a page reload the persisted order can consist solely of our old display rows.
    if (!manager.getPromptOrderForCharacter(manager.activeCharacter).length) manager.sanitizeServiceSettings();
}

/** Refresh the existing ST Prompt Manager, leaving ordinary preset rows alone.
 * @param {object} settings
 * @param {object} [json] Unmodified imported preset
 */
export function showBlocks(settings, json) {
    if (!manager) return;
    const ctx = context();
    const cc = ctx.chatCompletionSettings;
    const display = json && ctx.mainApi === 'openai' && settings.enabled && settings.preset;
    if (!display && !active && !cc.prompts?.some(isRow)) return;
    const changed = display && (active?.id !== settings.preset || active.chat !== ctx.getCurrentChatId());
    if (editing && (!display || !sameSelection(editing.view))) {
        manager.hidePopup();
        clearEditor();
    }
    restoreNative(cc);
    active = null;
    manager.containerElement.classList.toggle('mors-blocks', Boolean(display));
    if (display) {
        const id = settings.preset;
        // Both editors read these arrays. CSS alone cannot hide a prior preset from other editors.
        native = promptSettings(cc);
        const order = [];
        cc.prompts = [];
        cc.prompt_order = [{ character_id: manager.activeCharacter.id, order }];
        const rows = new Map();
        for (const block of json.blocks) {
            const row = promptRow(id, block);
            rows.set(row.identifier, block);
            cc.prompts.push(row);
            order.push({ identifier: row.identifier, enabled: enabled(block, settings.options[id]) });
        }
        active = { id, rows, json, chat: ctx.getCurrentChatId() };
        if (editing) editing.view = active;
    }
    manager.render(false);
    // Initial file loading can finish after an editor has taken its first snapshot.
    if (changed) ctx.saveSettingsDebounced();
}

/** Apply changes from the MORS settings panel to its native checkbox counterpart.
 * @param {string} id
 * @param {boolean} value
 */
export function setBlockEnabled(id, value) {
    if (!sameSelection(active)) return;
    const entry = manager.getPromptOrderEntry(manager.activeCharacter, 'mors_st_' + active.id + '_' + id);
    if (!entry || entry.enabled === value) return;
    entry.enabled = value;
    manager.render(false);
}

function collectSwitches(onToggle) {
    if (!sameSelection(active)) return;
    const { options } = selection();
    const preset = active.id;
    const values = { ...options[preset] };
    let changed = false;
    for (const entry of manager.getPromptOrderForCharacter(manager.activeCharacter)) {
        const block = active.rows.get(entry.identifier);
        if (!block || entry.enabled === enabled(block, values)) continue;
        values[block.id] = entry.enabled;
        onToggle(block.id, entry.enabled);
        changed = true;
    }
    if (changed) configure({ options: { ...options, [preset]: values } });
}

function fromRow(id, original, row) {
    const before = promptRow(id, original);
    const triggers = row.injection_trigger ?? [];
    const custom = triggers.length !== 1 || triggers[0] !== 'mors_st';
    const fields = ['name', 'content', 'role', 'injection_position', 'injection_depth', 'injection_order'];
    if (!custom && fields.every(k => row[k] === before[k])) return original;
    return editBlock(original, { ...row, injection_trigger: custom ? triggers.filter(t => t !== 'mors_st') : original.on ?? [] });
}

/** Read the actual editor synchronously. A delayed SETTINGS_UPDATED may still be pending.
 * Only user-created prompts and this preset's own rows are eligible for export.
 */
export function snapshotBlocks(view, prompts, order, options, draft) {
    const byId = new Map(prompts.map(p => [p.identifier, p]));
    const blocks = [];
    const seen = new Set();
    const used = new Set(['blocks', 'options', 'captures', 'transforms'].flatMap(k => (view.json[k] ?? []).map(b => b.id)));
    for (const { identifier, enabled: on } of order) {
        const original = view.rows.get(identifier);
        const row = byId.get(identifier);
        if (!row || seen.has(identifier)) continue;
        seen.add(identifier);
        let block;
        if (original) {
            block = draft?.identifier === identifier ? editBlock(original, draft.form) : fromRow(view.id, original, row);
        } else {
            // New and duplicated user prompts use ST's UUID. Never copy native markers or other presets.
            if (row.system_prompt !== false || row.marker || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(identifier)) continue;
            const base = 'st_' + identifier.toLowerCase().replaceAll('-', '');
            let id = base;
            for (let i = 2; used.has(id); i++) id = base + '_' + i;
            used.add(id);
            const seed = { id, content: '' };
            block = fromRow(view.id, seed, { ...promptRow(view.id, seed), ...row });
        }
        if (typeof on === 'boolean') options[block.id] = on;
        blocks.push(block);
    }
    // A transient or unrelated editor must never produce a half-empty MORS document.
    if ([...view.rows.keys()].some(identifier => !seen.has(identifier))) throw Error('Wait for the current edit to finish, then try again.');
    return { ...view.json, blocks };
}

export function exportPromptSnapshot(id, options) {
    if (!active || active.id !== id || !sameSelection(active)) return;
    if (writing && writing.id === id) return structuredClone(writing.json);
    const settings = background ?? context().chatCompletionSettings;
    const order = background
        ? settings.prompt_order.find(item => item.character_id === manager.activeCharacter.id)?.order
        : manager.getPromptOrderForCharacter(manager.activeCharacter);
    let draft;
    if (editing?.view === active && field('save').getClientRects().length) {
        draft = { identifier: editing.identifier, form: {} };
        manager.updatePromptWithPromptEditForm(draft.form);
    }
    return snapshotBlocks(active, settings.prompts, order ?? [], options, draft);
}

// Inline editors (including RedBird) replace the prompt object and save ST settings directly.
// Compare with the last projected values, so opening the editor never rewrites an imported file.
function collectInline(view, report) {
    if (!view || writing || background) return inlineSave;
    const byId = new Map(context().chatCompletionSettings.prompts.map(p => [p.identifier, p]));
    const order = manager.getPromptOrderForCharacter(manager.activeCharacter);
    const blocks = [];
    let changed = false;
    for (const { identifier } of order) {
        const original = view.rows.get(identifier);
        const row = byId.get(identifier);
        if (!original || !row) continue;
        const block = fromRow(view.id, original, row);
        if (block !== original) Object.assign(row, promptRow(view.id, block));
        changed ||= block !== view.json.blocks[blocks.length];
        blocks.push(block);
    }
    if (!changed || blocks.length !== view.json.blocks.length) return inlineSave;
    const json = { ...view.json, blocks };
    view.json = json;
    view.rows = new Map(blocks.map(b => [promptRow(view.id, b).identifier, b]));
    inlineSave = inlineSave.then(() => saveDocument(view.id, json)).catch(report);
    return inlineSave;
}

function openEditor(identifier, block) {
    if (writing) return;
    clearEditor();
    manager.clearEditForm();
    manager.clearInspectForm();
    const history = block.source?.from === 'history';
    const row = promptRow(active.id, block);
    manager.loadPromptIntoEditForm({
        ...row, injection_trigger: block.on ?? [],
        content: block.content ?? (block.source && !history ? '{{ source }}' : ''),
    });
    editing = { view: active, identifier };
    field('prompt').disabled = history;
    field('role').disabled = history || Boolean(block.placement?.by);
    field('injection_position').disabled = history || Boolean(block.placement?.by);
    const note = document.createElement('small');
    note.id = 'mors_edit_note';
    const lines = ['MORS · Edits change the library copy for all chats. Switches apply to this chat.'];
    if (history) lines.push('SillyTavern supplies the history and speaker roles.');
    else if (block.source) lines.push('Use {{ source }} to insert the source text. · ' + block.source.from);
    if (block.placement?.by) lines.push('Placement is controlled by a preset option. · ' + block.placement.by);
    if (block.when) lines.push('when · ' + block.when);
    note.textContent = lines.join('\n');
    field('prompt').before(note);
    manager.showPopup();
}

async function saveChanges(view, json, refresh) {
    if (writing || !sameSelection(view)) throw Error('Wait for the current edit to finish, then try again.');
    writing = { id: view.id, json };
    try {
        await inlineSave;
        await saveDocument(view.id, json);
        if (sameSelection(view)) {
            if (editing?.view === view) {
                manager.hidePopup();
                manager.clearEditForm();
                clearEditor();
            }
            await refresh();
        }
    } finally { writing = false; }
}

async function saveEditor(refresh) {
    const edit = editing;
    if (!edit || writing || !sameSelection(edit.view)) return;
    const block = edit.view.rows.get(edit.identifier);
    const form = {};
    manager.updatePromptWithPromptEditForm(form);
    const next = editBlock(block, form);
    const json = edit.view.json;
    field('save').setAttribute('aria-busy', 'true');
    try {
        await saveChanges(edit.view, { ...json, blocks: json.blocks.map(b => b.id === block.id ? next : b) }, refresh);
    } catch (error) {
        if (editing === edit) {
            const note = document.getElementById('mors_edit_note');
            note.textContent = 'MORS could not save this block.\n' + error.message;
            note.classList.add('mors-error');
            field('save').removeAttribute('aria-busy');
        }
        throw error;
    }
}

async function saveOrder(refresh) {
    if (!sameSelection(active)) return;
    const order = manager.getPromptOrderForCharacter(manager.activeCharacter);
    const blocks = order.map(entry => active.rows.get(entry.identifier)).filter(Boolean);
    const json = active.json;
    if (blocks.length !== json.blocks.length || blocks.every((b, i) => b.id === json.blocks[i].id)) return;
    await saveChanges(active, { ...json, blocks }, refresh);
}

/** Supply the actual block list before preset editors take their initial snapshot. */
export async function presetApplied() {
    if (!manager) return;
    const id = selectedPresetId();
    if (!id) return;
    const json = await readDocument(id);
    if (selectedPresetId() === id) showBlocks({ ...selection(), preset: id, enabled: true }, json);
}

/** Bind once, after ST has initialized its native Chat Completion editor.
 * @param {object} callbacks
 */
export async function connectPromptManager({ refresh, report, onToggle }) {
    ({ promptManager: manager } = await import('/scripts/openai.js'));
    if (!manager?.containerElement || !field('save')) return;
    const { eventSource, eventTypes } = context();
    const root = manager.containerElement;
    root.addEventListener('click', event => {
        const row = event.target.closest('[data-pm-identifier]');
        const identifier = row?.dataset.pmIdentifier;
        const block = active?.rows.get(identifier);
        if (!block || !sameSelection(active)) return;
        if (event.target.closest('.prompt-manager-edit-action, .prompt-manager-inspect-action')) {
            event.stopImmediatePropagation();
            openEditor(identifier, block);
        }
    }, true);
    root.addEventListener('click', event => {
        if (event.target.closest('.prompt-manager-toggle-action')) collectSwitches(onToggle);
    });
    field('save').addEventListener('click', event => {
        if (!rowPattern.test(field('save').dataset.pmPrompt)) return;
        event.stopImmediatePropagation();
        saveEditor(refresh).catch(report);
    }, true);
    field('close').addEventListener('click', clearEditor);
    document.getElementById('completion_prompt_manager_popup_close_button').addEventListener('click', clearEditor);
    const sync = () => {
        if (!active || background) return;
        collectSwitches(onToggle);
        return collectInline(active, report);
    };
    eventSource.on(eventTypes.SETTINGS_UPDATED, sync);
    eventSource.on(eventTypes.OAI_PRESET_SAVED, sync);
    eventSource.on(eventTypes.GENERATION_STARTED, async (type, options, dryRun) => {
        if (!active || background) return;
        await sync();
        if (!active || dryRun || ['normal', 'swipe', 'continue', 'regenerate'].includes(type)) return;
        const cc = context().chatCompletionSettings;
        background = promptSettings(cc);
        Object.assign(cc, native);
    });
    function resume() {
        if (background) Object.assign(context().chatCompletionSettings, background);
        background = undefined;
    }
    eventSource.on(eventTypes.GENERATE_AFTER_DATA, (_, dryRun) => { if (!dryRun) resume(); });
    eventSource.on(eventTypes.GENERATION_STOPPED, resume);
    eventSource.on(eventTypes.GENERATION_ENDED, resume);
    eventSource.on(eventTypes.OAI_PRESET_CHANGED_BEFORE, async ({ preset, settings }) => {
        await sync();
        clearEditor();
        active = null;
        restoreNative(settings);
        if (preset.prompts?.some(isRow)) {
            stripRows(preset);
            if (!preset.prompts.length) {
                delete preset.prompts;
                delete preset.prompt_order;
            }
        }
        root.classList.remove('mors-blocks');
    });
    // sortstop runs after ST has written the new order to its settings.
    globalThis.jQuery(root).on('sortstop.mors_st', '#completion_prompt_manager_list', () => {
        saveOrder(refresh).catch(error => {
            refresh().catch(report);
            report(error);
        });
    });
}
