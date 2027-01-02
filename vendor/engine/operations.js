import { equals, number } from '../logic/index.js';
import { diag, own, object, map } from './common.js';
import { substitute } from './substitution.js';
function fail(reason) {
    throw Error(reason);
}
// Define own data properties even for the JSON key "__proto__".
function put(o, k, v) {
    Object.defineProperty(o, k, { value: v, enumerable: true, writable: true, configurable: true });
}
export function same(a, b) {
    if (a === b)
        return true;
    if (!a ||
        !b ||
        typeof a !== 'object' ||
        typeof b !== 'object' ||
        Array.isArray(a) !== Array.isArray(b))
        return false;
    return (Object.keys(a).length === Object.keys(b).length &&
        Object.keys(a).every((k) => Object.hasOwn(b, k) && same(a[k], b[k])));
}
function merge(dest, src, key) {
    for (const [k, v] of Object.entries(src)) {
        const old = own(dest, k);
        if (object(v))
            put(dest, k, merge(object(old) ? old : {}, v, key));
        else if (key && Array.isArray(old) && Array.isArray(v) && old.every(object) && v.every(object)) {
            for (const item of v) {
                const prev = Object.hasOwn(item, key) && old.find((x) => Object.hasOwn(x, key) && same(x[key], item[key]));
                if (prev)
                    merge(prev, item, key);
                else
                    old.push(structuredClone(item));
            }
        }
        else
            put(dest, k, structuredClone(v));
    }
    return dest;
}
function segments(path) {
    if (path === '')
        return [];
    if (typeof path !== 'string' || path[0] !== '/' || /~(?![01])/.test(path))
        fail('patch');
    return path
        .slice(1)
        .split('/')
        .map((k) => k.replaceAll('~1', '/').replaceAll('~0', '~'));
}
function patch(value, ops) {
    if (!Array.isArray(ops))
        fail('patch');
    const box = { root: structuredClone(value) };
    function location(path, add = false) {
        const keys = ['root', ...segments(path)];
        let target = box;
        for (const [i, key] of keys.entries()) {
            const last = i === keys.length - 1, create = last && add;
            if (Array.isArray(target)) {
                if (create && key === '-')
                    return { target, key: String(target.length) };
                if (!/^(0|[1-9]\d*)$/.test(key) || +key > target.length)
                    fail('patch');
            }
            else if (!object(target))
                fail('patch');
            if (!create && !Object.hasOwn(target, key))
                fail('patch');
            if (last)
                return { target, key };
            target = target[key];
        }
        return fail('patch');
    }
    function remove(path) {
        const { target, key } = location(path);
        if (Array.isArray(target))
            target.splice(+key, 1);
        else
            delete target[key];
    }
    for (const op of ops) {
        if (!object(op))
            fail('patch');
        let v = op.value;
        if (op.op === 'remove') {
            remove(op.path);
            continue;
        }
        if (['move', 'copy'].includes(op.op)) {
            const { target, key } = location(op.from);
            v = target[key];
            if (op.op === 'move')
                remove(op.from);
        }
        else if (!['add', 'replace', 'test'].includes(op.op) || !Object.hasOwn(op, 'value'))
            fail('patch');
        const insert = op.op !== 'replace' && op.op !== 'test';
        const { target, key } = location(op.path, insert);
        if (op.op === 'test') {
            if (!same(target[key], v))
                fail('patch');
        }
        else if (insert && Array.isArray(target))
            target.splice(+key, 0, structuredClone(v));
        else
            put(target, key, structuredClone(v));
    }
    if (!Object.hasOwn(box, 'root'))
        fail('patch');
    return box.root;
}
function numeric(v) {
    return number(v) ?? fail('not_numeric');
}
export function fits(t, v) {
    return (v == null ||
        !t ||
        t === 'any' ||
        (t === 'map'
            ? object(v)
            : t === 'list'
                ? Array.isArray(v)
                : typeof v ===
                    { text: 'string', toggle: 'boolean', bool: 'boolean', number: 'number' }[t]));
}
const fold = (s, lower) => (lower ? s.toLowerCase() : s);
function canonical(t, k) {
    const lower = t.keys === 'lower', key = fold(k, lower);
    const alias = Object.keys(t.aliases ?? {}).find((a) => fold(a, lower) === key);
    return alias === undefined ? key : t.aliases[alias];
}
const child = (t, k) => own(t.fields ?? {}, k) ?? t.values ?? {};
function convert(t, v, b) {
    if (v === null)
        return null;
    switch (t.type) {
        case 'number': {
            let n = numeric(v);
            if (t.integer)
                n = Math.sign(n) * Math.round(Math.abs(n));
            if (t.max_step != null && typeof b === 'number')
                n = Math.max(b - t.max_step, Math.min(b + t.max_step, n));
            return Math.max(t.min ?? -Infinity, Math.min(t.max ?? Infinity, n));
        }
        case 'bool':
            return typeof v === 'boolean' ? v : fail('not_bool');
        case 'text': {
            if (typeof v !== 'string')
                fail('not_text');
            if (t.enum) {
                const match = (s) => fold(s, t.ignore_case) === fold(v, t.ignore_case);
                const x = t.enum.find(match);
                if (x !== undefined)
                    return x;
                const a = Object.keys(t.aliases ?? {}).find(match);
                return a === undefined ? fail('not_in_enum') : t.aliases[a];
            }
            return t.max_length == null ? v : [...v].slice(0, t.max_length).join('');
        }
        case 'map': {
            if (!object(v))
                fail('not_a_map');
            const out = map();
            for (const [k, x] of Object.entries(v)) {
                const key = canonical(t, k);
                if (Object.hasOwn(out, key))
                    fail('key_collision');
                if (t.fields && !Object.hasOwn(t.fields, key) && !t.values)
                    fail('unknown_key');
                out[key] = convert(child(t, key), x, object(b) ? own(b, key) : null);
            }
            for (const [k, field] of Object.entries(t.fields ?? {}))
                if (!Object.hasOwn(out, k) && field.default != null)
                    out[k] = convert(field, field.default, null);
            return out;
        }
        case 'list': {
            if (!Array.isArray(v))
                fail('not_a_list');
            const out = [];
            for (const raw of v) {
                const x = convert(t.items ?? {}, raw, null);
                if (t.key && (!object(x) || own(x, t.key) == null))
                    fail('not_keyed');
                if ((t.unique || t.key) && out.some((y) => (t.key ? equals(y[t.key], x[t.key]) : equals(y, x))))
                    continue;
                out.push(x);
            }
            return out.length > t.max
                ? t.when_full === 'ignore_new'
                    ? out.slice(0, t.max)
                    : out.slice(out.length - t.max)
                : out;
        }
        default:
            return v;
    }
}
export function conform(t, v, b) {
    const value = convert(t, v, b);
    if (new TextEncoder().encode(JSON.stringify(value)).length > 1048576)
        fail('size');
    return value;
}
export function variable(ns, name) {
    return (ns === 'chat' ? 'chat' : 'state.' + ns) + '.' + name;
}
export function target(path) {
    const m = /^(chat|state\.([a-z][a-z0-9_]{0,63}))\.([a-z][a-z0-9_]{0,63})((?:\.|\[).*)?$/s.exec(path);
    if (!m)
        fail('path');
    const [, , ns = 'chat', name, suffix = ''] = m;
    return { ns, name, suffix, path: variable(ns, name) };
}
export function group(s, ns) {
    return ns === 'chat' ? (s?.chat ?? {}) : (own(s?.namespaces ?? {}, ns) ?? {});
}
export function permits(doc, ns, name) {
    if (doc.ns === ns)
        return true;
    return !!doc.uses?.some((d) => d.namespace === ns && (name == null || !d.variables || d.variables.includes(name)));
}
export function allowed(r, writer, ns, name) {
    if (['user', 'card', 'fallback'].includes(writer))
        return true;
    const d = r.writers.get(writer);
    if (d?.ns === ns)
        return true;
    if (writer === 'lore') {
        const books = r.documents.filter((x) => x.writer === 'lore' && !x.refused);
        if (books.length && !books.some((x) => permits(x, ns, name)))
            return false;
    }
    else if (d && !permits(d, ns, name))
        return false;
    const w = r.owners.get(ns)?.vars.get(name)?.writers ?? [];
    return (w.includes(writer) ||
        (w.includes(writer.startsWith('agent:') ? 'agents' : 'lore') && writer !== 'preset'));
}
function segmentsOf(suffix, each) {
    while (suffix) {
        const m = /^(?:\.([a-zA-Z0-9_]{1,64})|\[("(?:[^"\\]|\\.)*")\])/.exec(suffix);
        if (!m)
            fail('path');
        const raw = m[1] ?? JSON.parse(m[2]);
        if (!raw)
            fail('path');
        each(raw);
        suffix = suffix.slice(m[0].length);
    }
}
// `types[i]` is the type of the map that holds `keys[i]` (the type at the path before it).
export function pathInfo(r, path) {
    const a = target(path), decl = r?.owners.get(a.ns)?.vars.get(a.name);
    let t = decl ?? {};
    const keys = [], types = [];
    segmentsOf(a.suffix, (raw) => {
        const k = canonical(t, raw);
        keys.push(k);
        types.push(t);
        t = child(t, k);
    });
    return { ...a, decl, t, keys, types };
}
// A lock path (State §10.4, §12.1): the variable, then each key segment normalised, in bracket form.
export const lockPath = (path, keys) => path + keys.map((k) => '[' + JSON.stringify(k) + ']').join('');
// Stored lock paths are already normalised, so their segments are read as written.
export function parseLock(lock) {
    const a = target(lock), keys = [];
    segmentsOf(a.suffix, (raw) => keys.push(raw));
    return { ...a, keys };
}
function lookup(v, keys) {
    for (const k of keys) {
        if (!object(v) || !Object.hasOwn(v, k))
            return { has: false };
        v = v[k];
    }
    return { has: true, value: v };
}
const prefix = (a, b) => a.length <= b.length && a.every((k, i) => k === b[i]);
// State §3.7: whether a variable, or a key path under it, is held by a lock path.
export function isLocked(s, path, keys = []) {
    return !!s.locked?.some((l) => {
        const lock = parseLock(l);
        return lock.path === path && prefix(lock.keys, keys);
    });
}
// State §3.7: `state_locked(path, key…)` and `state_unlocked_keys(path, key…)`. `path` names a
// declared variable; the keys are normalised as §5.2 step 1 does. `undefined` is a type error.
export function lockQuery(r, s, fn, path, raw) {
    const a = target(path), decl = r.owners.get(a.ns)?.vars.get(a.name);
    if (!decl || a.suffix)
        return null;
    let t = decl;
    const keys = [];
    for (const k of raw) {
        if (typeof k !== 'string' || (t.type && !['map', 'any'].includes(t.type)))
            return undefined;
        keys.push(canonical(t, k));
        t = child(t, keys.at(-1));
    }
    if (fn === 'state_locked')
        return isLocked(s, a.path, keys);
    if (isLocked(s, a.path, keys))
        return [];
    const m = lookup(own(group(s, a.ns), a.name) ?? null, keys).value;
    if (!object(m))
        return [];
    const locks = new Set(s.locked);
    return Object.keys(m)
        .sort()
        .filter((k) => !locks.has(lockPath(a.path, [...keys, k])));
}
const space = (s, i) => i > 0 && i < s.length && /\s/.test(s[i]);
// State §5.5: a key of a map with `names`, for the story's writers only.
function resolveName(t, m, k, report) {
    if (Object.hasOwn(m, k))
        return k;
    const n = t.names?.nicknames;
    let found = !n
        ? []
        : Object.keys(m).filter((key) => object(m[key]) &&
            Array.isArray(m[key][n]) &&
            m[key][n].some((x) => typeof x === 'string' && canonical(t, x) === k));
    let by = 'nickname';
    if (!found.length) {
        by = 'prefix';
        found = Object.keys(m).filter((key) => (key.startsWith(k) && space(key, k.length)) || (k.startsWith(key) && space(k, key.length)));
    }
    if (found.length === 1) {
        report({ key: k, by, to: found[0] });
        return found[0];
    }
    if (found.length > 1)
        report({ key: k, by: 'ambiguous', candidates: found.sort() });
    return k;
}
export function resolve(r, src, hit) {
    const { as, ...o } = src;
    o.var = o.var.replace(/\[("(?:[^"\\]|\\.)*"|[^\[\]]*)\]/g, (s, k) => {
        if (k.startsWith('"') && k.endsWith('"'))
            return s;
        const v = substitute(k, hit).trim();
        if (!v || [...v].length > 256)
            fail('path');
        return '[' + JSON.stringify(v) + ']';
    });
    let { t } = pathInfo(r, o.var);
    if (['push', 'remove', 'replace', 'upsert'].includes(o.op))
        t = t.items ?? {};
    if (o.op === 'add')
        t = { type: 'number' };
    if (['append', 'delete'].includes(o.op))
        t = {};
    // State §6.3 expands the entire operation before typed conversion. A collision
    // must be detected even when an earlier value would fail conversion.
    function expand(v) {
        if (typeof v === 'string')
            return substitute(v, hit);
        if (Array.isArray(v))
            return v.map(expand);
        if (!object(v))
            return v;
        const out = {};
        for (const [k, x] of Object.entries(v)) {
            const key = substitute(k, hit);
            if (Object.hasOwn(out, key))
                fail('key_collision');
            put(out, key, expand(x));
        }
        return out;
    }
    function convert(v, type, how) {
        if (Array.isArray(v))
            return v.map((x) => convert(x, type.items ?? {}));
        if (object(v)) {
            for (const key of Object.keys(v))
                v[key] = convert(v[key], child(type, canonical(type, key)));
            return v;
        }
        if (typeof v !== 'string')
            return v;
        const s = v;
        switch (how ?? type.type) {
            case 'number':
                return numeric(s);
            case 'bool': {
                const b = s.trim().toLowerCase();
                if (!/^(true|false|yes|no|on|off|1|0)$/.test(b))
                    fail('not_bool');
                return /^(true|yes|on|1)$/.test(b);
            }
            case 'json':
                try {
                    return JSON.parse(s, (_, x) => typeof x === 'number' && !Number.isFinite(x) ? fail('json') : x);
                }
                catch {
                    fail('json');
                }
            default:
                return s;
        }
    }
    if ('value' in o)
        o.value = expand(o.value);
    if ('with' in o)
        o.with = expand(o.with);
    if ('value' in o)
        o.value = convert(o.value, t, ['merge', 'patch'].includes(o.op) ? 'json' : as);
    if ('with' in o)
        o.with = convert(o.with, t, as);
    return o;
}
// Only publish the new whole variable once all path, lock and constraint checks succeed.
export function apply(r, s, o, writer, base, ds, id) {
    const info = pathInfo(r, o.var), { ns, name, path, decl, keys, types } = info;
    let { t } = info;
    if (o.var.startsWith('state.chat.'))
        fail('path');
    if (!r.owners.has(ns))
        return false;
    if (!decl)
        fail('undeclared');
    if (!allowed(r, writer, ns, name))
        fail('denied');
    if (o.op === 'lock' || o.op === 'unlock') {
        if (writer !== 'user')
            fail('denied');
        // A lock path steps only through maps (State §10.4); each path is switched on its own.
        if (types.some((x) => x.type && !['map', 'any'].includes(x.type)))
            fail('path');
        const locks = new Set(s.locked), p = lockPath(path, keys);
        if (o.op === 'lock')
            locks.add(p);
        else
            locks.delete(p);
        s.locked = [...locks].sort();
        return true;
    }
    const story = !['user', 'card'].includes(writer), bucket = group(s, ns), whole = own(bucket, name) ?? null;
    let deleteKey = o.op === 'delete' ? String(o.value) : undefined;
    if (story) {
        // State §5.2 step 1 then §5.5: resolve names against the state being written.
        let cur = whole, at = decl;
        const byName = (m, tt, k, i) => resolveName(tt, m, k, (data) => ds?.push(diag('state.name', id, undefined, { var: lockPath(path, keys.slice(0, i)), ...data })));
        for (const [i, key] of keys.entries()) {
            if (at.names && object(cur))
                keys[i] = byName(cur, at, key, i);
            cur = object(cur) ? own(cur, keys[i]) : undefined;
            at = child(at, keys[i]);
        }
        t = at;
        if (deleteKey !== undefined && t.names && object(cur))
            deleteKey = byName(cur, t, canonical(t, deleteKey), keys.length);
    }
    const box = { value: structuredClone(whole) };
    let dest = box, k = 'value';
    for (const key of keys) {
        if (own(dest, k) == null)
            put(dest, k, {});
        if (!object(dest[k]))
            fail('path');
        dest = dest[k];
        k = key;
    }
    let below = [];
    if (story && s.locked?.length) {
        const locks = s.locked.map(parseLock).filter((l) => l.path === path);
        if (locks.some((l) => prefix(l.keys, keys))) {
            ds?.push(diag('state.locked', id, undefined, { var: lockPath(path, keys), writer }));
            return false;
        }
        below = locks.filter((l) => l.keys.length > keys.length && prefix(keys, l.keys)).map((l) => l.keys);
    }
    const old = own(dest, k) ?? null, v = o.value;
    let next;
    switch (o.op) {
        case 'set':
            next = v === undefined ? fail('path') : structuredClone(v);
            break;
        case 'unset':
            next = null;
            break;
        case 'append':
            if ((old != null && typeof old !== 'string') || typeof v !== 'string')
                fail('not_text');
            next = (old ?? '') + v;
            break;
        case 'add':
            if (typeof v !== 'number')
                fail('not_numeric');
            if (t.ordered) {
                if (!Number.isInteger(v))
                    fail('not_numeric');
                const i = old == null ? Math.max(t.enum.indexOf(t.default), 0) : t.enum.indexOf(old);
                if (i < 0)
                    fail('not_in_enum');
                next = t.enum[Math.max(0, Math.min(t.enum.length - 1, i + v))];
            }
            else {
                if (old != null && typeof old !== 'number')
                    fail('not_numeric');
                next = (old ?? 0) + v;
                if (!Number.isFinite(next))
                    fail('not_numeric');
            }
            break;
        case 'merge':
            if (!object(old ?? {}) || !object(v ?? {}))
                fail('not_a_map');
            next = merge(old ?? {}, (v ?? {}), o.key);
            break;
        case 'patch':
            next = patch(old, v);
            break;
        case 'delete':
            if (old === null)
                next = null;
            else if (object(old)) {
                next = old;
                delete next[story && t.names ? deleteKey : canonical(t, String(v))];
            }
            else if (Array.isArray(old) && t.key)
                next = old.filter((x) => !equals(x[t.key], v));
            else
                fail('not_keyed');
            break;
        case 'push':
        case 'pop':
        case 'shift':
        case 'replace':
        case 'remove':
        case 'upsert':
            next = old ?? [];
            if (!Array.isArray(next))
                fail('not_a_list');
            if (o.op === 'remove')
                next = next.filter((x) => !equals(x, v));
            else if (o.op === 'replace')
                next = next.map((x) => (equals(x, v) ? structuredClone(o.with) : x));
            else if (o.op === 'upsert') {
                if (!t.key || !object(v) || own(v, t.key) == null)
                    fail('not_keyed');
                const i = next.findIndex((x) => object(x) && equals(x[t.key], v[t.key]));
                if (i < 0)
                    next.push(structuredClone(v));
                else
                    next[i] = { ...next[i], ...v };
            }
            else if (o.op === 'push')
                next.push(structuredClone(v));
            else
                next[o.op]();
            break;
        default:
            fail('path');
    }
    put(dest, k, next);
    const conformed = conform(decl, box.value, own(group(base, ns), name));
    // State §5.2 step 5: an operation above a lock applies only when the locked value stays.
    for (const lock of below) {
        const a = lookup(whole, lock), b = lookup(conformed, lock);
        if (a.has !== b.has || (a.has && !same(a.value, b.value))) {
            ds?.push(diag('state.locked', id, undefined, {
                var: lockPath(path, keys),
                writer,
                lock: lockPath(path, lock),
            }));
            return false;
        }
    }
    put(bucket, name, conformed);
    return true;
}
