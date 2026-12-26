import { KEY, context, library, selection } from './library.js';
import { traceSettings, unpackTrace } from './trace.js';
import { readState } from './state.js';
import { filterStateGroups, renderVariables, stateGroup } from './state-editor.js';

let active = () => false;
const list = value => Array.isArray(value) ? value : [];
const join = (...items) => items.filter(x => x != null && x !== '').join(' · ');
const label = id => library().find(f => f.id === id)?.name ?? id;
const unit = value => Number.isFinite(value) ? value + ' units' : '';
const hidden = value => Number.isFinite(value?.$redacted?.length);
const show = value => hidden(value) ? join('Hidden', value.$redacted.length + ' chars') : value;
const pretty = value => typeof value === 'string' ? value : hidden(value) ? show(value)
    : JSON.stringify(value, (_, v) => show(v), 2);

function element(tag, text, cls) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    return node;
}

function button(text, cls, click) {
    const node = element('button', text, cls);
    node.type = 'button';
    node.onclick = click;
    return node;
}

let stateChanged;

export function mountTraceSettings(onStateChanged) {
    stateChanged = onStateChanged;
    const fields = Object.fromEntries(['enabled', 'text', 'keys'].map(k => [k, document.getElementById('mors_trace_' + k)]));
    function update() {
        const saved = traceSettings();
        for (const [key, input] of Object.entries(fields)) {
            input.checked = saved[key];
            input.disabled = key !== 'enabled' && !saved.enabled;
        }
    }
    for (const [key, input] of Object.entries(fields)) {
        input.onchange = () => {
            const ctx = context();
            const settings = ctx.extensionSettings[KEY] ??= {};
            settings.trace = { ...traceSettings(ctx), [key]: input.checked };
            ctx.saveSettingsDebounced();
            update();
        };
    }
    update();
}

function available(data) {
    return data && (data.traces?.length || data.traceActions?.length
        || (!data.traceDisabled && (data.commit || data.activated?.length || data.manual)));
}

export function refreshTraceButtons() {
    const ctx = context();
    for (const row of document.querySelectorAll('#chat > .mes[mesid]')) {
        const toolbar = row.querySelector('.mes_buttons');
        if (!toolbar) continue;
        const old = toolbar.querySelector('.mors-trace-button');
        const current = ctx.chat[Number(row.getAttribute('mesid'))];
        if (!active() || !available(current?.extra?.[KEY])) {
            old?.remove();
            continue;
        }
        if (old) continue;
        const control = button(null, 'mes_button mors-trace-button fa-solid fa-diagram-project', event => {
            event.stopPropagation();
            const index = Number(row.getAttribute('mesid'));
            // Read the current swipe on click. ST reuses the same row for every swipe.
            const message = context().chat[index];
            if (active() && available(message?.extra?.[KEY])) openTrace(index, message).catch(onError);
        });
        control.title = 'View MORS Trace';
        control.setAttribute('aria-label', control.title);
        toolbar.prepend(control);
    }
}

let onError;
export function connectTrace(isEnabled, report) {
    active = isEnabled;
    onError = report;
    const { eventTypes, eventSource } = context();
    let frame;
    function schedule() {
        if (frame) return;
        frame = requestAnimationFrame(() => { frame = undefined; refreshTraceButtons(); });
    }
    for (const event of ['APP_READY', 'CHAT_CHANGED', 'MORE_MESSAGES_LOADED', 'USER_MESSAGE_RENDERED',
        'CHARACTER_MESSAGE_RENDERED', 'MESSAGE_SWIPED', 'MESSAGE_SWIPE_DELETED', 'MESSAGE_RECEIVED',
        'MESSAGE_UPDATED', 'MESSAGE_EDITED', 'MESSAGE_DELETED', 'GENERATION_ENDED']) {
        if (eventTypes[event]) eventSource.on(eventTypes[event], schedule);
    }
    schedule();
}

