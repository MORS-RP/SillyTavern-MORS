import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { worldEntry, mergeWorld, changeMode } from '../worlds.js';
import { loadLorebooks } from '../vendor/engine/index.js';

const sample = JSON.parse(await readFile('test/fixtures/ru/harbour.lore.mors.json', 'utf8'));
const native = json => ({ entries: Object.fromEntries(json.entries.map((entry, uid) => [uid, worldEntry(entry, uid)])) });
function validate(json) {
    const loaded = loadLorebooks([{ json, binding: 'test', kind: 'chat' }]);
    assert(loaded.ok, JSON.stringify(loaded.diagnostics));
}

test('World Info opens keyword, regex, manual and depth entries without changing the source', () => {
    const world = native(sample);
    const [light, ferry, storm] = Object.values(world.entries);
    assert.deepEqual(light.key, ['маяк', 'маяка', 'маяке', 'маяку']);
    assert.equal(light.position, 1);
    assert.deepEqual(ferry.key, ['/паром[а-я]*/i']);
    assert.equal(ferry.position, 4);
    assert.equal(ferry.depth, 1);
    assert.equal(storm.comment, 'Штормовое предупреждение');
    assert.deepEqual(mergeWorld(sample, world), sample);
});

test('editing common fields preserves opaque metadata, special slots, tags and per-key options', () => {
    const json = structuredClone(sample);
    const original = json.entries[0];
    const keyword = { text: 'маяк', prefix: true, case_sensitive: true, whole_words: false };
    original.activation.triggers = [{ type: 'tag', tag: 'sea' }, { type: 'keyword', keys: [keyword] }];
    original.activation.window = { min_messages: 1, max_messages: 20 };
    original.activation.scan = { depth: 'all', sources: ['persona', 'chat'] };
    original.activation.emits = ['sail'];
    original.tags = ['test'];
    original.placement = { slot: 'before_scenario' };
    const world = native(json);
    Object.assign(world.entries[0], {
        key: ['маяк', 'сигнал', '/свет[а-я]*/i'], keysecondary: ['берег'], selectiveLogic: 3,
        disable: true, probability: 45, comment: 'Новый маяк', content: 'Текст', order: 12, delay: 2,
        sticky: 4, cooldown: 5, excludeRecursion: true, ignoreBudget: true, group: 'sea, ocean', groupWeight: 78,
    });
    const merged = mergeWorld(json, world);
    validate(merged);
    const entry = merged.entries[0];
    assert.equal(entry.title, 'Новый маяк');
    assert.equal(entry.content, 'Текст');
    assert.equal(entry.enabled, false);
    assert.equal(entry.order, 12);
    assert.deepEqual(entry.placement, original.placement);
    assert.deepEqual(entry.tags, ['test']);
    assert.deepEqual(entry.activation, {
        ...original.activation,
        triggers: [{ type: 'tag', tag: 'sea' }, { type: 'regex', pattern: 'свет[а-я]*', flags: 'i' }, { type: 'keyword', keys: [keyword, { text: 'сигнал', case_sensitive: true }] }],
        secondary: { logic: 'and_all', keys: [{ text: 'берег', case_sensitive: true }] }, probability: 0.45, budget_exempt: true,
        timing: { sticky: 4, cooldown: 5 }, window: { min_messages: 2, max_messages: 20 },
        group: { names: ['sea', 'ocean'], weight: 78, select: 'weight' }, recursion: { triggerable_by_lore: false },
    });
    assert.deepEqual(mergeWorld(merged, world), merged);
    assert.equal(original.enabled, undefined);
});

