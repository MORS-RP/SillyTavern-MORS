import { editBlock, promptRow, stripRows } from '../prompts.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { configure, describe, inspectDocument, selection, setManual, fileName, KEY } from '../library.js';
import { readState, saveVariable } from '../state.js';
import { packTrace, unpackTrace, traceSettings } from '../trace.js';
import { recordedState } from '../trace-viewer.js';
import { applyPrompt, applySampling, historyOf, withLore, prepare, acceptReply, acceptAlternatives, processStored, refreshReasoning, reprocessLast } from '../bridge.js';
import { menuName, showChatPreset, syncPresets, unlinkPreset } from '../presets.js';
import { activate, loadLorebooks, init } from '../vendor/engine/index.js';

const preset = 'mors-' + 'a'.repeat(32);
const book = 'mors-' + 'b'.repeat(32);
const manual = book + '/storm';
const p = await readFile('test/fixtures/ru/harbour.preset.mors.json', 'utf8');
const b = await readFile('test/fixtures/ru/harbour.lore.mors.json', 'utf8');
const source = new Map([[preset, p], [book, b]]);
let ctx;
globalThis.SillyTavern = { getContext: () => ctx };
globalThis.fetch = async path => {
    assert.match(path, /^\/user\/files\/mors-[a-f0-9]{32}\.json$/);
    const json = source.get(path.slice(12, -5));
    return new Response(json, { status: json ? 200 : 404 });
};

test.beforeEach(() => {
    ctx = {
        chat: [{ name: 'Лев', is_user: true, mes: 'Где маяк?' }],
        name1: 'Лев', name2: 'Лира', mainApi: 'openai', characters: [], chatCompletionSettings: { openai_max_context: 8192 },
        getCharacterCardFields: () => ({ description: 'Смотритель маяка', persona: 'Капитан', scenario: 'Сумерки' }),
        extensionSettings: { [KEY]: { files: [{ kind: 'preset', id: preset }, { kind: 'lore', id: book }] } },
        chatMetadata: { [KEY]: { enabled: true, books: [book], preset, manual: [manual] } },
        getCurrentChatId: () => 'chat', translate: s => s, saveChat: async () => {},
    };
});

test('accepts UTF-8/BOM files and rejects other formats, schema failures and duplicate IDs', async () => {
    assert.equal((await inspectDocument('\uFEFF' + p)).kind, 'preset');
    assert.equal((await inspectDocument(b)).count, 3);
    await assert.rejects(inspectDocument('{'), /Invalid JSON/);
    await assert.rejects(inspectDocument('{"format":"mors.trace","version":"0.3"}'), /Expected MORS/);
    await assert.rejects(inspectDocument(p.replace('"0.1"', '"0.2"')), /Expected MORS/);
    await assert.rejects(inspectDocument(p.replace('"blocks"', '"bad"')), /preset.invalid/);
    await assert.rejects(inspectDocument(b.replace('"storm"', '"ferry"')), /duplicate_id/);
});

test('filters untrusted chat references and never opens an arbitrary URL', async () => {
    ctx.chatMetadata[KEY].books.push('../../other');
    assert.equal(selection().missing, true);
    assert.deepEqual(selection().books, [book]);
    assert.throws(() => fileName('../other'));
    await assert.rejects(prepare(ctx, selection()), /missing/);
    ctx.getCurrentChatId = () => undefined;
    assert.equal(selection().enabled, false);
});

test('card fields trim while persona and depth text keep their whitespace in the host prompt', async () => {
    const custom = 'mors-' + '5'.repeat(32);
    source.set(custom, JSON.stringify({ ...JSON.parse(p), blocks: [
        { id: 'fields', content: '[{{card.description}}|{{persona.description}}]' },
        { id: 'history', source: { from: 'history' } },
    ] }));
    ctx.getCharacterCardFields = () => ({
        description: '  {{char}}  ', persona: '  {{user}}  ', charDepthPrompt: '\t{{char}}!  ',
    });
    const plan = await prepare(ctx, { ...selection(), preset: custom, books: [] });
    try {
        assert.equal(plan.messages[0].content, '[Лира|  Лев  ]');
        assert(plan.messages.some(m => m.content === '\tЛира!  '));
    } finally { plan.preset.free(); }
});

test('a preview resolves cards, choices, manual entries and activated lore without mutating the chat', async () => {
    ctx.chatMetadata[KEY].options = { [preset]: { style: 'detail', weather: false } };
    const before = JSON.stringify(ctx.chat);
    const plan = await prepare(ctx, selection(), 'normal', 1000, 'Пойдём на паром?');
    try {
        const rendered = JSON.stringify(plan.messages);
        for (const part of ['Смотритель маяка', 'Капитан', 'Лира', 'Лев', 'звуки гавани', 'два коротких', 'пятого причала', 'рейд']) {
            assert(rendered.includes(part), part);
        }
        assert(!rendered.includes('Сейчас в гавани'));
        assert.equal(plan.messages.at(-1).role, 'user');
        assert.equal(plan.messages.at(-2).content, 'Последний паром отходит в полночь с пятого причала.');
        assert.equal(JSON.stringify(ctx.chat), before);
    } finally { plan.preset.free(); }
});

test('captures, raw text, active swipe, edit and explicit reprocessing use the current preset', async () => {
    const settings = selection();
    const plan = await prepare(ctx, settings);
    const text = 'Дальше. [ПОГОДА: снег]';
    const m = { name: 'Лира', mes: text, extra: {}, swipe_id: 1, swipes: ['Старый', text], swipe_info: [{}, {}] };
    ctx.chat.push(m);
    try {
        await acceptReply({ plan, settings, prefix: '', reasoningPrefix: '' }, 1);
        assert.equal(m.mes, 'Дальше.');
        assert.equal(m.swipes[0], 'Старый');
        assert.equal(m.swipes[1], m.mes);
        assert.equal(m.swipe_info[1].extra[KEY].raw, text);
        assert.equal(historyOf(ctx.chat, preset).at(-1).commit.captures[0].ops[0].value, 'снег');
        assert.equal(historyOf(ctx.chat, 'other').at(-1).commit, undefined);
        m.mes = 'Видно солнце. [ПОГОДА: ясно]';
        await processStored(1, true);
        assert.equal(m.extra[KEY].raw, undefined);
        assert.equal(m.extra[KEY].commit.captures[0].ops[0].value, 'снег');
        await reprocessLast(settings);
        assert.equal(m.extra[KEY].commit.captures[0].ops[0].value, 'ясно');
        assert.equal(m.swipes[1], m.mes);
    } finally { plan.preset.free(); }
});

