import { saveVariable } from './state.js';

function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text != null) element.textContent = text;
    if (className) element.className = className;
    return element;
}

const scopeLabels = {
    chat: 'This chat', global: 'Global', turn: 'This turn', picks: 'Stable picks', opt: 'Preset options', state: 'Shared state',
};

// MORS State §10.2: a host should let the user choose and default to `message`, so that a
// correction does not disappear when the user swipes. Kept for this page only.
let manualScope = 'message';
function scopeChoice() {
    const label = node('label', 'Changes apply to ', 'mors-manual-scope');
    const select = node('select', null, 'text_pole');
    select.add(new Option('This message, every swipe', 'message'));
    select.add(new Option('This swipe only', 'swipe'));
    select.value = manualScope;
    select.setAttribute('aria-label', 'Changes apply to');
    select.onchange = () => { manualScope = select.value; };
    label.append(select);
    return label;
}

// Keep disclosure preferences for this page only. The three views stay independent.
const expanded = new Map();
export function stateGroup(surface, scope, count) {
    const key = surface + ':' + scope;
    const group = node('details', null, 'mors-state-scope');
    group.dataset.scope = scope;
    const summary = node('summary');
    summary.append(node('span', scopeLabels[scope]), node('span', count, 'mors-scope-count'));
    group.append(summary);
    group.open = expanded.get(key) ?? (scope === 'chat' || (surface !== 'recorded' && scope === 'global'));
    group.ontoggle = () => {
        if (group.isConnected && !group.hasAttribute('data-before-filter')) expanded.set(key, group.open);
    };
    return group;
}

// Search must reach collapsed groups without changing the user's layout.
export function filterStateGroups(body, term) {
    for (const group of body.querySelectorAll('.mors-state-scope')) {
        const rows = group.querySelectorAll('[data-variable], .mors-trace-line');
        const count = group.querySelector('.mors-scope-count');
        if (term) {
            group.dataset.beforeFilter ??= String(group.open);
            const matches = Array.from(rows).filter(row => !row.hidden).length;
            group.hidden = matches === 0;
            group.open = matches > 0;
            count.textContent = matches + ' / ' + rows.length;
        } else if (group.hasAttribute('data-before-filter')) {
            group.hidden = false;
            group.open = group.dataset.beforeFilter === 'true';
            delete group.dataset.beforeFilter;
            count.textContent = rows.length;
        }
    }
}

function variableField(view, scope, name, type, group, stateButton, declaration) {
    const path = scope === 'picks' ? 'pick(' + name + ')' : scope + '.' + name;
    const value = scope === 'turn' ? declaration?.default ?? null : view[scope][name];
    const field = node('details');
    field.name = group;
    field.dataset.variable = path;
    const summary = node('summary', type ? path + ' · ' + type : path);
    const plain = typeof value === 'string' && (type === 'text' || type === 'any' || scope === 'picks');
    const preview = plain && value ? value : JSON.stringify(value);
    summary.append(node('small', preview.slice(0, 160)));
    field.append(summary);
    if (declaration?.description) field.append(node('small', declaration.description));
    if (scope === 'turn' || scope === 'picks') {
        field.append(node('pre', JSON.stringify(value, null, 2)));
        return field;
    }
    const input = node(type === 'bool' ? 'select' : type === 'number' ? 'input' : 'textarea', null, 'text_pole');
    input.setAttribute('aria-label', path);
    if (type === 'bool') {
        for (const option of ['true', 'false', 'null']) input.add(new Option(option, option));
    }
    input.value = plain ? value : JSON.stringify(value, null, 2);
    if (input.tagName === 'TEXTAREA') input.rows = Math.min(7, Math.max(2, input.value.split('\n').length));
    field.append(input);
    // For text and untyped strings the normal editor accepts literal, multiline
    // text. JSON mode also allows null, and type changes for 'any'.
    const format = node('input');
    format.type = 'checkbox';
    format.checked = !plain;
    if (type === 'any' || type === 'text') {
        const label = node('label', 'JSON', 'checkbox_label');
        label.prepend(format);
        field.append(label);
        format.onchange = () => {
            if (format.checked) input.value = JSON.stringify(input.value);
            else {
                try {
                    const parsed = JSON.parse(input.value);
                    if (typeof parsed === 'string' || parsed === null) input.value = parsed ?? '';
                } catch { /* Leave a draft as literal text. */ }
            }
        };
    } else if (['list', 'map'].includes(type)) field.append(node('small', 'JSON'));
    const controls = node('div', null, 'mors-row');
    controls.append(stateButton('Save value', async () => {
        let next = input.value;
        if (format.checked) {
            try { next = JSON.parse(next); }
            catch { throw Error('Enter a valid JSON value with finite numbers.'); }
        }
        await saveVariable(view, scope, name, next, false, manualScope);
        return 'Saved · ' + path;
    }), stateButton('Restore default', async () => {
        await saveVariable(view, scope, name, null, true, manualScope);
        return 'Default restored · ' + path;
    }));
    field.append(controls);
    return field;
}

export function renderVariables(fields, view, surface, stateButton) {
    const declarations = new Map(view.variables.map(v => [v.scope + '.' + v.name, v]));
    const hints = {
        chat: 'Edits attach to the last message, for every swipe or for the selected one.',
        global: 'Changes apply to all chats using this preset.',
        turn: 'Starting values only. These reset at the start of each turn.',
        picks: 'Selections saved by the preset. Read-only.',
    };
    for (const scope of ['chat', 'global', 'turn', 'picks']) {
        const entries = scope === 'picks' ? Object.keys(view.picks).map(key => [key, null]) : Object.entries(view.types[scope]);
        if (!entries.length) continue;
        const group = stateGroup(surface, scope, entries.length);
        group.append(node('small', hints[scope], 'mors-scope-hint'));
        if (scope === 'chat' && view.tail) group.append(scopeChoice());
        for (const [name, type] of entries) {
            group.append(variableField(view, scope, name, type, surface + '_' + scope, stateButton, declarations.get(scope + '.' + name)));
        }
        fields.append(group);
    }
}
