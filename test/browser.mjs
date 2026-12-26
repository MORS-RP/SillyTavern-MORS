import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { unpackTrace } from '../trace.js';

const { chromium } = createRequire(resolve(process.env.MORS_JS || '../mors-js', 'package.json'))('playwright');
// Launched by host.mjs against a disposable local profile.
const port = Number(process.env.MORS_TEST_PORT);
assert(Number.isInteger(port) && port > 1024 && port !== 8000, 'Set MORS_TEST_PORT for a clean test profile.');
const origin = 'http://127.0.0.1:' + port;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const page = await browser.newPage({ locale: process.env.MORS_TEST_LOCALE || 'ru-RU' });
const errors = [];
page.setDefaultTimeout(12000);
page.on('pageerror', err => errors.push(err.message));
page.on('response', r => {
    if (r.status() >= 400 && new URL(r.url()).origin === origin) console.log(r.status(), new URL(r.url()).pathname);
});
page.on('console', msg => {
    if (msg.type() === 'error' || /MORS.*(failed|error)/i.test(msg.text())) console.log(msg.text().slice(0, 300));
});
const requests = [];
let answer = 'Фонарь горит. [ПОГОДА: дождь]';
let alternatives = [];
let reasoning;
await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname.endsWith('/generate')) {
        const payload = route.request().postDataJSON();
        requests.push(payload);
        if (payload.stream) {
            const chunks = [answer, ...alternatives].map((content, index) =>
                'data: ' + JSON.stringify({ choices: [{ index, delta: { content } }] }) + '\n\n');
            return route.fulfill({ contentType: 'text/event-stream', body: chunks.join('') + 'data: [DONE]\n\n' });
        }
        const choices = [answer, ...alternatives].map((content, index) => ({ index, message: { role: 'assistant', content, reasoning_content: reasoning }, text: content }));
        return route.fulfill({ json: { choices } });
    }
    return route.continue();
});
const open = async () => {
    await page.goto(origin);
    await page.waitForSelector('#mors_st', { state: 'attached' });
    await page.evaluate(async () => {
        const ctx = SillyTavern.getContext();
        await ctx.selectCharacterById(0, { switchMenu: false });
    });
    await page.click('#extensions-settings-button .drawer-toggle');
    await page.click('#mors_st .inline-drawer-toggle');
    await page.waitForSelector('#mors_import');
};
const send = (text, stream = false, type = 'normal') => page.evaluate(async ({ text, stream, type }) => {
    const st = await import('/script.js');
    const ctx = SillyTavern.getContext();
    ctx.chatCompletionSettings.stream_openai = stream;
    st.setOnlineStatus('MORS test');
    document.querySelector('#send_textarea').value = text;
    await ctx.generate(type);
    const m = ctx.chat.at(-1);
    return { text: m.mes, state: m.extra?.mors_st, mirrored: m.swipe_info?.[m.swipe_id]?.extra?.mors_st };
}, { text, stream, type });
const linked = 'MORS · Ночная гавань';
const selectedName = () => page.evaluate(() => SillyTavern.getContext().getPresetManager().getSelectedPresetName());
const waitSelected = name => page.waitForFunction(value => SillyTavern.getContext().getPresetManager().getSelectedPresetName() === value, name);
const selectName = async name => {
    await page.evaluate(async name => {
        const manager = SillyTavern.getContext().getPresetManager();
        await manager.selectPreset(manager.findPreset(name));
    }, name);
};
async function openRedPreset(row) {
    await page.waitForSelector('body.rbt-shell-ready');
    // ST can restore the previous chat while RedBird opens its drawer. The restore closes open drawers.
    for (let attempt = 0; attempt < 3; attempt++) {
        if (!await page.locator('#left-nav-panel').isVisible()) await page.click('.rbt-stat-preset');
        try {
            await page.waitForSelector(row, { timeout: 3500 });
            return;
        } catch (error) {
            if (await page.locator('#left-nav-panel').isVisible() || attempt === 2) throw error;
        }
    }
}

const downloads = new WeakMap();
async function exportJson(click, kind) {
    const received = [];
    const capture = download => received.push(download);
    page.on('download', capture);
    try {
        const [file] = await Promise.all([page.waitForEvent('download'), click()]);
        const bytes = await readFile(await file.path());
        const json = JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/, ''));
        if (kind) {
            assert(file.suggestedFilename().endsWith('.' + kind + '.mors.json'), file.suggestedFilename());
            assert.equal(json.format, 'mors.' + kind);
            assert.equal(json.version, '0.1');
            assert(!bytes.includes('mors_st_mors-'));
        } else {
            assert(!file.suggestedFilename().endsWith('.mors.json'));
            assert.equal(json.format, undefined);
        }
        assert.equal(received.length, 1);
        downloads.set(json, { name: file.suggestedFilename(), mimeType: 'application/json', buffer: bytes });
        return json;
    } finally { page.off('download', capture); }
}

async function redBirdExport(kind, native = false) {
    await page.evaluate(() => window.toastr?.clear());
    await page.locator('#toast-container .toast').first().waitFor({ state: 'hidden' });
    const root = kind === 'preset' ? '#rbt-ps-root .rbt-ps' : '#WorldInfo .rbt-wi';
    await page.locator(root + ' .rbt-wi-head > .rbt-more > button.rbt-more-btn').click();
    const item = page.locator('.rbt-more-menu, .rbt-asheet').locator('button[role=menuitem]:has(.fa-file-export)').filter({ visible: true });
    const data = await exportJson(() => item.click(), native ? null : kind);
    await item.waitFor({ state: 'hidden' });
    return data;
}