function reasons() {
    return {
        toggle_off: 'Switched off', when_false: 'Condition was false', generation_type: 'Other generation type',
        source_empty: 'Empty source', empty: 'No text produced', trimmed: 'Removed to fit the budget',
        disabled: 'Disabled', invalid: 'Invalid', manual_not_requested: 'Manual activation not requested',
        no_key_match: 'No matching key', secondary_logic: 'Secondary condition failed',
        budget_cut: 'Did not fit the budget', budget_overflowed: 'Budget already full',
        group_lost: 'Another group entry won', chance: 'Probability check failed',
        unbound_slot: 'Missing placement slot', unbound_outlet: 'Missing outlet', dropped: 'Removed during assembly',
        constant: 'Always active', manual: 'Manual activation', key: 'Matched a key',
        regex: 'Matched a pattern', recursion: 'Activated by another entry', sticky: 'Still active',
        send: 'User message', edit: 'Message edited', reprocess: 'Captures reprocessed',
        committed: 'Saved', cooldown: 'Cooling down', delay: 'Waiting for more messages',
        window: 'Outside the message range', limit: 'Limit reached', timeout: 'Timed out',
        max_activations: 'Activation limit reached', state_condition: 'State condition was false',
        normal: 'Reply', swipe: 'Swipe', continue: 'Continuation', regenerate: 'Regeneration',
    };
}

function bookReferences(books) {
    const names = new Map(books.map((b, i) => [b.binding, typeof b.name === 'string' ? b.name : 'Book ' + (i + 1)]));
    return value => {
        const [id, entry] = typeof value === 'string' ? value.split('/') : [value?.binding, value?.entry];
        return [names.get(id) ?? id, entry].filter(Boolean).join(' / ');
    };
}

function origin(source = {}, ref) {
    const lore = source.lore == null ? [] : Array.isArray(source.lore) ? source.lore : [source.lore];
    return join(source.block, source.history, source.continue, source.examples, ...lore.map(ref));
}

function saveJson(doc, index, swipe, part) {
    const url = URL.createObjectURL(new Blob([JSON.stringify(doc, null, 2)], { type: 'application/json' }));
    const link = element('a');
    link.href = url;
    link.download = 'message-' + index + '-swipe-' + (swipe + 1) + '-part-' + (part + 1) + '.trace.mors.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
}

// The trace can be redacted, and may refer to a much earlier turn. Only open
// the live editor on request. Never use a recorded value as a form default.
function addStateEditor(body, source, filter, onSaved) {
    const { index, swipe, data, id, presetId } = source;
    const toolbar = element('div', null, 'mors-live-bar');
    const editor = element('section', null, 'mors-live-editor');
    const heading = element('strong', 'Preset variables');
    const status = element('small', null, 'mors-live-status');
    status.setAttribute('role', 'status');
    const fields = element('div', null, 'mors-state-fields');
    const open = button('Edit variables', 'menu_button mors-edit-variables', toggle);
    open.setAttribute('aria-expanded', 'false');
    editor.hidden = true;
    editor.append(status, fields);
    // Reveal the controls when a field opens near the bottom of the report.
    // Keep the summary in view for larger JSON editors.
    fields.addEventListener('toggle', event => {
        const field = event.target;
        if (!field.open || !field.isConnected || !field.hasAttribute('data-variable')) return;
        const bounds = body.getBoundingClientRect();
        const rect = field.getBoundingClientRect();
        body.scrollTop += Math.max(0, Math.min(rect.top - bounds.top, rect.bottom - bounds.bottom + 8));
    }, true);
    toolbar.append(heading, open);
    body.append(toolbar, editor);
    let busy = false;
    let revision = 0;

    function checkSource() {
        const ctx = context();
        const message = ctx.chat[index];
        if (message?.extra?.[KEY] !== data || (message.swipe_id ?? 0) !== swipe) {
            throw Error('The source message changed. Reopen Trace.');
        }
        if (!id || selection(ctx).preset !== id) {
            throw Error('Select the preset used for this trace to edit its variables.');
        }
    }

    function notice(text, failed = false) {
        status.textContent = text;
        status.classList.toggle('mors-error', failed);
    }

    function actionButton(title, action) {
        return button(title, 'menu_button', async () => {
            if (busy) return;
            busy = true;
            open.disabled = true;
            try {
                checkSource();
                const message = await action();
                stateChanged?.();
                refreshTraceButtons();
                onSaved();
                if (editor.isConnected) await load(message);
            } catch (error) {
                notice(error.message, true);
                status.scrollIntoView({ block: 'nearest' });
            } finally {
                open.disabled = false;
                busy = false;
            }
        });
    }

    async function load(message = '') {
        const current = ++revision;
        fields.replaceChildren();
        notice('Loading variables…');
        try {
            checkSource();
            const view = await readState();
            if (!editor.isConnected || current !== revision) return;
            checkSource();
            if (!view || view.id !== id || (presetId && view.presetId !== presetId)) {
                throw Error('The active preset does not match this trace.');
            }
            view.source = { index, data, swipe };
            const target = view.length ? 'Message #' + (view.length - 1) : 'Start of chat';
            const variant = view.tail?.swipes?.length > 1 ? 'Swipe ' + ((view.swipe ?? 0) + 1) : '';
            notice(join(message, target, variant, 'The recorded trace stays unchanged.'));
            renderVariables(fields, view, 'mors_trace_edit', actionButton);
            if (!fields.childElementCount) fields.append(element('small', 'This preset has no variables or picks.'));
            filter();
        } catch (error) {
            if (current === revision) notice(error.message, true);
        }
    }

    function toggle() {
        editor.hidden = !editor.hidden;
        open.setAttribute('aria-expanded', String(!editor.hidden));
        open.textContent = editor.hidden ? 'Edit variables' : 'Done editing';
        heading.textContent = editor.hidden ? 'Preset variables' : 'Current variables';
        if (!editor.hidden) load();
        else {
            revision++;
            fields.replaceChildren();
        }
    }
}