test('standalone lore ignores hidden messages and preserves native Chat Completion fields', async () => {
    ctx.chat[0].is_system = true;
    const plan = await prepare(ctx, { ...selection(), preset: '' });
    assert.deepEqual(plan.activated, [manual]);
    const native = [{ role: 'system', content: 'Native' }, { role: 'user', content: [{ type: 'text', text: 'Hello' }] }];
    const data = { prompt: native };
    applyPrompt(data, plan);
    assert.equal(data.prompt[0], native[0]);
    assert.match(data.prompt[1].content, /рейд/);
    assert.equal(data.prompt[2], native[1]);
    assert.equal(native.length, 2);
    const tc = { prompt: 'native transcript' };
    applyPrompt(tc, plan);
    assert.match(tc.prompt, /рейд.*\nnative transcript/s);
});

test('injections honor front, back, role and relative depth', () => {
    const native = [{ role: 'system', content: 'base' }, { role: 'user', content: 'last' }];
    const lore = { texts: { before_character: 'before', prompt_top: 'top', 'at_depth:1:user': 'at', prompt_bottom: 'end' },
        placed: { 'at_depth:1:user': [{ depth: 1, role: 'user', content: 'at', order: 10 }] } };
    const result = withLore(native, lore);
    assert.deepEqual(result.map(m => m.content), ['top', 'before', 'base', 'at', 'last', 'end']);
    assert.equal(result[3].role, 'user');
});

test('sampling applies only supported numeric fields and never increases the reply limit', () => {
    const data = { temperature: 1, top_p: 1, max_tokens: 300, max_new_tokens: 50, model: 'own' };
    applySampling(data, { json: { sampling: { temperature: 0.6, top_p: 0, model: 'other', top_k: 50 }, budget: { reply_tokens: 100 } } });
    assert.deepEqual(data, { temperature: 0.6, top_p: 0, max_tokens: 100, max_new_tokens: 50, model: 'own' });
});

test('large multi-book selection resolves individual bindings without scanning hidden chat', async () => {
    await init();
    const entries = Array.from({ length: 2000 }, (_, i) => ({
        id: 'key' + i, content: 'hit' + i, activation: { mode: 'triggered', triggers: [{ type: 'keyword', keys: ['word' + i] }] },
    }));
    const json = { format: 'mors.lore', version: '0.1', book: { name: 'Large' }, entries };
    const books = loadLorebooks([{ json, binding: 'one', kind: 'chat' }, { json: b, binding: 'two', kind: 'chat' }]);
    assert.equal(books.ok, true);
    const result = await activate(books, { seed: '1', chat: [
        { name: 'A', role: 'user', text: 'word3', hidden: true },
        { name: 'A', role: 'user', text: 'word1999' },
    ], manual: ['two/storm'] });
    assert.deepEqual(new Set(result.activated), new Set(['one/key1999', 'two/storm']));
});

function mockTokenizer(t, countTokens) {
    ctx.getTokenizerModel = () => 'custom/test';
    ctx.getRequestHeaders = () => ({ 'Content-Type': 'application/json' });
    const readFile = globalThis.fetch;
    const calls = [];
    t.mock.method(globalThis, 'fetch', async (path, options) => {
        if (path.startsWith('/user/files/')) return readFile(path);
        const messages = JSON.parse(options.body);
        calls.push({ path, method: options.method, messages });
        return Response.json({ token_count: countTokens(messages) });
    });
    return calls;
}

test('Chat Completion checks the final messages even when the character estimate overflows', async t => {
    const calls = mockTokenizer(t, () => 10);
    ctx.chatCompletionSettings = { openai_max_context: 32000, openai_max_tokens: 31990 };
    const plan = await prepare(ctx, selection(), 'normal', 10);
    try {
        assert(plan.turn.assembly.budget.overflowed);
        assert.deepEqual(plan.budget, { used: 10, limit: 10, windowSize: 32000, reply: 31990, measured: true, overflowed: false });
        assert(!plan.diagnostics.some(d => d.code === 'budget.overflow'));
        assert.deepEqual(calls, [{ path: '/api/tokenizers/openai/count?model=custom%2Ftest', method: 'POST', messages: plan.messages }]);
    } finally { plan.preset.free(); }
});

test('if the count is higher, MORS trims old history, preserving recent messages and the original chat', async t => {
    const calls = mockTokenizer(t, messages => messages.some(m => m.content.includes('old-')) ? 1400 : 500);
    ctx.chat = Array.from({ length: 10 }, (_, i) => ({ is_user: i % 2 === 1, mes: i < 8 ? 'old-' + i : 'keep-' + i }));
    const plan = await prepare(ctx, selection(), 'normal', 1000);
    try {
        assert(calls.length >= 2 && calls.length <= 4);
        assert.equal(plan.budget.used, 500);
        assert.equal(plan.budget.overflowed, false);
        assert(plan.turn.assembly.removed.some(r => r.kind === 'history' && r.count === 8));
        assert.deepEqual(plan.messages.filter(m => m.content.startsWith('keep-')).map(m => m.content), ['keep-8', 'keep-9']);
        assert.equal(ctx.chat.length, 10);
        assert.equal(ctx.chat[0].mes, 'old-0');
    } finally { plan.preset.free(); }
});

test('a mandatory prompt over the token limit stays blocked even if the estimate fits', async t => {
    const calls = mockTokenizer(t, () => 30000);
    ctx.chatCompletionSettings = { openai_max_context: 32000, openai_max_tokens: 4096 };
    const plan = await prepare(ctx, { ...selection(), books: [], manual: [] }, 'normal', 27904);
    try {
        assert(!plan.turn.assembly.budget.overflowed);
        assert.deepEqual(plan.budget, { used: 30000, limit: 27904, windowSize: 32000, reply: 4096, measured: true, overflowed: true });
        assert.equal(calls.length, 1);
    } finally { plan.preset.free(); }
});

test('only an opted-in lower reply cap can reclaim the known Chat Completion reservation', async () => {
    const custom = 'mors-' + 'c'.repeat(32);
    source.set(custom, JSON.stringify({ ...JSON.parse(p), budget: { context_tokens: 128000, reply_tokens: 4096 } }));
    ctx.chatCompletionSettings = { openai_max_context: 32000, openai_max_tokens: 30000 };
    for (const [sampling, limit, expected] of [[false, 2000, 2000], [true, 2000, 27904], [true, 1000, 1000]]) {
        const plan = await prepare(ctx, { ...selection(), preset: custom, sampling }, 'normal', limit);
        try {
            assert.equal(plan.budget.limit, expected);
            assert.equal(plan.budget.reply, 32000 - expected);
            assert.equal(plan.budget.windowSize, 32000);
        } finally { plan.preset.free(); }
    }
});

