import { diag, own, map, } from './common.js';
import { apply, same, conform, group, target, variable } from './operations.js';
export function current(m) {
    return m.swipes ? m.swipes[m.active ?? 0] : m;
}
// State §10.2: a message's manual commits replay after its commit, those of scope
// `message` first, then the active swipe's, each in the order made. `manualPaths`
// keeps a pointer to each one in the host's record.
function ordered(m, path, swipePath) {
    const rows = m.swipes
        ? [
            ...(m.manual ?? []).map((b, i) => [b, path + '/manual/' + i]),
            ...(current(m).manual ?? []).map((b, i) => [
                b,
                swipePath + '/manual/' + i,
            ]),
        ]
        : (m.manual ?? []).map((b, i) => [b, path + '/manual/' + i]);
    rows.sort(([a], [b]) => +(b.scope === 'message') - +(a.scope === 'message'));
    return { manual: rows.map(([b]) => b), manualPaths: rows.map(([, p]) => p) };
}
export function active(history) {
    return history.map((m, i) => {
        const path = '/history/' + i, swipe = current(m);
        if (!swipe)
            throw Error('Missing active swipe at ' + path);
        const swipePath = m.swipes ? path + '/swipes/' + (m.active ?? 0) : path;
        return !m.swipes
            ? { ...m, path, ...ordered(m, path, path) }
            : {
                ...m,
                commit: undefined,
                raw: undefined,
                activated: undefined,
                ...swipe,
                ...ordered(m, path, swipePath),
                path: swipePath,
            };
    });
}
function migrate(r, op, ds, snapshot) {
    let { ns, name, suffix, path } = target(op.var);
    const owner = r.owners.get(ns);
    for (const m of owner?.migrations ?? []) {
        if (m.var !== name)
            continue;
        const data = { namespace: ns, kind: m.op, var: path };
        if (m.op === 'rename') {
            if (snapshot && Object.hasOwn(snapshot, m.to))
                continue;
            name = m.to;
            data.to = path = variable(ns, name);
            op = { ...op, var: path + suffix };
        }
        else if (m.op === 'map') {
            if (!['set', 'push', 'remove', 'replace'].includes(op.op))
                continue;
            const change = (x) => (typeof x === 'string' && Object.hasOwn(m.values, x) ? m.values[x] : x);
            const value = Array.isArray(op.value) ? op.value.map(change) : change(op.value), withValue = change(op.with);
            if (same(op.value, value) && same(op.with, withValue))
                continue;
            op = { ...op, value, ...('with' in op && { with: withValue }) };
        }
        ds.push(diag('state.migrate', ns, undefined, data));
        if (m.op === 'drop')
            return;
    }
    return op;
}
export function initial(r, snapshot, normalise = false, ds = []) {
    const src = r.level === 'S0' ? undefined : snapshot;
    const state = { chat: map(), picks: structuredClone(src?.picks ?? {}) };
    const locks = new Set(src?.locked);
    for (const [ns, d] of r.owners) {
        const values = structuredClone(group(src, ns));
        if (normalise)
            for (const name of Object.keys(values)) {
                const path = variable(ns, name);
                const op = migrate(r, { op: 'set', var: path, value: values[name] }, ds, values);
                delete values[name];
                if (op)
                    Object.defineProperty(values, target(op.var).name, {
                        value: op.value,
                        enumerable: true,
                        writable: true,
                        configurable: true,
                    });
                // A rename moves the locks on key paths under the variable too; a drop removes them.
                for (const lock of [...locks]) {
                    const a = target(lock);
                    if (a.path !== path)
                        continue;
                    locks.delete(lock);
                    if (op)
                        locks.add(target(op.var).path + a.suffix);
                }
            }
        const out = map();
        for (const [name, v] of d.vars) {
            const x = own(values, name);
            out[name] = structuredClone(x === undefined ? v.initial : x);
            if (normalise && x !== undefined) {
                let kind = 'normalise';
                try {
                    out[name] = conform(v, x);
                }
                catch {
                    out[name] = structuredClone(v.initial);
                    kind = 'default';
                }
                if (kind === 'default' || !same(x, out[name]))
                    ds.push(diag('state.migrate', ns, undefined, { namespace: ns, kind, var: variable(ns, name) }));
            }
        }
        if (ns === 'chat')
            state.chat = out;
        else
            (state.namespaces ??= map())[ns] = out;
    }
    const kept = [...locks].filter((p) => {
        const { ns, name } = target(p);
        return r.owners.get(ns)?.vars.has(name);
    });
    if (kept.length)
        state.locked = kept.sort();
    return state;
}
export function writer(r, binding) {
    return binding == null
        ? 'preset'
        : (r.documents.find((d) => d.binding === binding && !d.refused)?.writer ?? 'lore');
}
export function replay(r, initial, m, ds, mode = 'full', base = initial) {
    if (r.level === 'S0')
        return initial;
    let s = initial;
    const autoBase = m.kind === 'greeting' ? undefined : base;
    function batch(ops, path, who, offset = 0, picks, noBase = false, absolute = false) {
        const next = structuredClone(s);
        for (const [i, raw] of ops.entries()) {
            try {
                const op = migrate(r, raw, ds);
                if (op)
                    apply(r, next, op, who, noBase || ['user', 'card'].includes(who) ? undefined : autoBase);
            }
            catch {
                ds.push(diag('state.replay', m.id, (absolute ? '' : m.path) + path + '/' + (i + offset)));
                return;
            }
        }
        if (picks)
            next.picks = { ...next.picks, ...picks };
        s = next;
    }
    const c = m.commit;
    if (mode !== 'manual' && c) {
        if (mode !== 'snapshot') {
            c.seeds?.forEach((o, i) => batch([o], m.path === '/start' ? '/seeds' : '/commit/seeds', 'card', i));
            c.lore?.forEach((part, i) => batch(part.ops, '/commit/lore/' + i + '/ops', writer(r, part.ref.binding)));
        }
        c.template?.forEach((o, i) => batch([o], '/commit/template', 'preset', i));
        if (c.picks)
            s = { ...s, picks: { ...s.picks, ...c.picks } };
        if (mode === 'full' || mode === 'automatic') {
            c.captures?.forEach((part, i) => batch(part.ops, '/commit/captures/' + i + '/ops', writer(r, part.binding)));
            c.fallbacks?.forEach((o, i) => batch([o], '/commit/fallbacks', 'fallback', i));
            // State §5.3, §8.1: an agent part applies operation by operation; a `seed` part
            // conforms with no base (§5.4).
            c.agents?.forEach((part, i) => part.ops.forEach((o, j) => batch([o], '/commit/agents/' + i + '/ops', 'agent:' + part.agent, j, undefined, !!part.seed)));
        }
    }
    if (mode !== 'template' && mode !== 'automatic')
        m.manual?.forEach((b, i) => m.manualPaths
            ? batch(b.ops, m.manualPaths[i] + '/ops', 'user', 0, b.picks, false, true)
            : batch(b.ops, '/manual/' + i + '/ops', 'user', 0, b.picks));
    return s;
}
export function derive(r, start = {}, path = [], ds = [], snapshot, openingOnly = false) {
    let state = initial(r, start.base ?? snapshot, !!start.base, ds);
    const first = { path: '/start', commit: { seeds: start.seeds }, manual: start.manual };
    state = replay(r, state, first, ds, 'automatic');
    const before = state, after = new Map();
    let i = 0;
    while (path[i]?.kind === 'greeting') {
        const m = path[i++];
        state = replay(r, state, m, ds, 'automatic');
        after.set(m, state);
    }
    if (!openingOnly) {
        state = replay(r, state, first, ds, 'manual');
        for (const [j, m] of path.entries()) {
            state = replay(r, state, m, ds, j < i ? 'manual' : 'full');
            after.set(m, state);
        }
    }
    return { state, after, before };
}
