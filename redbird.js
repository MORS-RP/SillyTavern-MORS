import { context, KEY } from './library.js';
import { editorBook, editorEntry } from './worlds.js';

// Optional UI adapter. RedBird stays unmodified. All saved state belongs to ST and MORS.
const rootId = 'rbt-wi-root';
const editors = new WeakMap();
const rowSelector = '.rbt-wi-list > .rbt-wi-row, .rbt-wi-list > .rbt-wi-card';
const marker = 'data-mors-rb';
let changeMode, reportError;

function element(tag, cls, text) {
    const node = document.createElement(tag);
    node.className = cls;
    node.setAttribute(marker, '');
    if (tag === 'button') node.type = 'button';
    if (text) node.textContent = text;
    return node;
}

function control(book, uid) {
    const node = element('mors-manual', 'mors-rb-check');
    node.dataset.world = book;
    node.dataset.uid = String(uid);
    return node;
}

// 0.7.4 exposes no UID in its markup, but its Preact row is keyed by the native UID.
// Read only the identity. Never call component methods or match by title, text or position.
// If the shape changes, the independent book list below still works without Preact.
export function keyedRows(tree, book, list) {
    const rows = new Map();
    function visit(v) {
        if (!v) return;
        const el = v.__e ?? v._dom;
        const uid = v.props?.e?.uid;
        if (el?.parentElement === list && Number.isInteger(uid) && v.key === uid && v.props.book === book) {
            rows.set(el, uid);
            return;
        }
        const children = v.__k ?? v._children;
        if (Array.isArray(children)) children.forEach(visit);
    }
    visit(tree);
    return rows;
}

function rowIds(editor, book) {
    const list = editor.querySelector('.rbt-wi-list');
    const ids = new Map();
    if (!list) return ids;
    // Prefer a public UID if RedBird starts including one in its markup.
    for (const row of list.children) {
        if (/^\d+$/.test(row.dataset.uid ?? '')) ids.set(row, Number(row.dataset.uid));
    }
    if (ids.size) return ids;
    for (let root = editor; root; root = root.parentElement) {
        const tree = root.__k ?? root._children;
        if (tree) return keyedRows(tree, book, list);
    }
    return ids;
}

function button(cls) {
    const b = element('button', cls);
    const dot = element('span', 'rbt-wi-dot manual');
    dot.setAttribute('aria-hidden', 'true');
    b.append(dot, 'Manual');
    return b;
}

function clearRow(row) {
    const restored = row.querySelector('[data-mors-deselected]');
    if (restored) {
        restored.classList.add('on');
        restored.setAttribute('aria-pressed', 'true');
        delete restored.dataset.morsDeselected;
    }
    row.querySelectorAll('[' + marker + ']').forEach(n => n.remove());
    const sub = row.querySelector('[data-mors-subtitle]');
    if (sub) delete sub.dataset.morsSubtitle;
    delete row.dataset.morsManual;
    delete row.dataset.morsUid;
    delete row.dataset.morsBook;
}

function renderRow(row, book, entry) {
    if (row.dataset.morsBook !== book || row.dataset.morsUid !== String(entry?.uid)) clearRow(row);
    if (!entry) return;
    row.dataset.morsUid = String(entry.uid);
    row.dataset.morsBook = book;
    row.toggleAttribute('data-mors-manual', entry.manual);
    const sub = row.querySelector('.rbt-wi-sub');
    if (sub) {
        if (entry.manual) sub.dataset.morsSubtitle = sub.textContent.replace(/^[^·]*/, 'Manual ');
        else delete sub.dataset.morsSubtitle;
    }
    const cell = row.querySelector('.rbt-wi-trigcell');
    if (cell) {
        const label = cell.querySelector('.mors-rb-label');
        if (entry.manual && !label) {
            const b = element('button', 'rbt-wi-trig rbt-wi-trigbtn mors-rb-label', 'Manual');
            b.title = 'Open entry to change its trigger';
            b.onclick = () => row.querySelector('button.rbt-wi-main')?.click();
            cell.append(b);
        } else if (!entry.manual) label?.remove();
    }

    const keyword = row.querySelector('.rbt-wi-cardbody > .rbt-wi-seg button:has(.rbt-wi-dot.keyword)');
    if (!keyword) return;
    const group = keyword.parentElement;
    let option = group.querySelector('.mors-rb-mode');
    if (!option) {
        option = button('mors-rb-mode');
        option.onclick = () => {
            if (editorEntry(book, entry.uid)?.manual !== false) return;
            // Let the editor clear its own constant/vector flags before the MORS save.
            if (keyword.getAttribute('aria-pressed') !== 'true') keyword.click();
            changeMode(book, entry.uid, 'manual');
            refreshRedBird();
        };
        group.append(option);
    }
    option.classList.toggle('on', entry.manual);
    option.setAttribute('aria-pressed', String(entry.manual));
    // RedBird represents Manual as an ordinary non-constant, non-vector entry.
    if (entry.manual && keyword.classList.contains('on')) {
        keyword.dataset.morsDeselected = '';
        keyword.classList.remove('on');
        keyword.setAttribute('aria-pressed', 'false');
    } else if (!entry.manual && keyword.hasAttribute('data-mors-deselected')) {
        delete keyword.dataset.morsDeselected;
        if (!group.querySelector('button.on')) {
            keyword.classList.add('on');
            keyword.setAttribute('aria-pressed', 'true');
        }
    }
    const check = row.querySelector('mors-manual.mors-rb-check');
    if (entry.manual && !check) group.after(control(book, entry.uid));
    else if (!entry.manual) check?.remove();
}

