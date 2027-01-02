export const count = (s) => Math.ceil([...s].length / 4);
export const map = () => Object.create(null);
export const own = (o, k) => (Object.hasOwn(o, k) ? o[k] : undefined);
export const object = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
export const parse = (v) => {
    try {
        return typeof v === 'string' ? JSON.parse(v) : structuredClone(v);
    }
    catch {
        return null;
    }
};
export const pointer = (s) => s.replaceAll('~', '~0').replaceAll('/', '~1');
export function position(s, offset) {
    const lines = s.slice(0, offset).split(/\r\n?|\n/);
    return { offset, line: lines.length, col: lines.at(-1).length + 1 };
}
const reserved = new Set('api_key apiKey secret_key access_token password proxy proxy_password reverse_proxy endpoint custom_url api_url base_url'.split(' '));
export function inspect(value, lore, visit, path = '') {
    if (!value || typeof value !== 'object')
        return;
    for (const [k, v] of Object.entries(value)) {
        const p = path + '/' + pointer(k);
        if (lore
            ? /^\/(book\/state|entries\/\d+\/(activation\/when|effects)|book\/when|groups\/\d+\/when)$/.test(p)
            : /^\/variables\/\d+\/default$/.test(p))
            continue;
        visit(p, v, reserved.has(k) && (lore || !/^\/blocks\/\d+\/placement\/cases$/.test(path)));
        inspect(v, lore, visit, p);
    }
}
export function diag(code, id, path, data, pos) {
    const level = [
        'lore.invalid',
        'preset.invalid',
        'capture.error',
        'logic.parse',
        'logic.limit',
        'state.namespace_conflict',
    ].includes(code)
        ? 'error'
        : ['source.unknown_channel', 'state.locked', 'state.name', 'state.migrate'].includes(code)
            ? 'info'
            : 'warning';
    return {
        code,
        level,
        ...(id != null && { id }),
        ...(path != null && { path }),
        ...(data && { data }),
        ...(pos && { pos }),
    };
}
export const names = (s, n, original) => !n
    ? s
    : s.replace(/\{\{(?:[cC][hH][aA][rR]|[uU][sS][eE][rR]|original)\}\}|<BOT>|<CHAR>|<USER>/g, (m) => m === '{{original}}' ? (original ?? m) : m.toLowerCase().includes('user') ? n.user : n.char);
export const bindingKinds = ['chat', 'persona', 'character', 'global'];
// Explicit ranks still occupy a position in the usual binding order (Lore §6.5).
export function defaultRanks(books) {
    const ranks = [];
    let position = 0;
    for (const kind of bindingKinds)
        for (const [i, book] of books.entries())
            if (book.kind === kind)
                ranks[i] = position++;
    return ranks;
}
export const cmp = (a, b) => {
    const x = [...a], y = [...b];
    for (let i = 0; i < Math.min(x.length, y.length); i++) {
        const d = x[i].codePointAt(0) - y[i].codePointAt(0);
        if (d)
            return d;
    }
    return x.length - y.length;
};
export const list = (a) => (Array.isArray(a) ? a : []);
export const unique = (a) => [...new Set(a)];
export function cyclic(graph) {
    const cycle = new Set(), done = new Set(), stack = [];
    function walk(id) {
        if (done.has(id))
            return;
        const i = stack.indexOf(id);
        if (i >= 0) {
            stack.slice(i).forEach((k) => cycle.add(k));
            return;
        }
        stack.push(id);
        graph.get(id)?.forEach(walk);
        stack.pop();
        done.add(id);
    }
    for (const id of graph.keys())
        walk(id);
    return cycle;
}