async function checkRedBird() {
    await page.goto(origin);
    await page.waitForSelector('#openai_preset_import_file[accept*=".mors"]', { state: 'attached' });
    const previous = await selectedName();
    const file = process.env.MORS_TEST_PRESET || resolve('test/fixtures/ru/harbour.preset.mors.json');
    const json = JSON.parse(await readFile(file, 'utf8'));
    await page.setInputFiles('#openai_preset_import_file', file);
    await waitSelected('MORS · ' + json.name);
    await page.waitForFunction(() => !document.querySelector('#mors_import').disabled);
    assert.equal(await page.evaluate(() => SillyTavern.getContext().chatCompletionSettings.prompts.length), json.blocks.length);
    await page.evaluate(async () => SillyTavern.getContext().selectCharacterById(0, { switchMenu: false }));
    await page.waitForFunction(() => SillyTavern.getContext().chatMetadata.mors_st?.enabled);
    const variables = json.variables ?? [];
    if (variables.length) {
        await page.locator('#mors_state').evaluate(el => { el.open = true; });
        await page.waitForFunction(count => document.querySelectorAll('#mors_variables [data-variable]').length === count, variables.length);
        const fields = await page.locator('#mors_variables [data-variable]').evaluateAll(rows => rows.map(row => row.dataset.variable));
        assert.deepEqual(fields.sort(), variables.map(v => v.scope + '.' + v.name).sort());
        for (const scope of ['chat', 'turn', 'global']) {
            const group = page.locator('#mors_variables [data-scope="' + scope + '"]');
            const count = variables.filter(v => v.scope === scope).length;
            assert.equal(await group.locator('[data-variable]').count(), count);
            if (count) assert.equal(await group.locator('.mors-scope-count').textContent(), String(count));
            if (scope === 'turn' && count) {
                assert.equal(await group.evaluate(el => el.open), false);
                assert.equal(await group.locator('input, textarea, select, button').count(), 0);
            }
        }
        await page.locator('#mors_state').evaluate(el => { el.open = false; });
        console.log('Grouped State variables verified', variables.length, 'total,', variables.filter(v => v.scope === 'turn').length, 'read-only turn variables');
    }
    const first = json.blocks.find(block => block.content);
    const row = '.rbt-ps-row[data-id$="_' + first.id + '"]';
    const card = '.rbt-ps-card[data-id$="_' + first.id + '"]';
    await openRedPreset(row);
    assert.equal(await page.evaluate(() => SillyTavern.getContext().chatCompletionSettings.prompts.length), json.blocks.length);
    assert.equal(await page.locator('.rbt-ps-row[data-id="main"]').count(), 0);
    if (process.env.MORS_SCREENSHOT) {
        await page.evaluate(() => window.toastr?.clear());
        await page.locator('#toast-container .toast').first().waitFor({ state: 'hidden' });
        await page.screenshot({ path: process.env.MORS_SCREENSHOT });
    }
    assert.equal(await page.locator('.rbt-ps-dirty').count(), 0);
    const toggle = page.locator(row + ' [role="switch"]');
    const before = await toggle.isChecked();
    await toggle.evaluate(el => el.click());
    await page.waitForFunction(({ id, value }) => {
        const s = SillyTavern.getContext().chatMetadata.mors_st;
        return s.options[s.preset]?.[id] === value;
    }, { id: first.id, value: !before });
    await page.click(row + ' .rbt-ps-main');
    const content = page.locator(card + ' textarea.rbt-wi-content');
    assert.equal(await content.inputValue(), first.content);
    const saved = page.waitForResponse(r => r.url().endsWith('/api/files/upload') && r.ok());
    await content.fill('RedBird MORS {{ char }}');
    const fresh = await redBirdExport('preset');
    const currentBlock = fresh.blocks.find(b => b.id === first.id);
    assert.equal(currentBlock.content, 'RedBird MORS {{ char }}');
    assert.equal(currentBlock.toggle?.default ?? true, !before);
    assert.equal(fresh.blocks.length, json.blocks.length);
    assert.deepEqual(fresh.captures, json.captures);
    assert.deepEqual(fresh.sampling, json.sampling);
    await saved;
    await page.setViewportSize({ width: 390, height: 844 });
    assert.deepEqual(await redBirdExport('preset'), fresh);
    await page.setViewportSize({ width: 1280, height: 720 });
    console.log('RedBird desktop and mobile preset export includes inline changes and switches');
    await page.evaluate(async () => {
        await SillyTavern.getContext().saveMetadata();
        await (await import('/script.js')).saveSettings();
    });
    await page.reload();
    await page.waitForSelector('#mors_st', { state: 'attached' });
    await page.waitForSelector('body.rbt-shell-ready');
    await page.evaluate(async () => {
        const ctx = SillyTavern.getContext();
        if (!ctx.getCurrentChatId()) await ctx.selectCharacterById(0, { switchMenu: false });
    });
    await page.waitForFunction(() => SillyTavern.getContext().chatMetadata.mors_st?.enabled);
    await waitSelected('MORS · ' + json.name);
    await openRedPreset(row);
    assert.equal(await toggle.isChecked(), !before);
    assert.equal(await page.evaluate(() => SillyTavern.getContext().chatCompletionSettings.prompts.length), json.blocks.length);
    await selectName(previous);
    await selectName('MORS · ' + json.name);
    await page.waitForFunction(() => SillyTavern.getContext().chatCompletionSettings.prompts.some(p => p.content === 'RedBird MORS {{ char }}'));
    console.log('RedBird rendered', json.blocks.length, 'MORS blocks, saved inline content and restored it after a preset change');
    const addPrompt = page.locator('#rbt-ps-root .rbt-ps-tools button:has(.fa-plus)').first();
    await addPrompt.click();
    if (await addPrompt.getAttribute('aria-haspopup') === 'menu') {
        await page.locator('.rbt-more-menu button[role=menuitem]:has(.fa-file-lines)').click();
    }
    const newRow = page.locator('#rbt-ps-root .rbt-ps-card:not([data-id^="mors_st_"])');
    await newRow.locator('textarea.rbt-wi-content').fill('Extra prompt {{ user }}');
    const withNew = await redBirdExport('preset');
    assert.equal(withNew.blocks.length, json.blocks.length + 1);
    assert.equal(withNew.blocks.at(-1).content, 'Extra prompt {{ user }}');
    console.log('New RedBird prompt exported as a MORS block');
    await page.evaluate(() => document.querySelector('.rbt-stat-world').click());
    await page.waitForSelector('#WorldInfo', { state: 'visible' });
    await page.setInputFiles('#world_import_file', resolve('test/fixtures/ru/harbour.lore.mors.json'));
    await page.locator('#WorldInfo .rbt-wi-row .rbt-wi-main').filter({ hasText: 'lighthouse' }).click();
    if (process.env.MORS_WORLD_SCREENSHOT) {
        await page.evaluate(() => window.toastr?.clear());
        await page.locator('#toast-container .toast').first().waitFor({ state: 'hidden' });
        await page.screenshot({ path: process.env.MORS_WORLD_SCREENSHOT });
    }
    const savedLore = page.waitForResponse(r => r.url().endsWith('/api/files/upload') && r.ok());
    await page.fill('#WorldInfo .rbt-wi-card textarea.rbt-wi-content', 'Edited by RedBird');
    const lore = await redBirdExport('lore');
    assert.equal(lore.entries[0].content, 'Edited by RedBird');
    assert.equal(lore.entries[2].activation.mode, 'manual');
    assert(!JSON.stringify(lore).includes('mors_st'));
    await savedLore;
    await page.setViewportSize({ width: 390, height: 844 });
    assert.deepEqual(await redBirdExport('lore'), lore);
    console.log('RedBird desktop menu and mobile sheet exported the current MORS lorebook');
    const exported = page.waitForEvent('download');
    await page.locator('#mors_books button.fa-download').evaluate(el => el.click());
    const edited = JSON.parse(await readFile(await (await exported).path(), 'utf8'));
    assert.equal(edited.entries[0].content, 'Edited by RedBird');
    console.log('RedBird World Info editor saved the MORS entry');
    await page.setInputFiles('#world_import_file', downloads.get(lore));
    await page.waitForFunction(() => !document.querySelector('#mors_import').disabled);
    await page.setInputFiles('#openai_preset_import_file', downloads.get(fresh));
    await page.waitForFunction(() => !document.querySelector('#mors_import').disabled);
    const reimported = await exportJson(() => page.locator('#export_oai_preset').evaluate(el => el.click()), 'preset');
    assert.deepEqual(reimported, fresh);
    assert.deepEqual(await exportJson(() => page.locator('#world_popup_export').evaluate(el => el.click()), 'lore'), lore);
    console.log('Downloaded RedBird files reimported through ST and re-exported without data loss');
}
async function checkClassic() {
    await open();
    const previous = await selectedName();
    await page.setInputFiles('#mors_file', ['preset', 'lore'].map(type => resolve('test/fixtures/ru/harbour.' + type + '.mors.json')));
    await page.waitForFunction(() => document.querySelector('#mors_preset').value && document.querySelector('#mors_books input:checked'));
    assert.equal(await selectedName(), previous);
    assert.equal(await page.locator('#settings_preset_openai option').filter({ hasText: linked }).count(), 1);
    await page.click('#mors_manual summary');
    await page.check('#mors_manual input');
    await page.fill('#mors_probe', 'Где маяк и паром?');
    await page.click('#mors_preview');
    await page.waitForFunction(() => document.querySelector('#mors_output').textContent.includes('два коротких'));
    assert.match(await page.textContent('#mors_output'), /пятого причала/);
    assert.match(await page.textContent('#mors_output'), /капитан порта/);
    assert.match(await page.textContent('#mors_status'), /Prompt tokens \(SillyTavern\)/);
    assert.equal(requests.length, 0);
    await page.setInputFiles('#mors_file', { name: 'invalid.mors', mimeType: 'application/json', buffer: Buffer.from('{') });
    await page.waitForFunction(() => document.querySelector('#mors_status').textContent.includes('invalid.mors'));
    assert.equal(await page.locator('#mors_books input').count(), 1);
    assert.equal(await page.locator('#mors_preset option').count(), 2);
    await page.click('#mors_options summary');
    await page.selectOption('[data-option="style"]', 'detail');
    await page.check('#mors_enabled');
    await waitSelected(linked);
    await page.setViewportSize({ width: 390, height: 844 });
    const panel = page.locator('#mors_st');
    assert(await panel.evaluate(el => el.scrollWidth <= el.clientWidth + 2));
    if (process.env.MORS_SCREENSHOT) await panel.screenshot({path: process.env.MORS_SCREENSHOT});
    await page.setViewportSize({ width: 1280, height: 720 });
    // Simulate an existing 0.3 library alongside an unrelated native book with a matching title.
    const originalWorld = 'MORS · Гавань и маяк';
    const world = originalWorld + ' (2)';
    await page.evaluate(async name => {
        const ctx = SillyTavern.getContext();
        const file = ctx.extensionSettings.mors_st.files.find(f => f.kind === 'lore');
        await (await import('/scripts/world-info.js')).deleteWorldInfo(file.world);
        delete file.world;
        await ctx.saveWorldInfo(name, { entries: {}, original: true }, true);
        await ctx.saveMetadata();
        await (await import('/script.js')).saveSettings();
    }, originalWorld);
    await open();
    await page.waitForFunction(name => SillyTavern.getContext().getWorldInfoNames().includes(name), world);
    console.log('Existing MORS library migrated without overwriting an ordinary World Info book');
    assert(await page.isChecked('#mors_enabled'));
    assert.equal(await page.inputValue('[data-option="style"]'), 'detail');
    await waitSelected(linked);
    assert.equal(await page.locator('#settings_preset_openai option').filter({ hasText: linked }).count(), 1);
    await selectName(previous);
    await page.waitForFunction(() => !document.querySelector('#mors_preset').value);
    assert(await page.isChecked('#mors_books input'));
    await page.uncheck('#mors_enabled');
    await page.selectOption('#settings_preset_openai', { label: linked }, { force: true });
    await page.waitForFunction(() => document.querySelector('#mors_enabled').checked && document.querySelector('#mors_preset').value);
    assert.equal(await page.inputValue('[data-option="style"]'), 'detail');
    await selectName(previous);
    await page.evaluate(async name => {
        await SillyTavern.getContext().executeSlashCommandsWithOptions('/preset ' + name);
    }, linked);
    await waitSelected(linked);
    assert(await page.isChecked('#mors_enabled'));
    console.log('Native menu, /preset, worker, preview, switch back and profile reload passed');
    await page.evaluate(async () => {
        const ctx = SillyTavern.getContext();
        await ctx.generate('normal', {}, true);
    });
    assert.equal(requests.length, 0);
    const reply = await send('Где маяк?');
    assert.equal(requests.length, 1);
    const first = JSON.stringify(requests[0].messages);
    assert.match(first, /звуки гавани/);
    assert.match(first, /капитан порта/);
    assert.match(first, /два коротких/);
    assert.equal(reply.text, 'Фонарь горит.');
    assert.equal(reply.state.commit.captures[0].ops[0].value, 'дождь');
    assert.deepEqual(reply.mirrored, reply.state);
    answer = 'Всё тихо. [ПОГОДА: снег]';
    const streamed = await send('Что теперь?', true);
    assert.match(JSON.stringify(requests[1].messages), /в гавани дождь/);
    assert.equal(streamed.text, 'Всё тихо.');
    assert.equal(streamed.state.commit.captures[0].ops[0].value, 'снег');
    assert.deepEqual(streamed.mirrored, streamed.state);
    console.log('Streaming and non-streaming generation, captures and replay passed');
    answer = ' Идёт снег.';
    const continued = await send('', false, 'continue');
    assert.match(continued.text, /Всё тихо\..*Идёт снег\./s);
    assert.equal(continued.state.commit.captures[0].ops[0].value, 'снег');
    assert.equal(requests.at(-1).messages.at(-1).content, 'Всё тихо.');
    answer = 'Иначе. [ПОГОДА: град]';
    const regenerated = await send('', false, 'regenerate');
    assert.equal(regenerated.state.commit.captures[0].ops[0].value, 'град');
    assert.match(JSON.stringify(requests.at(-1).messages), /в гавани дождь/);
    answer = 'Другой ответ. [ПОГОДА: ветер]';
    const swipe = direction => page.evaluate(async dir => {
        const ctx = SillyTavern.getContext();
        await ctx.swipe.to(null, dir, { source: 'slash_command', forceDuration: 0 });
        return ctx.chat.at(-1).extra.mors_st;
    }, direction);
    assert.equal((await swipe('right')).commit.captures[0].ops[0].value, 'ветер');
    assert.equal((await swipe('left')).commit.captures[0].ops[0].value, 'град');
    console.log('Continue, regenerate and swipe restoration passed');
    await page.evaluate(async () => {
        const ctx = SillyTavern.getContext();
        await ctx.generate('quiet', { quiet_prompt: 'background test' });
    });
    assert.doesNotMatch(JSON.stringify(requests.at(-1).messages), /звуки гавани/);
    assert.match(JSON.stringify(requests.at(-1).messages), /background test/);
    await selectName(previous);
    await page.waitForFunction(() => !document.querySelector('#mors_preset').value);
    answer = 'Да.';
    const native = await send('Маяк');
    assert.match(JSON.stringify(requests.at(-1).messages), /два коротких/);
    assert.doesNotMatch(JSON.stringify(requests.at(-1).messages), /звуки гавани/);
    assert(native.state.activated.some(id => id.endsWith('/lighthouse')));
    assert(native.state.traces[0].lore.entries.some(e => e.result === 'delivered'));
    await page.uncheck('#mors_enabled');
    const disabled = await send('Маяк');
    assert.doesNotMatch(JSON.stringify(requests.at(-1).messages), /два коротких/);
    assert.equal(disabled.state, undefined);
    console.log('Native preset with lore and disabled passthrough passed');
    const entry = '#world_popup_entries_list [uid="0"]';
    await page.setInputFiles('#world_import_file', resolve('test/fixtures/ru/harbour.lore.mors.json'));
    await page.waitForSelector(entry + ' textarea[name="comment"]');
    assert.equal(await page.locator('#world_editor_select option').filter({ hasText: world }).count(), 1);
    await page.click(entry + ' .inline-drawer-icon');
    const changedLore = 'Маяк даёт два коротких сигнала. WORLD_TEST';
    const savedBook = page.waitForResponse(r => r.url().endsWith('/api/files/upload') && r.ok());
    await page.fill(entry + ' textarea[name="comment"]', 'Огни маяка');
    await page.fill(entry + ' textarea[name="content"]', changedLore);
    const liveExport = await exportJson(() => page.locator('#world_popup_export').evaluate(el => el.click()), 'lore');
    assert.equal(liveExport.entries[0].content, changedLore);
    assert.equal(liveExport.entries[0].title, 'Огни маяка');
    assert.equal(liveExport.entries[2].activation.mode, 'manual');
    assert(!JSON.stringify(liveExport).includes('mors_st'));
    await savedBook;
    console.log('World Info export captured the pending edit');
    await page.selectOption('#world_info', { label: world }, { force: true });
    const checkBook = async () => {
        await send('Маяк');
        assert.equal(JSON.stringify(requests.at(-1).messages).split('WORLD_TEST').length, 2);
    };
    await checkBook();
    await page.click('#extensions-settings-button .drawer-toggle');
    await page.check('#mors_enabled');
    await checkBook();
    await page.uncheck('#mors_enabled');
    await page.selectOption('#world_info', [], { force: true });
    await page.evaluate(async name => {
        const ctx = SillyTavern.getContext();
        const book = await ctx.loadWorldInfo(name);
        book.entries[0].disable = true;
        await ctx.saveWorldInfo(name, book, true);
        ctx.chatMetadata.world_info = name;
    }, world);
    await send('Маяк');
    assert.doesNotMatch(JSON.stringify(requests.at(-1).messages), /WORLD_TEST/);
    await page.evaluate(async name => {
        const ctx = SillyTavern.getContext();
        const book = await ctx.loadWorldInfo(name);
        book.entries[0].disable = false;
        book.entries[0].key.push('огонёк');
        await ctx.saveWorldInfo(name, book, true);
    }, world);
    await checkBook();
    await page.evaluate(() => { delete SillyTavern.getContext().chatMetadata.world_info; });
    const worldDownload = page.waitForEvent('download');
    await page.click('#mors_books button.fa-download');
    const lore = JSON.parse(await readFile(await (await worldDownload).path(), 'utf8'));
    assert.equal(lore.entries[0].title, 'Огни маяка');
    assert.equal(lore.entries[0].content, changedLore);
    assert(lore.entries[0].activation.triggers[0].keys.includes('огонёк'));
    assert.equal(lore.entries[1].activation.triggers[0].type, 'regex');
    assert.equal(lore.entries[2].activation.mode, 'manual');
    const counts = await page.evaluate(async name => {
        const ctx = SillyTavern.getContext();
        const wi = await import('/scripts/world-info.js');
        const book = await ctx.loadWorldInfo(name);
        const size = () => ctx.extensionSettings.mors_st.files.find(f => f.kind === 'lore').count;
        const copy = wi.duplicateWorldInfoEntry(book, 2);
        const fresh = wi.createWorldInfoEntry(name, book);
        Object.assign(fresh, { content: 'New entry', key: ['new'], comment: 'Test' });
        await ctx.saveWorldInfo(name, book, true);
        const added = size();
        await wi.deleteWorldInfoEntry(book, copy.uid, { silent: true });
        await wi.deleteWorldInfoEntry(book, fresh.uid, { silent: true });
        await ctx.saveWorldInfo(name, book, true);
        return [added, size()];
    }, world);
    assert.deepEqual(counts, [5, 3]);
    console.log('World Info import, native editing, activation, deduplication, disable, duplicate, delete and MORS export passed');
    await page.setInputFiles('#openai_preset_import_file', resolve('test/fixtures/ru/harbour.preset.mors.json'));
    await waitSelected(linked);
    await page.waitForFunction(() => document.querySelector('#mors_enabled').checked && !document.querySelector('#mors_import').disabled);
    assert.equal(await page.locator('#settings_preset_openai option').filter({ hasText: linked }).count(), 1);
    assert.equal(await page.locator('#mors_preset option').count(), 2);
    assert.equal(await page.locator('#settings_preset_openai option').filter({ hasText: 'harbour.preset.mors' }).count(), 0);
    const exported = page.waitForEvent('download');
    await page.locator('#export_oai_preset').evaluate(el => el.click());
    const morsDownload = await exported;
    assert.match(morsDownload.suggestedFilename(), /preset\.mors\.json$/);
    const firstExport = JSON.parse(await readFile(await morsDownload.path(), 'utf8'));
    assert.equal(firstExport.options.find(o => o.id === 'style').default, 'detail');
    assert.equal(firstExport.format, 'mors.preset');
    console.log('Native .mors.json import, export and deduplication passed');
    const rows = '#completion_prompt_manager_list li[data-pm-identifier^="mors_st_"]';
    const row = id => page.locator(rows + '[data-pm-identifier$="_' + id + '"]');
    const form = name => page.locator('#completion_prompt_manager_popup_entry_form_' + name);
    await page.click('#ai-config-button .drawer-toggle');
    await row('main').waitFor();
    assert.equal(await page.locator(rows).count(), 11);
    assert.equal(await page.locator('#completion_prompt_manager_list [data-pm-identifier="main"]').isVisible(), false);
    // Wait for ST's debounced dry run to replace the list before starting a mouse drag.
    await page.waitForTimeout(1600);
    const reordered = page.waitForResponse(response => response.url().endsWith('/api/files/upload') && response.status() === 200);
    await row('character').evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForTimeout(500);
    const firstBox = await row('main').boundingBox();
    const destination = await row('character').boundingBox();
    const x = firstBox.x + 105;
    await page.mouse.move(x, firstBox.y + firstBox.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(200); // Exceed ST’s desktop sortable delay.
    await page.mouse.move(x, destination.y + destination.height - 3, { steps: 10 });
    await page.mouse.up();
    await reordered;
    await page.waitForFunction(() => document.querySelector('#completion_prompt_manager_list li[data-pm-identifier^="mors_st_"]').dataset.pmIdentifier.endsWith('_before'));
    console.log('Reordering MORS via native drag and drop passed');
    await row('weather').locator('.prompt-manager-toggle-action').click();
    await page.waitForFunction(() => !document.querySelector('[data-option="weather"]').checked);
    await row('main').locator('.prompt-manager-toggle-action').click();
    await page.waitForFunction(() => Object.values(SillyTavern.getContext().chatMetadata.mors_st.options).some(o => o.main === false));
    await row('main').locator('.fa-toggle-off').waitFor();
    await send('Тест выключенного блока');
    assert.doesNotMatch(JSON.stringify(requests.at(-1).messages), /Ты играешь за|Сейчас в гавани/);
    await row('main').locator('.prompt-manager-toggle-action').click();
    await row('main').locator('.fa-toggle-on').waitFor();
    await row('main').locator('.prompt-manager-edit-action').click();
    assert.match(await form('prompt').inputValue(), /Ты играешь за/);
    await form('prompt').fill('{{#if bad }}');
    await form('save').click();
    await page.locator('#mors_edit_note.mors-error').waitFor();
    const badFiles = [];
    const captureBad = f => badFiles.push(f);
    page.on('download', captureBad);
    await page.locator('#export_oai_preset').evaluate(el => el.click());
    await page.locator('#toast-container').getByText(/MORS export failed/).waitFor();
    page.off('download', captureBad);
    assert.equal(badFiles.length, 0);
    await page.evaluate(() => window.toastr?.clear());
    await form('name').fill('Новая инструкция');
    await form('role').selectOption('user');
    await form('prompt').fill('Инструкция MORS для {{ char }}. Язык {{ opt.language }}.');
    const draft = await exportJson(() => page.locator('#export_oai_preset').evaluate(el => el.click()), 'preset');
    assert.equal(draft.blocks.find(b => b.id === 'main').title, 'Новая инструкция');
    assert.equal(draft.blocks.find(b => b.id === 'main').role, 'user');
    assert.equal(draft.blocks.find(b => b.id === 'main').content, await form('prompt').inputValue());
    console.log('Invalid draft blocked and corrected draft exported before Save');
    await form('save').click();
    await row('main').getByText('Новая инструкция').waitFor();
    await row('history').locator('.prompt-manager-edit-action').click();
    assert(await form('prompt').isDisabled());
    await form('close').click();
    await page.evaluate(async () => {
        await SillyTavern.getContext().saveMetadata();
        await (await import('/script.js')).saveSettings();
    });
    await open();
    await waitSelected(linked);
    assert(!await page.isChecked('[data-option="weather"]'));
    await page.click('#mors_preview');
    await page.waitForFunction(() => document.querySelector('#mors_output').textContent.includes('Инструкция MORS для'));
    await send('Тест сохранённого блока');
    const edited = requests.at(-1).messages.filter(m => m.content.includes('Инструкция MORS для'));
    assert.equal(edited.length, 1);
    assert.equal(edited[0].role, 'user');
    assert.match(edited[0].content, /Язык русский/);
    assert.doesNotMatch(edited[0].content, /\{\{/);
    await selectName(previous);
    assert.equal(await page.evaluate(() => SillyTavern.getContext().chatCompletionSettings.prompts.some(p => p.identifier.startsWith('mors_st_'))), false);
    await selectName(linked);
    await page.click('#ai-config-button .drawer-toggle');
    await row('main').getByText('Новая инструкция').waitFor();
    await page.locator('#temp_openai').evaluate(el => {
        el.value = '0.83';
        el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    const savedExport = page.waitForEvent('download');
    await page.locator('#export_oai_preset').evaluate(el => el.click());
    const savedBytes = await readFile(await (await savedExport).path());
    const savedDoc = JSON.parse(savedBytes);
    assert.equal(savedDoc.blocks.find(b => b.id === 'main').title, 'Новая инструкция');
    assert.equal(savedDoc.blocks[0].id, 'before');
    assert.deepEqual(savedDoc.sampling, { temperature: 0.83 });
    assert.equal(savedDoc.blocks.find(b => b.id === 'weather').toggle.default, false);
    assert.equal(savedDoc.options.find(o => o.id === 'style').default, 'detail');
    assert(!savedDoc.blocks.find(b => b.id === 'main').toggle);
    assert(!JSON.stringify(savedDoc).includes('mors_st'));
    await page.click('#extensions-settings-button .drawer-toggle');
    await page.waitForSelector('#mors_preview');
    console.log('Prompt Manager switches, invalid edit, native save, reload, preview, generation and restoration passed');
    const beforeOverflow = requests.length;
    const savedLimits = await page.evaluate(() => {
        const cc = SillyTavern.getContext().chatCompletionSettings;
        const previous = { openai_max_context: cc.openai_max_context, openai_max_tokens: cc.openai_max_tokens };
        cc.openai_max_context = 32000;
        cc.openai_max_tokens = 31990;
        return previous;
    });
    await page.click('#mors_preview');
    await page.waitForFunction(() => document.querySelector('#mors_status').textContent.includes('Over the prompt budget by'));
    assert.match(await page.textContent('#mors_status'), /Prompt tokens \(SillyTavern\).* \/ 10\n.*32000.*31990/);
    await send('Тест лимита.');
    assert.equal(requests.length, beforeOverflow);
    assert.match(await page.textContent('#mors_status'), /Over the prompt budget by.*\n.* \/ 10\n.*32000.*31990/);
    await page.evaluate(limits => {
        Object.assign(SillyTavern.getContext().chatCompletionSettings, limits);
    }, savedLimits);
    console.log('Budget preview and generation abort with detailed counts passed');
    await page.selectOption('#main_api', 'textgenerationwebui', { force: true });
    await page.evaluate(() => {
        const ctx = SillyTavern.getContext();
        ctx.powerUserSettings.instruct.enabled = true;
        ctx.textCompletionSettings.streaming = false;
    });
    await waitSelected(linked);
    assert.equal(await page.inputValue('#settings_preset_textgenerationwebui'), linked);
    answer = 'Дальше. [ПОГОДА: штиль]';
    const text = await send('Покажи маяк.');
    assert.equal(typeof requests.at(-1).prompt, 'string');
    assert.match(requests.at(-1).prompt, /Инструкция MORS для/);
    assert.match(requests.at(-1).prompt, /два коротких/);
    assert.equal(text.state.commit.captures[0].ops[0].value, 'штиль');
    assert.equal((await unpackTrace(text.state.traces[0].trace)).turns[0].commit.commit.captures[0].ops[0].var, 'chat.weather');
    console.log('Text Completion with Instruct passed');
    const textPreset = await exportJson(() => page.locator('[data-preset-manager-export="textgenerationwebui"]').evaluate(el => el.click()), 'preset');
    assert.deepEqual(textPreset.blocks, savedDoc.blocks);
    const raw = page.waitForEvent('download');
    await page.locator('#mors_actions button.fa-download').evaluate(el => el.click());
    const libraryBytes = await readFile(await (await raw).path());
    assert.equal(JSON.parse(libraryBytes).blocks.find(b => b.id === 'weather').toggle.default, true);
    await page.locator('[data-preset-manager-delete="textgenerationwebui"]').evaluate(el => el.click());
    await page.locator('dialog[open] .popup-button-ok').click();
    await page.waitForFunction(() => SillyTavern.getContext().extensionSettings.mors_st.files
        .some(file => file.menus?.textgenerationwebui === false));
    assert.equal(await page.locator('#settings_preset_textgenerationwebui option').filter({ hasText: linked }).count(), 0);
    assert.equal(await page.locator('#mors_preset option').count(), 2);
    await page.setInputFiles('[data-preset-manager-file="textgenerationwebui"]', {
        name: 'edited.mors.json', mimeType: 'application/json', buffer: libraryBytes,
    });
    await waitSelected(linked);
    await page.waitForFunction(() => document.querySelector('#mors_preset').value && !document.querySelector('#mors_import').disabled);
    console.log('Removing and restoring the Text Completion link passed');
    const download = page.waitForEvent('download');
    await page.click('#mors_actions button.fa-download');
    assert.match((await download).suggestedFilename(), /preset\.mors\.json$/);
    await page.click('#mors_books button.fa-trash-can');
    await page.locator('dialog[open] .popup-button-ok').click();
    await page.waitForFunction(() => !document.querySelector('#mors_books input'));
    assert.equal(await page.locator('#world_editor_select option').filter({ hasText: world }).count(), 0);
    assert(await page.evaluate(async name => (await SillyTavern.getContext().loadWorldInfo(name)).original, originalWorld));
    assert.equal(await page.locator('#mors_preset option').count(), 2);
    await page.click('#mors_actions button.fa-trash-can');
    await page.locator('dialog[open] .popup-button-ok').click();
    await page.waitForFunction(() => document.querySelector('#mors_preset').options.length === 1);
    for (const id of ['#settings_preset_openai', '#settings_preset_textgenerationwebui']) {
        assert.equal(await page.locator(id + ' option').filter({ hasText: linked }).count(), 0);
    }
    console.log('Download and removal from both native menus passed');
    await page.selectOption('#main_api', 'openai', { force: true });
    await page.setInputFiles('#openai_preset_import_file', {
        name: 'Ordinary.json', mimeType: 'application/json', buffer: Buffer.from('{"temperature":0.73}'),
    });
    await waitSelected('Ordinary');
    assert.equal(await page.locator('#mors_preset option').count(), 1);
    assert.equal(await page.evaluate(() => SillyTavern.getContext().getPresetManager().getCompletionPresetByName('Ordinary').temperature), 0.73);
    const standardPreset = await exportJson(async () => {
        await page.locator('#export_oai_preset').evaluate(el => el.click());
        await page.locator('dialog[open] #export_connection_data_no').waitFor({ state: 'attached' });
        await page.locator('dialog[open] .popup-button-ok').click();
    });
    assert.equal(standardPreset.temperature, 0.73);
    console.log('Ordinary SillyTavern JSON imports and exports remain native');
}

async function checkManual() {
    const red = Boolean(process.env.MORS_TEST_REDBIRD);
    const world = 'MORS · Гавань и маяк';
    const load = async () => {
        await page.goto(origin);
        await page.waitForSelector('#world_import_file[accept*=".mors"]', { state: 'attached' });
        // RedBird closes all restored drawers 800 ms after APP_READY.
        await page.waitForTimeout(1000);
        await page.evaluate(async () => {
            const ctx = SillyTavern.getContext();
            await ctx.selectCharacterById(0, { switchMenu: false });
        });
        await page.waitForFunction(() => SillyTavern.getContext().getCurrentChatId() && SillyTavern.getContext().characterId != null);
        if (red) await page.click('.rbt-stat-world');
        else await page.click('#WIDrawerIcon');
        await page.waitForSelector('#WorldInfo', { state: 'visible' });
    };
    const openEntry = async name => {
        if (red) await page.locator('#WorldInfo .rbt-wi-row .rbt-wi-main').filter({ hasText: name }).click();
    };
    const root = uid => red ? '#WorldInfo .rbt-wi-card:has(mors-manual[data-uid="' + uid + '"])' : '#world_popup_entries_list [uid="' + uid + '"]';
    const manual = uid => page.locator(root(uid) + ' mors-manual input');
    const status = uid => page.locator(root(uid) + ' select[name="entryStateSelector"]');
    const setMode = async mode => {
        const button = page.locator('#WorldInfo .rbt-wi-card .rbt-wi-seg button').filter({ has: page.locator('.rbt-wi-dot.' + mode) });
        await Promise.all([
            page.waitForResponse(r => r.url().endsWith('/api/files/upload') && r.ok()),
            red ? button.click() : status(0).selectOption(mode === 'keyword' ? 'normal' : mode),
        ]);
    };
    const probe = async (text, match, expected) => {
        const count = requests.length;
        await send(text);
        assert.equal(requests.length, count + 1);
        assert.equal(JSON.stringify(requests.at(-1).messages).includes(match), expected);
    };
    await load();
    await page.setInputFiles('#world_import_file', resolve('test/fixtures/ru/harbour.lore.mors.json'));
    await openEntry('Штормовое предупреждение');
    const storm = root(2);
    await page.locator(storm + ' .mors-attach').click();
    assert.equal(await page.evaluate(() => SillyTavern.getContext().chatMetadata.world_info), world);
    if (red) assert.equal(await page.locator(storm + ' .rbt-wi-seg button.on').textContent(), 'Manual');
    else assert.equal(await status(2).inputValue(), 'manual');
    await manual(2).check();
    await page.waitForFunction(() => document.querySelector('#mors_manual input')?.checked);
    if (process.env.MORS_SCREENSHOT) {
        await page.evaluate(() => window.toastr?.clear());
        await page.locator('#toast-container .toast').first().waitFor({ state: 'hidden' });
        await page.screenshot({path: process.env.MORS_SCREENSHOT});
    }
    await probe('Как дела?', 'закрыл рейд', true);
    await manual(2).uncheck();
    await probe('Какие новости?', 'закрыл рейд', false);
    await page.locator('#mors_manual input').evaluate(el => el.click());
    assert(await manual(2).isChecked());
    await manual(2).uncheck();
    console.log('Manual toggle, link, generation and panel synchronization passed');
    if (red) await page.locator(storm + ' .rbt-wi-chev').click();
    await openEntry('lighthouse');
    await setMode('manual');
    await probe('Маяк', 'два коротких', false);
    await manual(0).check();
    await probe('Как дела?', 'два коротких', true);
    await page.evaluate(async () => {
        await SillyTavern.getContext().saveMetadata();
        await (await import('/script.js')).saveSettings();
    });
    await load();
    await page.selectOption('#world_editor_select', { label: world }, { force: true });
    await openEntry('lighthouse');
    await manual(0).waitFor();
    assert(await manual(0).isChecked());
    await setMode('keyword');
    await page.waitForFunction(() => !SillyTavern.getContext().chatMetadata.mors_st.manual.length);
    await probe('Как дела?', 'два коротких', false);
    await probe('Маяк', 'два коротких', true);
    await setMode('constant');
    await setMode('manual');
    assert(!await manual(0).isChecked());
    await probe('Маяк', 'два коротких', false);
    const exported = page.waitForEvent('download');
    await page.locator('#mors_books button.fa-download').evaluate(el => el.click());
    const changed = JSON.parse(await readFile(await (await exported).path(), 'utf8'));
    assert.equal(changed.entries[0].activation.mode, 'manual');
    assert.deepEqual(changed.entries[0].activation.triggers[0].keys, ['маяк', 'маяка', 'маяке', 'маяку']);
    const nativeManual = red ? await redBirdExport('lore') : await exportJson(() => page.locator('#world_popup_export').evaluate(el => el.click()), 'lore');
    assert.deepEqual(nativeManual, changed);
    console.log('Manual mode, keyword restoration, constant conversion, reload and MORS export passed');

    if (red) {
        const pill = page.locator('#WorldInfo .mors-rb-filter');
        const list = page.locator('#WorldInfo .mors-rb-list');
        const search = page.locator('#WorldInfo .rbt-lb input[type=search]');
        await pill.click();
        await list.locator('.mors-rb-item').nth(1).waitFor();
        assert.equal(await list.locator('.mors-rb-item').count(), 2);
        await list.locator('mors-manual[data-uid="2"] input').check();
        if (process.env.MORS_SCREENSHOT) await page.screenshot({path: process.env.MORS_SCREENSHOT + '.list.png'});
        await probe('Как дела?', 'закрыл рейд', true);
        await list.locator('mors-manual[data-uid="2"] input').uncheck();
        await page.setViewportSize({ width: 390, height: 844 });
        await pill.click();
        await manual(0).waitFor();
        const trigger = page.locator('#WorldInfo .mors-rb-mode');
        const rect = await trigger.boundingBox();
        assert(rect && rect.x >= 0 && rect.x + rect.width <= 390 && rect.height > 15);
        assert.equal(await page.locator('#WorldInfo .rbt-wi-row[data-mors-uid="2"] .rbt-wi-sub').evaluate(e => e.dataset.morsSubtitle?.startsWith('Manual ')), true);
        if (process.env.MORS_SCREENSHOT) await page.screenshot({path: process.env.MORS_SCREENSHOT + '.mobile.png'});
        await page.setViewportSize({ width: 1280, height: 720 });
        await pill.click();
        await search.fill('lighthouse');
        await page.waitForFunction(() => document.querySelectorAll('#WorldInfo .mors-rb-item').length === 1);
        assert.equal(await list.locator('mors-manual').getAttribute('data-uid'), '0');
        await search.fill('');
        await list.locator('label > input').first().check();
        await list.locator('.mors-rb-item').nth(2).waitFor();
        const ferry = list.locator('.mors-rb-item').filter({ hasText: 'ferry' });
        await ferry.locator('button.mors-rb-set').click();
        await ferry.locator('mors-manual input').check();
        await probe('Как дела?', 'пятого причала', true);
        await ferry.locator('button.mors-rb-set').click();
        await page.waitForFunction(() => !SillyTavern.getContext().chatMetadata.mors_st.manual.length);
        await probe('Как дела?', 'пятого причала', false);
        await pill.click();
        await list.waitFor({state: 'detached'});
        await manual(0).waitFor();
        console.log('Manual quick list, search and per-chat activation passed');

        // A second editor with no Preact or row metadata must use the book list and nothing else.
        await page.evaluate(async name => {
            const editor = document.createElement('div');
            editor.id = 'mors-fallback-fixture';
            editor.className = 'rbt-wi';
            const title = document.createElement('h2');
            title.className = 'rbt-wi-title-h';
            title.title = name;
            editor.append(title);
            document.body.append(editor);
            const c = SillyTavern.getContext();
            await c.eventSource.emit(c.eventTypes.WORLDINFO_SETTINGS_UPDATED);
        }, world);
        const fallback = page.locator('#mors-fallback-fixture');
        await fallback.locator('.mors-rb-filter').evaluate(el => el.click());
        await fallback.locator('mors-manual[data-uid="0"] input').evaluate(el => el.click());
        assert(await manual(0).isChecked());
        await manual(0).uncheck();
        await fallback.evaluate(el => el.remove());
        console.log('Independent fallback without RedBird row identifiers passed');
    }

    // Keep an existing native link, even when the new book is also requested by this chat.
    const other = 'Ordinary world';
    await page.evaluate(async ({ other, world }) => {
        const ctx = SillyTavern.getContext();
        const native = structuredClone((await ctx.loadWorldInfo(world)).entries[0]);
        delete native.mors_st;
        native.comment = 'Native lighthouse';
        await ctx.saveWorldInfo(other, { entries: { 0: native } }, true);
        await ctx.updateWorldInfoList();
        ctx.chatMetadata.world_info = other;
        await ctx.eventSource.emit(ctx.eventTypes.WORLDINFO_SETTINGS_UPDATED);
    }, { other, world });
    await page.locator(root(0) + ' .mors-attach').click();
    await manual(0).check();
    assert.equal(await page.evaluate(() => SillyTavern.getContext().chatMetadata.world_info), other);
    await probe('Как дела?', 'два коротких', true);
    if (red) {
        await page.evaluate(async name => {
            const c = SillyTavern.getContext();
            const data = await c.loadWorldInfo(name);
            Object.assign(data.entries[1], { comment: data.entries[0].comment, content: data.entries[0].content, order: 999 });
            await c.saveWorldInfo(name, data, true);
        }, world);
        const duplicate = page.locator('#WorldInfo .rbt-wi-row[data-mors-uid="1"] .rbt-wi-main');
        await duplicate.filter({ hasText: 'lighthouse' }).click();
        await page.locator('#WorldInfo .rbt-wi-card[data-mors-uid="1"] .mors-rb-mode').click();
        await manual(1).waitFor();
        assert(!await manual(1).isChecked());
        assert(await manual(0).isChecked());
        await manual(1).check();
        await manual(0).uncheck();
        assert(await manual(1).isChecked());
        const refs = await page.evaluate(() => SillyTavern.getContext().chatMetadata.mors_st.manual);
        assert.equal(refs.length, 1);
        assert(refs[0].endsWith('/ferry'));
        console.log('Identical names and content with swapped sort order still use the correct UID');
    }
    await page.selectOption('#world_editor_select', { label: other }, { force: true });
    if (red) {
        await openEntry('Native lighthouse');
        await page.locator('#WorldInfo .rbt-wi-card .rbt-wi-seg button.on').waitFor();
        assert.equal(await page.locator('#WorldInfo .rbt-wi-card .rbt-wi-dot.manual').count(), 0);
    } else {
        await page.waitForFunction(() => document.querySelector('#world_popup_entries_list [uid="0"] textarea[name=comment]')?.value === 'Native lighthouse');
        assert.equal(await status(0).locator('option[value="manual"]').count(), 0);
    }
    const ordinary = red ? await redBirdExport('lore', true) : await exportJson(() => page.locator('#world_popup_export').evaluate(el => el.click()));
    assert.equal(ordinary.entries[0].comment, 'Native lighthouse');
    console.log('Existing native link retained and native book exported unchanged');
}

try {
    if (process.env.MORS_TEST_DISPLAY) await checkDisplay();
    else if (process.env.MORS_TEST_EDIT) await checkTraceEditor();
    else if (process.env.MORS_TEST_TRACE) await checkTrace();
    else if (process.env.MORS_TEST_STATE) await checkState();
    else if (process.env.MORS_TEST_MANUAL) await checkManual();
    else if (process.env.MORS_TEST_REDBIRD) await checkRedBird();
    else await checkClassic();
    assert.deepEqual(errors, []);
} catch (error) {
    if (process.env.MORS_SCREENSHOT) await page.screenshot({path: process.env.MORS_SCREENSHOT + '.error.png'});
    console.error(await page.evaluate(() => ({
        world: document.querySelector('#WorldInfo')?.innerText?.slice(0, 420),
        red: document.querySelector('#rbt-ps-root')?.innerText?.slice(0, 250),
        count: SillyTavern.getContext().chatCompletionSettings.prompts.length,
        first: SillyTavern.getContext().chatCompletionSettings.prompts[0].identifier,
        drawer: document.querySelector('#left-nav-panel')?.className,
        panel: document.querySelector('#mors_st')?.innerText?.slice(0, 500),
        selected: SillyTavern.getContext().getPresetManager()?.getSelectedPresetName(),
        linked: SillyTavern.getContext().getPresetManager()?.getAllPresets().filter(name => name.startsWith('MORS')),
        status: document.querySelector('#mors_status')?.textContent,
        statePanel: document.querySelector('#mors_state')?.innerText?.slice(0, 400),
        stateStatus: document.querySelector('#mors_state_status')?.textContent,
        pm: document.querySelector('#completion_prompt_manager')?.innerText?.slice(-460),
        editor: document.querySelector('#mors_edit_note')?.textContent,
        popup: document.querySelector('dialog[open]')?.innerText?.slice(0, 150),
    })), errors);
    throw error;
} finally {
    await browser.close();
}

async function checkState() {
    await open();
    const file = resolve('test/fixtures/ru/state.preset.mors.json');
    await page.setInputFiles('#mors_file', file);
    await page.waitForFunction(() => document.querySelector('#mors_preset').value);
    await page.check('#mors_enabled');
    await waitSelected('MORS · Судовой журнал');
    const entry = name => page.locator('#mors_variables [data-variable="' + name + '"]');
    const check = (name, value) => page.waitForFunction(([key, text]) =>
        document.querySelector('#mors_variables [data-variable="' + key + '"] .text_pole')?.value === text, [name, value]);
    async function edit(name, text) {
        const field = entry(name);
        await field.locator('summary').click();
        await field.locator('.text_pole').fill(text);
        await field.locator('button').first().click();
        await check(name, text);
        await page.waitForFunction(key => !document.querySelector('[data-variable="' + key + '"]').open, name);
    }
    await page.click('#mors_state > summary');
    await check('chat.visits', '0');
    await check('global.ship', 'Ласточка');
    const scopes = page.locator('#mors_variables .mors-state-scope');
    assert.deepEqual(await scopes.evaluateAll(rows => rows.map(row => row.dataset.scope)), ['chat', 'global', 'turn']);
    await page.click('#mors_variables [data-scope="turn"] > summary');
    await entry('turn.route').waitFor();
    assert.equal(await entry('turn.route').locator('input, select, textarea, button').count(), 0);
    await page.click('#mors_variables [data-scope="turn"] > summary');
    await page.click('#mors_variables [data-scope="chat"] > summary');
    assert.equal(await entry('chat.visits').isVisible(), false);
    assert.equal(await entry('global.ship').isVisible(), true);
    const savedProfile = page.waitForResponse(r => r.url().endsWith('/api/settings/save') && r.ok());
    await edit('global.ship', 'Бригантина');
    await savedProfile;
    assert.equal(await entry('chat.visits').isVisible(), false);
    await page.click('#mors_variables [data-scope="chat"] > summary');
    await edit('chat.port', 'Кипр');
    await page.click('#mors_preview');
    await page.waitForFunction(() => document.querySelector('#mors_output').textContent.includes('Кипр'));
    await check('chat.visits', '0');
    assert.equal(requests.length, 0);
    answer = 'Пришвартовались. [ПОРТ: Пафос] [ГРУЗ: мёд]';
    const first = await send('Куда плывём?');
    assert.equal(first.text, 'Пришвартовались.');
    const bosun = first.state.commit.picks.bosun;
    assert(bosun);
    const prompt = () => JSON.stringify(requests.at(-1).messages);
    assert.match(prompt(), /Бригантина.*№1.*Кипр/);
    await check('chat.visits', '1');
    await check('chat.port', 'Пафос');
    await edit('chat.port', 'Лимасол');
    const panel = page.locator('#mors_state');
    await page.setViewportSize({ width: 390, height: 844 });
    await entry('chat.cargo').locator('summary').click();
    assert(await panel.evaluate(el => el.scrollWidth <= el.clientWidth + 2));
    if (process.env.MORS_SCREENSHOT) await panel.screenshot({path: process.env.MORS_SCREENSHOT});
    await entry('chat.cargo').locator('textarea').fill('{}');
    await entry('chat.cargo').locator('button').first().click();
    await page.waitForSelector('#mors_state_status.mors-error');
    await page.setViewportSize({ width: 1280, height: 720 });
    const exported = await exportJson(() => page.locator('#export_oai_preset').evaluate(el => el.click()), 'preset');
    assert.deepEqual(exported.variables, JSON.parse(await readFile(file, 'utf8')).variables);
    assert.doesNotMatch(JSON.stringify(exported), /Бригантина|Лимасол|Пафос/);
    await open();
    await waitSelected('MORS · Судовой журнал');
    await page.click('#mors_state > summary');
    await check('chat.visits', '1');
    await check('global.ship', 'Бригантина');
    await check('chat.port', 'Лимасол');
    await check('chat.cargo', JSON.stringify(['мёд'], null, 2));
    assert((await panel.textContent()).includes(bosun));
    console.log('State editor, profile, preview, export privacy, stable picks and chat reload passed');
    answer = 'Попутный ветер. [ПОРТ: Родос]';
    const second = await send('В путь!', true);
    assert.equal(second.text, 'Попутный ветер.');
    assert.match(prompt(), /Бригантина.*№2.*Лимасол.*мёд/);
    assert(prompt().includes(bosun));
    await check('chat.port', 'Родос');
    await edit('chat.port', 'Крит');
    const swipe = direction => page.evaluate(async dir => {
        const ctx = SillyTavern.getContext();
        await ctx.swipe.to(null, dir, { source: 'slash_command', forceDuration: 0 });
    }, direction);
    answer = 'Другой причал. [ПОРТ: Мальта]';
    await swipe('right');
    await check('chat.port', 'Мальта');
    await check('chat.visits', '2');
    await swipe('left');
    await check('chat.port', 'Крит');
    await check('chat.visits', '2');
    answer = ' Груз принят. [ГРУЗ: соль]';
    await send('', false, 'continue');
    await check('chat.port', 'Крит');
    await check('chat.cargo', JSON.stringify(['мёд', 'соль'], null, 2));
    await entry('chat.port').locator('summary').click();
    await entry('chat.port').locator('button').last().click();
    await check('chat.port', 'Гавань');
    console.log('State followed the active swipe, continue and explicit reset');
    await page.evaluate(() => { SillyTavern.getContext().chatCompletionSettings.n = 2; });
    for (const stream of [false, true]) {
        answer = 'Вот пристань. [ПОРТ: Бари]';
        alternatives = ['Другой берег. [ПОРТ: Венеция]'];
        const result = await send('Ещё один порт.', stream);
        assert.equal(requests.at(-1).n, 2);
        assert.equal(result.text, 'Вот пристань.');
        await page.waitForFunction(() => SillyTavern.getContext().chat.at(-1).swipes?.[1] === 'Другой берег.');
        await check('chat.port', 'Бари');
        await swipe('right');
        await check('chat.port', 'Венеция');
        await swipe('left');
        await check('chat.port', 'Бари');
    }
    console.log('Each choice in streaming and non-streaming batches has independent captures');
    const branch = await page.evaluate(async () => (await import('/scripts/bookmarks.js')).branchChat(2));
    assert(branch);
    await check('chat.visits', '1');
    await check('chat.port', 'Лимасол');
    await check('chat.cargo', JSON.stringify(['мёд'], null, 2));
    console.log('A SillyTavern branch restored exactly the state at its fork');
    await page.evaluate(async () => {
        const ctx = SillyTavern.getContext();
        ctx.chat[2].mes = 'Исправлено. [ГРУЗ: яблоки]';
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_EDITED, 2);
    });
    await check('chat.cargo', JSON.stringify(['мёд'], null, 2));
    await page.locator('#mors_variables > .mors-row button').evaluate(el => el.click());
    await check('chat.cargo', JSON.stringify(['яблоки'], null, 2));
    await check('chat.port', 'Лимасол');
    console.log('Explicit reprocessing updated the branch and kept manual values');
}

async function checkTrace() {
    const engine = resolve(process.env.MORS_JS || '../mors-js');
    const Ajv = createRequire(resolve(engine, 'package.json'))('ajv/dist/2020.js').default;
    const schema = JSON.parse(await readFile(resolve(engine, 'vendor/mors/schemas/trace/0.3/schema.json'), 'utf8'));
    const validate = new Ajv({ strict: false, validateFormats: false, ownProperties: true }).compile(schema);
    const red = Boolean(process.env.MORS_TEST_REDBIRD);
    await page.goto(origin);
    await page.waitForSelector('#mors_st', { state: 'attached' });
    if (red) await page.waitForSelector('body.rbt-shell-ready');
    await page.evaluate(async () => SillyTavern.getContext().selectCharacterById(0, { switchMenu: false }));
    await page.setInputFiles('#mors_file', ['preset', 'lore'].map(type => resolve('test/fixtures/ru/harbour.' + type + '.mors.json')));
    await page.waitForFunction(() => document.querySelector('#mors_preset').value && document.querySelector('#mors_books input:checked'));
    await page.locator('#mors_enabled').evaluate(el => el.click());
    await waitSelected(linked);
    const openReport = i => page.locator('#chat > .mes[mesid="' + i + '"] .mors-trace-button').click();
    const modal = page.locator('dialog[open]:has(.mors-trace)');
    const tab = name => modal.locator('[data-section="' + name + '"]').click();
    const close = async () => {
        await modal.locator('.popup-button-ok').click();
        await modal.waitFor({state:'hidden'});
    };
    const download = async () => {
        const [file] = await Promise.all([page.waitForEvent('download'), modal.locator('.mors-trace-download').click()]);
        assert(file.suggestedFilename().endsWith('.trace.mors.json'));
        const json = JSON.parse(await readFile(await file.path(), 'utf8'));
        assert.equal(json.format, 'mors.trace');
        assert.equal(json.version, '0.3');
        assert(validate(json), JSON.stringify(validate.errors));
        return json;
    };
    const one = await send('СЕКРЕТ42. Где маяк?');
    assert.equal(one.text, 'Фонарь горит.');
    assert.deepEqual(one.state, one.mirrored);
    const index = await page.evaluate(() => SillyTavern.getContext().chat.length - 1);
    await page.locator('#chat .last_mes .mors-trace-button').waitFor();
    assert.equal(await page.locator('#chat .mors-trace-button').count(), 2);
    await page.evaluate(() => window.toastr?.clear());
    if (process.env.MORS_SCREENSHOT) await page.screenshot({path: process.env.MORS_SCREENSHOT + '.chat.png'});
    await openReport(index);
    await modal.waitFor();
    await tab('blocks');
    await modal.locator('.mors-trace-search').fill('weather');
    assert.equal(await modal.locator('.mors-trace-line:visible').count(), 1);
    await tab('state');
    assert.match(await modal.innerText(), /chat.weather/);
    await tab('lore');
    assert.match(await modal.innerText(), /lighthouse/);
    assert.match(await modal.innerText(), /storm/);
    assert.doesNotMatch(await modal.innerText(), /Гавань и маяк/);
    if (process.env.MORS_SCREENSHOT) await modal.screenshot({path: process.env.MORS_SCREENSHOT});
    const first = await download();
    assert.equal(first.run.includes_text, false);
    assert.equal(first.run.includes_keys, false);
    assert.equal(first.events[0].kind, 'send');
    assert.doesNotMatch(JSON.stringify(first), /СЕКРЕТ42|ПОГОДА|дождь|Фонарь горит|Гавань и маяк/);
    assert.equal(first.turns[0].commit.commit.captures[0].ops[0].var, 'chat.weather');
    await tab('json');
    assert.equal(JSON.parse(await modal.locator('pre').innerText()).run.seed, first.run.seed);
    await close();
    await openReport(index - 1);
    assert.match(await modal.innerText(), /User message/);
    await close();
    console.log('Per-message Trace, hidden text and keys, send event, blocks, lore, State, filter and JSON download passed');
    await page.evaluate(() => {
        document.querySelector('#mors_trace_text').click();
        document.querySelector('#mors_trace_keys').click();
    });
    answer = 'Ясно. [ПОГОДА: солнце]';
    const streamed = await send('Маяк и паром. <em>Пример</em>', true);
    assert.deepEqual(streamed.state, streamed.mirrored);
    await page.setViewportSize({ width: 390, height: 844 });
    await openReport(index + 2);
    const text = await download();
    assert(text.run.includes_text && text.run.includes_keys);
    assert.equal(text.turns[0].commit.R, answer);
    assert.equal(text.turns[0].commit.state_after.chat.weather, 'солнце', JSON.stringify(text.turns[0].commit.diagnostics));
    assert.equal(text.turns[0].assembly.snapshot.chat.weather, 'дождь');
    assert(!await modal.locator('.mors-trace em').count());
    assert(await modal.evaluate(el => el.scrollWidth <= el.clientWidth + 2));
    await tab('reply');
    await modal.locator('.mors-trace-body details').first().locator('summary').click();
    if (process.env.MORS_SCREENSHOT) await modal.screenshot({path: process.env.MORS_SCREENSHOT + '.mobile.png'});
    await close();
    await page.setViewportSize({ width: 1280, height: 720 });
    answer = ' Передумал. [ПОГОДА: штиль]';
    await send('', false, 'continue');
    await openReport(index + 2);
    assert.equal((await download()).turns[0].generation, 'continue');
    await modal.locator('.mors-trace-bar select').selectOption('0');
    await page.waitForFunction(() => document.querySelector('.mors-trace-meta strong')?.textContent.includes('Reply'));
    assert.deepEqual(await download(), text);
    await close();
    answer = 'Другая погода. [ПОГОДА: гроза]';
    const swipe = direction => page.evaluate(async dir => {
        await SillyTavern.getContext().swipe.to(null, dir, { source: 'slash_command', forceDuration: 0 });
    }, direction);
    await swipe('right');
    await openReport(index + 2);
    const alternative = await download();
    assert.equal(alternative.turns[0].generation, 'swipe');
    assert.equal(alternative.turns[0].commit.R, answer);
    await close();
    await swipe('left');
    await page.evaluate(async () => {
        await SillyTavern.getContext().saveChat();
        await (await import('/script.js')).saveSettings();
    });
    await page.reload();
    await page.waitForSelector('#mors_st', { state: 'attached' });
    if (red) await page.waitForSelector('body.rbt-shell-ready');
    await page.evaluate(async () => {
        const ctx = SillyTavern.getContext();
        if (!ctx.getCurrentChatId()) await ctx.selectCharacterById(0, { switchMenu: false });
    });
    await waitSelected(linked);
    await openReport(index + 2);
    assert.equal((await download()).turns[0].generation, 'continue');
    await close();
    await openReport(index);
    assert.deepEqual(await download(), first);
    await close();
    console.log('Streaming, opt-in content, mobile, continuation, swipe, and persistence across reload passed');
    await page.locator('#mors_trace_enabled').evaluate(el => el.click());
    answer = 'Без записи.';
    const off = await send('Не записывать');
    assert.equal(off.state.traces, undefined);
    assert.equal(await page.locator('#chat .last_mes .mors-trace-button').count(), 0);
    await page.evaluate(async () => {
        const ctx = SillyTavern.getContext();
        const last = ctx.chat.at(-1);
        delete last.extra.mors_st.traceDisabled;
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_UPDATED, ctx.chat.length - 1);
    });
    await openReport(index + 4);
    assert.match(await modal.innerText(), /No full trace was recorded/);
    assert.equal(await modal.locator('.mors-trace-download').count(), 0);
    await close();
    console.log('Recording disabled, legacy message summary and official Trace 0.3 schema passed');
    assert.equal(requests.length, 5);
}

async function checkTraceEditor() {
    const red = Boolean(process.env.MORS_TEST_REDBIRD);
    const name = "MORS · Ship's Log";
    const ready = async () => {
        await page.goto(origin);
        await page.waitForSelector('#mors_st', { state: 'attached' });
        if (red) await page.waitForSelector('body.rbt-shell-ready');
        await page.evaluate(async () => {
            const ctx = SillyTavern.getContext();
            if (ctx.characterId == null) await ctx.selectCharacterById(0, { switchMenu: false });
        });
    };
    await ready();
    await page.setInputFiles('#mors_file', ['state', 'harbour'].map(file => resolve('examples/' + file + '.preset.mors.json')));
    await page.waitForFunction(() => document.querySelector('#mors_preset').value && !document.querySelector('#mors_import').disabled);
    await page.locator('#mors_enabled').evaluate(el => el.click());
    await waitSelected(name);
    assert.doesNotMatch(await page.textContent('#mors_st'), /[а-яА-ЯёЁ]/);
    assert.equal(await page.textContent('#mors_state > summary'), 'State · Preset memory');
    assert.equal(await page.textContent('#mors_trace_settings > summary'), 'Trace · Message reports');
    const popup = page.locator('dialog[open]:has(.mors-trace)');
    const editor = popup.locator('.mors-live-editor');
    const field = key => editor.locator('[data-variable="' + key + '"]');
    const status = editor.locator('.mors-live-status');
    const section = key => popup.locator('[data-section="' + key + '"]').click();
    const openReport = async index => {
        const button = page.locator('#chat > .mes[mesid="' + index + '"] .mors-trace-button');
        assert.equal(await button.getAttribute('title'), 'View MORS Trace');
        await button.click();
        await section('state');
        await popup.getByRole('button', { name: 'Edit variables', exact: true }).waitFor();
        assert.equal(await popup.locator('.mors-state-fields input, .mors-state-fields textarea').count(), 0);
        assert.equal(await popup.locator('.popup-button-ok').textContent(), 'Close Trace');
    };
    const close = async () => {
        await popup.locator('.popup-button-ok').click();
        await popup.waitFor({state:'hidden'});
    };
    const edit = async () => {
        await popup.locator('.mors-edit-variables').click();
        await editor.waitFor();
    };
    const check = async (key, value) => {
        await field(key).waitFor();
        assert.equal(await field(key).locator('.text_pole').inputValue(), value);
    };
    const showPort = async () => {
        await field('chat.port').locator('summary').click();
        await page.waitForFunction(() => {
            const body = document.querySelector('.mors-trace-body');
            const controls = body.querySelector('[data-variable="chat.port"] .mors-row');
            return controls.getBoundingClientRect().bottom <= body.getBoundingClientRect().bottom + 1;
        });
        await page.mouse.move(0, 0);
    };
    const save = async (key, next, reset = false) => {
        const row = field(key);
        if (!await row.evaluate(el => el.open)) await row.locator('summary').click();
        if (!reset) await row.locator('.text_pole').fill(next);
        await row.getByRole('button', { name: reset ? 'Restore default' : 'Save value' }).click();
        await status.filter({ hasText: (reset ? 'Default restored' : 'Saved') + ' · ' + key }).waitFor();
        await check(key, next);
    };
    const json = async () => {
        await section('json');
        return JSON.parse(await popup.locator('.mors-trace-body pre').textContent());
    };
    answer = 'We docked. [PORT: Rhodes] [CARGO: honey]';
    const first = await send('Dock the ship.');
    const index = await page.evaluate(() => SillyTavern.getContext().chat.length - 1);
    const original = await unpackTrace(first.state.traces[0].trace);
    assert.equal(original.run.includes_text, false);
    await openReport(index);
    assert.doesNotMatch(await popup.textContent(), /Rhodes|honey|By sea|Swallow/);
    const recorded = popup.locator('.mors-recorded-groups');
    const scope = (root, id) => root.locator('[data-scope="' + id + '"]');
    const toggleScope = (root, id) => scope(root, id).locator(':scope > summary').click();
    const expanded = (root, id) => scope(root, id).evaluate(el => el.open);
    const search = popup.locator('.mors-trace-search');
    for (const [id, count] of [['chat', 3], ['global', 1], ['turn', 1], ['picks', 1]]) {
        assert.equal(await scope(recorded, id).locator('.mors-scope-count').textContent(), String(count));
    }
    assert.equal(await expanded(recorded, 'turn'), false);
    assert.equal(await expanded(recorded, 'chat'), true);
    await page.evaluate(() => window.toastr?.clear());
    await page.mouse.move(0, 0);
    if (process.env.MORS_SCREENSHOT) await popup.screenshot({path: process.env.MORS_SCREENSHOT + '.groups.png'});
    await toggleScope(recorded, 'chat');
    await search.fill('turn.route');
    assert.equal(await recorded.locator('.mors-state-scope:visible').count(), 1);
    assert.equal(await expanded(recorded, 'turn'), true);
    assert.match(await recorded.innerText(), /turn.route/);
    await search.fill('');
    assert.equal(await expanded(recorded, 'turn'), false);
    assert.equal(await expanded(recorded, 'chat'), false);
    await section('blocks');
    await section('state');
    assert.equal(await expanded(recorded, 'chat'), false);
    await edit();
    await check('chat.port', 'Rhodes');
    await check('chat.visits', '1');
    assert.equal(await expanded(editor, 'turn'), false);
    await toggleScope(editor, 'turn');
    assert.match(await field('turn.route').innerText(), /By sea/);
    assert.equal(await field('turn.route').locator('textarea, select, input, button').count(), 0);
    assert.equal(await expanded(recorded, 'turn'), false);
    await toggleScope(editor, 'turn');
    await toggleScope(editor, 'global');
    await field('chat.port').locator('summary').click();
    await field('chat.port').locator('textarea').fill('Uncommitted draft');
    await toggleScope(editor, 'chat');
    await search.fill('global.ship');
    assert.equal(await expanded(editor, 'global'), true);
    assert.equal(await editor.locator('.mors-state-scope:visible').count(), 1);
    await search.fill('');
    assert.equal(await expanded(editor, 'global'), false);
    await toggleScope(editor, 'chat');
    await check('chat.port', 'Uncommitted draft');
    await field('chat.port').locator('summary').click();
    console.log('Independent scope groups, counts, redaction, temporary search expansion and drafts passed');
    assert.doesNotMatch(await popup.innerText(), /[а-яА-ЯёЁ]/);
    await field('chat.cargo').locator('summary').click();
    await field('chat.cargo').locator('textarea').fill('{}');
    await field('chat.cargo').getByRole('button', { name: 'Save value' }).click();
    await status.filter({hasText:'Expected variable type · list'}).waitFor();
    await save('chat.cargo', JSON.stringify(['tea', 'honey'], null, 2));
    assert.equal(await expanded(editor, 'global'), false);
    await toggleScope(editor, 'global');
    await save('chat.visits', '8');
    await save('global.ship', 'Aurora');
    await save('chat.port', 'Malta');
    await showPort();
    if (process.env.MORS_SCREENSHOT) await popup.screenshot({path: process.env.MORS_SCREENSHOT});
    await popup.locator('.mors-edit-variables').click();
    assert.doesNotMatch(await popup.textContent(), /Aurora|Malta|Rhodes/);
    assert.deepEqual(await json(), original);
    await section('events');
    assert.match(await popup.innerText(), /State edited/);
    await close();
    const mirrored = await page.evaluate(() => {
        const m = SillyTavern.getContext().chat.at(-1);
        return JSON.stringify(m.extra.mors_st) === JSON.stringify(m.swipe_info[m.swipe_id].extra.mors_st);
    });
    assert(mirrored);
    assert.equal(requests.length, 1);
    console.log('English UI, redaction, type validation, manual events, exports and swipe metadata passed');
    answer = 'The ship is ready.';
    await send('Where next?', true);
    assert.match(JSON.stringify(requests.at(-1).messages), /Aurora.*#9.*Malta.*tea.*honey/);
    await page.setViewportSize({ width: 390, height: 844 });
    await openReport(index);
    await toggleScope(recorded, 'turn');
    assert.equal(await expanded(recorded, 'chat'), false);
    assert(await popup.evaluate(el => el.scrollWidth <= el.clientWidth + 2));
    await page.mouse.move(0, 0);
    if (process.env.MORS_SCREENSHOT) await popup.screenshot({path: process.env.MORS_SCREENSHOT + '.groups-mobile.png'});
    await edit();
    await check('chat.visits', '9');
    assert((await status.textContent()).includes('Message #' + (index + 2)));
    await save('chat.port', 'Harbor', true);
    await save('chat.port', 'Corfu');
    await showPort();
    assert(await popup.evaluate(el => el.scrollWidth <= el.clientWidth + 2));
    if (process.env.MORS_SCREENSHOT) await popup.screenshot({path: process.env.MORS_SCREENSHOT + '.mobile.png'});
    await close();
    await page.setViewportSize({ width: 1280, height: 720 });
    await ready();
    await waitSelected(name);
    await openReport(index + 2);
    await edit();
    await check('chat.port', 'Corfu');
    await check('global.ship', 'Aurora');
    await close();
    await openReport(index);
    assert.deepEqual(await json(), original);
    await close();
    await selectName('MORS · Night Harbor');
    await page.waitForFunction(() => document.querySelector('#mors_preset').selectedOptions[0].textContent.includes('Night Harbor'));
    await openReport(index);
    await edit();
    await status.filter({hasText:'Select the preset used for this trace'}).waitFor();
    assert.equal(await editor.locator('[data-variable]').count(), 0);
    await close();
    console.log('Live values in the next prompt, mobile, reset, older trace, reload and wrong-preset guard passed');
}

async function checkDisplay() {
    await open();
    const card = JSON.parse(await readFile('examples/display.preset.mors.json', 'utf8'));
    // Keep the published sample free of URLs. Only this test attempts an external reference.
    card.transforms[0].replace = card.transforms[0].replace.replace('color: #c9a;', 'color: #c9a; background-image: url(https://media.invalid/example.png);');
    await page.setInputFiles('#mors_file', { name: 'display.preset.mors.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(card)) });
    await page.waitForFunction(() => document.querySelector('#mors_preset').value);
    await page.check('#mors_enabled');
    await waitSelected('MORS · Ember Card');
    await page.click('#extensions-settings-button .drawer-toggle');
    await page.evaluate(() => {
        const ctx = SillyTavern.getContext();
        ctx.powerUserSettings.forbid_external_media = true;
        Object.assign(ctx.chatCompletionSettings, { show_thoughts: true, chat_completion_source: 'deepseek' });
    });
    answer = 'The lighthouse glows.';
    reasoning = 'Check the beacon.';
    const result = await send('What do you see?');
    assert.equal(result.text, answer);
    assert(result.state.display.includes('https://media.invalid'));
    assert(result.state.reasoningDisplay?.includes(reasoning), JSON.stringify(result.state).slice(0, 900));
    const message = page.locator('#chat .last_mes');
    const cardBody = message.locator('.mes_text .custom-ember');
    await cardBody.waitFor();
    await message.locator('.mes_reasoning_header').click();
    await message.locator('.mes_reasoning .custom-ember').waitFor();
    if (process.env.MORS_SCREENSHOT) {
        await message.scrollIntoViewIfNeeded();
        await message.screenshot({ path: process.env.MORS_SCREENSHOT + '.png' });
    }
    for (const [part, text] of [['.mes_text', answer], ['.mes_reasoning', reasoning]]) {
        const section = message.locator(part);
        assert.equal(await section.locator('.custom-ember > p').textContent(), text);
        assert.equal(await section.locator('.custom-ember').evaluate(el => getComputedStyle(el).borderTopWidth), '1px');
        assert.equal(await section.locator('svg linearGradient stop').count(), 2);
        assert.match(await section.locator('svg path').evaluate(el => getComputedStyle(el).fill), /#ember-flame/);
        const css = await section.locator('style').textContent();
        assert.match(css, /\.mes_text \.custom-ember > \.custom-title/);
        assert.match(css, /@keyframes glow/);
        assert.doesNotMatch(css, /media\.invalid/);
    }
    const color = await cardBody.locator('.custom-title').evaluate(el => getComputedStyle(el).color);
    assert.equal(color, 'rgb(204, 153, 170)');
    const outside = await cardBody.evaluate(el => {
        const copy = el.cloneNode(true);
        document.body.append(copy);
        const color = getComputedStyle(copy.querySelector('.custom-title')).color;
        copy.remove();
        return color;
    });
    assert.notEqual(outside, color);
    const notes = cardBody.locator('details');
    assert(await notes.evaluate(el => el.open));
    await notes.locator('summary').click();
    assert(!(await notes.evaluate(el => el.open)));
    await notes.locator('summary').click();
    assert(await notes.evaluate(el => el.open));
    console.log('Styled reply, reasoning, details, SVG gradient, scoped selectors and media policy passed');

    await page.evaluate(async () => {
        const ctx = SillyTavern.getContext();
        const index = ctx.chat.length - 1;
        ctx.chat[index].extra.reasoning = 'Edited note.';
        await ctx.eventSource.emit(ctx.eventTypes.MESSAGE_REASONING_EDITED, index);
    });
    assert.equal(await message.locator('.mes_reasoning .custom-ember > p').textContent(), 'Edited note.');
    assert.equal(await message.locator('.mes_text .custom-ember > p').textContent(), answer);

    // Observe the existing preset-script pipeline, without changing how it runs.
    const rewrapped = await page.evaluate(async () => {
        const ctx = SillyTavern.getContext();
        const regex = await import('/scripts/extensions/regex/engine.js');
        const scripts = [{ id: 'ember-wrapper', scriptName: 'Ember duplicate', findRegex: '/^([\\s\\S]+)$/',
            replaceString: '<section class="duplicate">$1</section>', placement: [regex.regex_placement.AI_OUTPUT],
            disabled: false, markdownOnly: true, promptOnly: false, trimStrings: [], substituteRegex: 0 }];
        await ctx.getPresetManager().writePresetExtensionField({ path: 'regex_scripts', value: scripts });
        regex.allowPresetScripts(regex.getCurrentPresetAPI(), regex.getCurrentPresetName());
        const m = ctx.chat.at(-1);
        ctx.updateMessageBlock(ctx.chat.length - 1, m);
        return Boolean(document.querySelector('#chat .last_mes .mes_text .custom-duplicate .custom-ember'));
    });
    assert(rewrapped);
    console.log('Native preset regex processed the MORS display again');
}