// Changing the mode in the independent list must also clear the two native flags.
// Use the latest ST cache (includes pending inline edits) and verify ownership before saving.
async function setFromList(book, entry, manual) {
    const ctx = context();
    const data = await ctx.loadWorldInfo(book);
    const row = data?.entries?.[entry.uid];
    if (data?.[KEY]?.id !== entry.fileId || !row || editorEntry(book, entry.uid)?.ref !== entry.ref) {
        throw Error('This entry is no longer available.');
    }
    if (manual && (row.constant || row.vectorized)) {
        row.constant = row.vectorized = false;
        await ctx.saveWorldInfo(book, data, true);
    }
    if (editorEntry(book, entry.uid)?.ref === entry.ref) await changeMode(book, entry.uid, manual ? 'manual' : 'triggered');
}

function renderList(editor, state, entries) {
    const { book } = state;
    const bar = editor.querySelector('.rbt-lb .rbt-side-filter') ?? editor;
    let pill = bar.querySelector('.mors-rb-filter');
    if (!pill) {
        pill = button('rbt-side-pill mors-rb-filter');
        pill.title = 'Manual entries';
        pill.onclick = () => {
            state.open = !state.open;
            state.all = false;
            schedule(editor);
        };
        if (bar === editor) editor.prepend(pill);
        else bar.append(pill);
    }
    const query = editor.querySelector('.rbt-lb input[type=search]')?.value.toLowerCase().trim() || '';
    const words = query.split(/\s+/).filter(Boolean);
    const matches = [...entries.values()].filter(e => {
        if (!words.length) return true;
        const text = [e.title, ...e.keys, e.content].join('\n').toLowerCase();
        return words.every(w => text.includes(w));
    });
    const manual = matches.filter(e => e.manual);
    const label = 'Manual ' + manual.length;
    if (pill.lastChild.data !== label) pill.lastChild.data = label;
    pill.classList.toggle('on', state.open);
    pill.setAttribute('aria-pressed', String(state.open));
    const nativeKey = bar.querySelector('.rbt-side-pill:has(.rbt-wi-dot.keyword)');
    if (nativeKey) {
        const count = matches.filter(e => !e.manual && !e.constant && !e.vectorized).length;
        if (manual.length) nativeKey.dataset.morsLabel = nativeKey.textContent.replace(/\d+$/, String(count));
        else delete nativeKey.dataset.morsLabel;
    }
    editor.toggleAttribute('data-mors-keywords', !!nativeKey?.classList.contains('on'));
    editor.toggleAttribute('data-mors-list', state.open);
    const previous = editor.querySelector('.mors-rb-list');
    if (!state.open) {
        previous?.remove();
        state.signature = '';
        return;
    }
    const shown = state.all ? matches : manual;
    const signature = JSON.stringify([state.all, shown.map(e => [e.uid, e.ref, e.title, e.manual, e.disabled])]);
    if (previous && signature === state.signature) return;
    state.signature = signature;
    const panel = element('div', 'mors-rb-list');
    const all = element('label', 'checkbox_label');
    const input = element('input', '');
    input.type = 'checkbox';
    input.checked = state.all;
    input.onchange = () => { state.all = input.checked; schedule(editor); };
    all.append(input, 'Show all entries');
    panel.append(all);
    if (!shown.length) panel.append(element('div', 'mors-rb-empty', 'No matching entries'));
    for (const e of shown) {
        const line = element('div', 'mors-rb-item');
        const title = element('span', 'mors-rb-name', e.title);
        title.prepend(element('small', '', '#' + e.uid + ' '));
        line.append(title);
        if (state.all) {
            const mode = button('rbt-side-pill mors-rb-set');
            mode.setAttribute('aria-pressed', String(e.manual));
            mode.classList.toggle('on', e.manual);
            mode.title = e.manual ? 'Switch to Keyword' : 'Activate this entry manually for each chat.';
            mode.onclick = () => {
                mode.disabled = true;
                setFromList(book, e, !e.manual).catch(reportError).finally(() => {
                    mode.disabled = false;
                    schedule(editor);
                });
            };
            line.append(mode);
        }
        if (e.manual) line.append(control(book, e.uid));
        panel.append(line);
    }
    if (previous) previous.replaceWith(panel);
    else (editor.querySelector('.rbt-lb') ?? pill).after(panel);
}

