// Run from the extension root against a built checkout of mors-js.
import { readFile, readdir, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const engine = resolve(process.argv[2] || '../mors-js');
const logic = join(engine, 'node_modules/@mors-rp/logic');
for (const [dir, name, version] of [[engine, '@mors-rp/engine', '0.3.0'], [logic, '@mors-rp/logic', '0.3.0']]) {
    const pkg = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8'));
    if (pkg.name !== name || pkg.version !== version) throw Error('Expected ' + name + '@' + version);
}
await mkdir('vendor/engine', { recursive: true });
await mkdir('vendor/logic/pkg', { recursive: true });
for (const file of await readdir(join(engine, 'dist'))) {
    if (!file.endsWith('.js')) continue;
    const source = await readFile(join(engine, 'dist', file), 'utf8');
    // Keep import.meta.url relative to each module for WASM and worker URLs.
    await writeFile('vendor/engine/' + file, source.replaceAll("from '@mors-rp/logic'", "from '../logic/index.js'"));
}
for (const file of ['index.js', 'pkg/logic.js', 'pkg/logic_bg.wasm', 'LICENSE']) {
    await copyFile(join(logic, file), 'vendor/logic/' + file);
}
for (const file of ['LICENSE', 'THIRD_PARTY.txt']) {
    await copyFile(join(engine, file), 'vendor/engine/' + file);
}