test('Text Completion joins the assistant prefill and continuation once, separated by a blank line', async () => {
    const custom = 'mors-' + 'd'.repeat(32);
    const json = JSON.parse(p);
    json.blocks.push({ id: 'prefix', role: 'assistant', content: 'At sea' });
    source.set(custom, JSON.stringify(json));
    ctx.chat.push({ name: ctx.name2, mes: 'The tide' });
    ctx.mainApi = 'textgenerationwebui';
    ctx.powerUserSettings = {};
    const plan = await prepare(ctx, { ...selection(), preset: custom }, 'continue');
    try {
        assert(plan.text.endsWith('Лира: At sea\n\nThe tide'));
        assert.equal(plan.text.split('At sea').length, 2);
        assert.equal(plan.turn.prefillMessages.length, 2);
    } finally { plan.preset.free(); }
});

test('invalid tokenizer counts fall back to the estimate and Text Completion does not call the chat tokenizer', async t => {
    const calls = mockTokenizer(t, () => 0);
    ctx.maxContext = 8192;
    ctx.powerUserSettings = {};
    for (const api of ['openai', 'textgenerationwebui']) {
        ctx.mainApi = api;
        const plan = await prepare(ctx, selection(), 'normal', 0);
        try {
            assert.equal(plan.budget.measured, false);
            assert.equal(plan.budget.used, plan.turn.assembly.budget.used);
            assert(plan.budget.overflowed);
        } finally { plan.preset.free(); }
    }
    assert.equal(calls.length, 1);
});

test('foreign template warnings are grouped without hiding other diagnostics', async () => {
    const json = JSON.parse(p);
    json.blocks.push({ id: 'foreign1', content: '<% dummy %>' }, { id: 'foreign2', content: '<% dummy %>' });
    const { diagnostics } = await inspectDocument(JSON.stringify(json));
    const message = describe([...diagnostics, { code: 'other.warning' }]);
    assert.match(message, /plain text.* · 2\nother.warning$/);
});

test('menu titles are safe, unique, and fit into a preset filename', () => {
    const title = menuName('🔥 / A: "b" <c> ?..', []);
    assert.equal(title, 'MORS · 🔥 A b c');
    assert.equal(menuName('🔥 / A: "b" <c> ?..', [title.toLowerCase(), title + ' (2)']), title + ' (3)');
    assert(Buffer.byteLength(menuName('🔥'.repeat(500), []) + '.json') < 255);
});

test('migrates existing library presets without changing the selection, leaking settings or overwriting presets', async () => {
    const file = ctx.extensionSettings[KEY].files[0];
    file.name = 'Already here';
    const originalName = 'MORS · Already here';
    const original = { temperature: 0.6 };
    const list = { preset_names: { Default: 0, [originalName]: 1 }, presets: [{}, original] };
    const options = Object.keys(list.preset_names);
    const saved = [];
    let selected = 'Default';
    const manager = {
        apiId: 'openai',
        getPresetList: () => list,
        getSelectedPresetName: () => selected,
        getAllPresets: () => options,
        findPreset: name => list.preset_names[name],
        select: [{ add: option => options.push(option.text) }],
        selectPreset: async value => { selected = options[value]; },
        savePreset: async (...args) => saved.push(args),
        deletePreset: async () => assert.fail('User-edited presets must not be deleted'),
    };
    ctx.getPresetManager = api => api && api !== manager.apiId ? null : manager;
    ctx.saveSettingsDebounced = () => {};
    ctx.chatCompletionSettings.custom_url = 'private connection';
    const old = globalThis.Option;
    globalThis.Option = class { constructor(text) { this.text = text; } };
    try {
        await Promise.all([syncPresets(), syncPresets()]);
        const name = originalName + ' (2)';
        assert.equal(selected, 'Default');
        assert.equal(file.menus.openai, name);
        assert.equal(list.presets[1], original);
        assert.deepEqual(saved, [[name, { extensions: { [KEY]: { id: preset } } }, { skipUpdate: true }]]);
        await showChatPreset();
        assert.equal(selected, name);
        ctx.chatMetadata[KEY].enabled = false;
        await showChatPreset();
        assert.equal(selected, 'Default');
        list.presets[2].temperature = 0.5;
        await unlinkPreset(file);
        assert.equal(list.presets[2].temperature, 0.5);
    } finally {
        if (old) globalThis.Option = old;
        else delete globalThis.Option;
    }
});

test('MORS rows never pass templates to the native macro evaluator or remove ordinary prompts', () => {
    const row = promptRow(preset, { id: 'secret', title: 'Visible', content: '{{ char }} {{#set chat.x = 1}}' });
    assert.equal(row.content, '{{ char }} {{#set chat.x = 1}}');
    assert.equal(row.name, 'Visible');
    assert(!row.injection_trigger.includes('normal'));
    const ordinary = { identifier: 'main', content: 'Keep' };
    const settings = { prompts: [ordinary, row], prompt_order: [
        { character_id: 100001, order: [{ identifier: 'main', enabled: false }, { identifier: row.identifier, enabled: true }] },
    ] };
    stripRows(settings);
    assert.deepEqual(settings.prompts, [ordinary]);
    assert.deepEqual(settings.prompt_order[0].order, [{ identifier: 'main', enabled: false }]);
});

test('native edits preserve MORS metadata, source wrappers, conditional placement and live history', () => {
    const block = { id: 'source', source: { from: 'card.description' }, title: 'Card', toggle: { default: false },
        when: 'opt.prose', placement: { by: 'mode', cases: {}, default: { position: 'depth', role: 'user', depth: 2 } } };
    const form = { name: 'New name', role: 'system', content: 'Card: {{ source }}', injection_position: 0, injection_trigger: ['continue'] };
    const changed = editBlock(block, form);
    assert.deepEqual(changed, { ...block, title: form.name, content: form.content, on: ['continue'] });
    assert.equal(block.title, 'Card');
    const history = { id: 'history', source: { from: 'history' } };
    assert.deepEqual(editBlock(history, form), { ...history, title: form.name, on: ['continue'] });
    const text = { id: 'test', role: 'system', content: 'Old', on: ['swipe'] };
    const updated = editBlock(text, { ...form, role: 'assistant', injection_position: 1, injection_depth: 3, injection_order: 7, injection_trigger: [] });
    assert.deepEqual(updated, { id: 'test', title: form.name, role: 'assistant', content: form.content,
        placement: { position: 'depth', depth: 3, order: 7 } });
});