function clearEditor(editor) {
    editor.querySelectorAll('[data-mors-uid]').forEach(clearRow);
    editor.querySelectorAll('.mors-rb-list, .mors-rb-filter').forEach(n => n.remove());
    editor.querySelectorAll('[data-mors-label]').forEach(n => delete n.dataset.morsLabel);
    editor.removeAttribute('data-mors-list');
    editor.removeAttribute('data-mors-keywords');
}

function render(editor, state) {
    const book = editor.querySelector('.rbt-wi-title-h')?.title
        ?? (editor.closest('#' + rootId) && document.querySelector('#world_editor_select')?.selectedOptions[0]?.textContent);
    const entries = book && editorBook(book);
    // Avoid duplicate controls on 0.5.0's local build or a future native implementation.
    if (!entries || editor.querySelector('.rbt-wi-dot.manual:not([data-mors-rb]), mors-manual:not([data-mors-rb]), .rbt-lb.managing')) {
        if (state.book) clearEditor(editor);
        state.book = '';
        return;
    }
    if (state.book !== book) {
        clearEditor(editor);
        Object.assign(state, { book, open: false, all: false, signature: '' });
    }
    renderList(editor, state, entries);
    try {
        const rows = rowIds(editor, book);
        for (const row of editor.querySelectorAll(rowSelector)) {
            const uid = rows.get(row);
            if (uid !== undefined || row.hasAttribute('data-mors-uid')) renderRow(row, book, entries.get(uid));
        }
    } catch (error) {
        // Keep the independent list usable even if a future RedBird changes renderers.
        editor.querySelectorAll('[data-mors-uid]').forEach(clearRow);
        if (!state.warned) console.warn('[MORS] RedBird inline controls unavailable', error);
        state.warned = true;
    }
}

// Observe only editor mounts and rendered children. Chat, selection and activation
// come from the normal ST events and the linked MORS document.
function schedule(editor) {
    if (!editor || !changeMode) return;
    let state = editors.get(editor);
    if (!state) {
        const observer = new MutationObserver(() => schedule(editor));
        state = { observer };
        editors.set(editor, state);
        editor.addEventListener('input', e => {
            if (e.target.matches('.rbt-lb input[type=search]')) schedule(editor);
        });
        editor.addEventListener('click', e => {
            const button = e.target.closest('button');
            if (!button || button.hasAttribute(marker) || !state.book) return;
            if (button.closest('.rbt-lb')) {
                state.open = false;
                schedule(editor);
            }
            const card = button.closest('.rbt-wi-card[data-mors-manual]');
            if (!card || !button.matches('.rbt-wi-cardbody > .rbt-wi-seg > button:has(.rbt-wi-dot)')) return;
            const uid = Number(card.dataset.morsUid);
            changeMode(card.dataset.morsBook, uid, button.querySelector('.constant') ? 'always' : 'triggered');
            schedule(editor);
        }, true);
    }
    if (state.scheduled) return;
    state.scheduled = true;
    queueMicrotask(() => {
        state.scheduled = false;
        state.observer.disconnect();
        if (!editor.isConnected) return;
        try { render(editor, state); }
        catch (error) {
            clearEditor(editor);
            console.warn('[MORS] RedBird editor', error);
        } finally {
            state.observer.observe(editor, { subtree: true, childList: true, attributes: true, attributeFilter: ['title', 'aria-pressed'] });
        }
    });
}

export function refreshRedBird() {
    if (changeMode) document.querySelectorAll('.rbt-wi').forEach(schedule);
}

export function connectRedBird(change, report) {
    changeMode = change;
    reportError = report;
    const holder = document.getElementById('wi-holder');
    if (!holder) return;
    const mount = new MutationObserver(refreshRedBird);
    const attach = () => {
        mount.disconnect();
        const root = document.getElementById(rootId);
        if (root) mount.observe(root, { childList: true });
        refreshRedBird();
    };
    new MutationObserver(attach).observe(holder, { childList: true });
    attach();
    // RedBird can also mount a separate editor in the Toolbox.
    document.addEventListener('animationstart', e => {
        if (e.animationName === 'mors-rb-mounted' && e.target.matches('.rbt-wi')) schedule(e.target);
    });
}