// Older traces recorded bare operations instead of named capture batches.
function captureOps(commit) {
    return list(commit?.captures).flatMap(part => Array.isArray(part?.ops)
        ? part.ops.map(op => ({ ...op, capture: part.capture, binding: part.binding }))
        : [part]);
}

// Project only the saved (possibly redacted) document. A variable may be read
// or written by many blocks, including through nested map and list paths.
export function recordedState(assembly, commit) {
    const groups = new Map(['chat', 'global', 'turn', 'picks', 'opt'].map(scope => [scope, new Map()]));
    function entry(scope, name) {
        if (!groups.has(scope)) groups.set(scope, new Map());
        const group = groups.get(scope);
        const path = scope === 'picks' ? 'pick(' + name + ')' : scope + '.' + name;
        if (!group.has(path)) group.set(path, {});
        return group.get(path);
    }
    for (const [phase, state] of [['Before assembly', assembly.snapshot], ['Staged changes', assembly.staged], ['After reply', commit?.state_after]]) {
        for (const scope of ['chat', 'picks']) {
            for (const [name, value] of Object.entries(state?.[scope] ?? {})) entry(scope, name)[phase] = value;
        }
        for (const [ns, values] of Object.entries(state?.namespaces ?? {})) {
            for (const [name, value] of Object.entries(values)) entry('state', ns + '.' + name)[phase] = value;
        }
    }
    for (const [name, value] of Object.entries(assembly.options ?? {})) entry('opt', name).Value = value;
    for (const pick of list(assembly.picks)) (entry('picks', pick.key).Picks ??= []).push(pick);
    function record(path, label, event) {
        const match = /^(chat|turn|global|opt)\.([a-z0-9_]+)/i.exec(path)
            ?? /^(state)\.([a-z0-9_]+\.[a-z0-9_]+)/i.exec(path);
        if (match) (entry(match[1], match[2])[label] ??= []).push(event);
    }
    for (const read of list(assembly.reads)) record(read.path, 'Assembly reads', read);
    for (const write of list(assembly.writes)) record(write.target, 'Writes', write);
    for (const read of list(commit?.reads)) record(read.path, 'Reply reads', read);
    for (const capture of captureOps(commit?.commit)) record(capture.var, 'Captures', capture);
    for (const part of list(commit?.commit?.lore)) {
        for (const op of list(part.ops)) record(op.var, 'Lore effects', { ...op, ref: part.ref });
    }
    for (const op of list(commit?.commit?.fallbacks)) record(op.var, 'Fallbacks', op);
    return groups;
}

