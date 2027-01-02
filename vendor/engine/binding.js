import { compile } from '../logic/index.js';
import { diag, cmp, defaultRanks, map, own, object, pointer, } from './common.js';
import { fits, allowed, apply, conform, lockQuery, permits, same, target, } from './operations.js';
import { portablePattern } from './patterns.js';
const constraints = {
    text: ['max_length', 'enum', 'ordered', 'ignore_case', 'aliases', 'labels'],
    number: ['min', 'max', 'integer', 'max_step', 'labels'],
    map: ['keys', 'aliases', 'names', 'fields', 'values'],
    list: ['items', 'max', 'when_full', 'unique', 'key'],
};
const all = new Set(Object.values(constraints).flat());
function checkType(t, path, bad, lint) {
    const range = (k) => bad('constraint_range', path + '/' + k);
    for (const k of Object.keys(t))
        if (all.has(k) && !own(constraints, t.type)?.includes(k))
            bad('constraint_type', path + '/' + k);
    const norm = (x) => (t.ignore_case || t.keys === 'lower' ? x.toLowerCase() : x);
    const values = t.enum?.map(norm) ?? [];
    if (t.enum && (!values.length || new Set(values).size !== values.length))
        range('enum');
    if (t.type === 'number') {
        if (t.min > t.max)
            range('max');
        if (t.max_step <= 0)
            range('max_step');
        if (t.integer)
            for (const k of ['min', 'max', 'max_step'])
                if (k in t && !Number.isInteger(t[k]))
                    range(k);
    }
    for (const k of ['ordered', 'ignore_case', 'aliases'])
        if (t.type === 'text' && k in t && !t.enum)
            range(k);
    if (t.max_length != null && (!Number.isInteger(t.max_length) || t.max_length < 0 || t.enum))
        range('max_length');
    if (t.type === 'list') {
        if (t.max != null && (!Number.isInteger(t.max) || t.max < 0))
            range('max');
        if (t.when_full && t.max == null)
            range('when_full');
        if (t.key &&
            ('unique' in t || !/^[_a-zA-Z0-9]{1,64}$/.test(t.key) || (t.items && t.items.type !== 'map')))
            range('key');
    }
    for (const [a, v] of Object.entries(t.aliases ?? {})) {
        const key = 'aliases/' + pointer(a);
        if (t.type === 'text') {
            if (!t.enum?.includes(v))
                range(key);
            if (values.includes(norm(a)))
                lint('enum_alias', path + '/' + key);
        }
        else if (norm(v) !== v || Object.keys(t.aliases).some((k) => norm(k) === v))
            range(key);
    }
    t.labels?.forEach((l, i) => {
        if (t.type === 'number' ? 'value' in l : !t.enum?.includes(l.value) || 'min' in l || 'max' in l)
            range('labels/' + i);
    });
    // State §3.2: `names.nicknames` is a member name (§5.5).
    if (t.type === 'map' && t.names?.nicknames != null && !/^[_a-zA-Z0-9]{1,64}$/.test(t.names.nicknames))
        range('names/nicknames');
    for (const [k, v] of Object.entries(t.fields ?? {})) {
        if (!/^[_a-zA-Z0-9]{1,64}$/.test(k))
            range('fields/' + pointer(k));
        checkType(v, path + '/fields/' + pointer(k), bad, lint);
    }
    for (const k of ['items', 'values'])
        if (t[k])
            checkType(t[k], path + '/' + k, bad, lint);
}
export function declarations(data, kind, id, ds, binding) {
    const prefix = kind === 'lore' ? '/book/state' : '', vars = new Map(), ns = kind === 'preset'
        ? 'chat'
        : data.variables?.length
            ? kind === 'agent'
                ? id
                : data.namespace
            : undefined;
    const writer = kind === 'preset' ? 'preset' : kind === 'agent' ? 'agent:' + id : ns ? 'lore:' + ns : 'lore';
    const bad = (check, path, name) => ds.push(diag((binding ? 'lore' : 'preset') + '.invalid', binding ?? name, path, { check }));
    const lint = (check, path, name) => ds.push(diag('state.lint', binding ?? name, path, { check }));
    const seen = new Set(), uses = [], migrations = [];
    const invalidNamespace = kind !== 'preset' &&
        !!data.variables?.length &&
        (!/^[a-z][a-z0-9_]{0,63}$/.test(ns ?? '') ||
            ['chat', 'global', 'turn', 'state', 'picks'].includes(ns));
    if (invalidNamespace)
        bad('namespace', prefix + '/namespace');
    data.uses?.forEach((u, i) => {
        if (u.namespace === ns || seen.has(u.namespace))
            bad('uses', prefix + '/uses/' + i);
        else
            uses.push(u);
        seen.add(u.namespace);
    });
    const variables = [];
    for (const [i, v] of (data.variables ?? []).entries()) {
        const path = prefix + '/variables/' + i, scope = v.scope ?? 'chat', name = v.name;
        let invalid = false;
        function problem(check, p) {
            bad(check, p, name);
            invalid = true;
        }
        if (variables.some((x) => x.scope === scope && x.name === name)) {
            problem('duplicate_variable', path + '/name');
            continue;
        }
        if (scope !== 'chat' &&
            (kind !== 'preset' ||
                !['global', 'turn'].includes(scope) ||
                Object.keys(v).some((k) => all.has(k) || k === 'writers' || k === 'fallback')))
            problem('scope', path + '/scope');
        else
            checkType(v, path, problem, (c, p) => lint(c, p, name));
        if (v.writers?.includes(writer))
            problem('writer', path + '/writers/' + v.writers.indexOf(writer));
        if ('fallback' in v) {
            try {
                if ((kind !== 'agent' &&
                    !v.writers?.some((w) => w === 'agents' || w.startsWith('agent:'))) ||
                    !fits(v.type, v.fallback))
                    throw Error();
                conform(v, v.fallback);
            }
            catch {
                problem('fallback', path + '/fallback');
            }
        }
        if (invalid)
            continue;
        let initial = v.default ?? null;
        if (!fits(v.type, initial))
            ds.push(diag('logic.type', binding ?? name, path + '/default'));
        else
            try {
                initial = conform(v, initial);
                if (!same(initial, v.default ?? null))
                    lint('default', path + '/default', name);
            }
            catch {
                lint('default', path + '/default', name);
            }
        const declared = { ...v, initial, path, scope };
        variables.push(declared);
        if (scope === 'chat')
            vars.set(name, declared);
    }
    data.migrations?.forEach((m, i) => {
        const path = prefix + '/migrations/' + i;
        if ((m.op === 'map') !== vars.has(m.var) ||
            (m.op === 'rename') !== 'to' in m ||
            (m.to && !vars.has(m.to)) ||
            (m.op === 'map') !== 'values' in m ||
            (m.values && !Object.keys(m.values).length))
            bad('migration', path);
        else
            migrations.push(m);
        for (const k of Object.keys(m.values ?? {}))
            if (vars.get(m.var)?.enum?.includes(k))
                lint('migration_value', path + '/values/' + pointer(k));
    });
    return {
        kind,
        id,
        binding,
        ns,
        invalidNamespace,
        writer,
        prefix,
        vars,
        variables,
        uses,
        migrations,
        version: data.state_version ?? '',
        data,
    };
}
function keyPath(doc, path, r) {
    const m = /^(chat|state\.([a-zA-Z_0-9]+))\.([a-zA-Z_0-9]+)((?:\.[a-zA-Z_0-9]+|\[\])*)$/.exec(path);
    if (!m)
        return;
    const [, , ns = 'chat', name, tail] = m;
    if (path.startsWith('state.chat.') || !permits(doc, ns, name))
        return;
    const owner = doc.ns === ns ? doc : r?.owners.get(ns);
    if (!owner)
        return { unknown: true };
    let t = owner.vars.get(name);
    for (const part of tail.match(/\.[a-zA-Z_0-9]+|\[\]/g) ?? [])
        t = part === '[]' ? (t?.items ?? t?.values) : own(t?.fields ?? {}, part.slice(1));
    return t;
}
// State §3.7 gives both functions a variable number of keys after the path. Logic 0.3.0
// grants host functions by exact arity only, so the common forms are registered: one key for
// `state_locked` and none for `state_unlocked_keys` (NOTES.md).
const lockFunctions = new Set(['state_locked', 'state_unlocked_keys']);
export function accessErrors(p, doc, r, entries) {
    return p.access
        .filter((a) => {
        if ('root' in a) {
            const [first, second] = a.keys;
            if (a.root === 'state')
                return !first || first === 'chat' || !permits(doc, first, second);
            if (a.root === 'chat')
                return !permits(doc, 'chat', first);
            if (a.root === 'history' && doc.kind === 'lore')
                return !['count', 'user_count', 'assistant_count'].includes(first ?? '');
        }
        if ('target' in a && a.target.startsWith('state.')) {
            const [, ns, name] = a.target.split('.');
            return !name || ns === 'chat' || !permits(doc, ns, name);
        }
        if ('call' in a) {
            if (!a.literal)
                return true;
            if (a.call === 'activations')
                return !entries?.has(a.literal);
            const t = keyPath(doc, a.literal, r);
            return (!t ||
                (a.call === 'state_rank' && !t.ordered && !t.unknown) ||
                (lockFunctions.has(a.call) || a.call === 'state_instructions'
                    ? /[.[]/.test(target(a.literal).suffix)
                    : false));
        }
        return false;
    })
        .map((a) => ({ code: 'logic.parse', pos: a.pos }));
}
export function check(kind, types = {}, wrapper = false, lore = false, activation = false) {
    if (kind === 'option_when')
        return { kind };
    const template = kind === 'template';
    let read = ['opt', 'chat', 'state'];
    if (lore)
        read = ['chat', 'state', 'global', 'history'];
    else if (kind === 'transform')
        read.push('global', 'char', 'user');
    else if (template || kind === 'condition')
        read.push('global', 'char', 'user', 'card', 'persona', 'gen', 'model', 'history', 'time', 'group');
    if (template) {
        read.push('turn');
        if (wrapper)
            read.push('source');
    }
    return {
        kind,
        wrapper,
        functions: {
            state_label: 2,
            state_rank: 2,
            state_instructions: 1,
            state_locked: 2,
            state_unlocked_keys: 1,
            ...(activation && { activations: 1 }),
        },
        policy: {
            read,
            random: template,
            ...(template && {
                write: {
                    chat: { types: types.chat, staged: true },
                    state: { staged: true },
                    turn: { types: types.turn },
                },
            }),
        },
    };
}
export function roots(doc, state) {
    const view = (ns, data) => {
        if (doc.ns === ns)
            return data;
        const u = doc.uses?.find((x) => x.namespace === ns);
        return !u
            ? {}
            : !u.variables
                ? data
                : Object.fromEntries(Object.entries(data).filter(([k]) => u.variables.includes(k)));
    };
    const namespaces = map();
    for (const [ns, data] of Object.entries(state.namespaces ?? {}))
        if (permits(doc, ns))
            namespaces[ns] = view(ns, data);
    return { chat: view('chat', state.chat), state: namespaces };
}
export function host(r, doc, base, ds, block = {}, counts, view = base) {
    return {
        call(name, args) {
            const [path, v] = args;
            if (name === 'activations')
                return counts?.get(String(path)) ?? 0;
            // The lock functions read the state the expression reads (State §3.7).
            if (lockFunctions.has(name)) {
                if (keyPath(doc, String(path), r)?.unknown)
                    return null;
                return lockQuery(r, view, name, String(path), args.slice(1));
            }
            const t = keyPath(doc, String(path), r);
            if (!t || t.unknown)
                return null;
            if (name === 'state_instructions')
                return { instructions: t.instructions ?? '', examples: t.examples ?? [] };
            if (v == null)
                return null;
            if (!fits(t.type, v))
                return;
            if (name === 'state_rank')
                try {
                    return t.enum.indexOf(conform(t, v));
                }
                catch {
                    return null;
                }
            return (t.labels?.find((l) => 'value' in l
                ? l.value === v
                : typeof v === 'number' && (l.min ?? -Infinity) <= v && v <= (l.max ?? Infinity))?.label ?? null);
        },
        write({ target: path, current, value, pos }) {
            if (path.startsWith('turn.'))
                return;
            const { ns, name } = target(path);
            const s = { chat: map(), picks: {}, locked: base.locked };
            if (ns === 'chat')
                s.chat[name] = current;
            else
                s.namespaces = { [ns]: object(current) ? current : {} };
            try {
                if (!apply(r, s, { op: 'set', var: path, value }, doc.writer, base, ds, block.id))
                    return { skip: true };
                const stored = ns === 'chat' ? s.chat[name] : s.namespaces[ns];
                return { stored };
            }
            catch (e) {
                const reason = e.message;
                if (reason === 'denied') {
                    ds.push(diag('state.denied', block.id, block.path && block.path + '/content', { var: path, writer: doc.writer }, pos));
                    return { reject: true };
                }
                return { error: reason === 'size' ? 'size' : 'type' };
            }
        },
    };
}
export function staticOps(doc, item, key, ds, unbounded) {
    const id = key === 'effects' ? item.ref : (doc.binding ?? item.id);
    for (const [i, o] of item[key].entries()) {
        const { ns, name, suffix } = target(o.var), v = doc.vars.get(name), path = item.path + '/' + key + '/' + i + '/var';
        let code;
        if (o.var.startsWith('state.chat.') || !permits(doc, ns, name) || (ns === doc.ns && !v))
            code = key === 'effects' ? 'effect_var' : 'capture_var';
        else if (ns === doc.ns) {
            if (v.type === 'list' && v.max == null && !unbounded.has(v)) {
                unbounded.add(v);
                ds.push(diag('state.lint', doc.binding ?? name, v.path, { check: 'unbounded' }));
            }
            let t = v;
            for (const m of suffix.matchAll(/\.([a-zA-Z0-9_]+)|\[([^\]]*)\]/g)) {
                if (!['any', 'map', undefined].includes(t.type)) {
                    if (!m[1])
                        code = 'bracket_target';
                    else if (key === 'ops')
                        ds.push(diag('logic.type', id, path));
                    break;
                }
                t = own(t.fields ?? {}, m[1]) ?? t.values ?? {};
            }
        }
        if (code) {
            ds.push(diag(doc.binding ? 'lore.invalid' : 'preset.invalid', id, path, { check: code }));
            item.invalid = true;
        }
    }
}
export function covers(level, need = 'S0') {
    return (level === 'S2' ||
        need === 'S0' ||
        (need === 'S1' && level !== 'S0') ||
        (object(need) && object(level) && level.window >= need.window));
}
export function bind(input, ds, loaded, changed) {
    const { preset, books = [], agents = [], stateLevel: level = 'S2' } = input;
    if (object(level) && (!Number.isSafeInteger(level.window) || level.window < 1 || level.level !== 'S2'))
        throw Error('State window must be a positive integer at S2');
    const documents = input.withoutPreset
        ? []
        : [
            loaded?.declarations ??
                declarations(preset, 'preset', preset.id, changed && !changed.has('preset') ? [] : ds),
        ];
    const ranks = defaultRanks(books);
    const ranked = books.map((b, i) => ({ ...b, rank: b.rank ?? ranks[i] }));
    for (const b of ranked.sort((a, b) => a.rank - b.rank || cmp(a.binding, b.binding))) {
        const j = typeof b.json === 'string' ? JSON.parse(b.json) : b.json;
        if (j.version === '0.1')
            continue;
        const d = declarations(j.book.state ?? {}, 'lore', j.book.id ?? j.book.name, changed && !changed.has('books') ? [] : ds, b.binding);
        documents.push({ ...d, entries: j.entries });
    }
    for (const a of agents)
        documents.push({
            ...declarations(a.declarations ?? {}, 'agent', a.key, changed && !changed.has('agents') ? [] : ds),
            enabled: a.continue !== false,
        });
    const r = { level, documents, owners: new Map(), writers: new Map(), captures: [], effects: [] };
    for (const d of documents) {
        if (d.invalidNamespace) {
            d.refused = true;
            continue;
        }
        if (d.ns && r.owners.has(d.ns)) {
            ds.push(diag('state.namespace_conflict', d.ns, d.prefix + '/namespace', { namespace: d.ns }));
            d.refused = true;
            continue;
        }
        if (d.ns)
            r.owners.set(d.ns, d);
        r.writers.set(d.writer, d);
        if (!covers(level, d.kind === 'preset' ? d.data.requires?.state : d.data.level))
            ds.push(diag('state.level', d.binding));
    }
    for (const d of documents) {
        const field = d.kind === 'preset' ? 'preset' : d.kind === 'lore' ? 'books' : 'agents';
        const lint = new Set(), findings = changed && !changed.has(field) ? [] : ds;
        if (!d.refused)
            d.uses.forEach((u, i) => {
                const owner = r.owners.get(u.namespace), path = d.prefix + '/uses/' + i;
                if (!owner && !u.optional)
                    ds.push(diag('state.missing_dependency', u.namespace, path, { namespace: u.namespace }));
                if (owner)
                    u.variables?.forEach((name, j) => {
                        if (!owner.vars.has(name))
                            ds.push(diag('state.missing_dependency', u.namespace, path + '/variables/' + j, {
                                namespace: u.namespace,
                                var: name,
                            }));
                    });
            });
        function validate(c, key) {
            if (!Array.isArray(c[key]) ||
                c[key].some((o) => !o ||
                    typeof o.var !== 'string' ||
                    !/^(chat|state\.[a-z][a-z0-9_]{0,63})\.[a-z][a-z0-9_]{0,63}(?:[.[]|$)/.test(o.var))) {
                c.invalid = true;
                return;
            }
            if (!(loaded && d.kind === 'preset'))
                staticOps(d, c, key, findings, lint);
            if (c.invalid || d.refused)
                return;
            for (const [i, o] of c[key].entries()) {
                const { ns, name } = target(o.var), owner = r.owners.get(ns);
                if (!owner || ns === d.ns)
                    continue;
                const missing = !owner.vars.has(name);
                if (missing || !allowed(r, d.writer, ns, name)) {
                    ds.push(diag(missing ? 'state.missing_dependency' : 'state.denied', ns, c.path + '/' + key + '/' + i, { var: o.var, ...(missing ? { namespace: ns } : { writer: d.writer }) }));
                    c.invalid = true;
                }
            }
        }
        for (const [i, src] of ((d.kind === 'preset' && loaded ? loaded.captures : d.data.captures) ?? []).entries()) {
            const c = { ...src, path: d.prefix + '/captures/' + i, doc: d };
            if (!(loaded && d.kind === 'preset')) {
                try {
                    new RegExp(c.pattern, c.flags);
                    if (!portablePattern(c.pattern, c.flags ?? ''))
                        throw Error('capture_not_portable');
                }
                catch (e) {
                    c.invalid = true;
                    findings.push(diag(d.binding ? 'lore.invalid' : 'preset.invalid', d.binding ?? c.id, c.path + '/pattern', {
                        check: e instanceof SyntaxError ? 'regex_pattern' : 'capture_not_portable',
                    }));
                }
                // State §3.5, §6.1: `on_edit` belongs to a capture whose `strip` is false.
                if ('on_edit' in c && c.strip !== false) {
                    c.invalid = true;
                    findings.push(diag(d.binding ? 'lore.invalid' : 'preset.invalid', d.binding ?? c.id, c.path + '/on_edit', {
                        check: 'on_edit',
                    }));
                }
                if (c.when != null) {
                    const p = compile(c.when, { ...check('capture_when', {}, false, !!d.binding), item: c.id });
                    for (const f of [...p.diagnostics, ...accessErrors(p, d, r)]) {
                        findings.push(diag(f.code, d.binding ?? c.id, c.path + '/when', undefined, f.pos));
                        c.invalid = true;
                    }
                    p.free();
                }
            }
            validate(c, 'ops');
            if (!d.refused)
                r.captures.push(c);
        }
        for (const [i, e] of (d.entries ?? []).entries())
            if (e?.effects?.length) {
                const item = {
                    effects: e.effects,
                    entry: e.id,
                    ref: d.binding + '/' + e.id,
                    path: '/entries/' + i,
                    doc: d,
                };
                validate(item, 'effects');
                r.effects.push(item);
            }
    }
    return r;
}
