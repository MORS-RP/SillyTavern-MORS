import { compile, Scope } from '../logic/index.js';
import { diag, cmp, } from './common.js';
import { recordReads } from './preset.js';
import { bind, host, check, roots } from './binding.js';
import { allowed, apply, resolve, same, variable, target, group } from './operations.js';
import { regex } from './regex.js';
export function manualBatch(r, state, ops, ds) {
    if (r.level === 'S0') {
        ds.push(diag('state.unsupported'));
        return;
    }
    const after = structuredClone(state);
    for (const [op, o] of ops.entries())
        try {
            if (!r.owners.has(target(o.var).ns))
                throw Error('undeclared');
            apply(r, after, o, 'user');
        }
        catch (e) {
            ds.push(diag('state.manual_refused', undefined, undefined, { op, reason: e.message }));
            return;
        }
    return after;
}
export function manual(preset, state, ops, messageId = null, swipe, scope) {
    const ds = [], r = bind({ preset: preset.json }, ds, preset);
    const after = manualBatch(r, state, ops, ds);
    if (!after)
        throw Error(ds.at(-1)?.data?.reason ?? 'refused');
    const at = messageId == null ? undefined : scope;
    const event = manualEvent(state, after, ops, ds, messageId, swipe, at);
    return { manual: { ops: structuredClone(ops), ...(at && { scope: at }) }, state: after, event };
}
export function manualEvent(state, after, ops, ds, messageId, swipe, scope) {
    const keys = ops.filter((o) => !['lock', 'unlock'].includes(o.op)).map((o) => target(o.var));
    const values = (s) => Object.fromEntries(keys.map(({ ns, name, path }) => [path, group(s, ns)[name] ?? null]));
    return {
        kind: 'manual',
        message_id: messageId,
        swipe: scope === 'message' ? undefined : swipe,
        ops: structuredClone(ops),
        ...(messageId != null && scope && { scope }),
        before: values(state),
        after: values(after),
        diagnostics: ds,
    };
}
export function stageLore(r, base, admitted, ds) {
    const refs = new Set(admitted), lore = [];
    let state = base;
    for (const d of r.documents) {
        if (d.refused)
            continue;
        for (const e of r.effects
            .filter((e) => e.doc === d && refs.has(e.ref) && !e.invalid)
            .sort((a, b) => cmp(a.entry, b.entry))) {
            if (r.level === 'S0') {
                ds.push(diag('state.unsupported', e.ref));
                continue;
            }
            const s = structuredClone(state);
            let op = 0;
            try {
                for (const o of e.effects) {
                    apply(r, s, o, d.writer, base, ds, e.ref);
                    op++;
                }
                state = s;
                lore.push({ ref: { binding: d.binding, entry: e.entry }, ops: structuredClone(e.effects) });
            }
            catch (err) {
                ds.push(diag('state.effect_error', e.ref, e.path + '/effects/' + op, {
                    op,
                    reason: err.message,
                }));
            }
        }
    }
    return { state, lore };
}
export function finishParts(r, state, base, c, ds, prior, agents = []) {
    const fallbacks = prior?.fallbacks ?? [];
    if (!prior)
        for (const [ns, d] of r.owners)
            for (const [name, v] of d.vars) {
                if ('fallback' in v &&
                    !r.documents.some((a) => a.kind === 'agent' && !a.refused && allowed(r, a.writer, ns, name)))
                    fallbacks.push({ op: 'set', var: variable(ns, name), value: v.fallback });
            }
    if (r.level === 'S0') {
        if (fallbacks.length)
            ds.push(diag('state.unsupported'));
        return state;
    }
    if (fallbacks.length)
        c.fallbacks = fallbacks;
    for (const o of fallbacks)
        try {
            apply(r, state, o, 'fallback', base, prior ? undefined : ds);
        }
        catch {
            ds.push(diag('state.replay'));
        }
    const parts = [...(prior?.agents ?? [])];
    for (const part of agents) {
        if (prior && r.writers.get('agent:' + part.agent)?.enabled === false)
            continue;
        const i = parts.findIndex((p) => p.agent === part.agent && p.phase === part.phase);
        parts[i < 0 ? parts.length : i] = part;
    }
    // State §5.3: a refused operation of an agent part is skipped alone and, when the part
    // is being made, is not recorded. A part kept from before replays the same way (§8.1).
    const kept = [];
    for (const part of parts) {
        const fresh = agents.includes(part), ops = [];
        for (const o of part.ops)
            try {
                apply(r, state, o, 'agent:' + part.agent, part.seed ? undefined : base, fresh ? ds : undefined, part.agent);
                ops.push(o);
            }
            catch { }
        kept.push(fresh ? { ...part, ops } : part);
    }
    if (kept.length)
        c.agents = kept;
    return state;
}
export function union(ranges) {
    const out = [];
    for (const [from, to] of ranges.sort((x, y) => x[0] - y[0])) {
        if (to === from)
            continue;
        const prev = out.at(-1);
        if (prev && from <= prev[1])
            prev[1] = Math.max(to, prev[1]);
        else
            out.push([from, to]);
    }
    return out;
}
function strip(text, ranges) {
    if (!ranges.length)
        return text;
    let s = '', cursor = 0;
    const touched = new Set();
    let line = 0;
    for (const [start, end] of ranges) {
        const part = text.slice(cursor, start);
        s += part;
        cursor = end;
        line += (part.match(/\r\n?|\n/g) ?? []).length;
        touched.add(line);
    }
    s += text.slice(cursor);
    return s
        .split(/(\r\n?|\n)/)
        .map((v, i) => (touched.has(i / 2) ? v.replace(/[ \t]+$/, '') : v))
        .join('')
        .replace(/(?:\r\n?|\n){3,}/g, (m) => m
        .match(/\r\n?|\n/g)
        .slice(0, 2)
        .join(''))
        .trim();
}
export async function capture(r, input, text, source, base, ms, ds, context = {}, only) {
    let state = structuredClone(input);
    const reads = [], records = [], ranges = [], protectedRanges = [];
    const captures = [], errors = [];
    for (const c of only ? r.captures.filter(only) : r.captures) {
        const { doc } = c, id = doc.binding ?? c.id, meta = { capture: c.id, ...(doc.binding && { binding: doc.binding }) };
        let ran = !c.invalid && (c.source ?? 'reply') === source;
        if (ran && c.when != null) {
            const history = context.history ?? {};
            const role = source === 'user' ? 'user_count' : 'assistant_count';
            const scope = new Scope({
                roots: {
                    ...context,
                    history: { ...history, count: (history.count ?? 0) + 1, [role]: (history[role] ?? 0) + 1 },
                    ...roots(doc, input),
                },
                ...host(r, doc, input, ds),
            });
            const p = c.condition ??
                compile(c.when, { ...check('capture_when', {}, false, !!doc.binding), item: c.id });
            try {
                const result = scope.run(p, false);
                recordReads(result, { ...meta, unit: 'when' }, reads);
                for (const f of result.diagnostics)
                    ds.push(diag(f.code, id, c.path + '/when', f.data, f.pos));
                ran = !!result.truthy;
            }
            finally {
                if (!c.condition)
                    p.free();
                scope.free();
            }
        }
        const { hits, error } = ran
            ? await regex({ text, pattern: c.pattern, flags: 'g' + (c.flags ?? '') }, ms)
            : { hits: [], error: undefined };
        const spans = hits.map((h) => [h.index, h.index + h.groups[0].length]);
        const ops = [], s = structuredClone(state);
        let failure = error ? { reason: error } : undefined;
        if (r.level === 'S0') {
            if (hits.length)
                ds.push(diag('state.unsupported', id));
        }
        else if (!failure) {
            outer: for (const [match, hit] of hits.entries()) {
                if ((c.matches === 'first' && match > 0) || (c.matches === 'last' && match !== hits.length - 1))
                    continue;
                for (const [op, src] of c.ops.entries())
                    try {
                        const o = resolve(r, src, hit);
                        apply(r, s, o, doc.writer, base, ds, id);
                        ops.push(o);
                    }
                    catch (e) {
                        failure = { match, op, reason: e.message };
                        break outer;
                    }
            }
        }
        if (failure) {
            const data = { ...meta, reason: failure.reason, ...failure };
            errors.push(data);
            ds.push(diag('capture.error', id, c.path + (error ? '/pattern' : '/ops/' + failure.op), data));
            ops.length = 0;
            protectedRanges.push(...spans);
        }
        else {
            if (ops.length) {
                state = s;
                captures.push({ ...meta, ops });
            }
            if (c.strip !== false)
                ranges.push(...spans);
        }
        records.push({
            id: c.id,
            ...(doc.binding && { binding: doc.binding }),
            ran,
            no_match: !hits.length,
            matches: hits.map((h) => h.groups[0]),
            ranges: spans,
            ops,
        });
    }
    const stripped = union(ranges.filter(([a, b]) => !protectedRanges.some(([x, y]) => Math.max(a, x) < Math.min(b, y))));
    const parts = {};
    if (captures.length || source === 'reply')
        parts.captures = captures;
    if (errors.length)
        parts.capture_errors = errors;
    return { records, reads, stripped, text: strip(text, stripped), state, parts };
}
export function messageSource(m) {
    return m.kind === 'greeting'
        ? 'greeting'
        : m.role === 'user'
            ? 'user'
            : m.role === 'assistant'
                ? 'reply'
                : undefined;
}
// State §10.1: a capture whose tags stay in the text (`strip: false`) runs again on an
// edit unless its `on_edit` is false.
export const rereads = (c, source) => !c.invalid && (c.source ?? 'reply') === source && c.strip === false && c.on_edit !== false;
const captureKey = (x) => JSON.stringify([x.binding ?? null, x.capture]);
// Re-reading replaces only the re-read captures' records and errors, in capture order, and
// keeps every other part. `pre` is the baseline with the parts before the capture part.
export async function reread(r, pre, base, source, text, prior, ms, ds, context = {}) {
    if (r.level === 'S0' || !r.captures.some((c) => rereads(c, source)))
        return;
    const result = await capture(r, pre, text, source, base, ms, ds, context, (c) => rereads(c, source));
    const order = new Map(r.captures.map((c, i) => [captureKey({ capture: c.id, binding: c.doc.binding }), i]));
    const mine = new Set(r.captures
        .filter((c) => rereads(c, source))
        .map((c) => captureKey({ capture: c.id, binding: c.doc.binding })));
    const merge = (old = [], next = []) => [...old.filter((x) => !mine.has(captureKey(x))), ...next]
        .map((x, i) => ({ x, i, at: order.get(captureKey(x)) ?? Infinity }))
        .sort((a, b) => a.at - b.at || a.i - b.i)
        .map(({ x }) => x);
    const before = prior ?? {};
    const commit = { ...(source === 'reply' && { template: [], picks: {} }), ...before };
    const captures = merge(before.captures, result.parts.captures), errors = merge(before.capture_errors, result.parts.capture_errors);
    if (captures.length || source === 'reply' || before.captures)
        commit.captures = captures;
    else
        delete commit.captures;
    if (errors.length)
        commit.capture_errors = errors;
    else
        delete commit.capture_errors;
    const unchanged = same(captures, before.captures ?? []) && same(errors, before.capture_errors ?? []);
    return {
        records: result.records,
        reads: result.reads,
        commit: unchanged && prior ? structuredClone(prior) : commit,
        changed: !unchanged,
    };
}