function stateSummary(record) {
    for (const phase of ['After reply', 'Staged changes', 'Value', 'Before assembly']) {
        if (Object.hasOwn(record, phase)) return pretty(record[phase]).slice(0, 100);
    }
    const last = record.Writes?.at(-1) ?? record.Picks?.at(-1) ?? record['Reply reads']?.at(-1) ?? record['Assembly reads']?.at(-1);
    return last && Object.hasOwn(last, 'value') ? pretty(last.value).slice(0, 100) : '';
}

function renderReport(box, data, item, doc, error, index, swipe, part) {
    const t = doc?.turns[0];
    const a = t?.assembly;
    const stage = t?.commit;
    const run = doc?.run;
    const why = reasons();
    const reason = key => Object.hasOwn(why, key) ? why[key] : key;
    const actions = list(data.traceActions);
    // Engine 0.2.0–0.2.1 saved these stops separately when the schema lacked their reasons.
    const stops = t?.entries ? [] : list(doc?.extensions?.['mors-rp.lore02']?.stops);
    const entries = list(t?.entries ?? item?.lore?.entries);
    const ref = bookReferences(list(run?.books ?? item?.lore?.books));
    const diagnostics = [run, t, a, stage, item?.lore].flatMap(s => list(s?.diagnostics));
    const budget = item?.budget;
    const title = element('div', null, 'mors-trace-meta');
    if (doc) {
        title.append(element('strong', join(reason(t.generation), run.preset?.id, t.model?.id)));
        const used = budget?.used ?? a.budget?.used;
        const limit = budget?.limit ?? a.budget?.limit;
        const tokens = used == null ? '' : used + (limit != null ? ' / ' + limit : '') + ' ' + (budget?.measured ? 'tokens' : 'estimated units');
        title.append(element('small', join(tokens, run.includes_text ? 'Text included' : 'Text hidden',
            run.includes_keys ? 'Book keys included' : 'Book keys hidden', 'Trace ' + doc.version)));
        const download = button('Download Trace', 'menu_button mors-trace-download', () => saveJson(doc, index, swipe, part));
        download.prepend(element('i', null, 'fa-solid fa-download'));
        title.append(download);
    } else {
        const note = error || (item?.lore ? 'Standalone lore activation. SillyTavern assembled the prompt.'
            : actions.some(e => e.kind === 'send') ? 'User message processing. Open the reply for the generation trace.'
                : 'No full trace was recorded. Only saved message data is available.');
        title.append(element('small', note));
    }
    box.append(title);
    const nav = element('div', null, 'mors-trace-nav');
    const body = element('div', null, 'mors-trace-body');
    const search = element('input', null, 'text_pole mors-trace-search');
    search.type = 'search';
    search.placeholder = 'Filter this section';
    search.setAttribute('aria-label', search.placeholder);
    box.append(nav, search, body);
    const tabs = [];
    function tab(id, text, count, draw) {
        const control = button(text, '', () => {
            for (const other of tabs) other.setAttribute('aria-pressed', String(other === control));
            body.replaceChildren();
            body.scrollTop = 0;
            search.value = '';
            search.hidden = id === 'json';
            draw();
            if (!body.childElementCount) body.append(element('small', 'No records.'));
        });
        control.dataset.section = id;
        if (count != null) control.append(element('small', count));
        tabs.push(control);
        nav.append(control);
        return control;
    }
    function row(name, detail, content, status = '', parent = body) {
        const expandable = content !== undefined && !hidden(content);
        const line = element(expandable ? 'details' : 'div', null, 'mors-trace-line');
        const header = element(expandable ? 'summary' : 'div');
        const caption = element('span', null, 'mors-trace-caption');
        caption.append(element('b', name), element('small', join(detail, hidden(content) ? show(content) : '')));
        header.append(caption);
        if (status) header.className = 'mors-trace-' + status;
        line.append(header);
        if (expandable) line.append(element('pre', pretty(content)));
        parent.append(line);
    }
    search.oninput = () => {
        const term = search.value.toLocaleLowerCase().trim();
        for (const line of body.querySelectorAll('.mors-trace-line, [data-variable]')) {
            line.hidden = !line.textContent.toLocaleLowerCase().includes(term);
        }
        filterStateGroups(body, term);
        body.scrollTop = 0;
    };
    if (a) {
        tab('prompt', 'Prompt', list(a.messages).length, () => {
            for (const m of list(a.messages)) row(join('#' + m.index, m.role, origin(m.origin, ref)), unit(m.units), m.content);
            for (const m of list(a.removed)) row('Removed to fit the budget', join(m.kind, m.count), m, 'muted');
        });
        const blocks = list(a.blocks);
        tab('blocks', 'Blocks', blocks.filter(b => b.ran).length + '/' + blocks.length, () => {
            const byBlock = new Map();
            for (const r of list(a.reads)) {
                if (!byBlock.has(r.block)) byBlock.set(r.block, []);
                byBlock.get(r.block).push(r);
            }
            const messages = new Map(list(a.messages).map(m => [m.index, m]));
            for (const b of blocks) {
                const lines = list(b.messages).map(id => messages.get(id)).filter(Boolean)
                    .map(m => '#' + m.index + ' · ' + m.role + '\n' + show(m.content));
                const reads = list(byBlock.get(b.id)).map(r => r.path + ' = ' + pretty(r.value));
                if (reads.length) lines.push('Variable reads\n' + reads.join('\n'));
                row(b.id, join(reason(b.reason) || 'Ran', unit(b.units)), lines.length ? lines.join('\n\n') : b, b.ran ? 'ok' : 'muted');
            }
        });
    }
    if (entries.length || stops.length || item?.lore) {
        tab('lore', 'Lore', stops.length ? stops.length + ' stopped' : entries.filter(e => e.result === 'delivered').length + '/' + entries.length, () => {
            for (const stop of stops) row(ref(stop.ref), reason(stop.reason), stop, 'muted');
            const cost = t?.budget ?? item?.lore?.budget;
            if (cost) row('Lore budget', join(unit(cost.used), cost.limit != null ? '/ ' + cost.limit : ''), cost);
            for (const e of entries) {
                const cause = join(reason(e.reason ?? e.via), ...list(e.woken_by).map(ref),
                    ...list(e.matched_keys).filter(key => typeof key === 'string'));
                const result = e.result === 'delivered' ? 'Sent' : e.result === 'fired_empty' ? 'No text produced' : 'Skipped';
                row(ref(e.ref ?? e.entry), join(result, cause, unit(e.cost?.units)), e, e.result === 'delivered' ? 'ok' : 'muted');
            }
        });
    }
    function editState() {
        const id = item?.preset ?? data.preset;
        addStateEditor(body, { index, swipe, data, id, presetId: run?.preset?.id }, search.oninput, () => {
            if (data.traceActions?.length) events.hidden = false;
        });
    }
    if (a) {
        tab('state', 'State', null, () => {
            editState();
            body.append(element('strong', 'Recorded state', 'mors-recorded-heading'));
            const recorded = element('div', null, 'mors-recorded-groups');
            for (const [scope, variables] of recordedState(a, stage)) {
                if (!variables.size) continue;
                const group = stateGroup('recorded', scope, variables.size);
                for (const [path, record] of variables) row(path, stateSummary(record), record, '', group);
                recorded.append(group);
            }
            if (!recorded.childElementCount) recorded.append(element('small', 'No variables recorded.'));
            body.append(recorded);
        });
        tab('reply', 'Reply', null, () => {
            if (!stage) return;
            row('Reply before captures', reason(stage.status), stage.R);
            row('Stored text', '', stage.stored);
            row('Display text', '', stage.display);
            if (stage.reasoning && Object.values(stage.reasoning).some(v => hidden(v) ? v.$redacted.length : v)) {
                row('Reasoning', '', stage.reasoning);
            }
            for (const c of list(stage.captures)) {
                const matches = list(c.matches).length;
                row(c.id, !c.ran ? 'Skipped' : matches ? 'Matches · ' + matches : 'No match', c, matches ? 'ok' : 'muted');
            }
            if (stage.commit?.capture_error) row('capture.error', '', stage.commit.capture_error, 'warning');
            for (const failure of list(stage.commit?.capture_errors)) row('capture.error', join(failure.capture, failure.reason), failure, 'warning');
            for (const transform of [...list(a.transforms), ...list(stage.transforms)]) {
                row(transform.transform, join(transform.effect, transform.result), transform);
            }
        });
    }
    const events = tab('events', 'Events', null, () => {
        for (const event of [...list(doc?.events), ...list(data.traceActions)]) {
            row(event.kind === 'manual' ? 'State edited' : reason(event.kind),
                join(event.message_id, label(event.preset)), event);
        }
    });
    events.hidden = !actions.length && !doc?.events?.length;
    if (diagnostics.length) tab('diagnostics', 'Diagnostics', diagnostics.length, () => {
        for (const d of diagnostics) row(d.code, join(d.severity, d.path), d, 'warning');
    });
    if (doc) tab('json', 'JSON', null, () => {
        body.append(element('pre', JSON.stringify(doc, null, 2)));
    });
    if (!doc && !item?.lore && (data.commit || data.activated?.length || data.manual)) {
        tab('saved', 'Saved data', null, () => {
            for (const key of list(data.activated)) row(ref(key), 'Activated');
            for (const op of [...list(data.commit?.template), ...captureOps(data.commit)]) row(op.var, op.op);
            for (const batches of Object.values(data.manual ?? {})) {
                for (const batch of list(batches)) for (const op of list(batch.ops)) row(op.var, 'State edited');
            }
        });
    }
    if (!a && data.preset && !item?.lore) tab('state', 'State', null, editState);
    const first = tabs.find(control => !control.hidden);
    if (!first) search.hidden = true;
    first?.click();
}

