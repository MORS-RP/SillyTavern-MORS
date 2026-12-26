import { KEY, context } from './library.js';

// Keep raw send events in memory only. The engine projects them into the
// redacted trace of the next generation. They never enter historyOf().
const sends = new WeakMap();
const maxBytes = 32 * 1024 * 1024;

export function traceSettings(ctx = context()) {
    const saved = ctx.extensionSettings[KEY]?.trace;
    return { enabled: saved?.enabled !== false, text: saved?.text === true, keys: saved?.keys === true };
}

export function traceOptions(ctx, settings) {
    const options = traceSettings(ctx);
    if (!options.enabled) return;
    const tail = ctx.chat.at(-1);
    const send = sends.get(tail);
    if (send) sends.delete(tail);
    const events = send && send.preset === settings.preset && send.event.stored === tail.mes
        && send.event.message_id === 'm' + (ctx.chat.length - 1) && (!options.text || send.text)
        ? [send.event] : undefined;
    return { mode: 'recorded', includeText: options.text, includeKeys: options.keys, events };
}

function hidden(text) {
    return { $redacted: { length: text.length } };
}

// These are local annotations, separate from the immutable engine document.
// Store only selected fields. In particular never serialize a raw host event.
export function recordAction(message, data, event, preset) {
    const options = traceSettings();
    if (event.kind === 'edit') sends.delete(message);
    if (!options.enabled) return;
    if (event.kind === 'send') sends.set(message, { preset, event, text: options.text });
    const action = { kind: event.kind, preset, diagnostics: event.diagnostics.map(d => d.code) };
    for (const key of ['sent', 'edited', 'stored', 'text']) {
        if (typeof event[key] === 'string') action[key] = options.text ? event[key] : hidden(event[key]);
    }
    if (event.transforms?.length) action.transforms = event.transforms;
    if (event.captures?.length) action.captures = event.captures.map(c => ({ id: c.id, matches: c.matches?.length ?? 0 }));
    if (event.ops) action.variables = event.ops.map(op => op.var);
    data.traceActions = [...(Array.isArray(data.traceActions) ? data.traceActions : []), action];
}

// Standalone Lore activation does not produce a Preset Trace. Retain the
// engine's actual decisions without copying the native ST prompt or book text.
export function loreReport(lore, options) {
    if (!options) return;
    const entries = lore.decisions.map(d => {
        const { entry, stage, result, reason, via, pass, cost, placement, woken_by } = d;
        const matched_keys = d.matched_keys?.map(k => options.includeKeys ? k : hidden(k));
        return { entry, stage, result, reason, via, pass, cost, placement, woken_by, matched_keys };
    });
    const ids = [...new Set(entries.map(e => e.entry.split('/')[0]))];
    const files = context().extensionSettings[KEY]?.files ?? [];
    const books = ids.map(binding => ({ binding, name: options.includeKeys ? files.find(f => f.id === binding)?.name : undefined }));
    return { entries, books, budget: lore.budget, diagnostics: lore.diagnostics.map(d => ({ code: d.code, path: d.path })) };
}

// A SOLA trace contains hundreds of repeated field names. Keep the serialized
// chat small, and only inflate one selected trace when its button is pressed.
export async function packTrace(doc) {
    const bytes = new TextEncoder().encode(JSON.stringify(doc));
    if (bytes.length > maxBytes) return { error: 'size' };
    if (bytes.length < 4096 || typeof CompressionStream === 'undefined' || typeof DecompressionStream === 'undefined') return doc;
    try {
        const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
        const compressed = new Uint8Array(await new Response(stream).arrayBuffer());
        let binary = '';
        for (let i = 0; i < compressed.length; i += 32768) {
            binary += String.fromCharCode(...compressed.subarray(i, i + 32768));
        }
        return { gzip: btoa(binary) };
    } catch { return doc; }
}

export async function unpackTrace(saved) {
    if (saved?.error === 'size') throw Error('This trace exceeded the 32 MiB recording limit.');
    if (saved?.error === 'crypto') throw Error('Recording needs Web Crypto. Open SillyTavern on localhost or HTTPS.');
    if (saved?.error) throw Error('Trace recording failed. The reply was saved.');
    try {
        let doc = saved;
        if (typeof saved?.gzip === 'string') {
            if (saved.gzip.length > maxBytes * 1.4) throw Error();
            const bytes = Uint8Array.from(atob(saved.gzip), c => c.charCodeAt(0));
            const chunks = [];
            let size = 0;
            const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
            try {
                for (;;) {
                    const { value, done } = await reader.read();
                    if (done) break;
                    size += value.byteLength;
                    if (size > maxBytes) throw Error();
                    chunks.push(value);
                }
            } finally { await reader.cancel(); }
            doc = JSON.parse(await new Blob(chunks).text());
        }
        if (doc?.format !== 'mors.trace' || doc.version !== '0.3' || !doc.run || !doc.turns?.[0]?.assembly) throw Error();
        return doc;
    } catch { throw Error('Could not read the recorded MORS trace.'); }
}

export async function recordReply(data, plan, done) {
    if (!plan.recording) {
        if (!traceSettings().enabled) data.traceDisabled = true;
        return;
    }
    // A continuation can use a different local preset from the original reply.
    // Keep this binding outside the downloadable engine document.
    const item = { preset: data.preset, budget: plan.budget };
    if (done?.trace) item.trace = await packTrace(done.trace);
    else if (plan.lore) item.lore = loreReport(plan.lore, plan.recording);
    else item.trace = { error: plan.traceError ?? 'failed' };
    data.traces = [item];
}

export function keepTraces(data, previous) {
    if (Array.isArray(previous.traces)) data.traces = [...previous.traces, ...(data.traces ?? [])];
    if (Array.isArray(previous.traceActions)) data.traceActions = previous.traceActions;
    if (previous.traceDisabled && !data.traces) data.traceDisabled = true;
}