test('new, duplicated, deleted and moved entries keep distinct stable MORS bindings', () => {
    const world = native(sample);
    delete world.entries[1];
    world.entries[3] = { ...world.entries[2], uid: 3, content: 'Дубликат' };
    world.entries[4] = { ...worldEntry({ id: 'temporary', content: '' }, 4), comment: 'Новая', constant: true, content: 'Новый текст' };
    delete world.entries[4].mors_st;
    Object.assign(world.entries[0], { position: 4, depth: 2, role: 2 });
    const merged = mergeWorld(sample, world);
    validate(merged);
    assert.deepEqual(merged.entries.map(e => e.id), ['lighthouse', 'storm', 'wi_3', 'wi_4']);
    assert.deepEqual(merged.entries[0].placement, { slot: 'at_depth', depth: 2, role: 'assistant' });
    assert.equal(merged.entries[2].activation.mode, 'manual');
    assert.equal(merged.entries[3].activation.mode, 'always');
    assert.deepEqual(mergeWorld(merged, world), merged);
    const empty = mergeWorld(merged, { entries: {} });
    validate(empty);
    assert.equal(empty.entries.length, 0);
});

test('bad regular expressions never become a valid imported document', () => {
    const world = native(sample);
    world.entries[0].key = ['/(/i'];
    const json = mergeWorld(sample, world);
    assert.equal(loadLorebooks([{ json, binding: 'test', kind: 'chat' }]).ok, false);
    assert.equal(sample.entries[0].activation.triggers[0].type, 'keyword');
});

test('Manual survives ordinary key edits and restores the current triggers when switched back', () => {
    const original = JSON.parse(JSON.stringify(sample));
    const manual = changeMode(original, 'lighthouse', 'manual');
    const world = native(manual);
    world.entries[0].key.push('огонёк');
    const edited = mergeWorld(manual, world);
    validate(edited);
    assert.equal(edited.entries[0].activation.mode, 'manual');
    assert.equal(original.entries[0].activation.mode, 'triggered');
    const keyed = changeMode(edited, 'lighthouse', 'triggered');
    assert(keyed.entries[0].activation.triggers[0].keys.includes('огонёк'));
    const constant = changeMode(keyed, 'lighthouse', 'always');
    assert.equal(worldEntry(constant.entries[0], 0).constant, true);
    assert.deepEqual(changeMode(constant, 'lighthouse', 'manual'), edited);
    assert.throws(() => changeMode(sample, 'missing', 'manual'));
    assert.throws(() => changeMode(sample, 'storm', 'unsupported'));
});

test('RedBird binds only keyed rows belonging to this book and list, without relying on title or order', async () => {
    const { keyedRows } = await import('../redbird.js');
    const list = {};
    const item = (book, key, uid, parentElement = list) => ({
        key, __e: { parentElement }, props: { book, e: { uid, comment: 'Same' } },
    });
    const first = item('A', 1, 1);
    const second = item('A', 2, 2);
    const tree = { __k: [null, second, item('B', 1, 1), item('A', 3, 5), { __k: [first] }, item('A', 1, 1, {})] };
    assert.deepEqual([...keyedRows(tree, 'A', list)], [[second.__e, 2], [first.__e, 1]]);
    assert.equal(keyedRows({}, 'A', list).size, 0);
    assert.equal(keyedRows(null, 'A', list).size, 0);
});

test('Lore 0.2 keeps State declarations, conditional activation and effects through World Info edits', () => {
    const source = {
        format: 'mors.lore', version: '0.2',
        book: { name: 'Islands', state: { namespace: 'islands', level: 'S2', state_version: '1',
            variables: [{ name: 'seen', type: 'bool', default: false }] } },
        entries: [{ id: 'shore', content: 'Land!', activation: { mode: 'always', when: 'not state.islands.seen', timing: { max_activations: 1 } },
            effects: [{ op: 'set', var: 'state.islands.seen', value: true }] }],
    };
    const world = native(source);
    world.entries[0].content = 'Land ahead.';
    const saved = mergeWorld(source, world);
    validate(saved);
    const expected = structuredClone(source);
    expected.entries[0].content = world.entries[0].content;
    assert.deepEqual(saved, expected);
});
