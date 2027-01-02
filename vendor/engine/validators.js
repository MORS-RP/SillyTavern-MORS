var ys = (s, t) => () => (t || s((t = { exports: {} }).exports, t), t.exports);
var _s = ys(ds => {
    "use strict";
    Object.defineProperty(ds, "__esModule", { value: !0 });
    function vs(s) { let t = s.length, q = 0, O = 0, P; for (; O < t;)
        q++, P = s.charCodeAt(O++), P >= 55296 && P <= 56319 && O < t && (P = s.charCodeAt(O), (P & 64512) === 56320 && O++); return q; }
    ds.default = vs;
    vs.code = 'require("ajv/dist/runtime/ucs2length").default';
});
var qs = ys((yr, $s) => {
    "use strict";
    $s.exports = function s(t, q) { if (t === q)
        return !0; if (t && q && typeof t == "object" && typeof q == "object") {
        if (t.constructor !== q.constructor)
            return !1;
        var O, P, v;
        if (Array.isArray(t)) {
            if (O = t.length, O != q.length)
                return !1;
            for (P = O; P-- !== 0;)
                if (!s(t[P], q[P]))
                    return !1;
            return !0;
        }
        if (t.constructor === RegExp)
            return t.source === q.source && t.flags === q.flags;
        if (t.valueOf !== Object.prototype.valueOf)
            return t.valueOf() === q.valueOf();
        if (t.toString !== Object.prototype.toString)
            return t.toString() === q.toString();
        if (v = Object.keys(t), O = v.length, O !== Object.keys(q).length)
            return !1;
        for (P = O; P-- !== 0;)
            if (!Object.prototype.hasOwnProperty.call(q, v[P]))
                return !1;
        for (P = O; P-- !== 0;) {
            var e = v[P];
            if (!s(t[e], q[e]))
                return !1;
        }
        return !0;
    } return t !== t && q !== q; };
});
var js = ys(hs => {
    "use strict";
    Object.defineProperty(hs, "__esModule", { value: !0 });
    var Os = qs();
    Os.code = 'require("ajv/dist/runtime/equal").default';
    hs.default = Os;
});
var hr = as, xs = { $schema: "https://json-schema.org/draft/2020-12/schema", $id: "https://mors-rp.org/schemas/state/0.1/schema.json", title: "MORS State 0.1 (draft)", description: "Draft schema. The root validates a `mors.state` document (spec section 12). `$defs` hold the declarations that host schemas reuse (MORS Preset, MORS Lore 0.2): variables, captures, dependencies, migrations, operations, commits and card seeds. See spec/state/0.1/spec.md for semantics; the schema checks shape only.", type: "object", required: ["format", "version", "owners", "level", "position", "head"], additionalProperties: !1, properties: { $schema: { type: "string", description: "The URL of the schema this document follows, for editors and validators; engines ignore it." }, format: { const: "mors.state" }, version: { const: "0.1" }, owners: { type: "array", items: { $ref: "#/$defs/Owner" }, description: "Every owner whose namespace the document holds, in owner order (spec 4.1)." }, level: { enum: ["S0", "S1", "S2"], description: "The state level of the engine that wrote the document (spec 8.2)." }, window: { type: "integer", minimum: 1, description: 'With level S2: the N of "S2 within window N" (spec 8.2).' }, position: { $ref: "#/$defs/Position" }, head: { $ref: "#/$defs/State", description: "The state for the history that `position` names (spec 12.1)." }, log: { $ref: "#/$defs/Log" }, producer: { type: "object", additionalProperties: !1, required: ["name"], properties: { name: { type: "string", minLength: 1 }, version: { type: "string" } } }, created: { type: "string", format: "date-time", description: "RFC 3339 date-time with an offset." }, extensions: { type: "object", propertyNames: { pattern: "^[a-z0-9_-]+\\.[a-z0-9_.-]+$" }, description: 'Anything else, keyed "<vendor>.<name>"; preserved on re-export.' } }, if: { required: ["window"] }, then: { properties: { level: { const: "S2" } } }, $defs: { Id: { type: "string", pattern: "^[a-z][a-z0-9_]{0,63}$" }, Expr: { type: "string", minLength: 1, description: "A MORS Logic expression." }, Key: { type: "string", pattern: "^[A-Za-z0-9_]{1,64}$" }, Path: { type: "string", pattern: '^(chat|state\\.[a-z][a-z0-9_]{0,63})\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64}|\\["([^"\\\\]|\\\\.)+"\\])*$', description: 'A resolved path (spec 5.1): chat.<name> or state.<key>.<name>, then .<key> segments or ["<any key>"] segments holding a JSON string.' }, VarPath: { type: "string", pattern: "^(chat|state\\.[a-z][a-z0-9_]{0,63})\\.[a-z][a-z0-9_]{0,63}$", description: "A path that names a variable, without key segments (spec 5.1)." }, CaptureTarget: { type: "string", pattern: "^(chat|state\\.[a-z][a-z0-9_]{0,63})\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64}|\\[[^\\[\\]]+\\])*$", description: "A capture target (spec 6.2): a path whose key segments may also be [<capture template>]." }, Writer: { type: "string", pattern: "^(preset|lore|agents|lore:[a-z][a-z0-9_]{0,63}|agent:[a-z][a-z0-9_]{0,63})$", description: "A writer that may write another owner's variable (spec 4.3)." }, Label: { type: "object", additionalProperties: !1, required: ["label"], properties: { label: { type: "string", minLength: 1 }, value: { type: "string" }, min: { type: "number" }, max: { type: "number" } } }, Display: { type: "object", additionalProperties: !1, description: "Advisory hints for a status panel (spec 13). Plain text only.", properties: { label: { type: "string" }, hidden: { type: "boolean" }, order: { type: "number" }, group: { type: "string" }, widget: { enum: ["meter", "number", "text", "badge", "flag", "list", "table", "clock"] }, unit: { type: "string" }, color: { type: "string", pattern: "^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$" }, editable: { type: "boolean" } } }, TypeMembers: { description: "The members of a value type (spec 3.1). Not closed by itself: ValueType and Variable close it.", type: "object", properties: { type: { enum: ["text", "number", "bool", "list", "map", "any"] }, default: !0, description: { type: "string" }, min: { type: "number" }, max: { type: "number", description: "A number's upper bound, or a list's largest item count (spec 3.2)." }, integer: { type: "boolean" }, max_step: { type: "number", exclusiveMinimum: 0 }, enum: { type: "array", minItems: 1, uniqueItems: !0, items: { type: "string" } }, ordered: { type: "boolean" }, ignore_case: { type: "boolean" }, max_length: { type: "integer", minimum: 0 }, labels: { type: "array", items: { $ref: "#/$defs/Label" } }, items: { $ref: "#/$defs/ValueType" }, when_full: { enum: ["drop_oldest", "ignore_new"] }, unique: { type: "boolean" }, key: { $ref: "#/$defs/Key" }, keys: { enum: ["exact", "lower"] }, aliases: { type: "object", additionalProperties: { type: "string" } }, names: { description: "Map: the story's writers reach a key by its names (spec 5.5).", type: "object", additionalProperties: !1, properties: { nicknames: { type: "string", pattern: "^[A-Za-z0-9_]{1,64}$" } } }, fields: { type: "object", propertyNames: { pattern: "^[A-Za-z0-9_]{1,64}$" }, additionalProperties: { $ref: "#/$defs/ValueType" } }, values: { $ref: "#/$defs/ValueType" }, display: { $ref: "#/$defs/Display" } } }, ValueType: { $ref: "#/$defs/TypeMembers", unevaluatedProperties: !1 }, Variable: { description: "A State variable (spec 3.1). A MORS Preset 0.1 variable is one; the Preset schema keeps `scope` required.", $ref: "#/$defs/TypeMembers", required: ["name"], properties: { name: { $ref: "#/$defs/Id" }, scope: { enum: ["chat", "turn", "global"] }, writers: { type: "array", uniqueItems: !0, items: { $ref: "#/$defs/Writer" } }, fallback: !0, instructions: { type: "string", description: "How the model should report the value (spec 3.9)." }, examples: { type: "array", items: { type: "string" }, description: "Sample reports (spec 3.9)." } }, unevaluatedProperties: !1 }, Dependency: { type: "object", additionalProperties: !1, required: ["namespace"], properties: { namespace: { $ref: "#/$defs/Id" }, variables: { type: "array", uniqueItems: !0, items: { $ref: "#/$defs/Id" } }, optional: { type: "boolean" } } }, Migration: { type: "object", additionalProperties: !1, required: ["version", "op", "var"], properties: { version: { type: "string" }, op: { enum: ["rename", "drop", "map"] }, var: { $ref: "#/$defs/Id" }, to: { $ref: "#/$defs/Id" }, values: { type: "object", minProperties: 1 } }, allOf: [{ if: { properties: { op: { const: "rename" } } }, then: { required: ["to"], not: { required: ["values"] } } }, { if: { properties: { op: { const: "map" } } }, then: { required: ["values"], not: { required: ["to"] } } }, { if: { properties: { op: { const: "drop" } } }, then: { allOf: [{ not: { required: ["to"] } }, { not: { required: ["values"] } }] } }] }, OpName: { enum: ["set", "unset", "add", "append", "push", "remove", "pop", "shift", "replace", "upsert", "delete", "merge", "patch"] }, OpRules: { description: "Which members each operation takes (spec 5.1, 6.1).", allOf: [{ if: { properties: { op: { enum: ["unset", "pop", "shift", "lock", "unlock"] } } }, then: { not: { anyOf: [{ required: ["value"] }, { required: ["with"] }] } }, else: { required: ["value"] } }, { if: { properties: { op: { const: "replace" } } }, then: { required: ["with"] }, else: { not: { required: ["with"] } } }, { if: { properties: { op: { not: { const: "merge" } } } }, then: { not: { required: ["key"] } } }] }, CaptureOp: { type: "object", required: ["op", "var"], properties: { op: { $ref: "#/$defs/OpName" }, var: { $ref: "#/$defs/CaptureTarget" }, value: !0, with: !0, as: { enum: ["text", "number", "bool", "json"] }, key: { type: "string", minLength: 1 } }, additionalProperties: !1, allOf: [{ $ref: "#/$defs/OpRules" }, { if: { properties: { op: { not: { enum: ["set", "push", "remove", "replace", "upsert"] } } } }, then: { not: { required: ["as"] } } }, { if: { required: ["as"] }, then: { properties: { value: { type: "string" } } } }] }, Capture: { type: "object", additionalProperties: !1, required: ["id", "pattern", "ops"], properties: { id: { $ref: "#/$defs/Id" }, source: { enum: ["reply", "user", "greeting"] }, pattern: { type: "string", minLength: 1 }, flags: { type: "string", pattern: "^[imsu]*$", description: "Each flag at most once (spec 6.1)." }, when: { $ref: "#/$defs/Expr" }, matches: { enum: ["all", "first", "last"] }, ops: { type: "array", minItems: 1, items: { $ref: "#/$defs/CaptureOp" } }, strip: { type: "boolean" }, on_edit: { type: "boolean", description: "Only with strip false: run again on an edit (spec 6.1, 10.1); default true there. Static check on_edit." } } }, Op: { description: "A resolved operation (spec 5.1). `lock` and `unlock` appear in manual commits only (spec 10.4).", type: "object", required: ["op", "var"], properties: { op: { enum: ["set", "unset", "add", "append", "push", "remove", "pop", "shift", "replace", "upsert", "delete", "merge", "patch", "lock", "unlock"] }, var: { $ref: "#/$defs/Path" }, value: !0, with: !0, key: { type: "string", minLength: 1 } }, additionalProperties: !1, allOf: [{ $ref: "#/$defs/OpRules" }, { if: { properties: { op: { const: "add" } } }, then: { properties: { value: { type: "number" } } } }, { if: { properties: { op: { enum: ["append", "delete"] } } }, then: { properties: { value: { type: "string" } } } }, { if: { properties: { op: { const: "upsert" } } }, then: { properties: { value: { type: "object" } } } }, { if: { properties: { op: { const: "patch" } } }, then: { properties: { value: { type: "array" } } } }, { if: { properties: { op: { enum: ["lock", "unlock"] } } }, then: { properties: { var: { $ref: "#/$defs/Path" } } } }] }, StoryOp: { description: "An operation of the story's writers or of seeds: any resolved operation except `lock` and `unlock` (spec 5.1, 10.4).", $ref: "#/$defs/Op", properties: { op: { not: { enum: ["lock", "unlock"] } } } }, Effects: { description: "A lore entry's effects (spec 15.2): resolved operations with JSON values as written, never `lock` or `unlock`.", type: "array", items: { $ref: "#/$defs/StoryOp" } }, HostDeclarations: { description: "The State members of a declaring document (spec 15). MORS Preset carries them at its top level; this object is the same set on its own, for fragments and tools.", type: "object", additionalProperties: !1, properties: { state_version: { type: "string" }, variables: { type: "array", items: { $ref: "#/$defs/Variable" } }, captures: { type: "array", items: { $ref: "#/$defs/Capture" } }, uses: { type: "array", items: { $ref: "#/$defs/Dependency" } }, migrations: { type: "array", items: { $ref: "#/$defs/Migration" } } } }, StateLevel: { description: 'A state level as spec 8.2 writes it: "S0", "S1", "S2", or { "level": "S2", "window": N } for a document that a window is enough for.', oneOf: [{ enum: ["S0", "S1", "S2"] }, { type: "object", additionalProperties: !1, required: ["level", "window"], properties: { level: { const: "S2" }, window: { type: "integer", minimum: 1 } } }] }, BookState: { description: "MORS Lore 0.2 `book.state` (spec 15.2): a lorebook's declarations and captures.", type: "object", additionalProperties: !1, properties: { namespace: { $ref: "#/$defs/Id" }, level: { $ref: "#/$defs/StateLevel" }, state_version: { type: "string" }, variables: { type: "array", items: { $ref: "#/$defs/Variable" } }, captures: { type: "array", items: { $ref: "#/$defs/Capture" } }, uses: { type: "array", items: { $ref: "#/$defs/Dependency" } }, migrations: { type: "array", items: { $ref: "#/$defs/Migration" } } }, if: { properties: { variables: { minItems: 1 } }, required: ["variables"] }, then: { required: ["namespace"] } }, LorePart: { type: "object", additionalProperties: !1, required: ["ref", "ops"], properties: { ref: { type: "object", additionalProperties: !1, required: ["binding", "entry"], properties: { binding: { type: "string", minLength: 1 }, entry: { type: "string", minLength: 1 } } }, ops: { type: "array", items: { $ref: "#/$defs/StoryOp" } } } }, AgentPart: { type: "object", additionalProperties: !1, required: ["agent", "ops"], properties: { agent: { $ref: "#/$defs/Id" }, phase: { $ref: "#/$defs/Id", description: "The phase of the agent's run, as MORS Agents names it (spec 7.3)." }, seed: { const: !0, description: "The part of a first run that sets values from the earlier history; its operations conform with no base, so max_step does not hold them back (spec 5.4)." }, ops: { type: "array", items: { $ref: "#/$defs/StoryOp" } } } }, CaptureRecord: { description: "One capture that applied, with its resolved operations in the order they were applied (spec 6.5 step 2, 7.1); `binding` names a lorebook's capture and is absent for the preset's. A capture that applied with no operation has no record.", type: "object", additionalProperties: !1, required: ["capture", "ops"], properties: { capture: { $ref: "#/$defs/Id" }, binding: { type: "string", minLength: 1 }, ops: { type: "array", minItems: 1, items: { $ref: "#/$defs/StoryOp" } } } }, CaptureError: { description: "A capture that failed (spec 6.5 step 3); `binding` names a lorebook's capture.", type: "object", additionalProperties: !1, required: ["capture", "reason"], properties: { capture: { $ref: "#/$defs/Id" }, binding: { type: "string", minLength: 1 }, match: { type: "integer", minimum: 0 }, op: { type: "integer", minimum: 0 }, reason: { type: "string", minLength: 1 } } }, Commit: { description: "One message's commit, in parts (spec 7.1). The capture part is recorded per capture: `captures` holds a record for each capture that applied, in capture order, and `capture_errors` one item for each capture that failed (absent when none did). A MORS Preset 0.1 commit (revision 15) {template, picks, captures, capture_errors} is one.", type: "object", additionalProperties: !1, properties: { seeds: { type: "array", items: { $ref: "#/$defs/StoryOp" } }, lore: { type: "array", items: { $ref: "#/$defs/LorePart" } }, template: { type: "array", items: { $ref: "#/$defs/StoryOp" } }, picks: { type: "object" }, captures: { type: "array", items: { $ref: "#/$defs/CaptureRecord" } }, capture_errors: { type: "array", minItems: 1, items: { $ref: "#/$defs/CaptureError" } }, fallbacks: { type: "array", items: { $ref: "#/$defs/StoryOp" } }, agents: { type: "array", items: { $ref: "#/$defs/AgentPart" } } } }, ManualCommit: { description: "A manual commit (spec 10.2): the user's changes, locks included; `picks` only in a fold (spec 10.3).", type: "object", additionalProperties: !1, required: ["ops"], properties: { ops: { type: "array", items: { $ref: "#/$defs/Op" } }, scope: { enum: ["message", "swipe"], description: "Spec 10.2: absent means swipe." }, picks: { type: "object" } } }, StartCommit: { type: "object", additionalProperties: !1, properties: { base: { $ref: "#/$defs/State" }, seeds: { type: "array", items: { $ref: "#/$defs/StoryOp" } }, manual: { type: "array", items: { $ref: "#/$defs/ManualCommit" } } } }, State: { type: "object", additionalProperties: !1, required: ["chat", "picks"], properties: { chat: { type: "object", description: "The preset's namespace, by variable name." }, picks: { type: "object", description: "The pick map (MORS Preset 7.7)." }, namespaces: { type: "object", propertyNames: { $ref: "#/$defs/Id" }, additionalProperties: { type: "object" }, description: "Every other owner's namespace, by key." }, locked: { type: "array", uniqueItems: !0, items: { $ref: "#/$defs/Path" }, description: "The lock paths (spec 10.4): variables, or key paths into maps under them, normalised, in ascending order of UTF-16 code units." } } }, Owner: { type: "object", additionalProperties: !1, required: ["key", "kind", "id"], properties: { key: { $ref: "#/$defs/Id" }, kind: { enum: ["preset", "lore", "agent"] }, id: { type: "string", minLength: 1 }, name: { type: "string" }, state_version: { type: "string" } } }, Sha256: { type: "string", pattern: "^[0-9a-f]{64}$" }, Position: { type: "object", additionalProperties: !1, required: ["messages"], properties: { messages: { type: "integer", minimum: 0 }, last: { type: "object", additionalProperties: !1, properties: { id: { type: "string", minLength: 1 }, swipe: { type: "integer", minimum: 0 }, sha256: { $ref: "#/$defs/Sha256" } } } } }, LogSwipe: { type: "object", additionalProperties: !1, properties: { commit: { $ref: "#/$defs/Commit" }, manual: { type: "array", items: { $ref: "#/$defs/ManualCommit" } }, sha256: { $ref: "#/$defs/Sha256" } } }, LogMessage: { type: "object", additionalProperties: !1, required: ["role", "swipes"], properties: { id: { type: "string", minLength: 1 }, role: { enum: ["user", "assistant", "system"] }, greeting: { type: "boolean" }, active: { type: "integer", minimum: 0 }, manual: { description: "The message's manual commits of scope message (spec 10.2, 12.1).", type: "array", items: { allOf: [{ $ref: "#/$defs/ManualCommit" }, { required: ["scope"], properties: { scope: { const: "message" } } }] } }, swipes: { type: "array", minItems: 1, items: { oneOf: [{ $ref: "#/$defs/LogSwipe" }, { type: "null" }] } } } }, Log: { type: "object", additionalProperties: !1, required: ["messages"], properties: { start: { $ref: "#/$defs/StartCommit" }, messages: { type: "array", items: { $ref: "#/$defs/LogMessage" } } } }, Seed: { type: "object", additionalProperties: !1, required: ["var", "value"], properties: { var: { $ref: "#/$defs/Path" }, value: !0 } }, CardSeeds: { description: "Seeds a character card carries as its extension `mors_state` (spec 9.2).", type: "object", additionalProperties: !1, properties: { seeds: { type: "array", items: { $ref: "#/$defs/Seed" } }, greetings: { type: "object", propertyNames: { pattern: "^(0|[1-9][0-9]*)$" }, additionalProperties: { type: "array", items: { $ref: "#/$defs/Seed" } } } } } } }, p = Object.prototype.hasOwnProperty, S = _s().default, Ks = { type: "object", additionalProperties: !1, required: ["key", "kind", "id"], properties: { key: { $ref: "#/$defs/Id" }, kind: { enum: ["preset", "lore", "agent"] }, id: { type: "string", minLength: 1 }, name: { type: "string" }, state_version: { type: "string" } } };
var M = new RegExp("^[a-z][a-z0-9_]{0,63}$", "u");
function fe(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = fe.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.key === void 0 || !p.call(s, "key")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "key" }, message: "must have required property 'key'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.kind === void 0 || !p.call(s, "kind")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "kind" }, message: "must have required property 'kind'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.id === void 0 || !p.call(s, "id")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!(a === "key" || a === "kind" || a === "id" || a === "name" || a === "state_version")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.key !== void 0 && p.call(s, "key")) {
        let a = s.key;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/key", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/key", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.kind !== void 0 && p.call(s, "kind")) {
        let a = s.kind;
        if (!(a === "preset" || a === "lore" || a === "agent")) {
            let i = { instancePath: t + "/kind", schemaPath: "#/properties/kind/enum", keyword: "enum", params: { allowedValues: Ks.properties.kind.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.id !== void 0 && p.call(s, "id")) {
        let a = s.id;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/id", schemaPath: "#/properties/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/id", schemaPath: "#/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.name !== void 0 && p.call(s, "name") && typeof s.name != "string") {
        let a = { instancePath: t + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.state_version !== void 0 && p.call(s, "state_version") && typeof s.state_version != "string") {
        let a = { instancePath: t + "/state_version", schemaPath: "#/properties/state_version/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return fe.errors = e, r === 0; }
fe.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Ts = new RegExp("^[0-9a-f]{64}$", "u");
function ce(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = ce.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.messages === void 0 || !p.call(s, "messages")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "messages" }, message: "must have required property 'messages'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!(a === "messages" || a === "last")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.messages !== void 0 && p.call(s, "messages")) {
        let a = s.messages;
        if (!(typeof a == "number" && !(a % 1) && !isNaN(a))) {
            let i = { instancePath: t + "/messages", schemaPath: "#/properties/messages/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [i] : e.push(i), r++;
        }
        if (typeof a == "number" && (a < 0 || isNaN(a))) {
            let i = { instancePath: t + "/messages", schemaPath: "#/properties/messages/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.last !== void 0 && p.call(s, "last")) {
        let a = s.last;
        if (a && typeof a == "object" && !Array.isArray(a)) {
            for (let i of Object.keys(a))
                if (!(i === "id" || i === "swipe" || i === "sha256")) {
                    let l = { instancePath: t + "/last", schemaPath: "#/properties/last/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
                    e === null ? e = [l] : e.push(l), r++;
                }
            if (a.id !== void 0 && p.call(a, "id")) {
                let i = a.id;
                if (typeof i == "string") {
                    if (S(i) < 1) {
                        let l = { instancePath: t + "/last/id", schemaPath: "#/properties/last/properties/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        e === null ? e = [l] : e.push(l), r++;
                    }
                }
                else {
                    let l = { instancePath: t + "/last/id", schemaPath: "#/properties/last/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [l] : e.push(l), r++;
                }
            }
            if (a.swipe !== void 0 && p.call(a, "swipe")) {
                let i = a.swipe;
                if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
                    let l = { instancePath: t + "/last/swipe", schemaPath: "#/properties/last/properties/swipe/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [l] : e.push(l), r++;
                }
                if (typeof i == "number" && (i < 0 || isNaN(i))) {
                    let l = { instancePath: t + "/last/swipe", schemaPath: "#/properties/last/properties/swipe/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [l] : e.push(l), r++;
                }
            }
            if (a.sha256 !== void 0 && p.call(a, "sha256")) {
                let i = a.sha256;
                if (typeof i == "string") {
                    if (!Ts.test(i)) {
                        let l = { instancePath: t + "/last/sha256", schemaPath: "#/$defs/Sha256/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{64}$" }, message: 'must match pattern "^[0-9a-f]{64}$"' };
                        e === null ? e = [l] : e.push(l), r++;
                    }
                }
                else {
                    let l = { instancePath: t + "/last/sha256", schemaPath: "#/$defs/Sha256/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [l] : e.push(l), r++;
                }
            }
        }
        else {
            let i = { instancePath: t + "/last", schemaPath: "#/properties/last/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return ce.errors = e, r === 0; }
ce.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var J = js().default, Ps = new RegExp('^(chat|state\\.[a-z][a-z0-9_]{0,63})\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64}|\\["([^"\\\\]|\\\\.)+"\\])*$', "u");
function oe(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = oe.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.chat === void 0 || !p.call(s, "chat")) {
        let i = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "chat" }, message: "must have required property 'chat'" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.picks === void 0 || !p.call(s, "picks")) {
        let i = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "picks" }, message: "must have required property 'picks'" };
        e === null ? e = [i] : e.push(i), r++;
    }
    for (let i of Object.keys(s))
        if (!(i === "chat" || i === "picks" || i === "namespaces" || i === "locked")) {
            let l = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
            e === null ? e = [l] : e.push(l), r++;
        }
    if (s.chat !== void 0 && p.call(s, "chat")) {
        let i = s.chat;
        if (!(i && typeof i == "object" && !Array.isArray(i))) {
            let l = { instancePath: t + "/chat", schemaPath: "#/properties/chat/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.picks !== void 0 && p.call(s, "picks")) {
        let i = s.picks;
        if (!(i && typeof i == "object" && !Array.isArray(i))) {
            let l = { instancePath: t + "/picks", schemaPath: "#/properties/picks/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.namespaces !== void 0 && p.call(s, "namespaces")) {
        let i = s.namespaces;
        if (i && typeof i == "object" && !Array.isArray(i)) {
            for (let l of Object.keys(i)) {
                let o = r;
                if (typeof l == "string") {
                    if (!M.test(l)) {
                        let n = { instancePath: t + "/namespaces", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: l };
                        e === null ? e = [n] : e.push(n), r++;
                    }
                }
                else {
                    let n = { instancePath: t + "/namespaces", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: l };
                    e === null ? e = [n] : e.push(n), r++;
                }
                var a = o === r;
                if (!a) {
                    let n = { instancePath: t + "/namespaces", schemaPath: "#/properties/namespaces/propertyNames", keyword: "propertyNames", params: { propertyName: l }, message: "property name must be valid" };
                    e === null ? e = [n] : e.push(n), r++;
                }
            }
            for (let l of Object.keys(i)) {
                let o = i[l];
                if (!(o && typeof o == "object" && !Array.isArray(o))) {
                    let n = { instancePath: t + "/namespaces/" + l.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/namespaces/additionalProperties/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [n] : e.push(n), r++;
                }
            }
        }
        else {
            let l = { instancePath: t + "/namespaces", schemaPath: "#/properties/namespaces/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.locked !== void 0 && p.call(s, "locked")) {
        let i = s.locked;
        if (Array.isArray(i)) {
            let l = i.length;
            for (let m = 0; m < l; m++) {
                let u = i[m];
                if (typeof u == "string") {
                    if (!Ps.test(u)) {
                        let c = { instancePath: t + "/locked/" + m, schemaPath: "#/$defs/Path/pattern", keyword: "pattern", params: { pattern: '^(chat|state\\.[a-z][a-z0-9_]{0,63})\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64}|\\["([^"\\\\]|\\\\.)+"\\])*$' }, message: 'must match pattern "^(chat|state\\.[a-z][a-z0-9_]{0,63})\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64}|\\["([^"\\\\]|\\\\.)+"\\])*$"' };
                        e === null ? e = [c] : e.push(c), r++;
                    }
                }
                else {
                    let c = { instancePath: t + "/locked/" + m, schemaPath: "#/$defs/Path/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [c] : e.push(c), r++;
                }
            }
            let o = i.length, n;
            if (o > 1) {
                e: for (; o--;)
                    for (n = o; n--;)
                        if (J(i[o], i[n])) {
                            let m = { instancePath: t + "/locked", schemaPath: "#/properties/locked/uniqueItems", keyword: "uniqueItems", params: { i: o, j: n }, message: "must NOT have duplicate items (items ## " + n + " and " + o + " are identical)" };
                            e === null ? e = [m] : e.push(m), r++;
                            break e;
                        }
            }
        }
        else {
            let l = { instancePath: t + "/locked", schemaPath: "#/properties/locked/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
}
else {
    let i = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [i] : e.push(i), r++;
} return oe.errors = e, r === 0; }
oe.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Cs = { description: "A resolved operation (spec 5.1). `lock` and `unlock` appear in manual commits only (spec 10.4).", type: "object", required: ["op", "var"], properties: { op: { enum: ["set", "unset", "add", "append", "push", "remove", "pop", "shift", "replace", "upsert", "delete", "merge", "patch", "lock", "unlock"] }, var: { $ref: "#/$defs/Path" }, value: !0, with: !0, key: { type: "string", minLength: 1 } }, additionalProperties: !1, allOf: [{ $ref: "#/$defs/OpRules" }, { if: { properties: { op: { const: "add" } } }, then: { properties: { value: { type: "number" } } } }, { if: { properties: { op: { enum: ["append", "delete"] } } }, then: { properties: { value: { type: "string" } } } }, { if: { properties: { op: { const: "upsert" } } }, then: { properties: { value: { type: "object" } } } }, { if: { properties: { op: { const: "patch" } } }, then: { properties: { value: { type: "array" } } } }, { if: { properties: { op: { enum: ["lock", "unlock"] } } }, then: { properties: { var: { $ref: "#/$defs/Path" } } } }] };
function pe(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = pe.evaluated; h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0); let a = r, i = !0, l = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op")) {
    let _ = s.op;
    if (!(_ === "unset" || _ === "pop" || _ === "shift" || _ === "lock" || _ === "unlock")) {
        let E = {};
        e === null ? e = [E] : e.push(E), r++;
    }
} var o = l === r; r = a, e !== null && (a ? e.length = a : e = null); let n; if (o) {
    let _ = r, E = r, R = r, X = r, G = !1, ue = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let ne;
        if ((s.value === void 0 || !p.call(s, "value")) && (ne = "value")) {
            let Ye = {};
            e === null ? e = [Ye] : e.push(Ye), r++;
        }
    }
    var m = ue === r;
    G = G || m;
    let Vs = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let ne;
        if ((s.with === void 0 || !p.call(s, "with")) && (ne = "with")) {
            let Ye = {};
            e === null ? e = [Ye] : e.push(Ye), r++;
        }
    }
    var m = Vs === r;
    if (G = G || m, G)
        r = X, e !== null && (X ? e.length = X : e = null);
    else {
        let ne = {};
        e === null ? e = [ne] : e.push(ne), r++;
    }
    var u = R === r;
    if (u) {
        let ne = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/0/then/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [ne] : e.push(ne), r++;
    }
    else
        r = E, e !== null && (E ? e.length = E : e = null);
    var o = _ === r;
    i = o, n = "then";
}
else {
    let _ = r;
    if (s && typeof s == "object" && !Array.isArray(s) && (s.value === void 0 || !p.call(s, "value"))) {
        let R = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/0/else/required", keyword: "required", params: { missingProperty: "value" }, message: "must have required property 'value'" };
        e === null ? e = [R] : e.push(R), r++;
    }
    var o = _ === r;
    i = o, n = "else";
} if (!i) {
    let _ = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/0/if", keyword: "if", params: { failingKeyword: n }, message: 'must match "' + n + '" schema' };
    e === null ? e = [_] : e.push(_), r++;
} let c = r, f = !0, g = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op") && s.op !== "replace") {
    let _ = {};
    e === null ? e = [_] : e.push(_), r++;
} var y = g === r; r = c, e !== null && (c ? e.length = c : e = null); let w; if (y) {
    let _ = r;
    if (s && typeof s == "object" && !Array.isArray(s) && (s.with === void 0 || !p.call(s, "with"))) {
        let R = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/1/then/required", keyword: "required", params: { missingProperty: "with" }, message: "must have required property 'with'" };
        e === null ? e = [R] : e.push(R), r++;
    }
    var y = _ === r;
    f = y, w = "then";
}
else {
    let _ = r, E = r, R = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let G;
        if ((s.with === void 0 || !p.call(s, "with")) && (G = "with")) {
            let ue = {};
            e === null ? e = [ue] : e.push(ue), r++;
        }
    }
    var D = R === r;
    if (D) {
        let G = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/1/else/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [G] : e.push(G), r++;
    }
    else
        r = E, e !== null && (E ? e.length = E : e = null);
    var y = _ === r;
    f = y, w = "else";
} if (!f) {
    let _ = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/1/if", keyword: "if", params: { failingKeyword: w }, message: 'must match "' + w + '" schema' };
    e === null ? e = [_] : e.push(_), r++;
} let $ = r, z = !0, W = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op")) {
    let _ = r, E = r;
    if (s.op !== "merge") {
        let R = {};
        e === null ? e = [R] : e.push(R), r++;
    }
    var d = E === r;
    if (d) {
        let R = {};
        e === null ? e = [R] : e.push(R), r++;
    }
    else
        r = _, e !== null && (_ ? e.length = _ : e = null);
} var b = W === r; if (r = $, e !== null && ($ ? e.length = $ : e = null), b) {
    let _ = r, E = r, R = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let G;
        if ((s.key === void 0 || !p.call(s, "key")) && (G = "key")) {
            let ue = {};
            e === null ? e = [ue] : e.push(ue), r++;
        }
    }
    var x = R === r;
    if (x) {
        let G = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/2/then/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [G] : e.push(G), r++;
    }
    else
        r = E, e !== null && (E ? e.length = E : e = null);
    var b = _ === r;
    z = b;
} if (!z) {
    let _ = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/2/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [_] : e.push(_), r++;
} let L = r, N = !0, V = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op") && s.op !== "add") {
    let _ = {};
    e === null ? e = [_] : e.push(_), r++;
} var j = V === r; if (r = L, e !== null && (L ? e.length = L : e = null), j) {
    let _ = r;
    if (s && typeof s == "object" && !Array.isArray(s) && s.value !== void 0 && p.call(s, "value") && typeof s.value != "number") {
        let R = { instancePath: t + "/value", schemaPath: "#/allOf/1/then/properties/value/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [R] : e.push(R), r++;
    }
    var j = _ === r;
    if (N = j, N) {
        var I = {};
        I.value = !0, I.op = !0;
    }
} if (!N) {
    let _ = { instancePath: t, schemaPath: "#/allOf/1/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [_] : e.push(_), r++;
} I !== !0 && (I = I || {}, I.op = !0); let B = r, U = !0, te = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op")) {
    let _ = s.op;
    if (!(_ === "append" || _ === "delete")) {
        let E = {};
        e === null ? e = [E] : e.push(E), r++;
    }
} var me = te === r; if (r = B, e !== null && (B ? e.length = B : e = null), me) {
    let _ = r;
    if (s && typeof s == "object" && !Array.isArray(s) && s.value !== void 0 && p.call(s, "value") && typeof s.value != "string") {
        let R = { instancePath: t + "/value", schemaPath: "#/allOf/2/then/properties/value/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [R] : e.push(R), r++;
    }
    var me = _ === r;
    if (U = me, U) {
        var Q = {};
        Q.value = !0, Q.op = !0;
    }
} if (!U) {
    let _ = { instancePath: t, schemaPath: "#/allOf/2/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [_] : e.push(_), r++;
} I !== !0 && Q !== void 0 && (Q === !0 ? I = !0 : (I = I || {}, Object.assign(I, Q))); let ie = r, k = !0, A = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op") && s.op !== "upsert") {
    let _ = {};
    e === null ? e = [_] : e.push(_), r++;
} var T = A === r; if (r = ie, e !== null && (ie ? e.length = ie : e = null), T) {
    let _ = r;
    if (s && typeof s == "object" && !Array.isArray(s) && s.value !== void 0 && p.call(s, "value")) {
        let R = s.value;
        if (!(R && typeof R == "object" && !Array.isArray(R))) {
            let X = { instancePath: t + "/value", schemaPath: "#/allOf/3/then/properties/value/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [X] : e.push(X), r++;
        }
    }
    var T = _ === r;
    if (k = T, k) {
        var Z = {};
        Z.value = !0, Z.op = !0;
    }
} if (!k) {
    let _ = { instancePath: t, schemaPath: "#/allOf/3/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [_] : e.push(_), r++;
} I !== !0 && Z !== void 0 && (Z === !0 ? I = !0 : (I = I || {}, Object.assign(I, Z))); let K = r, F = !0, ms = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op") && s.op !== "patch") {
    let _ = {};
    e === null ? e = [_] : e.push(_), r++;
} var us = ms === r; if (r = K, e !== null && (K ? e.length = K : e = null), us) {
    let _ = r;
    if (s && typeof s == "object" && !Array.isArray(s) && s.value !== void 0 && p.call(s, "value") && !Array.isArray(s.value)) {
        let R = { instancePath: t + "/value", schemaPath: "#/allOf/4/then/properties/value/type", keyword: "type", params: { type: "array" }, message: "must be array" };
        e === null ? e = [R] : e.push(R), r++;
    }
    var us = _ === r;
    if (F = us, F) {
        var H = {};
        H.value = !0, H.op = !0;
    }
} if (!F) {
    let _ = { instancePath: t, schemaPath: "#/allOf/4/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [_] : e.push(_), r++;
} I !== !0 && H !== void 0 && (H === !0 ? I = !0 : (I = I || {}, Object.assign(I, H))); let ae = r, fs = !0, Rs = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op")) {
    let _ = s.op;
    if (!(_ === "lock" || _ === "unlock")) {
        let E = {};
        e === null ? e = [E] : e.push(E), r++;
    }
} var cs = Rs === r; if (r = ae, e !== null && (ae ? e.length = ae : e = null), cs) {
    let _ = r;
    if (s && typeof s == "object" && !Array.isArray(s) && s.var !== void 0 && p.call(s, "var")) {
        let R = s.var;
        if (typeof R == "string") {
            if (!Ps.test(R)) {
                let X = { instancePath: t + "/var", schemaPath: "#/$defs/Path/pattern", keyword: "pattern", params: { pattern: '^(chat|state\\.[a-z][a-z0-9_]{0,63})\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64}|\\["([^"\\\\]|\\\\.)+"\\])*$' }, message: 'must match pattern "^(chat|state\\.[a-z][a-z0-9_]{0,63})\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64}|\\["([^"\\\\]|\\\\.)+"\\])*$"' };
                e === null ? e = [X] : e.push(X), r++;
            }
        }
        else {
            let X = { instancePath: t + "/var", schemaPath: "#/$defs/Path/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [X] : e.push(X), r++;
        }
    }
    var cs = _ === r;
    if (fs = cs, fs) {
        var Xe = {};
        Xe.var = !0, Xe.op = !0;
    }
} if (!fs) {
    let _ = { instancePath: t, schemaPath: "#/allOf/5/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [_] : e.push(_), r++;
} if (I !== !0 && Xe !== void 0 && (Xe === !0 ? I = !0 : (I = I || {}, Object.assign(I, Xe))), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.op === void 0 || !p.call(s, "op")) {
        let _ = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "op" }, message: "must have required property 'op'" };
        e === null ? e = [_] : e.push(_), r++;
    }
    if (s.var === void 0 || !p.call(s, "var")) {
        let _ = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "var" }, message: "must have required property 'var'" };
        e === null ? e = [_] : e.push(_), r++;
    }
    for (let _ of Object.keys(s))
        if (!(_ === "op" || _ === "var" || _ === "value" || _ === "with" || _ === "key")) {
            let E = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: _ }, message: "must NOT have additional properties" };
            e === null ? e = [E] : e.push(E), r++;
        }
    if (s.op !== void 0 && p.call(s, "op")) {
        let _ = s.op;
        if (!(_ === "set" || _ === "unset" || _ === "add" || _ === "append" || _ === "push" || _ === "remove" || _ === "pop" || _ === "shift" || _ === "replace" || _ === "upsert" || _ === "delete" || _ === "merge" || _ === "patch" || _ === "lock" || _ === "unlock")) {
            let E = { instancePath: t + "/op", schemaPath: "#/properties/op/enum", keyword: "enum", params: { allowedValues: Cs.properties.op.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [E] : e.push(E), r++;
        }
    }
    if (s.var !== void 0 && p.call(s, "var")) {
        let _ = s.var;
        if (typeof _ == "string") {
            if (!Ps.test(_)) {
                let E = { instancePath: t + "/var", schemaPath: "#/$defs/Path/pattern", keyword: "pattern", params: { pattern: '^(chat|state\\.[a-z][a-z0-9_]{0,63})\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64}|\\["([^"\\\\]|\\\\.)+"\\])*$' }, message: 'must match pattern "^(chat|state\\.[a-z][a-z0-9_]{0,63})\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64}|\\["([^"\\\\]|\\\\.)+"\\])*$"' };
                e === null ? e = [E] : e.push(E), r++;
            }
        }
        else {
            let E = { instancePath: t + "/var", schemaPath: "#/$defs/Path/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [E] : e.push(E), r++;
        }
    }
    if (s.key !== void 0 && p.call(s, "key")) {
        let _ = s.key;
        if (typeof _ == "string") {
            if (S(_) < 1) {
                let E = { instancePath: t + "/key", schemaPath: "#/properties/key/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [E] : e.push(E), r++;
            }
        }
        else {
            let E = { instancePath: t + "/key", schemaPath: "#/properties/key/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [E] : e.push(E), r++;
        }
    }
}
else {
    let _ = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [_] : e.push(_), r++;
} return pe.errors = e, r === 0; }
pe.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function C(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = C.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), pe(s, { instancePath: t, parentData: q, parentDataProperty: O, rootData: P, dynamicAnchors: v }) || (e = e === null ? pe.errors : e.concat(pe.errors), r = e.length), s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op")) {
    let i = s.op, l = r, o = r;
    if (!(i === "lock" || i === "unlock")) {
        let n = {};
        e === null ? e = [n] : e.push(n), r++;
    }
    var a = o === r;
    if (a) {
        let n = { instancePath: t + "/op", schemaPath: "#/properties/op/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [n] : e.push(n), r++;
    }
    else
        r = l, e !== null && (l ? e.length = l : e = null);
} return C.errors = e, r === 0; }
C.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Bs = { description: "A manual commit (spec 10.2): the user's changes, locks included; `picks` only in a fold (spec 10.3).", type: "object", additionalProperties: !1, required: ["ops"], properties: { ops: { type: "array", items: { $ref: "#/$defs/Op" } }, scope: { enum: ["message", "swipe"], description: "Spec 10.2: absent means swipe." }, picks: { type: "object" } } };
function se(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = se.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.ops === void 0 || !p.call(s, "ops")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "ops" }, message: "must have required property 'ops'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!(a === "ops" || a === "scope" || a === "picks")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.ops !== void 0 && p.call(s, "ops")) {
        let a = s.ops;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                pe(a[l], { instancePath: t + "/ops/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? pe.errors : e.concat(pe.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/ops", schemaPath: "#/properties/ops/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.scope !== void 0 && p.call(s, "scope")) {
        let a = s.scope;
        if (!(a === "message" || a === "swipe")) {
            let i = { instancePath: t + "/scope", schemaPath: "#/properties/scope/enum", keyword: "enum", params: { allowedValues: Bs.properties.scope.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.picks !== void 0 && p.call(s, "picks")) {
        let a = s.picks;
        if (!(a && typeof a == "object" && !Array.isArray(a))) {
            let i = { instancePath: t + "/picks", schemaPath: "#/properties/picks/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return se.errors = e, r === 0; }
se.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function ye(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = ye.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    for (let a of Object.keys(s))
        if (!(a === "base" || a === "seeds" || a === "manual")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.base !== void 0 && p.call(s, "base") && (oe(s.base, { instancePath: t + "/base", parentData: s, parentDataProperty: "base", rootData: P, dynamicAnchors: v }) || (e = e === null ? oe.errors : e.concat(oe.errors), r = e.length)), s.seeds !== void 0 && p.call(s, "seeds")) {
        let a = s.seeds;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                C(a[l], { instancePath: t + "/seeds/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? C.errors : e.concat(C.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/seeds", schemaPath: "#/properties/seeds/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.manual !== void 0 && p.call(s, "manual")) {
        let a = s.manual;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                se(a[l], { instancePath: t + "/manual/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? se.errors : e.concat(se.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/manual", schemaPath: "#/properties/manual/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return ye.errors = e, r === 0; }
ye.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Zs = { type: "object", additionalProperties: !1, required: ["role", "swipes"], properties: { id: { type: "string", minLength: 1 }, role: { enum: ["user", "assistant", "system"] }, greeting: { type: "boolean" }, active: { type: "integer", minimum: 0 }, manual: { description: "The message's manual commits of scope message (spec 10.2, 12.1).", type: "array", items: { allOf: [{ $ref: "#/$defs/ManualCommit" }, { required: ["scope"], properties: { scope: { const: "message" } } }] } }, swipes: { type: "array", minItems: 1, items: { oneOf: [{ $ref: "#/$defs/LogSwipe" }, { type: "null" }] } } } };
function de(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = de.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.ref === void 0 || !p.call(s, "ref")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "ref" }, message: "must have required property 'ref'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.ops === void 0 || !p.call(s, "ops")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "ops" }, message: "must have required property 'ops'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!(a === "ref" || a === "ops")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.ref !== void 0 && p.call(s, "ref")) {
        let a = s.ref;
        if (a && typeof a == "object" && !Array.isArray(a)) {
            if (a.binding === void 0 || !p.call(a, "binding")) {
                let i = { instancePath: t + "/ref", schemaPath: "#/properties/ref/required", keyword: "required", params: { missingProperty: "binding" }, message: "must have required property 'binding'" };
                e === null ? e = [i] : e.push(i), r++;
            }
            if (a.entry === void 0 || !p.call(a, "entry")) {
                let i = { instancePath: t + "/ref", schemaPath: "#/properties/ref/required", keyword: "required", params: { missingProperty: "entry" }, message: "must have required property 'entry'" };
                e === null ? e = [i] : e.push(i), r++;
            }
            for (let i of Object.keys(a))
                if (!(i === "binding" || i === "entry")) {
                    let l = { instancePath: t + "/ref", schemaPath: "#/properties/ref/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
                    e === null ? e = [l] : e.push(l), r++;
                }
            if (a.binding !== void 0 && p.call(a, "binding")) {
                let i = a.binding;
                if (typeof i == "string") {
                    if (S(i) < 1) {
                        let l = { instancePath: t + "/ref/binding", schemaPath: "#/properties/ref/properties/binding/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        e === null ? e = [l] : e.push(l), r++;
                    }
                }
                else {
                    let l = { instancePath: t + "/ref/binding", schemaPath: "#/properties/ref/properties/binding/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [l] : e.push(l), r++;
                }
            }
            if (a.entry !== void 0 && p.call(a, "entry")) {
                let i = a.entry;
                if (typeof i == "string") {
                    if (S(i) < 1) {
                        let l = { instancePath: t + "/ref/entry", schemaPath: "#/properties/ref/properties/entry/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        e === null ? e = [l] : e.push(l), r++;
                    }
                }
                else {
                    let l = { instancePath: t + "/ref/entry", schemaPath: "#/properties/ref/properties/entry/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [l] : e.push(l), r++;
                }
            }
        }
        else {
            let i = { instancePath: t + "/ref", schemaPath: "#/properties/ref/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.ops !== void 0 && p.call(s, "ops")) {
        let a = s.ops;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                C(a[l], { instancePath: t + "/ops/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? C.errors : e.concat(C.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/ops", schemaPath: "#/properties/ops/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return de.errors = e, r === 0; }
de.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function he(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = he.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.capture === void 0 || !p.call(s, "capture")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "capture" }, message: "must have required property 'capture'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.ops === void 0 || !p.call(s, "ops")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "ops" }, message: "must have required property 'ops'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!(a === "capture" || a === "binding" || a === "ops")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.capture !== void 0 && p.call(s, "capture")) {
        let a = s.capture;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/capture", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/capture", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.binding !== void 0 && p.call(s, "binding")) {
        let a = s.binding;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/binding", schemaPath: "#/properties/binding/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/binding", schemaPath: "#/properties/binding/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.ops !== void 0 && p.call(s, "ops")) {
        let a = s.ops;
        if (Array.isArray(a)) {
            if (a.length < 1) {
                let l = { instancePath: t + "/ops", schemaPath: "#/properties/ops/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [l] : e.push(l), r++;
            }
            let i = a.length;
            for (let l = 0; l < i; l++)
                C(a[l], { instancePath: t + "/ops/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? C.errors : e.concat(C.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/ops", schemaPath: "#/properties/ops/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return he.errors = e, r === 0; }
he.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function ge(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = ge.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.capture === void 0 || !p.call(s, "capture")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "capture" }, message: "must have required property 'capture'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.reason === void 0 || !p.call(s, "reason")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "reason" }, message: "must have required property 'reason'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!(a === "capture" || a === "binding" || a === "match" || a === "op" || a === "reason")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.capture !== void 0 && p.call(s, "capture")) {
        let a = s.capture;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/capture", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/capture", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.binding !== void 0 && p.call(s, "binding")) {
        let a = s.binding;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/binding", schemaPath: "#/properties/binding/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/binding", schemaPath: "#/properties/binding/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.match !== void 0 && p.call(s, "match")) {
        let a = s.match;
        if (!(typeof a == "number" && !(a % 1) && !isNaN(a))) {
            let i = { instancePath: t + "/match", schemaPath: "#/properties/match/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [i] : e.push(i), r++;
        }
        if (typeof a == "number" && (a < 0 || isNaN(a))) {
            let i = { instancePath: t + "/match", schemaPath: "#/properties/match/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.op !== void 0 && p.call(s, "op")) {
        let a = s.op;
        if (!(typeof a == "number" && !(a % 1) && !isNaN(a))) {
            let i = { instancePath: t + "/op", schemaPath: "#/properties/op/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [i] : e.push(i), r++;
        }
        if (typeof a == "number" && (a < 0 || isNaN(a))) {
            let i = { instancePath: t + "/op", schemaPath: "#/properties/op/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.reason !== void 0 && p.call(s, "reason")) {
        let a = s.reason;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/reason", schemaPath: "#/properties/reason/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/reason", schemaPath: "#/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return ge.errors = e, r === 0; }
ge.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function be(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = be.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.agent === void 0 || !p.call(s, "agent")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "agent" }, message: "must have required property 'agent'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.ops === void 0 || !p.call(s, "ops")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "ops" }, message: "must have required property 'ops'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!(a === "agent" || a === "phase" || a === "seed" || a === "ops")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.agent !== void 0 && p.call(s, "agent")) {
        let a = s.agent;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/agent", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/agent", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.phase !== void 0 && p.call(s, "phase")) {
        let a = s.phase;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/phase", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/phase", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.seed !== void 0 && p.call(s, "seed") && s.seed !== !0) {
        let a = { instancePath: t + "/seed", schemaPath: "#/properties/seed/const", keyword: "const", params: { allowedValue: !0 }, message: "must be equal to constant" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.ops !== void 0 && p.call(s, "ops")) {
        let a = s.ops;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                C(a[l], { instancePath: t + "/ops/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? C.errors : e.concat(C.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/ops", schemaPath: "#/properties/ops/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return be.errors = e, r === 0; }
be.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function we(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = we.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    for (let a of Object.keys(s))
        if (!(a === "seeds" || a === "lore" || a === "template" || a === "picks" || a === "captures" || a === "capture_errors" || a === "fallbacks" || a === "agents")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.seeds !== void 0 && p.call(s, "seeds")) {
        let a = s.seeds;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                C(a[l], { instancePath: t + "/seeds/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? C.errors : e.concat(C.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/seeds", schemaPath: "#/properties/seeds/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.lore !== void 0 && p.call(s, "lore")) {
        let a = s.lore;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                de(a[l], { instancePath: t + "/lore/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? de.errors : e.concat(de.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/lore", schemaPath: "#/properties/lore/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.template !== void 0 && p.call(s, "template")) {
        let a = s.template;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                C(a[l], { instancePath: t + "/template/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? C.errors : e.concat(C.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/template", schemaPath: "#/properties/template/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.picks !== void 0 && p.call(s, "picks")) {
        let a = s.picks;
        if (!(a && typeof a == "object" && !Array.isArray(a))) {
            let i = { instancePath: t + "/picks", schemaPath: "#/properties/picks/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.captures !== void 0 && p.call(s, "captures")) {
        let a = s.captures;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                he(a[l], { instancePath: t + "/captures/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? he.errors : e.concat(he.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/captures", schemaPath: "#/properties/captures/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.capture_errors !== void 0 && p.call(s, "capture_errors")) {
        let a = s.capture_errors;
        if (Array.isArray(a)) {
            if (a.length < 1) {
                let l = { instancePath: t + "/capture_errors", schemaPath: "#/properties/capture_errors/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [l] : e.push(l), r++;
            }
            let i = a.length;
            for (let l = 0; l < i; l++)
                ge(a[l], { instancePath: t + "/capture_errors/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? ge.errors : e.concat(ge.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/capture_errors", schemaPath: "#/properties/capture_errors/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.fallbacks !== void 0 && p.call(s, "fallbacks")) {
        let a = s.fallbacks;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                C(a[l], { instancePath: t + "/fallbacks/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? C.errors : e.concat(C.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/fallbacks", schemaPath: "#/properties/fallbacks/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.agents !== void 0 && p.call(s, "agents")) {
        let a = s.agents;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                be(a[l], { instancePath: t + "/agents/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? be.errors : e.concat(be.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/agents", schemaPath: "#/properties/agents/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return we.errors = e, r === 0; }
we.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function ke(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = ke.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    for (let a of Object.keys(s))
        if (!(a === "commit" || a === "manual" || a === "sha256")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.commit !== void 0 && p.call(s, "commit") && (we(s.commit, { instancePath: t + "/commit", parentData: s, parentDataProperty: "commit", rootData: P, dynamicAnchors: v }) || (e = e === null ? we.errors : e.concat(we.errors), r = e.length)), s.manual !== void 0 && p.call(s, "manual")) {
        let a = s.manual;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                se(a[l], { instancePath: t + "/manual/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? se.errors : e.concat(se.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/manual", schemaPath: "#/properties/manual/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.sha256 !== void 0 && p.call(s, "sha256")) {
        let a = s.sha256;
        if (typeof a == "string") {
            if (!Ts.test(a)) {
                let i = { instancePath: t + "/sha256", schemaPath: "#/$defs/Sha256/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{64}$" }, message: 'must match pattern "^[0-9a-f]{64}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/sha256", schemaPath: "#/$defs/Sha256/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return ke.errors = e, r === 0; }
ke.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function Pe(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Pe.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.role === void 0 || !p.call(s, "role")) {
        let i = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "role" }, message: "must have required property 'role'" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.swipes === void 0 || !p.call(s, "swipes")) {
        let i = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "swipes" }, message: "must have required property 'swipes'" };
        e === null ? e = [i] : e.push(i), r++;
    }
    for (let i of Object.keys(s))
        if (!(i === "id" || i === "role" || i === "greeting" || i === "active" || i === "manual" || i === "swipes")) {
            let l = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
            e === null ? e = [l] : e.push(l), r++;
        }
    if (s.id !== void 0 && p.call(s, "id")) {
        let i = s.id;
        if (typeof i == "string") {
            if (S(i) < 1) {
                let l = { instancePath: t + "/id", schemaPath: "#/properties/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [l] : e.push(l), r++;
            }
        }
        else {
            let l = { instancePath: t + "/id", schemaPath: "#/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.role !== void 0 && p.call(s, "role")) {
        let i = s.role;
        if (!(i === "user" || i === "assistant" || i === "system")) {
            let l = { instancePath: t + "/role", schemaPath: "#/properties/role/enum", keyword: "enum", params: { allowedValues: Zs.properties.role.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.greeting !== void 0 && p.call(s, "greeting") && typeof s.greeting != "boolean") {
        let i = { instancePath: t + "/greeting", schemaPath: "#/properties/greeting/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.active !== void 0 && p.call(s, "active")) {
        let i = s.active;
        if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
            let l = { instancePath: t + "/active", schemaPath: "#/properties/active/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [l] : e.push(l), r++;
        }
        if (typeof i == "number" && (i < 0 || isNaN(i))) {
            let l = { instancePath: t + "/active", schemaPath: "#/properties/active/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.manual !== void 0 && p.call(s, "manual")) {
        let i = s.manual;
        if (Array.isArray(i)) {
            let l = i.length;
            for (let o = 0; o < l; o++) {
                let n = i[o];
                if (se(n, { instancePath: t + "/manual/" + o, parentData: i, parentDataProperty: o, rootData: P, dynamicAnchors: v }) || (e = e === null ? se.errors : e.concat(se.errors), r = e.length), n && typeof n == "object" && !Array.isArray(n)) {
                    if (n.scope === void 0 || !p.call(n, "scope")) {
                        let m = { instancePath: t + "/manual/" + o, schemaPath: "#/properties/manual/items/allOf/1/required", keyword: "required", params: { missingProperty: "scope" }, message: "must have required property 'scope'" };
                        e === null ? e = [m] : e.push(m), r++;
                    }
                    if (n.scope !== void 0 && p.call(n, "scope") && n.scope !== "message") {
                        let m = { instancePath: t + "/manual/" + o + "/scope", schemaPath: "#/properties/manual/items/allOf/1/properties/scope/const", keyword: "const", params: { allowedValue: "message" }, message: "must be equal to constant" };
                        e === null ? e = [m] : e.push(m), r++;
                    }
                }
            }
        }
        else {
            let l = { instancePath: t + "/manual", schemaPath: "#/properties/manual/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.swipes !== void 0 && p.call(s, "swipes")) {
        let i = s.swipes;
        if (Array.isArray(i)) {
            if (i.length < 1) {
                let o = { instancePath: t + "/swipes", schemaPath: "#/properties/swipes/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [o] : e.push(o), r++;
            }
            let l = i.length;
            for (let o = 0; o < l; o++) {
                let n = i[o], m = r, u = !1, c = null, f = r;
                ke(n, { instancePath: t + "/swipes/" + o, parentData: i, parentDataProperty: o, rootData: P, dynamicAnchors: v }) || (e = e === null ? ke.errors : e.concat(ke.errors), r = e.length);
                var a = f === r;
                a && (u = !0, c = 0);
                let g = r;
                if (n !== null) {
                    let y = { instancePath: t + "/swipes/" + o, schemaPath: "#/properties/swipes/items/oneOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var a = g === r;
                if (a && u ? (u = !1, c = [c, 1]) : a && (u = !0, c = 1), u)
                    r = m, e !== null && (m ? e.length = m : e = null);
                else {
                    let y = { instancePath: t + "/swipes/" + o, schemaPath: "#/properties/swipes/items/oneOf", keyword: "oneOf", params: { passingSchemas: c }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), r++;
                }
            }
        }
        else {
            let l = { instancePath: t + "/swipes", schemaPath: "#/properties/swipes/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
}
else {
    let i = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [i] : e.push(i), r++;
} return Pe.errors = e, r === 0; }
Pe.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function ve(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = ve.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.messages === void 0 || !p.call(s, "messages")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "messages" }, message: "must have required property 'messages'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!(a === "start" || a === "messages")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.start !== void 0 && p.call(s, "start") && (ye(s.start, { instancePath: t + "/start", parentData: s, parentDataProperty: "start", rootData: P, dynamicAnchors: v }) || (e = e === null ? ye.errors : e.concat(ye.errors), r = e.length)), s.messages !== void 0 && p.call(s, "messages")) {
        let a = s.messages;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                Pe(a[l], { instancePath: t + "/messages/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? Pe.errors : e.concat(Pe.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/messages", schemaPath: "#/properties/messages/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return ve.errors = e, r === 0; }
ve.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var zs = new RegExp("^[a-z0-9_-]+\\.[a-z0-9_.-]+$", "u");
function as(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = as.evaluated; h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0); let a = r, i = !0, l = r; if (s && typeof s == "object" && !Array.isArray(s)) {
    let u;
    if ((s.window === void 0 || !p.call(s, "window")) && (u = "window")) {
        let c = {};
        e === null ? e = [c] : e.push(c), r++;
    }
} var o = l === r; if (r = a, e !== null && (a ? e.length = a : e = null), o) {
    let u = r;
    if (s && typeof s == "object" && !Array.isArray(s) && s.level !== void 0 && p.call(s, "level") && s.level !== "S2") {
        let f = { instancePath: t + "/level", schemaPath: "#/then/properties/level/const", keyword: "const", params: { allowedValue: "S2" }, message: "must be equal to constant" };
        e === null ? e = [f] : e.push(f), r++;
    }
    var o = u === r;
    if (i = o, i) {
        var n = {};
        n.level = !0;
    }
} if (!i) {
    let u = { instancePath: t, schemaPath: "#/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [u] : e.push(u), r++;
} if (s && typeof s == "object" && !Array.isArray(s)) {
    if (s.format === void 0 || !p.call(s, "format")) {
        let u = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "format" }, message: "must have required property 'format'" };
        e === null ? e = [u] : e.push(u), r++;
    }
    if (s.version === void 0 || !p.call(s, "version")) {
        let u = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "version" }, message: "must have required property 'version'" };
        e === null ? e = [u] : e.push(u), r++;
    }
    if (s.owners === void 0 || !p.call(s, "owners")) {
        let u = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "owners" }, message: "must have required property 'owners'" };
        e === null ? e = [u] : e.push(u), r++;
    }
    if (s.level === void 0 || !p.call(s, "level")) {
        let u = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "level" }, message: "must have required property 'level'" };
        e === null ? e = [u] : e.push(u), r++;
    }
    if (s.position === void 0 || !p.call(s, "position")) {
        let u = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "position" }, message: "must have required property 'position'" };
        e === null ? e = [u] : e.push(u), r++;
    }
    if (s.head === void 0 || !p.call(s, "head")) {
        let u = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "head" }, message: "must have required property 'head'" };
        e === null ? e = [u] : e.push(u), r++;
    }
    for (let u of Object.keys(s))
        if (!p.call(xs.properties, u)) {
            let c = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: u }, message: "must NOT have additional properties" };
            e === null ? e = [c] : e.push(c), r++;
        }
    if (s.$schema !== void 0 && p.call(s, "$schema") && typeof s.$schema != "string") {
        let u = { instancePath: t + "/$schema", schemaPath: "#/properties/%24schema/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [u] : e.push(u), r++;
    }
    if (s.format !== void 0 && p.call(s, "format") && s.format !== "mors.state") {
        let u = { instancePath: t + "/format", schemaPath: "#/properties/format/const", keyword: "const", params: { allowedValue: "mors.state" }, message: "must be equal to constant" };
        e === null ? e = [u] : e.push(u), r++;
    }
    if (s.version !== void 0 && p.call(s, "version") && s.version !== "0.1") {
        let u = { instancePath: t + "/version", schemaPath: "#/properties/version/const", keyword: "const", params: { allowedValue: "0.1" }, message: "must be equal to constant" };
        e === null ? e = [u] : e.push(u), r++;
    }
    if (s.owners !== void 0 && p.call(s, "owners")) {
        let u = s.owners;
        if (Array.isArray(u)) {
            let c = u.length;
            for (let f = 0; f < c; f++)
                fe(u[f], { instancePath: t + "/owners/" + f, parentData: u, parentDataProperty: f, rootData: P, dynamicAnchors: v }) || (e = e === null ? fe.errors : e.concat(fe.errors), r = e.length);
        }
        else {
            let c = { instancePath: t + "/owners", schemaPath: "#/properties/owners/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [c] : e.push(c), r++;
        }
    }
    if (s.level !== void 0 && p.call(s, "level")) {
        let u = s.level;
        if (!(u === "S0" || u === "S1" || u === "S2")) {
            let c = { instancePath: t + "/level", schemaPath: "#/properties/level/enum", keyword: "enum", params: { allowedValues: xs.properties.level.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [c] : e.push(c), r++;
        }
    }
    if (s.window !== void 0 && p.call(s, "window")) {
        let u = s.window;
        if (!(typeof u == "number" && !(u % 1) && !isNaN(u))) {
            let c = { instancePath: t + "/window", schemaPath: "#/properties/window/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [c] : e.push(c), r++;
        }
        if (typeof u == "number" && (u < 1 || isNaN(u))) {
            let c = { instancePath: t + "/window", schemaPath: "#/properties/window/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
            e === null ? e = [c] : e.push(c), r++;
        }
    }
    if (s.position !== void 0 && p.call(s, "position") && (ce(s.position, { instancePath: t + "/position", parentData: s, parentDataProperty: "position", rootData: P, dynamicAnchors: v }) || (e = e === null ? ce.errors : e.concat(ce.errors), r = e.length)), s.head !== void 0 && p.call(s, "head") && (oe(s.head, { instancePath: t + "/head", parentData: s, parentDataProperty: "head", rootData: P, dynamicAnchors: v }) || (e = e === null ? oe.errors : e.concat(oe.errors), r = e.length)), s.log !== void 0 && p.call(s, "log") && (ve(s.log, { instancePath: t + "/log", parentData: s, parentDataProperty: "log", rootData: P, dynamicAnchors: v }) || (e = e === null ? ve.errors : e.concat(ve.errors), r = e.length)), s.producer !== void 0 && p.call(s, "producer")) {
        let u = s.producer;
        if (u && typeof u == "object" && !Array.isArray(u)) {
            if (u.name === void 0 || !p.call(u, "name")) {
                let c = { instancePath: t + "/producer", schemaPath: "#/properties/producer/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                e === null ? e = [c] : e.push(c), r++;
            }
            for (let c of Object.keys(u))
                if (!(c === "name" || c === "version")) {
                    let f = { instancePath: t + "/producer", schemaPath: "#/properties/producer/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: c }, message: "must NOT have additional properties" };
                    e === null ? e = [f] : e.push(f), r++;
                }
            if (u.name !== void 0 && p.call(u, "name")) {
                let c = u.name;
                if (typeof c == "string") {
                    if (S(c) < 1) {
                        let f = { instancePath: t + "/producer/name", schemaPath: "#/properties/producer/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        e === null ? e = [f] : e.push(f), r++;
                    }
                }
                else {
                    let f = { instancePath: t + "/producer/name", schemaPath: "#/properties/producer/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [f] : e.push(f), r++;
                }
            }
            if (u.version !== void 0 && p.call(u, "version") && typeof u.version != "string") {
                let c = { instancePath: t + "/producer/version", schemaPath: "#/properties/producer/properties/version/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [c] : e.push(c), r++;
            }
        }
        else {
            let c = { instancePath: t + "/producer", schemaPath: "#/properties/producer/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [c] : e.push(c), r++;
        }
    }
    if (s.created !== void 0 && p.call(s, "created") && typeof s.created != "string") {
        let u = { instancePath: t + "/created", schemaPath: "#/properties/created/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [u] : e.push(u), r++;
    }
    if (s.extensions !== void 0 && p.call(s, "extensions")) {
        let u = s.extensions;
        if (u && typeof u == "object" && !Array.isArray(u))
            for (let c of Object.keys(u)) {
                let f = r;
                if (typeof c == "string" && !zs.test(c)) {
                    let g = { instancePath: t + "/extensions", schemaPath: "#/properties/extensions/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z0-9_-]+\\.[a-z0-9_.-]+$" }, message: 'must match pattern "^[a-z0-9_-]+\\.[a-z0-9_.-]+$"', propertyName: c };
                    e === null ? e = [g] : e.push(g), r++;
                }
                var m = f === r;
                if (!m) {
                    let g = { instancePath: t + "/extensions", schemaPath: "#/properties/extensions/propertyNames", keyword: "propertyNames", params: { propertyName: c }, message: "property name must be valid" };
                    e === null ? e = [g] : e.push(g), r++;
                }
            }
        else {
            let c = { instancePath: t + "/extensions", schemaPath: "#/properties/extensions/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [c] : e.push(c), r++;
        }
    }
}
else {
    let u = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [u] : e.push(u), r++;
} return as.errors = e, r === 0; }
as.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var gr = ns, gs = { $schema: "https://json-schema.org/draft/2020-12/schema", $id: "https://mors-rp.org/schemas/preset/0.1/schema.json", title: "MORS Preset 0.1 (draft)", description: "Draft schema. See spec/preset/0.1/spec.md for semantics; the schema checks shape only.", type: "object", required: ["format", "version", "id", "name", "blocks"], additionalProperties: !1, properties: { $schema: { type: "string", description: "The URL of the schema this document follows, for editors and validators; engines ignore it." }, format: { const: "mors.preset" }, version: { const: "0.1" }, id: { type: "string", minLength: 1 }, name: { type: "string", minLength: 1 }, description: { type: "string" }, authors: { type: "array", items: { type: "string" } }, license: { type: "string" }, homepage: { type: "string" }, preset_version: { type: "string" }, requires: { type: "object", additionalProperties: !1, properties: { profiles: { type: "array", uniqueItems: !0, items: { enum: ["core", "logic", "state", "transforms"] } }, state: { $ref: "#/$defs/StateRequirement" }, transforms: { enum: ["portable", "native"] } } }, groups: { type: "array", items: { $ref: "#/$defs/Group" } }, options: { type: "array", items: { $ref: "#/$defs/Option" } }, state_version: { type: "string", description: "The version of the preset's state declarations (MORS State 3.8); opaque." }, variables: { type: "array", items: { $ref: "#/$defs/Variable" } }, uses: { type: "array", items: { $ref: "#/$defs/Dependency" }, description: "Other owners' namespaces the preset reads or writes (MORS State 4.2)." }, migrations: { type: "array", items: { $ref: "#/$defs/Migration" }, description: "Changes from earlier versions of the declarations (MORS State 11)." }, blocks: { type: "array", minItems: 1, items: { $ref: "#/$defs/Block" } }, captures: { type: "array", items: { $ref: "#/$defs/Capture" } }, transforms: { type: "array", items: { $ref: "#/$defs/Transform" } }, sampling: { $ref: "#/$defs/Sampling" }, delivery: { $ref: "#/$defs/Delivery" }, budget: { $ref: "#/$defs/Budget" }, native: { type: "object", propertyNames: { pattern: "^[a-z0-9_.-]+@[^\\s]+$" } }, extensions: { type: "object", propertyNames: { pattern: "^[a-z0-9_-]+\\.[a-z0-9_.-]+$" }, description: 'Anything else, keyed "<vendor>.<name>"; engines MUST preserve unknown extensions on re-export (spec section 12).' } }, $defs: { Id: { type: "string", pattern: "^[a-z][a-z0-9_]{0,63}$" }, Expr: { type: "string", minLength: 1 }, Role: { enum: ["system", "user", "assistant"] }, GenerationType: { enum: ["normal", "continue", "regenerate", "swipe", "impersonate", "quiet"] }, Group: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, parent: { $ref: "#/$defs/Id" }, collapsed: { type: "boolean" } }, required: ["id", "label"] }, Option: { oneOf: [{ $ref: "#/$defs/ChoiceOption" }, { $ref: "#/$defs/ToggleOption" }, { $ref: "#/$defs/TextOption" }, { $ref: "#/$defs/NumberOption" }] }, ChoiceOption: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "choice" }, choices: { type: "array", minItems: 1, items: { type: "object", additionalProperties: !1, properties: { value: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, text: { type: "string" } }, required: ["value", "label"] } }, min: { type: "integer", minimum: 0 }, max: { type: "integer", minimum: 1 }, default: { oneOf: [{ $ref: "#/$defs/Id" }, { type: "array", uniqueItems: !0, items: { $ref: "#/$defs/Id" } }] }, separator: { type: "string" }, display: { enum: ["auto", "radio", "dropdown", "checkboxes", "buttons", "list"] } }, required: ["id", "type", "label", "choices"] }, ToggleOption: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "toggle" }, default: { type: "boolean" } }, required: ["id", "type", "label"] }, TextOption: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "text" }, default: { type: "string" }, multiline: { type: "boolean" }, max_length: { type: "integer", minimum: 1 }, placeholder: { type: "string" } }, required: ["id", "type", "label"] }, NumberOption: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "number" }, default: { type: "number" }, minimum: { type: "number" }, maximum: { type: "number" }, step: { type: "number", exclusiveMinimum: 0 }, integer: { type: "boolean" } }, required: ["id", "type", "label"] }, Variable: { description: "A MORS State variable (State 3.1), with `scope` required in a preset (spec 9.2).", $ref: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/Variable", required: ["name", "scope"] }, Placement: { type: "object", additionalProperties: !1, properties: { position: { enum: ["sequence", "depth"] }, depth: { type: "integer", minimum: 0 }, order: { type: "number" }, role: { $ref: "#/$defs/Role" } }, required: ["position"], if: { properties: { position: { const: "depth" } } }, then: { required: ["depth"] }, else: { not: { required: ["depth"] } } }, PlacementSwitch: { type: "object", additionalProperties: !1, properties: { by: { $ref: "#/$defs/Id" }, cases: { type: "object", minProperties: 1, propertyNames: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, additionalProperties: { $ref: "#/$defs/Placement" } }, default: { $ref: "#/$defs/Placement" } }, required: ["by", "cases"] }, Source: { oneOf: [{ type: "object", additionalProperties: !1, properties: { from: { enum: ["card.description", "card.personality", "card.scenario", "persona.description", "author_note", "memory"] } }, required: ["from"] }, { type: "object", additionalProperties: !1, properties: { from: { const: "examples" }, separator: { type: "string" }, names: { enum: ["none", "group", "always"] } }, required: ["from"] }, { type: "object", additionalProperties: !1, properties: { from: { const: "history" }, names: { enum: ["none", "group", "always"] } }, required: ["from"] }, { type: "object", additionalProperties: !1, properties: { from: { const: "lore" }, anchor: { enum: ["before_character", "after_character", "before_examples", "after_examples", "before_scenario", "after_scenario", "author_note_top", "author_note_bottom", "prompt_top", "prompt_bottom", "before_chat", "named"] }, outlet: { type: "string", minLength: 1 } }, required: ["from", "anchor"], if: { properties: { anchor: { const: "named" } } }, then: { required: ["outlet"] }, else: { not: { required: ["outlet"] } } }, { type: "object", additionalProperties: !1, properties: { from: { const: "channel" }, name: { type: "string", minLength: 1 } }, required: ["from", "name"] }] }, Block: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, title: { type: "string" }, description: { type: "string" }, group: { $ref: "#/$defs/Id" }, role: { $ref: "#/$defs/Role" }, content: { type: "string" }, source: { $ref: "#/$defs/Source" }, placement: { oneOf: [{ $ref: "#/$defs/Placement" }, { $ref: "#/$defs/PlacementSwitch" }] }, when: { $ref: "#/$defs/Expr" }, on: { type: "array", minItems: 1, uniqueItems: !0, items: { $ref: "#/$defs/GenerationType" } }, toggle: { type: "object", additionalProperties: !1, properties: { default: { type: "boolean" }, label: { type: "string" } }, required: ["default"] }, evaluate: { enum: ["early", "normal", "late"] }, override: { enum: ["card.system_prompt", "card.post_history"] }, keep_empty: { type: "boolean" }, starts_reply: { type: "boolean", description: "A prefill that begins the reply: captures and the stored message use its text followed by the model's text (spec 9.4). Default false." } }, required: ["id"], anyOf: [{ required: ["content"] }, { required: ["source"] }], if: { required: ["source"], properties: { source: { properties: { from: { const: "history" } } } } }, then: { not: { required: ["content"] } } }, CaptureOp: { description: "A MORS State capture operation (State 6.1, 6.2): the target may use the state root and bracket segments.", $ref: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/CaptureOp" }, Capture: { description: "A MORS State capture (State 6.1): source, matches and the operations of State 5.1 (spec 9.4).", $ref: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/Capture" }, Transform: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, name: { type: "string" }, description: { type: "string" }, group: { $ref: "#/$defs/Id" }, find: { type: "string", minLength: 1 }, flags: { type: "string", pattern: "^[gimsu]*$", description: "Each flag at most once (spec 10)." }, replace: { type: "string" }, trim: { type: "array", items: { type: "string" } }, inputs: { type: "array", minItems: 1, uniqueItems: !0, items: { enum: ["assistant", "user", "reasoning", "lore"] } }, effects: { type: "array", minItems: 1, uniqueItems: !0, items: { enum: ["display", "prompt", "stored"] } }, depth: { type: "object", additionalProperties: !1, properties: { min: { type: "integer", minimum: 0 }, max: { type: "integer", minimum: 0 } } }, on_edit: { type: "boolean" }, enabled: { type: "boolean" }, when: { $ref: "#/$defs/Expr" }, profile: { enum: ["portable", "native"] } }, required: ["id", "find", "inputs", "effects"] }, Sampling: { type: "object", additionalProperties: !1, properties: { temperature: { type: "number" }, top_p: { type: "number" }, top_k: { type: "number" }, top_a: { type: "number" }, min_p: { type: "number" }, frequency_penalty: { type: "number" }, presence_penalty: { type: "number" }, repetition_penalty: { type: "number" }, reasoning_effort: { enum: ["auto", "min", "low", "medium", "high", "max"] }, bias: { type: "array", description: "Logit bias as text, never token ids (spec 12). The engine maps text to the model's tokens.", items: { type: "object", additionalProperties: !1, properties: { text: { type: "string", minLength: 1 }, value: { type: "number", minimum: -100, maximum: 100 } }, required: ["text", "value"] } }, stop: { type: "array", items: { type: "string" } } } }, Delivery: { type: "object", description: "Hints for the adapter that sends the message list to a model API (spec 12). They never change the canonical message list.", additionalProperties: !1, properties: { merge_system_messages: { type: "boolean" }, names_field: { type: "boolean" } } }, Budget: { type: "object", additionalProperties: !1, properties: { reply_tokens: { type: "integer", minimum: 1 }, context_tokens: { type: "integer", minimum: 1 }, history: { type: "object", additionalProperties: !1, properties: { keep_min_messages: { type: "integer", minimum: 0 } } }, trim_order: { type: "array", uniqueItems: !0, items: { enum: ["history", "examples"] } } } }, Dependency: { description: "A MORS State dependency (State 4.2).", $ref: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/Dependency" }, Migration: { description: "A MORS State migration (State 11.1).", $ref: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/Migration" }, StateRequirement: { description: "The lowest state level the preset supports (spec 9.6, MORS State 8.2): a level, or S2 within a window of N assistant replies.", oneOf: [{ enum: ["S0", "S1", "S2"] }, { type: "object", additionalProperties: !1, required: ["level", "window"], properties: { level: { const: "S2" }, window: { type: "integer", minimum: 1 } } }] } } }, Us = { description: "The lowest state level the preset supports (spec 9.6, MORS State 8.2): a level, or S2 within a window of N assistant replies.", oneOf: [{ enum: ["S0", "S1", "S2"] }, { type: "object", additionalProperties: !1, required: ["level", "window"], properties: { level: { const: "S2" }, window: { type: "integer", minimum: 1 } } }] }, As = { type: "object", additionalProperties: !1, properties: { temperature: { type: "number" }, top_p: { type: "number" }, top_k: { type: "number" }, top_a: { type: "number" }, min_p: { type: "number" }, frequency_penalty: { type: "number" }, presence_penalty: { type: "number" }, repetition_penalty: { type: "number" }, reasoning_effort: { enum: ["auto", "min", "low", "medium", "high", "max"] }, bias: { type: "array", description: "Logit bias as text, never token ids (spec 12). The engine maps text to the model's tokens.", items: { type: "object", additionalProperties: !1, properties: { text: { type: "string", minLength: 1 }, value: { type: "number", minimum: -100, maximum: 100 } }, required: ["text", "value"] } }, stop: { type: "array", items: { type: "string" } } } };
var Fs = { type: "object", additionalProperties: !1, properties: { reply_tokens: { type: "integer", minimum: 1 }, context_tokens: { type: "integer", minimum: 1 }, history: { type: "object", additionalProperties: !1, properties: { keep_min_messages: { type: "integer", minimum: 0 } } }, trim_order: { type: "array", uniqueItems: !0, items: { enum: ["history", "examples"] } } } };
function _e(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = _e.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.id === void 0 || !p.call(s, "id")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.label === void 0 || !p.call(s, "label")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "label" }, message: "must have required property 'label'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!(a === "id" || a === "label" || a === "description" || a === "parent" || a === "collapsed")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.id !== void 0 && p.call(s, "id")) {
        let a = s.id;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.label !== void 0 && p.call(s, "label")) {
        let a = s.label;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/label", schemaPath: "#/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/label", schemaPath: "#/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.description !== void 0 && p.call(s, "description") && typeof s.description != "string") {
        let a = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.parent !== void 0 && p.call(s, "parent")) {
        let a = s.parent;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/parent", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/parent", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.collapsed !== void 0 && p.call(s, "collapsed") && typeof s.collapsed != "boolean") {
        let a = { instancePath: t + "/collapsed", schemaPath: "#/properties/collapsed/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), r++;
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return _e.errors = e, r === 0; }
_e.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Ns = { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "choice" }, choices: { type: "array", minItems: 1, items: { type: "object", additionalProperties: !1, properties: { value: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, text: { type: "string" } }, required: ["value", "label"] } }, min: { type: "integer", minimum: 0 }, max: { type: "integer", minimum: 1 }, default: { oneOf: [{ $ref: "#/$defs/Id" }, { type: "array", uniqueItems: !0, items: { $ref: "#/$defs/Id" } }] }, separator: { type: "string" }, display: { enum: ["auto", "radio", "dropdown", "checkboxes", "buttons", "list"] } }, required: ["id", "type", "label", "choices"] };
function $e(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = $e.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.id === void 0 || !p.call(s, "id")) {
        let i = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.type === void 0 || !p.call(s, "type")) {
        let i = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.label === void 0 || !p.call(s, "label")) {
        let i = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "label" }, message: "must have required property 'label'" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.choices === void 0 || !p.call(s, "choices")) {
        let i = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "choices" }, message: "must have required property 'choices'" };
        e === null ? e = [i] : e.push(i), r++;
    }
    for (let i of Object.keys(s))
        if (!p.call(Ns.properties, i)) {
            let l = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
            e === null ? e = [l] : e.push(l), r++;
        }
    if (s.id !== void 0 && p.call(s, "id")) {
        let i = s.id;
        if (typeof i == "string") {
            if (!M.test(i)) {
                let l = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [l] : e.push(l), r++;
            }
        }
        else {
            let l = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.label !== void 0 && p.call(s, "label")) {
        let i = s.label;
        if (typeof i == "string") {
            if (S(i) < 1) {
                let l = { instancePath: t + "/label", schemaPath: "#/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [l] : e.push(l), r++;
            }
        }
        else {
            let l = { instancePath: t + "/label", schemaPath: "#/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.description !== void 0 && p.call(s, "description") && typeof s.description != "string") {
        let i = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.question !== void 0 && p.call(s, "question") && typeof s.question != "string") {
        let i = { instancePath: t + "/question", schemaPath: "#/properties/question/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.group !== void 0 && p.call(s, "group")) {
        let i = s.group;
        if (typeof i == "string") {
            if (!M.test(i)) {
                let l = { instancePath: t + "/group", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [l] : e.push(l), r++;
            }
        }
        else {
            let l = { instancePath: t + "/group", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.when !== void 0 && p.call(s, "when")) {
        let i = s.when;
        if (typeof i == "string") {
            if (S(i) < 1) {
                let l = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [l] : e.push(l), r++;
            }
        }
        else {
            let l = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.type !== void 0 && p.call(s, "type") && s.type !== "choice") {
        let i = { instancePath: t + "/type", schemaPath: "#/properties/type/const", keyword: "const", params: { allowedValue: "choice" }, message: "must be equal to constant" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.choices !== void 0 && p.call(s, "choices")) {
        let i = s.choices;
        if (Array.isArray(i)) {
            if (i.length < 1) {
                let o = { instancePath: t + "/choices", schemaPath: "#/properties/choices/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [o] : e.push(o), r++;
            }
            let l = i.length;
            for (let o = 0; o < l; o++) {
                let n = i[o];
                if (n && typeof n == "object" && !Array.isArray(n)) {
                    if (n.value === void 0 || !p.call(n, "value")) {
                        let m = { instancePath: t + "/choices/" + o, schemaPath: "#/properties/choices/items/required", keyword: "required", params: { missingProperty: "value" }, message: "must have required property 'value'" };
                        e === null ? e = [m] : e.push(m), r++;
                    }
                    if (n.label === void 0 || !p.call(n, "label")) {
                        let m = { instancePath: t + "/choices/" + o, schemaPath: "#/properties/choices/items/required", keyword: "required", params: { missingProperty: "label" }, message: "must have required property 'label'" };
                        e === null ? e = [m] : e.push(m), r++;
                    }
                    for (let m of Object.keys(n))
                        if (!(m === "value" || m === "label" || m === "description" || m === "text")) {
                            let u = { instancePath: t + "/choices/" + o, schemaPath: "#/properties/choices/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: m }, message: "must NOT have additional properties" };
                            e === null ? e = [u] : e.push(u), r++;
                        }
                    if (n.value !== void 0 && p.call(n, "value")) {
                        let m = n.value;
                        if (typeof m == "string") {
                            if (!M.test(m)) {
                                let u = { instancePath: t + "/choices/" + o + "/value", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                                e === null ? e = [u] : e.push(u), r++;
                            }
                        }
                        else {
                            let u = { instancePath: t + "/choices/" + o + "/value", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [u] : e.push(u), r++;
                        }
                    }
                    if (n.label !== void 0 && p.call(n, "label")) {
                        let m = n.label;
                        if (typeof m == "string") {
                            if (S(m) < 1) {
                                let u = { instancePath: t + "/choices/" + o + "/label", schemaPath: "#/properties/choices/items/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [u] : e.push(u), r++;
                            }
                        }
                        else {
                            let u = { instancePath: t + "/choices/" + o + "/label", schemaPath: "#/properties/choices/items/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [u] : e.push(u), r++;
                        }
                    }
                    if (n.description !== void 0 && p.call(n, "description") && typeof n.description != "string") {
                        let m = { instancePath: t + "/choices/" + o + "/description", schemaPath: "#/properties/choices/items/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        e === null ? e = [m] : e.push(m), r++;
                    }
                    if (n.text !== void 0 && p.call(n, "text") && typeof n.text != "string") {
                        let m = { instancePath: t + "/choices/" + o + "/text", schemaPath: "#/properties/choices/items/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        e === null ? e = [m] : e.push(m), r++;
                    }
                }
                else {
                    let m = { instancePath: t + "/choices/" + o, schemaPath: "#/properties/choices/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let l = { instancePath: t + "/choices", schemaPath: "#/properties/choices/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.min !== void 0 && p.call(s, "min")) {
        let i = s.min;
        if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
            let l = { instancePath: t + "/min", schemaPath: "#/properties/min/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [l] : e.push(l), r++;
        }
        if (typeof i == "number" && (i < 0 || isNaN(i))) {
            let l = { instancePath: t + "/min", schemaPath: "#/properties/min/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.max !== void 0 && p.call(s, "max")) {
        let i = s.max;
        if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
            let l = { instancePath: t + "/max", schemaPath: "#/properties/max/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [l] : e.push(l), r++;
        }
        if (typeof i == "number" && (i < 1 || isNaN(i))) {
            let l = { instancePath: t + "/max", schemaPath: "#/properties/max/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.default !== void 0 && p.call(s, "default")) {
        let i = s.default, l = r, o = !1, n = null, m = r;
        if (typeof i == "string") {
            if (!M.test(i)) {
                let c = { instancePath: t + "/default", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [c] : e.push(c), r++;
            }
        }
        else {
            let c = { instancePath: t + "/default", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [c] : e.push(c), r++;
        }
        var a = m === r;
        a && (o = !0, n = 0);
        let u = r;
        if (Array.isArray(i)) {
            let c = i.length;
            for (let y = 0; y < c; y++) {
                let w = i[y];
                if (typeof w == "string") {
                    if (!M.test(w)) {
                        let D = { instancePath: t + "/default/" + y, schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                        e === null ? e = [D] : e.push(D), r++;
                    }
                }
                else {
                    let D = { instancePath: t + "/default/" + y, schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [D] : e.push(D), r++;
                }
            }
            let f = i.length, g;
            if (f > 1) {
                e: for (; f--;)
                    for (g = f; g--;)
                        if (J(i[f], i[g])) {
                            let y = { instancePath: t + "/default", schemaPath: "#/properties/default/oneOf/1/uniqueItems", keyword: "uniqueItems", params: { i: f, j: g }, message: "must NOT have duplicate items (items ## " + g + " and " + f + " are identical)" };
                            e === null ? e = [y] : e.push(y), r++;
                            break e;
                        }
            }
        }
        else {
            let c = { instancePath: t + "/default", schemaPath: "#/properties/default/oneOf/1/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [c] : e.push(c), r++;
        }
        var a = u === r;
        if (a && o ? (o = !1, n = [n, 1]) : a && (o = !0, n = 1), o)
            r = l, e !== null && (l ? e.length = l : e = null);
        else {
            let c = { instancePath: t + "/default", schemaPath: "#/properties/default/oneOf", keyword: "oneOf", params: { passingSchemas: n }, message: "must match exactly one schema in oneOf" };
            e === null ? e = [c] : e.push(c), r++;
        }
    }
    if (s.separator !== void 0 && p.call(s, "separator") && typeof s.separator != "string") {
        let i = { instancePath: t + "/separator", schemaPath: "#/properties/separator/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.display !== void 0 && p.call(s, "display")) {
        let i = s.display;
        if (!(i === "auto" || i === "radio" || i === "dropdown" || i === "checkboxes" || i === "buttons" || i === "list")) {
            let l = { instancePath: t + "/display", schemaPath: "#/properties/display/enum", keyword: "enum", params: { allowedValues: Ns.properties.display.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
}
else {
    let i = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [i] : e.push(i), r++;
} return $e.errors = e, r === 0; }
$e.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function qe(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = qe.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.id === void 0 || !p.call(s, "id")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.type === void 0 || !p.call(s, "type")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.label === void 0 || !p.call(s, "label")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "label" }, message: "must have required property 'label'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!(a === "id" || a === "label" || a === "description" || a === "question" || a === "group" || a === "when" || a === "type" || a === "default")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.id !== void 0 && p.call(s, "id")) {
        let a = s.id;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.label !== void 0 && p.call(s, "label")) {
        let a = s.label;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/label", schemaPath: "#/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/label", schemaPath: "#/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.description !== void 0 && p.call(s, "description") && typeof s.description != "string") {
        let a = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.question !== void 0 && p.call(s, "question") && typeof s.question != "string") {
        let a = { instancePath: t + "/question", schemaPath: "#/properties/question/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.group !== void 0 && p.call(s, "group")) {
        let a = s.group;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/group", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/group", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.when !== void 0 && p.call(s, "when")) {
        let a = s.when;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.type !== void 0 && p.call(s, "type") && s.type !== "toggle") {
        let a = { instancePath: t + "/type", schemaPath: "#/properties/type/const", keyword: "const", params: { allowedValue: "toggle" }, message: "must be equal to constant" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.default !== void 0 && p.call(s, "default") && typeof s.default != "boolean") {
        let a = { instancePath: t + "/default", schemaPath: "#/properties/default/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), r++;
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return qe.errors = e, r === 0; }
qe.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Ws = { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "text" }, default: { type: "string" }, multiline: { type: "boolean" }, max_length: { type: "integer", minimum: 1 }, placeholder: { type: "string" } }, required: ["id", "type", "label"] };
function Oe(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Oe.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.id === void 0 || !p.call(s, "id")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.type === void 0 || !p.call(s, "type")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.label === void 0 || !p.call(s, "label")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "label" }, message: "must have required property 'label'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!p.call(Ws.properties, a)) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.id !== void 0 && p.call(s, "id")) {
        let a = s.id;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.label !== void 0 && p.call(s, "label")) {
        let a = s.label;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/label", schemaPath: "#/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/label", schemaPath: "#/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.description !== void 0 && p.call(s, "description") && typeof s.description != "string") {
        let a = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.question !== void 0 && p.call(s, "question") && typeof s.question != "string") {
        let a = { instancePath: t + "/question", schemaPath: "#/properties/question/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.group !== void 0 && p.call(s, "group")) {
        let a = s.group;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/group", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/group", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.when !== void 0 && p.call(s, "when")) {
        let a = s.when;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.type !== void 0 && p.call(s, "type") && s.type !== "text") {
        let a = { instancePath: t + "/type", schemaPath: "#/properties/type/const", keyword: "const", params: { allowedValue: "text" }, message: "must be equal to constant" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.default !== void 0 && p.call(s, "default") && typeof s.default != "string") {
        let a = { instancePath: t + "/default", schemaPath: "#/properties/default/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.multiline !== void 0 && p.call(s, "multiline") && typeof s.multiline != "boolean") {
        let a = { instancePath: t + "/multiline", schemaPath: "#/properties/multiline/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.max_length !== void 0 && p.call(s, "max_length")) {
        let a = s.max_length;
        if (!(typeof a == "number" && !(a % 1) && !isNaN(a))) {
            let i = { instancePath: t + "/max_length", schemaPath: "#/properties/max_length/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [i] : e.push(i), r++;
        }
        if (typeof a == "number" && (a < 1 || isNaN(a))) {
            let i = { instancePath: t + "/max_length", schemaPath: "#/properties/max_length/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.placeholder !== void 0 && p.call(s, "placeholder") && typeof s.placeholder != "string") {
        let a = { instancePath: t + "/placeholder", schemaPath: "#/properties/placeholder/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return Oe.errors = e, r === 0; }
Oe.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Hs = { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "number" }, default: { type: "number" }, minimum: { type: "number" }, maximum: { type: "number" }, step: { type: "number", exclusiveMinimum: 0 }, integer: { type: "boolean" } }, required: ["id", "type", "label"] };
function je(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = je.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.id === void 0 || !p.call(s, "id")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.type === void 0 || !p.call(s, "type")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.label === void 0 || !p.call(s, "label")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "label" }, message: "must have required property 'label'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!p.call(Hs.properties, a)) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.id !== void 0 && p.call(s, "id")) {
        let a = s.id;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.label !== void 0 && p.call(s, "label")) {
        let a = s.label;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/label", schemaPath: "#/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/label", schemaPath: "#/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.description !== void 0 && p.call(s, "description") && typeof s.description != "string") {
        let a = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.question !== void 0 && p.call(s, "question") && typeof s.question != "string") {
        let a = { instancePath: t + "/question", schemaPath: "#/properties/question/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.group !== void 0 && p.call(s, "group")) {
        let a = s.group;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/group", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/group", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.when !== void 0 && p.call(s, "when")) {
        let a = s.when;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.type !== void 0 && p.call(s, "type") && s.type !== "number") {
        let a = { instancePath: t + "/type", schemaPath: "#/properties/type/const", keyword: "const", params: { allowedValue: "number" }, message: "must be equal to constant" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.default !== void 0 && p.call(s, "default") && typeof s.default != "number") {
        let a = { instancePath: t + "/default", schemaPath: "#/properties/default/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.minimum !== void 0 && p.call(s, "minimum") && typeof s.minimum != "number") {
        let a = { instancePath: t + "/minimum", schemaPath: "#/properties/minimum/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.maximum !== void 0 && p.call(s, "maximum") && typeof s.maximum != "number") {
        let a = { instancePath: t + "/maximum", schemaPath: "#/properties/maximum/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.step !== void 0 && p.call(s, "step")) {
        let a = s.step;
        if (typeof a == "number") {
            if (a <= 0 || isNaN(a)) {
                let i = { instancePath: t + "/step", schemaPath: "#/properties/step/exclusiveMinimum", keyword: "exclusiveMinimum", params: { comparison: ">", limit: 0 }, message: "must be > 0" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/step", schemaPath: "#/properties/step/type", keyword: "type", params: { type: "number" }, message: "must be number" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.integer !== void 0 && p.call(s, "integer") && typeof s.integer != "boolean") {
        let a = { instancePath: t + "/integer", schemaPath: "#/properties/integer/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), r++;
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return je.errors = e, r === 0; }
je.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function xe(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = xe.evaluated; h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0); let a = r, i = !1, l = null, o = r; $e(s, { instancePath: t, parentData: q, parentDataProperty: O, rootData: P, dynamicAnchors: v }) || (e = e === null ? $e.errors : e.concat($e.errors), r = e.length); var u = o === r; if (u) {
    i = !0, l = 0;
    var n = !0;
} let m = r; qe(s, { instancePath: t, parentData: q, parentDataProperty: O, rootData: P, dynamicAnchors: v }) || (e = e === null ? qe.errors : e.concat(qe.errors), r = e.length); var u = m === r; if (u && i)
    i = !1, l = [l, 1];
else {
    u && (i = !0, l = 1, n !== !0 && (n = !0));
    let c = r;
    Oe(s, { instancePath: t, parentData: q, parentDataProperty: O, rootData: P, dynamicAnchors: v }) || (e = e === null ? Oe.errors : e.concat(Oe.errors), r = e.length);
    var u = c === r;
    if (u && i)
        i = !1, l = [l, 2];
    else {
        u && (i = !0, l = 2, n !== !0 && (n = !0));
        let g = r;
        je(s, { instancePath: t, parentData: q, parentDataProperty: O, rootData: P, dynamicAnchors: v }) || (e = e === null ? je.errors : e.concat(je.errors), r = e.length);
        var u = g === r;
        u && i ? (i = !1, l = [l, 3]) : u && (i = !0, l = 3, n !== !0 && (n = !0));
    }
} if (i)
    r = a, e !== null && (a ? e.length = a : e = null);
else {
    let c = { instancePath: t, schemaPath: "#/oneOf", keyword: "oneOf", params: { passingSchemas: l }, message: "must match exactly one schema in oneOf" };
    e === null ? e = [c] : e.push(c), r++;
} return xe.errors = e, h.props = n, r === 0; }
xe.evaluated = { dynamicProps: !0, dynamicItems: !1 };
var Ls = { description: "A State variable (spec 3.1). A MORS Preset 0.1 variable is one; the Preset schema keeps `scope` required.", $ref: "#/$defs/TypeMembers", required: ["name"], properties: { name: { $ref: "#/$defs/Id" }, scope: { enum: ["chat", "turn", "global"] }, writers: { type: "array", uniqueItems: !0, items: { $ref: "#/$defs/Writer" } }, fallback: !0, instructions: { type: "string", description: "How the model should report the value (spec 3.9)." }, examples: { type: "array", items: { type: "string" }, description: "Sample reports (spec 3.9)." } }, unevaluatedProperties: !1 };
var bs = { description: "The members of a value type (spec 3.1). Not closed by itself: ValueType and Variable close it.", type: "object", properties: { type: { enum: ["text", "number", "bool", "list", "map", "any"] }, default: !0, description: { type: "string" }, min: { type: "number" }, max: { type: "number", description: "A number's upper bound, or a list's largest item count (spec 3.2)." }, integer: { type: "boolean" }, max_step: { type: "number", exclusiveMinimum: 0 }, enum: { type: "array", minItems: 1, uniqueItems: !0, items: { type: "string" } }, ordered: { type: "boolean" }, ignore_case: { type: "boolean" }, max_length: { type: "integer", minimum: 0 }, labels: { type: "array", items: { $ref: "#/$defs/Label" } }, items: { $ref: "#/$defs/ValueType" }, when_full: { enum: ["drop_oldest", "ignore_new"] }, unique: { type: "boolean" }, key: { $ref: "#/$defs/Key" }, keys: { enum: ["exact", "lower"] }, aliases: { type: "object", additionalProperties: { type: "string" } }, names: { description: "Map: the story's writers reach a key by its names (spec 5.5).", type: "object", additionalProperties: !1, properties: { nicknames: { type: "string", pattern: "^[A-Za-z0-9_]{1,64}$" } } }, fields: { type: "object", propertyNames: { pattern: "^[A-Za-z0-9_]{1,64}$" }, additionalProperties: { $ref: "#/$defs/ValueType" } }, values: { $ref: "#/$defs/ValueType" }, display: { $ref: "#/$defs/Display" } } };
var Gs = { type: "object", additionalProperties: !1, description: "Advisory hints for a status panel (spec 13). Plain text only.", properties: { label: { type: "string" }, hidden: { type: "boolean" }, order: { type: "number" }, group: { type: "string" }, widget: { enum: ["meter", "number", "text", "badge", "flag", "list", "table", "clock"] }, unit: { type: "string" }, color: { type: "string", pattern: "^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$" }, editable: { type: "boolean" } } };
var es = { validate: re };
function Y(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Y.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), !es.validate(s, { instancePath: t, parentData: q, parentDataProperty: O, rootData: P, dynamicAnchors: v }))
    e = e === null ? es.validate.errors : e.concat(es.validate.errors), r = e.length;
else
    var a = es.validate.evaluated.props, i = es.validate.evaluated.items; if (s && typeof s == "object" && !Array.isArray(s) && a !== !0) {
    for (let l of Object.keys(s))
        if (!a || !a[l]) {
            let o = { instancePath: t, schemaPath: "#/unevaluatedProperties", keyword: "unevaluatedProperties", params: { unevaluatedProperty: l }, message: "must NOT have unevaluated properties" };
            e === null ? e = [o] : e.push(o), r++;
        }
} return Y.errors = e, h.items = i, r === 0; }
Y.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !0 };
var ws = new RegExp("^[A-Za-z0-9_]{1,64}$", "u"), Js = new RegExp("^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$", "u");
function re(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = re.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.type !== void 0 && p.call(s, "type")) {
        let i = s.type;
        if (!(i === "text" || i === "number" || i === "bool" || i === "list" || i === "map" || i === "any")) {
            let l = { instancePath: t + "/type", schemaPath: "#/properties/type/enum", keyword: "enum", params: { allowedValues: bs.properties.type.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.description !== void 0 && p.call(s, "description") && typeof s.description != "string") {
        let i = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.min !== void 0 && p.call(s, "min") && typeof s.min != "number") {
        let i = { instancePath: t + "/min", schemaPath: "#/properties/min/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.max !== void 0 && p.call(s, "max") && typeof s.max != "number") {
        let i = { instancePath: t + "/max", schemaPath: "#/properties/max/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.integer !== void 0 && p.call(s, "integer") && typeof s.integer != "boolean") {
        let i = { instancePath: t + "/integer", schemaPath: "#/properties/integer/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.max_step !== void 0 && p.call(s, "max_step")) {
        let i = s.max_step;
        if (typeof i == "number") {
            if (i <= 0 || isNaN(i)) {
                let l = { instancePath: t + "/max_step", schemaPath: "#/properties/max_step/exclusiveMinimum", keyword: "exclusiveMinimum", params: { comparison: ">", limit: 0 }, message: "must be > 0" };
                e === null ? e = [l] : e.push(l), r++;
            }
        }
        else {
            let l = { instancePath: t + "/max_step", schemaPath: "#/properties/max_step/type", keyword: "type", params: { type: "number" }, message: "must be number" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.enum !== void 0 && p.call(s, "enum")) {
        let i = s.enum;
        if (Array.isArray(i)) {
            if (i.length < 1) {
                let m = { instancePath: t + "/enum", schemaPath: "#/properties/enum/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [m] : e.push(m), r++;
            }
            let l = i.length;
            for (let m = 0; m < l; m++)
                if (typeof i[m] != "string") {
                    let u = { instancePath: t + "/enum/" + m, schemaPath: "#/properties/enum/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [u] : e.push(u), r++;
                }
            let o = i.length, n;
            if (o > 1) {
                let m = {};
                for (; o--;) {
                    let u = i[o];
                    if (typeof u == "string") {
                        if (typeof m[u] == "number") {
                            n = m[u];
                            let c = { instancePath: t + "/enum", schemaPath: "#/properties/enum/uniqueItems", keyword: "uniqueItems", params: { i: o, j: n }, message: "must NOT have duplicate items (items ## " + n + " and " + o + " are identical)" };
                            e === null ? e = [c] : e.push(c), r++;
                            break;
                        }
                        m[u] = o;
                    }
                }
            }
        }
        else {
            let l = { instancePath: t + "/enum", schemaPath: "#/properties/enum/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.ordered !== void 0 && p.call(s, "ordered") && typeof s.ordered != "boolean") {
        let i = { instancePath: t + "/ordered", schemaPath: "#/properties/ordered/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.ignore_case !== void 0 && p.call(s, "ignore_case") && typeof s.ignore_case != "boolean") {
        let i = { instancePath: t + "/ignore_case", schemaPath: "#/properties/ignore_case/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.max_length !== void 0 && p.call(s, "max_length")) {
        let i = s.max_length;
        if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
            let l = { instancePath: t + "/max_length", schemaPath: "#/properties/max_length/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [l] : e.push(l), r++;
        }
        if (typeof i == "number" && (i < 0 || isNaN(i))) {
            let l = { instancePath: t + "/max_length", schemaPath: "#/properties/max_length/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.labels !== void 0 && p.call(s, "labels")) {
        let i = s.labels;
        if (Array.isArray(i)) {
            let l = i.length;
            for (let o = 0; o < l; o++) {
                let n = i[o];
                if (n && typeof n == "object" && !Array.isArray(n)) {
                    if (n.label === void 0 || !p.call(n, "label")) {
                        let m = { instancePath: t + "/labels/" + o, schemaPath: "#/$defs/Label/required", keyword: "required", params: { missingProperty: "label" }, message: "must have required property 'label'" };
                        e === null ? e = [m] : e.push(m), r++;
                    }
                    for (let m of Object.keys(n))
                        if (!(m === "label" || m === "value" || m === "min" || m === "max")) {
                            let u = { instancePath: t + "/labels/" + o, schemaPath: "#/$defs/Label/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: m }, message: "must NOT have additional properties" };
                            e === null ? e = [u] : e.push(u), r++;
                        }
                    if (n.label !== void 0 && p.call(n, "label")) {
                        let m = n.label;
                        if (typeof m == "string") {
                            if (S(m) < 1) {
                                let u = { instancePath: t + "/labels/" + o + "/label", schemaPath: "#/$defs/Label/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [u] : e.push(u), r++;
                            }
                        }
                        else {
                            let u = { instancePath: t + "/labels/" + o + "/label", schemaPath: "#/$defs/Label/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [u] : e.push(u), r++;
                        }
                    }
                    if (n.value !== void 0 && p.call(n, "value") && typeof n.value != "string") {
                        let m = { instancePath: t + "/labels/" + o + "/value", schemaPath: "#/$defs/Label/properties/value/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        e === null ? e = [m] : e.push(m), r++;
                    }
                    if (n.min !== void 0 && p.call(n, "min") && typeof n.min != "number") {
                        let m = { instancePath: t + "/labels/" + o + "/min", schemaPath: "#/$defs/Label/properties/min/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                        e === null ? e = [m] : e.push(m), r++;
                    }
                    if (n.max !== void 0 && p.call(n, "max") && typeof n.max != "number") {
                        let m = { instancePath: t + "/labels/" + o + "/max", schemaPath: "#/$defs/Label/properties/max/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                        e === null ? e = [m] : e.push(m), r++;
                    }
                }
                else {
                    let m = { instancePath: t + "/labels/" + o, schemaPath: "#/$defs/Label/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let l = { instancePath: t + "/labels", schemaPath: "#/properties/labels/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.items !== void 0 && p.call(s, "items") && (Y(s.items, { instancePath: t + "/items", parentData: s, parentDataProperty: "items", rootData: P, dynamicAnchors: v }) || (e = e === null ? Y.errors : e.concat(Y.errors), r = e.length)), s.when_full !== void 0 && p.call(s, "when_full")) {
        let i = s.when_full;
        if (!(i === "drop_oldest" || i === "ignore_new")) {
            let l = { instancePath: t + "/when_full", schemaPath: "#/properties/when_full/enum", keyword: "enum", params: { allowedValues: bs.properties.when_full.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.unique !== void 0 && p.call(s, "unique") && typeof s.unique != "boolean") {
        let i = { instancePath: t + "/unique", schemaPath: "#/properties/unique/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.key !== void 0 && p.call(s, "key")) {
        let i = s.key;
        if (typeof i == "string") {
            if (!ws.test(i)) {
                let l = { instancePath: t + "/key", schemaPath: "#/$defs/Key/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_]{1,64}$" }, message: 'must match pattern "^[A-Za-z0-9_]{1,64}$"' };
                e === null ? e = [l] : e.push(l), r++;
            }
        }
        else {
            let l = { instancePath: t + "/key", schemaPath: "#/$defs/Key/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.keys !== void 0 && p.call(s, "keys")) {
        let i = s.keys;
        if (!(i === "exact" || i === "lower")) {
            let l = { instancePath: t + "/keys", schemaPath: "#/properties/keys/enum", keyword: "enum", params: { allowedValues: bs.properties.keys.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.aliases !== void 0 && p.call(s, "aliases")) {
        let i = s.aliases;
        if (i && typeof i == "object" && !Array.isArray(i)) {
            for (let l of Object.keys(i))
                if (typeof i[l] != "string") {
                    let o = { instancePath: t + "/aliases/" + l.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/aliases/additionalProperties/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [o] : e.push(o), r++;
                }
        }
        else {
            let l = { instancePath: t + "/aliases", schemaPath: "#/properties/aliases/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.names !== void 0 && p.call(s, "names")) {
        let i = s.names;
        if (i && typeof i == "object" && !Array.isArray(i)) {
            for (let l of Object.keys(i))
                if (l !== "nicknames") {
                    let o = { instancePath: t + "/names", schemaPath: "#/properties/names/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: l }, message: "must NOT have additional properties" };
                    e === null ? e = [o] : e.push(o), r++;
                }
            if (i.nicknames !== void 0 && p.call(i, "nicknames")) {
                let l = i.nicknames;
                if (typeof l == "string") {
                    if (!ws.test(l)) {
                        let o = { instancePath: t + "/names/nicknames", schemaPath: "#/properties/names/properties/nicknames/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_]{1,64}$" }, message: 'must match pattern "^[A-Za-z0-9_]{1,64}$"' };
                        e === null ? e = [o] : e.push(o), r++;
                    }
                }
                else {
                    let o = { instancePath: t + "/names/nicknames", schemaPath: "#/properties/names/properties/nicknames/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [o] : e.push(o), r++;
                }
            }
        }
        else {
            let l = { instancePath: t + "/names", schemaPath: "#/properties/names/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.fields !== void 0 && p.call(s, "fields")) {
        let i = s.fields;
        if (i && typeof i == "object" && !Array.isArray(i)) {
            for (let l of Object.keys(i)) {
                let o = r;
                if (typeof l == "string" && !ws.test(l)) {
                    let n = { instancePath: t + "/fields", schemaPath: "#/properties/fields/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_]{1,64}$" }, message: 'must match pattern "^[A-Za-z0-9_]{1,64}$"', propertyName: l };
                    e === null ? e = [n] : e.push(n), r++;
                }
                var a = o === r;
                if (!a) {
                    let n = { instancePath: t + "/fields", schemaPath: "#/properties/fields/propertyNames", keyword: "propertyNames", params: { propertyName: l }, message: "property name must be valid" };
                    e === null ? e = [n] : e.push(n), r++;
                }
            }
            for (let l of Object.keys(i))
                Y(i[l], { instancePath: t + "/fields/" + l.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: i, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? Y.errors : e.concat(Y.errors), r = e.length);
        }
        else {
            let l = { instancePath: t + "/fields", schemaPath: "#/properties/fields/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.values !== void 0 && p.call(s, "values") && (Y(s.values, { instancePath: t + "/values", parentData: s, parentDataProperty: "values", rootData: P, dynamicAnchors: v }) || (e = e === null ? Y.errors : e.concat(Y.errors), r = e.length)), s.display !== void 0 && p.call(s, "display")) {
        let i = s.display;
        if (i && typeof i == "object" && !Array.isArray(i)) {
            for (let l of Object.keys(i))
                if (!(l === "label" || l === "hidden" || l === "order" || l === "group" || l === "widget" || l === "unit" || l === "color" || l === "editable")) {
                    let o = { instancePath: t + "/display", schemaPath: "#/$defs/Display/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: l }, message: "must NOT have additional properties" };
                    e === null ? e = [o] : e.push(o), r++;
                }
            if (i.label !== void 0 && p.call(i, "label") && typeof i.label != "string") {
                let l = { instancePath: t + "/display/label", schemaPath: "#/$defs/Display/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [l] : e.push(l), r++;
            }
            if (i.hidden !== void 0 && p.call(i, "hidden") && typeof i.hidden != "boolean") {
                let l = { instancePath: t + "/display/hidden", schemaPath: "#/$defs/Display/properties/hidden/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [l] : e.push(l), r++;
            }
            if (i.order !== void 0 && p.call(i, "order") && typeof i.order != "number") {
                let l = { instancePath: t + "/display/order", schemaPath: "#/$defs/Display/properties/order/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [l] : e.push(l), r++;
            }
            if (i.group !== void 0 && p.call(i, "group") && typeof i.group != "string") {
                let l = { instancePath: t + "/display/group", schemaPath: "#/$defs/Display/properties/group/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [l] : e.push(l), r++;
            }
            if (i.widget !== void 0 && p.call(i, "widget")) {
                let l = i.widget;
                if (!(l === "meter" || l === "number" || l === "text" || l === "badge" || l === "flag" || l === "list" || l === "table" || l === "clock")) {
                    let o = { instancePath: t + "/display/widget", schemaPath: "#/$defs/Display/properties/widget/enum", keyword: "enum", params: { allowedValues: Gs.properties.widget.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [o] : e.push(o), r++;
                }
            }
            if (i.unit !== void 0 && p.call(i, "unit") && typeof i.unit != "string") {
                let l = { instancePath: t + "/display/unit", schemaPath: "#/$defs/Display/properties/unit/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [l] : e.push(l), r++;
            }
            if (i.color !== void 0 && p.call(i, "color")) {
                let l = i.color;
                if (typeof l == "string") {
                    if (!Js.test(l)) {
                        let o = { instancePath: t + "/display/color", schemaPath: "#/$defs/Display/properties/color/pattern", keyword: "pattern", params: { pattern: "^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$" }, message: 'must match pattern "^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$"' };
                        e === null ? e = [o] : e.push(o), r++;
                    }
                }
                else {
                    let o = { instancePath: t + "/display/color", schemaPath: "#/$defs/Display/properties/color/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [o] : e.push(o), r++;
                }
            }
            if (i.editable !== void 0 && p.call(i, "editable") && typeof i.editable != "boolean") {
                let l = { instancePath: t + "/display/editable", schemaPath: "#/$defs/Display/properties/editable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [l] : e.push(l), r++;
            }
        }
        else {
            let l = { instancePath: t + "/display", schemaPath: "#/$defs/Display/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
}
else {
    let i = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [i] : e.push(i), r++;
} return re.errors = e, r === 0; }
re.evaluated = { props: { type: !0, default: !0, description: !0, min: !0, max: !0, integer: !0, max_step: !0, enum: !0, ordered: !0, ignore_case: !0, max_length: !0, labels: !0, items: !0, when_full: !0, unique: !0, key: !0, keys: !0, aliases: !0, names: !0, fields: !0, values: !0, display: !0 }, dynamicProps: !1, dynamicItems: !1 };
var Ds = new RegExp("^(preset|lore|agents|lore:[a-z][a-z0-9_]{0,63}|agent:[a-z][a-z0-9_]{0,63})$", "u");
function Ae(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Ae.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), re(s, { instancePath: t, parentData: q, parentDataProperty: O, rootData: P, dynamicAnchors: v }) || (e = e === null ? re.errors : e.concat(re.errors), r = e.length), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.name === void 0 || !p.call(s, "name")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.name !== void 0 && p.call(s, "name")) {
        let a = s.name;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/name", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/name", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.scope !== void 0 && p.call(s, "scope")) {
        let a = s.scope;
        if (!(a === "chat" || a === "turn" || a === "global")) {
            let i = { instancePath: t + "/scope", schemaPath: "#/properties/scope/enum", keyword: "enum", params: { allowedValues: Ls.properties.scope.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.writers !== void 0 && p.call(s, "writers")) {
        let a = s.writers;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let n = 0; n < i; n++) {
                let m = a[n];
                if (typeof m == "string") {
                    if (!Ds.test(m)) {
                        let u = { instancePath: t + "/writers/" + n, schemaPath: "#/$defs/Writer/pattern", keyword: "pattern", params: { pattern: "^(preset|lore|agents|lore:[a-z][a-z0-9_]{0,63}|agent:[a-z][a-z0-9_]{0,63})$" }, message: 'must match pattern "^(preset|lore|agents|lore:[a-z][a-z0-9_]{0,63}|agent:[a-z][a-z0-9_]{0,63})$"' };
                        e === null ? e = [u] : e.push(u), r++;
                    }
                }
                else {
                    let u = { instancePath: t + "/writers/" + n, schemaPath: "#/$defs/Writer/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [u] : e.push(u), r++;
                }
            }
            let l = a.length, o;
            if (l > 1) {
                e: for (; l--;)
                    for (o = l; o--;)
                        if (J(a[l], a[o])) {
                            let n = { instancePath: t + "/writers", schemaPath: "#/properties/writers/uniqueItems", keyword: "uniqueItems", params: { i: l, j: o }, message: "must NOT have duplicate items (items ## " + o + " and " + l + " are identical)" };
                            e === null ? e = [n] : e.push(n), r++;
                            break e;
                        }
            }
        }
        else {
            let i = { instancePath: t + "/writers", schemaPath: "#/properties/writers/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.instructions !== void 0 && p.call(s, "instructions") && typeof s.instructions != "string") {
        let a = { instancePath: t + "/instructions", schemaPath: "#/properties/instructions/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.examples !== void 0 && p.call(s, "examples")) {
        let a = s.examples;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                if (typeof a[l] != "string") {
                    let o = { instancePath: t + "/examples/" + l, schemaPath: "#/properties/examples/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [o] : e.push(o), r++;
                }
        }
        else {
            let i = { instancePath: t + "/examples", schemaPath: "#/properties/examples/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    for (let a of Object.keys(s))
        if (a !== "name" && a !== "scope" && a !== "writers" && a !== "fallback" && a !== "instructions" && a !== "examples" && a !== "type" && a !== "default" && a !== "description" && a !== "min" && a !== "max" && a !== "integer" && a !== "max_step" && a !== "enum" && a !== "ordered" && a !== "ignore_case" && a !== "max_length" && a !== "labels" && a !== "items" && a !== "when_full" && a !== "unique" && a !== "key" && a !== "keys" && a !== "aliases" && a !== "names" && a !== "fields" && a !== "values" && a !== "display") {
            let i = { instancePath: t, schemaPath: "#/unevaluatedProperties", keyword: "unevaluatedProperties", params: { unevaluatedProperty: a }, message: "must NOT have unevaluated properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
} return Ae.errors = e, r === 0; }
Ae.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function Ne(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Ne.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), Ae(s, { instancePath: t, parentData: q, parentDataProperty: O, rootData: P, dynamicAnchors: v }) || (e = e === null ? Ae.errors : e.concat(Ae.errors), r = e.length), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.name === void 0 || !p.call(s, "name")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.scope === void 0 || !p.call(s, "scope")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "scope" }, message: "must have required property 'scope'" };
        e === null ? e = [a] : e.push(a), r++;
    }
} return Ne.errors = e, r === 0; }
Ne.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function Se(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Se.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.namespace === void 0 || !p.call(s, "namespace")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "namespace" }, message: "must have required property 'namespace'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!(a === "namespace" || a === "variables" || a === "optional")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.namespace !== void 0 && p.call(s, "namespace")) {
        let a = s.namespace;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/namespace", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/namespace", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.variables !== void 0 && p.call(s, "variables")) {
        let a = s.variables;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let n = 0; n < i; n++) {
                let m = a[n];
                if (typeof m == "string") {
                    if (!M.test(m)) {
                        let u = { instancePath: t + "/variables/" + n, schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                        e === null ? e = [u] : e.push(u), r++;
                    }
                }
                else {
                    let u = { instancePath: t + "/variables/" + n, schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [u] : e.push(u), r++;
                }
            }
            let l = a.length, o;
            if (l > 1) {
                e: for (; l--;)
                    for (o = l; o--;)
                        if (J(a[l], a[o])) {
                            let n = { instancePath: t + "/variables", schemaPath: "#/properties/variables/uniqueItems", keyword: "uniqueItems", params: { i: l, j: o }, message: "must NOT have duplicate items (items ## " + o + " and " + l + " are identical)" };
                            e === null ? e = [n] : e.push(n), r++;
                            break e;
                        }
            }
        }
        else {
            let i = { instancePath: t + "/variables", schemaPath: "#/properties/variables/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.optional !== void 0 && p.call(s, "optional") && typeof s.optional != "boolean") {
        let a = { instancePath: t + "/optional", schemaPath: "#/properties/optional/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), r++;
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return Se.errors = e, r === 0; }
Se.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Es = { type: "object", additionalProperties: !1, required: ["version", "op", "var"], properties: { version: { type: "string" }, op: { enum: ["rename", "drop", "map"] }, var: { $ref: "#/$defs/Id" }, to: { $ref: "#/$defs/Id" }, values: { type: "object", minProperties: 1 } }, allOf: [{ if: { properties: { op: { const: "rename" } } }, then: { required: ["to"], not: { required: ["values"] } } }, { if: { properties: { op: { const: "map" } } }, then: { required: ["values"], not: { required: ["to"] } } }, { if: { properties: { op: { const: "drop" } } }, then: { allOf: [{ not: { required: ["to"] } }, { not: { required: ["values"] } }] } }] };
function Ie(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Ie.evaluated; h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0); let a = r, i = !0, l = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op") && s.op !== "rename") {
    let d = {};
    e === null ? e = [d] : e.push(d), r++;
} var o = l === r; if (r = a, e !== null && (a ? e.length = a : e = null), o) {
    let d = r, b = r, x = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let N;
        if ((s.values === void 0 || !p.call(s, "values")) && (N = "values")) {
            let V = {};
            e === null ? e = [V] : e.push(V), r++;
        }
    }
    var n = x === r;
    if (n) {
        let N = { instancePath: t, schemaPath: "#/allOf/0/then/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [N] : e.push(N), r++;
    }
    else
        r = b, e !== null && (b ? e.length = b : e = null);
    if (s && typeof s == "object" && !Array.isArray(s) && (s.to === void 0 || !p.call(s, "to"))) {
        let N = { instancePath: t, schemaPath: "#/allOf/0/then/required", keyword: "required", params: { missingProperty: "to" }, message: "must have required property 'to'" };
        e === null ? e = [N] : e.push(N), r++;
    }
    var o = d === r;
    i = o;
} if (!i) {
    let d = { instancePath: t, schemaPath: "#/allOf/0/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [d] : e.push(d), r++;
} let m = r, u = !0, c = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op") && s.op !== "map") {
    let d = {};
    e === null ? e = [d] : e.push(d), r++;
} var f = c === r; if (r = m, e !== null && (m ? e.length = m : e = null), f) {
    let d = r, b = r, x = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let N;
        if ((s.to === void 0 || !p.call(s, "to")) && (N = "to")) {
            let V = {};
            e === null ? e = [V] : e.push(V), r++;
        }
    }
    var g = x === r;
    if (g) {
        let N = { instancePath: t, schemaPath: "#/allOf/1/then/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [N] : e.push(N), r++;
    }
    else
        r = b, e !== null && (b ? e.length = b : e = null);
    if (s && typeof s == "object" && !Array.isArray(s) && (s.values === void 0 || !p.call(s, "values"))) {
        let N = { instancePath: t, schemaPath: "#/allOf/1/then/required", keyword: "required", params: { missingProperty: "values" }, message: "must have required property 'values'" };
        e === null ? e = [N] : e.push(N), r++;
    }
    var f = d === r;
    u = f;
} if (!u) {
    let d = { instancePath: t, schemaPath: "#/allOf/1/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [d] : e.push(d), r++;
} let y = r, w = !0, D = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op") && s.op !== "drop") {
    let d = {};
    e === null ? e = [d] : e.push(d), r++;
} var $ = D === r; if (r = y, e !== null && (y ? e.length = y : e = null), $) {
    let d = r, b = r, x = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let j;
        if ((s.to === void 0 || !p.call(s, "to")) && (j = "to")) {
            let I = {};
            e === null ? e = [I] : e.push(I), r++;
        }
    }
    var z = x === r;
    if (z) {
        let j = { instancePath: t, schemaPath: "#/allOf/2/then/allOf/0/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [j] : e.push(j), r++;
    }
    else
        r = b, e !== null && (b ? e.length = b : e = null);
    let L = r, N = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let j;
        if ((s.values === void 0 || !p.call(s, "values")) && (j = "values")) {
            let I = {};
            e === null ? e = [I] : e.push(I), r++;
        }
    }
    var W = N === r;
    if (W) {
        let j = { instancePath: t, schemaPath: "#/allOf/2/then/allOf/1/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [j] : e.push(j), r++;
    }
    else
        r = L, e !== null && (L ? e.length = L : e = null);
    var $ = d === r;
    w = $;
} if (!w) {
    let d = { instancePath: t, schemaPath: "#/allOf/2/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [d] : e.push(d), r++;
} if (s && typeof s == "object" && !Array.isArray(s)) {
    if (s.version === void 0 || !p.call(s, "version")) {
        let d = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "version" }, message: "must have required property 'version'" };
        e === null ? e = [d] : e.push(d), r++;
    }
    if (s.op === void 0 || !p.call(s, "op")) {
        let d = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "op" }, message: "must have required property 'op'" };
        e === null ? e = [d] : e.push(d), r++;
    }
    if (s.var === void 0 || !p.call(s, "var")) {
        let d = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "var" }, message: "must have required property 'var'" };
        e === null ? e = [d] : e.push(d), r++;
    }
    for (let d of Object.keys(s))
        if (!(d === "version" || d === "op" || d === "var" || d === "to" || d === "values")) {
            let b = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: d }, message: "must NOT have additional properties" };
            e === null ? e = [b] : e.push(b), r++;
        }
    if (s.version !== void 0 && p.call(s, "version") && typeof s.version != "string") {
        let d = { instancePath: t + "/version", schemaPath: "#/properties/version/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [d] : e.push(d), r++;
    }
    if (s.op !== void 0 && p.call(s, "op")) {
        let d = s.op;
        if (!(d === "rename" || d === "drop" || d === "map")) {
            let b = { instancePath: t + "/op", schemaPath: "#/properties/op/enum", keyword: "enum", params: { allowedValues: Es.properties.op.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.var !== void 0 && p.call(s, "var")) {
        let d = s.var;
        if (typeof d == "string") {
            if (!M.test(d)) {
                let b = { instancePath: t + "/var", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [b] : e.push(b), r++;
            }
        }
        else {
            let b = { instancePath: t + "/var", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.to !== void 0 && p.call(s, "to")) {
        let d = s.to;
        if (typeof d == "string") {
            if (!M.test(d)) {
                let b = { instancePath: t + "/to", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [b] : e.push(b), r++;
            }
        }
        else {
            let b = { instancePath: t + "/to", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.values !== void 0 && p.call(s, "values")) {
        let d = s.values;
        if (d && typeof d == "object" && !Array.isArray(d)) {
            if (Object.keys(d).length < 1) {
                let b = { instancePath: t + "/values", schemaPath: "#/properties/values/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
                e === null ? e = [b] : e.push(b), r++;
            }
        }
        else {
            let b = { instancePath: t + "/values", schemaPath: "#/properties/values/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
}
else {
    let d = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [d] : e.push(d), r++;
} return Ie.errors = e, r === 0; }
Ie.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var ks = { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, title: { type: "string" }, description: { type: "string" }, group: { $ref: "#/$defs/Id" }, role: { $ref: "#/$defs/Role" }, content: { type: "string" }, source: { $ref: "#/$defs/Source" }, placement: { oneOf: [{ $ref: "#/$defs/Placement" }, { $ref: "#/$defs/PlacementSwitch" }] }, when: { $ref: "#/$defs/Expr" }, on: { type: "array", minItems: 1, uniqueItems: !0, items: { $ref: "#/$defs/GenerationType" } }, toggle: { type: "object", additionalProperties: !1, properties: { default: { type: "boolean" }, label: { type: "string" } }, required: ["default"] }, evaluate: { enum: ["early", "normal", "late"] }, override: { enum: ["card.system_prompt", "card.post_history"] }, keep_empty: { type: "boolean" }, starts_reply: { type: "boolean", description: "A prefill that begins the reply: captures and the stored message use its text followed by the model's text (spec 9.4). Default false." } }, required: ["id"], anyOf: [{ required: ["content"] }, { required: ["source"] }], if: { required: ["source"], properties: { source: { properties: { from: { const: "history" } } } } }, then: { not: { required: ["content"] } } }, Ms = { enum: ["system", "user", "assistant"] }, ts = { oneOf: [{ type: "object", additionalProperties: !1, properties: { from: { enum: ["card.description", "card.personality", "card.scenario", "persona.description", "author_note", "memory"] } }, required: ["from"] }, { type: "object", additionalProperties: !1, properties: { from: { const: "examples" }, separator: { type: "string" }, names: { enum: ["none", "group", "always"] } }, required: ["from"] }, { type: "object", additionalProperties: !1, properties: { from: { const: "history" }, names: { enum: ["none", "group", "always"] } }, required: ["from"] }, { type: "object", additionalProperties: !1, properties: { from: { const: "lore" }, anchor: { enum: ["before_character", "after_character", "before_examples", "after_examples", "before_scenario", "after_scenario", "author_note_top", "author_note_bottom", "prompt_top", "prompt_bottom", "before_chat", "named"] }, outlet: { type: "string", minLength: 1 } }, required: ["from", "anchor"], if: { properties: { anchor: { const: "named" } } }, then: { required: ["outlet"] }, else: { not: { required: ["outlet"] } } }, { type: "object", additionalProperties: !1, properties: { from: { const: "channel" }, name: { type: "string", minLength: 1 } }, required: ["from", "name"] }] }, Qs = { enum: ["normal", "continue", "regenerate", "swipe", "impersonate", "quiet"] }, Xs = { type: "object", additionalProperties: !1, properties: { position: { enum: ["sequence", "depth"] }, depth: { type: "integer", minimum: 0 }, order: { type: "number" }, role: { $ref: "#/$defs/Role" } }, required: ["position"], if: { properties: { position: { const: "depth" } } }, then: { required: ["depth"] }, else: { not: { required: ["depth"] } } };
function ee(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = ee.evaluated; h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0); let a = r, i = !0, l = r; if (s && typeof s == "object" && !Array.isArray(s) && s.position !== void 0 && p.call(s, "position") && s.position !== "depth") {
    let u = {};
    e === null ? e = [u] : e.push(u), r++;
} var o = l === r; r = a, e !== null && (a ? e.length = a : e = null); let n; if (o) {
    let u = r;
    if (s && typeof s == "object" && !Array.isArray(s) && (s.depth === void 0 || !p.call(s, "depth"))) {
        let f = { instancePath: t, schemaPath: "#/then/required", keyword: "required", params: { missingProperty: "depth" }, message: "must have required property 'depth'" };
        e === null ? e = [f] : e.push(f), r++;
    }
    var o = u === r;
    i = o, n = "then";
}
else {
    let u = r, c = r, f = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let y;
        if ((s.depth === void 0 || !p.call(s, "depth")) && (y = "depth")) {
            let w = {};
            e === null ? e = [w] : e.push(w), r++;
        }
    }
    var m = f === r;
    if (m) {
        let y = { instancePath: t, schemaPath: "#/else/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [y] : e.push(y), r++;
    }
    else
        r = c, e !== null && (c ? e.length = c : e = null);
    var o = u === r;
    i = o, n = "else";
} if (!i) {
    let u = { instancePath: t, schemaPath: "#/if", keyword: "if", params: { failingKeyword: n }, message: 'must match "' + n + '" schema' };
    e === null ? e = [u] : e.push(u), r++;
} if (s && typeof s == "object" && !Array.isArray(s)) {
    if (s.position === void 0 || !p.call(s, "position")) {
        let u = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "position" }, message: "must have required property 'position'" };
        e === null ? e = [u] : e.push(u), r++;
    }
    for (let u of Object.keys(s))
        if (!(u === "position" || u === "depth" || u === "order" || u === "role")) {
            let c = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: u }, message: "must NOT have additional properties" };
            e === null ? e = [c] : e.push(c), r++;
        }
    if (s.position !== void 0 && p.call(s, "position")) {
        let u = s.position;
        if (!(u === "sequence" || u === "depth")) {
            let c = { instancePath: t + "/position", schemaPath: "#/properties/position/enum", keyword: "enum", params: { allowedValues: Xs.properties.position.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [c] : e.push(c), r++;
        }
    }
    if (s.depth !== void 0 && p.call(s, "depth")) {
        let u = s.depth;
        if (!(typeof u == "number" && !(u % 1) && !isNaN(u))) {
            let c = { instancePath: t + "/depth", schemaPath: "#/properties/depth/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [c] : e.push(c), r++;
        }
        if (typeof u == "number" && (u < 0 || isNaN(u))) {
            let c = { instancePath: t + "/depth", schemaPath: "#/properties/depth/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            e === null ? e = [c] : e.push(c), r++;
        }
    }
    if (s.order !== void 0 && p.call(s, "order") && typeof s.order != "number") {
        let u = { instancePath: t + "/order", schemaPath: "#/properties/order/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [u] : e.push(u), r++;
    }
    if (s.role !== void 0 && p.call(s, "role")) {
        let u = s.role;
        if (!(u === "system" || u === "user" || u === "assistant")) {
            let c = { instancePath: t + "/role", schemaPath: "#/$defs/Role/enum", keyword: "enum", params: { allowedValues: Ms.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [c] : e.push(c), r++;
        }
    }
}
else {
    let u = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [u] : e.push(u), r++;
} return ee.errors = e, r === 0; }
ee.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function Te(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Te.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.by === void 0 || !p.call(s, "by")) {
        let i = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "by" }, message: "must have required property 'by'" };
        e === null ? e = [i] : e.push(i), r++;
    }
    if (s.cases === void 0 || !p.call(s, "cases")) {
        let i = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "cases" }, message: "must have required property 'cases'" };
        e === null ? e = [i] : e.push(i), r++;
    }
    for (let i of Object.keys(s))
        if (!(i === "by" || i === "cases" || i === "default")) {
            let l = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
            e === null ? e = [l] : e.push(l), r++;
        }
    if (s.by !== void 0 && p.call(s, "by")) {
        let i = s.by;
        if (typeof i == "string") {
            if (!M.test(i)) {
                let l = { instancePath: t + "/by", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [l] : e.push(l), r++;
            }
        }
        else {
            let l = { instancePath: t + "/by", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    if (s.cases !== void 0 && p.call(s, "cases")) {
        let i = s.cases;
        if (i && typeof i == "object" && !Array.isArray(i)) {
            if (Object.keys(i).length < 1) {
                let l = { instancePath: t + "/cases", schemaPath: "#/properties/cases/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
                e === null ? e = [l] : e.push(l), r++;
            }
            for (let l of Object.keys(i)) {
                let o = r;
                if (typeof l == "string" && !M.test(l)) {
                    let n = { instancePath: t + "/cases", schemaPath: "#/properties/cases/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: l };
                    e === null ? e = [n] : e.push(n), r++;
                }
                var a = o === r;
                if (!a) {
                    let n = { instancePath: t + "/cases", schemaPath: "#/properties/cases/propertyNames", keyword: "propertyNames", params: { propertyName: l }, message: "property name must be valid" };
                    e === null ? e = [n] : e.push(n), r++;
                }
            }
            for (let l of Object.keys(i))
                ee(i[l], { instancePath: t + "/cases/" + l.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: i, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? ee.errors : e.concat(ee.errors), r = e.length);
        }
        else {
            let l = { instancePath: t + "/cases", schemaPath: "#/properties/cases/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [l] : e.push(l), r++;
        }
    }
    s.default !== void 0 && p.call(s, "default") && (ee(s.default, { instancePath: t + "/default", parentData: s, parentDataProperty: "default", rootData: P, dynamicAnchors: v }) || (e = e === null ? ee.errors : e.concat(ee.errors), r = e.length));
}
else {
    let i = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [i] : e.push(i), r++;
} return Te.errors = e, r === 0; }
Te.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function ze(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = ze.evaluated; h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0); let a = r, i = !1, l = r; if (s && typeof s == "object" && !Array.isArray(s) && (s.content === void 0 || !p.call(s, "content"))) {
    let d = { instancePath: t, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: "content" }, message: "must have required property 'content'" };
    e === null ? e = [d] : e.push(d), r++;
} var n = l === r; i = i || n; let o = r; if (s && typeof s == "object" && !Array.isArray(s) && (s.source === void 0 || !p.call(s, "source"))) {
    let d = { instancePath: t, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: "source" }, message: "must have required property 'source'" };
    e === null ? e = [d] : e.push(d), r++;
} var n = o === r; if (i = i || n, i)
    r = a, e !== null && (a ? e.length = a : e = null);
else {
    let d = { instancePath: t, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    e === null ? e = [d] : e.push(d), r++;
} let m = r, u = !0, c = r; if (s && typeof s == "object" && !Array.isArray(s)) {
    let d;
    if ((s.source === void 0 || !p.call(s, "source")) && (d = "source")) {
        let b = {};
        e === null ? e = [b] : e.push(b), r++;
    }
    else if (s.source !== void 0 && p.call(s, "source")) {
        let b = s.source;
        if (b && typeof b == "object" && !Array.isArray(b) && b.from !== void 0 && p.call(b, "from") && b.from !== "history") {
            let x = {};
            e === null ? e = [x] : e.push(x), r++;
        }
    }
} var f = c === r; if (r = m, e !== null && (m ? e.length = m : e = null), f) {
    let d = r, b = r, x = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let N;
        if ((s.content === void 0 || !p.call(s, "content")) && (N = "content")) {
            let V = {};
            e === null ? e = [V] : e.push(V), r++;
        }
    }
    var g = x === r;
    if (g) {
        let N = { instancePath: t, schemaPath: "#/then/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [N] : e.push(N), r++;
    }
    else
        r = b, e !== null && (b ? e.length = b : e = null);
    var f = d === r;
    u = f;
} if (!u) {
    let d = { instancePath: t, schemaPath: "#/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [d] : e.push(d), r++;
} if (s && typeof s == "object" && !Array.isArray(s)) {
    if (s.id === void 0 || !p.call(s, "id")) {
        let d = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [d] : e.push(d), r++;
    }
    for (let d of Object.keys(s))
        if (!p.call(ks.properties, d)) {
            let b = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: d }, message: "must NOT have additional properties" };
            e === null ? e = [b] : e.push(b), r++;
        }
    if (s.id !== void 0 && p.call(s, "id")) {
        let d = s.id;
        if (typeof d == "string") {
            if (!M.test(d)) {
                let b = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [b] : e.push(b), r++;
            }
        }
        else {
            let b = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.title !== void 0 && p.call(s, "title") && typeof s.title != "string") {
        let d = { instancePath: t + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [d] : e.push(d), r++;
    }
    if (s.description !== void 0 && p.call(s, "description") && typeof s.description != "string") {
        let d = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [d] : e.push(d), r++;
    }
    if (s.group !== void 0 && p.call(s, "group")) {
        let d = s.group;
        if (typeof d == "string") {
            if (!M.test(d)) {
                let b = { instancePath: t + "/group", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [b] : e.push(b), r++;
            }
        }
        else {
            let b = { instancePath: t + "/group", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.role !== void 0 && p.call(s, "role")) {
        let d = s.role;
        if (!(d === "system" || d === "user" || d === "assistant")) {
            let b = { instancePath: t + "/role", schemaPath: "#/$defs/Role/enum", keyword: "enum", params: { allowedValues: Ms.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.content !== void 0 && p.call(s, "content") && typeof s.content != "string") {
        let d = { instancePath: t + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [d] : e.push(d), r++;
    }
    if (s.source !== void 0 && p.call(s, "source")) {
        let d = s.source, b = r, x = !1, L = null, N = r;
        if (d && typeof d == "object" && !Array.isArray(d)) {
            if (d.from === void 0 || !p.call(d, "from")) {
                let j = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/0/required", keyword: "required", params: { missingProperty: "from" }, message: "must have required property 'from'" };
                e === null ? e = [j] : e.push(j), r++;
            }
            for (let j of Object.keys(d))
                if (j !== "from") {
                    let I = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/0/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: j }, message: "must NOT have additional properties" };
                    e === null ? e = [I] : e.push(I), r++;
                }
            if (d.from !== void 0 && p.call(d, "from")) {
                let j = d.from;
                if (!(j === "card.description" || j === "card.personality" || j === "card.scenario" || j === "persona.description" || j === "author_note" || j === "memory")) {
                    let I = { instancePath: t + "/source/from", schemaPath: "#/$defs/Source/oneOf/0/properties/from/enum", keyword: "enum", params: { allowedValues: ts.oneOf[0].properties.from.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [I] : e.push(I), r++;
                }
            }
        }
        else {
            let j = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [j] : e.push(j), r++;
        }
        var w = N === r;
        if (w) {
            x = !0, L = 0;
            var y = !0;
        }
        let V = r;
        if (d && typeof d == "object" && !Array.isArray(d)) {
            if (d.from === void 0 || !p.call(d, "from")) {
                let j = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/1/required", keyword: "required", params: { missingProperty: "from" }, message: "must have required property 'from'" };
                e === null ? e = [j] : e.push(j), r++;
            }
            for (let j of Object.keys(d))
                if (!(j === "from" || j === "separator" || j === "names")) {
                    let I = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: j }, message: "must NOT have additional properties" };
                    e === null ? e = [I] : e.push(I), r++;
                }
            if (d.from !== void 0 && p.call(d, "from") && d.from !== "examples") {
                let j = { instancePath: t + "/source/from", schemaPath: "#/$defs/Source/oneOf/1/properties/from/const", keyword: "const", params: { allowedValue: "examples" }, message: "must be equal to constant" };
                e === null ? e = [j] : e.push(j), r++;
            }
            if (d.separator !== void 0 && p.call(d, "separator") && typeof d.separator != "string") {
                let j = { instancePath: t + "/source/separator", schemaPath: "#/$defs/Source/oneOf/1/properties/separator/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [j] : e.push(j), r++;
            }
            if (d.names !== void 0 && p.call(d, "names")) {
                let j = d.names;
                if (!(j === "none" || j === "group" || j === "always")) {
                    let I = { instancePath: t + "/source/names", schemaPath: "#/$defs/Source/oneOf/1/properties/names/enum", keyword: "enum", params: { allowedValues: ts.oneOf[1].properties.names.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [I] : e.push(I), r++;
                }
            }
        }
        else {
            let j = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [j] : e.push(j), r++;
        }
        var w = V === r;
        if (w && x)
            x = !1, L = [L, 1];
        else {
            w && (x = !0, L = 1, y !== !0 && (y = !0));
            let j = r;
            if (d && typeof d == "object" && !Array.isArray(d)) {
                if (d.from === void 0 || !p.call(d, "from")) {
                    let B = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/2/required", keyword: "required", params: { missingProperty: "from" }, message: "must have required property 'from'" };
                    e === null ? e = [B] : e.push(B), r++;
                }
                for (let B of Object.keys(d))
                    if (!(B === "from" || B === "names")) {
                        let U = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/2/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: B }, message: "must NOT have additional properties" };
                        e === null ? e = [U] : e.push(U), r++;
                    }
                if (d.from !== void 0 && p.call(d, "from") && d.from !== "history") {
                    let B = { instancePath: t + "/source/from", schemaPath: "#/$defs/Source/oneOf/2/properties/from/const", keyword: "const", params: { allowedValue: "history" }, message: "must be equal to constant" };
                    e === null ? e = [B] : e.push(B), r++;
                }
                if (d.names !== void 0 && p.call(d, "names")) {
                    let B = d.names;
                    if (!(B === "none" || B === "group" || B === "always")) {
                        let U = { instancePath: t + "/source/names", schemaPath: "#/$defs/Source/oneOf/2/properties/names/enum", keyword: "enum", params: { allowedValues: ts.oneOf[2].properties.names.enum }, message: "must be equal to one of the allowed values" };
                        e === null ? e = [U] : e.push(U), r++;
                    }
                }
            }
            else {
                let B = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                e === null ? e = [B] : e.push(B), r++;
            }
            var w = j === r;
            if (w && x)
                x = !1, L = [L, 2];
            else {
                w && (x = !0, L = 2, y !== !0 && (y = !0));
                let B = r, U = r, te = !0, me = r;
                if (d && typeof d == "object" && !Array.isArray(d) && d.anchor !== void 0 && p.call(d, "anchor") && d.anchor !== "named") {
                    let k = {};
                    e === null ? e = [k] : e.push(k), r++;
                }
                var D = me === r;
                r = U, e !== null && (U ? e.length = U : e = null);
                let Q;
                if (D) {
                    let k = r;
                    if (d && typeof d == "object" && !Array.isArray(d) && (d.outlet === void 0 || !p.call(d, "outlet"))) {
                        let T = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/then/required", keyword: "required", params: { missingProperty: "outlet" }, message: "must have required property 'outlet'" };
                        e === null ? e = [T] : e.push(T), r++;
                    }
                    var D = k === r;
                    te = D, Q = "then";
                }
                else {
                    let k = r, A = r, T = r;
                    if (d && typeof d == "object" && !Array.isArray(d)) {
                        let K;
                        if ((d.outlet === void 0 || !p.call(d, "outlet")) && (K = "outlet")) {
                            let F = {};
                            e === null ? e = [F] : e.push(F), r++;
                        }
                    }
                    var $ = T === r;
                    if ($) {
                        let K = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/else/not", keyword: "not", params: {}, message: "must NOT be valid" };
                        e === null ? e = [K] : e.push(K), r++;
                    }
                    else
                        r = A, e !== null && (A ? e.length = A : e = null);
                    var D = k === r;
                    te = D, Q = "else";
                }
                if (!te) {
                    let k = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/if", keyword: "if", params: { failingKeyword: Q }, message: 'must match "' + Q + '" schema' };
                    e === null ? e = [k] : e.push(k), r++;
                }
                if (d && typeof d == "object" && !Array.isArray(d)) {
                    if (d.from === void 0 || !p.call(d, "from")) {
                        let k = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/required", keyword: "required", params: { missingProperty: "from" }, message: "must have required property 'from'" };
                        e === null ? e = [k] : e.push(k), r++;
                    }
                    if (d.anchor === void 0 || !p.call(d, "anchor")) {
                        let k = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/required", keyword: "required", params: { missingProperty: "anchor" }, message: "must have required property 'anchor'" };
                        e === null ? e = [k] : e.push(k), r++;
                    }
                    for (let k of Object.keys(d))
                        if (!(k === "from" || k === "anchor" || k === "outlet")) {
                            let A = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: k }, message: "must NOT have additional properties" };
                            e === null ? e = [A] : e.push(A), r++;
                        }
                    if (d.from !== void 0 && p.call(d, "from") && d.from !== "lore") {
                        let k = { instancePath: t + "/source/from", schemaPath: "#/$defs/Source/oneOf/3/properties/from/const", keyword: "const", params: { allowedValue: "lore" }, message: "must be equal to constant" };
                        e === null ? e = [k] : e.push(k), r++;
                    }
                    if (d.anchor !== void 0 && p.call(d, "anchor")) {
                        let k = d.anchor;
                        if (!(k === "before_character" || k === "after_character" || k === "before_examples" || k === "after_examples" || k === "before_scenario" || k === "after_scenario" || k === "author_note_top" || k === "author_note_bottom" || k === "prompt_top" || k === "prompt_bottom" || k === "before_chat" || k === "named")) {
                            let A = { instancePath: t + "/source/anchor", schemaPath: "#/$defs/Source/oneOf/3/properties/anchor/enum", keyword: "enum", params: { allowedValues: ts.oneOf[3].properties.anchor.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [A] : e.push(A), r++;
                        }
                    }
                    if (d.outlet !== void 0 && p.call(d, "outlet")) {
                        let k = d.outlet;
                        if (typeof k == "string") {
                            if (S(k) < 1) {
                                let A = { instancePath: t + "/source/outlet", schemaPath: "#/$defs/Source/oneOf/3/properties/outlet/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [A] : e.push(A), r++;
                            }
                        }
                        else {
                            let A = { instancePath: t + "/source/outlet", schemaPath: "#/$defs/Source/oneOf/3/properties/outlet/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [A] : e.push(A), r++;
                        }
                    }
                }
                else {
                    let k = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [k] : e.push(k), r++;
                }
                var w = B === r;
                if (w && x)
                    x = !1, L = [L, 3];
                else {
                    w && (x = !0, L = 3, y !== !0 && (y = !0));
                    let k = r;
                    if (d && typeof d == "object" && !Array.isArray(d)) {
                        if (d.from === void 0 || !p.call(d, "from")) {
                            let T = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/4/required", keyword: "required", params: { missingProperty: "from" }, message: "must have required property 'from'" };
                            e === null ? e = [T] : e.push(T), r++;
                        }
                        if (d.name === void 0 || !p.call(d, "name")) {
                            let T = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/4/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                            e === null ? e = [T] : e.push(T), r++;
                        }
                        for (let T of Object.keys(d))
                            if (!(T === "from" || T === "name")) {
                                let Z = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/4/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: T }, message: "must NOT have additional properties" };
                                e === null ? e = [Z] : e.push(Z), r++;
                            }
                        if (d.from !== void 0 && p.call(d, "from") && d.from !== "channel") {
                            let T = { instancePath: t + "/source/from", schemaPath: "#/$defs/Source/oneOf/4/properties/from/const", keyword: "const", params: { allowedValue: "channel" }, message: "must be equal to constant" };
                            e === null ? e = [T] : e.push(T), r++;
                        }
                        if (d.name !== void 0 && p.call(d, "name")) {
                            let T = d.name;
                            if (typeof T == "string") {
                                if (S(T) < 1) {
                                    let Z = { instancePath: t + "/source/name", schemaPath: "#/$defs/Source/oneOf/4/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                    e === null ? e = [Z] : e.push(Z), r++;
                                }
                            }
                            else {
                                let Z = { instancePath: t + "/source/name", schemaPath: "#/$defs/Source/oneOf/4/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                e === null ? e = [Z] : e.push(Z), r++;
                            }
                        }
                    }
                    else {
                        let T = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/4/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                        e === null ? e = [T] : e.push(T), r++;
                    }
                    var w = k === r;
                    w && x ? (x = !1, L = [L, 4]) : w && (x = !0, L = 4, y !== !0 && (y = !0));
                }
            }
        }
        if (x)
            r = b, e !== null && (b ? e.length = b : e = null);
        else {
            let j = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf", keyword: "oneOf", params: { passingSchemas: L }, message: "must match exactly one schema in oneOf" };
            e === null ? e = [j] : e.push(j), r++;
        }
    }
    if (s.placement !== void 0 && p.call(s, "placement")) {
        let d = s.placement, b = r, x = !1, L = null, N = r;
        ee(d, { instancePath: t + "/placement", parentData: s, parentDataProperty: "placement", rootData: P, dynamicAnchors: v }) || (e = e === null ? ee.errors : e.concat(ee.errors), r = e.length);
        var W = N === r;
        if (W) {
            x = !0, L = 0;
            var z = !0;
        }
        let V = r;
        Te(d, { instancePath: t + "/placement", parentData: s, parentDataProperty: "placement", rootData: P, dynamicAnchors: v }) || (e = e === null ? Te.errors : e.concat(Te.errors), r = e.length);
        var W = V === r;
        if (W && x ? (x = !1, L = [L, 1]) : W && (x = !0, L = 1, z !== !0 && (z = !0)), x)
            r = b, e !== null && (b ? e.length = b : e = null);
        else {
            let j = { instancePath: t + "/placement", schemaPath: "#/properties/placement/oneOf", keyword: "oneOf", params: { passingSchemas: L }, message: "must match exactly one schema in oneOf" };
            e === null ? e = [j] : e.push(j), r++;
        }
    }
    if (s.when !== void 0 && p.call(s, "when")) {
        let d = s.when;
        if (typeof d == "string") {
            if (S(d) < 1) {
                let b = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [b] : e.push(b), r++;
            }
        }
        else {
            let b = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.on !== void 0 && p.call(s, "on")) {
        let d = s.on;
        if (Array.isArray(d)) {
            if (d.length < 1) {
                let N = { instancePath: t + "/on", schemaPath: "#/properties/on/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [N] : e.push(N), r++;
            }
            let b = d.length;
            for (let N = 0; N < b; N++) {
                let V = d[N];
                if (!(V === "normal" || V === "continue" || V === "regenerate" || V === "swipe" || V === "impersonate" || V === "quiet")) {
                    let j = { instancePath: t + "/on/" + N, schemaPath: "#/$defs/GenerationType/enum", keyword: "enum", params: { allowedValues: Qs.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [j] : e.push(j), r++;
                }
            }
            let x = d.length, L;
            if (x > 1) {
                e: for (; x--;)
                    for (L = x; L--;)
                        if (J(d[x], d[L])) {
                            let N = { instancePath: t + "/on", schemaPath: "#/properties/on/uniqueItems", keyword: "uniqueItems", params: { i: x, j: L }, message: "must NOT have duplicate items (items ## " + L + " and " + x + " are identical)" };
                            e === null ? e = [N] : e.push(N), r++;
                            break e;
                        }
            }
        }
        else {
            let b = { instancePath: t + "/on", schemaPath: "#/properties/on/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.toggle !== void 0 && p.call(s, "toggle")) {
        let d = s.toggle;
        if (d && typeof d == "object" && !Array.isArray(d)) {
            if (d.default === void 0 || !p.call(d, "default")) {
                let b = { instancePath: t + "/toggle", schemaPath: "#/properties/toggle/required", keyword: "required", params: { missingProperty: "default" }, message: "must have required property 'default'" };
                e === null ? e = [b] : e.push(b), r++;
            }
            for (let b of Object.keys(d))
                if (!(b === "default" || b === "label")) {
                    let x = { instancePath: t + "/toggle", schemaPath: "#/properties/toggle/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: b }, message: "must NOT have additional properties" };
                    e === null ? e = [x] : e.push(x), r++;
                }
            if (d.default !== void 0 && p.call(d, "default") && typeof d.default != "boolean") {
                let b = { instancePath: t + "/toggle/default", schemaPath: "#/properties/toggle/properties/default/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [b] : e.push(b), r++;
            }
            if (d.label !== void 0 && p.call(d, "label") && typeof d.label != "string") {
                let b = { instancePath: t + "/toggle/label", schemaPath: "#/properties/toggle/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [b] : e.push(b), r++;
            }
        }
        else {
            let b = { instancePath: t + "/toggle", schemaPath: "#/properties/toggle/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.evaluate !== void 0 && p.call(s, "evaluate")) {
        let d = s.evaluate;
        if (!(d === "early" || d === "normal" || d === "late")) {
            let b = { instancePath: t + "/evaluate", schemaPath: "#/properties/evaluate/enum", keyword: "enum", params: { allowedValues: ks.properties.evaluate.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.override !== void 0 && p.call(s, "override")) {
        let d = s.override;
        if (!(d === "card.system_prompt" || d === "card.post_history")) {
            let b = { instancePath: t + "/override", schemaPath: "#/properties/override/enum", keyword: "enum", params: { allowedValues: ks.properties.override.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.keep_empty !== void 0 && p.call(s, "keep_empty") && typeof s.keep_empty != "boolean") {
        let d = { instancePath: t + "/keep_empty", schemaPath: "#/properties/keep_empty/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [d] : e.push(d), r++;
    }
    if (s.starts_reply !== void 0 && p.call(s, "starts_reply") && typeof s.starts_reply != "boolean") {
        let d = { instancePath: t + "/starts_reply", schemaPath: "#/properties/starts_reply/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [d] : e.push(d), r++;
    }
}
else {
    let d = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [d] : e.push(d), r++;
} return ze.errors = e, r === 0; }
ze.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Le = { type: "object", additionalProperties: !1, required: ["id", "pattern", "ops"], properties: { id: { $ref: "#/$defs/Id" }, source: { enum: ["reply", "user", "greeting"] }, pattern: { type: "string", minLength: 1 }, flags: { type: "string", pattern: "^[imsu]*$", description: "Each flag at most once (spec 6.1)." }, when: { $ref: "#/$defs/Expr" }, matches: { enum: ["all", "first", "last"] }, ops: { type: "array", minItems: 1, items: { $ref: "#/$defs/CaptureOp" } }, strip: { type: "boolean" }, on_edit: { type: "boolean", description: "Only with strip false: run again on an edit (spec 6.1, 10.1); default true there. Static check on_edit." } } };
var ls = new RegExp("^[imsu]*$", "u"), Ys = { type: "object", required: ["op", "var"], properties: { op: { $ref: "#/$defs/OpName" }, var: { $ref: "#/$defs/CaptureTarget" }, value: !0, with: !0, as: { enum: ["text", "number", "bool", "json"] }, key: { type: "string", minLength: 1 } }, additionalProperties: !1, allOf: [{ $ref: "#/$defs/OpRules" }, { if: { properties: { op: { not: { enum: ["set", "push", "remove", "replace", "upsert"] } } } }, then: { not: { required: ["as"] } } }, { if: { required: ["as"] }, then: { properties: { value: { type: "string" } } } }] }, er = { enum: ["set", "unset", "add", "append", "push", "remove", "pop", "shift", "replace", "upsert", "delete", "merge", "patch"] };
var sr = new RegExp("^(chat|state\\.[a-z][a-z0-9_]{0,63})\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64}|\\[[^\\[\\]]+\\])*$", "u");
function le(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = le.evaluated; h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0); let a = r, i = !0, l = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op")) {
    let k = s.op;
    if (!(k === "unset" || k === "pop" || k === "shift" || k === "lock" || k === "unlock")) {
        let A = {};
        e === null ? e = [A] : e.push(A), r++;
    }
} var o = l === r; r = a, e !== null && (a ? e.length = a : e = null); let n; if (o) {
    let k = r, A = r, T = r, Z = r, K = !1, F = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let H;
        if ((s.value === void 0 || !p.call(s, "value")) && (H = "value")) {
            let ae = {};
            e === null ? e = [ae] : e.push(ae), r++;
        }
    }
    var m = F === r;
    K = K || m;
    let ms = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let H;
        if ((s.with === void 0 || !p.call(s, "with")) && (H = "with")) {
            let ae = {};
            e === null ? e = [ae] : e.push(ae), r++;
        }
    }
    var m = ms === r;
    if (K = K || m, K)
        r = Z, e !== null && (Z ? e.length = Z : e = null);
    else {
        let H = {};
        e === null ? e = [H] : e.push(H), r++;
    }
    var u = T === r;
    if (u) {
        let H = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/0/then/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [H] : e.push(H), r++;
    }
    else
        r = A, e !== null && (A ? e.length = A : e = null);
    var o = k === r;
    i = o, n = "then";
}
else {
    let k = r;
    if (s && typeof s == "object" && !Array.isArray(s) && (s.value === void 0 || !p.call(s, "value"))) {
        let T = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/0/else/required", keyword: "required", params: { missingProperty: "value" }, message: "must have required property 'value'" };
        e === null ? e = [T] : e.push(T), r++;
    }
    var o = k === r;
    i = o, n = "else";
} if (!i) {
    let k = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/0/if", keyword: "if", params: { failingKeyword: n }, message: 'must match "' + n + '" schema' };
    e === null ? e = [k] : e.push(k), r++;
} let c = r, f = !0, g = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op") && s.op !== "replace") {
    let k = {};
    e === null ? e = [k] : e.push(k), r++;
} var y = g === r; r = c, e !== null && (c ? e.length = c : e = null); let w; if (y) {
    let k = r;
    if (s && typeof s == "object" && !Array.isArray(s) && (s.with === void 0 || !p.call(s, "with"))) {
        let T = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/1/then/required", keyword: "required", params: { missingProperty: "with" }, message: "must have required property 'with'" };
        e === null ? e = [T] : e.push(T), r++;
    }
    var y = k === r;
    f = y, w = "then";
}
else {
    let k = r, A = r, T = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let K;
        if ((s.with === void 0 || !p.call(s, "with")) && (K = "with")) {
            let F = {};
            e === null ? e = [F] : e.push(F), r++;
        }
    }
    var D = T === r;
    if (D) {
        let K = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/1/else/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [K] : e.push(K), r++;
    }
    else
        r = A, e !== null && (A ? e.length = A : e = null);
    var y = k === r;
    f = y, w = "else";
} if (!f) {
    let k = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/1/if", keyword: "if", params: { failingKeyword: w }, message: 'must match "' + w + '" schema' };
    e === null ? e = [k] : e.push(k), r++;
} let $ = r, z = !0, W = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op")) {
    let k = r, A = r;
    if (s.op !== "merge") {
        let T = {};
        e === null ? e = [T] : e.push(T), r++;
    }
    var d = A === r;
    if (d) {
        let T = {};
        e === null ? e = [T] : e.push(T), r++;
    }
    else
        r = k, e !== null && (k ? e.length = k : e = null);
} var b = W === r; if (r = $, e !== null && ($ ? e.length = $ : e = null), b) {
    let k = r, A = r, T = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let K;
        if ((s.key === void 0 || !p.call(s, "key")) && (K = "key")) {
            let F = {};
            e === null ? e = [F] : e.push(F), r++;
        }
    }
    var x = T === r;
    if (x) {
        let K = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/2/then/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [K] : e.push(K), r++;
    }
    else
        r = A, e !== null && (A ? e.length = A : e = null);
    var b = k === r;
    z = b;
} if (!z) {
    let k = { instancePath: t, schemaPath: "#/$defs/OpRules/allOf/2/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [k] : e.push(k), r++;
} let L = r, N = !0, V = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op")) {
    let k = s.op, A = r, T = r;
    if (!(k === "set" || k === "push" || k === "remove" || k === "replace" || k === "upsert")) {
        let Z = {};
        e === null ? e = [Z] : e.push(Z), r++;
    }
    var j = T === r;
    if (j) {
        let Z = {};
        e === null ? e = [Z] : e.push(Z), r++;
    }
    else
        r = A, e !== null && (A ? e.length = A : e = null);
} var I = V === r; if (r = L, e !== null && (L ? e.length = L : e = null), I) {
    let k = r, A = r, T = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let K;
        if ((s.as === void 0 || !p.call(s, "as")) && (K = "as")) {
            let F = {};
            e === null ? e = [F] : e.push(F), r++;
        }
    }
    var B = T === r;
    if (B) {
        let K = { instancePath: t, schemaPath: "#/allOf/1/then/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [K] : e.push(K), r++;
    }
    else
        r = A, e !== null && (A ? e.length = A : e = null);
    var I = k === r;
    N = I;
} if (!N) {
    let k = { instancePath: t, schemaPath: "#/allOf/1/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [k] : e.push(k), r++;
} let U = r, te = !0, me = r; if (s && typeof s == "object" && !Array.isArray(s)) {
    let k;
    if ((s.as === void 0 || !p.call(s, "as")) && (k = "as")) {
        let A = {};
        e === null ? e = [A] : e.push(A), r++;
    }
} var Q = me === r; if (r = U, e !== null && (U ? e.length = U : e = null), Q) {
    let k = r;
    if (s && typeof s == "object" && !Array.isArray(s) && s.value !== void 0 && p.call(s, "value") && typeof s.value != "string") {
        let T = { instancePath: t + "/value", schemaPath: "#/allOf/2/then/properties/value/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [T] : e.push(T), r++;
    }
    var Q = k === r;
    if (te = Q, te) {
        var ie = {};
        ie.value = !0;
    }
} if (!te) {
    let k = { instancePath: t, schemaPath: "#/allOf/2/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [k] : e.push(k), r++;
} if (ie !== !0 && (ie = ie || {}, ie.op = !0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.op === void 0 || !p.call(s, "op")) {
        let k = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "op" }, message: "must have required property 'op'" };
        e === null ? e = [k] : e.push(k), r++;
    }
    if (s.var === void 0 || !p.call(s, "var")) {
        let k = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "var" }, message: "must have required property 'var'" };
        e === null ? e = [k] : e.push(k), r++;
    }
    for (let k of Object.keys(s))
        if (!(k === "op" || k === "var" || k === "value" || k === "with" || k === "as" || k === "key")) {
            let A = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: k }, message: "must NOT have additional properties" };
            e === null ? e = [A] : e.push(A), r++;
        }
    if (s.op !== void 0 && p.call(s, "op")) {
        let k = s.op;
        if (!(k === "set" || k === "unset" || k === "add" || k === "append" || k === "push" || k === "remove" || k === "pop" || k === "shift" || k === "replace" || k === "upsert" || k === "delete" || k === "merge" || k === "patch")) {
            let A = { instancePath: t + "/op", schemaPath: "#/$defs/OpName/enum", keyword: "enum", params: { allowedValues: er.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [A] : e.push(A), r++;
        }
    }
    if (s.var !== void 0 && p.call(s, "var")) {
        let k = s.var;
        if (typeof k == "string") {
            if (!sr.test(k)) {
                let A = { instancePath: t + "/var", schemaPath: "#/$defs/CaptureTarget/pattern", keyword: "pattern", params: { pattern: "^(chat|state\\.[a-z][a-z0-9_]{0,63})\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64}|\\[[^\\[\\]]+\\])*$" }, message: 'must match pattern "^(chat|state\\.[a-z][a-z0-9_]{0,63})\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64}|\\[[^\\[\\]]+\\])*$"' };
                e === null ? e = [A] : e.push(A), r++;
            }
        }
        else {
            let A = { instancePath: t + "/var", schemaPath: "#/$defs/CaptureTarget/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [A] : e.push(A), r++;
        }
    }
    if (s.as !== void 0 && p.call(s, "as")) {
        let k = s.as;
        if (!(k === "text" || k === "number" || k === "bool" || k === "json")) {
            let A = { instancePath: t + "/as", schemaPath: "#/properties/as/enum", keyword: "enum", params: { allowedValues: Ys.properties.as.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [A] : e.push(A), r++;
        }
    }
    if (s.key !== void 0 && p.call(s, "key")) {
        let k = s.key;
        if (typeof k == "string") {
            if (S(k) < 1) {
                let A = { instancePath: t + "/key", schemaPath: "#/properties/key/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [A] : e.push(A), r++;
            }
        }
        else {
            let A = { instancePath: t + "/key", schemaPath: "#/properties/key/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [A] : e.push(A), r++;
        }
    }
}
else {
    let k = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [k] : e.push(k), r++;
} return le.errors = e, r === 0; }
le.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function De(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = De.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.id === void 0 || !p.call(s, "id")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.pattern === void 0 || !p.call(s, "pattern")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "pattern" }, message: "must have required property 'pattern'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.ops === void 0 || !p.call(s, "ops")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "ops" }, message: "must have required property 'ops'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!p.call(Le.properties, a)) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.id !== void 0 && p.call(s, "id")) {
        let a = s.id;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.source !== void 0 && p.call(s, "source")) {
        let a = s.source;
        if (!(a === "reply" || a === "user" || a === "greeting")) {
            let i = { instancePath: t + "/source", schemaPath: "#/properties/source/enum", keyword: "enum", params: { allowedValues: Le.properties.source.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.pattern !== void 0 && p.call(s, "pattern")) {
        let a = s.pattern;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/pattern", schemaPath: "#/properties/pattern/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/pattern", schemaPath: "#/properties/pattern/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.flags !== void 0 && p.call(s, "flags")) {
        let a = s.flags;
        if (typeof a == "string") {
            if (!ls.test(a)) {
                let i = { instancePath: t + "/flags", schemaPath: "#/properties/flags/pattern", keyword: "pattern", params: { pattern: "^[imsu]*$" }, message: 'must match pattern "^[imsu]*$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/flags", schemaPath: "#/properties/flags/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.when !== void 0 && p.call(s, "when")) {
        let a = s.when;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.matches !== void 0 && p.call(s, "matches")) {
        let a = s.matches;
        if (!(a === "all" || a === "first" || a === "last")) {
            let i = { instancePath: t + "/matches", schemaPath: "#/properties/matches/enum", keyword: "enum", params: { allowedValues: Le.properties.matches.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.ops !== void 0 && p.call(s, "ops")) {
        let a = s.ops;
        if (Array.isArray(a)) {
            if (a.length < 1) {
                let l = { instancePath: t + "/ops", schemaPath: "#/properties/ops/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [l] : e.push(l), r++;
            }
            let i = a.length;
            for (let l = 0; l < i; l++)
                le(a[l], { instancePath: t + "/ops/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? le.errors : e.concat(le.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/ops", schemaPath: "#/properties/ops/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.strip !== void 0 && p.call(s, "strip") && typeof s.strip != "boolean") {
        let a = { instancePath: t + "/strip", schemaPath: "#/properties/strip/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.on_edit !== void 0 && p.call(s, "on_edit") && typeof s.on_edit != "boolean") {
        let a = { instancePath: t + "/on_edit", schemaPath: "#/properties/on_edit/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), r++;
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return De.errors = e, r === 0; }
De.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var is = { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, name: { type: "string" }, description: { type: "string" }, group: { $ref: "#/$defs/Id" }, find: { type: "string", minLength: 1 }, flags: { type: "string", pattern: "^[gimsu]*$", description: "Each flag at most once (spec 10)." }, replace: { type: "string" }, trim: { type: "array", items: { type: "string" } }, inputs: { type: "array", minItems: 1, uniqueItems: !0, items: { enum: ["assistant", "user", "reasoning", "lore"] } }, effects: { type: "array", minItems: 1, uniqueItems: !0, items: { enum: ["display", "prompt", "stored"] } }, depth: { type: "object", additionalProperties: !1, properties: { min: { type: "integer", minimum: 0 }, max: { type: "integer", minimum: 0 } } }, on_edit: { type: "boolean" }, enabled: { type: "boolean" }, when: { $ref: "#/$defs/Expr" }, profile: { enum: ["portable", "native"] } }, required: ["id", "find", "inputs", "effects"] }, rr = new RegExp("^[gimsu]*$", "u");
function Ee(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Ee.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.id === void 0 || !p.call(s, "id")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.find === void 0 || !p.call(s, "find")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "find" }, message: "must have required property 'find'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.inputs === void 0 || !p.call(s, "inputs")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "inputs" }, message: "must have required property 'inputs'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.effects === void 0 || !p.call(s, "effects")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "effects" }, message: "must have required property 'effects'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!p.call(is.properties, a)) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.id !== void 0 && p.call(s, "id")) {
        let a = s.id;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.name !== void 0 && p.call(s, "name") && typeof s.name != "string") {
        let a = { instancePath: t + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.description !== void 0 && p.call(s, "description") && typeof s.description != "string") {
        let a = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.group !== void 0 && p.call(s, "group")) {
        let a = s.group;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/group", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/group", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.find !== void 0 && p.call(s, "find")) {
        let a = s.find;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/find", schemaPath: "#/properties/find/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/find", schemaPath: "#/properties/find/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.flags !== void 0 && p.call(s, "flags")) {
        let a = s.flags;
        if (typeof a == "string") {
            if (!rr.test(a)) {
                let i = { instancePath: t + "/flags", schemaPath: "#/properties/flags/pattern", keyword: "pattern", params: { pattern: "^[gimsu]*$" }, message: 'must match pattern "^[gimsu]*$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/flags", schemaPath: "#/properties/flags/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.replace !== void 0 && p.call(s, "replace") && typeof s.replace != "string") {
        let a = { instancePath: t + "/replace", schemaPath: "#/properties/replace/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.trim !== void 0 && p.call(s, "trim")) {
        let a = s.trim;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                if (typeof a[l] != "string") {
                    let o = { instancePath: t + "/trim/" + l, schemaPath: "#/properties/trim/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [o] : e.push(o), r++;
                }
        }
        else {
            let i = { instancePath: t + "/trim", schemaPath: "#/properties/trim/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.inputs !== void 0 && p.call(s, "inputs")) {
        let a = s.inputs;
        if (Array.isArray(a)) {
            if (a.length < 1) {
                let n = { instancePath: t + "/inputs", schemaPath: "#/properties/inputs/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [n] : e.push(n), r++;
            }
            let i = a.length;
            for (let n = 0; n < i; n++) {
                let m = a[n];
                if (!(m === "assistant" || m === "user" || m === "reasoning" || m === "lore")) {
                    let u = { instancePath: t + "/inputs/" + n, schemaPath: "#/properties/inputs/items/enum", keyword: "enum", params: { allowedValues: is.properties.inputs.items.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [u] : e.push(u), r++;
                }
            }
            let l = a.length, o;
            if (l > 1) {
                e: for (; l--;)
                    for (o = l; o--;)
                        if (J(a[l], a[o])) {
                            let n = { instancePath: t + "/inputs", schemaPath: "#/properties/inputs/uniqueItems", keyword: "uniqueItems", params: { i: l, j: o }, message: "must NOT have duplicate items (items ## " + o + " and " + l + " are identical)" };
                            e === null ? e = [n] : e.push(n), r++;
                            break e;
                        }
            }
        }
        else {
            let i = { instancePath: t + "/inputs", schemaPath: "#/properties/inputs/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.effects !== void 0 && p.call(s, "effects")) {
        let a = s.effects;
        if (Array.isArray(a)) {
            if (a.length < 1) {
                let n = { instancePath: t + "/effects", schemaPath: "#/properties/effects/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [n] : e.push(n), r++;
            }
            let i = a.length;
            for (let n = 0; n < i; n++) {
                let m = a[n];
                if (!(m === "display" || m === "prompt" || m === "stored")) {
                    let u = { instancePath: t + "/effects/" + n, schemaPath: "#/properties/effects/items/enum", keyword: "enum", params: { allowedValues: is.properties.effects.items.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [u] : e.push(u), r++;
                }
            }
            let l = a.length, o;
            if (l > 1) {
                e: for (; l--;)
                    for (o = l; o--;)
                        if (J(a[l], a[o])) {
                            let n = { instancePath: t + "/effects", schemaPath: "#/properties/effects/uniqueItems", keyword: "uniqueItems", params: { i: l, j: o }, message: "must NOT have duplicate items (items ## " + o + " and " + l + " are identical)" };
                            e === null ? e = [n] : e.push(n), r++;
                            break e;
                        }
            }
        }
        else {
            let i = { instancePath: t + "/effects", schemaPath: "#/properties/effects/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.depth !== void 0 && p.call(s, "depth")) {
        let a = s.depth;
        if (a && typeof a == "object" && !Array.isArray(a)) {
            for (let i of Object.keys(a))
                if (!(i === "min" || i === "max")) {
                    let l = { instancePath: t + "/depth", schemaPath: "#/properties/depth/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
                    e === null ? e = [l] : e.push(l), r++;
                }
            if (a.min !== void 0 && p.call(a, "min")) {
                let i = a.min;
                if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
                    let l = { instancePath: t + "/depth/min", schemaPath: "#/properties/depth/properties/min/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [l] : e.push(l), r++;
                }
                if (typeof i == "number" && (i < 0 || isNaN(i))) {
                    let l = { instancePath: t + "/depth/min", schemaPath: "#/properties/depth/properties/min/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [l] : e.push(l), r++;
                }
            }
            if (a.max !== void 0 && p.call(a, "max")) {
                let i = a.max;
                if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
                    let l = { instancePath: t + "/depth/max", schemaPath: "#/properties/depth/properties/max/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [l] : e.push(l), r++;
                }
                if (typeof i == "number" && (i < 0 || isNaN(i))) {
                    let l = { instancePath: t + "/depth/max", schemaPath: "#/properties/depth/properties/max/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [l] : e.push(l), r++;
                }
            }
        }
        else {
            let i = { instancePath: t + "/depth", schemaPath: "#/properties/depth/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.on_edit !== void 0 && p.call(s, "on_edit") && typeof s.on_edit != "boolean") {
        let a = { instancePath: t + "/on_edit", schemaPath: "#/properties/on_edit/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.enabled !== void 0 && p.call(s, "enabled") && typeof s.enabled != "boolean") {
        let a = { instancePath: t + "/enabled", schemaPath: "#/properties/enabled/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.when !== void 0 && p.call(s, "when")) {
        let a = s.when;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.profile !== void 0 && p.call(s, "profile")) {
        let a = s.profile;
        if (!(a === "portable" || a === "native")) {
            let i = { instancePath: t + "/profile", schemaPath: "#/properties/profile/enum", keyword: "enum", params: { allowedValues: is.properties.profile.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return Ee.errors = e, r === 0; }
Ee.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var tr = new RegExp("^[a-z0-9_.-]+@[^\\s]+$", "u");
function ns(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = ns.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.format === void 0 || !p.call(s, "format")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "format" }, message: "must have required property 'format'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.version === void 0 || !p.call(s, "version")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "version" }, message: "must have required property 'version'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.id === void 0 || !p.call(s, "id")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.name === void 0 || !p.call(s, "name")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.blocks === void 0 || !p.call(s, "blocks")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "blocks" }, message: "must have required property 'blocks'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    for (let o of Object.keys(s))
        if (!p.call(gs.properties, o)) {
            let n = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: o }, message: "must NOT have additional properties" };
            e === null ? e = [n] : e.push(n), r++;
        }
    if (s.$schema !== void 0 && p.call(s, "$schema") && typeof s.$schema != "string") {
        let o = { instancePath: t + "/$schema", schemaPath: "#/properties/%24schema/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.format !== void 0 && p.call(s, "format") && s.format !== "mors.preset") {
        let o = { instancePath: t + "/format", schemaPath: "#/properties/format/const", keyword: "const", params: { allowedValue: "mors.preset" }, message: "must be equal to constant" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.version !== void 0 && p.call(s, "version") && s.version !== "0.1") {
        let o = { instancePath: t + "/version", schemaPath: "#/properties/version/const", keyword: "const", params: { allowedValue: "0.1" }, message: "must be equal to constant" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.id !== void 0 && p.call(s, "id")) {
        let o = s.id;
        if (typeof o == "string") {
            if (S(o) < 1) {
                let n = { instancePath: t + "/id", schemaPath: "#/properties/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [n] : e.push(n), r++;
            }
        }
        else {
            let n = { instancePath: t + "/id", schemaPath: "#/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.name !== void 0 && p.call(s, "name")) {
        let o = s.name;
        if (typeof o == "string") {
            if (S(o) < 1) {
                let n = { instancePath: t + "/name", schemaPath: "#/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [n] : e.push(n), r++;
            }
        }
        else {
            let n = { instancePath: t + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.description !== void 0 && p.call(s, "description") && typeof s.description != "string") {
        let o = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.authors !== void 0 && p.call(s, "authors")) {
        let o = s.authors;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++)
                if (typeof o[m] != "string") {
                    let u = { instancePath: t + "/authors/" + m, schemaPath: "#/properties/authors/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [u] : e.push(u), r++;
                }
        }
        else {
            let n = { instancePath: t + "/authors", schemaPath: "#/properties/authors/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.license !== void 0 && p.call(s, "license") && typeof s.license != "string") {
        let o = { instancePath: t + "/license", schemaPath: "#/properties/license/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.homepage !== void 0 && p.call(s, "homepage") && typeof s.homepage != "string") {
        let o = { instancePath: t + "/homepage", schemaPath: "#/properties/homepage/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.preset_version !== void 0 && p.call(s, "preset_version") && typeof s.preset_version != "string") {
        let o = { instancePath: t + "/preset_version", schemaPath: "#/properties/preset_version/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.requires !== void 0 && p.call(s, "requires")) {
        let o = s.requires;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!(n === "profiles" || n === "state" || n === "transforms")) {
                    let m = { instancePath: t + "/requires", schemaPath: "#/properties/requires/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.profiles !== void 0 && p.call(o, "profiles")) {
                let n = o.profiles;
                if (Array.isArray(n)) {
                    let m = n.length;
                    for (let f = 0; f < m; f++) {
                        let g = n[f];
                        if (!(g === "core" || g === "logic" || g === "state" || g === "transforms")) {
                            let y = { instancePath: t + "/requires/profiles/" + f, schemaPath: "#/properties/requires/properties/profiles/items/enum", keyword: "enum", params: { allowedValues: gs.properties.requires.properties.profiles.items.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [y] : e.push(y), r++;
                        }
                    }
                    let u = n.length, c;
                    if (u > 1) {
                        e: for (; u--;)
                            for (c = u; c--;)
                                if (J(n[u], n[c])) {
                                    let f = { instancePath: t + "/requires/profiles", schemaPath: "#/properties/requires/properties/profiles/uniqueItems", keyword: "uniqueItems", params: { i: u, j: c }, message: "must NOT have duplicate items (items ## " + c + " and " + u + " are identical)" };
                                    e === null ? e = [f] : e.push(f), r++;
                                    break e;
                                }
                    }
                }
                else {
                    let m = { instancePath: t + "/requires/profiles", schemaPath: "#/properties/requires/properties/profiles/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.state !== void 0 && p.call(o, "state")) {
                let n = o.state, m = r, u = !1, c = null, f = r;
                if (!(n === "S0" || n === "S1" || n === "S2")) {
                    let y = { instancePath: t + "/requires/state", schemaPath: "#/$defs/StateRequirement/oneOf/0/enum", keyword: "enum", params: { allowedValues: Us.oneOf[0].enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var a = f === r;
                a && (u = !0, c = 0);
                let g = r;
                if (n && typeof n == "object" && !Array.isArray(n)) {
                    if (n.level === void 0 || !p.call(n, "level")) {
                        let y = { instancePath: t + "/requires/state", schemaPath: "#/$defs/StateRequirement/oneOf/1/required", keyword: "required", params: { missingProperty: "level" }, message: "must have required property 'level'" };
                        e === null ? e = [y] : e.push(y), r++;
                    }
                    if (n.window === void 0 || !p.call(n, "window")) {
                        let y = { instancePath: t + "/requires/state", schemaPath: "#/$defs/StateRequirement/oneOf/1/required", keyword: "required", params: { missingProperty: "window" }, message: "must have required property 'window'" };
                        e === null ? e = [y] : e.push(y), r++;
                    }
                    for (let y of Object.keys(n))
                        if (!(y === "level" || y === "window")) {
                            let w = { instancePath: t + "/requires/state", schemaPath: "#/$defs/StateRequirement/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: y }, message: "must NOT have additional properties" };
                            e === null ? e = [w] : e.push(w), r++;
                        }
                    if (n.level !== void 0 && p.call(n, "level") && n.level !== "S2") {
                        let y = { instancePath: t + "/requires/state/level", schemaPath: "#/$defs/StateRequirement/oneOf/1/properties/level/const", keyword: "const", params: { allowedValue: "S2" }, message: "must be equal to constant" };
                        e === null ? e = [y] : e.push(y), r++;
                    }
                    if (n.window !== void 0 && p.call(n, "window")) {
                        let y = n.window;
                        if (!(typeof y == "number" && !(y % 1) && !isNaN(y))) {
                            let w = { instancePath: t + "/requires/state/window", schemaPath: "#/$defs/StateRequirement/oneOf/1/properties/window/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                            e === null ? e = [w] : e.push(w), r++;
                        }
                        if (typeof y == "number" && (y < 1 || isNaN(y))) {
                            let w = { instancePath: t + "/requires/state/window", schemaPath: "#/$defs/StateRequirement/oneOf/1/properties/window/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                            e === null ? e = [w] : e.push(w), r++;
                        }
                    }
                }
                else {
                    let y = { instancePath: t + "/requires/state", schemaPath: "#/$defs/StateRequirement/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var a = g === r;
                if (a && u ? (u = !1, c = [c, 1]) : a && (u = !0, c = 1), u)
                    r = m, e !== null && (m ? e.length = m : e = null);
                else {
                    let y = { instancePath: t + "/requires/state", schemaPath: "#/$defs/StateRequirement/oneOf", keyword: "oneOf", params: { passingSchemas: c }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), r++;
                }
            }
            if (o.transforms !== void 0 && p.call(o, "transforms")) {
                let n = o.transforms;
                if (!(n === "portable" || n === "native")) {
                    let m = { instancePath: t + "/requires/transforms", schemaPath: "#/properties/requires/properties/transforms/enum", keyword: "enum", params: { allowedValues: gs.properties.requires.properties.transforms.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/requires", schemaPath: "#/properties/requires/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.groups !== void 0 && p.call(s, "groups")) {
        let o = s.groups;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++)
                _e(o[m], { instancePath: t + "/groups/" + m, parentData: o, parentDataProperty: m, rootData: P, dynamicAnchors: v }) || (e = e === null ? _e.errors : e.concat(_e.errors), r = e.length);
        }
        else {
            let n = { instancePath: t + "/groups", schemaPath: "#/properties/groups/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.options !== void 0 && p.call(s, "options")) {
        let o = s.options;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++)
                xe(o[m], { instancePath: t + "/options/" + m, parentData: o, parentDataProperty: m, rootData: P, dynamicAnchors: v }) || (e = e === null ? xe.errors : e.concat(xe.errors), r = e.length);
        }
        else {
            let n = { instancePath: t + "/options", schemaPath: "#/properties/options/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.state_version !== void 0 && p.call(s, "state_version") && typeof s.state_version != "string") {
        let o = { instancePath: t + "/state_version", schemaPath: "#/properties/state_version/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.variables !== void 0 && p.call(s, "variables")) {
        let o = s.variables;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++)
                Ne(o[m], { instancePath: t + "/variables/" + m, parentData: o, parentDataProperty: m, rootData: P, dynamicAnchors: v }) || (e = e === null ? Ne.errors : e.concat(Ne.errors), r = e.length);
        }
        else {
            let n = { instancePath: t + "/variables", schemaPath: "#/properties/variables/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.uses !== void 0 && p.call(s, "uses")) {
        let o = s.uses;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++)
                Se(o[m], { instancePath: t + "/uses/" + m, parentData: o, parentDataProperty: m, rootData: P, dynamicAnchors: v }) || (e = e === null ? Se.errors : e.concat(Se.errors), r = e.length);
        }
        else {
            let n = { instancePath: t + "/uses", schemaPath: "#/properties/uses/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.migrations !== void 0 && p.call(s, "migrations")) {
        let o = s.migrations;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++)
                Ie(o[m], { instancePath: t + "/migrations/" + m, parentData: o, parentDataProperty: m, rootData: P, dynamicAnchors: v }) || (e = e === null ? Ie.errors : e.concat(Ie.errors), r = e.length);
        }
        else {
            let n = { instancePath: t + "/migrations", schemaPath: "#/properties/migrations/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.blocks !== void 0 && p.call(s, "blocks")) {
        let o = s.blocks;
        if (Array.isArray(o)) {
            if (o.length < 1) {
                let m = { instancePath: t + "/blocks", schemaPath: "#/properties/blocks/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [m] : e.push(m), r++;
            }
            let n = o.length;
            for (let m = 0; m < n; m++)
                ze(o[m], { instancePath: t + "/blocks/" + m, parentData: o, parentDataProperty: m, rootData: P, dynamicAnchors: v }) || (e = e === null ? ze.errors : e.concat(ze.errors), r = e.length);
        }
        else {
            let n = { instancePath: t + "/blocks", schemaPath: "#/properties/blocks/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.captures !== void 0 && p.call(s, "captures")) {
        let o = s.captures;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++)
                De(o[m], { instancePath: t + "/captures/" + m, parentData: o, parentDataProperty: m, rootData: P, dynamicAnchors: v }) || (e = e === null ? De.errors : e.concat(De.errors), r = e.length);
        }
        else {
            let n = { instancePath: t + "/captures", schemaPath: "#/properties/captures/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.transforms !== void 0 && p.call(s, "transforms")) {
        let o = s.transforms;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++)
                Ee(o[m], { instancePath: t + "/transforms/" + m, parentData: o, parentDataProperty: m, rootData: P, dynamicAnchors: v }) || (e = e === null ? Ee.errors : e.concat(Ee.errors), r = e.length);
        }
        else {
            let n = { instancePath: t + "/transforms", schemaPath: "#/properties/transforms/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.sampling !== void 0 && p.call(s, "sampling")) {
        let o = s.sampling;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!p.call(As.properties, n)) {
                    let m = { instancePath: t + "/sampling", schemaPath: "#/$defs/Sampling/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.temperature !== void 0 && p.call(o, "temperature") && typeof o.temperature != "number") {
                let n = { instancePath: t + "/sampling/temperature", schemaPath: "#/$defs/Sampling/properties/temperature/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.top_p !== void 0 && p.call(o, "top_p") && typeof o.top_p != "number") {
                let n = { instancePath: t + "/sampling/top_p", schemaPath: "#/$defs/Sampling/properties/top_p/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.top_k !== void 0 && p.call(o, "top_k") && typeof o.top_k != "number") {
                let n = { instancePath: t + "/sampling/top_k", schemaPath: "#/$defs/Sampling/properties/top_k/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.top_a !== void 0 && p.call(o, "top_a") && typeof o.top_a != "number") {
                let n = { instancePath: t + "/sampling/top_a", schemaPath: "#/$defs/Sampling/properties/top_a/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.min_p !== void 0 && p.call(o, "min_p") && typeof o.min_p != "number") {
                let n = { instancePath: t + "/sampling/min_p", schemaPath: "#/$defs/Sampling/properties/min_p/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.frequency_penalty !== void 0 && p.call(o, "frequency_penalty") && typeof o.frequency_penalty != "number") {
                let n = { instancePath: t + "/sampling/frequency_penalty", schemaPath: "#/$defs/Sampling/properties/frequency_penalty/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.presence_penalty !== void 0 && p.call(o, "presence_penalty") && typeof o.presence_penalty != "number") {
                let n = { instancePath: t + "/sampling/presence_penalty", schemaPath: "#/$defs/Sampling/properties/presence_penalty/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.repetition_penalty !== void 0 && p.call(o, "repetition_penalty") && typeof o.repetition_penalty != "number") {
                let n = { instancePath: t + "/sampling/repetition_penalty", schemaPath: "#/$defs/Sampling/properties/repetition_penalty/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.reasoning_effort !== void 0 && p.call(o, "reasoning_effort")) {
                let n = o.reasoning_effort;
                if (!(n === "auto" || n === "min" || n === "low" || n === "medium" || n === "high" || n === "max")) {
                    let m = { instancePath: t + "/sampling/reasoning_effort", schemaPath: "#/$defs/Sampling/properties/reasoning_effort/enum", keyword: "enum", params: { allowedValues: As.properties.reasoning_effort.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.bias !== void 0 && p.call(o, "bias")) {
                let n = o.bias;
                if (Array.isArray(n)) {
                    let m = n.length;
                    for (let u = 0; u < m; u++) {
                        let c = n[u];
                        if (c && typeof c == "object" && !Array.isArray(c)) {
                            if (c.text === void 0 || !p.call(c, "text")) {
                                let f = { instancePath: t + "/sampling/bias/" + u, schemaPath: "#/$defs/Sampling/properties/bias/items/required", keyword: "required", params: { missingProperty: "text" }, message: "must have required property 'text'" };
                                e === null ? e = [f] : e.push(f), r++;
                            }
                            if (c.value === void 0 || !p.call(c, "value")) {
                                let f = { instancePath: t + "/sampling/bias/" + u, schemaPath: "#/$defs/Sampling/properties/bias/items/required", keyword: "required", params: { missingProperty: "value" }, message: "must have required property 'value'" };
                                e === null ? e = [f] : e.push(f), r++;
                            }
                            for (let f of Object.keys(c))
                                if (!(f === "text" || f === "value")) {
                                    let g = { instancePath: t + "/sampling/bias/" + u, schemaPath: "#/$defs/Sampling/properties/bias/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: f }, message: "must NOT have additional properties" };
                                    e === null ? e = [g] : e.push(g), r++;
                                }
                            if (c.text !== void 0 && p.call(c, "text")) {
                                let f = c.text;
                                if (typeof f == "string") {
                                    if (S(f) < 1) {
                                        let g = { instancePath: t + "/sampling/bias/" + u + "/text", schemaPath: "#/$defs/Sampling/properties/bias/items/properties/text/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                        e === null ? e = [g] : e.push(g), r++;
                                    }
                                }
                                else {
                                    let g = { instancePath: t + "/sampling/bias/" + u + "/text", schemaPath: "#/$defs/Sampling/properties/bias/items/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                    e === null ? e = [g] : e.push(g), r++;
                                }
                            }
                            if (c.value !== void 0 && p.call(c, "value")) {
                                let f = c.value;
                                if (typeof f == "number") {
                                    if (f > 100 || isNaN(f)) {
                                        let g = { instancePath: t + "/sampling/bias/" + u + "/value", schemaPath: "#/$defs/Sampling/properties/bias/items/properties/value/maximum", keyword: "maximum", params: { comparison: "<=", limit: 100 }, message: "must be <= 100" };
                                        e === null ? e = [g] : e.push(g), r++;
                                    }
                                    if (f < -100 || isNaN(f)) {
                                        let g = { instancePath: t + "/sampling/bias/" + u + "/value", schemaPath: "#/$defs/Sampling/properties/bias/items/properties/value/minimum", keyword: "minimum", params: { comparison: ">=", limit: -100 }, message: "must be >= -100" };
                                        e === null ? e = [g] : e.push(g), r++;
                                    }
                                }
                                else {
                                    let g = { instancePath: t + "/sampling/bias/" + u + "/value", schemaPath: "#/$defs/Sampling/properties/bias/items/properties/value/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                    e === null ? e = [g] : e.push(g), r++;
                                }
                            }
                        }
                        else {
                            let f = { instancePath: t + "/sampling/bias/" + u, schemaPath: "#/$defs/Sampling/properties/bias/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                            e === null ? e = [f] : e.push(f), r++;
                        }
                    }
                }
                else {
                    let m = { instancePath: t + "/sampling/bias", schemaPath: "#/$defs/Sampling/properties/bias/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.stop !== void 0 && p.call(o, "stop")) {
                let n = o.stop;
                if (Array.isArray(n)) {
                    let m = n.length;
                    for (let u = 0; u < m; u++)
                        if (typeof n[u] != "string") {
                            let c = { instancePath: t + "/sampling/stop/" + u, schemaPath: "#/$defs/Sampling/properties/stop/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [c] : e.push(c), r++;
                        }
                }
                else {
                    let m = { instancePath: t + "/sampling/stop", schemaPath: "#/$defs/Sampling/properties/stop/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/sampling", schemaPath: "#/$defs/Sampling/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.delivery !== void 0 && p.call(s, "delivery")) {
        let o = s.delivery;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!(n === "merge_system_messages" || n === "names_field")) {
                    let m = { instancePath: t + "/delivery", schemaPath: "#/$defs/Delivery/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.merge_system_messages !== void 0 && p.call(o, "merge_system_messages") && typeof o.merge_system_messages != "boolean") {
                let n = { instancePath: t + "/delivery/merge_system_messages", schemaPath: "#/$defs/Delivery/properties/merge_system_messages/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.names_field !== void 0 && p.call(o, "names_field") && typeof o.names_field != "boolean") {
                let n = { instancePath: t + "/delivery/names_field", schemaPath: "#/$defs/Delivery/properties/names_field/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
        }
        else {
            let n = { instancePath: t + "/delivery", schemaPath: "#/$defs/Delivery/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.budget !== void 0 && p.call(s, "budget")) {
        let o = s.budget;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!(n === "reply_tokens" || n === "context_tokens" || n === "history" || n === "trim_order")) {
                    let m = { instancePath: t + "/budget", schemaPath: "#/$defs/Budget/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.reply_tokens !== void 0 && p.call(o, "reply_tokens")) {
                let n = o.reply_tokens;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let m = { instancePath: t + "/budget/reply_tokens", schemaPath: "#/$defs/Budget/properties/reply_tokens/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [m] : e.push(m), r++;
                }
                if (typeof n == "number" && (n < 1 || isNaN(n))) {
                    let m = { instancePath: t + "/budget/reply_tokens", schemaPath: "#/$defs/Budget/properties/reply_tokens/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.context_tokens !== void 0 && p.call(o, "context_tokens")) {
                let n = o.context_tokens;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let m = { instancePath: t + "/budget/context_tokens", schemaPath: "#/$defs/Budget/properties/context_tokens/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [m] : e.push(m), r++;
                }
                if (typeof n == "number" && (n < 1 || isNaN(n))) {
                    let m = { instancePath: t + "/budget/context_tokens", schemaPath: "#/$defs/Budget/properties/context_tokens/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.history !== void 0 && p.call(o, "history")) {
                let n = o.history;
                if (n && typeof n == "object" && !Array.isArray(n)) {
                    for (let m of Object.keys(n))
                        if (m !== "keep_min_messages") {
                            let u = { instancePath: t + "/budget/history", schemaPath: "#/$defs/Budget/properties/history/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: m }, message: "must NOT have additional properties" };
                            e === null ? e = [u] : e.push(u), r++;
                        }
                    if (n.keep_min_messages !== void 0 && p.call(n, "keep_min_messages")) {
                        let m = n.keep_min_messages;
                        if (!(typeof m == "number" && !(m % 1) && !isNaN(m))) {
                            let u = { instancePath: t + "/budget/history/keep_min_messages", schemaPath: "#/$defs/Budget/properties/history/properties/keep_min_messages/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                            e === null ? e = [u] : e.push(u), r++;
                        }
                        if (typeof m == "number" && (m < 0 || isNaN(m))) {
                            let u = { instancePath: t + "/budget/history/keep_min_messages", schemaPath: "#/$defs/Budget/properties/history/properties/keep_min_messages/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                            e === null ? e = [u] : e.push(u), r++;
                        }
                    }
                }
                else {
                    let m = { instancePath: t + "/budget/history", schemaPath: "#/$defs/Budget/properties/history/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.trim_order !== void 0 && p.call(o, "trim_order")) {
                let n = o.trim_order;
                if (Array.isArray(n)) {
                    let m = n.length;
                    for (let f = 0; f < m; f++) {
                        let g = n[f];
                        if (!(g === "history" || g === "examples")) {
                            let y = { instancePath: t + "/budget/trim_order/" + f, schemaPath: "#/$defs/Budget/properties/trim_order/items/enum", keyword: "enum", params: { allowedValues: Fs.properties.trim_order.items.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [y] : e.push(y), r++;
                        }
                    }
                    let u = n.length, c;
                    if (u > 1) {
                        e: for (; u--;)
                            for (c = u; c--;)
                                if (J(n[u], n[c])) {
                                    let f = { instancePath: t + "/budget/trim_order", schemaPath: "#/$defs/Budget/properties/trim_order/uniqueItems", keyword: "uniqueItems", params: { i: u, j: c }, message: "must NOT have duplicate items (items ## " + c + " and " + u + " are identical)" };
                                    e === null ? e = [f] : e.push(f), r++;
                                    break e;
                                }
                    }
                }
                else {
                    let m = { instancePath: t + "/budget/trim_order", schemaPath: "#/$defs/Budget/properties/trim_order/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/budget", schemaPath: "#/$defs/Budget/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.native !== void 0 && p.call(s, "native")) {
        let o = s.native;
        if (o && typeof o == "object" && !Array.isArray(o))
            for (let n of Object.keys(o)) {
                let m = r;
                if (typeof n == "string" && !tr.test(n)) {
                    let u = { instancePath: t + "/native", schemaPath: "#/properties/native/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z0-9_.-]+@[^\\s]+$" }, message: 'must match pattern "^[a-z0-9_.-]+@[^\\s]+$"', propertyName: n };
                    e === null ? e = [u] : e.push(u), r++;
                }
                var i = m === r;
                if (!i) {
                    let u = { instancePath: t + "/native", schemaPath: "#/properties/native/propertyNames", keyword: "propertyNames", params: { propertyName: n }, message: "property name must be valid" };
                    e === null ? e = [u] : e.push(u), r++;
                }
            }
        else {
            let n = { instancePath: t + "/native", schemaPath: "#/properties/native/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.extensions !== void 0 && p.call(s, "extensions")) {
        let o = s.extensions;
        if (o && typeof o == "object" && !Array.isArray(o))
            for (let n of Object.keys(o)) {
                let m = r;
                if (typeof n == "string" && !zs.test(n)) {
                    let u = { instancePath: t + "/extensions", schemaPath: "#/properties/extensions/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z0-9_-]+\\.[a-z0-9_.-]+$" }, message: 'must match pattern "^[a-z0-9_-]+\\.[a-z0-9_.-]+$"', propertyName: n };
                    e === null ? e = [u] : e.push(u), r++;
                }
                var l = m === r;
                if (!l) {
                    let u = { instancePath: t + "/extensions", schemaPath: "#/properties/extensions/propertyNames", keyword: "propertyNames", params: { propertyName: n }, message: "property name must be valid" };
                    e === null ? e = [u] : e.push(u), r++;
                }
            }
        else {
            let n = { instancePath: t + "/extensions", schemaPath: "#/properties/extensions/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
}
else {
    let o = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [o] : e.push(o), r++;
} return ns.errors = e, r === 0; }
ns.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var br = os;
var ir = { type: "object", required: ["name"], properties: { id: { type: "string" }, name: { type: "string" }, description: { type: "string" }, language: { type: "string" }, authors: { type: "array", items: { type: "string" } }, license: { type: "string" }, source: { type: "array", items: { type: "string" } }, revision: { type: "string" }, tags: { type: "array", items: { type: "string" } }, state: { description: "Reserved for the state module (0.2+). Consumers MUST preserve and MUST NOT interpret." }, namespace: { type: "string", minLength: 1, description: "Books with the same namespace share tags and groups (spec 6.6)." } }, additionalProperties: !1 }, ar = { type: "object", properties: { depth: { oneOf: [{ type: "integer", minimum: 0 }, { const: "all" }], default: 2 }, include_names: { type: "boolean", default: !0 }, sources: { type: "array", items: { enum: ["chat", "character", "persona", "scenario", "lore"] }, uniqueItems: !0, default: ["chat"], description: 'Scan sources (spec 6 step 1). "lore" is accepted and has no effect in 0.1: text recursion reads the lore buffer whatever sources says (spec 6 step 7).' }, whole_words: { type: "boolean", default: !0 }, max_recursion: { oneOf: [{ type: "integer", minimum: 0 }, { const: "unlimited" }], default: 3, description: 'Recursion passes after the direct scan. 0 = off; "unlimited" = no bound; another pass runs only while some entry could be woken in it (spec 6 step 7).' }, budget: { type: "object", properties: { tokens: { type: "integer", minimum: 0 }, context_fraction: { type: "number", exclusiveMinimum: 0, maximum: 1, description: "Fraction of the host's context size, in the cost function's units: the IEEE-754 double product, rounded down (spec 6 step 8)." }, max_entries: { type: "integer", minimum: 0 } }, additionalProperties: !1, minProperties: 1, not: { required: ["tokens", "context_fraction"] }, description: "At most one of tokens / context_fraction (checked here, not as a static check); max_entries caps admitted entries other than budget_exempt ones (spec 6 step 8)." } }, additionalProperties: !1, description: "Book-level scan settings. Every member is optional; absent members take their defaults, and an entry's activation.scan overrides them member by member (spec 3)." };
var nr = { type: "object", required: ["id", "content"], properties: { id: { type: "string", minLength: 1 }, title: { type: "string" }, content: { type: "string" }, parent: { type: "string", description: "Organisation only. A parent that names no entry or forms a cycle is a lint (lore.lint) and is ignored (spec 3.1)." }, enabled: { type: "boolean", default: !0 }, comment: { type: "string" }, language: { type: "string" }, tags: { type: "array", items: { type: "string" } }, activation: { $ref: "#/$defs/Activation" }, placement: { $ref: "#/$defs/Placement" }, order: { type: "number", default: 100 }, priority: { type: "number", default: 0 }, extensions: { $ref: "#/$defs/Extensions" } }, additionalProperties: !1 }, Ss = { oneOf: [{ type: "object", required: ["slot"], properties: { slot: { enum: ["before_character", "after_character", "before_examples", "after_examples", "before_scenario", "after_scenario", "author_note_top", "author_note_bottom", "prompt_top", "prompt_bottom", "before_chat", "personality_append", "scenario_append"] } }, additionalProperties: !1 }, { type: "object", required: ["slot", "depth"], properties: { slot: { const: "at_depth" }, depth: { type: "integer", minimum: 0 }, role: { enum: ["system", "user", "assistant"], default: "system" } }, additionalProperties: !1 }, { type: "object", required: ["slot", "name"], properties: { slot: { const: "named" }, name: { type: "string", minLength: 1 } }, additionalProperties: !1 }] }, ss = { type: "object", required: ["mode"], properties: { mode: { enum: ["always", "triggered", "manual"] }, triggers: { type: "array", items: { $ref: "#/$defs/Trigger" } }, secondary: { type: "object", required: ["logic", "keys"], properties: { logic: { enum: ["and_any", "and_all", "not_any", "not_all"] }, keys: { type: "array", minItems: 1, items: { $ref: "#/$defs/KeyPattern" } } }, additionalProperties: !1 }, probability: { type: "number", minimum: 0, maximum: 1, default: 1 }, group: { type: "object", required: ["names"], properties: { names: { type: "array", minItems: 1, items: { type: "string", minLength: 1 }, uniqueItems: !0 }, weight: { type: "number", minimum: 0, default: 100 }, select: { enum: ["weight", "order", "score"], default: "weight" } }, additionalProperties: !1, description: "Inclusion group (spec 6 step 6). In a book without a namespace, a select: weight group whose members, valid or not, all have weight 0 is the static check zero_weights (spec 3.1)." }, emits: { type: "array", items: { type: "string", minLength: 1 } }, recursion: { type: "object", properties: { triggerable_by_lore: { type: "boolean", default: !0 }, can_trigger: { type: "boolean", default: !0 } }, additionalProperties: !1 }, window: { type: "object", properties: { min_messages: { type: "integer", minimum: 0 }, max_messages: { type: "integer", minimum: 0 } }, additionalProperties: !1, description: "Chat length gates on the message count (spec 6 step 4); min_messages above max_messages is the static check window_range (spec 3.1)." }, timing: { type: "object", properties: { sticky: { type: "integer", minimum: 0, default: 0 }, cooldown: { type: "integer", minimum: 0, default: 0 } }, additionalProperties: !1, description: "In generations, derived from the path's activation history (spec 6.4). SillyTavern delay maps to window.min_messages." }, scan: { type: "object", properties: { depth: { oneOf: [{ type: "integer", minimum: 0 }, { const: "all" }], default: 2 }, include_names: { type: "boolean", default: !0 }, sources: { type: "array", items: { enum: ["chat", "character", "persona", "scenario", "lore"] }, uniqueItems: !0, default: ["chat"], description: 'Scan sources (spec 6 step 1). "lore" is accepted and has no effect in 0.1: text recursion reads the lore buffer whatever sources says (spec 6 step 7).' }, whole_words: { type: "boolean", default: !0 }, max_recursion: { oneOf: [{ type: "integer", minimum: 0 }, { const: "unlimited" }], default: 3, description: 'Recursion passes after the direct scan. 0 = off; "unlimited" = no bound; another pass runs only while some entry could be woken in it (spec 6 step 7).' } }, additionalProperties: !1, description: "Per-entry override of ScanSettings, member by member (no budget)." }, budget_exempt: { type: "boolean", default: !1 }, when: { description: "Reserved for the state module (0.2+). Consumers MUST preserve and MUST NOT interpret." }, greetings: { type: "array", items: { type: "integer", minimum: 0 }, uniqueItems: !0, description: "Only when the chat's selected greeting is one of these (spec 6 step 4). An empty list is the same as none (spec 4.2)." }, retrieval: { type: "boolean", default: !1, description: "Accepts retrieval evidence (spec 6.3)." } }, additionalProperties: !1 };
function Me(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Me.evaluated; h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0); let a = r, i = !1, l = null, o = r; if (s && typeof s == "object" && !Array.isArray(s)) {
    if (s.type === void 0 || !p.call(s, "type")) {
        let f = { instancePath: t, schemaPath: "#/oneOf/0/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [f] : e.push(f), r++;
    }
    if (s.keys === void 0 || !p.call(s, "keys")) {
        let f = { instancePath: t, schemaPath: "#/oneOf/0/required", keyword: "required", params: { missingProperty: "keys" }, message: "must have required property 'keys'" };
        e === null ? e = [f] : e.push(f), r++;
    }
    for (let f of Object.keys(s))
        if (!(f === "type" || f === "keys")) {
            let g = { instancePath: t, schemaPath: "#/oneOf/0/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: f }, message: "must NOT have additional properties" };
            e === null ? e = [g] : e.push(g), r++;
        }
    if (s.type !== void 0 && p.call(s, "type") && s.type !== "keyword") {
        let f = { instancePath: t + "/type", schemaPath: "#/oneOf/0/properties/type/const", keyword: "const", params: { allowedValue: "keyword" }, message: "must be equal to constant" };
        e === null ? e = [f] : e.push(f), r++;
    }
    if (s.keys !== void 0 && p.call(s, "keys")) {
        let f = s.keys;
        if (Array.isArray(f)) {
            if (f.length < 1) {
                let y = { instancePath: t + "/keys", schemaPath: "#/oneOf/0/properties/keys/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [y] : e.push(y), r++;
            }
            let g = f.length;
            for (let y = 0; y < g; y++) {
                let w = f[y], D = r, $ = !1, z = null, W = r;
                if (typeof w == "string") {
                    if (S(w) < 1) {
                        let b = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/0/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        e === null ? e = [b] : e.push(b), r++;
                    }
                }
                else {
                    let b = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [b] : e.push(b), r++;
                }
                var n = W === r;
                n && ($ = !0, z = 0);
                let d = r;
                if (w && typeof w == "object" && !Array.isArray(w)) {
                    if (w.text === void 0 || !p.call(w, "text")) {
                        let b = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/1/required", keyword: "required", params: { missingProperty: "text" }, message: "must have required property 'text'" };
                        e === null ? e = [b] : e.push(b), r++;
                    }
                    for (let b of Object.keys(w))
                        if (!(b === "text" || b === "case_sensitive" || b === "whole_words" || b === "prefix")) {
                            let x = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: b }, message: "must NOT have additional properties" };
                            e === null ? e = [x] : e.push(x), r++;
                        }
                    if (w.text !== void 0 && p.call(w, "text")) {
                        let b = w.text;
                        if (typeof b == "string") {
                            if (S(b) < 1) {
                                let x = { instancePath: t + "/keys/" + y + "/text", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/text/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [x] : e.push(x), r++;
                            }
                        }
                        else {
                            let x = { instancePath: t + "/keys/" + y + "/text", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [x] : e.push(x), r++;
                        }
                    }
                    if (w.case_sensitive !== void 0 && p.call(w, "case_sensitive") && typeof w.case_sensitive != "boolean") {
                        let b = { instancePath: t + "/keys/" + y + "/case_sensitive", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/case_sensitive/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                        e === null ? e = [b] : e.push(b), r++;
                    }
                    if (w.whole_words !== void 0 && p.call(w, "whole_words") && typeof w.whole_words != "boolean") {
                        let b = { instancePath: t + "/keys/" + y + "/whole_words", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/whole_words/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                        e === null ? e = [b] : e.push(b), r++;
                    }
                    if (w.prefix !== void 0 && p.call(w, "prefix") && typeof w.prefix != "boolean") {
                        let b = { instancePath: t + "/keys/" + y + "/prefix", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/prefix/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                        e === null ? e = [b] : e.push(b), r++;
                    }
                }
                else {
                    let b = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [b] : e.push(b), r++;
                }
                var n = d === r;
                if (n && $ ? ($ = !1, z = [z, 1]) : n && ($ = !0, z = 1), $)
                    r = D, e !== null && (D ? e.length = D : e = null);
                else {
                    let b = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf", keyword: "oneOf", params: { passingSchemas: z }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [b] : e.push(b), r++;
                }
            }
        }
        else {
            let g = { instancePath: t + "/keys", schemaPath: "#/oneOf/0/properties/keys/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [g] : e.push(g), r++;
        }
    }
}
else {
    let f = { instancePath: t, schemaPath: "#/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [f] : e.push(f), r++;
} var c = o === r; if (c) {
    i = !0, l = 0;
    var m = !0;
} let u = r; if (s && typeof s == "object" && !Array.isArray(s)) {
    if (s.type === void 0 || !p.call(s, "type")) {
        let f = { instancePath: t, schemaPath: "#/oneOf/1/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [f] : e.push(f), r++;
    }
    if (s.pattern === void 0 || !p.call(s, "pattern")) {
        let f = { instancePath: t, schemaPath: "#/oneOf/1/required", keyword: "required", params: { missingProperty: "pattern" }, message: "must have required property 'pattern'" };
        e === null ? e = [f] : e.push(f), r++;
    }
    for (let f of Object.keys(s))
        if (!(f === "type" || f === "pattern" || f === "flags")) {
            let g = { instancePath: t, schemaPath: "#/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: f }, message: "must NOT have additional properties" };
            e === null ? e = [g] : e.push(g), r++;
        }
    if (s.type !== void 0 && p.call(s, "type") && s.type !== "regex") {
        let f = { instancePath: t + "/type", schemaPath: "#/oneOf/1/properties/type/const", keyword: "const", params: { allowedValue: "regex" }, message: "must be equal to constant" };
        e === null ? e = [f] : e.push(f), r++;
    }
    if (s.pattern !== void 0 && p.call(s, "pattern")) {
        let f = s.pattern;
        if (typeof f == "string") {
            if (S(f) < 1) {
                let g = { instancePath: t + "/pattern", schemaPath: "#/oneOf/1/properties/pattern/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [g] : e.push(g), r++;
            }
        }
        else {
            let g = { instancePath: t + "/pattern", schemaPath: "#/oneOf/1/properties/pattern/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [g] : e.push(g), r++;
        }
    }
    if (s.flags !== void 0 && p.call(s, "flags")) {
        let f = s.flags;
        if (typeof f == "string") {
            if (!ls.test(f)) {
                let g = { instancePath: t + "/flags", schemaPath: "#/oneOf/1/properties/flags/pattern", keyword: "pattern", params: { pattern: "^[imsu]*$" }, message: 'must match pattern "^[imsu]*$"' };
                e === null ? e = [g] : e.push(g), r++;
            }
        }
        else {
            let g = { instancePath: t + "/flags", schemaPath: "#/oneOf/1/properties/flags/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [g] : e.push(g), r++;
        }
    }
}
else {
    let f = { instancePath: t, schemaPath: "#/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [f] : e.push(f), r++;
} var c = u === r; if (c && i)
    i = !1, l = [l, 1];
else {
    c && (i = !0, l = 1, m !== !0 && (m = !0));
    let f = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        if (s.type === void 0 || !p.call(s, "type")) {
            let y = { instancePath: t, schemaPath: "#/oneOf/2/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
            e === null ? e = [y] : e.push(y), r++;
        }
        if (s.tag === void 0 || !p.call(s, "tag")) {
            let y = { instancePath: t, schemaPath: "#/oneOf/2/required", keyword: "required", params: { missingProperty: "tag" }, message: "must have required property 'tag'" };
            e === null ? e = [y] : e.push(y), r++;
        }
        for (let y of Object.keys(s))
            if (!(y === "type" || y === "tag")) {
                let w = { instancePath: t, schemaPath: "#/oneOf/2/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: y }, message: "must NOT have additional properties" };
                e === null ? e = [w] : e.push(w), r++;
            }
        if (s.type !== void 0 && p.call(s, "type") && s.type !== "tag") {
            let y = { instancePath: t + "/type", schemaPath: "#/oneOf/2/properties/type/const", keyword: "const", params: { allowedValue: "tag" }, message: "must be equal to constant" };
            e === null ? e = [y] : e.push(y), r++;
        }
        if (s.tag !== void 0 && p.call(s, "tag")) {
            let y = s.tag;
            if (typeof y == "string") {
                if (S(y) < 1) {
                    let w = { instancePath: t + "/tag", schemaPath: "#/oneOf/2/properties/tag/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                    e === null ? e = [w] : e.push(w), r++;
                }
            }
            else {
                let w = { instancePath: t + "/tag", schemaPath: "#/oneOf/2/properties/tag/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [w] : e.push(w), r++;
            }
        }
    }
    else {
        let y = { instancePath: t, schemaPath: "#/oneOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        e === null ? e = [y] : e.push(y), r++;
    }
    var c = f === r;
    c && i ? (i = !1, l = [l, 2]) : c && (i = !0, l = 2, m !== !0 && (m = !0));
} if (i)
    r = a, e !== null && (a ? e.length = a : e = null);
else {
    let f = { instancePath: t, schemaPath: "#/oneOf", keyword: "oneOf", params: { passingSchemas: l }, message: "must match exactly one schema in oneOf" };
    e === null ? e = [f] : e.push(f), r++;
} return Me.errors = e, h.props = m, r === 0; }
Me.evaluated = { dynamicProps: !0, dynamicItems: !1 };
function Re(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Re.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.mode === void 0 || !p.call(s, "mode")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "mode" }, message: "must have required property 'mode'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    for (let o of Object.keys(s))
        if (!p.call(ss.properties, o)) {
            let n = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: o }, message: "must NOT have additional properties" };
            e === null ? e = [n] : e.push(n), r++;
        }
    if (s.mode !== void 0 && p.call(s, "mode")) {
        let o = s.mode;
        if (!(o === "always" || o === "triggered" || o === "manual")) {
            let n = { instancePath: t + "/mode", schemaPath: "#/properties/mode/enum", keyword: "enum", params: { allowedValues: ss.properties.mode.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.triggers !== void 0 && p.call(s, "triggers")) {
        let o = s.triggers;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++)
                Me(o[m], { instancePath: t + "/triggers/" + m, parentData: o, parentDataProperty: m, rootData: P, dynamicAnchors: v }) || (e = e === null ? Me.errors : e.concat(Me.errors), r = e.length);
        }
        else {
            let n = { instancePath: t + "/triggers", schemaPath: "#/properties/triggers/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.secondary !== void 0 && p.call(s, "secondary")) {
        let o = s.secondary;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            if (o.logic === void 0 || !p.call(o, "logic")) {
                let n = { instancePath: t + "/secondary", schemaPath: "#/properties/secondary/required", keyword: "required", params: { missingProperty: "logic" }, message: "must have required property 'logic'" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.keys === void 0 || !p.call(o, "keys")) {
                let n = { instancePath: t + "/secondary", schemaPath: "#/properties/secondary/required", keyword: "required", params: { missingProperty: "keys" }, message: "must have required property 'keys'" };
                e === null ? e = [n] : e.push(n), r++;
            }
            for (let n of Object.keys(o))
                if (!(n === "logic" || n === "keys")) {
                    let m = { instancePath: t + "/secondary", schemaPath: "#/properties/secondary/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.logic !== void 0 && p.call(o, "logic")) {
                let n = o.logic;
                if (!(n === "and_any" || n === "and_all" || n === "not_any" || n === "not_all")) {
                    let m = { instancePath: t + "/secondary/logic", schemaPath: "#/properties/secondary/properties/logic/enum", keyword: "enum", params: { allowedValues: ss.properties.secondary.properties.logic.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.keys !== void 0 && p.call(o, "keys")) {
                let n = o.keys;
                if (Array.isArray(n)) {
                    if (n.length < 1) {
                        let u = { instancePath: t + "/secondary/keys", schemaPath: "#/properties/secondary/properties/keys/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                        e === null ? e = [u] : e.push(u), r++;
                    }
                    let m = n.length;
                    for (let u = 0; u < m; u++) {
                        let c = n[u], f = r, g = !1, y = null, w = r;
                        if (typeof c == "string") {
                            if (S(c) < 1) {
                                let $ = { instancePath: t + "/secondary/keys/" + u, schemaPath: "#/$defs/KeyPattern/oneOf/0/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [$] : e.push($), r++;
                            }
                        }
                        else {
                            let $ = { instancePath: t + "/secondary/keys/" + u, schemaPath: "#/$defs/KeyPattern/oneOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [$] : e.push($), r++;
                        }
                        var a = w === r;
                        a && (g = !0, y = 0);
                        let D = r;
                        if (c && typeof c == "object" && !Array.isArray(c)) {
                            if (c.text === void 0 || !p.call(c, "text")) {
                                let $ = { instancePath: t + "/secondary/keys/" + u, schemaPath: "#/$defs/KeyPattern/oneOf/1/required", keyword: "required", params: { missingProperty: "text" }, message: "must have required property 'text'" };
                                e === null ? e = [$] : e.push($), r++;
                            }
                            for (let $ of Object.keys(c))
                                if (!($ === "text" || $ === "case_sensitive" || $ === "whole_words" || $ === "prefix")) {
                                    let z = { instancePath: t + "/secondary/keys/" + u, schemaPath: "#/$defs/KeyPattern/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: $ }, message: "must NOT have additional properties" };
                                    e === null ? e = [z] : e.push(z), r++;
                                }
                            if (c.text !== void 0 && p.call(c, "text")) {
                                let $ = c.text;
                                if (typeof $ == "string") {
                                    if (S($) < 1) {
                                        let z = { instancePath: t + "/secondary/keys/" + u + "/text", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/text/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                        e === null ? e = [z] : e.push(z), r++;
                                    }
                                }
                                else {
                                    let z = { instancePath: t + "/secondary/keys/" + u + "/text", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                    e === null ? e = [z] : e.push(z), r++;
                                }
                            }
                            if (c.case_sensitive !== void 0 && p.call(c, "case_sensitive") && typeof c.case_sensitive != "boolean") {
                                let $ = { instancePath: t + "/secondary/keys/" + u + "/case_sensitive", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/case_sensitive/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                e === null ? e = [$] : e.push($), r++;
                            }
                            if (c.whole_words !== void 0 && p.call(c, "whole_words") && typeof c.whole_words != "boolean") {
                                let $ = { instancePath: t + "/secondary/keys/" + u + "/whole_words", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/whole_words/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                e === null ? e = [$] : e.push($), r++;
                            }
                            if (c.prefix !== void 0 && p.call(c, "prefix") && typeof c.prefix != "boolean") {
                                let $ = { instancePath: t + "/secondary/keys/" + u + "/prefix", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/prefix/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                e === null ? e = [$] : e.push($), r++;
                            }
                        }
                        else {
                            let $ = { instancePath: t + "/secondary/keys/" + u, schemaPath: "#/$defs/KeyPattern/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                            e === null ? e = [$] : e.push($), r++;
                        }
                        var a = D === r;
                        if (a && g ? (g = !1, y = [y, 1]) : a && (g = !0, y = 1), g)
                            r = f, e !== null && (f ? e.length = f : e = null);
                        else {
                            let $ = { instancePath: t + "/secondary/keys/" + u, schemaPath: "#/$defs/KeyPattern/oneOf", keyword: "oneOf", params: { passingSchemas: y }, message: "must match exactly one schema in oneOf" };
                            e === null ? e = [$] : e.push($), r++;
                        }
                    }
                }
                else {
                    let m = { instancePath: t + "/secondary/keys", schemaPath: "#/properties/secondary/properties/keys/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/secondary", schemaPath: "#/properties/secondary/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.probability !== void 0 && p.call(s, "probability")) {
        let o = s.probability;
        if (typeof o == "number") {
            if (o > 1 || isNaN(o)) {
                let n = { instancePath: t + "/probability", schemaPath: "#/properties/probability/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1 }, message: "must be <= 1" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o < 0 || isNaN(o)) {
                let n = { instancePath: t + "/probability", schemaPath: "#/properties/probability/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                e === null ? e = [n] : e.push(n), r++;
            }
        }
        else {
            let n = { instancePath: t + "/probability", schemaPath: "#/properties/probability/type", keyword: "type", params: { type: "number" }, message: "must be number" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.group !== void 0 && p.call(s, "group")) {
        let o = s.group;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            if (o.names === void 0 || !p.call(o, "names")) {
                let n = { instancePath: t + "/group", schemaPath: "#/properties/group/required", keyword: "required", params: { missingProperty: "names" }, message: "must have required property 'names'" };
                e === null ? e = [n] : e.push(n), r++;
            }
            for (let n of Object.keys(o))
                if (!(n === "names" || n === "weight" || n === "select")) {
                    let m = { instancePath: t + "/group", schemaPath: "#/properties/group/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.names !== void 0 && p.call(o, "names")) {
                let n = o.names;
                if (Array.isArray(n)) {
                    if (n.length < 1) {
                        let f = { instancePath: t + "/group/names", schemaPath: "#/properties/group/properties/names/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                        e === null ? e = [f] : e.push(f), r++;
                    }
                    let m = n.length;
                    for (let f = 0; f < m; f++) {
                        let g = n[f];
                        if (typeof g == "string") {
                            if (S(g) < 1) {
                                let y = { instancePath: t + "/group/names/" + f, schemaPath: "#/properties/group/properties/names/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [y] : e.push(y), r++;
                            }
                        }
                        else {
                            let y = { instancePath: t + "/group/names/" + f, schemaPath: "#/properties/group/properties/names/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [y] : e.push(y), r++;
                        }
                    }
                    let u = n.length, c;
                    if (u > 1) {
                        let f = {};
                        for (; u--;) {
                            let g = n[u];
                            if (typeof g == "string") {
                                if (typeof f[g] == "number") {
                                    c = f[g];
                                    let y = { instancePath: t + "/group/names", schemaPath: "#/properties/group/properties/names/uniqueItems", keyword: "uniqueItems", params: { i: u, j: c }, message: "must NOT have duplicate items (items ## " + c + " and " + u + " are identical)" };
                                    e === null ? e = [y] : e.push(y), r++;
                                    break;
                                }
                                f[g] = u;
                            }
                        }
                    }
                }
                else {
                    let m = { instancePath: t + "/group/names", schemaPath: "#/properties/group/properties/names/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.weight !== void 0 && p.call(o, "weight")) {
                let n = o.weight;
                if (typeof n == "number") {
                    if (n < 0 || isNaN(n)) {
                        let m = { instancePath: t + "/group/weight", schemaPath: "#/properties/group/properties/weight/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                        e === null ? e = [m] : e.push(m), r++;
                    }
                }
                else {
                    let m = { instancePath: t + "/group/weight", schemaPath: "#/properties/group/properties/weight/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.select !== void 0 && p.call(o, "select")) {
                let n = o.select;
                if (!(n === "weight" || n === "order" || n === "score")) {
                    let m = { instancePath: t + "/group/select", schemaPath: "#/properties/group/properties/select/enum", keyword: "enum", params: { allowedValues: ss.properties.group.properties.select.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/group", schemaPath: "#/properties/group/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.emits !== void 0 && p.call(s, "emits")) {
        let o = s.emits;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++) {
                let u = o[m];
                if (typeof u == "string") {
                    if (S(u) < 1) {
                        let c = { instancePath: t + "/emits/" + m, schemaPath: "#/properties/emits/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        e === null ? e = [c] : e.push(c), r++;
                    }
                }
                else {
                    let c = { instancePath: t + "/emits/" + m, schemaPath: "#/properties/emits/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [c] : e.push(c), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/emits", schemaPath: "#/properties/emits/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.recursion !== void 0 && p.call(s, "recursion")) {
        let o = s.recursion;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!(n === "triggerable_by_lore" || n === "can_trigger")) {
                    let m = { instancePath: t + "/recursion", schemaPath: "#/properties/recursion/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.triggerable_by_lore !== void 0 && p.call(o, "triggerable_by_lore") && typeof o.triggerable_by_lore != "boolean") {
                let n = { instancePath: t + "/recursion/triggerable_by_lore", schemaPath: "#/properties/recursion/properties/triggerable_by_lore/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.can_trigger !== void 0 && p.call(o, "can_trigger") && typeof o.can_trigger != "boolean") {
                let n = { instancePath: t + "/recursion/can_trigger", schemaPath: "#/properties/recursion/properties/can_trigger/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
        }
        else {
            let n = { instancePath: t + "/recursion", schemaPath: "#/properties/recursion/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.window !== void 0 && p.call(s, "window")) {
        let o = s.window;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!(n === "min_messages" || n === "max_messages")) {
                    let m = { instancePath: t + "/window", schemaPath: "#/properties/window/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.min_messages !== void 0 && p.call(o, "min_messages")) {
                let n = o.min_messages;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let m = { instancePath: t + "/window/min_messages", schemaPath: "#/properties/window/properties/min_messages/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [m] : e.push(m), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let m = { instancePath: t + "/window/min_messages", schemaPath: "#/properties/window/properties/min_messages/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.max_messages !== void 0 && p.call(o, "max_messages")) {
                let n = o.max_messages;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let m = { instancePath: t + "/window/max_messages", schemaPath: "#/properties/window/properties/max_messages/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [m] : e.push(m), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let m = { instancePath: t + "/window/max_messages", schemaPath: "#/properties/window/properties/max_messages/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/window", schemaPath: "#/properties/window/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.timing !== void 0 && p.call(s, "timing")) {
        let o = s.timing;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!(n === "sticky" || n === "cooldown")) {
                    let m = { instancePath: t + "/timing", schemaPath: "#/properties/timing/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.sticky !== void 0 && p.call(o, "sticky")) {
                let n = o.sticky;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let m = { instancePath: t + "/timing/sticky", schemaPath: "#/properties/timing/properties/sticky/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [m] : e.push(m), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let m = { instancePath: t + "/timing/sticky", schemaPath: "#/properties/timing/properties/sticky/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.cooldown !== void 0 && p.call(o, "cooldown")) {
                let n = o.cooldown;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let m = { instancePath: t + "/timing/cooldown", schemaPath: "#/properties/timing/properties/cooldown/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [m] : e.push(m), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let m = { instancePath: t + "/timing/cooldown", schemaPath: "#/properties/timing/properties/cooldown/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/timing", schemaPath: "#/properties/timing/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.scan !== void 0 && p.call(s, "scan")) {
        let o = s.scan;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!(n === "depth" || n === "include_names" || n === "sources" || n === "whole_words" || n === "max_recursion")) {
                    let m = { instancePath: t + "/scan", schemaPath: "#/properties/scan/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.depth !== void 0 && p.call(o, "depth")) {
                let n = o.depth, m = r, u = !1, c = null, f = r;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/properties/scan/properties/depth/oneOf/0/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/properties/scan/properties/depth/oneOf/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var i = f === r;
                i && (u = !0, c = 0);
                let g = r;
                if (n !== "all") {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/properties/scan/properties/depth/oneOf/1/const", keyword: "const", params: { allowedValue: "all" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var i = g === r;
                if (i && u ? (u = !1, c = [c, 1]) : i && (u = !0, c = 1), u)
                    r = m, e !== null && (m ? e.length = m : e = null);
                else {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/properties/scan/properties/depth/oneOf", keyword: "oneOf", params: { passingSchemas: c }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), r++;
                }
            }
            if (o.include_names !== void 0 && p.call(o, "include_names") && typeof o.include_names != "boolean") {
                let n = { instancePath: t + "/scan/include_names", schemaPath: "#/properties/scan/properties/include_names/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.sources !== void 0 && p.call(o, "sources")) {
                let n = o.sources;
                if (Array.isArray(n)) {
                    let m = n.length;
                    for (let f = 0; f < m; f++) {
                        let g = n[f];
                        if (!(g === "chat" || g === "character" || g === "persona" || g === "scenario" || g === "lore")) {
                            let y = { instancePath: t + "/scan/sources/" + f, schemaPath: "#/properties/scan/properties/sources/items/enum", keyword: "enum", params: { allowedValues: ss.properties.scan.properties.sources.items.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [y] : e.push(y), r++;
                        }
                    }
                    let u = n.length, c;
                    if (u > 1) {
                        e: for (; u--;)
                            for (c = u; c--;)
                                if (J(n[u], n[c])) {
                                    let f = { instancePath: t + "/scan/sources", schemaPath: "#/properties/scan/properties/sources/uniqueItems", keyword: "uniqueItems", params: { i: u, j: c }, message: "must NOT have duplicate items (items ## " + c + " and " + u + " are identical)" };
                                    e === null ? e = [f] : e.push(f), r++;
                                    break e;
                                }
                    }
                }
                else {
                    let m = { instancePath: t + "/scan/sources", schemaPath: "#/properties/scan/properties/sources/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.whole_words !== void 0 && p.call(o, "whole_words") && typeof o.whole_words != "boolean") {
                let n = { instancePath: t + "/scan/whole_words", schemaPath: "#/properties/scan/properties/whole_words/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.max_recursion !== void 0 && p.call(o, "max_recursion")) {
                let n = o.max_recursion, m = r, u = !1, c = null, f = r;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/properties/scan/properties/max_recursion/oneOf/0/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/properties/scan/properties/max_recursion/oneOf/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var l = f === r;
                l && (u = !0, c = 0);
                let g = r;
                if (n !== "unlimited") {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/properties/scan/properties/max_recursion/oneOf/1/const", keyword: "const", params: { allowedValue: "unlimited" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var l = g === r;
                if (l && u ? (u = !1, c = [c, 1]) : l && (u = !0, c = 1), u)
                    r = m, e !== null && (m ? e.length = m : e = null);
                else {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/properties/scan/properties/max_recursion/oneOf", keyword: "oneOf", params: { passingSchemas: c }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/scan", schemaPath: "#/properties/scan/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.budget_exempt !== void 0 && p.call(s, "budget_exempt") && typeof s.budget_exempt != "boolean") {
        let o = { instancePath: t + "/budget_exempt", schemaPath: "#/properties/budget_exempt/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.greetings !== void 0 && p.call(s, "greetings")) {
        let o = s.greetings;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let c = 0; c < n; c++) {
                let f = o[c];
                if (!(typeof f == "number" && !(f % 1) && !isNaN(f))) {
                    let g = { instancePath: t + "/greetings/" + c, schemaPath: "#/properties/greetings/items/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [g] : e.push(g), r++;
                }
                if (typeof f == "number" && (f < 0 || isNaN(f))) {
                    let g = { instancePath: t + "/greetings/" + c, schemaPath: "#/properties/greetings/items/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [g] : e.push(g), r++;
                }
            }
            let m = o.length, u;
            if (m > 1) {
                let c = {};
                for (; m--;) {
                    let f = o[m];
                    if (typeof f == "number" && !(f % 1) && !isNaN(f)) {
                        if (typeof c[f] == "number") {
                            u = c[f];
                            let g = { instancePath: t + "/greetings", schemaPath: "#/properties/greetings/uniqueItems", keyword: "uniqueItems", params: { i: m, j: u }, message: "must NOT have duplicate items (items ## " + u + " and " + m + " are identical)" };
                            e === null ? e = [g] : e.push(g), r++;
                            break;
                        }
                        c[f] = m;
                    }
                }
            }
        }
        else {
            let n = { instancePath: t + "/greetings", schemaPath: "#/properties/greetings/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.retrieval !== void 0 && p.call(s, "retrieval") && typeof s.retrieval != "boolean") {
        let o = { instancePath: t + "/retrieval", schemaPath: "#/properties/retrieval/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [o] : e.push(o), r++;
    }
}
else {
    let o = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [o] : e.push(o), r++;
} return Re.errors = e, r === 0; }
Re.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function Ve(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Ve.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.id === void 0 || !p.call(s, "id")) {
        let l = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.content === void 0 || !p.call(s, "content")) {
        let l = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "content" }, message: "must have required property 'content'" };
        e === null ? e = [l] : e.push(l), r++;
    }
    for (let l of Object.keys(s))
        if (!p.call(nr.properties, l)) {
            let o = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: l }, message: "must NOT have additional properties" };
            e === null ? e = [o] : e.push(o), r++;
        }
    if (s.id !== void 0 && p.call(s, "id")) {
        let l = s.id;
        if (typeof l == "string") {
            if (S(l) < 1) {
                let o = { instancePath: t + "/id", schemaPath: "#/properties/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [o] : e.push(o), r++;
            }
        }
        else {
            let o = { instancePath: t + "/id", schemaPath: "#/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [o] : e.push(o), r++;
        }
    }
    if (s.title !== void 0 && p.call(s, "title") && typeof s.title != "string") {
        let l = { instancePath: t + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.content !== void 0 && p.call(s, "content") && typeof s.content != "string") {
        let l = { instancePath: t + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.parent !== void 0 && p.call(s, "parent") && typeof s.parent != "string") {
        let l = { instancePath: t + "/parent", schemaPath: "#/properties/parent/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.enabled !== void 0 && p.call(s, "enabled") && typeof s.enabled != "boolean") {
        let l = { instancePath: t + "/enabled", schemaPath: "#/properties/enabled/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.comment !== void 0 && p.call(s, "comment") && typeof s.comment != "string") {
        let l = { instancePath: t + "/comment", schemaPath: "#/properties/comment/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.language !== void 0 && p.call(s, "language") && typeof s.language != "string") {
        let l = { instancePath: t + "/language", schemaPath: "#/properties/language/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.tags !== void 0 && p.call(s, "tags")) {
        let l = s.tags;
        if (Array.isArray(l)) {
            let o = l.length;
            for (let n = 0; n < o; n++)
                if (typeof l[n] != "string") {
                    let m = { instancePath: t + "/tags/" + n, schemaPath: "#/properties/tags/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [m] : e.push(m), r++;
                }
        }
        else {
            let o = { instancePath: t + "/tags", schemaPath: "#/properties/tags/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [o] : e.push(o), r++;
        }
    }
    if (s.activation !== void 0 && p.call(s, "activation") && (Re(s.activation, { instancePath: t + "/activation", parentData: s, parentDataProperty: "activation", rootData: P, dynamicAnchors: v }) || (e = e === null ? Re.errors : e.concat(Re.errors), r = e.length)), s.placement !== void 0 && p.call(s, "placement")) {
        let l = s.placement, o = r, n = !1, m = null, u = r;
        if (l && typeof l == "object" && !Array.isArray(l)) {
            if (l.slot === void 0 || !p.call(l, "slot")) {
                let f = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/0/required", keyword: "required", params: { missingProperty: "slot" }, message: "must have required property 'slot'" };
                e === null ? e = [f] : e.push(f), r++;
            }
            for (let f of Object.keys(l))
                if (f !== "slot") {
                    let g = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/0/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: f }, message: "must NOT have additional properties" };
                    e === null ? e = [g] : e.push(g), r++;
                }
            if (l.slot !== void 0 && p.call(l, "slot")) {
                let f = l.slot;
                if (!(f === "before_character" || f === "after_character" || f === "before_examples" || f === "after_examples" || f === "before_scenario" || f === "after_scenario" || f === "author_note_top" || f === "author_note_bottom" || f === "prompt_top" || f === "prompt_bottom" || f === "before_chat" || f === "personality_append" || f === "scenario_append")) {
                    let g = { instancePath: t + "/placement/slot", schemaPath: "#/$defs/Placement/oneOf/0/properties/slot/enum", keyword: "enum", params: { allowedValues: Ss.oneOf[0].properties.slot.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [g] : e.push(g), r++;
                }
            }
        }
        else {
            let f = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [f] : e.push(f), r++;
        }
        var i = u === r;
        if (i) {
            n = !0, m = 0;
            var a = !0;
        }
        let c = r;
        if (l && typeof l == "object" && !Array.isArray(l)) {
            if (l.slot === void 0 || !p.call(l, "slot")) {
                let f = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/1/required", keyword: "required", params: { missingProperty: "slot" }, message: "must have required property 'slot'" };
                e === null ? e = [f] : e.push(f), r++;
            }
            if (l.depth === void 0 || !p.call(l, "depth")) {
                let f = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/1/required", keyword: "required", params: { missingProperty: "depth" }, message: "must have required property 'depth'" };
                e === null ? e = [f] : e.push(f), r++;
            }
            for (let f of Object.keys(l))
                if (!(f === "slot" || f === "depth" || f === "role")) {
                    let g = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: f }, message: "must NOT have additional properties" };
                    e === null ? e = [g] : e.push(g), r++;
                }
            if (l.slot !== void 0 && p.call(l, "slot") && l.slot !== "at_depth") {
                let f = { instancePath: t + "/placement/slot", schemaPath: "#/$defs/Placement/oneOf/1/properties/slot/const", keyword: "const", params: { allowedValue: "at_depth" }, message: "must be equal to constant" };
                e === null ? e = [f] : e.push(f), r++;
            }
            if (l.depth !== void 0 && p.call(l, "depth")) {
                let f = l.depth;
                if (!(typeof f == "number" && !(f % 1) && !isNaN(f))) {
                    let g = { instancePath: t + "/placement/depth", schemaPath: "#/$defs/Placement/oneOf/1/properties/depth/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [g] : e.push(g), r++;
                }
                if (typeof f == "number" && (f < 0 || isNaN(f))) {
                    let g = { instancePath: t + "/placement/depth", schemaPath: "#/$defs/Placement/oneOf/1/properties/depth/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [g] : e.push(g), r++;
                }
            }
            if (l.role !== void 0 && p.call(l, "role")) {
                let f = l.role;
                if (!(f === "system" || f === "user" || f === "assistant")) {
                    let g = { instancePath: t + "/placement/role", schemaPath: "#/$defs/Placement/oneOf/1/properties/role/enum", keyword: "enum", params: { allowedValues: Ss.oneOf[1].properties.role.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [g] : e.push(g), r++;
                }
            }
        }
        else {
            let f = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [f] : e.push(f), r++;
        }
        var i = c === r;
        if (i && n)
            n = !1, m = [m, 1];
        else {
            i && (n = !0, m = 1, a !== !0 && (a = !0));
            let f = r;
            if (l && typeof l == "object" && !Array.isArray(l)) {
                if (l.slot === void 0 || !p.call(l, "slot")) {
                    let y = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/2/required", keyword: "required", params: { missingProperty: "slot" }, message: "must have required property 'slot'" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                if (l.name === void 0 || !p.call(l, "name")) {
                    let y = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/2/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                for (let y of Object.keys(l))
                    if (!(y === "slot" || y === "name")) {
                        let w = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/2/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: y }, message: "must NOT have additional properties" };
                        e === null ? e = [w] : e.push(w), r++;
                    }
                if (l.slot !== void 0 && p.call(l, "slot") && l.slot !== "named") {
                    let y = { instancePath: t + "/placement/slot", schemaPath: "#/$defs/Placement/oneOf/2/properties/slot/const", keyword: "const", params: { allowedValue: "named" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                if (l.name !== void 0 && p.call(l, "name")) {
                    let y = l.name;
                    if (typeof y == "string") {
                        if (S(y) < 1) {
                            let w = { instancePath: t + "/placement/name", schemaPath: "#/$defs/Placement/oneOf/2/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                            e === null ? e = [w] : e.push(w), r++;
                        }
                    }
                    else {
                        let w = { instancePath: t + "/placement/name", schemaPath: "#/$defs/Placement/oneOf/2/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        e === null ? e = [w] : e.push(w), r++;
                    }
                }
            }
            else {
                let y = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                e === null ? e = [y] : e.push(y), r++;
            }
            var i = f === r;
            i && n ? (n = !1, m = [m, 2]) : i && (n = !0, m = 2, a !== !0 && (a = !0));
        }
        if (n)
            r = o, e !== null && (o ? e.length = o : e = null);
        else {
            let f = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf", keyword: "oneOf", params: { passingSchemas: m }, message: "must match exactly one schema in oneOf" };
            e === null ? e = [f] : e.push(f), r++;
        }
    }
    if (s.order !== void 0 && p.call(s, "order") && typeof s.order != "number") {
        let l = { instancePath: t + "/order", schemaPath: "#/properties/order/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.priority !== void 0 && p.call(s, "priority") && typeof s.priority != "number") {
        let l = { instancePath: t + "/priority", schemaPath: "#/properties/priority/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.extensions !== void 0 && p.call(s, "extensions")) {
        let l = s.extensions;
        if (!(l && typeof l == "object" && !Array.isArray(l))) {
            let o = { instancePath: t + "/extensions", schemaPath: "#/$defs/Extensions/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [o] : e.push(o), r++;
        }
    }
}
else {
    let l = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [l] : e.push(l), r++;
} return Ve.errors = e, r === 0; }
Ve.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function os(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = os.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.format === void 0 || !p.call(s, "format")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "format" }, message: "must have required property 'format'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.version === void 0 || !p.call(s, "version")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "version" }, message: "must have required property 'version'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.book === void 0 || !p.call(s, "book")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "book" }, message: "must have required property 'book'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.entries === void 0 || !p.call(s, "entries")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "entries" }, message: "must have required property 'entries'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    for (let o of Object.keys(s))
        if (!(o === "$schema" || o === "format" || o === "version" || o === "book" || o === "scan" || o === "entries" || o === "extensions" || o === "joiner")) {
            let n = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: o }, message: "must NOT have additional properties" };
            e === null ? e = [n] : e.push(n), r++;
        }
    if (s.$schema !== void 0 && p.call(s, "$schema") && typeof s.$schema != "string") {
        let o = { instancePath: t + "/$schema", schemaPath: "#/properties/%24schema/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.format !== void 0 && p.call(s, "format") && s.format !== "mors.lore") {
        let o = { instancePath: t + "/format", schemaPath: "#/properties/format/const", keyword: "const", params: { allowedValue: "mors.lore" }, message: "must be equal to constant" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.version !== void 0 && p.call(s, "version") && s.version !== "0.1") {
        let o = { instancePath: t + "/version", schemaPath: "#/properties/version/const", keyword: "const", params: { allowedValue: "0.1" }, message: "must be equal to constant" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.book !== void 0 && p.call(s, "book")) {
        let o = s.book;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            if (o.name === void 0 || !p.call(o, "name")) {
                let n = { instancePath: t + "/book", schemaPath: "#/$defs/BookMeta/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                e === null ? e = [n] : e.push(n), r++;
            }
            for (let n of Object.keys(o))
                if (!p.call(ir.properties, n)) {
                    let m = { instancePath: t + "/book", schemaPath: "#/$defs/BookMeta/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.id !== void 0 && p.call(o, "id") && typeof o.id != "string") {
                let n = { instancePath: t + "/book/id", schemaPath: "#/$defs/BookMeta/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.name !== void 0 && p.call(o, "name") && typeof o.name != "string") {
                let n = { instancePath: t + "/book/name", schemaPath: "#/$defs/BookMeta/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.description !== void 0 && p.call(o, "description") && typeof o.description != "string") {
                let n = { instancePath: t + "/book/description", schemaPath: "#/$defs/BookMeta/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.language !== void 0 && p.call(o, "language") && typeof o.language != "string") {
                let n = { instancePath: t + "/book/language", schemaPath: "#/$defs/BookMeta/properties/language/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.authors !== void 0 && p.call(o, "authors")) {
                let n = o.authors;
                if (Array.isArray(n)) {
                    let m = n.length;
                    for (let u = 0; u < m; u++)
                        if (typeof n[u] != "string") {
                            let c = { instancePath: t + "/book/authors/" + u, schemaPath: "#/$defs/BookMeta/properties/authors/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [c] : e.push(c), r++;
                        }
                }
                else {
                    let m = { instancePath: t + "/book/authors", schemaPath: "#/$defs/BookMeta/properties/authors/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.license !== void 0 && p.call(o, "license") && typeof o.license != "string") {
                let n = { instancePath: t + "/book/license", schemaPath: "#/$defs/BookMeta/properties/license/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.source !== void 0 && p.call(o, "source")) {
                let n = o.source;
                if (Array.isArray(n)) {
                    let m = n.length;
                    for (let u = 0; u < m; u++)
                        if (typeof n[u] != "string") {
                            let c = { instancePath: t + "/book/source/" + u, schemaPath: "#/$defs/BookMeta/properties/source/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [c] : e.push(c), r++;
                        }
                }
                else {
                    let m = { instancePath: t + "/book/source", schemaPath: "#/$defs/BookMeta/properties/source/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.revision !== void 0 && p.call(o, "revision") && typeof o.revision != "string") {
                let n = { instancePath: t + "/book/revision", schemaPath: "#/$defs/BookMeta/properties/revision/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.tags !== void 0 && p.call(o, "tags")) {
                let n = o.tags;
                if (Array.isArray(n)) {
                    let m = n.length;
                    for (let u = 0; u < m; u++)
                        if (typeof n[u] != "string") {
                            let c = { instancePath: t + "/book/tags/" + u, schemaPath: "#/$defs/BookMeta/properties/tags/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [c] : e.push(c), r++;
                        }
                }
                else {
                    let m = { instancePath: t + "/book/tags", schemaPath: "#/$defs/BookMeta/properties/tags/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.namespace !== void 0 && p.call(o, "namespace")) {
                let n = o.namespace;
                if (typeof n == "string") {
                    if (S(n) < 1) {
                        let m = { instancePath: t + "/book/namespace", schemaPath: "#/$defs/BookMeta/properties/namespace/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        e === null ? e = [m] : e.push(m), r++;
                    }
                }
                else {
                    let m = { instancePath: t + "/book/namespace", schemaPath: "#/$defs/BookMeta/properties/namespace/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/book", schemaPath: "#/$defs/BookMeta/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.scan !== void 0 && p.call(s, "scan")) {
        let o = s.scan;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!(n === "depth" || n === "include_names" || n === "sources" || n === "whole_words" || n === "max_recursion" || n === "budget")) {
                    let m = { instancePath: t + "/scan", schemaPath: "#/$defs/ScanSettings/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.depth !== void 0 && p.call(o, "depth")) {
                let n = o.depth, m = r, u = !1, c = null, f = r;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/$defs/ScanSettings/properties/depth/oneOf/0/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/$defs/ScanSettings/properties/depth/oneOf/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var a = f === r;
                a && (u = !0, c = 0);
                let g = r;
                if (n !== "all") {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/$defs/ScanSettings/properties/depth/oneOf/1/const", keyword: "const", params: { allowedValue: "all" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var a = g === r;
                if (a && u ? (u = !1, c = [c, 1]) : a && (u = !0, c = 1), u)
                    r = m, e !== null && (m ? e.length = m : e = null);
                else {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/$defs/ScanSettings/properties/depth/oneOf", keyword: "oneOf", params: { passingSchemas: c }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), r++;
                }
            }
            if (o.include_names !== void 0 && p.call(o, "include_names") && typeof o.include_names != "boolean") {
                let n = { instancePath: t + "/scan/include_names", schemaPath: "#/$defs/ScanSettings/properties/include_names/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.sources !== void 0 && p.call(o, "sources")) {
                let n = o.sources;
                if (Array.isArray(n)) {
                    let m = n.length;
                    for (let f = 0; f < m; f++) {
                        let g = n[f];
                        if (!(g === "chat" || g === "character" || g === "persona" || g === "scenario" || g === "lore")) {
                            let y = { instancePath: t + "/scan/sources/" + f, schemaPath: "#/$defs/ScanSettings/properties/sources/items/enum", keyword: "enum", params: { allowedValues: ar.properties.sources.items.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [y] : e.push(y), r++;
                        }
                    }
                    let u = n.length, c;
                    if (u > 1) {
                        e: for (; u--;)
                            for (c = u; c--;)
                                if (J(n[u], n[c])) {
                                    let f = { instancePath: t + "/scan/sources", schemaPath: "#/$defs/ScanSettings/properties/sources/uniqueItems", keyword: "uniqueItems", params: { i: u, j: c }, message: "must NOT have duplicate items (items ## " + c + " and " + u + " are identical)" };
                                    e === null ? e = [f] : e.push(f), r++;
                                    break e;
                                }
                    }
                }
                else {
                    let m = { instancePath: t + "/scan/sources", schemaPath: "#/$defs/ScanSettings/properties/sources/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.whole_words !== void 0 && p.call(o, "whole_words") && typeof o.whole_words != "boolean") {
                let n = { instancePath: t + "/scan/whole_words", schemaPath: "#/$defs/ScanSettings/properties/whole_words/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.max_recursion !== void 0 && p.call(o, "max_recursion")) {
                let n = o.max_recursion, m = r, u = !1, c = null, f = r;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/$defs/ScanSettings/properties/max_recursion/oneOf/0/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/$defs/ScanSettings/properties/max_recursion/oneOf/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var i = f === r;
                i && (u = !0, c = 0);
                let g = r;
                if (n !== "unlimited") {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/$defs/ScanSettings/properties/max_recursion/oneOf/1/const", keyword: "const", params: { allowedValue: "unlimited" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var i = g === r;
                if (i && u ? (u = !1, c = [c, 1]) : i && (u = !0, c = 1), u)
                    r = m, e !== null && (m ? e.length = m : e = null);
                else {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/$defs/ScanSettings/properties/max_recursion/oneOf", keyword: "oneOf", params: { passingSchemas: c }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), r++;
                }
            }
            if (o.budget !== void 0 && p.call(o, "budget")) {
                let n = o.budget, m = r, u = r;
                if (n && typeof n == "object" && !Array.isArray(n)) {
                    let c;
                    if ((n.tokens === void 0 || !p.call(n, "tokens")) && (c = "tokens") || (n.context_fraction === void 0 || !p.call(n, "context_fraction")) && (c = "context_fraction")) {
                        let f = {};
                        e === null ? e = [f] : e.push(f), r++;
                    }
                }
                var l = u === r;
                if (l) {
                    let c = { instancePath: t + "/scan/budget", schemaPath: "#/$defs/ScanSettings/properties/budget/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    e === null ? e = [c] : e.push(c), r++;
                }
                else
                    r = m, e !== null && (m ? e.length = m : e = null);
                if (n && typeof n == "object" && !Array.isArray(n)) {
                    if (Object.keys(n).length < 1) {
                        let c = { instancePath: t + "/scan/budget", schemaPath: "#/$defs/ScanSettings/properties/budget/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
                        e === null ? e = [c] : e.push(c), r++;
                    }
                    for (let c of Object.keys(n))
                        if (!(c === "tokens" || c === "context_fraction" || c === "max_entries")) {
                            let f = { instancePath: t + "/scan/budget", schemaPath: "#/$defs/ScanSettings/properties/budget/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: c }, message: "must NOT have additional properties" };
                            e === null ? e = [f] : e.push(f), r++;
                        }
                    if (n.tokens !== void 0 && p.call(n, "tokens")) {
                        let c = n.tokens;
                        if (!(typeof c == "number" && !(c % 1) && !isNaN(c))) {
                            let f = { instancePath: t + "/scan/budget/tokens", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/tokens/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                            e === null ? e = [f] : e.push(f), r++;
                        }
                        if (typeof c == "number" && (c < 0 || isNaN(c))) {
                            let f = { instancePath: t + "/scan/budget/tokens", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/tokens/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                            e === null ? e = [f] : e.push(f), r++;
                        }
                    }
                    if (n.context_fraction !== void 0 && p.call(n, "context_fraction")) {
                        let c = n.context_fraction;
                        if (typeof c == "number") {
                            if (c > 1 || isNaN(c)) {
                                let f = { instancePath: t + "/scan/budget/context_fraction", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/context_fraction/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1 }, message: "must be <= 1" };
                                e === null ? e = [f] : e.push(f), r++;
                            }
                            if (c <= 0 || isNaN(c)) {
                                let f = { instancePath: t + "/scan/budget/context_fraction", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/context_fraction/exclusiveMinimum", keyword: "exclusiveMinimum", params: { comparison: ">", limit: 0 }, message: "must be > 0" };
                                e === null ? e = [f] : e.push(f), r++;
                            }
                        }
                        else {
                            let f = { instancePath: t + "/scan/budget/context_fraction", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/context_fraction/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                            e === null ? e = [f] : e.push(f), r++;
                        }
                    }
                    if (n.max_entries !== void 0 && p.call(n, "max_entries")) {
                        let c = n.max_entries;
                        if (!(typeof c == "number" && !(c % 1) && !isNaN(c))) {
                            let f = { instancePath: t + "/scan/budget/max_entries", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/max_entries/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                            e === null ? e = [f] : e.push(f), r++;
                        }
                        if (typeof c == "number" && (c < 0 || isNaN(c))) {
                            let f = { instancePath: t + "/scan/budget/max_entries", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/max_entries/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                            e === null ? e = [f] : e.push(f), r++;
                        }
                    }
                }
                else {
                    let c = { instancePath: t + "/scan/budget", schemaPath: "#/$defs/ScanSettings/properties/budget/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [c] : e.push(c), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/scan", schemaPath: "#/$defs/ScanSettings/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.entries !== void 0 && p.call(s, "entries")) {
        let o = s.entries;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++)
                Ve(o[m], { instancePath: t + "/entries/" + m, parentData: o, parentDataProperty: m, rootData: P, dynamicAnchors: v }) || (e = e === null ? Ve.errors : e.concat(Ve.errors), r = e.length);
        }
        else {
            let n = { instancePath: t + "/entries", schemaPath: "#/properties/entries/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.extensions !== void 0 && p.call(s, "extensions")) {
        let o = s.extensions;
        if (!(o && typeof o == "object" && !Array.isArray(o))) {
            let n = { instancePath: t + "/extensions", schemaPath: "#/$defs/Extensions/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.joiner !== void 0 && p.call(s, "joiner") && typeof s.joiner != "string") {
        let o = { instancePath: t + "/joiner", schemaPath: "#/properties/joiner/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [o] : e.push(o), r++;
    }
}
else {
    let o = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [o] : e.push(o), r++;
} return os.errors = e, r === 0; }
os.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var wr = ps, or = { $schema: "https://json-schema.org/draft/2020-12/schema", $id: "https://mors-rp.org/schemas/lore/0.2/schema.json", title: "MORS Lore 0.2 (draft)", description: "Draft schema (first draft, 2026-12-26). See spec/lore/0.2/spec.md for semantics; the schema checks shape only. Members not defined here are not allowed (spec 3); vendor data goes in extensions. What MORS State declares (variables, captures, dependencies, migrations, operations) reuses the $defs of https://mors-rp.org/schemas/state/0.1/schema.json.", type: "object", required: ["format", "version", "book", "entries"], properties: { $schema: { type: "string", description: "The URL of the schema this document follows, for editors and validators; engines ignore it." }, format: { const: "mors.lore" }, version: { const: "0.2", description: 'Exact version. A 0.1 book keeps version "0.1" and its 0.1 meaning (spec 3.3).' }, book: { $ref: "#/$defs/BookMeta" }, scan: { $ref: "#/$defs/ScanSettings" }, groups: { type: "array", items: { $ref: "#/$defs/GroupCondition" }, description: "Conditions on groups (spec 6.11). Order has no meaning; several items may name one group, and all must hold." }, entries: { type: "array", items: { $ref: "#/$defs/Entry" } }, extensions: { $ref: "#/$defs/Extensions" }, joiner: { type: "string", description: 'Text between two entries of this book in one slot; default "\\n" (spec 5).' } }, additionalProperties: !1, $defs: { Extensions: { type: "object", description: "Vendor data. Keys SHOULD be namespaced (x-st, x-risu, x-ccv3, ...). MUST be preserved on re-export. The reserved connection member names of MORS Preset 12 are not allowed at any depth outside book.state, conditions and effect values (spec 3.2)." }, BookMeta: { type: "object", required: ["name"], properties: { id: { type: "string" }, name: { type: "string" }, description: { type: "string" }, language: { type: "string" }, authors: { type: "array", items: { type: "string" } }, license: { type: "string" }, source: { type: "array", items: { type: "string" } }, revision: { type: "string" }, tags: { type: "array", items: { type: "string" } }, state: { $ref: "#/$defs/BookState" }, namespace: { type: "string", minLength: 1, description: "Books with the same namespace share tags and groups (spec 6.6). Unrelated to book.state.namespace, the State key (spec 3)." }, when: { $ref: "#/$defs/Expr", description: "A condition on every entry of the book (spec 6.11)." } }, additionalProperties: !1 }, ScanSettings: { type: "object", properties: { depth: { oneOf: [{ type: "integer", minimum: 0 }, { const: "all" }], default: 2 }, include_names: { type: "boolean", default: !0 }, sources: { type: "array", items: { enum: ["chat", "character", "persona", "scenario", "lore"] }, uniqueItems: !0, default: ["chat"], description: 'Scan sources (spec 6 step 1). "lore" is accepted and has no effect in 0.1: text recursion reads the lore buffer whatever sources says (spec 6 step 7).' }, whole_words: { type: "boolean", default: !0 }, max_recursion: { oneOf: [{ type: "integer", minimum: 0 }, { const: "unlimited" }], default: 3, description: 'Recursion passes after the direct scan. 0 = off; "unlimited" = no bound; another pass runs only while some entry could be woken in it (spec 6 step 7).' }, budget: { type: "object", properties: { tokens: { type: "integer", minimum: 0 }, context_fraction: { type: "number", exclusiveMinimum: 0, maximum: 1, description: "Fraction of the host's context size, in the cost function's units: the IEEE-754 double product, rounded down (spec 6 step 8)." }, max_entries: { type: "integer", minimum: 0 } }, additionalProperties: !1, minProperties: 1, not: { required: ["tokens", "context_fraction"] }, description: "At most one of tokens / context_fraction (checked here, not as a static check); max_entries caps admitted entries other than budget_exempt ones (spec 6 step 8)." } }, additionalProperties: !1, description: "Book-level scan settings. Every member is optional; absent members take their defaults, and an entry's activation.scan overrides them member by member (spec 3)." }, Entry: { type: "object", required: ["id", "content"], properties: { id: { type: "string", minLength: 1 }, title: { type: "string" }, content: { type: "string" }, parent: { type: "string", description: "Organisation only. A parent that names no entry or forms a cycle is a lint (lore.lint) and is ignored (spec 3.1)." }, enabled: { type: "boolean", default: !0 }, comment: { type: "string" }, language: { type: "string" }, tags: { type: "array", items: { type: "string" } }, activation: { $ref: "#/$defs/Activation" }, placement: { $ref: "#/$defs/Placement" }, order: { type: "number", default: 100 }, priority: { type: "number", default: 0 }, effects: { $ref: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/Effects", description: "State operations staged into the lore part when the entry is admitted (spec 6.12); never lock or unlock." }, extensions: { $ref: "#/$defs/Extensions" } }, additionalProperties: !1 }, KeyPattern: { oneOf: [{ type: "string", minLength: 1 }, { type: "object", required: ["text"], properties: { text: { type: "string", minLength: 1 }, case_sensitive: { type: "boolean", default: !1 }, whole_words: { type: "boolean" }, prefix: { type: "boolean", default: !1, description: "Also matches as the start of a longer word (spec 6.1)." } }, additionalProperties: !1 }] }, Trigger: { oneOf: [{ type: "object", required: ["type", "keys"], properties: { type: { const: "keyword" }, keys: { type: "array", minItems: 1, items: { $ref: "#/$defs/KeyPattern" } } }, additionalProperties: !1 }, { type: "object", required: ["type", "pattern"], properties: { type: { const: "regex" }, pattern: { type: "string", minLength: 1 }, flags: { type: "string", pattern: "^[imsu]*$", description: "A subset of imsu, each flag at most once; a repeated flag fails the static check regex_pattern (spec 6.2); flags with any other letter fail only this schema, repeated or not. u always applies." } }, additionalProperties: !1 }, { type: "object", required: ["type", "tag"], properties: { type: { const: "tag" }, tag: { type: "string", minLength: 1 } }, additionalProperties: !1 }] }, Activation: { type: "object", required: ["mode"], properties: { mode: { enum: ["always", "triggered", "manual"] }, triggers: { type: "array", items: { $ref: "#/$defs/Trigger" } }, secondary: { type: "object", required: ["logic", "keys"], properties: { logic: { enum: ["and_any", "and_all", "not_any", "not_all"] }, keys: { type: "array", minItems: 1, items: { $ref: "#/$defs/KeyPattern" } } }, additionalProperties: !1 }, probability: { type: "number", minimum: 0, maximum: 1, default: 1 }, group: { type: "object", required: ["names"], properties: { names: { type: "array", minItems: 1, items: { type: "string", minLength: 1 }, uniqueItems: !0 }, weight: { type: "number", minimum: 0, default: 100 }, select: { enum: ["weight", "order", "score"], default: "weight" } }, additionalProperties: !1, description: "Inclusion group (spec 6 step 6). In a book without a namespace, a select: weight group whose members, valid or not, all have weight 0 is the static check zero_weights (spec 3.1)." }, emits: { type: "array", items: { type: "string", minLength: 1 } }, recursion: { type: "object", properties: { triggerable_by_lore: { type: "boolean", default: !0 }, can_trigger: { type: "boolean", default: !0 } }, additionalProperties: !1 }, window: { type: "object", properties: { min_messages: { type: "integer", minimum: 0 }, max_messages: { type: "integer", minimum: 0 } }, additionalProperties: !1, description: "Chat length gates on the message count (spec 6 step 4); min_messages above max_messages is the static check window_range (spec 3.1)." }, timing: { type: "object", properties: { sticky: { type: "integer", minimum: 0, default: 0 }, cooldown: { type: "integer", minimum: 0, default: 0 }, max_activations: { type: "integer", minimum: 1, description: "The entry stops at eligibility (max_activations) once the path's activation history holds it this many times (spec 6.4). Needs no State." } }, additionalProperties: !1, description: "In generations, derived from the path's activation history (spec 6.4). SillyTavern delay maps to window.min_messages." }, scan: { type: "object", properties: { depth: { oneOf: [{ type: "integer", minimum: 0 }, { const: "all" }], default: 2 }, include_names: { type: "boolean", default: !0 }, sources: { type: "array", items: { enum: ["chat", "character", "persona", "scenario", "lore"] }, uniqueItems: !0, default: ["chat"], description: 'Scan sources (spec 6 step 1). "lore" is accepted and has no effect in 0.1: text recursion reads the lore buffer whatever sources says (spec 6 step 7).' }, whole_words: { type: "boolean", default: !0 }, max_recursion: { oneOf: [{ type: "integer", minimum: 0 }, { const: "unlimited" }], default: 3, description: 'Recursion passes after the direct scan. 0 = off; "unlimited" = no bound; another pass runs only while some entry could be woken in it (spec 6 step 7).' } }, additionalProperties: !1, description: "Per-entry override of ScanSettings, member by member (no budget)." }, budget_exempt: { type: "boolean", default: !1 }, when: { $ref: "#/$defs/Expr", description: "A condition on this entry (spec 6.11)." }, greetings: { type: "array", items: { type: "integer", minimum: 0 }, uniqueItems: !0, description: "Only when the chat's selected greeting is one of these (spec 6 step 4). An empty list is the same as none (spec 4.2)." }, retrieval: { type: "boolean", default: !1, description: "Accepts retrieval evidence (spec 6.3)." } }, additionalProperties: !1 }, Placement: { oneOf: [{ type: "object", required: ["slot"], properties: { slot: { enum: ["before_character", "after_character", "before_examples", "after_examples", "before_scenario", "after_scenario", "author_note_top", "author_note_bottom", "prompt_top", "prompt_bottom", "before_chat", "personality_append", "scenario_append"] } }, additionalProperties: !1 }, { type: "object", required: ["slot", "depth"], properties: { slot: { const: "at_depth" }, depth: { type: "integer", minimum: 0 }, role: { enum: ["system", "user", "assistant"], default: "system" } }, additionalProperties: !1 }, { type: "object", required: ["slot", "name"], properties: { slot: { const: "named" }, name: { type: "string", minLength: 1 } }, additionalProperties: !1 }] }, Expr: { type: "string", minLength: 1, description: "A MORS Logic expression (MORS Logic 3): a condition (spec 6.11)." }, StateLevel: { oneOf: [{ enum: ["S0", "S1", "S2"] }, { type: "object", additionalProperties: !1, required: ["level", "window"], properties: { level: { const: "S2" }, window: { type: "integer", minimum: 1 } } }], description: 'A state level as MORS State 8.2 writes it: "S0", "S1", "S2" or {"level": "S2", "window": N}.' }, BookState: { description: "MORS State declarations and captures of the book (spec 3, section 9; MORS State 15.2). The members are State's.", type: "object", additionalProperties: !1, properties: { namespace: { $ref: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/Id", description: "The book's State key (MORS State 4.1); required when the book declares variables." }, level: { $ref: "#/$defs/StateLevel", description: "The lowest state level the book supports (MORS State 8.2)." }, state_version: { type: "string" }, variables: { type: "array", items: { $ref: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/Variable" } }, captures: { type: "array", items: { $ref: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/Capture" } }, uses: { type: "array", items: { $ref: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/Dependency" } }, migrations: { type: "array", items: { $ref: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/Migration" } } }, if: { properties: { variables: { minItems: 1 } }, required: ["variables"] }, then: { required: ["namespace"] } }, GroupCondition: { description: "A condition on the members of a group (spec 6.11): every member of the group named `name` in its scope (spec 6.6).", type: "object", additionalProperties: !1, required: ["name", "when"], properties: { name: { type: "string", minLength: 1, description: "A group name, as in activation.group.names; compared after NFC (spec 6.6)." }, when: { $ref: "#/$defs/Expr" }, extensions: { $ref: "#/$defs/Extensions" } } } } }, pr = { type: "object", properties: { depth: { oneOf: [{ type: "integer", minimum: 0 }, { const: "all" }], default: 2 }, include_names: { type: "boolean", default: !0 }, sources: { type: "array", items: { enum: ["chat", "character", "persona", "scenario", "lore"] }, uniqueItems: !0, default: ["chat"], description: 'Scan sources (spec 6 step 1). "lore" is accepted and has no effect in 0.1: text recursion reads the lore buffer whatever sources says (spec 6 step 7).' }, whole_words: { type: "boolean", default: !0 }, max_recursion: { oneOf: [{ type: "integer", minimum: 0 }, { const: "unlimited" }], default: 3, description: 'Recursion passes after the direct scan. 0 = off; "unlimited" = no bound; another pass runs only while some entry could be woken in it (spec 6 step 7).' }, budget: { type: "object", properties: { tokens: { type: "integer", minimum: 0 }, context_fraction: { type: "number", exclusiveMinimum: 0, maximum: 1, description: "Fraction of the host's context size, in the cost function's units: the IEEE-754 double product, rounded down (spec 6 step 8)." }, max_entries: { type: "integer", minimum: 0 } }, additionalProperties: !1, minProperties: 1, not: { required: ["tokens", "context_fraction"] }, description: "At most one of tokens / context_fraction (checked here, not as a static check); max_entries caps admitted entries other than budget_exempt ones (spec 6 step 8)." } }, additionalProperties: !1, description: "Book-level scan settings. Every member is optional; absent members take their defaults, and an entry's activation.scan overrides them member by member (spec 3)." };
var lr = { type: "object", required: ["name"], properties: { id: { type: "string" }, name: { type: "string" }, description: { type: "string" }, language: { type: "string" }, authors: { type: "array", items: { type: "string" } }, license: { type: "string" }, source: { type: "array", items: { type: "string" } }, revision: { type: "string" }, tags: { type: "array", items: { type: "string" } }, state: { $ref: "#/$defs/BookState" }, namespace: { type: "string", minLength: 1, description: "Books with the same namespace share tags and groups (spec 6.6). Unrelated to book.state.namespace, the State key (spec 3)." }, when: { $ref: "#/$defs/Expr", description: "A condition on every entry of the book (spec 6.11)." } }, additionalProperties: !1 };
var mr = { oneOf: [{ enum: ["S0", "S1", "S2"] }, { type: "object", additionalProperties: !1, required: ["level", "window"], properties: { level: { const: "S2" }, window: { type: "integer", minimum: 1 } } }], description: 'A state level as MORS State 8.2 writes it: "S0", "S1", "S2" or {"level": "S2", "window": N}.' };
function Ke(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Ke.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), re(s, { instancePath: t, parentData: q, parentDataProperty: O, rootData: P, dynamicAnchors: v }) || (e = e === null ? re.errors : e.concat(re.errors), r = e.length), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.name === void 0 || !p.call(s, "name")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.name !== void 0 && p.call(s, "name")) {
        let a = s.name;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/name", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/name", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.scope !== void 0 && p.call(s, "scope")) {
        let a = s.scope;
        if (!(a === "chat" || a === "turn" || a === "global")) {
            let i = { instancePath: t + "/scope", schemaPath: "#/properties/scope/enum", keyword: "enum", params: { allowedValues: Ls.properties.scope.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.writers !== void 0 && p.call(s, "writers")) {
        let a = s.writers;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let n = 0; n < i; n++) {
                let m = a[n];
                if (typeof m == "string") {
                    if (!Ds.test(m)) {
                        let u = { instancePath: t + "/writers/" + n, schemaPath: "#/$defs/Writer/pattern", keyword: "pattern", params: { pattern: "^(preset|lore|agents|lore:[a-z][a-z0-9_]{0,63}|agent:[a-z][a-z0-9_]{0,63})$" }, message: 'must match pattern "^(preset|lore|agents|lore:[a-z][a-z0-9_]{0,63}|agent:[a-z][a-z0-9_]{0,63})$"' };
                        e === null ? e = [u] : e.push(u), r++;
                    }
                }
                else {
                    let u = { instancePath: t + "/writers/" + n, schemaPath: "#/$defs/Writer/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [u] : e.push(u), r++;
                }
            }
            let l = a.length, o;
            if (l > 1) {
                e: for (; l--;)
                    for (o = l; o--;)
                        if (J(a[l], a[o])) {
                            let n = { instancePath: t + "/writers", schemaPath: "#/properties/writers/uniqueItems", keyword: "uniqueItems", params: { i: l, j: o }, message: "must NOT have duplicate items (items ## " + o + " and " + l + " are identical)" };
                            e === null ? e = [n] : e.push(n), r++;
                            break e;
                        }
            }
        }
        else {
            let i = { instancePath: t + "/writers", schemaPath: "#/properties/writers/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.instructions !== void 0 && p.call(s, "instructions") && typeof s.instructions != "string") {
        let a = { instancePath: t + "/instructions", schemaPath: "#/properties/instructions/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.examples !== void 0 && p.call(s, "examples")) {
        let a = s.examples;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                if (typeof a[l] != "string") {
                    let o = { instancePath: t + "/examples/" + l, schemaPath: "#/properties/examples/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [o] : e.push(o), r++;
                }
        }
        else {
            let i = { instancePath: t + "/examples", schemaPath: "#/properties/examples/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    for (let a of Object.keys(s))
        if (a !== "name" && a !== "scope" && a !== "writers" && a !== "fallback" && a !== "instructions" && a !== "examples" && a !== "type" && a !== "default" && a !== "description" && a !== "min" && a !== "max" && a !== "integer" && a !== "max_step" && a !== "enum" && a !== "ordered" && a !== "ignore_case" && a !== "max_length" && a !== "labels" && a !== "items" && a !== "when_full" && a !== "unique" && a !== "key" && a !== "keys" && a !== "aliases" && a !== "names" && a !== "fields" && a !== "values" && a !== "display") {
            let i = { instancePath: t, schemaPath: "#/unevaluatedProperties", keyword: "unevaluatedProperties", params: { unevaluatedProperty: a }, message: "must NOT have unevaluated properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
} return Ke.errors = e, r === 0; }
Ke.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function Ce(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Ce.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.id === void 0 || !p.call(s, "id")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.pattern === void 0 || !p.call(s, "pattern")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "pattern" }, message: "must have required property 'pattern'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.ops === void 0 || !p.call(s, "ops")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "ops" }, message: "must have required property 'ops'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!p.call(Le.properties, a)) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.id !== void 0 && p.call(s, "id")) {
        let a = s.id;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.source !== void 0 && p.call(s, "source")) {
        let a = s.source;
        if (!(a === "reply" || a === "user" || a === "greeting")) {
            let i = { instancePath: t + "/source", schemaPath: "#/properties/source/enum", keyword: "enum", params: { allowedValues: Le.properties.source.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.pattern !== void 0 && p.call(s, "pattern")) {
        let a = s.pattern;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/pattern", schemaPath: "#/properties/pattern/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/pattern", schemaPath: "#/properties/pattern/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.flags !== void 0 && p.call(s, "flags")) {
        let a = s.flags;
        if (typeof a == "string") {
            if (!ls.test(a)) {
                let i = { instancePath: t + "/flags", schemaPath: "#/properties/flags/pattern", keyword: "pattern", params: { pattern: "^[imsu]*$" }, message: 'must match pattern "^[imsu]*$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/flags", schemaPath: "#/properties/flags/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.when !== void 0 && p.call(s, "when")) {
        let a = s.when;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.matches !== void 0 && p.call(s, "matches")) {
        let a = s.matches;
        if (!(a === "all" || a === "first" || a === "last")) {
            let i = { instancePath: t + "/matches", schemaPath: "#/properties/matches/enum", keyword: "enum", params: { allowedValues: Le.properties.matches.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.ops !== void 0 && p.call(s, "ops")) {
        let a = s.ops;
        if (Array.isArray(a)) {
            if (a.length < 1) {
                let l = { instancePath: t + "/ops", schemaPath: "#/properties/ops/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [l] : e.push(l), r++;
            }
            let i = a.length;
            for (let l = 0; l < i; l++)
                le(a[l], { instancePath: t + "/ops/" + l, parentData: a, parentDataProperty: l, rootData: P, dynamicAnchors: v }) || (e = e === null ? le.errors : e.concat(le.errors), r = e.length);
        }
        else {
            let i = { instancePath: t + "/ops", schemaPath: "#/properties/ops/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.strip !== void 0 && p.call(s, "strip") && typeof s.strip != "boolean") {
        let a = { instancePath: t + "/strip", schemaPath: "#/properties/strip/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.on_edit !== void 0 && p.call(s, "on_edit") && typeof s.on_edit != "boolean") {
        let a = { instancePath: t + "/on_edit", schemaPath: "#/properties/on_edit/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), r++;
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return Ce.errors = e, r === 0; }
Ce.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function Be(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Be.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.namespace === void 0 || !p.call(s, "namespace")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "namespace" }, message: "must have required property 'namespace'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!(a === "namespace" || a === "variables" || a === "optional")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.namespace !== void 0 && p.call(s, "namespace")) {
        let a = s.namespace;
        if (typeof a == "string") {
            if (!M.test(a)) {
                let i = { instancePath: t + "/namespace", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/namespace", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.variables !== void 0 && p.call(s, "variables")) {
        let a = s.variables;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let n = 0; n < i; n++) {
                let m = a[n];
                if (typeof m == "string") {
                    if (!M.test(m)) {
                        let u = { instancePath: t + "/variables/" + n, schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                        e === null ? e = [u] : e.push(u), r++;
                    }
                }
                else {
                    let u = { instancePath: t + "/variables/" + n, schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [u] : e.push(u), r++;
                }
            }
            let l = a.length, o;
            if (l > 1) {
                e: for (; l--;)
                    for (o = l; o--;)
                        if (J(a[l], a[o])) {
                            let n = { instancePath: t + "/variables", schemaPath: "#/properties/variables/uniqueItems", keyword: "uniqueItems", params: { i: l, j: o }, message: "must NOT have duplicate items (items ## " + o + " and " + l + " are identical)" };
                            e === null ? e = [n] : e.push(n), r++;
                            break e;
                        }
            }
        }
        else {
            let i = { instancePath: t + "/variables", schemaPath: "#/properties/variables/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.optional !== void 0 && p.call(s, "optional") && typeof s.optional != "boolean") {
        let a = { instancePath: t + "/optional", schemaPath: "#/properties/optional/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), r++;
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return Be.errors = e, r === 0; }
Be.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function Ze(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Ze.evaluated; h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0); let a = r, i = !0, l = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op") && s.op !== "rename") {
    let d = {};
    e === null ? e = [d] : e.push(d), r++;
} var o = l === r; if (r = a, e !== null && (a ? e.length = a : e = null), o) {
    let d = r, b = r, x = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let N;
        if ((s.values === void 0 || !p.call(s, "values")) && (N = "values")) {
            let V = {};
            e === null ? e = [V] : e.push(V), r++;
        }
    }
    var n = x === r;
    if (n) {
        let N = { instancePath: t, schemaPath: "#/allOf/0/then/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [N] : e.push(N), r++;
    }
    else
        r = b, e !== null && (b ? e.length = b : e = null);
    if (s && typeof s == "object" && !Array.isArray(s) && (s.to === void 0 || !p.call(s, "to"))) {
        let N = { instancePath: t, schemaPath: "#/allOf/0/then/required", keyword: "required", params: { missingProperty: "to" }, message: "must have required property 'to'" };
        e === null ? e = [N] : e.push(N), r++;
    }
    var o = d === r;
    i = o;
} if (!i) {
    let d = { instancePath: t, schemaPath: "#/allOf/0/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [d] : e.push(d), r++;
} let m = r, u = !0, c = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op") && s.op !== "map") {
    let d = {};
    e === null ? e = [d] : e.push(d), r++;
} var f = c === r; if (r = m, e !== null && (m ? e.length = m : e = null), f) {
    let d = r, b = r, x = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let N;
        if ((s.to === void 0 || !p.call(s, "to")) && (N = "to")) {
            let V = {};
            e === null ? e = [V] : e.push(V), r++;
        }
    }
    var g = x === r;
    if (g) {
        let N = { instancePath: t, schemaPath: "#/allOf/1/then/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [N] : e.push(N), r++;
    }
    else
        r = b, e !== null && (b ? e.length = b : e = null);
    if (s && typeof s == "object" && !Array.isArray(s) && (s.values === void 0 || !p.call(s, "values"))) {
        let N = { instancePath: t, schemaPath: "#/allOf/1/then/required", keyword: "required", params: { missingProperty: "values" }, message: "must have required property 'values'" };
        e === null ? e = [N] : e.push(N), r++;
    }
    var f = d === r;
    u = f;
} if (!u) {
    let d = { instancePath: t, schemaPath: "#/allOf/1/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [d] : e.push(d), r++;
} let y = r, w = !0, D = r; if (s && typeof s == "object" && !Array.isArray(s) && s.op !== void 0 && p.call(s, "op") && s.op !== "drop") {
    let d = {};
    e === null ? e = [d] : e.push(d), r++;
} var $ = D === r; if (r = y, e !== null && (y ? e.length = y : e = null), $) {
    let d = r, b = r, x = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let j;
        if ((s.to === void 0 || !p.call(s, "to")) && (j = "to")) {
            let I = {};
            e === null ? e = [I] : e.push(I), r++;
        }
    }
    var z = x === r;
    if (z) {
        let j = { instancePath: t, schemaPath: "#/allOf/2/then/allOf/0/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [j] : e.push(j), r++;
    }
    else
        r = b, e !== null && (b ? e.length = b : e = null);
    let L = r, N = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        let j;
        if ((s.values === void 0 || !p.call(s, "values")) && (j = "values")) {
            let I = {};
            e === null ? e = [I] : e.push(I), r++;
        }
    }
    var W = N === r;
    if (W) {
        let j = { instancePath: t, schemaPath: "#/allOf/2/then/allOf/1/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [j] : e.push(j), r++;
    }
    else
        r = L, e !== null && (L ? e.length = L : e = null);
    var $ = d === r;
    w = $;
} if (!w) {
    let d = { instancePath: t, schemaPath: "#/allOf/2/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [d] : e.push(d), r++;
} if (s && typeof s == "object" && !Array.isArray(s)) {
    if (s.version === void 0 || !p.call(s, "version")) {
        let d = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "version" }, message: "must have required property 'version'" };
        e === null ? e = [d] : e.push(d), r++;
    }
    if (s.op === void 0 || !p.call(s, "op")) {
        let d = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "op" }, message: "must have required property 'op'" };
        e === null ? e = [d] : e.push(d), r++;
    }
    if (s.var === void 0 || !p.call(s, "var")) {
        let d = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "var" }, message: "must have required property 'var'" };
        e === null ? e = [d] : e.push(d), r++;
    }
    for (let d of Object.keys(s))
        if (!(d === "version" || d === "op" || d === "var" || d === "to" || d === "values")) {
            let b = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: d }, message: "must NOT have additional properties" };
            e === null ? e = [b] : e.push(b), r++;
        }
    if (s.version !== void 0 && p.call(s, "version") && typeof s.version != "string") {
        let d = { instancePath: t + "/version", schemaPath: "#/properties/version/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [d] : e.push(d), r++;
    }
    if (s.op !== void 0 && p.call(s, "op")) {
        let d = s.op;
        if (!(d === "rename" || d === "drop" || d === "map")) {
            let b = { instancePath: t + "/op", schemaPath: "#/properties/op/enum", keyword: "enum", params: { allowedValues: Es.properties.op.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.var !== void 0 && p.call(s, "var")) {
        let d = s.var;
        if (typeof d == "string") {
            if (!M.test(d)) {
                let b = { instancePath: t + "/var", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [b] : e.push(b), r++;
            }
        }
        else {
            let b = { instancePath: t + "/var", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.to !== void 0 && p.call(s, "to")) {
        let d = s.to;
        if (typeof d == "string") {
            if (!M.test(d)) {
                let b = { instancePath: t + "/to", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [b] : e.push(b), r++;
            }
        }
        else {
            let b = { instancePath: t + "/to", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
    if (s.values !== void 0 && p.call(s, "values")) {
        let d = s.values;
        if (d && typeof d == "object" && !Array.isArray(d)) {
            if (Object.keys(d).length < 1) {
                let b = { instancePath: t + "/values", schemaPath: "#/properties/values/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
                e === null ? e = [b] : e.push(b), r++;
            }
        }
        else {
            let b = { instancePath: t + "/values", schemaPath: "#/properties/values/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [b] : e.push(b), r++;
        }
    }
}
else {
    let d = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [d] : e.push(d), r++;
} return Ze.errors = e, r === 0; }
Ze.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function Ue(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Ue.evaluated; h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0); let a = r, i = !0, l = r; if (s && typeof s == "object" && !Array.isArray(s)) {
    let m;
    if ((s.variables === void 0 || !p.call(s, "variables")) && (m = "variables")) {
        let u = {};
        e === null ? e = [u] : e.push(u), r++;
    }
    else if (s.variables !== void 0 && p.call(s, "variables")) {
        let u = s.variables;
        if (Array.isArray(u) && u.length < 1) {
            let c = {};
            e === null ? e = [c] : e.push(c), r++;
        }
    }
} var o = l === r; if (r = a, e !== null && (a ? e.length = a : e = null), o) {
    let m = r;
    if (s && typeof s == "object" && !Array.isArray(s) && (s.namespace === void 0 || !p.call(s, "namespace"))) {
        let c = { instancePath: t, schemaPath: "#/then/required", keyword: "required", params: { missingProperty: "namespace" }, message: "must have required property 'namespace'" };
        e === null ? e = [c] : e.push(c), r++;
    }
    var o = m === r;
    i = o;
} if (!i) {
    let m = { instancePath: t, schemaPath: "#/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [m] : e.push(m), r++;
} if (s && typeof s == "object" && !Array.isArray(s)) {
    for (let m of Object.keys(s))
        if (!(m === "namespace" || m === "level" || m === "state_version" || m === "variables" || m === "captures" || m === "uses" || m === "migrations")) {
            let u = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: m }, message: "must NOT have additional properties" };
            e === null ? e = [u] : e.push(u), r++;
        }
    if (s.namespace !== void 0 && p.call(s, "namespace")) {
        let m = s.namespace;
        if (typeof m == "string") {
            if (!M.test(m)) {
                let u = { instancePath: t + "/namespace", schemaPath: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [u] : e.push(u), r++;
            }
        }
        else {
            let u = { instancePath: t + "/namespace", schemaPath: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [u] : e.push(u), r++;
        }
    }
    if (s.level !== void 0 && p.call(s, "level")) {
        let m = s.level, u = r, c = !1, f = null, g = r;
        if (!(m === "S0" || m === "S1" || m === "S2")) {
            let w = { instancePath: t + "/level", schemaPath: "#/$defs/StateLevel/oneOf/0/enum", keyword: "enum", params: { allowedValues: mr.oneOf[0].enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [w] : e.push(w), r++;
        }
        var n = g === r;
        n && (c = !0, f = 0);
        let y = r;
        if (m && typeof m == "object" && !Array.isArray(m)) {
            if (m.level === void 0 || !p.call(m, "level")) {
                let w = { instancePath: t + "/level", schemaPath: "#/$defs/StateLevel/oneOf/1/required", keyword: "required", params: { missingProperty: "level" }, message: "must have required property 'level'" };
                e === null ? e = [w] : e.push(w), r++;
            }
            if (m.window === void 0 || !p.call(m, "window")) {
                let w = { instancePath: t + "/level", schemaPath: "#/$defs/StateLevel/oneOf/1/required", keyword: "required", params: { missingProperty: "window" }, message: "must have required property 'window'" };
                e === null ? e = [w] : e.push(w), r++;
            }
            for (let w of Object.keys(m))
                if (!(w === "level" || w === "window")) {
                    let D = { instancePath: t + "/level", schemaPath: "#/$defs/StateLevel/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: w }, message: "must NOT have additional properties" };
                    e === null ? e = [D] : e.push(D), r++;
                }
            if (m.level !== void 0 && p.call(m, "level") && m.level !== "S2") {
                let w = { instancePath: t + "/level/level", schemaPath: "#/$defs/StateLevel/oneOf/1/properties/level/const", keyword: "const", params: { allowedValue: "S2" }, message: "must be equal to constant" };
                e === null ? e = [w] : e.push(w), r++;
            }
            if (m.window !== void 0 && p.call(m, "window")) {
                let w = m.window;
                if (!(typeof w == "number" && !(w % 1) && !isNaN(w))) {
                    let D = { instancePath: t + "/level/window", schemaPath: "#/$defs/StateLevel/oneOf/1/properties/window/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [D] : e.push(D), r++;
                }
                if (typeof w == "number" && (w < 1 || isNaN(w))) {
                    let D = { instancePath: t + "/level/window", schemaPath: "#/$defs/StateLevel/oneOf/1/properties/window/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                    e === null ? e = [D] : e.push(D), r++;
                }
            }
        }
        else {
            let w = { instancePath: t + "/level", schemaPath: "#/$defs/StateLevel/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [w] : e.push(w), r++;
        }
        var n = y === r;
        if (n && c ? (c = !1, f = [f, 1]) : n && (c = !0, f = 1), c)
            r = u, e !== null && (u ? e.length = u : e = null);
        else {
            let w = { instancePath: t + "/level", schemaPath: "#/$defs/StateLevel/oneOf", keyword: "oneOf", params: { passingSchemas: f }, message: "must match exactly one schema in oneOf" };
            e === null ? e = [w] : e.push(w), r++;
        }
    }
    if (s.state_version !== void 0 && p.call(s, "state_version") && typeof s.state_version != "string") {
        let m = { instancePath: t + "/state_version", schemaPath: "#/properties/state_version/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), r++;
    }
    if (s.variables !== void 0 && p.call(s, "variables")) {
        let m = s.variables;
        if (Array.isArray(m)) {
            let u = m.length;
            for (let c = 0; c < u; c++)
                Ke(m[c], { instancePath: t + "/variables/" + c, parentData: m, parentDataProperty: c, rootData: P, dynamicAnchors: v }) || (e = e === null ? Ke.errors : e.concat(Ke.errors), r = e.length);
        }
        else {
            let u = { instancePath: t + "/variables", schemaPath: "#/properties/variables/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [u] : e.push(u), r++;
        }
    }
    if (s.captures !== void 0 && p.call(s, "captures")) {
        let m = s.captures;
        if (Array.isArray(m)) {
            let u = m.length;
            for (let c = 0; c < u; c++)
                Ce(m[c], { instancePath: t + "/captures/" + c, parentData: m, parentDataProperty: c, rootData: P, dynamicAnchors: v }) || (e = e === null ? Ce.errors : e.concat(Ce.errors), r = e.length);
        }
        else {
            let u = { instancePath: t + "/captures", schemaPath: "#/properties/captures/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [u] : e.push(u), r++;
        }
    }
    if (s.uses !== void 0 && p.call(s, "uses")) {
        let m = s.uses;
        if (Array.isArray(m)) {
            let u = m.length;
            for (let c = 0; c < u; c++)
                Be(m[c], { instancePath: t + "/uses/" + c, parentData: m, parentDataProperty: c, rootData: P, dynamicAnchors: v }) || (e = e === null ? Be.errors : e.concat(Be.errors), r = e.length);
        }
        else {
            let u = { instancePath: t + "/uses", schemaPath: "#/properties/uses/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [u] : e.push(u), r++;
        }
    }
    if (s.migrations !== void 0 && p.call(s, "migrations")) {
        let m = s.migrations;
        if (Array.isArray(m)) {
            let u = m.length;
            for (let c = 0; c < u; c++)
                Ze(m[c], { instancePath: t + "/migrations/" + c, parentData: m, parentDataProperty: c, rootData: P, dynamicAnchors: v }) || (e = e === null ? Ze.errors : e.concat(Ze.errors), r = e.length);
        }
        else {
            let u = { instancePath: t + "/migrations", schemaPath: "#/properties/migrations/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [u] : e.push(u), r++;
        }
    }
}
else {
    let m = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [m] : e.push(m), r++;
} return Ue.errors = e, r === 0; }
Ue.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function Fe(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Fe.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.name === void 0 || !p.call(s, "name")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!p.call(lr.properties, a)) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.id !== void 0 && p.call(s, "id") && typeof s.id != "string") {
        let a = { instancePath: t + "/id", schemaPath: "#/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.name !== void 0 && p.call(s, "name") && typeof s.name != "string") {
        let a = { instancePath: t + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.description !== void 0 && p.call(s, "description") && typeof s.description != "string") {
        let a = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.language !== void 0 && p.call(s, "language") && typeof s.language != "string") {
        let a = { instancePath: t + "/language", schemaPath: "#/properties/language/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.authors !== void 0 && p.call(s, "authors")) {
        let a = s.authors;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                if (typeof a[l] != "string") {
                    let o = { instancePath: t + "/authors/" + l, schemaPath: "#/properties/authors/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [o] : e.push(o), r++;
                }
        }
        else {
            let i = { instancePath: t + "/authors", schemaPath: "#/properties/authors/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.license !== void 0 && p.call(s, "license") && typeof s.license != "string") {
        let a = { instancePath: t + "/license", schemaPath: "#/properties/license/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.source !== void 0 && p.call(s, "source")) {
        let a = s.source;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                if (typeof a[l] != "string") {
                    let o = { instancePath: t + "/source/" + l, schemaPath: "#/properties/source/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [o] : e.push(o), r++;
                }
        }
        else {
            let i = { instancePath: t + "/source", schemaPath: "#/properties/source/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.revision !== void 0 && p.call(s, "revision") && typeof s.revision != "string") {
        let a = { instancePath: t + "/revision", schemaPath: "#/properties/revision/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.tags !== void 0 && p.call(s, "tags")) {
        let a = s.tags;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                if (typeof a[l] != "string") {
                    let o = { instancePath: t + "/tags/" + l, schemaPath: "#/properties/tags/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [o] : e.push(o), r++;
                }
        }
        else {
            let i = { instancePath: t + "/tags", schemaPath: "#/properties/tags/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.state !== void 0 && p.call(s, "state") && (Ue(s.state, { instancePath: t + "/state", parentData: s, parentDataProperty: "state", rootData: P, dynamicAnchors: v }) || (e = e === null ? Ue.errors : e.concat(Ue.errors), r = e.length)), s.namespace !== void 0 && p.call(s, "namespace")) {
        let a = s.namespace;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/namespace", schemaPath: "#/properties/namespace/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/namespace", schemaPath: "#/properties/namespace/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.when !== void 0 && p.call(s, "when")) {
        let a = s.when;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return Fe.errors = e, r === 0; }
Fe.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function We(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = We.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.name === void 0 || !p.call(s, "name")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    if (s.when === void 0 || !p.call(s, "when")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "when" }, message: "must have required property 'when'" };
        e === null ? e = [a] : e.push(a), r++;
    }
    for (let a of Object.keys(s))
        if (!(a === "name" || a === "when" || a === "extensions")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), r++;
        }
    if (s.name !== void 0 && p.call(s, "name")) {
        let a = s.name;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/name", schemaPath: "#/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.when !== void 0 && p.call(s, "when")) {
        let a = s.when;
        if (typeof a == "string") {
            if (S(a) < 1) {
                let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [i] : e.push(i), r++;
            }
        }
        else {
            let i = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
    if (s.extensions !== void 0 && p.call(s, "extensions")) {
        let a = s.extensions;
        if (!(a && typeof a == "object" && !Array.isArray(a))) {
            let i = { instancePath: t + "/extensions", schemaPath: "#/$defs/Extensions/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), r++;
        }
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), r++;
} return We.errors = e, r === 0; }
We.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var ur = { type: "object", required: ["id", "content"], properties: { id: { type: "string", minLength: 1 }, title: { type: "string" }, content: { type: "string" }, parent: { type: "string", description: "Organisation only. A parent that names no entry or forms a cycle is a lint (lore.lint) and is ignored (spec 3.1)." }, enabled: { type: "boolean", default: !0 }, comment: { type: "string" }, language: { type: "string" }, tags: { type: "array", items: { type: "string" } }, activation: { $ref: "#/$defs/Activation" }, placement: { $ref: "#/$defs/Placement" }, order: { type: "number", default: 100 }, priority: { type: "number", default: 0 }, effects: { $ref: "https://mors-rp.org/schemas/state/0.1/schema.json#/$defs/Effects", description: "State operations staged into the lore part when the entry is admitted (spec 6.12); never lock or unlock." }, extensions: { $ref: "#/$defs/Extensions" } }, additionalProperties: !1 }, Is = { oneOf: [{ type: "object", required: ["slot"], properties: { slot: { enum: ["before_character", "after_character", "before_examples", "after_examples", "before_scenario", "after_scenario", "author_note_top", "author_note_bottom", "prompt_top", "prompt_bottom", "before_chat", "personality_append", "scenario_append"] } }, additionalProperties: !1 }, { type: "object", required: ["slot", "depth"], properties: { slot: { const: "at_depth" }, depth: { type: "integer", minimum: 0 }, role: { enum: ["system", "user", "assistant"], default: "system" } }, additionalProperties: !1 }, { type: "object", required: ["slot", "name"], properties: { slot: { const: "named" }, name: { type: "string", minLength: 1 } }, additionalProperties: !1 }] }, rs = { type: "object", required: ["mode"], properties: { mode: { enum: ["always", "triggered", "manual"] }, triggers: { type: "array", items: { $ref: "#/$defs/Trigger" } }, secondary: { type: "object", required: ["logic", "keys"], properties: { logic: { enum: ["and_any", "and_all", "not_any", "not_all"] }, keys: { type: "array", minItems: 1, items: { $ref: "#/$defs/KeyPattern" } } }, additionalProperties: !1 }, probability: { type: "number", minimum: 0, maximum: 1, default: 1 }, group: { type: "object", required: ["names"], properties: { names: { type: "array", minItems: 1, items: { type: "string", minLength: 1 }, uniqueItems: !0 }, weight: { type: "number", minimum: 0, default: 100 }, select: { enum: ["weight", "order", "score"], default: "weight" } }, additionalProperties: !1, description: "Inclusion group (spec 6 step 6). In a book without a namespace, a select: weight group whose members, valid or not, all have weight 0 is the static check zero_weights (spec 3.1)." }, emits: { type: "array", items: { type: "string", minLength: 1 } }, recursion: { type: "object", properties: { triggerable_by_lore: { type: "boolean", default: !0 }, can_trigger: { type: "boolean", default: !0 } }, additionalProperties: !1 }, window: { type: "object", properties: { min_messages: { type: "integer", minimum: 0 }, max_messages: { type: "integer", minimum: 0 } }, additionalProperties: !1, description: "Chat length gates on the message count (spec 6 step 4); min_messages above max_messages is the static check window_range (spec 3.1)." }, timing: { type: "object", properties: { sticky: { type: "integer", minimum: 0, default: 0 }, cooldown: { type: "integer", minimum: 0, default: 0 }, max_activations: { type: "integer", minimum: 1, description: "The entry stops at eligibility (max_activations) once the path's activation history holds it this many times (spec 6.4). Needs no State." } }, additionalProperties: !1, description: "In generations, derived from the path's activation history (spec 6.4). SillyTavern delay maps to window.min_messages." }, scan: { type: "object", properties: { depth: { oneOf: [{ type: "integer", minimum: 0 }, { const: "all" }], default: 2 }, include_names: { type: "boolean", default: !0 }, sources: { type: "array", items: { enum: ["chat", "character", "persona", "scenario", "lore"] }, uniqueItems: !0, default: ["chat"], description: 'Scan sources (spec 6 step 1). "lore" is accepted and has no effect in 0.1: text recursion reads the lore buffer whatever sources says (spec 6 step 7).' }, whole_words: { type: "boolean", default: !0 }, max_recursion: { oneOf: [{ type: "integer", minimum: 0 }, { const: "unlimited" }], default: 3, description: 'Recursion passes after the direct scan. 0 = off; "unlimited" = no bound; another pass runs only while some entry could be woken in it (spec 6 step 7).' } }, additionalProperties: !1, description: "Per-entry override of ScanSettings, member by member (no budget)." }, budget_exempt: { type: "boolean", default: !1 }, when: { $ref: "#/$defs/Expr", description: "A condition on this entry (spec 6.11)." }, greetings: { type: "array", items: { type: "integer", minimum: 0 }, uniqueItems: !0, description: "Only when the chat's selected greeting is one of these (spec 6 step 4). An empty list is the same as none (spec 4.2)." }, retrieval: { type: "boolean", default: !1, description: "Accepts retrieval evidence (spec 6.3)." } }, additionalProperties: !1 };
function He(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = He.evaluated; h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0); let a = r, i = !1, l = null, o = r; if (s && typeof s == "object" && !Array.isArray(s)) {
    if (s.type === void 0 || !p.call(s, "type")) {
        let f = { instancePath: t, schemaPath: "#/oneOf/0/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [f] : e.push(f), r++;
    }
    if (s.keys === void 0 || !p.call(s, "keys")) {
        let f = { instancePath: t, schemaPath: "#/oneOf/0/required", keyword: "required", params: { missingProperty: "keys" }, message: "must have required property 'keys'" };
        e === null ? e = [f] : e.push(f), r++;
    }
    for (let f of Object.keys(s))
        if (!(f === "type" || f === "keys")) {
            let g = { instancePath: t, schemaPath: "#/oneOf/0/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: f }, message: "must NOT have additional properties" };
            e === null ? e = [g] : e.push(g), r++;
        }
    if (s.type !== void 0 && p.call(s, "type") && s.type !== "keyword") {
        let f = { instancePath: t + "/type", schemaPath: "#/oneOf/0/properties/type/const", keyword: "const", params: { allowedValue: "keyword" }, message: "must be equal to constant" };
        e === null ? e = [f] : e.push(f), r++;
    }
    if (s.keys !== void 0 && p.call(s, "keys")) {
        let f = s.keys;
        if (Array.isArray(f)) {
            if (f.length < 1) {
                let y = { instancePath: t + "/keys", schemaPath: "#/oneOf/0/properties/keys/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [y] : e.push(y), r++;
            }
            let g = f.length;
            for (let y = 0; y < g; y++) {
                let w = f[y], D = r, $ = !1, z = null, W = r;
                if (typeof w == "string") {
                    if (S(w) < 1) {
                        let b = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/0/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        e === null ? e = [b] : e.push(b), r++;
                    }
                }
                else {
                    let b = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [b] : e.push(b), r++;
                }
                var n = W === r;
                n && ($ = !0, z = 0);
                let d = r;
                if (w && typeof w == "object" && !Array.isArray(w)) {
                    if (w.text === void 0 || !p.call(w, "text")) {
                        let b = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/1/required", keyword: "required", params: { missingProperty: "text" }, message: "must have required property 'text'" };
                        e === null ? e = [b] : e.push(b), r++;
                    }
                    for (let b of Object.keys(w))
                        if (!(b === "text" || b === "case_sensitive" || b === "whole_words" || b === "prefix")) {
                            let x = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: b }, message: "must NOT have additional properties" };
                            e === null ? e = [x] : e.push(x), r++;
                        }
                    if (w.text !== void 0 && p.call(w, "text")) {
                        let b = w.text;
                        if (typeof b == "string") {
                            if (S(b) < 1) {
                                let x = { instancePath: t + "/keys/" + y + "/text", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/text/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [x] : e.push(x), r++;
                            }
                        }
                        else {
                            let x = { instancePath: t + "/keys/" + y + "/text", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [x] : e.push(x), r++;
                        }
                    }
                    if (w.case_sensitive !== void 0 && p.call(w, "case_sensitive") && typeof w.case_sensitive != "boolean") {
                        let b = { instancePath: t + "/keys/" + y + "/case_sensitive", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/case_sensitive/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                        e === null ? e = [b] : e.push(b), r++;
                    }
                    if (w.whole_words !== void 0 && p.call(w, "whole_words") && typeof w.whole_words != "boolean") {
                        let b = { instancePath: t + "/keys/" + y + "/whole_words", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/whole_words/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                        e === null ? e = [b] : e.push(b), r++;
                    }
                    if (w.prefix !== void 0 && p.call(w, "prefix") && typeof w.prefix != "boolean") {
                        let b = { instancePath: t + "/keys/" + y + "/prefix", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/prefix/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                        e === null ? e = [b] : e.push(b), r++;
                    }
                }
                else {
                    let b = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [b] : e.push(b), r++;
                }
                var n = d === r;
                if (n && $ ? ($ = !1, z = [z, 1]) : n && ($ = !0, z = 1), $)
                    r = D, e !== null && (D ? e.length = D : e = null);
                else {
                    let b = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf", keyword: "oneOf", params: { passingSchemas: z }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [b] : e.push(b), r++;
                }
            }
        }
        else {
            let g = { instancePath: t + "/keys", schemaPath: "#/oneOf/0/properties/keys/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [g] : e.push(g), r++;
        }
    }
}
else {
    let f = { instancePath: t, schemaPath: "#/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [f] : e.push(f), r++;
} var c = o === r; if (c) {
    i = !0, l = 0;
    var m = !0;
} let u = r; if (s && typeof s == "object" && !Array.isArray(s)) {
    if (s.type === void 0 || !p.call(s, "type")) {
        let f = { instancePath: t, schemaPath: "#/oneOf/1/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [f] : e.push(f), r++;
    }
    if (s.pattern === void 0 || !p.call(s, "pattern")) {
        let f = { instancePath: t, schemaPath: "#/oneOf/1/required", keyword: "required", params: { missingProperty: "pattern" }, message: "must have required property 'pattern'" };
        e === null ? e = [f] : e.push(f), r++;
    }
    for (let f of Object.keys(s))
        if (!(f === "type" || f === "pattern" || f === "flags")) {
            let g = { instancePath: t, schemaPath: "#/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: f }, message: "must NOT have additional properties" };
            e === null ? e = [g] : e.push(g), r++;
        }
    if (s.type !== void 0 && p.call(s, "type") && s.type !== "regex") {
        let f = { instancePath: t + "/type", schemaPath: "#/oneOf/1/properties/type/const", keyword: "const", params: { allowedValue: "regex" }, message: "must be equal to constant" };
        e === null ? e = [f] : e.push(f), r++;
    }
    if (s.pattern !== void 0 && p.call(s, "pattern")) {
        let f = s.pattern;
        if (typeof f == "string") {
            if (S(f) < 1) {
                let g = { instancePath: t + "/pattern", schemaPath: "#/oneOf/1/properties/pattern/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [g] : e.push(g), r++;
            }
        }
        else {
            let g = { instancePath: t + "/pattern", schemaPath: "#/oneOf/1/properties/pattern/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [g] : e.push(g), r++;
        }
    }
    if (s.flags !== void 0 && p.call(s, "flags")) {
        let f = s.flags;
        if (typeof f == "string") {
            if (!ls.test(f)) {
                let g = { instancePath: t + "/flags", schemaPath: "#/oneOf/1/properties/flags/pattern", keyword: "pattern", params: { pattern: "^[imsu]*$" }, message: 'must match pattern "^[imsu]*$"' };
                e === null ? e = [g] : e.push(g), r++;
            }
        }
        else {
            let g = { instancePath: t + "/flags", schemaPath: "#/oneOf/1/properties/flags/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [g] : e.push(g), r++;
        }
    }
}
else {
    let f = { instancePath: t, schemaPath: "#/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [f] : e.push(f), r++;
} var c = u === r; if (c && i)
    i = !1, l = [l, 1];
else {
    c && (i = !0, l = 1, m !== !0 && (m = !0));
    let f = r;
    if (s && typeof s == "object" && !Array.isArray(s)) {
        if (s.type === void 0 || !p.call(s, "type")) {
            let y = { instancePath: t, schemaPath: "#/oneOf/2/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
            e === null ? e = [y] : e.push(y), r++;
        }
        if (s.tag === void 0 || !p.call(s, "tag")) {
            let y = { instancePath: t, schemaPath: "#/oneOf/2/required", keyword: "required", params: { missingProperty: "tag" }, message: "must have required property 'tag'" };
            e === null ? e = [y] : e.push(y), r++;
        }
        for (let y of Object.keys(s))
            if (!(y === "type" || y === "tag")) {
                let w = { instancePath: t, schemaPath: "#/oneOf/2/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: y }, message: "must NOT have additional properties" };
                e === null ? e = [w] : e.push(w), r++;
            }
        if (s.type !== void 0 && p.call(s, "type") && s.type !== "tag") {
            let y = { instancePath: t + "/type", schemaPath: "#/oneOf/2/properties/type/const", keyword: "const", params: { allowedValue: "tag" }, message: "must be equal to constant" };
            e === null ? e = [y] : e.push(y), r++;
        }
        if (s.tag !== void 0 && p.call(s, "tag")) {
            let y = s.tag;
            if (typeof y == "string") {
                if (S(y) < 1) {
                    let w = { instancePath: t + "/tag", schemaPath: "#/oneOf/2/properties/tag/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                    e === null ? e = [w] : e.push(w), r++;
                }
            }
            else {
                let w = { instancePath: t + "/tag", schemaPath: "#/oneOf/2/properties/tag/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [w] : e.push(w), r++;
            }
        }
    }
    else {
        let y = { instancePath: t, schemaPath: "#/oneOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        e === null ? e = [y] : e.push(y), r++;
    }
    var c = f === r;
    c && i ? (i = !1, l = [l, 2]) : c && (i = !0, l = 2, m !== !0 && (m = !0));
} if (i)
    r = a, e !== null && (a ? e.length = a : e = null);
else {
    let f = { instancePath: t, schemaPath: "#/oneOf", keyword: "oneOf", params: { passingSchemas: l }, message: "must match exactly one schema in oneOf" };
    e === null ? e = [f] : e.push(f), r++;
} return He.errors = e, h.props = m, r === 0; }
He.evaluated = { dynamicProps: !0, dynamicItems: !1 };
function Ge(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Ge.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.mode === void 0 || !p.call(s, "mode")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "mode" }, message: "must have required property 'mode'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    for (let o of Object.keys(s))
        if (!p.call(rs.properties, o)) {
            let n = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: o }, message: "must NOT have additional properties" };
            e === null ? e = [n] : e.push(n), r++;
        }
    if (s.mode !== void 0 && p.call(s, "mode")) {
        let o = s.mode;
        if (!(o === "always" || o === "triggered" || o === "manual")) {
            let n = { instancePath: t + "/mode", schemaPath: "#/properties/mode/enum", keyword: "enum", params: { allowedValues: rs.properties.mode.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.triggers !== void 0 && p.call(s, "triggers")) {
        let o = s.triggers;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++)
                He(o[m], { instancePath: t + "/triggers/" + m, parentData: o, parentDataProperty: m, rootData: P, dynamicAnchors: v }) || (e = e === null ? He.errors : e.concat(He.errors), r = e.length);
        }
        else {
            let n = { instancePath: t + "/triggers", schemaPath: "#/properties/triggers/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.secondary !== void 0 && p.call(s, "secondary")) {
        let o = s.secondary;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            if (o.logic === void 0 || !p.call(o, "logic")) {
                let n = { instancePath: t + "/secondary", schemaPath: "#/properties/secondary/required", keyword: "required", params: { missingProperty: "logic" }, message: "must have required property 'logic'" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.keys === void 0 || !p.call(o, "keys")) {
                let n = { instancePath: t + "/secondary", schemaPath: "#/properties/secondary/required", keyword: "required", params: { missingProperty: "keys" }, message: "must have required property 'keys'" };
                e === null ? e = [n] : e.push(n), r++;
            }
            for (let n of Object.keys(o))
                if (!(n === "logic" || n === "keys")) {
                    let m = { instancePath: t + "/secondary", schemaPath: "#/properties/secondary/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.logic !== void 0 && p.call(o, "logic")) {
                let n = o.logic;
                if (!(n === "and_any" || n === "and_all" || n === "not_any" || n === "not_all")) {
                    let m = { instancePath: t + "/secondary/logic", schemaPath: "#/properties/secondary/properties/logic/enum", keyword: "enum", params: { allowedValues: rs.properties.secondary.properties.logic.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.keys !== void 0 && p.call(o, "keys")) {
                let n = o.keys;
                if (Array.isArray(n)) {
                    if (n.length < 1) {
                        let u = { instancePath: t + "/secondary/keys", schemaPath: "#/properties/secondary/properties/keys/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                        e === null ? e = [u] : e.push(u), r++;
                    }
                    let m = n.length;
                    for (let u = 0; u < m; u++) {
                        let c = n[u], f = r, g = !1, y = null, w = r;
                        if (typeof c == "string") {
                            if (S(c) < 1) {
                                let $ = { instancePath: t + "/secondary/keys/" + u, schemaPath: "#/$defs/KeyPattern/oneOf/0/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [$] : e.push($), r++;
                            }
                        }
                        else {
                            let $ = { instancePath: t + "/secondary/keys/" + u, schemaPath: "#/$defs/KeyPattern/oneOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [$] : e.push($), r++;
                        }
                        var a = w === r;
                        a && (g = !0, y = 0);
                        let D = r;
                        if (c && typeof c == "object" && !Array.isArray(c)) {
                            if (c.text === void 0 || !p.call(c, "text")) {
                                let $ = { instancePath: t + "/secondary/keys/" + u, schemaPath: "#/$defs/KeyPattern/oneOf/1/required", keyword: "required", params: { missingProperty: "text" }, message: "must have required property 'text'" };
                                e === null ? e = [$] : e.push($), r++;
                            }
                            for (let $ of Object.keys(c))
                                if (!($ === "text" || $ === "case_sensitive" || $ === "whole_words" || $ === "prefix")) {
                                    let z = { instancePath: t + "/secondary/keys/" + u, schemaPath: "#/$defs/KeyPattern/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: $ }, message: "must NOT have additional properties" };
                                    e === null ? e = [z] : e.push(z), r++;
                                }
                            if (c.text !== void 0 && p.call(c, "text")) {
                                let $ = c.text;
                                if (typeof $ == "string") {
                                    if (S($) < 1) {
                                        let z = { instancePath: t + "/secondary/keys/" + u + "/text", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/text/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                        e === null ? e = [z] : e.push(z), r++;
                                    }
                                }
                                else {
                                    let z = { instancePath: t + "/secondary/keys/" + u + "/text", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                    e === null ? e = [z] : e.push(z), r++;
                                }
                            }
                            if (c.case_sensitive !== void 0 && p.call(c, "case_sensitive") && typeof c.case_sensitive != "boolean") {
                                let $ = { instancePath: t + "/secondary/keys/" + u + "/case_sensitive", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/case_sensitive/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                e === null ? e = [$] : e.push($), r++;
                            }
                            if (c.whole_words !== void 0 && p.call(c, "whole_words") && typeof c.whole_words != "boolean") {
                                let $ = { instancePath: t + "/secondary/keys/" + u + "/whole_words", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/whole_words/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                e === null ? e = [$] : e.push($), r++;
                            }
                            if (c.prefix !== void 0 && p.call(c, "prefix") && typeof c.prefix != "boolean") {
                                let $ = { instancePath: t + "/secondary/keys/" + u + "/prefix", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/prefix/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                e === null ? e = [$] : e.push($), r++;
                            }
                        }
                        else {
                            let $ = { instancePath: t + "/secondary/keys/" + u, schemaPath: "#/$defs/KeyPattern/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                            e === null ? e = [$] : e.push($), r++;
                        }
                        var a = D === r;
                        if (a && g ? (g = !1, y = [y, 1]) : a && (g = !0, y = 1), g)
                            r = f, e !== null && (f ? e.length = f : e = null);
                        else {
                            let $ = { instancePath: t + "/secondary/keys/" + u, schemaPath: "#/$defs/KeyPattern/oneOf", keyword: "oneOf", params: { passingSchemas: y }, message: "must match exactly one schema in oneOf" };
                            e === null ? e = [$] : e.push($), r++;
                        }
                    }
                }
                else {
                    let m = { instancePath: t + "/secondary/keys", schemaPath: "#/properties/secondary/properties/keys/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/secondary", schemaPath: "#/properties/secondary/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.probability !== void 0 && p.call(s, "probability")) {
        let o = s.probability;
        if (typeof o == "number") {
            if (o > 1 || isNaN(o)) {
                let n = { instancePath: t + "/probability", schemaPath: "#/properties/probability/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1 }, message: "must be <= 1" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o < 0 || isNaN(o)) {
                let n = { instancePath: t + "/probability", schemaPath: "#/properties/probability/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                e === null ? e = [n] : e.push(n), r++;
            }
        }
        else {
            let n = { instancePath: t + "/probability", schemaPath: "#/properties/probability/type", keyword: "type", params: { type: "number" }, message: "must be number" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.group !== void 0 && p.call(s, "group")) {
        let o = s.group;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            if (o.names === void 0 || !p.call(o, "names")) {
                let n = { instancePath: t + "/group", schemaPath: "#/properties/group/required", keyword: "required", params: { missingProperty: "names" }, message: "must have required property 'names'" };
                e === null ? e = [n] : e.push(n), r++;
            }
            for (let n of Object.keys(o))
                if (!(n === "names" || n === "weight" || n === "select")) {
                    let m = { instancePath: t + "/group", schemaPath: "#/properties/group/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.names !== void 0 && p.call(o, "names")) {
                let n = o.names;
                if (Array.isArray(n)) {
                    if (n.length < 1) {
                        let f = { instancePath: t + "/group/names", schemaPath: "#/properties/group/properties/names/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                        e === null ? e = [f] : e.push(f), r++;
                    }
                    let m = n.length;
                    for (let f = 0; f < m; f++) {
                        let g = n[f];
                        if (typeof g == "string") {
                            if (S(g) < 1) {
                                let y = { instancePath: t + "/group/names/" + f, schemaPath: "#/properties/group/properties/names/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [y] : e.push(y), r++;
                            }
                        }
                        else {
                            let y = { instancePath: t + "/group/names/" + f, schemaPath: "#/properties/group/properties/names/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [y] : e.push(y), r++;
                        }
                    }
                    let u = n.length, c;
                    if (u > 1) {
                        let f = {};
                        for (; u--;) {
                            let g = n[u];
                            if (typeof g == "string") {
                                if (typeof f[g] == "number") {
                                    c = f[g];
                                    let y = { instancePath: t + "/group/names", schemaPath: "#/properties/group/properties/names/uniqueItems", keyword: "uniqueItems", params: { i: u, j: c }, message: "must NOT have duplicate items (items ## " + c + " and " + u + " are identical)" };
                                    e === null ? e = [y] : e.push(y), r++;
                                    break;
                                }
                                f[g] = u;
                            }
                        }
                    }
                }
                else {
                    let m = { instancePath: t + "/group/names", schemaPath: "#/properties/group/properties/names/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.weight !== void 0 && p.call(o, "weight")) {
                let n = o.weight;
                if (typeof n == "number") {
                    if (n < 0 || isNaN(n)) {
                        let m = { instancePath: t + "/group/weight", schemaPath: "#/properties/group/properties/weight/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                        e === null ? e = [m] : e.push(m), r++;
                    }
                }
                else {
                    let m = { instancePath: t + "/group/weight", schemaPath: "#/properties/group/properties/weight/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.select !== void 0 && p.call(o, "select")) {
                let n = o.select;
                if (!(n === "weight" || n === "order" || n === "score")) {
                    let m = { instancePath: t + "/group/select", schemaPath: "#/properties/group/properties/select/enum", keyword: "enum", params: { allowedValues: rs.properties.group.properties.select.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/group", schemaPath: "#/properties/group/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.emits !== void 0 && p.call(s, "emits")) {
        let o = s.emits;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++) {
                let u = o[m];
                if (typeof u == "string") {
                    if (S(u) < 1) {
                        let c = { instancePath: t + "/emits/" + m, schemaPath: "#/properties/emits/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        e === null ? e = [c] : e.push(c), r++;
                    }
                }
                else {
                    let c = { instancePath: t + "/emits/" + m, schemaPath: "#/properties/emits/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [c] : e.push(c), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/emits", schemaPath: "#/properties/emits/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.recursion !== void 0 && p.call(s, "recursion")) {
        let o = s.recursion;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!(n === "triggerable_by_lore" || n === "can_trigger")) {
                    let m = { instancePath: t + "/recursion", schemaPath: "#/properties/recursion/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.triggerable_by_lore !== void 0 && p.call(o, "triggerable_by_lore") && typeof o.triggerable_by_lore != "boolean") {
                let n = { instancePath: t + "/recursion/triggerable_by_lore", schemaPath: "#/properties/recursion/properties/triggerable_by_lore/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.can_trigger !== void 0 && p.call(o, "can_trigger") && typeof o.can_trigger != "boolean") {
                let n = { instancePath: t + "/recursion/can_trigger", schemaPath: "#/properties/recursion/properties/can_trigger/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
        }
        else {
            let n = { instancePath: t + "/recursion", schemaPath: "#/properties/recursion/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.window !== void 0 && p.call(s, "window")) {
        let o = s.window;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!(n === "min_messages" || n === "max_messages")) {
                    let m = { instancePath: t + "/window", schemaPath: "#/properties/window/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.min_messages !== void 0 && p.call(o, "min_messages")) {
                let n = o.min_messages;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let m = { instancePath: t + "/window/min_messages", schemaPath: "#/properties/window/properties/min_messages/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [m] : e.push(m), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let m = { instancePath: t + "/window/min_messages", schemaPath: "#/properties/window/properties/min_messages/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.max_messages !== void 0 && p.call(o, "max_messages")) {
                let n = o.max_messages;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let m = { instancePath: t + "/window/max_messages", schemaPath: "#/properties/window/properties/max_messages/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [m] : e.push(m), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let m = { instancePath: t + "/window/max_messages", schemaPath: "#/properties/window/properties/max_messages/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/window", schemaPath: "#/properties/window/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.timing !== void 0 && p.call(s, "timing")) {
        let o = s.timing;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!(n === "sticky" || n === "cooldown" || n === "max_activations")) {
                    let m = { instancePath: t + "/timing", schemaPath: "#/properties/timing/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.sticky !== void 0 && p.call(o, "sticky")) {
                let n = o.sticky;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let m = { instancePath: t + "/timing/sticky", schemaPath: "#/properties/timing/properties/sticky/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [m] : e.push(m), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let m = { instancePath: t + "/timing/sticky", schemaPath: "#/properties/timing/properties/sticky/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.cooldown !== void 0 && p.call(o, "cooldown")) {
                let n = o.cooldown;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let m = { instancePath: t + "/timing/cooldown", schemaPath: "#/properties/timing/properties/cooldown/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [m] : e.push(m), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let m = { instancePath: t + "/timing/cooldown", schemaPath: "#/properties/timing/properties/cooldown/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.max_activations !== void 0 && p.call(o, "max_activations")) {
                let n = o.max_activations;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let m = { instancePath: t + "/timing/max_activations", schemaPath: "#/properties/timing/properties/max_activations/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [m] : e.push(m), r++;
                }
                if (typeof n == "number" && (n < 1 || isNaN(n))) {
                    let m = { instancePath: t + "/timing/max_activations", schemaPath: "#/properties/timing/properties/max_activations/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/timing", schemaPath: "#/properties/timing/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.scan !== void 0 && p.call(s, "scan")) {
        let o = s.scan;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!(n === "depth" || n === "include_names" || n === "sources" || n === "whole_words" || n === "max_recursion")) {
                    let m = { instancePath: t + "/scan", schemaPath: "#/properties/scan/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.depth !== void 0 && p.call(o, "depth")) {
                let n = o.depth, m = r, u = !1, c = null, f = r;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/properties/scan/properties/depth/oneOf/0/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/properties/scan/properties/depth/oneOf/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var i = f === r;
                i && (u = !0, c = 0);
                let g = r;
                if (n !== "all") {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/properties/scan/properties/depth/oneOf/1/const", keyword: "const", params: { allowedValue: "all" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var i = g === r;
                if (i && u ? (u = !1, c = [c, 1]) : i && (u = !0, c = 1), u)
                    r = m, e !== null && (m ? e.length = m : e = null);
                else {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/properties/scan/properties/depth/oneOf", keyword: "oneOf", params: { passingSchemas: c }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), r++;
                }
            }
            if (o.include_names !== void 0 && p.call(o, "include_names") && typeof o.include_names != "boolean") {
                let n = { instancePath: t + "/scan/include_names", schemaPath: "#/properties/scan/properties/include_names/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.sources !== void 0 && p.call(o, "sources")) {
                let n = o.sources;
                if (Array.isArray(n)) {
                    let m = n.length;
                    for (let f = 0; f < m; f++) {
                        let g = n[f];
                        if (!(g === "chat" || g === "character" || g === "persona" || g === "scenario" || g === "lore")) {
                            let y = { instancePath: t + "/scan/sources/" + f, schemaPath: "#/properties/scan/properties/sources/items/enum", keyword: "enum", params: { allowedValues: rs.properties.scan.properties.sources.items.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [y] : e.push(y), r++;
                        }
                    }
                    let u = n.length, c;
                    if (u > 1) {
                        e: for (; u--;)
                            for (c = u; c--;)
                                if (J(n[u], n[c])) {
                                    let f = { instancePath: t + "/scan/sources", schemaPath: "#/properties/scan/properties/sources/uniqueItems", keyword: "uniqueItems", params: { i: u, j: c }, message: "must NOT have duplicate items (items ## " + c + " and " + u + " are identical)" };
                                    e === null ? e = [f] : e.push(f), r++;
                                    break e;
                                }
                    }
                }
                else {
                    let m = { instancePath: t + "/scan/sources", schemaPath: "#/properties/scan/properties/sources/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.whole_words !== void 0 && p.call(o, "whole_words") && typeof o.whole_words != "boolean") {
                let n = { instancePath: t + "/scan/whole_words", schemaPath: "#/properties/scan/properties/whole_words/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.max_recursion !== void 0 && p.call(o, "max_recursion")) {
                let n = o.max_recursion, m = r, u = !1, c = null, f = r;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/properties/scan/properties/max_recursion/oneOf/0/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/properties/scan/properties/max_recursion/oneOf/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var l = f === r;
                l && (u = !0, c = 0);
                let g = r;
                if (n !== "unlimited") {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/properties/scan/properties/max_recursion/oneOf/1/const", keyword: "const", params: { allowedValue: "unlimited" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var l = g === r;
                if (l && u ? (u = !1, c = [c, 1]) : l && (u = !0, c = 1), u)
                    r = m, e !== null && (m ? e.length = m : e = null);
                else {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/properties/scan/properties/max_recursion/oneOf", keyword: "oneOf", params: { passingSchemas: c }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/scan", schemaPath: "#/properties/scan/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.budget_exempt !== void 0 && p.call(s, "budget_exempt") && typeof s.budget_exempt != "boolean") {
        let o = { instancePath: t + "/budget_exempt", schemaPath: "#/properties/budget_exempt/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.when !== void 0 && p.call(s, "when")) {
        let o = s.when;
        if (typeof o == "string") {
            if (S(o) < 1) {
                let n = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [n] : e.push(n), r++;
            }
        }
        else {
            let n = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.greetings !== void 0 && p.call(s, "greetings")) {
        let o = s.greetings;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let c = 0; c < n; c++) {
                let f = o[c];
                if (!(typeof f == "number" && !(f % 1) && !isNaN(f))) {
                    let g = { instancePath: t + "/greetings/" + c, schemaPath: "#/properties/greetings/items/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [g] : e.push(g), r++;
                }
                if (typeof f == "number" && (f < 0 || isNaN(f))) {
                    let g = { instancePath: t + "/greetings/" + c, schemaPath: "#/properties/greetings/items/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [g] : e.push(g), r++;
                }
            }
            let m = o.length, u;
            if (m > 1) {
                let c = {};
                for (; m--;) {
                    let f = o[m];
                    if (typeof f == "number" && !(f % 1) && !isNaN(f)) {
                        if (typeof c[f] == "number") {
                            u = c[f];
                            let g = { instancePath: t + "/greetings", schemaPath: "#/properties/greetings/uniqueItems", keyword: "uniqueItems", params: { i: m, j: u }, message: "must NOT have duplicate items (items ## " + u + " and " + m + " are identical)" };
                            e === null ? e = [g] : e.push(g), r++;
                            break;
                        }
                        c[f] = m;
                    }
                }
            }
        }
        else {
            let n = { instancePath: t + "/greetings", schemaPath: "#/properties/greetings/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.retrieval !== void 0 && p.call(s, "retrieval") && typeof s.retrieval != "boolean") {
        let o = { instancePath: t + "/retrieval", schemaPath: "#/properties/retrieval/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [o] : e.push(o), r++;
    }
}
else {
    let o = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [o] : e.push(o), r++;
} return Ge.errors = e, r === 0; }
Ge.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function Je(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Je.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), Array.isArray(s)) {
    let a = s.length;
    for (let i = 0; i < a; i++)
        C(s[i], { instancePath: t + "/" + i, parentData: s, parentDataProperty: i, rootData: P, dynamicAnchors: v }) || (e = e === null ? C.errors : e.concat(C.errors), r = e.length);
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "array" }, message: "must be array" };
    e === null ? e = [a] : e.push(a), r++;
} return Je.errors = e, r === 0; }
Je.evaluated = { items: !0, dynamicProps: !1, dynamicItems: !1 };
function Qe(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = Qe.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.id === void 0 || !p.call(s, "id")) {
        let l = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.content === void 0 || !p.call(s, "content")) {
        let l = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "content" }, message: "must have required property 'content'" };
        e === null ? e = [l] : e.push(l), r++;
    }
    for (let l of Object.keys(s))
        if (!p.call(ur.properties, l)) {
            let o = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: l }, message: "must NOT have additional properties" };
            e === null ? e = [o] : e.push(o), r++;
        }
    if (s.id !== void 0 && p.call(s, "id")) {
        let l = s.id;
        if (typeof l == "string") {
            if (S(l) < 1) {
                let o = { instancePath: t + "/id", schemaPath: "#/properties/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [o] : e.push(o), r++;
            }
        }
        else {
            let o = { instancePath: t + "/id", schemaPath: "#/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [o] : e.push(o), r++;
        }
    }
    if (s.title !== void 0 && p.call(s, "title") && typeof s.title != "string") {
        let l = { instancePath: t + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.content !== void 0 && p.call(s, "content") && typeof s.content != "string") {
        let l = { instancePath: t + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.parent !== void 0 && p.call(s, "parent") && typeof s.parent != "string") {
        let l = { instancePath: t + "/parent", schemaPath: "#/properties/parent/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.enabled !== void 0 && p.call(s, "enabled") && typeof s.enabled != "boolean") {
        let l = { instancePath: t + "/enabled", schemaPath: "#/properties/enabled/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.comment !== void 0 && p.call(s, "comment") && typeof s.comment != "string") {
        let l = { instancePath: t + "/comment", schemaPath: "#/properties/comment/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.language !== void 0 && p.call(s, "language") && typeof s.language != "string") {
        let l = { instancePath: t + "/language", schemaPath: "#/properties/language/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.tags !== void 0 && p.call(s, "tags")) {
        let l = s.tags;
        if (Array.isArray(l)) {
            let o = l.length;
            for (let n = 0; n < o; n++)
                if (typeof l[n] != "string") {
                    let m = { instancePath: t + "/tags/" + n, schemaPath: "#/properties/tags/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [m] : e.push(m), r++;
                }
        }
        else {
            let o = { instancePath: t + "/tags", schemaPath: "#/properties/tags/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [o] : e.push(o), r++;
        }
    }
    if (s.activation !== void 0 && p.call(s, "activation") && (Ge(s.activation, { instancePath: t + "/activation", parentData: s, parentDataProperty: "activation", rootData: P, dynamicAnchors: v }) || (e = e === null ? Ge.errors : e.concat(Ge.errors), r = e.length)), s.placement !== void 0 && p.call(s, "placement")) {
        let l = s.placement, o = r, n = !1, m = null, u = r;
        if (l && typeof l == "object" && !Array.isArray(l)) {
            if (l.slot === void 0 || !p.call(l, "slot")) {
                let f = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/0/required", keyword: "required", params: { missingProperty: "slot" }, message: "must have required property 'slot'" };
                e === null ? e = [f] : e.push(f), r++;
            }
            for (let f of Object.keys(l))
                if (f !== "slot") {
                    let g = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/0/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: f }, message: "must NOT have additional properties" };
                    e === null ? e = [g] : e.push(g), r++;
                }
            if (l.slot !== void 0 && p.call(l, "slot")) {
                let f = l.slot;
                if (!(f === "before_character" || f === "after_character" || f === "before_examples" || f === "after_examples" || f === "before_scenario" || f === "after_scenario" || f === "author_note_top" || f === "author_note_bottom" || f === "prompt_top" || f === "prompt_bottom" || f === "before_chat" || f === "personality_append" || f === "scenario_append")) {
                    let g = { instancePath: t + "/placement/slot", schemaPath: "#/$defs/Placement/oneOf/0/properties/slot/enum", keyword: "enum", params: { allowedValues: Is.oneOf[0].properties.slot.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [g] : e.push(g), r++;
                }
            }
        }
        else {
            let f = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [f] : e.push(f), r++;
        }
        var i = u === r;
        if (i) {
            n = !0, m = 0;
            var a = !0;
        }
        let c = r;
        if (l && typeof l == "object" && !Array.isArray(l)) {
            if (l.slot === void 0 || !p.call(l, "slot")) {
                let f = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/1/required", keyword: "required", params: { missingProperty: "slot" }, message: "must have required property 'slot'" };
                e === null ? e = [f] : e.push(f), r++;
            }
            if (l.depth === void 0 || !p.call(l, "depth")) {
                let f = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/1/required", keyword: "required", params: { missingProperty: "depth" }, message: "must have required property 'depth'" };
                e === null ? e = [f] : e.push(f), r++;
            }
            for (let f of Object.keys(l))
                if (!(f === "slot" || f === "depth" || f === "role")) {
                    let g = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: f }, message: "must NOT have additional properties" };
                    e === null ? e = [g] : e.push(g), r++;
                }
            if (l.slot !== void 0 && p.call(l, "slot") && l.slot !== "at_depth") {
                let f = { instancePath: t + "/placement/slot", schemaPath: "#/$defs/Placement/oneOf/1/properties/slot/const", keyword: "const", params: { allowedValue: "at_depth" }, message: "must be equal to constant" };
                e === null ? e = [f] : e.push(f), r++;
            }
            if (l.depth !== void 0 && p.call(l, "depth")) {
                let f = l.depth;
                if (!(typeof f == "number" && !(f % 1) && !isNaN(f))) {
                    let g = { instancePath: t + "/placement/depth", schemaPath: "#/$defs/Placement/oneOf/1/properties/depth/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [g] : e.push(g), r++;
                }
                if (typeof f == "number" && (f < 0 || isNaN(f))) {
                    let g = { instancePath: t + "/placement/depth", schemaPath: "#/$defs/Placement/oneOf/1/properties/depth/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [g] : e.push(g), r++;
                }
            }
            if (l.role !== void 0 && p.call(l, "role")) {
                let f = l.role;
                if (!(f === "system" || f === "user" || f === "assistant")) {
                    let g = { instancePath: t + "/placement/role", schemaPath: "#/$defs/Placement/oneOf/1/properties/role/enum", keyword: "enum", params: { allowedValues: Is.oneOf[1].properties.role.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [g] : e.push(g), r++;
                }
            }
        }
        else {
            let f = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [f] : e.push(f), r++;
        }
        var i = c === r;
        if (i && n)
            n = !1, m = [m, 1];
        else {
            i && (n = !0, m = 1, a !== !0 && (a = !0));
            let f = r;
            if (l && typeof l == "object" && !Array.isArray(l)) {
                if (l.slot === void 0 || !p.call(l, "slot")) {
                    let y = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/2/required", keyword: "required", params: { missingProperty: "slot" }, message: "must have required property 'slot'" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                if (l.name === void 0 || !p.call(l, "name")) {
                    let y = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/2/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                for (let y of Object.keys(l))
                    if (!(y === "slot" || y === "name")) {
                        let w = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/2/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: y }, message: "must NOT have additional properties" };
                        e === null ? e = [w] : e.push(w), r++;
                    }
                if (l.slot !== void 0 && p.call(l, "slot") && l.slot !== "named") {
                    let y = { instancePath: t + "/placement/slot", schemaPath: "#/$defs/Placement/oneOf/2/properties/slot/const", keyword: "const", params: { allowedValue: "named" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                if (l.name !== void 0 && p.call(l, "name")) {
                    let y = l.name;
                    if (typeof y == "string") {
                        if (S(y) < 1) {
                            let w = { instancePath: t + "/placement/name", schemaPath: "#/$defs/Placement/oneOf/2/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                            e === null ? e = [w] : e.push(w), r++;
                        }
                    }
                    else {
                        let w = { instancePath: t + "/placement/name", schemaPath: "#/$defs/Placement/oneOf/2/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        e === null ? e = [w] : e.push(w), r++;
                    }
                }
            }
            else {
                let y = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                e === null ? e = [y] : e.push(y), r++;
            }
            var i = f === r;
            i && n ? (n = !1, m = [m, 2]) : i && (n = !0, m = 2, a !== !0 && (a = !0));
        }
        if (n)
            r = o, e !== null && (o ? e.length = o : e = null);
        else {
            let f = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf", keyword: "oneOf", params: { passingSchemas: m }, message: "must match exactly one schema in oneOf" };
            e === null ? e = [f] : e.push(f), r++;
        }
    }
    if (s.order !== void 0 && p.call(s, "order") && typeof s.order != "number") {
        let l = { instancePath: t + "/order", schemaPath: "#/properties/order/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.priority !== void 0 && p.call(s, "priority") && typeof s.priority != "number") {
        let l = { instancePath: t + "/priority", schemaPath: "#/properties/priority/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [l] : e.push(l), r++;
    }
    if (s.effects !== void 0 && p.call(s, "effects") && (Je(s.effects, { instancePath: t + "/effects", parentData: s, parentDataProperty: "effects", rootData: P, dynamicAnchors: v }) || (e = e === null ? Je.errors : e.concat(Je.errors), r = e.length)), s.extensions !== void 0 && p.call(s, "extensions")) {
        let l = s.extensions;
        if (!(l && typeof l == "object" && !Array.isArray(l))) {
            let o = { instancePath: t + "/extensions", schemaPath: "#/$defs/Extensions/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [o] : e.push(o), r++;
        }
    }
}
else {
    let l = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [l] : e.push(l), r++;
} return Qe.errors = e, r === 0; }
Qe.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function ps(s, { instancePath: t = "", parentData: q, parentDataProperty: O, rootData: P = s, dynamicAnchors: v = {} } = {}) { let e = null, r = 0, h = ps.evaluated; if (h.dynamicProps && (h.props = void 0), h.dynamicItems && (h.items = void 0), s && typeof s == "object" && !Array.isArray(s)) {
    if (s.format === void 0 || !p.call(s, "format")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "format" }, message: "must have required property 'format'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.version === void 0 || !p.call(s, "version")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "version" }, message: "must have required property 'version'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.book === void 0 || !p.call(s, "book")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "book" }, message: "must have required property 'book'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.entries === void 0 || !p.call(s, "entries")) {
        let o = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "entries" }, message: "must have required property 'entries'" };
        e === null ? e = [o] : e.push(o), r++;
    }
    for (let o of Object.keys(s))
        if (!p.call(or.properties, o)) {
            let n = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: o }, message: "must NOT have additional properties" };
            e === null ? e = [n] : e.push(n), r++;
        }
    if (s.$schema !== void 0 && p.call(s, "$schema") && typeof s.$schema != "string") {
        let o = { instancePath: t + "/$schema", schemaPath: "#/properties/%24schema/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.format !== void 0 && p.call(s, "format") && s.format !== "mors.lore") {
        let o = { instancePath: t + "/format", schemaPath: "#/properties/format/const", keyword: "const", params: { allowedValue: "mors.lore" }, message: "must be equal to constant" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.version !== void 0 && p.call(s, "version") && s.version !== "0.2") {
        let o = { instancePath: t + "/version", schemaPath: "#/properties/version/const", keyword: "const", params: { allowedValue: "0.2" }, message: "must be equal to constant" };
        e === null ? e = [o] : e.push(o), r++;
    }
    if (s.book !== void 0 && p.call(s, "book") && (Fe(s.book, { instancePath: t + "/book", parentData: s, parentDataProperty: "book", rootData: P, dynamicAnchors: v }) || (e = e === null ? Fe.errors : e.concat(Fe.errors), r = e.length)), s.scan !== void 0 && p.call(s, "scan")) {
        let o = s.scan;
        if (o && typeof o == "object" && !Array.isArray(o)) {
            for (let n of Object.keys(o))
                if (!(n === "depth" || n === "include_names" || n === "sources" || n === "whole_words" || n === "max_recursion" || n === "budget")) {
                    let m = { instancePath: t + "/scan", schemaPath: "#/$defs/ScanSettings/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            if (o.depth !== void 0 && p.call(o, "depth")) {
                let n = o.depth, m = r, u = !1, c = null, f = r;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/$defs/ScanSettings/properties/depth/oneOf/0/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/$defs/ScanSettings/properties/depth/oneOf/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var a = f === r;
                a && (u = !0, c = 0);
                let g = r;
                if (n !== "all") {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/$defs/ScanSettings/properties/depth/oneOf/1/const", keyword: "const", params: { allowedValue: "all" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var a = g === r;
                if (a && u ? (u = !1, c = [c, 1]) : a && (u = !0, c = 1), u)
                    r = m, e !== null && (m ? e.length = m : e = null);
                else {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/$defs/ScanSettings/properties/depth/oneOf", keyword: "oneOf", params: { passingSchemas: c }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), r++;
                }
            }
            if (o.include_names !== void 0 && p.call(o, "include_names") && typeof o.include_names != "boolean") {
                let n = { instancePath: t + "/scan/include_names", schemaPath: "#/$defs/ScanSettings/properties/include_names/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.sources !== void 0 && p.call(o, "sources")) {
                let n = o.sources;
                if (Array.isArray(n)) {
                    let m = n.length;
                    for (let f = 0; f < m; f++) {
                        let g = n[f];
                        if (!(g === "chat" || g === "character" || g === "persona" || g === "scenario" || g === "lore")) {
                            let y = { instancePath: t + "/scan/sources/" + f, schemaPath: "#/$defs/ScanSettings/properties/sources/items/enum", keyword: "enum", params: { allowedValues: pr.properties.sources.items.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [y] : e.push(y), r++;
                        }
                    }
                    let u = n.length, c;
                    if (u > 1) {
                        e: for (; u--;)
                            for (c = u; c--;)
                                if (J(n[u], n[c])) {
                                    let f = { instancePath: t + "/scan/sources", schemaPath: "#/$defs/ScanSettings/properties/sources/uniqueItems", keyword: "uniqueItems", params: { i: u, j: c }, message: "must NOT have duplicate items (items ## " + c + " and " + u + " are identical)" };
                                    e === null ? e = [f] : e.push(f), r++;
                                    break e;
                                }
                    }
                }
                else {
                    let m = { instancePath: t + "/scan/sources", schemaPath: "#/$defs/ScanSettings/properties/sources/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [m] : e.push(m), r++;
                }
            }
            if (o.whole_words !== void 0 && p.call(o, "whole_words") && typeof o.whole_words != "boolean") {
                let n = { instancePath: t + "/scan/whole_words", schemaPath: "#/$defs/ScanSettings/properties/whole_words/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [n] : e.push(n), r++;
            }
            if (o.max_recursion !== void 0 && p.call(o, "max_recursion")) {
                let n = o.max_recursion, m = r, u = !1, c = null, f = r;
                if (!(typeof n == "number" && !(n % 1) && !isNaN(n))) {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/$defs/ScanSettings/properties/max_recursion/oneOf/0/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                if (typeof n == "number" && (n < 0 || isNaN(n))) {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/$defs/ScanSettings/properties/max_recursion/oneOf/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var i = f === r;
                i && (u = !0, c = 0);
                let g = r;
                if (n !== "unlimited") {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/$defs/ScanSettings/properties/max_recursion/oneOf/1/const", keyword: "const", params: { allowedValue: "unlimited" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), r++;
                }
                var i = g === r;
                if (i && u ? (u = !1, c = [c, 1]) : i && (u = !0, c = 1), u)
                    r = m, e !== null && (m ? e.length = m : e = null);
                else {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/$defs/ScanSettings/properties/max_recursion/oneOf", keyword: "oneOf", params: { passingSchemas: c }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), r++;
                }
            }
            if (o.budget !== void 0 && p.call(o, "budget")) {
                let n = o.budget, m = r, u = r;
                if (n && typeof n == "object" && !Array.isArray(n)) {
                    let c;
                    if ((n.tokens === void 0 || !p.call(n, "tokens")) && (c = "tokens") || (n.context_fraction === void 0 || !p.call(n, "context_fraction")) && (c = "context_fraction")) {
                        let f = {};
                        e === null ? e = [f] : e.push(f), r++;
                    }
                }
                var l = u === r;
                if (l) {
                    let c = { instancePath: t + "/scan/budget", schemaPath: "#/$defs/ScanSettings/properties/budget/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    e === null ? e = [c] : e.push(c), r++;
                }
                else
                    r = m, e !== null && (m ? e.length = m : e = null);
                if (n && typeof n == "object" && !Array.isArray(n)) {
                    if (Object.keys(n).length < 1) {
                        let c = { instancePath: t + "/scan/budget", schemaPath: "#/$defs/ScanSettings/properties/budget/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
                        e === null ? e = [c] : e.push(c), r++;
                    }
                    for (let c of Object.keys(n))
                        if (!(c === "tokens" || c === "context_fraction" || c === "max_entries")) {
                            let f = { instancePath: t + "/scan/budget", schemaPath: "#/$defs/ScanSettings/properties/budget/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: c }, message: "must NOT have additional properties" };
                            e === null ? e = [f] : e.push(f), r++;
                        }
                    if (n.tokens !== void 0 && p.call(n, "tokens")) {
                        let c = n.tokens;
                        if (!(typeof c == "number" && !(c % 1) && !isNaN(c))) {
                            let f = { instancePath: t + "/scan/budget/tokens", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/tokens/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                            e === null ? e = [f] : e.push(f), r++;
                        }
                        if (typeof c == "number" && (c < 0 || isNaN(c))) {
                            let f = { instancePath: t + "/scan/budget/tokens", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/tokens/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                            e === null ? e = [f] : e.push(f), r++;
                        }
                    }
                    if (n.context_fraction !== void 0 && p.call(n, "context_fraction")) {
                        let c = n.context_fraction;
                        if (typeof c == "number") {
                            if (c > 1 || isNaN(c)) {
                                let f = { instancePath: t + "/scan/budget/context_fraction", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/context_fraction/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1 }, message: "must be <= 1" };
                                e === null ? e = [f] : e.push(f), r++;
                            }
                            if (c <= 0 || isNaN(c)) {
                                let f = { instancePath: t + "/scan/budget/context_fraction", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/context_fraction/exclusiveMinimum", keyword: "exclusiveMinimum", params: { comparison: ">", limit: 0 }, message: "must be > 0" };
                                e === null ? e = [f] : e.push(f), r++;
                            }
                        }
                        else {
                            let f = { instancePath: t + "/scan/budget/context_fraction", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/context_fraction/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                            e === null ? e = [f] : e.push(f), r++;
                        }
                    }
                    if (n.max_entries !== void 0 && p.call(n, "max_entries")) {
                        let c = n.max_entries;
                        if (!(typeof c == "number" && !(c % 1) && !isNaN(c))) {
                            let f = { instancePath: t + "/scan/budget/max_entries", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/max_entries/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                            e === null ? e = [f] : e.push(f), r++;
                        }
                        if (typeof c == "number" && (c < 0 || isNaN(c))) {
                            let f = { instancePath: t + "/scan/budget/max_entries", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/max_entries/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                            e === null ? e = [f] : e.push(f), r++;
                        }
                    }
                }
                else {
                    let c = { instancePath: t + "/scan/budget", schemaPath: "#/$defs/ScanSettings/properties/budget/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [c] : e.push(c), r++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/scan", schemaPath: "#/$defs/ScanSettings/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.groups !== void 0 && p.call(s, "groups")) {
        let o = s.groups;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++)
                We(o[m], { instancePath: t + "/groups/" + m, parentData: o, parentDataProperty: m, rootData: P, dynamicAnchors: v }) || (e = e === null ? We.errors : e.concat(We.errors), r = e.length);
        }
        else {
            let n = { instancePath: t + "/groups", schemaPath: "#/properties/groups/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.entries !== void 0 && p.call(s, "entries")) {
        let o = s.entries;
        if (Array.isArray(o)) {
            let n = o.length;
            for (let m = 0; m < n; m++)
                Qe(o[m], { instancePath: t + "/entries/" + m, parentData: o, parentDataProperty: m, rootData: P, dynamicAnchors: v }) || (e = e === null ? Qe.errors : e.concat(Qe.errors), r = e.length);
        }
        else {
            let n = { instancePath: t + "/entries", schemaPath: "#/properties/entries/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.extensions !== void 0 && p.call(s, "extensions")) {
        let o = s.extensions;
        if (!(o && typeof o == "object" && !Array.isArray(o))) {
            let n = { instancePath: t + "/extensions", schemaPath: "#/$defs/Extensions/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), r++;
        }
    }
    if (s.joiner !== void 0 && p.call(s, "joiner") && typeof s.joiner != "string") {
        let o = { instancePath: t + "/joiner", schemaPath: "#/properties/joiner/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [o] : e.push(o), r++;
    }
}
else {
    let o = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [o] : e.push(o), r++;
} return ps.errors = e, r === 0; }
ps.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var kr = "0.3.0", Pr = new Map([["A", "a"], ["B", "b"], ["C", "c"], ["D", "d"], ["E", "e"], ["F", "f"], ["G", "g"], ["H", "h"], ["I", "i"], ["J", "j"], ["K", "k"], ["L", "l"], ["M", "m"], ["N", "n"], ["O", "o"], ["P", "p"], ["Q", "q"], ["R", "r"], ["S", "s"], ["T", "t"], ["U", "u"], ["V", "v"], ["W", "w"], ["X", "x"], ["Y", "y"], ["Z", "z"], ["\xB5", "\u03BC"], ["\xC0", "\xE0"], ["\xC1", "\xE1"], ["\xC2", "\xE2"], ["\xC3", "\xE3"], ["\xC4", "\xE4"], ["\xC5", "\xE5"], ["\xC6", "\xE6"], ["\xC7", "\xE7"], ["\xC8", "\xE8"], ["\xC9", "\xE9"], ["\xCA", "\xEA"], ["\xCB", "\xEB"], ["\xCC", "\xEC"], ["\xCD", "\xED"], ["\xCE", "\xEE"], ["\xCF", "\xEF"], ["\xD0", "\xF0"], ["\xD1", "\xF1"], ["\xD2", "\xF2"], ["\xD3", "\xF3"], ["\xD4", "\xF4"], ["\xD5", "\xF5"], ["\xD6", "\xF6"], ["\xD8", "\xF8"], ["\xD9", "\xF9"], ["\xDA", "\xFA"], ["\xDB", "\xFB"], ["\xDC", "\xFC"], ["\xDD", "\xFD"], ["\xDE", "\xFE"], ["\u0100", "\u0101"], ["\u0102", "\u0103"], ["\u0104", "\u0105"], ["\u0106", "\u0107"], ["\u0108", "\u0109"], ["\u010A", "\u010B"], ["\u010C", "\u010D"], ["\u010E", "\u010F"], ["\u0110", "\u0111"], ["\u0112", "\u0113"], ["\u0114", "\u0115"], ["\u0116", "\u0117"], ["\u0118", "\u0119"], ["\u011A", "\u011B"], ["\u011C", "\u011D"], ["\u011E", "\u011F"], ["\u0120", "\u0121"], ["\u0122", "\u0123"], ["\u0124", "\u0125"], ["\u0126", "\u0127"], ["\u0128", "\u0129"], ["\u012A", "\u012B"], ["\u012C", "\u012D"], ["\u012E", "\u012F"], ["\u0132", "\u0133"], ["\u0134", "\u0135"], ["\u0136", "\u0137"], ["\u0139", "\u013A"], ["\u013B", "\u013C"], ["\u013D", "\u013E"], ["\u013F", "\u0140"], ["\u0141", "\u0142"], ["\u0143", "\u0144"], ["\u0145", "\u0146"], ["\u0147", "\u0148"], ["\u014A", "\u014B"], ["\u014C", "\u014D"], ["\u014E", "\u014F"], ["\u0150", "\u0151"], ["\u0152", "\u0153"], ["\u0154", "\u0155"], ["\u0156", "\u0157"], ["\u0158", "\u0159"], ["\u015A", "\u015B"], ["\u015C", "\u015D"], ["\u015E", "\u015F"], ["\u0160", "\u0161"], ["\u0162", "\u0163"], ["\u0164", "\u0165"], ["\u0166", "\u0167"], ["\u0168", "\u0169"], ["\u016A", "\u016B"], ["\u016C", "\u016D"], ["\u016E", "\u016F"], ["\u0170", "\u0171"], ["\u0172", "\u0173"], ["\u0174", "\u0175"], ["\u0176", "\u0177"], ["\u0178", "\xFF"], ["\u0179", "\u017A"], ["\u017B", "\u017C"], ["\u017D", "\u017E"], ["\u017F", "s"], ["\u0181", "\u0253"], ["\u0182", "\u0183"], ["\u0184", "\u0185"], ["\u0186", "\u0254"], ["\u0187", "\u0188"], ["\u0189", "\u0256"], ["\u018A", "\u0257"], ["\u018B", "\u018C"], ["\u018E", "\u01DD"], ["\u018F", "\u0259"], ["\u0190", "\u025B"], ["\u0191", "\u0192"], ["\u0193", "\u0260"], ["\u0194", "\u0263"], ["\u0196", "\u0269"], ["\u0197", "\u0268"], ["\u0198", "\u0199"], ["\u019C", "\u026F"], ["\u019D", "\u0272"], ["\u019F", "\u0275"], ["\u01A0", "\u01A1"], ["\u01A2", "\u01A3"], ["\u01A4", "\u01A5"], ["\u01A6", "\u0280"], ["\u01A7", "\u01A8"], ["\u01A9", "\u0283"], ["\u01AC", "\u01AD"], ["\u01AE", "\u0288"], ["\u01AF", "\u01B0"], ["\u01B1", "\u028A"], ["\u01B2", "\u028B"], ["\u01B3", "\u01B4"], ["\u01B5", "\u01B6"], ["\u01B7", "\u0292"], ["\u01B8", "\u01B9"], ["\u01BC", "\u01BD"], ["\u01C4", "\u01C6"], ["\u01C5", "\u01C6"], ["\u01C7", "\u01C9"], ["\u01C8", "\u01C9"], ["\u01CA", "\u01CC"], ["\u01CB", "\u01CC"], ["\u01CD", "\u01CE"], ["\u01CF", "\u01D0"], ["\u01D1", "\u01D2"], ["\u01D3", "\u01D4"], ["\u01D5", "\u01D6"], ["\u01D7", "\u01D8"], ["\u01D9", "\u01DA"], ["\u01DB", "\u01DC"], ["\u01DE", "\u01DF"], ["\u01E0", "\u01E1"], ["\u01E2", "\u01E3"], ["\u01E4", "\u01E5"], ["\u01E6", "\u01E7"], ["\u01E8", "\u01E9"], ["\u01EA", "\u01EB"], ["\u01EC", "\u01ED"], ["\u01EE", "\u01EF"], ["\u01F1", "\u01F3"], ["\u01F2", "\u01F3"], ["\u01F4", "\u01F5"], ["\u01F6", "\u0195"], ["\u01F7", "\u01BF"], ["\u01F8", "\u01F9"], ["\u01FA", "\u01FB"], ["\u01FC", "\u01FD"], ["\u01FE", "\u01FF"], ["\u0200", "\u0201"], ["\u0202", "\u0203"], ["\u0204", "\u0205"], ["\u0206", "\u0207"], ["\u0208", "\u0209"], ["\u020A", "\u020B"], ["\u020C", "\u020D"], ["\u020E", "\u020F"], ["\u0210", "\u0211"], ["\u0212", "\u0213"], ["\u0214", "\u0215"], ["\u0216", "\u0217"], ["\u0218", "\u0219"], ["\u021A", "\u021B"], ["\u021C", "\u021D"], ["\u021E", "\u021F"], ["\u0220", "\u019E"], ["\u0222", "\u0223"], ["\u0224", "\u0225"], ["\u0226", "\u0227"], ["\u0228", "\u0229"], ["\u022A", "\u022B"], ["\u022C", "\u022D"], ["\u022E", "\u022F"], ["\u0230", "\u0231"], ["\u0232", "\u0233"], ["\u023A", "\u2C65"], ["\u023B", "\u023C"], ["\u023D", "\u019A"], ["\u023E", "\u2C66"], ["\u0241", "\u0242"], ["\u0243", "\u0180"], ["\u0244", "\u0289"], ["\u0245", "\u028C"], ["\u0246", "\u0247"], ["\u0248", "\u0249"], ["\u024A", "\u024B"], ["\u024C", "\u024D"], ["\u024E", "\u024F"], ["\u0345", "\u03B9"], ["\u0370", "\u0371"], ["\u0372", "\u0373"], ["\u0376", "\u0377"], ["\u037F", "\u03F3"], ["\u0386", "\u03AC"], ["\u0388", "\u03AD"], ["\u0389", "\u03AE"], ["\u038A", "\u03AF"], ["\u038C", "\u03CC"], ["\u038E", "\u03CD"], ["\u038F", "\u03CE"], ["\u0391", "\u03B1"], ["\u0392", "\u03B2"], ["\u0393", "\u03B3"], ["\u0394", "\u03B4"], ["\u0395", "\u03B5"], ["\u0396", "\u03B6"], ["\u0397", "\u03B7"], ["\u0398", "\u03B8"], ["\u0399", "\u03B9"], ["\u039A", "\u03BA"], ["\u039B", "\u03BB"], ["\u039C", "\u03BC"], ["\u039D", "\u03BD"], ["\u039E", "\u03BE"], ["\u039F", "\u03BF"], ["\u03A0", "\u03C0"], ["\u03A1", "\u03C1"], ["\u03A3", "\u03C3"], ["\u03A4", "\u03C4"], ["\u03A5", "\u03C5"], ["\u03A6", "\u03C6"], ["\u03A7", "\u03C7"], ["\u03A8", "\u03C8"], ["\u03A9", "\u03C9"], ["\u03AA", "\u03CA"], ["\u03AB", "\u03CB"], ["\u03C2", "\u03C3"], ["\u03CF", "\u03D7"], ["\u03D0", "\u03B2"], ["\u03D1", "\u03B8"], ["\u03D5", "\u03C6"], ["\u03D6", "\u03C0"], ["\u03D8", "\u03D9"], ["\u03DA", "\u03DB"], ["\u03DC", "\u03DD"], ["\u03DE", "\u03DF"], ["\u03E0", "\u03E1"], ["\u03E2", "\u03E3"], ["\u03E4", "\u03E5"], ["\u03E6", "\u03E7"], ["\u03E8", "\u03E9"], ["\u03EA", "\u03EB"], ["\u03EC", "\u03ED"], ["\u03EE", "\u03EF"], ["\u03F0", "\u03BA"], ["\u03F1", "\u03C1"], ["\u03F4", "\u03B8"], ["\u03F5", "\u03B5"], ["\u03F7", "\u03F8"], ["\u03F9", "\u03F2"], ["\u03FA", "\u03FB"], ["\u03FD", "\u037B"], ["\u03FE", "\u037C"], ["\u03FF", "\u037D"], ["\u0400", "\u0450"], ["\u0401", "\u0451"], ["\u0402", "\u0452"], ["\u0403", "\u0453"], ["\u0404", "\u0454"], ["\u0405", "\u0455"], ["\u0406", "\u0456"], ["\u0407", "\u0457"], ["\u0408", "\u0458"], ["\u0409", "\u0459"], ["\u040A", "\u045A"], ["\u040B", "\u045B"], ["\u040C", "\u045C"], ["\u040D", "\u045D"], ["\u040E", "\u045E"], ["\u040F", "\u045F"], ["\u0410", "\u0430"], ["\u0411", "\u0431"], ["\u0412", "\u0432"], ["\u0413", "\u0433"], ["\u0414", "\u0434"], ["\u0415", "\u0435"], ["\u0416", "\u0436"], ["\u0417", "\u0437"], ["\u0418", "\u0438"], ["\u0419", "\u0439"], ["\u041A", "\u043A"], ["\u041B", "\u043B"], ["\u041C", "\u043C"], ["\u041D", "\u043D"], ["\u041E", "\u043E"], ["\u041F", "\u043F"], ["\u0420", "\u0440"], ["\u0421", "\u0441"], ["\u0422", "\u0442"], ["\u0423", "\u0443"], ["\u0424", "\u0444"], ["\u0425", "\u0445"], ["\u0426", "\u0446"], ["\u0427", "\u0447"], ["\u0428", "\u0448"], ["\u0429", "\u0449"], ["\u042A", "\u044A"], ["\u042B", "\u044B"], ["\u042C", "\u044C"], ["\u042D", "\u044D"], ["\u042E", "\u044E"], ["\u042F", "\u044F"], ["\u0460", "\u0461"], ["\u0462", "\u0463"], ["\u0464", "\u0465"], ["\u0466", "\u0467"], ["\u0468", "\u0469"], ["\u046A", "\u046B"], ["\u046C", "\u046D"], ["\u046E", "\u046F"], ["\u0470", "\u0471"], ["\u0472", "\u0473"], ["\u0474", "\u0475"], ["\u0476", "\u0477"], ["\u0478", "\u0479"], ["\u047A", "\u047B"], ["\u047C", "\u047D"], ["\u047E", "\u047F"], ["\u0480", "\u0481"], ["\u048A", "\u048B"], ["\u048C", "\u048D"], ["\u048E", "\u048F"], ["\u0490", "\u0491"], ["\u0492", "\u0493"], ["\u0494", "\u0495"], ["\u0496", "\u0497"], ["\u0498", "\u0499"], ["\u049A", "\u049B"], ["\u049C", "\u049D"], ["\u049E", "\u049F"], ["\u04A0", "\u04A1"], ["\u04A2", "\u04A3"], ["\u04A4", "\u04A5"], ["\u04A6", "\u04A7"], ["\u04A8", "\u04A9"], ["\u04AA", "\u04AB"], ["\u04AC", "\u04AD"], ["\u04AE", "\u04AF"], ["\u04B0", "\u04B1"], ["\u04B2", "\u04B3"], ["\u04B4", "\u04B5"], ["\u04B6", "\u04B7"], ["\u04B8", "\u04B9"], ["\u04BA", "\u04BB"], ["\u04BC", "\u04BD"], ["\u04BE", "\u04BF"], ["\u04C0", "\u04CF"], ["\u04C1", "\u04C2"], ["\u04C3", "\u04C4"], ["\u04C5", "\u04C6"], ["\u04C7", "\u04C8"], ["\u04C9", "\u04CA"], ["\u04CB", "\u04CC"], ["\u04CD", "\u04CE"], ["\u04D0", "\u04D1"], ["\u04D2", "\u04D3"], ["\u04D4", "\u04D5"], ["\u04D6", "\u04D7"], ["\u04D8", "\u04D9"], ["\u04DA", "\u04DB"], ["\u04DC", "\u04DD"], ["\u04DE", "\u04DF"], ["\u04E0", "\u04E1"], ["\u04E2", "\u04E3"], ["\u04E4", "\u04E5"], ["\u04E6", "\u04E7"], ["\u04E8", "\u04E9"], ["\u04EA", "\u04EB"], ["\u04EC", "\u04ED"], ["\u04EE", "\u04EF"], ["\u04F0", "\u04F1"], ["\u04F2", "\u04F3"], ["\u04F4", "\u04F5"], ["\u04F6", "\u04F7"], ["\u04F8", "\u04F9"], ["\u04FA", "\u04FB"], ["\u04FC", "\u04FD"], ["\u04FE", "\u04FF"], ["\u0500", "\u0501"], ["\u0502", "\u0503"], ["\u0504", "\u0505"], ["\u0506", "\u0507"], ["\u0508", "\u0509"], ["\u050A", "\u050B"], ["\u050C", "\u050D"], ["\u050E", "\u050F"], ["\u0510", "\u0511"], ["\u0512", "\u0513"], ["\u0514", "\u0515"], ["\u0516", "\u0517"], ["\u0518", "\u0519"], ["\u051A", "\u051B"], ["\u051C", "\u051D"], ["\u051E", "\u051F"], ["\u0520", "\u0521"], ["\u0522", "\u0523"], ["\u0524", "\u0525"], ["\u0526", "\u0527"], ["\u0528", "\u0529"], ["\u052A", "\u052B"], ["\u052C", "\u052D"], ["\u052E", "\u052F"], ["\u0531", "\u0561"], ["\u0532", "\u0562"], ["\u0533", "\u0563"], ["\u0534", "\u0564"], ["\u0535", "\u0565"], ["\u0536", "\u0566"], ["\u0537", "\u0567"], ["\u0538", "\u0568"], ["\u0539", "\u0569"], ["\u053A", "\u056A"], ["\u053B", "\u056B"], ["\u053C", "\u056C"], ["\u053D", "\u056D"], ["\u053E", "\u056E"], ["\u053F", "\u056F"], ["\u0540", "\u0570"], ["\u0541", "\u0571"], ["\u0542", "\u0572"], ["\u0543", "\u0573"], ["\u0544", "\u0574"], ["\u0545", "\u0575"], ["\u0546", "\u0576"], ["\u0547", "\u0577"], ["\u0548", "\u0578"], ["\u0549", "\u0579"], ["\u054A", "\u057A"], ["\u054B", "\u057B"], ["\u054C", "\u057C"], ["\u054D", "\u057D"], ["\u054E", "\u057E"], ["\u054F", "\u057F"], ["\u0550", "\u0580"], ["\u0551", "\u0581"], ["\u0552", "\u0582"], ["\u0553", "\u0583"], ["\u0554", "\u0584"], ["\u0555", "\u0585"], ["\u0556", "\u0586"], ["\u10A0", "\u2D00"], ["\u10A1", "\u2D01"], ["\u10A2", "\u2D02"], ["\u10A3", "\u2D03"], ["\u10A4", "\u2D04"], ["\u10A5", "\u2D05"], ["\u10A6", "\u2D06"], ["\u10A7", "\u2D07"], ["\u10A8", "\u2D08"], ["\u10A9", "\u2D09"], ["\u10AA", "\u2D0A"], ["\u10AB", "\u2D0B"], ["\u10AC", "\u2D0C"], ["\u10AD", "\u2D0D"], ["\u10AE", "\u2D0E"], ["\u10AF", "\u2D0F"], ["\u10B0", "\u2D10"], ["\u10B1", "\u2D11"], ["\u10B2", "\u2D12"], ["\u10B3", "\u2D13"], ["\u10B4", "\u2D14"], ["\u10B5", "\u2D15"], ["\u10B6", "\u2D16"], ["\u10B7", "\u2D17"], ["\u10B8", "\u2D18"], ["\u10B9", "\u2D19"], ["\u10BA", "\u2D1A"], ["\u10BB", "\u2D1B"], ["\u10BC", "\u2D1C"], ["\u10BD", "\u2D1D"], ["\u10BE", "\u2D1E"], ["\u10BF", "\u2D1F"], ["\u10C0", "\u2D20"], ["\u10C1", "\u2D21"], ["\u10C2", "\u2D22"], ["\u10C3", "\u2D23"], ["\u10C4", "\u2D24"], ["\u10C5", "\u2D25"], ["\u10C7", "\u2D27"], ["\u10CD", "\u2D2D"], ["\u13F8", "\u13F0"], ["\u13F9", "\u13F1"], ["\u13FA", "\u13F2"], ["\u13FB", "\u13F3"], ["\u13FC", "\u13F4"], ["\u13FD", "\u13F5"], ["\u1C80", "\u0432"], ["\u1C81", "\u0434"], ["\u1C82", "\u043E"], ["\u1C83", "\u0441"], ["\u1C84", "\u0442"], ["\u1C85", "\u0442"], ["\u1C86", "\u044A"], ["\u1C87", "\u0463"], ["\u1C88", "\uA64B"], ["\u1C89", "\u1C8A"], ["\u1C90", "\u10D0"], ["\u1C91", "\u10D1"], ["\u1C92", "\u10D2"], ["\u1C93", "\u10D3"], ["\u1C94", "\u10D4"], ["\u1C95", "\u10D5"], ["\u1C96", "\u10D6"], ["\u1C97", "\u10D7"], ["\u1C98", "\u10D8"], ["\u1C99", "\u10D9"], ["\u1C9A", "\u10DA"], ["\u1C9B", "\u10DB"], ["\u1C9C", "\u10DC"], ["\u1C9D", "\u10DD"], ["\u1C9E", "\u10DE"], ["\u1C9F", "\u10DF"], ["\u1CA0", "\u10E0"], ["\u1CA1", "\u10E1"], ["\u1CA2", "\u10E2"], ["\u1CA3", "\u10E3"], ["\u1CA4", "\u10E4"], ["\u1CA5", "\u10E5"], ["\u1CA6", "\u10E6"], ["\u1CA7", "\u10E7"], ["\u1CA8", "\u10E8"], ["\u1CA9", "\u10E9"], ["\u1CAA", "\u10EA"], ["\u1CAB", "\u10EB"], ["\u1CAC", "\u10EC"], ["\u1CAD", "\u10ED"], ["\u1CAE", "\u10EE"], ["\u1CAF", "\u10EF"], ["\u1CB0", "\u10F0"], ["\u1CB1", "\u10F1"], ["\u1CB2", "\u10F2"], ["\u1CB3", "\u10F3"], ["\u1CB4", "\u10F4"], ["\u1CB5", "\u10F5"], ["\u1CB6", "\u10F6"], ["\u1CB7", "\u10F7"], ["\u1CB8", "\u10F8"], ["\u1CB9", "\u10F9"], ["\u1CBA", "\u10FA"], ["\u1CBD", "\u10FD"], ["\u1CBE", "\u10FE"], ["\u1CBF", "\u10FF"], ["\u1E00", "\u1E01"], ["\u1E02", "\u1E03"], ["\u1E04", "\u1E05"], ["\u1E06", "\u1E07"], ["\u1E08", "\u1E09"], ["\u1E0A", "\u1E0B"], ["\u1E0C", "\u1E0D"], ["\u1E0E", "\u1E0F"], ["\u1E10", "\u1E11"], ["\u1E12", "\u1E13"], ["\u1E14", "\u1E15"], ["\u1E16", "\u1E17"], ["\u1E18", "\u1E19"], ["\u1E1A", "\u1E1B"], ["\u1E1C", "\u1E1D"], ["\u1E1E", "\u1E1F"], ["\u1E20", "\u1E21"], ["\u1E22", "\u1E23"], ["\u1E24", "\u1E25"], ["\u1E26", "\u1E27"], ["\u1E28", "\u1E29"], ["\u1E2A", "\u1E2B"], ["\u1E2C", "\u1E2D"], ["\u1E2E", "\u1E2F"], ["\u1E30", "\u1E31"], ["\u1E32", "\u1E33"], ["\u1E34", "\u1E35"], ["\u1E36", "\u1E37"], ["\u1E38", "\u1E39"], ["\u1E3A", "\u1E3B"], ["\u1E3C", "\u1E3D"], ["\u1E3E", "\u1E3F"], ["\u1E40", "\u1E41"], ["\u1E42", "\u1E43"], ["\u1E44", "\u1E45"], ["\u1E46", "\u1E47"], ["\u1E48", "\u1E49"], ["\u1E4A", "\u1E4B"], ["\u1E4C", "\u1E4D"], ["\u1E4E", "\u1E4F"], ["\u1E50", "\u1E51"], ["\u1E52", "\u1E53"], ["\u1E54", "\u1E55"], ["\u1E56", "\u1E57"], ["\u1E58", "\u1E59"], ["\u1E5A", "\u1E5B"], ["\u1E5C", "\u1E5D"], ["\u1E5E", "\u1E5F"], ["\u1E60", "\u1E61"], ["\u1E62", "\u1E63"], ["\u1E64", "\u1E65"], ["\u1E66", "\u1E67"], ["\u1E68", "\u1E69"], ["\u1E6A", "\u1E6B"], ["\u1E6C", "\u1E6D"], ["\u1E6E", "\u1E6F"], ["\u1E70", "\u1E71"], ["\u1E72", "\u1E73"], ["\u1E74", "\u1E75"], ["\u1E76", "\u1E77"], ["\u1E78", "\u1E79"], ["\u1E7A", "\u1E7B"], ["\u1E7C", "\u1E7D"], ["\u1E7E", "\u1E7F"], ["\u1E80", "\u1E81"], ["\u1E82", "\u1E83"], ["\u1E84", "\u1E85"], ["\u1E86", "\u1E87"], ["\u1E88", "\u1E89"], ["\u1E8A", "\u1E8B"], ["\u1E8C", "\u1E8D"], ["\u1E8E", "\u1E8F"], ["\u1E90", "\u1E91"], ["\u1E92", "\u1E93"], ["\u1E94", "\u1E95"], ["\u1E9B", "\u1E61"], ["\u1EA0", "\u1EA1"], ["\u1EA2", "\u1EA3"], ["\u1EA4", "\u1EA5"], ["\u1EA6", "\u1EA7"], ["\u1EA8", "\u1EA9"], ["\u1EAA", "\u1EAB"], ["\u1EAC", "\u1EAD"], ["\u1EAE", "\u1EAF"], ["\u1EB0", "\u1EB1"], ["\u1EB2", "\u1EB3"], ["\u1EB4", "\u1EB5"], ["\u1EB6", "\u1EB7"], ["\u1EB8", "\u1EB9"], ["\u1EBA", "\u1EBB"], ["\u1EBC", "\u1EBD"], ["\u1EBE", "\u1EBF"], ["\u1EC0", "\u1EC1"], ["\u1EC2", "\u1EC3"], ["\u1EC4", "\u1EC5"], ["\u1EC6", "\u1EC7"], ["\u1EC8", "\u1EC9"], ["\u1ECA", "\u1ECB"], ["\u1ECC", "\u1ECD"], ["\u1ECE", "\u1ECF"], ["\u1ED0", "\u1ED1"], ["\u1ED2", "\u1ED3"], ["\u1ED4", "\u1ED5"], ["\u1ED6", "\u1ED7"], ["\u1ED8", "\u1ED9"], ["\u1EDA", "\u1EDB"], ["\u1EDC", "\u1EDD"], ["\u1EDE", "\u1EDF"], ["\u1EE0", "\u1EE1"], ["\u1EE2", "\u1EE3"], ["\u1EE4", "\u1EE5"], ["\u1EE6", "\u1EE7"], ["\u1EE8", "\u1EE9"], ["\u1EEA", "\u1EEB"], ["\u1EEC", "\u1EED"], ["\u1EEE", "\u1EEF"], ["\u1EF0", "\u1EF1"], ["\u1EF2", "\u1EF3"], ["\u1EF4", "\u1EF5"], ["\u1EF6", "\u1EF7"], ["\u1EF8", "\u1EF9"], ["\u1EFA", "\u1EFB"], ["\u1EFC", "\u1EFD"], ["\u1EFE", "\u1EFF"], ["\u1F08", "\u1F00"], ["\u1F09", "\u1F01"], ["\u1F0A", "\u1F02"], ["\u1F0B", "\u1F03"], ["\u1F0C", "\u1F04"], ["\u1F0D", "\u1F05"], ["\u1F0E", "\u1F06"], ["\u1F0F", "\u1F07"], ["\u1F18", "\u1F10"], ["\u1F19", "\u1F11"], ["\u1F1A", "\u1F12"], ["\u1F1B", "\u1F13"], ["\u1F1C", "\u1F14"], ["\u1F1D", "\u1F15"], ["\u1F28", "\u1F20"], ["\u1F29", "\u1F21"], ["\u1F2A", "\u1F22"], ["\u1F2B", "\u1F23"], ["\u1F2C", "\u1F24"], ["\u1F2D", "\u1F25"], ["\u1F2E", "\u1F26"], ["\u1F2F", "\u1F27"], ["\u1F38", "\u1F30"], ["\u1F39", "\u1F31"], ["\u1F3A", "\u1F32"], ["\u1F3B", "\u1F33"], ["\u1F3C", "\u1F34"], ["\u1F3D", "\u1F35"], ["\u1F3E", "\u1F36"], ["\u1F3F", "\u1F37"], ["\u1F48", "\u1F40"], ["\u1F49", "\u1F41"], ["\u1F4A", "\u1F42"], ["\u1F4B", "\u1F43"], ["\u1F4C", "\u1F44"], ["\u1F4D", "\u1F45"], ["\u1F59", "\u1F51"], ["\u1F5B", "\u1F53"], ["\u1F5D", "\u1F55"], ["\u1F5F", "\u1F57"], ["\u1F68", "\u1F60"], ["\u1F69", "\u1F61"], ["\u1F6A", "\u1F62"], ["\u1F6B", "\u1F63"], ["\u1F6C", "\u1F64"], ["\u1F6D", "\u1F65"], ["\u1F6E", "\u1F66"], ["\u1F6F", "\u1F67"], ["\u1FB8", "\u1FB0"], ["\u1FB9", "\u1FB1"], ["\u1FBA", "\u1F70"], ["\u1FBB", "\u1F71"], ["\u1FBE", "\u03B9"], ["\u1FC8", "\u1F72"], ["\u1FC9", "\u1F73"], ["\u1FCA", "\u1F74"], ["\u1FCB", "\u1F75"], ["\u1FD8", "\u1FD0"], ["\u1FD9", "\u1FD1"], ["\u1FDA", "\u1F76"], ["\u1FDB", "\u1F77"], ["\u1FE8", "\u1FE0"], ["\u1FE9", "\u1FE1"], ["\u1FEA", "\u1F7A"], ["\u1FEB", "\u1F7B"], ["\u1FEC", "\u1FE5"], ["\u1FF8", "\u1F78"], ["\u1FF9", "\u1F79"], ["\u1FFA", "\u1F7C"], ["\u1FFB", "\u1F7D"], ["\u2126", "\u03C9"], ["\u212A", "k"], ["\u212B", "\xE5"], ["\u2132", "\u214E"], ["\u2160", "\u2170"], ["\u2161", "\u2171"], ["\u2162", "\u2172"], ["\u2163", "\u2173"], ["\u2164", "\u2174"], ["\u2165", "\u2175"], ["\u2166", "\u2176"], ["\u2167", "\u2177"], ["\u2168", "\u2178"], ["\u2169", "\u2179"], ["\u216A", "\u217A"], ["\u216B", "\u217B"], ["\u216C", "\u217C"], ["\u216D", "\u217D"], ["\u216E", "\u217E"], ["\u216F", "\u217F"], ["\u2183", "\u2184"], ["\u24B6", "\u24D0"], ["\u24B7", "\u24D1"], ["\u24B8", "\u24D2"], ["\u24B9", "\u24D3"], ["\u24BA", "\u24D4"], ["\u24BB", "\u24D5"], ["\u24BC", "\u24D6"], ["\u24BD", "\u24D7"], ["\u24BE", "\u24D8"], ["\u24BF", "\u24D9"], ["\u24C0", "\u24DA"], ["\u24C1", "\u24DB"], ["\u24C2", "\u24DC"], ["\u24C3", "\u24DD"], ["\u24C4", "\u24DE"], ["\u24C5", "\u24DF"], ["\u24C6", "\u24E0"], ["\u24C7", "\u24E1"], ["\u24C8", "\u24E2"], ["\u24C9", "\u24E3"], ["\u24CA", "\u24E4"], ["\u24CB", "\u24E5"], ["\u24CC", "\u24E6"], ["\u24CD", "\u24E7"], ["\u24CE", "\u24E8"], ["\u24CF", "\u24E9"], ["\u2C00", "\u2C30"], ["\u2C01", "\u2C31"], ["\u2C02", "\u2C32"], ["\u2C03", "\u2C33"], ["\u2C04", "\u2C34"], ["\u2C05", "\u2C35"], ["\u2C06", "\u2C36"], ["\u2C07", "\u2C37"], ["\u2C08", "\u2C38"], ["\u2C09", "\u2C39"], ["\u2C0A", "\u2C3A"], ["\u2C0B", "\u2C3B"], ["\u2C0C", "\u2C3C"], ["\u2C0D", "\u2C3D"], ["\u2C0E", "\u2C3E"], ["\u2C0F", "\u2C3F"], ["\u2C10", "\u2C40"], ["\u2C11", "\u2C41"], ["\u2C12", "\u2C42"], ["\u2C13", "\u2C43"], ["\u2C14", "\u2C44"], ["\u2C15", "\u2C45"], ["\u2C16", "\u2C46"], ["\u2C17", "\u2C47"], ["\u2C18", "\u2C48"], ["\u2C19", "\u2C49"], ["\u2C1A", "\u2C4A"], ["\u2C1B", "\u2C4B"], ["\u2C1C", "\u2C4C"], ["\u2C1D", "\u2C4D"], ["\u2C1E", "\u2C4E"], ["\u2C1F", "\u2C4F"], ["\u2C20", "\u2C50"], ["\u2C21", "\u2C51"], ["\u2C22", "\u2C52"], ["\u2C23", "\u2C53"], ["\u2C24", "\u2C54"], ["\u2C25", "\u2C55"], ["\u2C26", "\u2C56"], ["\u2C27", "\u2C57"], ["\u2C28", "\u2C58"], ["\u2C29", "\u2C59"], ["\u2C2A", "\u2C5A"], ["\u2C2B", "\u2C5B"], ["\u2C2C", "\u2C5C"], ["\u2C2D", "\u2C5D"], ["\u2C2E", "\u2C5E"], ["\u2C2F", "\u2C5F"], ["\u2C60", "\u2C61"], ["\u2C62", "\u026B"], ["\u2C63", "\u1D7D"], ["\u2C64", "\u027D"], ["\u2C67", "\u2C68"], ["\u2C69", "\u2C6A"], ["\u2C6B", "\u2C6C"], ["\u2C6D", "\u0251"], ["\u2C6E", "\u0271"], ["\u2C6F", "\u0250"], ["\u2C70", "\u0252"], ["\u2C72", "\u2C73"], ["\u2C75", "\u2C76"], ["\u2C7E", "\u023F"], ["\u2C7F", "\u0240"], ["\u2C80", "\u2C81"], ["\u2C82", "\u2C83"], ["\u2C84", "\u2C85"], ["\u2C86", "\u2C87"], ["\u2C88", "\u2C89"], ["\u2C8A", "\u2C8B"], ["\u2C8C", "\u2C8D"], ["\u2C8E", "\u2C8F"], ["\u2C90", "\u2C91"], ["\u2C92", "\u2C93"], ["\u2C94", "\u2C95"], ["\u2C96", "\u2C97"], ["\u2C98", "\u2C99"], ["\u2C9A", "\u2C9B"], ["\u2C9C", "\u2C9D"], ["\u2C9E", "\u2C9F"], ["\u2CA0", "\u2CA1"], ["\u2CA2", "\u2CA3"], ["\u2CA4", "\u2CA5"], ["\u2CA6", "\u2CA7"], ["\u2CA8", "\u2CA9"], ["\u2CAA", "\u2CAB"], ["\u2CAC", "\u2CAD"], ["\u2CAE", "\u2CAF"], ["\u2CB0", "\u2CB1"], ["\u2CB2", "\u2CB3"], ["\u2CB4", "\u2CB5"], ["\u2CB6", "\u2CB7"], ["\u2CB8", "\u2CB9"], ["\u2CBA", "\u2CBB"], ["\u2CBC", "\u2CBD"], ["\u2CBE", "\u2CBF"], ["\u2CC0", "\u2CC1"], ["\u2CC2", "\u2CC3"], ["\u2CC4", "\u2CC5"], ["\u2CC6", "\u2CC7"], ["\u2CC8", "\u2CC9"], ["\u2CCA", "\u2CCB"], ["\u2CCC", "\u2CCD"], ["\u2CCE", "\u2CCF"], ["\u2CD0", "\u2CD1"], ["\u2CD2", "\u2CD3"], ["\u2CD4", "\u2CD5"], ["\u2CD6", "\u2CD7"], ["\u2CD8", "\u2CD9"], ["\u2CDA", "\u2CDB"], ["\u2CDC", "\u2CDD"], ["\u2CDE", "\u2CDF"], ["\u2CE0", "\u2CE1"], ["\u2CE2", "\u2CE3"], ["\u2CEB", "\u2CEC"], ["\u2CED", "\u2CEE"], ["\u2CF2", "\u2CF3"], ["\uA640", "\uA641"], ["\uA642", "\uA643"], ["\uA644", "\uA645"], ["\uA646", "\uA647"], ["\uA648", "\uA649"], ["\uA64A", "\uA64B"], ["\uA64C", "\uA64D"], ["\uA64E", "\uA64F"], ["\uA650", "\uA651"], ["\uA652", "\uA653"], ["\uA654", "\uA655"], ["\uA656", "\uA657"], ["\uA658", "\uA659"], ["\uA65A", "\uA65B"], ["\uA65C", "\uA65D"], ["\uA65E", "\uA65F"], ["\uA660", "\uA661"], ["\uA662", "\uA663"], ["\uA664", "\uA665"], ["\uA666", "\uA667"], ["\uA668", "\uA669"], ["\uA66A", "\uA66B"], ["\uA66C", "\uA66D"], ["\uA680", "\uA681"], ["\uA682", "\uA683"], ["\uA684", "\uA685"], ["\uA686", "\uA687"], ["\uA688", "\uA689"], ["\uA68A", "\uA68B"], ["\uA68C", "\uA68D"], ["\uA68E", "\uA68F"], ["\uA690", "\uA691"], ["\uA692", "\uA693"], ["\uA694", "\uA695"], ["\uA696", "\uA697"], ["\uA698", "\uA699"], ["\uA69A", "\uA69B"], ["\uA722", "\uA723"], ["\uA724", "\uA725"], ["\uA726", "\uA727"], ["\uA728", "\uA729"], ["\uA72A", "\uA72B"], ["\uA72C", "\uA72D"], ["\uA72E", "\uA72F"], ["\uA732", "\uA733"], ["\uA734", "\uA735"], ["\uA736", "\uA737"], ["\uA738", "\uA739"], ["\uA73A", "\uA73B"], ["\uA73C", "\uA73D"], ["\uA73E", "\uA73F"], ["\uA740", "\uA741"], ["\uA742", "\uA743"], ["\uA744", "\uA745"], ["\uA746", "\uA747"], ["\uA748", "\uA749"], ["\uA74A", "\uA74B"], ["\uA74C", "\uA74D"], ["\uA74E", "\uA74F"], ["\uA750", "\uA751"], ["\uA752", "\uA753"], ["\uA754", "\uA755"], ["\uA756", "\uA757"], ["\uA758", "\uA759"], ["\uA75A", "\uA75B"], ["\uA75C", "\uA75D"], ["\uA75E", "\uA75F"], ["\uA760", "\uA761"], ["\uA762", "\uA763"], ["\uA764", "\uA765"], ["\uA766", "\uA767"], ["\uA768", "\uA769"], ["\uA76A", "\uA76B"], ["\uA76C", "\uA76D"], ["\uA76E", "\uA76F"], ["\uA779", "\uA77A"], ["\uA77B", "\uA77C"], ["\uA77D", "\u1D79"], ["\uA77E", "\uA77F"], ["\uA780", "\uA781"], ["\uA782", "\uA783"], ["\uA784", "\uA785"], ["\uA786", "\uA787"], ["\uA78B", "\uA78C"], ["\uA78D", "\u0265"], ["\uA790", "\uA791"], ["\uA792", "\uA793"], ["\uA796", "\uA797"], ["\uA798", "\uA799"], ["\uA79A", "\uA79B"], ["\uA79C", "\uA79D"], ["\uA79E", "\uA79F"], ["\uA7A0", "\uA7A1"], ["\uA7A2", "\uA7A3"], ["\uA7A4", "\uA7A5"], ["\uA7A6", "\uA7A7"], ["\uA7A8", "\uA7A9"], ["\uA7AA", "\u0266"], ["\uA7AB", "\u025C"], ["\uA7AC", "\u0261"], ["\uA7AD", "\u026C"], ["\uA7AE", "\u026A"], ["\uA7B0", "\u029E"], ["\uA7B1", "\u0287"], ["\uA7B2", "\u029D"], ["\uA7B3", "\uAB53"], ["\uA7B4", "\uA7B5"], ["\uA7B6", "\uA7B7"], ["\uA7B8", "\uA7B9"], ["\uA7BA", "\uA7BB"], ["\uA7BC", "\uA7BD"], ["\uA7BE", "\uA7BF"], ["\uA7C0", "\uA7C1"], ["\uA7C2", "\uA7C3"], ["\uA7C4", "\uA794"], ["\uA7C5", "\u0282"], ["\uA7C6", "\u1D8E"], ["\uA7C7", "\uA7C8"], ["\uA7C9", "\uA7CA"], ["\uA7CB", "\u0264"], ["\uA7CC", "\uA7CD"], ["\uA7D0", "\uA7D1"], ["\uA7D6", "\uA7D7"], ["\uA7D8", "\uA7D9"], ["\uA7DA", "\uA7DB"], ["\uA7DC", "\u019B"], ["\uA7F5", "\uA7F6"], ["\uAB70", "\u13A0"], ["\uAB71", "\u13A1"], ["\uAB72", "\u13A2"], ["\uAB73", "\u13A3"], ["\uAB74", "\u13A4"], ["\uAB75", "\u13A5"], ["\uAB76", "\u13A6"], ["\uAB77", "\u13A7"], ["\uAB78", "\u13A8"], ["\uAB79", "\u13A9"], ["\uAB7A", "\u13AA"], ["\uAB7B", "\u13AB"], ["\uAB7C", "\u13AC"], ["\uAB7D", "\u13AD"], ["\uAB7E", "\u13AE"], ["\uAB7F", "\u13AF"], ["\uAB80", "\u13B0"], ["\uAB81", "\u13B1"], ["\uAB82", "\u13B2"], ["\uAB83", "\u13B3"], ["\uAB84", "\u13B4"], ["\uAB85", "\u13B5"], ["\uAB86", "\u13B6"], ["\uAB87", "\u13B7"], ["\uAB88", "\u13B8"], ["\uAB89", "\u13B9"], ["\uAB8A", "\u13BA"], ["\uAB8B", "\u13BB"], ["\uAB8C", "\u13BC"], ["\uAB8D", "\u13BD"], ["\uAB8E", "\u13BE"], ["\uAB8F", "\u13BF"], ["\uAB90", "\u13C0"], ["\uAB91", "\u13C1"], ["\uAB92", "\u13C2"], ["\uAB93", "\u13C3"], ["\uAB94", "\u13C4"], ["\uAB95", "\u13C5"], ["\uAB96", "\u13C6"], ["\uAB97", "\u13C7"], ["\uAB98", "\u13C8"], ["\uAB99", "\u13C9"], ["\uAB9A", "\u13CA"], ["\uAB9B", "\u13CB"], ["\uAB9C", "\u13CC"], ["\uAB9D", "\u13CD"], ["\uAB9E", "\u13CE"], ["\uAB9F", "\u13CF"], ["\uABA0", "\u13D0"], ["\uABA1", "\u13D1"], ["\uABA2", "\u13D2"], ["\uABA3", "\u13D3"], ["\uABA4", "\u13D4"], ["\uABA5", "\u13D5"], ["\uABA6", "\u13D6"], ["\uABA7", "\u13D7"], ["\uABA8", "\u13D8"], ["\uABA9", "\u13D9"], ["\uABAA", "\u13DA"], ["\uABAB", "\u13DB"], ["\uABAC", "\u13DC"], ["\uABAD", "\u13DD"], ["\uABAE", "\u13DE"], ["\uABAF", "\u13DF"], ["\uABB0", "\u13E0"], ["\uABB1", "\u13E1"], ["\uABB2", "\u13E2"], ["\uABB3", "\u13E3"], ["\uABB4", "\u13E4"], ["\uABB5", "\u13E5"], ["\uABB6", "\u13E6"], ["\uABB7", "\u13E7"], ["\uABB8", "\u13E8"], ["\uABB9", "\u13E9"], ["\uABBA", "\u13EA"], ["\uABBB", "\u13EB"], ["\uABBC", "\u13EC"], ["\uABBD", "\u13ED"], ["\uABBE", "\u13EE"], ["\uABBF", "\u13EF"], ["\uFF21", "\uFF41"], ["\uFF22", "\uFF42"], ["\uFF23", "\uFF43"], ["\uFF24", "\uFF44"], ["\uFF25", "\uFF45"], ["\uFF26", "\uFF46"], ["\uFF27", "\uFF47"], ["\uFF28", "\uFF48"], ["\uFF29", "\uFF49"], ["\uFF2A", "\uFF4A"], ["\uFF2B", "\uFF4B"], ["\uFF2C", "\uFF4C"], ["\uFF2D", "\uFF4D"], ["\uFF2E", "\uFF4E"], ["\uFF2F", "\uFF4F"], ["\uFF30", "\uFF50"], ["\uFF31", "\uFF51"], ["\uFF32", "\uFF52"], ["\uFF33", "\uFF53"], ["\uFF34", "\uFF54"], ["\uFF35", "\uFF55"], ["\uFF36", "\uFF56"], ["\uFF37", "\uFF57"], ["\uFF38", "\uFF58"], ["\uFF39", "\uFF59"], ["\uFF3A", "\uFF5A"], ["\u{10400}", "\u{10428}"], ["\u{10401}", "\u{10429}"], ["\u{10402}", "\u{1042A}"], ["\u{10403}", "\u{1042B}"], ["\u{10404}", "\u{1042C}"], ["\u{10405}", "\u{1042D}"], ["\u{10406}", "\u{1042E}"], ["\u{10407}", "\u{1042F}"], ["\u{10408}", "\u{10430}"], ["\u{10409}", "\u{10431}"], ["\u{1040A}", "\u{10432}"], ["\u{1040B}", "\u{10433}"], ["\u{1040C}", "\u{10434}"], ["\u{1040D}", "\u{10435}"], ["\u{1040E}", "\u{10436}"], ["\u{1040F}", "\u{10437}"], ["\u{10410}", "\u{10438}"], ["\u{10411}", "\u{10439}"], ["\u{10412}", "\u{1043A}"], ["\u{10413}", "\u{1043B}"], ["\u{10414}", "\u{1043C}"], ["\u{10415}", "\u{1043D}"], ["\u{10416}", "\u{1043E}"], ["\u{10417}", "\u{1043F}"], ["\u{10418}", "\u{10440}"], ["\u{10419}", "\u{10441}"], ["\u{1041A}", "\u{10442}"], ["\u{1041B}", "\u{10443}"], ["\u{1041C}", "\u{10444}"], ["\u{1041D}", "\u{10445}"], ["\u{1041E}", "\u{10446}"], ["\u{1041F}", "\u{10447}"], ["\u{10420}", "\u{10448}"], ["\u{10421}", "\u{10449}"], ["\u{10422}", "\u{1044A}"], ["\u{10423}", "\u{1044B}"], ["\u{10424}", "\u{1044C}"], ["\u{10425}", "\u{1044D}"], ["\u{10426}", "\u{1044E}"], ["\u{10427}", "\u{1044F}"], ["\u{104B0}", "\u{104D8}"], ["\u{104B1}", "\u{104D9}"], ["\u{104B2}", "\u{104DA}"], ["\u{104B3}", "\u{104DB}"], ["\u{104B4}", "\u{104DC}"], ["\u{104B5}", "\u{104DD}"], ["\u{104B6}", "\u{104DE}"], ["\u{104B7}", "\u{104DF}"], ["\u{104B8}", "\u{104E0}"], ["\u{104B9}", "\u{104E1}"], ["\u{104BA}", "\u{104E2}"], ["\u{104BB}", "\u{104E3}"], ["\u{104BC}", "\u{104E4}"], ["\u{104BD}", "\u{104E5}"], ["\u{104BE}", "\u{104E6}"], ["\u{104BF}", "\u{104E7}"], ["\u{104C0}", "\u{104E8}"], ["\u{104C1}", "\u{104E9}"], ["\u{104C2}", "\u{104EA}"], ["\u{104C3}", "\u{104EB}"], ["\u{104C4}", "\u{104EC}"], ["\u{104C5}", "\u{104ED}"], ["\u{104C6}", "\u{104EE}"], ["\u{104C7}", "\u{104EF}"], ["\u{104C8}", "\u{104F0}"], ["\u{104C9}", "\u{104F1}"], ["\u{104CA}", "\u{104F2}"], ["\u{104CB}", "\u{104F3}"], ["\u{104CC}", "\u{104F4}"], ["\u{104CD}", "\u{104F5}"], ["\u{104CE}", "\u{104F6}"], ["\u{104CF}", "\u{104F7}"], ["\u{104D0}", "\u{104F8}"], ["\u{104D1}", "\u{104F9}"], ["\u{104D2}", "\u{104FA}"], ["\u{104D3}", "\u{104FB}"], ["\u{10570}", "\u{10597}"], ["\u{10571}", "\u{10598}"], ["\u{10572}", "\u{10599}"], ["\u{10573}", "\u{1059A}"], ["\u{10574}", "\u{1059B}"], ["\u{10575}", "\u{1059C}"], ["\u{10576}", "\u{1059D}"], ["\u{10577}", "\u{1059E}"], ["\u{10578}", "\u{1059F}"], ["\u{10579}", "\u{105A0}"], ["\u{1057A}", "\u{105A1}"], ["\u{1057C}", "\u{105A3}"], ["\u{1057D}", "\u{105A4}"], ["\u{1057E}", "\u{105A5}"], ["\u{1057F}", "\u{105A6}"], ["\u{10580}", "\u{105A7}"], ["\u{10581}", "\u{105A8}"], ["\u{10582}", "\u{105A9}"], ["\u{10583}", "\u{105AA}"], ["\u{10584}", "\u{105AB}"], ["\u{10585}", "\u{105AC}"], ["\u{10586}", "\u{105AD}"], ["\u{10587}", "\u{105AE}"], ["\u{10588}", "\u{105AF}"], ["\u{10589}", "\u{105B0}"], ["\u{1058A}", "\u{105B1}"], ["\u{1058C}", "\u{105B3}"], ["\u{1058D}", "\u{105B4}"], ["\u{1058E}", "\u{105B5}"], ["\u{1058F}", "\u{105B6}"], ["\u{10590}", "\u{105B7}"], ["\u{10591}", "\u{105B8}"], ["\u{10592}", "\u{105B9}"], ["\u{10594}", "\u{105BB}"], ["\u{10595}", "\u{105BC}"], ["\u{10C80}", "\u{10CC0}"], ["\u{10C81}", "\u{10CC1}"], ["\u{10C82}", "\u{10CC2}"], ["\u{10C83}", "\u{10CC3}"], ["\u{10C84}", "\u{10CC4}"], ["\u{10C85}", "\u{10CC5}"], ["\u{10C86}", "\u{10CC6}"], ["\u{10C87}", "\u{10CC7}"], ["\u{10C88}", "\u{10CC8}"], ["\u{10C89}", "\u{10CC9}"], ["\u{10C8A}", "\u{10CCA}"], ["\u{10C8B}", "\u{10CCB}"], ["\u{10C8C}", "\u{10CCC}"], ["\u{10C8D}", "\u{10CCD}"], ["\u{10C8E}", "\u{10CCE}"], ["\u{10C8F}", "\u{10CCF}"], ["\u{10C90}", "\u{10CD0}"], ["\u{10C91}", "\u{10CD1}"], ["\u{10C92}", "\u{10CD2}"], ["\u{10C93}", "\u{10CD3}"], ["\u{10C94}", "\u{10CD4}"], ["\u{10C95}", "\u{10CD5}"], ["\u{10C96}", "\u{10CD6}"], ["\u{10C97}", "\u{10CD7}"], ["\u{10C98}", "\u{10CD8}"], ["\u{10C99}", "\u{10CD9}"], ["\u{10C9A}", "\u{10CDA}"], ["\u{10C9B}", "\u{10CDB}"], ["\u{10C9C}", "\u{10CDC}"], ["\u{10C9D}", "\u{10CDD}"], ["\u{10C9E}", "\u{10CDE}"], ["\u{10C9F}", "\u{10CDF}"], ["\u{10CA0}", "\u{10CE0}"], ["\u{10CA1}", "\u{10CE1}"], ["\u{10CA2}", "\u{10CE2}"], ["\u{10CA3}", "\u{10CE3}"], ["\u{10CA4}", "\u{10CE4}"], ["\u{10CA5}", "\u{10CE5}"], ["\u{10CA6}", "\u{10CE6}"], ["\u{10CA7}", "\u{10CE7}"], ["\u{10CA8}", "\u{10CE8}"], ["\u{10CA9}", "\u{10CE9}"], ["\u{10CAA}", "\u{10CEA}"], ["\u{10CAB}", "\u{10CEB}"], ["\u{10CAC}", "\u{10CEC}"], ["\u{10CAD}", "\u{10CED}"], ["\u{10CAE}", "\u{10CEE}"], ["\u{10CAF}", "\u{10CEF}"], ["\u{10CB0}", "\u{10CF0}"], ["\u{10CB1}", "\u{10CF1}"], ["\u{10CB2}", "\u{10CF2}"], ["\u{10D50}", "\u{10D70}"], ["\u{10D51}", "\u{10D71}"], ["\u{10D52}", "\u{10D72}"], ["\u{10D53}", "\u{10D73}"], ["\u{10D54}", "\u{10D74}"], ["\u{10D55}", "\u{10D75}"], ["\u{10D56}", "\u{10D76}"], ["\u{10D57}", "\u{10D77}"], ["\u{10D58}", "\u{10D78}"], ["\u{10D59}", "\u{10D79}"], ["\u{10D5A}", "\u{10D7A}"], ["\u{10D5B}", "\u{10D7B}"], ["\u{10D5C}", "\u{10D7C}"], ["\u{10D5D}", "\u{10D7D}"], ["\u{10D5E}", "\u{10D7E}"], ["\u{10D5F}", "\u{10D7F}"], ["\u{10D60}", "\u{10D80}"], ["\u{10D61}", "\u{10D81}"], ["\u{10D62}", "\u{10D82}"], ["\u{10D63}", "\u{10D83}"], ["\u{10D64}", "\u{10D84}"], ["\u{10D65}", "\u{10D85}"], ["\u{118A0}", "\u{118C0}"], ["\u{118A1}", "\u{118C1}"], ["\u{118A2}", "\u{118C2}"], ["\u{118A3}", "\u{118C3}"], ["\u{118A4}", "\u{118C4}"], ["\u{118A5}", "\u{118C5}"], ["\u{118A6}", "\u{118C6}"], ["\u{118A7}", "\u{118C7}"], ["\u{118A8}", "\u{118C8}"], ["\u{118A9}", "\u{118C9}"], ["\u{118AA}", "\u{118CA}"], ["\u{118AB}", "\u{118CB}"], ["\u{118AC}", "\u{118CC}"], ["\u{118AD}", "\u{118CD}"], ["\u{118AE}", "\u{118CE}"], ["\u{118AF}", "\u{118CF}"], ["\u{118B0}", "\u{118D0}"], ["\u{118B1}", "\u{118D1}"], ["\u{118B2}", "\u{118D2}"], ["\u{118B3}", "\u{118D3}"], ["\u{118B4}", "\u{118D4}"], ["\u{118B5}", "\u{118D5}"], ["\u{118B6}", "\u{118D6}"], ["\u{118B7}", "\u{118D7}"], ["\u{118B8}", "\u{118D8}"], ["\u{118B9}", "\u{118D9}"], ["\u{118BA}", "\u{118DA}"], ["\u{118BB}", "\u{118DB}"], ["\u{118BC}", "\u{118DC}"], ["\u{118BD}", "\u{118DD}"], ["\u{118BE}", "\u{118DE}"], ["\u{118BF}", "\u{118DF}"], ["\u{16E40}", "\u{16E60}"], ["\u{16E41}", "\u{16E61}"], ["\u{16E42}", "\u{16E62}"], ["\u{16E43}", "\u{16E63}"], ["\u{16E44}", "\u{16E64}"], ["\u{16E45}", "\u{16E65}"], ["\u{16E46}", "\u{16E66}"], ["\u{16E47}", "\u{16E67}"], ["\u{16E48}", "\u{16E68}"], ["\u{16E49}", "\u{16E69}"], ["\u{16E4A}", "\u{16E6A}"], ["\u{16E4B}", "\u{16E6B}"], ["\u{16E4C}", "\u{16E6C}"], ["\u{16E4D}", "\u{16E6D}"], ["\u{16E4E}", "\u{16E6E}"], ["\u{16E4F}", "\u{16E6F}"], ["\u{16E50}", "\u{16E70}"], ["\u{16E51}", "\u{16E71}"], ["\u{16E52}", "\u{16E72}"], ["\u{16E53}", "\u{16E73}"], ["\u{16E54}", "\u{16E74}"], ["\u{16E55}", "\u{16E75}"], ["\u{16E56}", "\u{16E76}"], ["\u{16E57}", "\u{16E77}"], ["\u{16E58}", "\u{16E78}"], ["\u{16E59}", "\u{16E79}"], ["\u{16E5A}", "\u{16E7A}"], ["\u{16E5B}", "\u{16E7B}"], ["\u{16E5C}", "\u{16E7C}"], ["\u{16E5D}", "\u{16E7D}"], ["\u{16E5E}", "\u{16E7E}"], ["\u{16E5F}", "\u{16E7F}"], ["\u{1E900}", "\u{1E922}"], ["\u{1E901}", "\u{1E923}"], ["\u{1E902}", "\u{1E924}"], ["\u{1E903}", "\u{1E925}"], ["\u{1E904}", "\u{1E926}"], ["\u{1E905}", "\u{1E927}"], ["\u{1E906}", "\u{1E928}"], ["\u{1E907}", "\u{1E929}"], ["\u{1E908}", "\u{1E92A}"], ["\u{1E909}", "\u{1E92B}"], ["\u{1E90A}", "\u{1E92C}"], ["\u{1E90B}", "\u{1E92D}"], ["\u{1E90C}", "\u{1E92E}"], ["\u{1E90D}", "\u{1E92F}"], ["\u{1E90E}", "\u{1E930}"], ["\u{1E90F}", "\u{1E931}"], ["\u{1E910}", "\u{1E932}"], ["\u{1E911}", "\u{1E933}"], ["\u{1E912}", "\u{1E934}"], ["\u{1E913}", "\u{1E935}"], ["\u{1E914}", "\u{1E936}"], ["\u{1E915}", "\u{1E937}"], ["\u{1E916}", "\u{1E938}"], ["\u{1E917}", "\u{1E939}"], ["\u{1E918}", "\u{1E93A}"], ["\u{1E919}", "\u{1E93B}"], ["\u{1E91A}", "\u{1E93C}"], ["\u{1E91B}", "\u{1E93D}"], ["\u{1E91C}", "\u{1E93E}"], ["\u{1E91D}", "\u{1E93F}"], ["\u{1E91E}", "\u{1E940}"], ["\u{1E91F}", "\u{1E941}"], ["\u{1E920}", "\u{1E942}"], ["\u{1E921}", "\u{1E943}"], ["\xDF", "ss"], ["\u0130", "i\u0307"], ["\u0149", "\u02BCn"], ["\u01F0", "j\u030C"], ["\u0390", "\u03B9\u0308\u0301"], ["\u03B0", "\u03C5\u0308\u0301"], ["\u0587", "\u0565\u0582"], ["\u1E96", "h\u0331"], ["\u1E97", "t\u0308"], ["\u1E98", "w\u030A"], ["\u1E99", "y\u030A"], ["\u1E9A", "a\u02BE"], ["\u1E9E", "ss"], ["\u1F50", "\u03C5\u0313"], ["\u1F52", "\u03C5\u0313\u0300"], ["\u1F54", "\u03C5\u0313\u0301"], ["\u1F56", "\u03C5\u0313\u0342"], ["\u1F80", "\u1F00\u03B9"], ["\u1F81", "\u1F01\u03B9"], ["\u1F82", "\u1F02\u03B9"], ["\u1F83", "\u1F03\u03B9"], ["\u1F84", "\u1F04\u03B9"], ["\u1F85", "\u1F05\u03B9"], ["\u1F86", "\u1F06\u03B9"], ["\u1F87", "\u1F07\u03B9"], ["\u1F88", "\u1F00\u03B9"], ["\u1F89", "\u1F01\u03B9"], ["\u1F8A", "\u1F02\u03B9"], ["\u1F8B", "\u1F03\u03B9"], ["\u1F8C", "\u1F04\u03B9"], ["\u1F8D", "\u1F05\u03B9"], ["\u1F8E", "\u1F06\u03B9"], ["\u1F8F", "\u1F07\u03B9"], ["\u1F90", "\u1F20\u03B9"], ["\u1F91", "\u1F21\u03B9"], ["\u1F92", "\u1F22\u03B9"], ["\u1F93", "\u1F23\u03B9"], ["\u1F94", "\u1F24\u03B9"], ["\u1F95", "\u1F25\u03B9"], ["\u1F96", "\u1F26\u03B9"], ["\u1F97", "\u1F27\u03B9"], ["\u1F98", "\u1F20\u03B9"], ["\u1F99", "\u1F21\u03B9"], ["\u1F9A", "\u1F22\u03B9"], ["\u1F9B", "\u1F23\u03B9"], ["\u1F9C", "\u1F24\u03B9"], ["\u1F9D", "\u1F25\u03B9"], ["\u1F9E", "\u1F26\u03B9"], ["\u1F9F", "\u1F27\u03B9"], ["\u1FA0", "\u1F60\u03B9"], ["\u1FA1", "\u1F61\u03B9"], ["\u1FA2", "\u1F62\u03B9"], ["\u1FA3", "\u1F63\u03B9"], ["\u1FA4", "\u1F64\u03B9"], ["\u1FA5", "\u1F65\u03B9"], ["\u1FA6", "\u1F66\u03B9"], ["\u1FA7", "\u1F67\u03B9"], ["\u1FA8", "\u1F60\u03B9"], ["\u1FA9", "\u1F61\u03B9"], ["\u1FAA", "\u1F62\u03B9"], ["\u1FAB", "\u1F63\u03B9"], ["\u1FAC", "\u1F64\u03B9"], ["\u1FAD", "\u1F65\u03B9"], ["\u1FAE", "\u1F66\u03B9"], ["\u1FAF", "\u1F67\u03B9"], ["\u1FB2", "\u1F70\u03B9"], ["\u1FB3", "\u03B1\u03B9"], ["\u1FB4", "\u03AC\u03B9"], ["\u1FB6", "\u03B1\u0342"], ["\u1FB7", "\u03B1\u0342\u03B9"], ["\u1FBC", "\u03B1\u03B9"], ["\u1FC2", "\u1F74\u03B9"], ["\u1FC3", "\u03B7\u03B9"], ["\u1FC4", "\u03AE\u03B9"], ["\u1FC6", "\u03B7\u0342"], ["\u1FC7", "\u03B7\u0342\u03B9"], ["\u1FCC", "\u03B7\u03B9"], ["\u1FD2", "\u03B9\u0308\u0300"], ["\u1FD3", "\u03B9\u0308\u0301"], ["\u1FD6", "\u03B9\u0342"], ["\u1FD7", "\u03B9\u0308\u0342"], ["\u1FE2", "\u03C5\u0308\u0300"], ["\u1FE3", "\u03C5\u0308\u0301"], ["\u1FE4", "\u03C1\u0313"], ["\u1FE6", "\u03C5\u0342"], ["\u1FE7", "\u03C5\u0308\u0342"], ["\u1FF2", "\u1F7C\u03B9"], ["\u1FF3", "\u03C9\u03B9"], ["\u1FF4", "\u03CE\u03B9"], ["\u1FF6", "\u03C9\u0342"], ["\u1FF7", "\u03C9\u0342\u03B9"], ["\u1FFC", "\u03C9\u03B9"], ["\uFB00", "ff"], ["\uFB01", "fi"], ["\uFB02", "fl"], ["\uFB03", "ffi"], ["\uFB04", "ffl"], ["\uFB05", "st"], ["\uFB06", "st"], ["\uFB13", "\u0574\u0576"], ["\uFB14", "\u0574\u0565"], ["\uFB15", "\u0574\u056B"], ["\uFB16", "\u057E\u0576"], ["\uFB17", "\u0574\u056D"]]);
export { kr as engineVersion, Pr as folding, wr as lore2Schema, br as loreSchema, gr as presetSchema, hr as stateSchema };