async function openTrace(index, message) {
    const ctx = context();
    const data = message.extra[KEY];
    const swipe = message.swipe_id ?? 0;
    const variants = message.swipes?.length ?? 0;
    const items = list(data.traces);
    const root = element('div', null, 'mors-trace');
    const bar = element('div', null, 'mors-trace-bar');
    const title = element('strong', join('MORS Trace', '#' + index, variants > 1 ? 'Swipe ' + (swipe + 1) + '/' + variants : ''));
    title.prepend(element('i', null, 'fa-solid fa-diagram-project'));
    bar.append(title);
    const report = element('div', null, 'mors-trace-report');
    root.append(bar, report);
    let revision = 0;
    async function select(part) {
        const current = ++revision;
        const item = items[part];
        let doc, error;
        try {
            if (item?.trace) doc = await unpackTrace(item.trace);
            if (revision !== current) return;
            report.replaceChildren();
            renderReport(report, data, item, doc, null, index, swipe, part);
        } catch (e) {
            if (revision !== current) return;
            error = item?.trace?.error ? e.message : 'Could not read the recorded MORS trace.';
            report.replaceChildren();
            renderReport(report, data, {}, null, error, index, swipe, part);
        }
    }
    if (items.length > 1) {
        const picker = element('select', null, 'text_pole');
        picker.setAttribute('aria-label', 'Generation');
        for (let i = 0; i < items.length; i++) picker.add(new Option('Generation ' + (i + 1), i));
        picker.selectedIndex = items.length - 1;
        picker.onchange = () => select(picker.selectedIndex).catch(onError);
        bar.append(picker);
    }
    await select(items.length - 1);
    if (context().chat[index] !== message || message.extra?.[KEY] !== data || (message.swipe_id ?? 0) !== swipe) return;
    await ctx.callGenericPopup(root, ctx.POPUP_TYPE.TEXT, '', { wider: true, leftAlign: true, okButton: 'Close Trace' });
}
