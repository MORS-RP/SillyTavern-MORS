import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { exportName, presetDefaults, renamedTitle } from '../exports.js';
import { inspectDocument } from '../library.js';
import { promptRow, snapshotBlocks } from '../prompts.js';

const source = JSON.parse(await readFile('test/fixtures/ru/harbour.preset.mors.json', 'utf8'));
const id = 'mors-' + 'e'.repeat(32);

test('export applies declared defaults without changing the library or copying chat state', async () => {
    const base = structuredClone(source);
    base.sampling = { temperature: 0.4, stop: ['<end>'] };
    base.budget = { history: { keep_min_messages: 2 } };
    const changes = { style: 'detail', language: 'Español', main: false, weather: false, manual: ['secret'], other: 'secret' };
    const doc = presetDefaults(base, changes, { top_p: 0.92, reply_tokens: 3000, context_tokens: 32000, api_key: 42 });
    assert.equal(doc.blocks[0].toggle.default, false);
    assert.deepEqual(doc.blocks.at(-1).toggle, { ...source.blocks.at(-1).toggle, default: false });
    assert.equal(doc.options[0].default, 'detail');
    assert.equal(doc.options[1].default, 'Español');
    assert.deepEqual(doc.sampling, { temperature: 0.4, top_p: 0.92, stop: ['<end>'] });
    assert.deepEqual(doc.budget, { ...base.budget, reply_tokens: 3000, context_tokens: 32000 });
    assert.deepEqual(base.blocks, source.blocks);
    assert.deepEqual(doc.captures, source.captures);
    assert.deepEqual(doc.variables, source.variables);
    assert.doesNotMatch(JSON.stringify(doc), /secret|api_key/);
    assert.equal((await inspectDocument(JSON.stringify(doc))).kind, 'preset');
    assert.deepEqual(presetDefaults(source, { main: true, weather: true }), source);
});

test('editor snapshots preserve order, copy enabled flags, and convert new user prompts only', async () => {
    const prompts = source.blocks.map(b => promptRow(id, b));
    const view = { id, json: source, rows: new Map(prompts.map((row, i) => [row.identifier, source.blocks[i]])) };
    prompts[0].name = 'New';
    prompts[0].content = 'Typed {{ char }}';
    prompts.push({ identifier: 'e4466bb5-231c-4624-b193-12e17da0f6da', system_prompt: false, marker: false,
        name: 'Added', content: 'Keep {{ user }}', role: 'user', injection_trigger: ['continue'], injection_position: 1, injection_depth: 3, injection_order: 71 });
    prompts.push({ identifier: 'main', name: 'Ignore', content: 'secret', system_prompt: true });
    const order = prompts.map(row => ({ identifier: row.identifier, enabled: row.name !== 'Added' })).reverse();
    const options = {};
    const doc = presetDefaults(snapshotBlocks(view, prompts, order, options), options);
    assert.equal(doc.blocks.length, source.blocks.length + 1);
    assert.match(doc.blocks[0].id, /^st_[0-9a-f]{32}$/);
    assert.equal(doc.blocks[0].toggle.default, false);
    assert.deepEqual(doc.blocks[0].placement, { position: 'depth', depth: 3, order: 71 });
    assert.deepEqual(doc.blocks[0].on, ['continue']);
    assert.equal(doc.blocks.at(-1).content, 'Typed {{ char }}');
    assert.equal(doc.blocks.at(-1).title, 'New');
    assert.doesNotMatch(JSON.stringify(doc), /secret|mors_st/);
    assert.equal((await inspectDocument(JSON.stringify(doc))).kind, 'preset');
    assert.throws(() => snapshotBlocks(view, prompts, order.slice(0, -1), {}));
});

test('safe MORS names keep importable suffixes and fit within one filesystem component', () => {
    assert.equal(exportName({ name: '⚓ / Озеро?', kind: 'lore' }), '⚓ Озеро.lore.mors.json');
    const name = exportName({ name: '🌊'.repeat(90), kind: 'preset' });
    assert(Buffer.byteLength(name) < 256);
    assert.match(name, /\.preset\.mors\.json$/);
});

test('editor names distinguish automatic collisions from explicit renames', () => {
    const file = { name: 'Harbour' };
    assert.equal(renamedTitle(file, 'MORS · Harbour'), undefined);
    assert.equal(renamedTitle(file, 'MORS · Harbour (2)'), undefined);
    assert.equal(renamedTitle(file, 'MORS · Harbour at night'), 'Harbour at night');
    assert.equal(renamedTitle(file, 'Harbour 2'), 'Harbour 2');
});
