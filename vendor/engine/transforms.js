import { diag, names } from './common.js';
import { evaluate, recordReads } from './preset.js';
import { regex } from './regex.js';
const escaped = /[\^$\\.*+?()[\]{}|/]/g;
export class Pipeline {
    p;
    scope;
    people;
    ms;
    diagnostics;
    records = [];
    reads = [];
    constructor(p, scope, people, ms, diagnostics) {
        this.p = p;
        this.scope = scope;
        this.people = people;
        this.ms = ms;
        this.diagnostics = diagnostics;
    }
    async run(text, input, effect, on, depth = 0, edit = false) {
        const jobs = [];
        for (const t of this.p.transforms) {
            if (t.invalid ||
                t.enabled === false ||
                !t.inputs.includes(input) ||
                !t.effects.includes(effect) ||
                (edit && t.on_edit === false))
                continue;
            if (input !== 'lore' && effect !== 'stored' && (depth < t.depth?.min || depth > t.depth?.max))
                continue;
            const record = { transform: t.id, effect, input, on };
            this.records.push(record);
            const run = (unit, program = t.condition, offset = 0) => {
                const result = evaluate(this.scope, t, this.diagnostics, unit, program, offset);
                recordReads(result, { transform: t.id, effect, on, unit }, this.reads, t[unit], offset);
                return result;
            };
            if (t.condition && !run('when').truthy) {
                record.result = 'false';
                continue;
            }
            let pattern = '', empty = true;
            for (const part of t.findParts) {
                if (typeof part === 'string') {
                    pattern += part;
                    empty = false;
                }
                else if ('program' in part && !part.comment) {
                    const result = run('find', part.program, part.offset);
                    if (result.limit) {
                        record.reason = 'limit';
                        break;
                    }
                    if (result.output)
                        empty = false;
                    pattern += '(?:' + result.output.replace(escaped, (x) => '\\' + x) + ')';
                }
            }
            if (record.reason || empty)
                continue;
            const flags = t.flags ?? 'g';
            try {
                new RegExp(pattern, flags);
            }
            catch {
                this.diagnostics.push(diag('transform.error', t.id, t.path + '/find'));
                record.reason = 'error';
                continue;
            }
            const replace = [];
            for (const part of t.replaceParts) {
                if (typeof part === 'string') {
                    for (const token of part.split(/(<BOT>|<CHAR>|<USER>)/g))
                        if (token)
                            replace.push(/^<(BOT|CHAR|USER)>$/.test(token) ? { literal: names(token, this.people) } : token);
                }
                else if ('match' in part)
                    replace.push('$&');
                else if ('name' in part)
                    replace.push({ literal: this.people[part.name] });
                else if (!part.comment) {
                    const result = run('replace', part.program, part.offset);
                    if (result.limit) {
                        record.reason = 'limit';
                        break;
                    }
                    replace.push({ literal: result.output });
                }
            }
            if (!record.reason)
                jobs.push({ job: { pattern, flags, replace, trim: t.trim }, record, t });
        }
        for (const { job, record, t } of jobs) {
            const result = await regex({ ...job, text }, this.ms);
            if (result.error) {
                record.reason = result.error === 'timeout' ? 'timeout' : 'error';
                this.diagnostics.push(diag('transform.' + record.reason, t.id, t.path + '/find'));
                continue;
            }
            if (result.hits.length) {
                record.matches = result.hits.length;
                text = result.text;
            }
        }
        return text;
    }
    summary(effects, kept) {
        const records = this.records.filter((r) => !kept || !r.on.message || kept.has(r.on.message) || r.reason === 'timeout');
        const transforms = records
            .filter((r) => r.reason || r.matches)
            .map((r) => ({ ...r, result: r.reason ? 'skipped' : 'matched' }));
        const unmatched = [], when_false = [];
        for (const effect of effects)
            for (const t of this.p.transforms) {
                if (t.invalid)
                    continue;
                const items = records.filter((r) => r.transform === t.id && r.effect === effect);
                const on = items.filter((r) => r.result === 'false').map((r) => r.on);
                if (on.length)
                    when_false.push({
                        transform: t.id,
                        effect,
                        on: [...new Map(on.map((o) => [JSON.stringify(o), o])).values()],
                    });
                if (items.some((r) => r.result !== 'false') && !items.some((r) => r.reason || r.matches))
                    unmatched.push({ transform: t.id, effect });
            }
        return { transforms, unmatched, when_false };
    }
}
// Display is a text fragment. Admit only formatting tags with inert, quoted attributes.
export function displayFragment(text) {
    return text.replace(/<(?!\/?(?:b|i|u|s|strong|em|code|br|small|sub|sup|mark|div|span|p)(?:[ \t]+(?:class|title)="[^"<>]*")*[ \t]*>)/gi, '&lt;');
}
