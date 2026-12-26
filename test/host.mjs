import { cpSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { execFileSync, spawn } from 'node:child_process';
import { createInterface } from 'node:readline';

if (!process.argv[2]) throw Error('Pass the path to a SillyTavern checkout with dependencies installed.');
const source = resolve(process.argv[2]);
const root = mkdtempSync(join(tmpdir(), 'mors-st-test-'));
let server;
try {
    // Take tracked application files only. Do not copy a live profile, plugins or config.
    execFileSync('git', ['-C', source, 'archive', '-o', join(root, 'host.tar'), 'HEAD',
        'public', 'default', 'src', 'server.js', 'package.json', 'plugins.js', 'webpack.config.js']);
    execFileSync('tar', ['-xf', 'host.tar'], { cwd: root });
    cpSync(join(source, 'node_modules'), join(root, 'node_modules'), { recursive: true, verbatimSymlinks: true });
    const settingsPath = join(root, 'default/content/settings.json');
    const settings = JSON.parse(readFileSync(settingsPath, 'utf8'));
    if (process.env.MORS_TEST_REDBIRD) {
        const name = 'SillyTavern-RedBird-Tools';
        const folder = join('public/scripts/extensions/third-party', name);
        for (const file of ['manifest.json', 'dist/index.js', 'dist/style.css']) {
            cpSync(join(process.env.MORS_REDBIRD_DIR || join(source, folder), file), join(root, folder, file));
        }
        const manifest = join(root, folder, 'manifest.json');
        writeFileSync(manifest, JSON.stringify({ ...JSON.parse(readFileSync(manifest)), auto_update: false }));
        settings.extension_settings ??= {};
        settings.extension_settings.redbird_tools = { shellEnabled: true, firstRun: false };
    }
    writeFileSync(settingsPath, JSON.stringify({ ...settings, firstRun: false, main_api: 'openai' }));
    const extension = join(root, 'data/default-user/extensions/SillyTavern-MORS');
    mkdirSync(extension, { recursive: true });
    for (const file of ['manifest.json', 'index.js', 'bridge.js', 'library.js', 'presets.js', 'prompts.js', 'worlds.js', 'manual.js', 'redbird.js', 'exports.js', 'state.js', 'state-editor.js', 'trace.js', 'trace-viewer.js', 'panel.js', 'style.css', 'settings.html', 'vendor']) {
        cpSync(file, join(extension, file), { recursive: true });
    }
    const socket = createServer().listen(0, '127.0.0.1');
    await once(socket, 'listening');
    process.env.MORS_TEST_PORT = String(socket.address().port);
    socket.close();
    await once(socket, 'close');
    server = spawn(process.execPath, ['server.js', '--port', process.env.MORS_TEST_PORT,
        '--listen', 'false', '--browserLaunchEnabled', 'false'], {
        cwd: root, stdio: ['ignore', 'pipe', 'inherit'],
    });
    const lines = createInterface({ input: server.stdout });
    await new Promise((ok, fail) => {
        const timer = setTimeout(() => fail(Error('SillyTavern startup timed out')), 90000);
        lines.on('line', line => {
            if (line.includes('is listening on IPv4')) {
                clearTimeout(timer);
                ok();
            }
        });
        server.once('exit', code => {
            clearTimeout(timer);
            fail(Error('Test server exited with code ' + code));
        });
    });
    await import('./browser.mjs');
} finally {
    if (server && server.exitCode === null && server.signalCode === null) {
        server.kill('SIGINT');
        await once(server, 'exit');
    }
    rmSync(root, { recursive: true, force: true });
}
