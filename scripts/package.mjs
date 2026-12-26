import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';

const { version } = JSON.parse(readFileSync('manifest.json', 'utf8'));
const name = 'SillyTavern-MORS';
const temp = mkdtempSync(join(tmpdir(), 'pack-mors-st-'));
try {
    const target = join(temp, name);
    mkdirSync(target);
    for (const file of ['manifest.json', 'index.js', 'panel.js', 'library.js', 'presets.js', 'prompts.js', 'worlds.js', 'manual.js', 'redbird.js', 'exports.js', 'state.js', 'state-editor.js', 'trace.js', 'trace-viewer.js', 'bridge.js',
        'style.css', 'settings.html', 'vendor', 'examples', 'LICENSE', 'README.md']) {
        cpSync(file, join(target, file), { recursive: true });
    }
    const archive = name + '-' + version + '.zip';
    execFileSync('zip', ['-q', '-X', '-r', archive, name], { cwd: temp });
    mkdirSync('release', { recursive: true });
    cpSync(join(temp, archive), join('release', archive));
    console.log(join('release', archive));
} finally {
    rmSync(temp, { recursive: true, force: true });
}