test('a chat can omit mandatory-by-default prompts, dynamic card data and history without changing the preset', async () => {
    const s = selection();
    const off = { ...s, options: { [preset]: { main: false, character: false, history: false } } };
    const omitted = await prepare(ctx, off);
    const original = await prepare(ctx, s);
    try {
        for (const fragment of ['Ты играешь за', 'Смотритель маяка', 'Где маяк?']) {
            assert(!JSON.stringify(omitted.messages).includes(fragment));
            assert(JSON.stringify(original.messages).includes(fragment));
        }
        assert.equal(original.preset.json.blocks.find(b => b.id === 'history').toggle, undefined);
    } finally { omitted.preset.free(); original.preset.free(); }
});

test('extension labels stay in English regardless of the ST locale', async () => {
    const manifest = JSON.parse(await readFile('manifest.json', 'utf8'));
    assert.equal(manifest.i18n, undefined);
    for (const file of ['library.js', 'presets.js', 'prompts.js', 'worlds.js', 'manual.js', 'redbird.js', 'exports.js', 'state.js', 'state-editor.js', 'trace.js', 'trace-viewer.js', 'panel.js', 'bridge.js', 'index.js', 'settings.html']) {
        const code = await readFile(file, 'utf8');
        assert.doesNotMatch(code, /[а-яА-ЯёЁ]|data-i18n|\.translate\(/, file);
    }
});

test('all bundled English examples pass mors-js validation', async () => {
    for (const file of ['harbour.preset', 'state.preset', 'harbour.lore']) {
        const example = await readFile('examples/' + file + '.mors.json', 'utf8');
        assert.doesNotMatch(example, /[а-яА-ЯёЁ]/);
        assert.deepEqual((await inspectDocument(example)).diagnostics, []);
    }
});

test('manual requests stay in the current chat and never change which books are linked', () => {
    let saved = 0;
    ctx.saveMetadataDebounced = () => saved++;
    const first = ctx.chatMetadata;
    ctx.chatMetadata = { [KEY]: { books: [book], enabled: true } };
    assert.deepEqual(selection().manual, []);
    setManual(manual, true);
    setManual(manual, true);
    assert.deepEqual(selection().manual, [manual]);
    setManual(manual, false);
    assert.deepEqual(selection().manual, []);
    assert.deepEqual(selection().books, [book]);
    ctx.chatMetadata = first;
    assert.deepEqual(selection().manual, [manual]);
    ctx.getCurrentChatId = () => undefined;
    setManual(manual, false);
    assert.equal(saved, 3);
    assert.deepEqual(first[KEY].manual, [manual]);
});

const journal = 'mors-' + '7'.repeat(32);
const otherJournal = 'mors-' + '8'.repeat(32);
const journalSource = await readFile('test/fixtures/ru/state.preset.mors.json', 'utf8');
source.set(journal, journalSource);
source.set(otherJournal, journalSource);

function selectJournal() {
    ctx.extensionSettings[KEY].files.push({ kind: 'preset', id: journal }, { kind: 'preset', id: otherJournal });
    ctx.saveMetadataDebounced = () => {};
    ctx.saveSettingsDebounced = () => {};
    configure({ preset: journal, books: [] });
}

async function reply(text, type = 'normal') {
    const settings = selection();
    const plan = await prepare(ctx, settings, type);
    const prefix = type === 'continue' ? ctx.chat.at(-1).mes : '';
    if (type === 'continue') ctx.chat.at(-1).mes += text;
    else ctx.chat.push({ name: 'Лира', mes: text, extra: {}, swipe_id: 0, swipes: [text], swipe_info: [{}] });
    try {
        await acceptReply({ type, settings, plan, prefix, reasoningPrefix: '' }, ctx.chat.length - 1);
    } finally { plan.preset.free(); }
    return ctx.chat.at(-1);
}

test('a live edit from an earlier trace rejects a changed source swipe, message or preset', async () => {
    selectJournal();
    const data = await recordedReply('First');
    const sourceMessage = ctx.chat.at(-1);
    assert.equal(data.traces[0].preset, journal);
    await reply('Second');
    const view = await readState();
    view.source = { index: 1, data, swipe: 0 };
    const save = () => saveVariable(view, 'global', 'ship', 'Aurora');
    sourceMessage.swipe_id = 1;
    await assert.rejects(save, /source message changed/);
    sourceMessage.swipe_id = 0;
    sourceMessage.extra[KEY] = structuredClone(data);
    await assert.rejects(save, /source message changed/);
    sourceMessage.extra[KEY] = data;
    configure({ preset: otherJournal });
    await assert.rejects(save, /preset changed/);
    assert.equal(ctx.extensionSettings[KEY].globals, undefined);
});

test('State stages template changes and picks once, recovers after reload, and follows deletions and forks', async () => {
    selectJournal();
    assert.deepEqual((await inspectDocument(journalSource)).diagnostics, []);
    const plan = await prepare(ctx, selection(), 'normal', 500, 'preview');
    try {
        assert.match(plan.messages[0].content, /Ласточка.*№1/);
        assert.equal(plan.turn.staged.chat.visits, 1);
        assert.equal((await readState()).chat.visits, 0);
        assert.deepEqual((await readState()).picks, {});
        ctx.streamingProcessor = { isStopped: true };
        ctx.chat.push({ mes: 'Прервано. [ГРУЗ: мёд]' });
        await acceptReply({ settings: selection(), plan, prefix: '' }, 1);
        assert.equal(ctx.chat.pop().extra, undefined);
        delete ctx.streamingProcessor;
    } finally { plan.preset.free(); }
    const first = await reply('Первый. [ГРУЗ: мёд] [ПОРТ: Пафос]');
    const picks = first.extra[KEY].commit.picks;
    assert(picks.bosun);
    first.is_system = true;
    const branch = structuredClone(ctx.chat);
    await reply('Второй. [ГРУЗ: соль]');
    ctx.chat = JSON.parse(JSON.stringify(ctx.chat));
    const restored = await readState();
    assert.deepEqual(restored.chat, { visits: 2, port: 'Пафос', cargo: ['мёд', 'соль'] });
    assert.deepEqual(restored.picks, picks);
    ctx.chat.pop();
    assert.deepEqual((await readState()).chat, { visits: 1, port: 'Пафос', cargo: ['мёд'] });
    ctx.chat = branch;
    await reply('Иначе. [ГРУЗ: виноград]');
    assert.deepEqual((await readState()).chat.cargo, ['мёд', 'виноград']);
    ctx.chat.length = 1;
    assert.deepEqual((await readState()).picks, {});
    assert.equal((await readState()).chat.visits, 0);
});

test('State keeps empty-history edits, profile globals and duplicate imports isolated by local file and chat', async () => {
    selectJournal();
    ctx.chat = [];
    let saved = 0;
    ctx.saveChat = async () => saved++;
    await saveVariable(await readState(), 'chat', 'port', 'Кипр');
    await saveVariable(await readState(), 'global', 'ship', 'Янтарь');
    assert.equal(saved, 1);
    configure({ sampling: true });
    const first = ctx.chatMetadata;
    await reply('День первый.');
    const firstChat = ctx.chat;
    const view = await readState();
    assert.equal(view.chat.port, 'Кипр');
    ctx.chat = [];
    ctx.chatMetadata = { [KEY]: { enabled: true, preset: journal } };
    assert.equal((await readState()).global.ship, 'Янтарь');
    assert.equal((await readState()).chat.port, 'Гавань');
    await assert.rejects(saveVariable(view, 'chat', 'visits', 12), /changed/);
    ctx.chat = firstChat;
    ctx.chatMetadata = first;
    configure({ preset: otherJournal });
    assert.equal((await readState()).global.ship, 'Ласточка');
    assert.equal((await readState()).chat.visits, 0);
    await saveVariable(await readState(), 'chat', 'visits', 99);
    await reprocessLast(selection());
    configure({ preset: journal });
    assert.equal((await readState()).chat.visits, 1);
    await saveVariable(await readState(), 'chat', 'port', 'Пафос');
    await saveVariable(await readState(), 'global', 'ship', null, true);
    assert.equal((await readState()).global.ship, 'Ласточка');
    configure({ preset: otherJournal });
    assert.equal((await readState()).chat.visits, 99);
    assert.equal((await readState()).chat.port, 'Гавань');
});

test('State keeps manual changes on the active swipe, after captures, continue and reprocessing of an earlier reply', async () => {
    selectJournal();
    const m = await reply('Погрузка. [ПОРТ: Пафос] [ГРУЗ: мёд]');
    const picks = (await readState()).picks;
    await saveVariable(await readState(), 'chat', 'port', 'Родос', false, 'swipe');
    assert.deepEqual(m.swipe_info[0].extra, m.extra);
    assert.equal(m.extra[KEY].manual[journal][0].scope, 'swipe');
    await reply(' Рядом бочки. [ГРУЗ: соль]', 'continue');
    assert.equal((await readState()).chat.port, 'Родос');
    assert.deepEqual((await readState()).chat.cargo, ['мёд', 'соль']);
    const before = await readState();
    m.swipe_id = 1;
    m.extra = {};
    assert.equal((await readState()).chat.port, 'Гавань');
    await assert.rejects(saveVariable(before, 'chat', 'visits', 4), /changed/);
    m.swipe_id = 0;
    m.extra = structuredClone(m.swipe_info[0].extra);
    assert.equal((await readState()).chat.port, 'Родос');
    ctx.chat.push({ is_user: true, mes: 'Дальше.' });
    await saveVariable(await readState(), 'chat', 'visits', 6);
    await reply('Третий. [ГРУЗ: вода]');
    m.mes = 'Вместо бочек. [ПОРТ: Рим] [ГРУЗ: орехи]';
    await processStored(1, true);
    assert.deepEqual((await readState()).chat.cargo, ['мёд', 'соль', 'вода']);
    await reprocessLast(selection(), 1);
    const after = await readState();
    assert.deepEqual(after.picks, picks);
    assert.deepEqual(after.chat, { port: 'Родос', visits: 7, cargo: ['орехи', 'вода'] });
    assert.equal(m.mes, 'Вместо бочек. [ПОРТ: Рим] [ГРУЗ: орехи]');
    await saveVariable(after, 'chat', 'cargo', null, true);
    assert.deepEqual((await readState()).chat.cargo, []);
});

test('State rejects invalid and stale edits and skips a broken manual batch atomically', async () => {
    selectJournal();
    const view = await readState();
    for (const [scope, name, value] of [['turn', 'route', ''], ['chat', 'secret', 1], ['chat', 'visits', '2'],
        ['chat', 'cargo', {}], ['chat', 'cargo', [{ weight: Infinity }]], ['global', '__proto__', 2]]) {
        await assert.rejects(saveVariable(view, scope, name, value));
    }
    ctx.isGenerating = () => true;
    await assert.rejects(saveVariable(view, 'chat', 'visits', 1), /generation/);
    assert.equal(ctx.chat[0].extra, undefined);
    ctx.isGenerating = () => false;
    ctx.chat[0].extra = { [KEY]: { manual: { [journal]: [{ ops: [
        { op: 'set', var: 'chat.visits', value: 9 }, { op: 'set', var: 'chat.gone', value: false },
    ] }] } } };
    const after = await readState();
    assert.equal(after.chat.visits, 0);
    assert.equal(after.diagnostics[0].code, 'state.replay');
    const plan = await prepare(ctx, selection());
    try {
        assert.equal(plan.turn.snapshot.chat.visits, 0);
        assert(plan.diagnostics.some(d => d.code === 'state.replay'));
    } finally { plan.preset.free(); }
});

test('State preserves JSON values, nulls and the old record when reprocessing would fail', async () => {
    const id = 'mors-' + '9'.repeat(32);
    const json = JSON.parse(journalSource);
    json.variables.push({ scope: 'chat', name: 'docked', type: 'bool' },
        { scope: 'chat', name: 'rates', type: 'map' }, { scope: 'global', name: 'flag', type: 'any' });
    json.captures.push({ id: 'flag', pattern: 'flag=(\\w+)', ops: [
        { op: 'set', var: 'chat.docked', value: '$1', as: 'bool' },
    ] });
    source.set(id, JSON.stringify(json));
    selectJournal();
    ctx.extensionSettings[KEY].files.push({ kind: 'preset', id });
    configure({ preset: id });
    const m = await reply('Первый. flag=yes');
    const before = structuredClone(m.extra[KEY]);
    m.mes = 'Второй. flag=maybe';
    const diagnostics = await reprocessLast(selection());
    assert(diagnostics.some(d => d.code === 'capture.error'));
    assert.deepEqual(m.extra[KEY], before);
    assert.equal((await readState()).chat.docked, true);
    await saveVariable(await readState(), 'chat', 'docked', false);
    await saveVariable(await readState(), 'chat', 'rates', { 'мёд': [1, null, 3] });
    await saveVariable(await readState(), 'global', 'flag', { key: '⚓' });
    ctx.chat = JSON.parse(JSON.stringify(ctx.chat));
    const state = await readState();
    assert.equal(state.chat.docked, false);
    assert.deepEqual({ ...state.chat.rates }, { 'мёд': [1, null, 3] });
    assert.deepEqual(state.global.flag, { key: '⚓' });
    await saveVariable(state, 'chat', 'docked', null);
    assert.equal((await readState()).chat.docked, null);
});

async function recordedReply(text, type = 'normal') {
    const settings = selection();
    const plan = await prepare(ctx, settings, type, 4000, '', true);
    const prefix = type === 'continue' ? ctx.chat.at(-1).mes : '';
    if (!prefix) ctx.chat.push({ mes: text, extra: {}, swipes: [text], swipe_id: 0, swipe_info: [{}] });
    else ctx.chat.at(-1).mes += text;
    try {
        await acceptReply({ type, settings, plan, prefix, reasoningPrefix: '' }, ctx.chat.length - 1);
    } finally { plan.preset?.free(); }
    return ctx.chat.at(-1).extra[KEY];
}

test('recorded scopes combine repeated and nested uses while keeping phases and names separate', () => {
    const a = {
        snapshot: { chat: { route: 'east', visits: 0 }, picks: { route: 'a' } },
        staged: { chat: { visits: 1 }, picks: { route: 'b' } },
        options: { route: 'fast' },
        reads: [{ path: 'turn.route[0]', value: 1 }, { path: 'turn.route.coast', value: 2 },
            { path: 'global.route', value: 3 }, { path: 'opt.route', value: 'fast' }, { path: 'char', value: 'skip' }],
        writes: [{ target: 'turn.route', value: [1] }, { target: 'turn.route', value: [2] }],
        picks: [{ key: 'route', value: 'b' }],
    };
    const stage = { state_after: { chat: { visits: 2 }, picks: { route: 'b' } },
        reads: [{ path: 'turn.route[0]', value: 2 }], commit: { captures: [{ var: 'chat.visits', op: 'set', value: 2 }] } };
    const original = structuredClone([a, stage]);
    const groups = recordedState(a, stage);
    assert.deepEqual([...groups.values()].map(g => g.size), [2, 1, 1, 1, 1]);
    assert.deepEqual(groups.get('chat').get('chat.visits'), {
        'Before assembly': 0, 'Staged changes': 1, 'After reply': 2, Captures: stage.commit.captures,
    });
    const turn = groups.get('turn').get('turn.route');
    assert.equal(turn['Assembly reads'].length, 2);
    assert.deepEqual(turn.Writes, a.writes);
    assert.deepEqual(turn['Reply reads'], stage.reads);
    assert.deepEqual(groups.get('picks').get('pick(route)').Picks, a.picks);
    assert.equal(groups.get('opt').get('opt.route').Value, 'fast');
    assert.deepEqual([a, stage], original);
});

test('recorded scopes use only trace values, even when live values are available', async () => {
    selectJournal();
    const data = await recordedReply('Порт. [ПОРТ: Пафос]');
    const doc = await unpackTrace(data.traces[0].trace);
    const { assembly, commit } = doc.turns[0];
    const groups = recordedState(assembly, commit);
    assert.equal(groups.get('turn').get('turn.route')['Assembly reads'][0].value.$redacted.length, 'По морю'.length);
    assert.equal(groups.get('global').get('global.ship')['Assembly reads'][0].value.$redacted.length, 'Ласточка'.length);
    assert.equal(groups.get('chat').get('chat.port')['After reply'].$redacted.length, 'Пафос'.length);
    assert.doesNotMatch(JSON.stringify([...groups.values()].map(group => [...group])), /По морю|Ласточка|Пафос/);
});

test('Trace projects the real turn, redacting messages, book data and captures by default', async () => {
    assert.deepEqual(traceSettings(), { enabled: true, text: false, keys: false });
    await processStored(0, false);
    const data = await recordedReply('Свет. [ПОГОДА: дождь]');
    assert.equal(data.traces.length, 1);
    assert.deepEqual(ctx.chat[1].swipe_info[0].extra[KEY].traces, data.traces);
    const doc = await unpackTrace(JSON.parse(JSON.stringify(data.traces[0].trace)));
    assert.equal(doc.format, 'mors.trace');
    assert.equal(doc.version, '0.3');
    assert.equal(doc.run.mode, 'recorded');
    assert.equal(doc.events[0].kind, 'send');
    assert.equal(doc.turns[0].commit.R.$redacted.length, 'Свет. [ПОГОДА: дождь]'.length);
    assert.equal(doc.turns[0].commit.commit.captures[0].ops[0].var, 'chat.weather');
    assert(doc.turns[0].entries.some(e => e.ref.entry === 'lighthouse' && e.result === 'delivered'));
    assert.doesNotMatch(JSON.stringify(doc), /Где маяк|ПОГОДА|Свет\\.|дождь|Смотритель маяка|Гавань и маяк/);
    assert.doesNotMatch(JSON.stringify(ctx.chat[0].extra[KEY]), /Где маяк/);
    const preview = await prepare(ctx, selection(), 'normal', null, 'preview');
    try { assert.equal(preview.turn.trace, undefined); } finally { preview.preset.free(); }
    assert.equal(data.traces.length, 1);
});

test('Trace text and key opt-ins are independent, and continuation and host edits keep generation records intact', async () => {
    ctx.extensionSettings[KEY].trace = { text: true };
    const first = await recordedReply('Свет. [ПОГОДА: дождь]');
    const doc = await unpackTrace(first.traces[0].trace);
    assert.equal(doc.turns[0].commit.R, 'Свет. [ПОГОДА: дождь]');
    assert.equal(doc.turns[0].commit.state_after.chat.weather, 'дождь');
    assert.equal(doc.run.includes_keys, false);
    assert.equal(typeof doc.run.books[0].name.$redacted.length, 'number');
    ctx.extensionSettings[KEY].trace = { keys: true };
    const data = await recordedReply(' Ещё.', 'continue');
    assert.equal(data.traces.length, 2);
    const continued = await unpackTrace(data.traces[1].trace);
    assert.equal(continued.turns[0].generation, 'continue');
    assert.equal(continued.run.books[0].name, 'Гавань и маяк');
    assert.equal(continued.run.includes_text, false);
    await saveVariable(await readState(), 'chat', 'weather', 'жара');
    ctx.chat[1].mes = 'Изменено. [ПОГОДА: снег]';
    await processStored(1, true);
    await reprocessLast(selection());
    const saved = ctx.chat[1].extra[KEY];
    assert.deepEqual(saved.traceActions.map(e => e.kind), ['manual', 'edit', 'reprocess']);
    assert.doesNotMatch(JSON.stringify(saved.traceActions), /Изменено|жара|снег/);
    assert.deepEqual(await unpackTrace(saved.traces[0].trace), doc);
    assert.deepEqual(await unpackTrace(saved.traces[1].trace), continued);
});

test('Standalone lore retains decisions without storing the ST prompt or book text', async () => {
    ctx.chatMetadata[KEY].preset = '';
    const data = await recordedReply('Тест.');
    assert.equal(data.traces[0].trace, undefined);
    assert(data.traces[0].lore.entries.some(e => e.entry.endsWith('/lighthouse')));
    assert.doesNotMatch(JSON.stringify(data.traces), /маяк|рейд|Где маяк|Тест\\./);
});

test('Trace can be disabled without losing state, and damaged or oversized traces fail locally', async () => {
    ctx.extensionSettings[KEY].trace = { enabled: false };
    await processStored(0, false);
    const data = await recordedReply('Свет. [ПОГОДА: дождь]');
    assert.equal(ctx.chat[0].extra, undefined);
    assert.equal(data.traces, undefined);
    assert.equal((await readState()).chat.weather, 'дождь');
    await assert.rejects(unpackTrace({ error: 'size' }), /32 MiB/);
    await assert.rejects(unpackTrace({ gzip: 'not gzip' }), /Could not read/);
    await assert.rejects(unpackTrace({ format: 'other' }), /Could not read/);
    const doc = { format: 'mors.trace', version: '0.3', run: {}, turns: [{ assembly: { text: 'Тест ⚓'.repeat(2200) } }] };
    const encoded = await packTrace(doc);
    assert(encoded.gzip.length < 512);
    assert.deepEqual(await unpackTrace(encoded), doc);
});

test('0.11.0 captures replay as one batch without rewriting the saved chat or its Trace', async () => {
    selectJournal();
    const flat = [{ op: 'set', var: 'chat.port', value: 'Rhodes' }, { op: 'push', var: 'chat.cargo', value: 'tea' }];
    const commit = { template: [{ op: 'set', var: 'chat.visits', value: 5 }], picks: { bosun: 'Mira' }, captures: flat };
    const manual = { [journal]: [{ ops: [{ op: 'set', var: 'chat.port', value: 'Malta' }] }] };
    const data = { preset: journal, commit, manual };
    const message = { name: 'Iris', mes: 'Docked.', extra: { [KEY]: data }, swipe_id: 0, swipes: ['Docked.'], swipe_info: [{}] };
    ctx.chat.push(message);
    const original = JSON.stringify(ctx.chat);
    const view = await readState();
    assert.equal(view.chat.port, 'Malta');
    assert.equal(view.chat.visits, 5);
    assert.deepEqual(view.chat.cargo, ['tea']);
    assert.equal(view.picks.bosun, 'Mira');
    assert.deepEqual(recordedState({}, { commit }).get('chat').get('chat.cargo').Captures, [flat[1]]);
    const plan = await prepare(ctx, selection());
    try {
        assert.deepEqual(plan.turn.snapshot.chat.cargo, ['tea']);
        assert.equal(plan.turn.snapshot.chat.port, 'Malta');
        assert.equal(plan.turn.staged.chat.visits, 6);
    } finally { plan.preset.free(); }
    assert.equal(JSON.stringify(ctx.chat), original);
    const next = await recordedReply('Порт. [ГРУЗ: мёд]');
    assert.equal(next.commit.captures[0].ops[0].value, 'мёд');
    assert.deepEqual((await readState()).chat.cargo, ['tea', 'мёд']);
    assert.equal(JSON.stringify(ctx.chat.slice(0, 2)), original);
    data.commits = { [journal]: commit };
    data.preset = otherJournal;
    assert.deepEqual(historyOf(ctx.chat, journal)[1].commit.captures[0].ops, flat);
});

test('Engine 0.2 user captures survive reload with Trace disabled, without firing again on edit', async () => {
    selectJournal();
    const id = 'mors-' + '3'.repeat(32);
    const json = JSON.parse(journalSource);
    json.captures.push({ id: 'destination', source: 'user', pattern: '\\[TO: ([A-Za-z]+)\\]', strip: true,
        ops: [{ op: 'set', var: 'chat.port', value: '$1' }] });
    source.set(id, JSON.stringify(json));
    ctx.extensionSettings[KEY].files.push({ kind: 'preset', id });
    ctx.extensionSettings[KEY].trace = { enabled: false };
    configure({ preset: id });
    ctx.chat[0].mes = 'Sail! [TO: Rhodes]';
    await processStored(0, false);
    assert.equal(ctx.chat[0].mes, 'Sail!');
    assert.equal(ctx.chat[0].extra[KEY].commit.captures[0].capture, 'destination');
    assert.equal(ctx.chat[0].extra[KEY].traceActions, undefined);
    ctx.chat = JSON.parse(JSON.stringify(ctx.chat));
    ctx.chat[0].mes = 'Edited. [TO: Malta]';
    await processStored(0, true);
    assert.equal((await readState()).chat.port, 'Rhodes');
    const plan = await prepare(ctx, selection());
    try { assert.equal(plan.turn.snapshot.chat.port, 'Rhodes'); } finally { plan.preset.free(); }
});

test('Lore 0.2 conditions, effects, namespace snapshots and captures follow the saved reply', async () => {
    selectJournal();
    const id = 'mors-' + '4'.repeat(32);
    const json = { format: 'mors.lore', version: '0.2', book: {
        name: 'Port',
        state: { namespace: 'harbor', level: 'S2', state_version: '1', variables: [
            { name: 'visited', type: 'bool', default: false }, { name: 'ship', type: 'text', default: '' },
        ], captures: [{ id: 'ship', pattern: 'ship=([a-z]+)', ops: [{ op: 'set', var: 'state.harbor.ship', value: '$1' }] }] },
    }, entries: [{ id: 'dock', content: 'First docking.', activation: { mode: 'always', when: 'not state.harbor.visited' },
        effects: [{ op: 'set', var: 'state.harbor.visited', value: true }] }] };
    source.set(id, JSON.stringify(json));
    assert.equal((await inspectDocument(source.get(id))).kind, 'lore');
    ctx.extensionSettings[KEY].files.push({ id, kind: 'lore' });
    configure({ books: [id] });
    const data = await recordedReply('ship=iris');
    assert.deepEqual(data.activated, [id + '/dock']);
    assert.equal(data.commit.lore[0].ops[0].value, true);
    assert.equal(data.commit.captures[0].binding, id);
    const view = await readState();
    assert.equal(view.namespaces.harbor.visited, true);
    assert.equal(view.namespaces.harbor.ship, 'iris');
    const doc = await unpackTrace(data.traces[0].trace);
    const turn = doc.turns[0];
    const records = recordedState(turn.assembly, turn.commit).get('state');
    assert.equal(records.get('state.harbor.visited')['Lore effects'][0].value, true);
    assert.equal(records.get('state.harbor.ship').Captures[0].value.$redacted.length, 4);
    const later = await recordedReply('Stay.');
    assert.deepEqual(later.activated, []);
    const trace = await unpackTrace(later.traces[0].trace);
    assert.equal(trace.producer.version, '0.3.0');
    assert(trace.producer.records.includes('lore'));
    assert.equal(trace.extensions, undefined);
    assert.equal(trace.turns[0].entries[0].stopped_at, 'eligibility');
    assert.equal(trace.turns[0].entries[0].reason, 'state_condition');
    assert.equal(trace.turns[0].budget.limit, null);
    assert.deepEqual(trace.run.settings.budget, {});
    ctx.chat.splice(1);
    assert.equal((await readState()).namespaces.harbor.visited, false);
});

test('display cards stay out of history and track reasoning on each swipe, edit, reprocess and deletion', async () => {
    const id = 'mors-' + 'e'.repeat(32);
    source.set(id, await readFile('examples/display.preset.mors.json', 'utf8'));
    ctx.extensionSettings[KEY].files.push({ kind: 'preset', id });
    ctx.chatMetadata[KEY] = { enabled: true, books: [], preset: id };
    const settings = selection();
    const plan = await prepare(ctx, settings);
    const m = { name: 'Guide', mes: 'Reply', extra: { reasoning: 'Note' }, swipe_id: 0,
        swipes: ['Reply', 'Alternate'], swipe_info: [{}, { extra: { reasoning: 'Other' } }] };
    ctx.chat.push(m);
    let renders = 0;
    ctx.streamingProcessor = {};
    ctx.updateMessageBlock = () => renders++;
    const job = { plan, settings, prefix: '', reasoningPrefix: '' };
    try {
        await acceptReply(job, 1);
        assert.equal(renders, 1);
        assert.match(m.extra[KEY].display, /<p>Reply<\/p>/);
        assert.match(m.extra[KEY].reasoningDisplay, /<p>Note<\/p>/);
        assert.equal(historyOf(ctx.chat, id)[1].content, 'Reply');
        assert.equal(historyOf(ctx.chat, id)[1].reasoning, 'Note');
        assert(await acceptAlternatives(job, m, 1, 1));
        assert.match(m.swipe_info[1].extra[KEY].reasoningDisplay, /<p>Other<\/p>/);
        m.extra.reasoning = 'Edited';
        await refreshReasoning(1);
        assert.match(m.extra[KEY].reasoningDisplay, /<p>Edited<\/p>/);
        assert.equal(m.swipe_info[0].extra[KEY].reasoningDisplay, m.extra[KEY].reasoningDisplay);
        await reprocessLast(settings);
        assert.match(m.extra[KEY].display, /<p>Reply<\/p>/);
        assert.match(m.extra[KEY].reasoningDisplay, /<p>Edited<\/p>/);
        m.extra.reasoning = '';
        await refreshReasoning(1);
        assert.equal(m.extra[KEY].reasoningDisplay, undefined);
        assert.equal(m.swipe_info[0].extra[KEY].reasoningDisplay, undefined);
        assert.match(m.swipe_info[1].extra[KEY].reasoningDisplay, /<p>Other<\/p>/);
    } finally { plan.preset.free(); }
});

test('a manual change defaults to scope message and holds on a fresh and an earlier swipe', async () => {
    selectJournal();
    const m = await reply('Погрузка. [ПОРТ: Пафос] [ГРУЗ: мёд]');
    const visits = (await readState()).chat.visits;
    await saveVariable(await readState(), 'chat', 'port', 'Родос');
    assert.equal(m.extra[KEY].manual[journal][0].scope, 'message');
    const settings = selection();
    const plan = await prepare(ctx, settings, 'swipe');
    const text = 'Иначе. [ГРУЗ: соль]';
    m.swipes.push(text);
    m.swipe_info.push({});
    m.swipe_id = 1;
    m.mes = text;
    m.extra = {};
    try {
        await acceptReply({ type: 'swipe', settings, plan, prefix: '', reasoningPrefix: '' }, 1);
    } finally { plan.preset.free(); }
    assert.deepEqual(m.swipe_info[1].extra[KEY].manual[journal].map(b => b.scope), ['message']);
    let view = await readState();
    assert.equal(view.chat.port, 'Родос');
    assert.deepEqual(view.chat.cargo, ['соль']);
    await saveVariable(view, 'chat', 'visits', 5, false, 'swipe');
    assert.equal((await readState()).chat.visits, 5);
    await saveVariable(await readState(), 'chat', 'cargo', ['вода']);
    assert.deepEqual(m.swipe_info[0].extra[KEY].manual[journal].map(b => b.scope), ['message', 'message']);
    m.swipe_id = 0;
    m.mes = m.swipes[0];
    m.extra = structuredClone(m.swipe_info[0].extra);
    view = await readState();
    assert.equal(view.chat.port, 'Родос');
    assert.equal(view.chat.visits, visits);
    assert.deepEqual(view.chat.cargo, ['вода']);
});

test('an edit reads captures whose tags stay in the text again and keeps the other captures', async () => {
    const id = 'mors-' + 'f'.repeat(32);
    const json = JSON.parse(journalSource);
    json.captures[0] = { ...json.captures[0], strip: false };
    source.set(id, JSON.stringify(json));
    ctx.extensionSettings[KEY].files.push({ kind: 'preset', id });
    ctx.saveMetadataDebounced = () => {};
    configure({ preset: id, books: [] });
    const m = await reply('Причал. [ПОРТ: Пафос] [ГРУЗ: мёд]');
    assert.equal(m.mes, 'Причал. [ПОРТ: Пафос]');
    const before = structuredClone(m.extra[KEY].commit);
    m.mes = 'Причал. [ПОРТ: Рим]';
    await processStored(1, true);
    const commit = m.extra[KEY].commit;
    assert.deepEqual(commit.captures.map(c => [c.capture, c.ops[0].value]), [['arrival', 'Рим'], ['loading', 'мёд']]);
    assert.deepEqual(m.swipe_info[0].extra[KEY].commit, commit);
    const view = await readState();
    assert.equal(view.chat.port, 'Рим');
    assert.deepEqual(view.chat.cargo, ['мёд']);
    m.mes = 'Тихий причал. [ПОРТ: Рим]';
    await processStored(1, true);
    assert.deepEqual(m.extra[KEY].commit, commit);
    assert.notDeepEqual(before, commit);
});
