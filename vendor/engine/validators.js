var ye = (r, t) => () => (t || r((t = { exports: {} }).exports, t), t.exports);
var ke = ye(he => {
    "use strict";
    Object.defineProperty(he, "__esModule", { value: !0 });
    function we(r) { let t = r.length, O = 0, A = 0, v; for (; A < t;)
        O++, v = r.charCodeAt(A++), v >= 55296 && v <= 56319 && A < t && (v = r.charCodeAt(A), (v & 64512) === 56320 && A++); return O; }
    he.default = we;
    we.code = 'require("ajv/dist/runtime/ucs2length").default';
});
var _e = ye((Ge, ve) => {
    "use strict";
    ve.exports = function r(t, O) { if (t === O)
        return !0; if (t && O && typeof t == "object" && typeof O == "object") {
        if (t.constructor !== O.constructor)
            return !1;
        var A, v, j;
        if (Array.isArray(t)) {
            if (A = t.length, A != O.length)
                return !1;
            for (v = A; v-- !== 0;)
                if (!r(t[v], O[v]))
                    return !1;
            return !0;
        }
        if (t.constructor === RegExp)
            return t.source === O.source && t.flags === O.flags;
        if (t.valueOf !== Object.prototype.valueOf)
            return t.valueOf() === O.valueOf();
        if (t.toString !== Object.prototype.toString)
            return t.toString() === O.toString();
        if (j = Object.keys(t), A = j.length, A !== Object.keys(O).length)
            return !1;
        for (v = A; v-- !== 0;)
            if (!Object.prototype.hasOwnProperty.call(O, j[v]))
                return !1;
        for (v = A; v-- !== 0;) {
            var e = j[v];
            if (!r(t[e], O[e]))
                return !1;
        }
        return !0;
    } return t !== t && O !== O; };
});
var qe = ye(ge => {
    "use strict";
    Object.defineProperty(ge, "__esModule", { value: !0 });
    var $e = _e();
    $e.code = 'require("ajv/dist/runtime/equal").default';
    ge.default = $e;
});
var Fe = fe, pe = { $schema: "https://json-schema.org/draft/2020-12/schema", $id: "https://mors-rp.org/schemas/preset/0.1/schema.json", title: "MORS Preset 0.1 (draft)", description: "Draft schema. See spec/preset/0.1/spec.md for semantics; the schema checks shape only.", type: "object", required: ["format", "version", "id", "name", "blocks"], additionalProperties: !1, properties: { $schema: { type: "string", description: "The URL of the schema this document follows, for editors and validators; engines ignore it." }, format: { const: "mors.preset" }, version: { const: "0.1" }, id: { type: "string", minLength: 1 }, name: { type: "string", minLength: 1 }, description: { type: "string" }, authors: { type: "array", items: { type: "string" } }, license: { type: "string" }, homepage: { type: "string" }, preset_version: { type: "string" }, requires: { type: "object", additionalProperties: !1, properties: { profiles: { type: "array", uniqueItems: !0, items: { enum: ["core", "logic", "state", "transforms"] } }, state: { enum: ["S0", "S1", "S2"] }, transforms: { enum: ["portable", "native"] } } }, groups: { type: "array", items: { $ref: "#/$defs/Group" } }, options: { type: "array", items: { $ref: "#/$defs/Option" } }, variables: { type: "array", items: { $ref: "#/$defs/Variable" } }, blocks: { type: "array", minItems: 1, items: { $ref: "#/$defs/Block" } }, captures: { type: "array", items: { $ref: "#/$defs/Capture" } }, transforms: { type: "array", items: { $ref: "#/$defs/Transform" } }, sampling: { $ref: "#/$defs/Sampling" }, delivery: { $ref: "#/$defs/Delivery" }, budget: { $ref: "#/$defs/Budget" }, native: { type: "object", propertyNames: { pattern: "^[a-z0-9_.-]+@[^\\s]+$" } }, extensions: { type: "object", propertyNames: { pattern: "^[a-z0-9_-]+\\.[a-z0-9_.-]+$" }, description: 'Anything else, keyed "<vendor>.<name>"; engines MUST preserve unknown extensions on re-export (spec section 12).' } }, $defs: { Id: { type: "string", pattern: "^[a-z][a-z0-9_]{0,63}$" }, Expr: { type: "string", minLength: 1 }, Role: { enum: ["system", "user", "assistant"] }, GenerationType: { enum: ["normal", "continue", "regenerate", "swipe", "impersonate", "quiet"] }, Group: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, parent: { $ref: "#/$defs/Id" }, collapsed: { type: "boolean" } }, required: ["id", "label"] }, Option: { oneOf: [{ $ref: "#/$defs/ChoiceOption" }, { $ref: "#/$defs/ToggleOption" }, { $ref: "#/$defs/TextOption" }, { $ref: "#/$defs/NumberOption" }] }, ChoiceOption: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "choice" }, choices: { type: "array", minItems: 1, items: { type: "object", additionalProperties: !1, properties: { value: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, text: { type: "string" } }, required: ["value", "label"] } }, min: { type: "integer", minimum: 0 }, max: { type: "integer", minimum: 1 }, default: { oneOf: [{ $ref: "#/$defs/Id" }, { type: "array", uniqueItems: !0, items: { $ref: "#/$defs/Id" } }] }, separator: { type: "string" }, display: { enum: ["auto", "radio", "dropdown", "checkboxes", "buttons", "list"] } }, required: ["id", "type", "label", "choices"] }, ToggleOption: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "toggle" }, default: { type: "boolean" } }, required: ["id", "type", "label"] }, TextOption: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "text" }, default: { type: "string" }, multiline: { type: "boolean" }, max_length: { type: "integer", minimum: 1 }, placeholder: { type: "string" } }, required: ["id", "type", "label"] }, NumberOption: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "number" }, default: { type: "number" }, minimum: { type: "number" }, maximum: { type: "number" }, step: { type: "number", exclusiveMinimum: 0 }, integer: { type: "boolean" } }, required: ["id", "type", "label"] }, Variable: { type: "object", additionalProperties: !1, properties: { name: { $ref: "#/$defs/Id" }, scope: { enum: ["turn", "chat", "global"] }, type: { enum: ["text", "number", "bool", "list", "map", "any"] }, default: !0, description: { type: "string" } }, required: ["name", "scope"] }, Placement: { type: "object", additionalProperties: !1, properties: { position: { enum: ["sequence", "depth"] }, depth: { type: "integer", minimum: 0 }, order: { type: "number" }, role: { $ref: "#/$defs/Role" } }, required: ["position"], if: { properties: { position: { const: "depth" } } }, then: { required: ["depth"] }, else: { not: { required: ["depth"] } } }, PlacementSwitch: { type: "object", additionalProperties: !1, properties: { by: { $ref: "#/$defs/Id" }, cases: { type: "object", minProperties: 1, propertyNames: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, additionalProperties: { $ref: "#/$defs/Placement" } }, default: { $ref: "#/$defs/Placement" } }, required: ["by", "cases"] }, Source: { oneOf: [{ type: "object", additionalProperties: !1, properties: { from: { enum: ["card.description", "card.personality", "card.scenario", "persona.description", "author_note", "memory"] } }, required: ["from"] }, { type: "object", additionalProperties: !1, properties: { from: { const: "examples" }, separator: { type: "string" }, names: { enum: ["none", "group", "always"] } }, required: ["from"] }, { type: "object", additionalProperties: !1, properties: { from: { const: "history" }, names: { enum: ["none", "group", "always"] } }, required: ["from"] }, { type: "object", additionalProperties: !1, properties: { from: { const: "lore" }, anchor: { enum: ["before_character", "after_character", "before_examples", "after_examples", "before_scenario", "after_scenario", "author_note_top", "author_note_bottom", "prompt_top", "prompt_bottom", "before_chat", "named"] }, outlet: { type: "string", minLength: 1 } }, required: ["from", "anchor"], if: { properties: { anchor: { const: "named" } } }, then: { required: ["outlet"] }, else: { not: { required: ["outlet"] } } }, { type: "object", additionalProperties: !1, properties: { from: { const: "channel" }, name: { type: "string", minLength: 1 } }, required: ["from", "name"] }] }, Block: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, title: { type: "string" }, description: { type: "string" }, group: { $ref: "#/$defs/Id" }, role: { $ref: "#/$defs/Role" }, content: { type: "string" }, source: { $ref: "#/$defs/Source" }, placement: { oneOf: [{ $ref: "#/$defs/Placement" }, { $ref: "#/$defs/PlacementSwitch" }] }, when: { $ref: "#/$defs/Expr" }, on: { type: "array", minItems: 1, uniqueItems: !0, items: { $ref: "#/$defs/GenerationType" } }, toggle: { type: "object", additionalProperties: !1, properties: { default: { type: "boolean" }, label: { type: "string" } }, required: ["default"] }, evaluate: { enum: ["early", "normal", "late"] }, override: { enum: ["card.system_prompt", "card.post_history"] }, keep_empty: { type: "boolean" }, starts_reply: { type: "boolean", description: "A prefill that begins the reply: captures and the stored message use its text followed by the model's text (spec 9.4). Default false." } }, required: ["id"], anyOf: [{ required: ["content"] }, { required: ["source"] }], if: { required: ["source"], properties: { source: { properties: { from: { const: "history" } } } } }, then: { not: { required: ["content"] } } }, CaptureOp: { oneOf: [{ type: "object", additionalProperties: !1, properties: { op: { enum: ["set", "push", "remove"] }, var: { type: "string", pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" }, value: { type: "string" }, as: { enum: ["text", "number", "bool", "json"] } }, required: ["op", "var", "value"] }, { type: "object", additionalProperties: !1, properties: { op: { enum: ["append", "add"] }, var: { type: "string", pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" }, value: { type: "string" } }, required: ["op", "var", "value"] }, { type: "object", additionalProperties: !1, properties: { op: { enum: ["unset", "pop", "shift"] }, var: { type: "string", pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" } }, required: ["op", "var"] }, { type: "object", additionalProperties: !1, properties: { op: { const: "merge" }, var: { type: "string", pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" }, value: { type: "string" }, key: { type: "string", minLength: 1 } }, required: ["op", "var", "value"] }, { type: "object", additionalProperties: !1, properties: { op: { const: "patch" }, var: { type: "string", pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" }, value: { type: "string" } }, required: ["op", "var", "value"] }] }, Capture: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, pattern: { type: "string", minLength: 1 }, flags: { type: "string", pattern: "^[imsu]*$", description: "Each flag at most once (spec 9.4)." }, when: { $ref: "#/$defs/Expr" }, ops: { type: "array", minItems: 1, items: { $ref: "#/$defs/CaptureOp" } }, strip: { type: "boolean" } }, required: ["id", "pattern", "ops"] }, Transform: { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, name: { type: "string" }, description: { type: "string" }, group: { $ref: "#/$defs/Id" }, find: { type: "string", minLength: 1 }, flags: { type: "string", pattern: "^[gimsu]*$", description: "Each flag at most once (spec 10)." }, replace: { type: "string" }, trim: { type: "array", items: { type: "string" } }, inputs: { type: "array", minItems: 1, uniqueItems: !0, items: { enum: ["assistant", "user", "reasoning", "lore"] } }, effects: { type: "array", minItems: 1, uniqueItems: !0, items: { enum: ["display", "prompt", "stored"] } }, depth: { type: "object", additionalProperties: !1, properties: { min: { type: "integer", minimum: 0 }, max: { type: "integer", minimum: 0 } } }, on_edit: { type: "boolean" }, enabled: { type: "boolean" }, when: { $ref: "#/$defs/Expr" }, profile: { enum: ["portable", "native"] } }, required: ["id", "find", "inputs", "effects"] }, Sampling: { type: "object", additionalProperties: !1, properties: { temperature: { type: "number" }, top_p: { type: "number" }, top_k: { type: "number" }, top_a: { type: "number" }, min_p: { type: "number" }, frequency_penalty: { type: "number" }, presence_penalty: { type: "number" }, repetition_penalty: { type: "number" }, reasoning_effort: { enum: ["auto", "min", "low", "medium", "high", "max"] }, bias: { type: "array", description: "Logit bias as text, never token ids (spec 12). The engine maps text to the model's tokens.", items: { type: "object", additionalProperties: !1, properties: { text: { type: "string", minLength: 1 }, value: { type: "number", minimum: -100, maximum: 100 } }, required: ["text", "value"] } }, stop: { type: "array", items: { type: "string" } } } }, Delivery: { type: "object", description: "Hints for the adapter that sends the message list to a model API (spec 12). They never change the canonical message list.", additionalProperties: !1, properties: { merge_system_messages: { type: "boolean" }, names_field: { type: "boolean" } } }, Budget: { type: "object", additionalProperties: !1, properties: { reply_tokens: { type: "integer", minimum: 1 }, context_tokens: { type: "integer", minimum: 1 }, history: { type: "object", additionalProperties: !1, properties: { keep_min_messages: { type: "integer", minimum: 0 } } }, trim_order: { type: "array", uniqueItems: !0, items: { enum: ["history", "examples"] } } } } } }, Oe = { type: "object", additionalProperties: !1, properties: { temperature: { type: "number" }, top_p: { type: "number" }, top_k: { type: "number" }, top_a: { type: "number" }, min_p: { type: "number" }, frequency_penalty: { type: "number" }, presence_penalty: { type: "number" }, repetition_penalty: { type: "number" }, reasoning_effort: { enum: ["auto", "min", "low", "medium", "high", "max"] }, bias: { type: "array", description: "Logit bias as text, never token ids (spec 12). The engine maps text to the model's tokens.", items: { type: "object", additionalProperties: !1, properties: { text: { type: "string", minLength: 1 }, value: { type: "number", minimum: -100, maximum: 100 } }, required: ["text", "value"] } }, stop: { type: "array", items: { type: "string" } } } };
var ze = { type: "object", additionalProperties: !1, properties: { reply_tokens: { type: "integer", minimum: 1 }, context_tokens: { type: "integer", minimum: 1 }, history: { type: "object", additionalProperties: !1, properties: { keep_min_messages: { type: "integer", minimum: 0 } } }, trim_order: { type: "array", uniqueItems: !0, items: { enum: ["history", "examples"] } } } }, o = Object.prototype.hasOwnProperty, N = ke().default, R = qe().default;
var T = new RegExp("^[a-z][a-z0-9_]{0,63}$", "u");
function Z(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = Z.evaluated; if (P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0), r && typeof r == "object" && !Array.isArray(r)) {
    if (r.id === void 0 || !o.call(r, "id")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.label === void 0 || !o.call(r, "label")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "label" }, message: "must have required property 'label'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    for (let m of Object.keys(r))
        if (!(m === "id" || m === "label" || m === "description" || m === "parent" || m === "collapsed")) {
            let p = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: m }, message: "must NOT have additional properties" };
            e === null ? e = [p] : e.push(p), s++;
        }
    if (r.id !== void 0 && o.call(r, "id")) {
        let m = r.id;
        if (typeof m == "string") {
            if (!T.test(m)) {
                let p = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.label !== void 0 && o.call(r, "label")) {
        let m = r.label;
        if (typeof m == "string") {
            if (N(m) < 1) {
                let p = { instancePath: t + "/label", schemaPath: "#/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/label", schemaPath: "#/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.description !== void 0 && o.call(r, "description") && typeof r.description != "string") {
        let m = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.parent !== void 0 && o.call(r, "parent")) {
        let m = r.parent;
        if (typeof m == "string") {
            if (!T.test(m)) {
                let p = { instancePath: t + "/parent", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/parent", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.collapsed !== void 0 && o.call(r, "collapsed") && typeof r.collapsed != "boolean") {
        let m = { instancePath: t + "/collapsed", schemaPath: "#/properties/collapsed/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [m] : e.push(m), s++;
    }
}
else {
    let m = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [m] : e.push(m), s++;
} return Z.errors = e, s === 0; }
Z.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var je = { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "choice" }, choices: { type: "array", minItems: 1, items: { type: "object", additionalProperties: !1, properties: { value: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, text: { type: "string" } }, required: ["value", "label"] } }, min: { type: "integer", minimum: 0 }, max: { type: "integer", minimum: 1 }, default: { oneOf: [{ $ref: "#/$defs/Id" }, { type: "array", uniqueItems: !0, items: { $ref: "#/$defs/Id" } }] }, separator: { type: "string" }, display: { enum: ["auto", "radio", "dropdown", "checkboxes", "buttons", "list"] } }, required: ["id", "type", "label", "choices"] };
function U(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = U.evaluated; if (P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0), r && typeof r == "object" && !Array.isArray(r)) {
    if (r.id === void 0 || !o.call(r, "id")) {
        let p = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [p] : e.push(p), s++;
    }
    if (r.type === void 0 || !o.call(r, "type")) {
        let p = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [p] : e.push(p), s++;
    }
    if (r.label === void 0 || !o.call(r, "label")) {
        let p = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "label" }, message: "must have required property 'label'" };
        e === null ? e = [p] : e.push(p), s++;
    }
    if (r.choices === void 0 || !o.call(r, "choices")) {
        let p = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "choices" }, message: "must have required property 'choices'" };
        e === null ? e = [p] : e.push(p), s++;
    }
    for (let p of Object.keys(r))
        if (!o.call(je.properties, p)) {
            let n = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: p }, message: "must NOT have additional properties" };
            e === null ? e = [n] : e.push(n), s++;
        }
    if (r.id !== void 0 && o.call(r, "id")) {
        let p = r.id;
        if (typeof p == "string") {
            if (!T.test(p)) {
                let n = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [n] : e.push(n), s++;
            }
        }
        else {
            let n = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [n] : e.push(n), s++;
        }
    }
    if (r.label !== void 0 && o.call(r, "label")) {
        let p = r.label;
        if (typeof p == "string") {
            if (N(p) < 1) {
                let n = { instancePath: t + "/label", schemaPath: "#/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [n] : e.push(n), s++;
            }
        }
        else {
            let n = { instancePath: t + "/label", schemaPath: "#/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [n] : e.push(n), s++;
        }
    }
    if (r.description !== void 0 && o.call(r, "description") && typeof r.description != "string") {
        let p = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [p] : e.push(p), s++;
    }
    if (r.question !== void 0 && o.call(r, "question") && typeof r.question != "string") {
        let p = { instancePath: t + "/question", schemaPath: "#/properties/question/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [p] : e.push(p), s++;
    }
    if (r.group !== void 0 && o.call(r, "group")) {
        let p = r.group;
        if (typeof p == "string") {
            if (!T.test(p)) {
                let n = { instancePath: t + "/group", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [n] : e.push(n), s++;
            }
        }
        else {
            let n = { instancePath: t + "/group", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [n] : e.push(n), s++;
        }
    }
    if (r.when !== void 0 && o.call(r, "when")) {
        let p = r.when;
        if (typeof p == "string") {
            if (N(p) < 1) {
                let n = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [n] : e.push(n), s++;
            }
        }
        else {
            let n = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [n] : e.push(n), s++;
        }
    }
    if (r.type !== void 0 && o.call(r, "type") && r.type !== "choice") {
        let p = { instancePath: t + "/type", schemaPath: "#/properties/type/const", keyword: "const", params: { allowedValue: "choice" }, message: "must be equal to constant" };
        e === null ? e = [p] : e.push(p), s++;
    }
    if (r.choices !== void 0 && o.call(r, "choices")) {
        let p = r.choices;
        if (Array.isArray(p)) {
            if (p.length < 1) {
                let a = { instancePath: t + "/choices", schemaPath: "#/properties/choices/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [a] : e.push(a), s++;
            }
            let n = p.length;
            for (let a = 0; a < n; a++) {
                let i = p[a];
                if (i && typeof i == "object" && !Array.isArray(i)) {
                    if (i.value === void 0 || !o.call(i, "value")) {
                        let l = { instancePath: t + "/choices/" + a, schemaPath: "#/properties/choices/items/required", keyword: "required", params: { missingProperty: "value" }, message: "must have required property 'value'" };
                        e === null ? e = [l] : e.push(l), s++;
                    }
                    if (i.label === void 0 || !o.call(i, "label")) {
                        let l = { instancePath: t + "/choices/" + a, schemaPath: "#/properties/choices/items/required", keyword: "required", params: { missingProperty: "label" }, message: "must have required property 'label'" };
                        e === null ? e = [l] : e.push(l), s++;
                    }
                    for (let l of Object.keys(i))
                        if (!(l === "value" || l === "label" || l === "description" || l === "text")) {
                            let c = { instancePath: t + "/choices/" + a, schemaPath: "#/properties/choices/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: l }, message: "must NOT have additional properties" };
                            e === null ? e = [c] : e.push(c), s++;
                        }
                    if (i.value !== void 0 && o.call(i, "value")) {
                        let l = i.value;
                        if (typeof l == "string") {
                            if (!T.test(l)) {
                                let c = { instancePath: t + "/choices/" + a + "/value", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                                e === null ? e = [c] : e.push(c), s++;
                            }
                        }
                        else {
                            let c = { instancePath: t + "/choices/" + a + "/value", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [c] : e.push(c), s++;
                        }
                    }
                    if (i.label !== void 0 && o.call(i, "label")) {
                        let l = i.label;
                        if (typeof l == "string") {
                            if (N(l) < 1) {
                                let c = { instancePath: t + "/choices/" + a + "/label", schemaPath: "#/properties/choices/items/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [c] : e.push(c), s++;
                            }
                        }
                        else {
                            let c = { instancePath: t + "/choices/" + a + "/label", schemaPath: "#/properties/choices/items/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [c] : e.push(c), s++;
                        }
                    }
                    if (i.description !== void 0 && o.call(i, "description") && typeof i.description != "string") {
                        let l = { instancePath: t + "/choices/" + a + "/description", schemaPath: "#/properties/choices/items/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        e === null ? e = [l] : e.push(l), s++;
                    }
                    if (i.text !== void 0 && o.call(i, "text") && typeof i.text != "string") {
                        let l = { instancePath: t + "/choices/" + a + "/text", schemaPath: "#/properties/choices/items/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        e === null ? e = [l] : e.push(l), s++;
                    }
                }
                else {
                    let l = { instancePath: t + "/choices/" + a, schemaPath: "#/properties/choices/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
        }
        else {
            let n = { instancePath: t + "/choices", schemaPath: "#/properties/choices/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [n] : e.push(n), s++;
        }
    }
    if (r.min !== void 0 && o.call(r, "min")) {
        let p = r.min;
        if (!(typeof p == "number" && !(p % 1) && !isNaN(p))) {
            let n = { instancePath: t + "/min", schemaPath: "#/properties/min/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [n] : e.push(n), s++;
        }
        if (typeof p == "number" && (p < 0 || isNaN(p))) {
            let n = { instancePath: t + "/min", schemaPath: "#/properties/min/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            e === null ? e = [n] : e.push(n), s++;
        }
    }
    if (r.max !== void 0 && o.call(r, "max")) {
        let p = r.max;
        if (!(typeof p == "number" && !(p % 1) && !isNaN(p))) {
            let n = { instancePath: t + "/max", schemaPath: "#/properties/max/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [n] : e.push(n), s++;
        }
        if (typeof p == "number" && (p < 1 || isNaN(p))) {
            let n = { instancePath: t + "/max", schemaPath: "#/properties/max/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
            e === null ? e = [n] : e.push(n), s++;
        }
    }
    if (r.default !== void 0 && o.call(r, "default")) {
        let p = r.default, n = s, a = !1, i = null, l = s;
        if (typeof p == "string") {
            if (!T.test(p)) {
                let f = { instancePath: t + "/default", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [f] : e.push(f), s++;
            }
        }
        else {
            let f = { instancePath: t + "/default", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [f] : e.push(f), s++;
        }
        var m = l === s;
        m && (a = !0, i = 0);
        let c = s;
        if (Array.isArray(p)) {
            let f = p.length;
            for (let y = 0; y < f; y++) {
                let g = p[y];
                if (typeof g == "string") {
                    if (!T.test(g)) {
                        let $ = { instancePath: t + "/default/" + y, schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                        e === null ? e = [$] : e.push($), s++;
                    }
                }
                else {
                    let $ = { instancePath: t + "/default/" + y, schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [$] : e.push($), s++;
                }
            }
            let u = p.length, b;
            if (u > 1) {
                e: for (; u--;)
                    for (b = u; b--;)
                        if (R(p[u], p[b])) {
                            let y = { instancePath: t + "/default", schemaPath: "#/properties/default/oneOf/1/uniqueItems", keyword: "uniqueItems", params: { i: u, j: b }, message: "must NOT have duplicate items (items ## " + b + " and " + u + " are identical)" };
                            e === null ? e = [y] : e.push(y), s++;
                            break e;
                        }
            }
        }
        else {
            let f = { instancePath: t + "/default", schemaPath: "#/properties/default/oneOf/1/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [f] : e.push(f), s++;
        }
        var m = c === s;
        if (m && a ? (a = !1, i = [i, 1]) : m && (a = !0, i = 1), a)
            s = n, e !== null && (n ? e.length = n : e = null);
        else {
            let f = { instancePath: t + "/default", schemaPath: "#/properties/default/oneOf", keyword: "oneOf", params: { passingSchemas: i }, message: "must match exactly one schema in oneOf" };
            e === null ? e = [f] : e.push(f), s++;
        }
    }
    if (r.separator !== void 0 && o.call(r, "separator") && typeof r.separator != "string") {
        let p = { instancePath: t + "/separator", schemaPath: "#/properties/separator/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [p] : e.push(p), s++;
    }
    if (r.display !== void 0 && o.call(r, "display")) {
        let p = r.display;
        if (!(p === "auto" || p === "radio" || p === "dropdown" || p === "checkboxes" || p === "buttons" || p === "list")) {
            let n = { instancePath: t + "/display", schemaPath: "#/properties/display/enum", keyword: "enum", params: { allowedValues: je.properties.display.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [n] : e.push(n), s++;
        }
    }
}
else {
    let p = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), s++;
} return U.errors = e, s === 0; }
U.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function G(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = G.evaluated; if (P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0), r && typeof r == "object" && !Array.isArray(r)) {
    if (r.id === void 0 || !o.call(r, "id")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.type === void 0 || !o.call(r, "type")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.label === void 0 || !o.call(r, "label")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "label" }, message: "must have required property 'label'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    for (let m of Object.keys(r))
        if (!(m === "id" || m === "label" || m === "description" || m === "question" || m === "group" || m === "when" || m === "type" || m === "default")) {
            let p = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: m }, message: "must NOT have additional properties" };
            e === null ? e = [p] : e.push(p), s++;
        }
    if (r.id !== void 0 && o.call(r, "id")) {
        let m = r.id;
        if (typeof m == "string") {
            if (!T.test(m)) {
                let p = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.label !== void 0 && o.call(r, "label")) {
        let m = r.label;
        if (typeof m == "string") {
            if (N(m) < 1) {
                let p = { instancePath: t + "/label", schemaPath: "#/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/label", schemaPath: "#/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.description !== void 0 && o.call(r, "description") && typeof r.description != "string") {
        let m = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.question !== void 0 && o.call(r, "question") && typeof r.question != "string") {
        let m = { instancePath: t + "/question", schemaPath: "#/properties/question/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.group !== void 0 && o.call(r, "group")) {
        let m = r.group;
        if (typeof m == "string") {
            if (!T.test(m)) {
                let p = { instancePath: t + "/group", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/group", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.when !== void 0 && o.call(r, "when")) {
        let m = r.when;
        if (typeof m == "string") {
            if (N(m) < 1) {
                let p = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.type !== void 0 && o.call(r, "type") && r.type !== "toggle") {
        let m = { instancePath: t + "/type", schemaPath: "#/properties/type/const", keyword: "const", params: { allowedValue: "toggle" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.default !== void 0 && o.call(r, "default") && typeof r.default != "boolean") {
        let m = { instancePath: t + "/default", schemaPath: "#/properties/default/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [m] : e.push(m), s++;
    }
}
else {
    let m = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [m] : e.push(m), s++;
} return G.errors = e, s === 0; }
G.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Te = { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "text" }, default: { type: "string" }, multiline: { type: "boolean" }, max_length: { type: "integer", minimum: 1 }, placeholder: { type: "string" } }, required: ["id", "type", "label"] };
function H(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = H.evaluated; if (P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0), r && typeof r == "object" && !Array.isArray(r)) {
    if (r.id === void 0 || !o.call(r, "id")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.type === void 0 || !o.call(r, "type")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.label === void 0 || !o.call(r, "label")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "label" }, message: "must have required property 'label'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    for (let m of Object.keys(r))
        if (!o.call(Te.properties, m)) {
            let p = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: m }, message: "must NOT have additional properties" };
            e === null ? e = [p] : e.push(p), s++;
        }
    if (r.id !== void 0 && o.call(r, "id")) {
        let m = r.id;
        if (typeof m == "string") {
            if (!T.test(m)) {
                let p = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.label !== void 0 && o.call(r, "label")) {
        let m = r.label;
        if (typeof m == "string") {
            if (N(m) < 1) {
                let p = { instancePath: t + "/label", schemaPath: "#/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/label", schemaPath: "#/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.description !== void 0 && o.call(r, "description") && typeof r.description != "string") {
        let m = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.question !== void 0 && o.call(r, "question") && typeof r.question != "string") {
        let m = { instancePath: t + "/question", schemaPath: "#/properties/question/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.group !== void 0 && o.call(r, "group")) {
        let m = r.group;
        if (typeof m == "string") {
            if (!T.test(m)) {
                let p = { instancePath: t + "/group", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/group", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.when !== void 0 && o.call(r, "when")) {
        let m = r.when;
        if (typeof m == "string") {
            if (N(m) < 1) {
                let p = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.type !== void 0 && o.call(r, "type") && r.type !== "text") {
        let m = { instancePath: t + "/type", schemaPath: "#/properties/type/const", keyword: "const", params: { allowedValue: "text" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.default !== void 0 && o.call(r, "default") && typeof r.default != "string") {
        let m = { instancePath: t + "/default", schemaPath: "#/properties/default/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.multiline !== void 0 && o.call(r, "multiline") && typeof r.multiline != "boolean") {
        let m = { instancePath: t + "/multiline", schemaPath: "#/properties/multiline/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.max_length !== void 0 && o.call(r, "max_length")) {
        let m = r.max_length;
        if (!(typeof m == "number" && !(m % 1) && !isNaN(m))) {
            let p = { instancePath: t + "/max_length", schemaPath: "#/properties/max_length/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [p] : e.push(p), s++;
        }
        if (typeof m == "number" && (m < 1 || isNaN(m))) {
            let p = { instancePath: t + "/max_length", schemaPath: "#/properties/max_length/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.placeholder !== void 0 && o.call(r, "placeholder") && typeof r.placeholder != "string") {
        let m = { instancePath: t + "/placeholder", schemaPath: "#/properties/placeholder/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), s++;
    }
}
else {
    let m = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [m] : e.push(m), s++;
} return H.errors = e, s === 0; }
H.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Le = { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, label: { type: "string", minLength: 1 }, description: { type: "string" }, question: { type: "string" }, group: { $ref: "#/$defs/Id" }, when: { $ref: "#/$defs/Expr" }, type: { const: "number" }, default: { type: "number" }, minimum: { type: "number" }, maximum: { type: "number" }, step: { type: "number", exclusiveMinimum: 0 }, integer: { type: "boolean" } }, required: ["id", "type", "label"] };
function F(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = F.evaluated; if (P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0), r && typeof r == "object" && !Array.isArray(r)) {
    if (r.id === void 0 || !o.call(r, "id")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.type === void 0 || !o.call(r, "type")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.label === void 0 || !o.call(r, "label")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "label" }, message: "must have required property 'label'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    for (let m of Object.keys(r))
        if (!o.call(Le.properties, m)) {
            let p = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: m }, message: "must NOT have additional properties" };
            e === null ? e = [p] : e.push(p), s++;
        }
    if (r.id !== void 0 && o.call(r, "id")) {
        let m = r.id;
        if (typeof m == "string") {
            if (!T.test(m)) {
                let p = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.label !== void 0 && o.call(r, "label")) {
        let m = r.label;
        if (typeof m == "string") {
            if (N(m) < 1) {
                let p = { instancePath: t + "/label", schemaPath: "#/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/label", schemaPath: "#/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.description !== void 0 && o.call(r, "description") && typeof r.description != "string") {
        let m = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.question !== void 0 && o.call(r, "question") && typeof r.question != "string") {
        let m = { instancePath: t + "/question", schemaPath: "#/properties/question/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.group !== void 0 && o.call(r, "group")) {
        let m = r.group;
        if (typeof m == "string") {
            if (!T.test(m)) {
                let p = { instancePath: t + "/group", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/group", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.when !== void 0 && o.call(r, "when")) {
        let m = r.when;
        if (typeof m == "string") {
            if (N(m) < 1) {
                let p = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.type !== void 0 && o.call(r, "type") && r.type !== "number") {
        let m = { instancePath: t + "/type", schemaPath: "#/properties/type/const", keyword: "const", params: { allowedValue: "number" }, message: "must be equal to constant" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.default !== void 0 && o.call(r, "default") && typeof r.default != "number") {
        let m = { instancePath: t + "/default", schemaPath: "#/properties/default/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.minimum !== void 0 && o.call(r, "minimum") && typeof r.minimum != "number") {
        let m = { instancePath: t + "/minimum", schemaPath: "#/properties/minimum/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.maximum !== void 0 && o.call(r, "maximum") && typeof r.maximum != "number") {
        let m = { instancePath: t + "/maximum", schemaPath: "#/properties/maximum/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.step !== void 0 && o.call(r, "step")) {
        let m = r.step;
        if (typeof m == "number") {
            if (m <= 0 || isNaN(m)) {
                let p = { instancePath: t + "/step", schemaPath: "#/properties/step/exclusiveMinimum", keyword: "exclusiveMinimum", params: { comparison: ">", limit: 0 }, message: "must be > 0" };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/step", schemaPath: "#/properties/step/type", keyword: "type", params: { type: "number" }, message: "must be number" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.integer !== void 0 && o.call(r, "integer") && typeof r.integer != "boolean") {
        let m = { instancePath: t + "/integer", schemaPath: "#/properties/integer/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [m] : e.push(m), s++;
    }
}
else {
    let m = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [m] : e.push(m), s++;
} return F.errors = e, s === 0; }
F.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function J(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = J.evaluated; P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0); let m = s, p = !1, n = null, a = s; U(r, { instancePath: t, parentData: O, parentDataProperty: A, rootData: v, dynamicAnchors: j }) || (e = e === null ? U.errors : e.concat(U.errors), s = e.length); var c = a === s; if (c) {
    p = !0, n = 0;
    var i = !0;
} let l = s; G(r, { instancePath: t, parentData: O, parentDataProperty: A, rootData: v, dynamicAnchors: j }) || (e = e === null ? G.errors : e.concat(G.errors), s = e.length); var c = l === s; if (c && p)
    p = !1, n = [n, 1];
else {
    c && (p = !0, n = 1, i !== !0 && (i = !0));
    let f = s;
    H(r, { instancePath: t, parentData: O, parentDataProperty: A, rootData: v, dynamicAnchors: j }) || (e = e === null ? H.errors : e.concat(H.errors), s = e.length);
    var c = f === s;
    if (c && p)
        p = !1, n = [n, 2];
    else {
        c && (p = !0, n = 2, i !== !0 && (i = !0));
        let b = s;
        F(r, { instancePath: t, parentData: O, parentDataProperty: A, rootData: v, dynamicAnchors: j }) || (e = e === null ? F.errors : e.concat(F.errors), s = e.length);
        var c = b === s;
        c && p ? (p = !1, n = [n, 3]) : c && (p = !0, n = 3, i !== !0 && (i = !0));
    }
} if (p)
    s = m, e !== null && (m ? e.length = m : e = null);
else {
    let f = { instancePath: t, schemaPath: "#/oneOf", keyword: "oneOf", params: { passingSchemas: n }, message: "must match exactly one schema in oneOf" };
    e === null ? e = [f] : e.push(f), s++;
} return J.errors = e, P.props = i, s === 0; }
J.evaluated = { dynamicProps: !0, dynamicItems: !1 };
var xe = { type: "object", additionalProperties: !1, properties: { name: { $ref: "#/$defs/Id" }, scope: { enum: ["turn", "chat", "global"] }, type: { enum: ["text", "number", "bool", "list", "map", "any"] }, default: !0, description: { type: "string" } }, required: ["name", "scope"] };
function Q(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = Q.evaluated; if (P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0), r && typeof r == "object" && !Array.isArray(r)) {
    if (r.name === void 0 || !o.call(r, "name")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.scope === void 0 || !o.call(r, "scope")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "scope" }, message: "must have required property 'scope'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    for (let m of Object.keys(r))
        if (!(m === "name" || m === "scope" || m === "type" || m === "default" || m === "description")) {
            let p = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: m }, message: "must NOT have additional properties" };
            e === null ? e = [p] : e.push(p), s++;
        }
    if (r.name !== void 0 && o.call(r, "name")) {
        let m = r.name;
        if (typeof m == "string") {
            if (!T.test(m)) {
                let p = { instancePath: t + "/name", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/name", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.scope !== void 0 && o.call(r, "scope")) {
        let m = r.scope;
        if (!(m === "turn" || m === "chat" || m === "global")) {
            let p = { instancePath: t + "/scope", schemaPath: "#/properties/scope/enum", keyword: "enum", params: { allowedValues: xe.properties.scope.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.type !== void 0 && o.call(r, "type")) {
        let m = r.type;
        if (!(m === "text" || m === "number" || m === "bool" || m === "list" || m === "map" || m === "any")) {
            let p = { instancePath: t + "/type", schemaPath: "#/properties/type/enum", keyword: "enum", params: { allowedValues: xe.properties.type.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.description !== void 0 && o.call(r, "description") && typeof r.description != "string") {
        let m = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), s++;
    }
}
else {
    let m = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [m] : e.push(m), s++;
} return Q.errors = e, s === 0; }
Q.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var be = { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, title: { type: "string" }, description: { type: "string" }, group: { $ref: "#/$defs/Id" }, role: { $ref: "#/$defs/Role" }, content: { type: "string" }, source: { $ref: "#/$defs/Source" }, placement: { oneOf: [{ $ref: "#/$defs/Placement" }, { $ref: "#/$defs/PlacementSwitch" }] }, when: { $ref: "#/$defs/Expr" }, on: { type: "array", minItems: 1, uniqueItems: !0, items: { $ref: "#/$defs/GenerationType" } }, toggle: { type: "object", additionalProperties: !1, properties: { default: { type: "boolean" }, label: { type: "string" } }, required: ["default"] }, evaluate: { enum: ["early", "normal", "late"] }, override: { enum: ["card.system_prompt", "card.post_history"] }, keep_empty: { type: "boolean" }, starts_reply: { type: "boolean", description: "A prefill that begins the reply: captures and the stored message use its text followed by the model's text (spec 9.4). Default false." } }, required: ["id"], anyOf: [{ required: ["content"] }, { required: ["source"] }], if: { required: ["source"], properties: { source: { properties: { from: { const: "history" } } } } }, then: { not: { required: ["content"] } } }, Ne = { enum: ["system", "user", "assistant"] }, le = { oneOf: [{ type: "object", additionalProperties: !1, properties: { from: { enum: ["card.description", "card.personality", "card.scenario", "persona.description", "author_note", "memory"] } }, required: ["from"] }, { type: "object", additionalProperties: !1, properties: { from: { const: "examples" }, separator: { type: "string" }, names: { enum: ["none", "group", "always"] } }, required: ["from"] }, { type: "object", additionalProperties: !1, properties: { from: { const: "history" }, names: { enum: ["none", "group", "always"] } }, required: ["from"] }, { type: "object", additionalProperties: !1, properties: { from: { const: "lore" }, anchor: { enum: ["before_character", "after_character", "before_examples", "after_examples", "before_scenario", "after_scenario", "author_note_top", "author_note_bottom", "prompt_top", "prompt_bottom", "before_chat", "named"] }, outlet: { type: "string", minLength: 1 } }, required: ["from", "anchor"], if: { properties: { anchor: { const: "named" } } }, then: { required: ["outlet"] }, else: { not: { required: ["outlet"] } } }, { type: "object", additionalProperties: !1, properties: { from: { const: "channel" }, name: { type: "string", minLength: 1 } }, required: ["from", "name"] }] }, Ee = { enum: ["normal", "continue", "regenerate", "swipe", "impersonate", "quiet"] }, Ce = { type: "object", additionalProperties: !1, properties: { position: { enum: ["sequence", "depth"] }, depth: { type: "integer", minimum: 0 }, order: { type: "number" }, role: { $ref: "#/$defs/Role" } }, required: ["position"], if: { properties: { position: { const: "depth" } } }, then: { required: ["depth"] }, else: { not: { required: ["depth"] } } };
function V(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = V.evaluated; P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0); let m = s, p = !0, n = s; if (r && typeof r == "object" && !Array.isArray(r) && r.position !== void 0 && o.call(r, "position") && r.position !== "depth") {
    let c = {};
    e === null ? e = [c] : e.push(c), s++;
} var a = n === s; s = m, e !== null && (m ? e.length = m : e = null); let i; if (a) {
    let c = s;
    if (r && typeof r == "object" && !Array.isArray(r) && (r.depth === void 0 || !o.call(r, "depth"))) {
        let u = { instancePath: t, schemaPath: "#/then/required", keyword: "required", params: { missingProperty: "depth" }, message: "must have required property 'depth'" };
        e === null ? e = [u] : e.push(u), s++;
    }
    var a = c === s;
    p = a, i = "then";
}
else {
    let c = s, f = s, u = s;
    if (r && typeof r == "object" && !Array.isArray(r)) {
        let y;
        if ((r.depth === void 0 || !o.call(r, "depth")) && (y = "depth")) {
            let g = {};
            e === null ? e = [g] : e.push(g), s++;
        }
    }
    var l = u === s;
    if (l) {
        let y = { instancePath: t, schemaPath: "#/else/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [y] : e.push(y), s++;
    }
    else
        s = f, e !== null && (f ? e.length = f : e = null);
    var a = c === s;
    p = a, i = "else";
} if (!p) {
    let c = { instancePath: t, schemaPath: "#/if", keyword: "if", params: { failingKeyword: i }, message: 'must match "' + i + '" schema' };
    e === null ? e = [c] : e.push(c), s++;
} if (r && typeof r == "object" && !Array.isArray(r)) {
    if (r.position === void 0 || !o.call(r, "position")) {
        let c = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "position" }, message: "must have required property 'position'" };
        e === null ? e = [c] : e.push(c), s++;
    }
    for (let c of Object.keys(r))
        if (!(c === "position" || c === "depth" || c === "order" || c === "role")) {
            let f = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: c }, message: "must NOT have additional properties" };
            e === null ? e = [f] : e.push(f), s++;
        }
    if (r.position !== void 0 && o.call(r, "position")) {
        let c = r.position;
        if (!(c === "sequence" || c === "depth")) {
            let f = { instancePath: t + "/position", schemaPath: "#/properties/position/enum", keyword: "enum", params: { allowedValues: Ce.properties.position.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [f] : e.push(f), s++;
        }
    }
    if (r.depth !== void 0 && o.call(r, "depth")) {
        let c = r.depth;
        if (!(typeof c == "number" && !(c % 1) && !isNaN(c))) {
            let f = { instancePath: t + "/depth", schemaPath: "#/properties/depth/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            e === null ? e = [f] : e.push(f), s++;
        }
        if (typeof c == "number" && (c < 0 || isNaN(c))) {
            let f = { instancePath: t + "/depth", schemaPath: "#/properties/depth/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
            e === null ? e = [f] : e.push(f), s++;
        }
    }
    if (r.order !== void 0 && o.call(r, "order") && typeof r.order != "number") {
        let c = { instancePath: t + "/order", schemaPath: "#/properties/order/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [c] : e.push(c), s++;
    }
    if (r.role !== void 0 && o.call(r, "role")) {
        let c = r.role;
        if (!(c === "system" || c === "user" || c === "assistant")) {
            let f = { instancePath: t + "/role", schemaPath: "#/$defs/Role/enum", keyword: "enum", params: { allowedValues: Ne.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [f] : e.push(f), s++;
        }
    }
}
else {
    let c = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [c] : e.push(c), s++;
} return V.errors = e, s === 0; }
V.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function W(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = W.evaluated; if (P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0), r && typeof r == "object" && !Array.isArray(r)) {
    if (r.by === void 0 || !o.call(r, "by")) {
        let p = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "by" }, message: "must have required property 'by'" };
        e === null ? e = [p] : e.push(p), s++;
    }
    if (r.cases === void 0 || !o.call(r, "cases")) {
        let p = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "cases" }, message: "must have required property 'cases'" };
        e === null ? e = [p] : e.push(p), s++;
    }
    for (let p of Object.keys(r))
        if (!(p === "by" || p === "cases" || p === "default")) {
            let n = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: p }, message: "must NOT have additional properties" };
            e === null ? e = [n] : e.push(n), s++;
        }
    if (r.by !== void 0 && o.call(r, "by")) {
        let p = r.by;
        if (typeof p == "string") {
            if (!T.test(p)) {
                let n = { instancePath: t + "/by", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [n] : e.push(n), s++;
            }
        }
        else {
            let n = { instancePath: t + "/by", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [n] : e.push(n), s++;
        }
    }
    if (r.cases !== void 0 && o.call(r, "cases")) {
        let p = r.cases;
        if (p && typeof p == "object" && !Array.isArray(p)) {
            if (Object.keys(p).length < 1) {
                let n = { instancePath: t + "/cases", schemaPath: "#/properties/cases/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
                e === null ? e = [n] : e.push(n), s++;
            }
            for (let n of Object.keys(p)) {
                let a = s;
                if (typeof n == "string" && !T.test(n)) {
                    let i = { instancePath: t + "/cases", schemaPath: "#/properties/cases/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: n };
                    e === null ? e = [i] : e.push(i), s++;
                }
                var m = a === s;
                if (!m) {
                    let i = { instancePath: t + "/cases", schemaPath: "#/properties/cases/propertyNames", keyword: "propertyNames", params: { propertyName: n }, message: "property name must be valid" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            }
            for (let n of Object.keys(p))
                V(p[n], { instancePath: t + "/cases/" + n.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: p, parentDataProperty: n, rootData: v, dynamicAnchors: j }) || (e = e === null ? V.errors : e.concat(V.errors), s = e.length);
        }
        else {
            let n = { instancePath: t + "/cases", schemaPath: "#/properties/cases/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [n] : e.push(n), s++;
        }
    }
    r.default !== void 0 && o.call(r, "default") && (V(r.default, { instancePath: t + "/default", parentData: r, parentDataProperty: "default", rootData: v, dynamicAnchors: j }) || (e = e === null ? V.errors : e.concat(V.errors), s = e.length));
}
else {
    let p = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [p] : e.push(p), s++;
} return W.errors = e, s === 0; }
W.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function X(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = X.evaluated; P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0); let m = s, p = !1, n = s; if (r && typeof r == "object" && !Array.isArray(r) && (r.content === void 0 || !o.call(r, "content"))) {
    let d = { instancePath: t, schemaPath: "#/anyOf/0/required", keyword: "required", params: { missingProperty: "content" }, message: "must have required property 'content'" };
    e === null ? e = [d] : e.push(d), s++;
} var i = n === s; p = p || i; let a = s; if (r && typeof r == "object" && !Array.isArray(r) && (r.source === void 0 || !o.call(r, "source"))) {
    let d = { instancePath: t, schemaPath: "#/anyOf/1/required", keyword: "required", params: { missingProperty: "source" }, message: "must have required property 'source'" };
    e === null ? e = [d] : e.push(d), s++;
} var i = a === s; if (p = p || i, p)
    s = m, e !== null && (m ? e.length = m : e = null);
else {
    let d = { instancePath: t, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    e === null ? e = [d] : e.push(d), s++;
} let l = s, c = !0, f = s; if (r && typeof r == "object" && !Array.isArray(r)) {
    let d;
    if ((r.source === void 0 || !o.call(r, "source")) && (d = "source")) {
        let h = {};
        e === null ? e = [h] : e.push(h), s++;
    }
    else if (r.source !== void 0 && o.call(r, "source")) {
        let h = r.source;
        if (h && typeof h == "object" && !Array.isArray(h) && h.from !== void 0 && o.call(h, "from") && h.from !== "history") {
            let k = {};
            e === null ? e = [k] : e.push(k), s++;
        }
    }
} var u = f === s; if (s = l, e !== null && (l ? e.length = l : e = null), u) {
    let d = s, h = s, k = s;
    if (r && typeof r == "object" && !Array.isArray(r)) {
        let L;
        if ((r.content === void 0 || !o.call(r, "content")) && (L = "content")) {
            let D = {};
            e === null ? e = [D] : e.push(D), s++;
        }
    }
    var b = k === s;
    if (b) {
        let L = { instancePath: t, schemaPath: "#/then/not", keyword: "not", params: {}, message: "must NOT be valid" };
        e === null ? e = [L] : e.push(L), s++;
    }
    else
        s = h, e !== null && (h ? e.length = h : e = null);
    var u = d === s;
    c = u;
} if (!c) {
    let d = { instancePath: t, schemaPath: "#/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    e === null ? e = [d] : e.push(d), s++;
} if (r && typeof r == "object" && !Array.isArray(r)) {
    if (r.id === void 0 || !o.call(r, "id")) {
        let d = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [d] : e.push(d), s++;
    }
    for (let d of Object.keys(r))
        if (!o.call(be.properties, d)) {
            let h = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: d }, message: "must NOT have additional properties" };
            e === null ? e = [h] : e.push(h), s++;
        }
    if (r.id !== void 0 && o.call(r, "id")) {
        let d = r.id;
        if (typeof d == "string") {
            if (!T.test(d)) {
                let h = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [h] : e.push(h), s++;
            }
        }
        else {
            let h = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [h] : e.push(h), s++;
        }
    }
    if (r.title !== void 0 && o.call(r, "title") && typeof r.title != "string") {
        let d = { instancePath: t + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [d] : e.push(d), s++;
    }
    if (r.description !== void 0 && o.call(r, "description") && typeof r.description != "string") {
        let d = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [d] : e.push(d), s++;
    }
    if (r.group !== void 0 && o.call(r, "group")) {
        let d = r.group;
        if (typeof d == "string") {
            if (!T.test(d)) {
                let h = { instancePath: t + "/group", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [h] : e.push(h), s++;
            }
        }
        else {
            let h = { instancePath: t + "/group", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [h] : e.push(h), s++;
        }
    }
    if (r.role !== void 0 && o.call(r, "role")) {
        let d = r.role;
        if (!(d === "system" || d === "user" || d === "assistant")) {
            let h = { instancePath: t + "/role", schemaPath: "#/$defs/Role/enum", keyword: "enum", params: { allowedValues: Ne.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [h] : e.push(h), s++;
        }
    }
    if (r.content !== void 0 && o.call(r, "content") && typeof r.content != "string") {
        let d = { instancePath: t + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [d] : e.push(d), s++;
    }
    if (r.source !== void 0 && o.call(r, "source")) {
        let d = r.source, h = s, k = !1, S = null, L = s;
        if (d && typeof d == "object" && !Array.isArray(d)) {
            if (d.from === void 0 || !o.call(d, "from")) {
                let _ = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/0/required", keyword: "required", params: { missingProperty: "from" }, message: "must have required property 'from'" };
                e === null ? e = [_] : e.push(_), s++;
            }
            for (let _ of Object.keys(d))
                if (_ !== "from") {
                    let M = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/0/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: _ }, message: "must NOT have additional properties" };
                    e === null ? e = [M] : e.push(M), s++;
                }
            if (d.from !== void 0 && o.call(d, "from")) {
                let _ = d.from;
                if (!(_ === "card.description" || _ === "card.personality" || _ === "card.scenario" || _ === "persona.description" || _ === "author_note" || _ === "memory")) {
                    let M = { instancePath: t + "/source/from", schemaPath: "#/$defs/Source/oneOf/0/properties/from/enum", keyword: "enum", params: { allowedValues: le.oneOf[0].properties.from.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [M] : e.push(M), s++;
                }
            }
        }
        else {
            let _ = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [_] : e.push(_), s++;
        }
        var g = L === s;
        if (g) {
            k = !0, S = 0;
            var y = !0;
        }
        let D = s;
        if (d && typeof d == "object" && !Array.isArray(d)) {
            if (d.from === void 0 || !o.call(d, "from")) {
                let _ = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/1/required", keyword: "required", params: { missingProperty: "from" }, message: "must have required property 'from'" };
                e === null ? e = [_] : e.push(_), s++;
            }
            for (let _ of Object.keys(d))
                if (!(_ === "from" || _ === "separator" || _ === "names")) {
                    let M = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: _ }, message: "must NOT have additional properties" };
                    e === null ? e = [M] : e.push(M), s++;
                }
            if (d.from !== void 0 && o.call(d, "from") && d.from !== "examples") {
                let _ = { instancePath: t + "/source/from", schemaPath: "#/$defs/Source/oneOf/1/properties/from/const", keyword: "const", params: { allowedValue: "examples" }, message: "must be equal to constant" };
                e === null ? e = [_] : e.push(_), s++;
            }
            if (d.separator !== void 0 && o.call(d, "separator") && typeof d.separator != "string") {
                let _ = { instancePath: t + "/source/separator", schemaPath: "#/$defs/Source/oneOf/1/properties/separator/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [_] : e.push(_), s++;
            }
            if (d.names !== void 0 && o.call(d, "names")) {
                let _ = d.names;
                if (!(_ === "none" || _ === "group" || _ === "always")) {
                    let M = { instancePath: t + "/source/names", schemaPath: "#/$defs/Source/oneOf/1/properties/names/enum", keyword: "enum", params: { allowedValues: le.oneOf[1].properties.names.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [M] : e.push(M), s++;
                }
            }
        }
        else {
            let _ = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [_] : e.push(_), s++;
        }
        var g = D === s;
        if (g && k)
            k = !1, S = [S, 1];
        else {
            g && (k = !0, S = 1, y !== !0 && (y = !0));
            let _ = s;
            if (d && typeof d == "object" && !Array.isArray(d)) {
                if (d.from === void 0 || !o.call(d, "from")) {
                    let E = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/2/required", keyword: "required", params: { missingProperty: "from" }, message: "must have required property 'from'" };
                    e === null ? e = [E] : e.push(E), s++;
                }
                for (let E of Object.keys(d))
                    if (!(E === "from" || E === "names")) {
                        let B = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/2/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: E }, message: "must NOT have additional properties" };
                        e === null ? e = [B] : e.push(B), s++;
                    }
                if (d.from !== void 0 && o.call(d, "from") && d.from !== "history") {
                    let E = { instancePath: t + "/source/from", schemaPath: "#/$defs/Source/oneOf/2/properties/from/const", keyword: "const", params: { allowedValue: "history" }, message: "must be equal to constant" };
                    e === null ? e = [E] : e.push(E), s++;
                }
                if (d.names !== void 0 && o.call(d, "names")) {
                    let E = d.names;
                    if (!(E === "none" || E === "group" || E === "always")) {
                        let B = { instancePath: t + "/source/names", schemaPath: "#/$defs/Source/oneOf/2/properties/names/enum", keyword: "enum", params: { allowedValues: le.oneOf[2].properties.names.enum }, message: "must be equal to one of the allowed values" };
                        e === null ? e = [B] : e.push(B), s++;
                    }
                }
            }
            else {
                let E = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                e === null ? e = [E] : e.push(E), s++;
            }
            var g = _ === s;
            if (g && k)
                k = !1, S = [S, 2];
            else {
                g && (k = !0, S = 2, y !== !0 && (y = !0));
                let E = s, B = s, de = !0, Se = s;
                if (d && typeof d == "object" && !Array.isArray(d) && d.anchor !== void 0 && o.call(d, "anchor") && d.anchor !== "named") {
                    let q = {};
                    e === null ? e = [q] : e.push(q), s++;
                }
                var $ = Se === s;
                s = B, e !== null && (B ? e.length = B : e = null);
                let ne;
                if ($) {
                    let q = s;
                    if (d && typeof d == "object" && !Array.isArray(d) && (d.outlet === void 0 || !o.call(d, "outlet"))) {
                        let z = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/then/required", keyword: "required", params: { missingProperty: "outlet" }, message: "must have required property 'outlet'" };
                        e === null ? e = [z] : e.push(z), s++;
                    }
                    var $ = q === s;
                    de = $, ne = "then";
                }
                else {
                    let q = s, C = s, z = s;
                    if (d && typeof d == "object" && !Array.isArray(d)) {
                        let oe;
                        if ((d.outlet === void 0 || !o.call(d, "outlet")) && (oe = "outlet")) {
                            let Pe = {};
                            e === null ? e = [Pe] : e.push(Pe), s++;
                        }
                    }
                    var w = z === s;
                    if (w) {
                        let oe = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/else/not", keyword: "not", params: {}, message: "must NOT be valid" };
                        e === null ? e = [oe] : e.push(oe), s++;
                    }
                    else
                        s = C, e !== null && (C ? e.length = C : e = null);
                    var $ = q === s;
                    de = $, ne = "else";
                }
                if (!de) {
                    let q = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/if", keyword: "if", params: { failingKeyword: ne }, message: 'must match "' + ne + '" schema' };
                    e === null ? e = [q] : e.push(q), s++;
                }
                if (d && typeof d == "object" && !Array.isArray(d)) {
                    if (d.from === void 0 || !o.call(d, "from")) {
                        let q = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/required", keyword: "required", params: { missingProperty: "from" }, message: "must have required property 'from'" };
                        e === null ? e = [q] : e.push(q), s++;
                    }
                    if (d.anchor === void 0 || !o.call(d, "anchor")) {
                        let q = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/required", keyword: "required", params: { missingProperty: "anchor" }, message: "must have required property 'anchor'" };
                        e === null ? e = [q] : e.push(q), s++;
                    }
                    for (let q of Object.keys(d))
                        if (!(q === "from" || q === "anchor" || q === "outlet")) {
                            let C = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: q }, message: "must NOT have additional properties" };
                            e === null ? e = [C] : e.push(C), s++;
                        }
                    if (d.from !== void 0 && o.call(d, "from") && d.from !== "lore") {
                        let q = { instancePath: t + "/source/from", schemaPath: "#/$defs/Source/oneOf/3/properties/from/const", keyword: "const", params: { allowedValue: "lore" }, message: "must be equal to constant" };
                        e === null ? e = [q] : e.push(q), s++;
                    }
                    if (d.anchor !== void 0 && o.call(d, "anchor")) {
                        let q = d.anchor;
                        if (!(q === "before_character" || q === "after_character" || q === "before_examples" || q === "after_examples" || q === "before_scenario" || q === "after_scenario" || q === "author_note_top" || q === "author_note_bottom" || q === "prompt_top" || q === "prompt_bottom" || q === "before_chat" || q === "named")) {
                            let C = { instancePath: t + "/source/anchor", schemaPath: "#/$defs/Source/oneOf/3/properties/anchor/enum", keyword: "enum", params: { allowedValues: le.oneOf[3].properties.anchor.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [C] : e.push(C), s++;
                        }
                    }
                    if (d.outlet !== void 0 && o.call(d, "outlet")) {
                        let q = d.outlet;
                        if (typeof q == "string") {
                            if (N(q) < 1) {
                                let C = { instancePath: t + "/source/outlet", schemaPath: "#/$defs/Source/oneOf/3/properties/outlet/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [C] : e.push(C), s++;
                            }
                        }
                        else {
                            let C = { instancePath: t + "/source/outlet", schemaPath: "#/$defs/Source/oneOf/3/properties/outlet/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [C] : e.push(C), s++;
                        }
                    }
                }
                else {
                    let q = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [q] : e.push(q), s++;
                }
                var g = E === s;
                if (g && k)
                    k = !1, S = [S, 3];
                else {
                    g && (k = !0, S = 3, y !== !0 && (y = !0));
                    let q = s;
                    if (d && typeof d == "object" && !Array.isArray(d)) {
                        if (d.from === void 0 || !o.call(d, "from")) {
                            let z = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/4/required", keyword: "required", params: { missingProperty: "from" }, message: "must have required property 'from'" };
                            e === null ? e = [z] : e.push(z), s++;
                        }
                        if (d.name === void 0 || !o.call(d, "name")) {
                            let z = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/4/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                            e === null ? e = [z] : e.push(z), s++;
                        }
                        for (let z of Object.keys(d))
                            if (!(z === "from" || z === "name")) {
                                let K = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/4/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: z }, message: "must NOT have additional properties" };
                                e === null ? e = [K] : e.push(K), s++;
                            }
                        if (d.from !== void 0 && o.call(d, "from") && d.from !== "channel") {
                            let z = { instancePath: t + "/source/from", schemaPath: "#/$defs/Source/oneOf/4/properties/from/const", keyword: "const", params: { allowedValue: "channel" }, message: "must be equal to constant" };
                            e === null ? e = [z] : e.push(z), s++;
                        }
                        if (d.name !== void 0 && o.call(d, "name")) {
                            let z = d.name;
                            if (typeof z == "string") {
                                if (N(z) < 1) {
                                    let K = { instancePath: t + "/source/name", schemaPath: "#/$defs/Source/oneOf/4/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                    e === null ? e = [K] : e.push(K), s++;
                                }
                            }
                            else {
                                let K = { instancePath: t + "/source/name", schemaPath: "#/$defs/Source/oneOf/4/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                e === null ? e = [K] : e.push(K), s++;
                            }
                        }
                    }
                    else {
                        let z = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf/4/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                        e === null ? e = [z] : e.push(z), s++;
                    }
                    var g = q === s;
                    g && k ? (k = !1, S = [S, 4]) : g && (k = !0, S = 4, y !== !0 && (y = !0));
                }
            }
        }
        if (k)
            s = h, e !== null && (h ? e.length = h : e = null);
        else {
            let _ = { instancePath: t + "/source", schemaPath: "#/$defs/Source/oneOf", keyword: "oneOf", params: { passingSchemas: S }, message: "must match exactly one schema in oneOf" };
            e === null ? e = [_] : e.push(_), s++;
        }
    }
    if (r.placement !== void 0 && o.call(r, "placement")) {
        let d = r.placement, h = s, k = !1, S = null, L = s;
        V(d, { instancePath: t + "/placement", parentData: r, parentDataProperty: "placement", rootData: v, dynamicAnchors: j }) || (e = e === null ? V.errors : e.concat(V.errors), s = e.length);
        var x = L === s;
        if (x) {
            k = !0, S = 0;
            var I = !0;
        }
        let D = s;
        W(d, { instancePath: t + "/placement", parentData: r, parentDataProperty: "placement", rootData: v, dynamicAnchors: j }) || (e = e === null ? W.errors : e.concat(W.errors), s = e.length);
        var x = D === s;
        if (x && k ? (k = !1, S = [S, 1]) : x && (k = !0, S = 1, I !== !0 && (I = !0)), k)
            s = h, e !== null && (h ? e.length = h : e = null);
        else {
            let _ = { instancePath: t + "/placement", schemaPath: "#/properties/placement/oneOf", keyword: "oneOf", params: { passingSchemas: S }, message: "must match exactly one schema in oneOf" };
            e === null ? e = [_] : e.push(_), s++;
        }
    }
    if (r.when !== void 0 && o.call(r, "when")) {
        let d = r.when;
        if (typeof d == "string") {
            if (N(d) < 1) {
                let h = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [h] : e.push(h), s++;
            }
        }
        else {
            let h = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [h] : e.push(h), s++;
        }
    }
    if (r.on !== void 0 && o.call(r, "on")) {
        let d = r.on;
        if (Array.isArray(d)) {
            if (d.length < 1) {
                let L = { instancePath: t + "/on", schemaPath: "#/properties/on/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [L] : e.push(L), s++;
            }
            let h = d.length;
            for (let L = 0; L < h; L++) {
                let D = d[L];
                if (!(D === "normal" || D === "continue" || D === "regenerate" || D === "swipe" || D === "impersonate" || D === "quiet")) {
                    let _ = { instancePath: t + "/on/" + L, schemaPath: "#/$defs/GenerationType/enum", keyword: "enum", params: { allowedValues: Ee.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [_] : e.push(_), s++;
                }
            }
            let k = d.length, S;
            if (k > 1) {
                e: for (; k--;)
                    for (S = k; S--;)
                        if (R(d[k], d[S])) {
                            let L = { instancePath: t + "/on", schemaPath: "#/properties/on/uniqueItems", keyword: "uniqueItems", params: { i: k, j: S }, message: "must NOT have duplicate items (items ## " + S + " and " + k + " are identical)" };
                            e === null ? e = [L] : e.push(L), s++;
                            break e;
                        }
            }
        }
        else {
            let h = { instancePath: t + "/on", schemaPath: "#/properties/on/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [h] : e.push(h), s++;
        }
    }
    if (r.toggle !== void 0 && o.call(r, "toggle")) {
        let d = r.toggle;
        if (d && typeof d == "object" && !Array.isArray(d)) {
            if (d.default === void 0 || !o.call(d, "default")) {
                let h = { instancePath: t + "/toggle", schemaPath: "#/properties/toggle/required", keyword: "required", params: { missingProperty: "default" }, message: "must have required property 'default'" };
                e === null ? e = [h] : e.push(h), s++;
            }
            for (let h of Object.keys(d))
                if (!(h === "default" || h === "label")) {
                    let k = { instancePath: t + "/toggle", schemaPath: "#/properties/toggle/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: h }, message: "must NOT have additional properties" };
                    e === null ? e = [k] : e.push(k), s++;
                }
            if (d.default !== void 0 && o.call(d, "default") && typeof d.default != "boolean") {
                let h = { instancePath: t + "/toggle/default", schemaPath: "#/properties/toggle/properties/default/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [h] : e.push(h), s++;
            }
            if (d.label !== void 0 && o.call(d, "label") && typeof d.label != "string") {
                let h = { instancePath: t + "/toggle/label", schemaPath: "#/properties/toggle/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [h] : e.push(h), s++;
            }
        }
        else {
            let h = { instancePath: t + "/toggle", schemaPath: "#/properties/toggle/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [h] : e.push(h), s++;
        }
    }
    if (r.evaluate !== void 0 && o.call(r, "evaluate")) {
        let d = r.evaluate;
        if (!(d === "early" || d === "normal" || d === "late")) {
            let h = { instancePath: t + "/evaluate", schemaPath: "#/properties/evaluate/enum", keyword: "enum", params: { allowedValues: be.properties.evaluate.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [h] : e.push(h), s++;
        }
    }
    if (r.override !== void 0 && o.call(r, "override")) {
        let d = r.override;
        if (!(d === "card.system_prompt" || d === "card.post_history")) {
            let h = { instancePath: t + "/override", schemaPath: "#/properties/override/enum", keyword: "enum", params: { allowedValues: be.properties.override.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [h] : e.push(h), s++;
        }
    }
    if (r.keep_empty !== void 0 && o.call(r, "keep_empty") && typeof r.keep_empty != "boolean") {
        let d = { instancePath: t + "/keep_empty", schemaPath: "#/properties/keep_empty/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [d] : e.push(d), s++;
    }
    if (r.starts_reply !== void 0 && o.call(r, "starts_reply") && typeof r.starts_reply != "boolean") {
        let d = { instancePath: t + "/starts_reply", schemaPath: "#/properties/starts_reply/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [d] : e.push(d), s++;
    }
}
else {
    let d = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [d] : e.push(d), s++;
} return X.errors = e, s === 0; }
X.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var me = { oneOf: [{ type: "object", additionalProperties: !1, properties: { op: { enum: ["set", "push", "remove"] }, var: { type: "string", pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" }, value: { type: "string" }, as: { enum: ["text", "number", "bool", "json"] } }, required: ["op", "var", "value"] }, { type: "object", additionalProperties: !1, properties: { op: { enum: ["append", "add"] }, var: { type: "string", pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" }, value: { type: "string" } }, required: ["op", "var", "value"] }, { type: "object", additionalProperties: !1, properties: { op: { enum: ["unset", "pop", "shift"] }, var: { type: "string", pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" } }, required: ["op", "var"] }, { type: "object", additionalProperties: !1, properties: { op: { const: "merge" }, var: { type: "string", pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" }, value: { type: "string" }, key: { type: "string", minLength: 1 } }, required: ["op", "var", "value"] }, { type: "object", additionalProperties: !1, properties: { op: { const: "patch" }, var: { type: "string", pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" }, value: { type: "string" } }, required: ["op", "var", "value"] }] }, Ie = new RegExp("^[imsu]*$", "u"), ie = new RegExp("^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$", "u");
function Y(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = Y.evaluated; if (P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0), r && typeof r == "object" && !Array.isArray(r)) {
    if (r.id === void 0 || !o.call(r, "id")) {
        let n = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.pattern === void 0 || !o.call(r, "pattern")) {
        let n = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "pattern" }, message: "must have required property 'pattern'" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.ops === void 0 || !o.call(r, "ops")) {
        let n = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "ops" }, message: "must have required property 'ops'" };
        e === null ? e = [n] : e.push(n), s++;
    }
    for (let n of Object.keys(r))
        if (!(n === "id" || n === "pattern" || n === "flags" || n === "when" || n === "ops" || n === "strip")) {
            let a = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
            e === null ? e = [a] : e.push(a), s++;
        }
    if (r.id !== void 0 && o.call(r, "id")) {
        let n = r.id;
        if (typeof n == "string") {
            if (!T.test(n)) {
                let a = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [a] : e.push(a), s++;
            }
        }
        else {
            let a = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.pattern !== void 0 && o.call(r, "pattern")) {
        let n = r.pattern;
        if (typeof n == "string") {
            if (N(n) < 1) {
                let a = { instancePath: t + "/pattern", schemaPath: "#/properties/pattern/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [a] : e.push(a), s++;
            }
        }
        else {
            let a = { instancePath: t + "/pattern", schemaPath: "#/properties/pattern/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.flags !== void 0 && o.call(r, "flags")) {
        let n = r.flags;
        if (typeof n == "string") {
            if (!Ie.test(n)) {
                let a = { instancePath: t + "/flags", schemaPath: "#/properties/flags/pattern", keyword: "pattern", params: { pattern: "^[imsu]*$" }, message: 'must match pattern "^[imsu]*$"' };
                e === null ? e = [a] : e.push(a), s++;
            }
        }
        else {
            let a = { instancePath: t + "/flags", schemaPath: "#/properties/flags/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.when !== void 0 && o.call(r, "when")) {
        let n = r.when;
        if (typeof n == "string") {
            if (N(n) < 1) {
                let a = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [a] : e.push(a), s++;
            }
        }
        else {
            let a = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.ops !== void 0 && o.call(r, "ops")) {
        let n = r.ops;
        if (Array.isArray(n)) {
            if (n.length < 1) {
                let i = { instancePath: t + "/ops", schemaPath: "#/properties/ops/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [i] : e.push(i), s++;
            }
            let a = n.length;
            for (let i = 0; i < a; i++) {
                let l = n[i], c = s, f = !1, u = null, b = s;
                if (l && typeof l == "object" && !Array.isArray(l)) {
                    if (l.op === void 0 || !o.call(l, "op")) {
                        let g = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/0/required", keyword: "required", params: { missingProperty: "op" }, message: "must have required property 'op'" };
                        e === null ? e = [g] : e.push(g), s++;
                    }
                    if (l.var === void 0 || !o.call(l, "var")) {
                        let g = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/0/required", keyword: "required", params: { missingProperty: "var" }, message: "must have required property 'var'" };
                        e === null ? e = [g] : e.push(g), s++;
                    }
                    if (l.value === void 0 || !o.call(l, "value")) {
                        let g = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/0/required", keyword: "required", params: { missingProperty: "value" }, message: "must have required property 'value'" };
                        e === null ? e = [g] : e.push(g), s++;
                    }
                    for (let g of Object.keys(l))
                        if (!(g === "op" || g === "var" || g === "value" || g === "as")) {
                            let $ = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/0/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: g }, message: "must NOT have additional properties" };
                            e === null ? e = [$] : e.push($), s++;
                        }
                    if (l.op !== void 0 && o.call(l, "op")) {
                        let g = l.op;
                        if (!(g === "set" || g === "push" || g === "remove")) {
                            let $ = { instancePath: t + "/ops/" + i + "/op", schemaPath: "#/$defs/CaptureOp/oneOf/0/properties/op/enum", keyword: "enum", params: { allowedValues: me.oneOf[0].properties.op.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [$] : e.push($), s++;
                        }
                    }
                    if (l.var !== void 0 && o.call(l, "var")) {
                        let g = l.var;
                        if (typeof g == "string") {
                            if (!ie.test(g)) {
                                let $ = { instancePath: t + "/ops/" + i + "/var", schemaPath: "#/$defs/CaptureOp/oneOf/0/properties/var/pattern", keyword: "pattern", params: { pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" }, message: 'must match pattern "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$"' };
                                e === null ? e = [$] : e.push($), s++;
                            }
                        }
                        else {
                            let $ = { instancePath: t + "/ops/" + i + "/var", schemaPath: "#/$defs/CaptureOp/oneOf/0/properties/var/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [$] : e.push($), s++;
                        }
                    }
                    if (l.value !== void 0 && o.call(l, "value") && typeof l.value != "string") {
                        let g = { instancePath: t + "/ops/" + i + "/value", schemaPath: "#/$defs/CaptureOp/oneOf/0/properties/value/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        e === null ? e = [g] : e.push(g), s++;
                    }
                    if (l.as !== void 0 && o.call(l, "as")) {
                        let g = l.as;
                        if (!(g === "text" || g === "number" || g === "bool" || g === "json")) {
                            let $ = { instancePath: t + "/ops/" + i + "/as", schemaPath: "#/$defs/CaptureOp/oneOf/0/properties/as/enum", keyword: "enum", params: { allowedValues: me.oneOf[0].properties.as.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [$] : e.push($), s++;
                        }
                    }
                }
                else {
                    let g = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [g] : e.push(g), s++;
                }
                var p = b === s;
                if (p) {
                    f = !0, u = 0;
                    var m = !0;
                }
                let y = s;
                if (l && typeof l == "object" && !Array.isArray(l)) {
                    if (l.op === void 0 || !o.call(l, "op")) {
                        let g = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/1/required", keyword: "required", params: { missingProperty: "op" }, message: "must have required property 'op'" };
                        e === null ? e = [g] : e.push(g), s++;
                    }
                    if (l.var === void 0 || !o.call(l, "var")) {
                        let g = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/1/required", keyword: "required", params: { missingProperty: "var" }, message: "must have required property 'var'" };
                        e === null ? e = [g] : e.push(g), s++;
                    }
                    if (l.value === void 0 || !o.call(l, "value")) {
                        let g = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/1/required", keyword: "required", params: { missingProperty: "value" }, message: "must have required property 'value'" };
                        e === null ? e = [g] : e.push(g), s++;
                    }
                    for (let g of Object.keys(l))
                        if (!(g === "op" || g === "var" || g === "value")) {
                            let $ = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: g }, message: "must NOT have additional properties" };
                            e === null ? e = [$] : e.push($), s++;
                        }
                    if (l.op !== void 0 && o.call(l, "op")) {
                        let g = l.op;
                        if (!(g === "append" || g === "add")) {
                            let $ = { instancePath: t + "/ops/" + i + "/op", schemaPath: "#/$defs/CaptureOp/oneOf/1/properties/op/enum", keyword: "enum", params: { allowedValues: me.oneOf[1].properties.op.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [$] : e.push($), s++;
                        }
                    }
                    if (l.var !== void 0 && o.call(l, "var")) {
                        let g = l.var;
                        if (typeof g == "string") {
                            if (!ie.test(g)) {
                                let $ = { instancePath: t + "/ops/" + i + "/var", schemaPath: "#/$defs/CaptureOp/oneOf/1/properties/var/pattern", keyword: "pattern", params: { pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" }, message: 'must match pattern "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$"' };
                                e === null ? e = [$] : e.push($), s++;
                            }
                        }
                        else {
                            let $ = { instancePath: t + "/ops/" + i + "/var", schemaPath: "#/$defs/CaptureOp/oneOf/1/properties/var/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [$] : e.push($), s++;
                        }
                    }
                    if (l.value !== void 0 && o.call(l, "value") && typeof l.value != "string") {
                        let g = { instancePath: t + "/ops/" + i + "/value", schemaPath: "#/$defs/CaptureOp/oneOf/1/properties/value/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        e === null ? e = [g] : e.push(g), s++;
                    }
                }
                else {
                    let g = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [g] : e.push(g), s++;
                }
                var p = y === s;
                if (p && f)
                    f = !1, u = [u, 1];
                else {
                    p && (f = !0, u = 1, m !== !0 && (m = !0));
                    let g = s;
                    if (l && typeof l == "object" && !Array.isArray(l)) {
                        if (l.op === void 0 || !o.call(l, "op")) {
                            let w = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/2/required", keyword: "required", params: { missingProperty: "op" }, message: "must have required property 'op'" };
                            e === null ? e = [w] : e.push(w), s++;
                        }
                        if (l.var === void 0 || !o.call(l, "var")) {
                            let w = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/2/required", keyword: "required", params: { missingProperty: "var" }, message: "must have required property 'var'" };
                            e === null ? e = [w] : e.push(w), s++;
                        }
                        for (let w of Object.keys(l))
                            if (!(w === "op" || w === "var")) {
                                let I = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/2/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: w }, message: "must NOT have additional properties" };
                                e === null ? e = [I] : e.push(I), s++;
                            }
                        if (l.op !== void 0 && o.call(l, "op")) {
                            let w = l.op;
                            if (!(w === "unset" || w === "pop" || w === "shift")) {
                                let I = { instancePath: t + "/ops/" + i + "/op", schemaPath: "#/$defs/CaptureOp/oneOf/2/properties/op/enum", keyword: "enum", params: { allowedValues: me.oneOf[2].properties.op.enum }, message: "must be equal to one of the allowed values" };
                                e === null ? e = [I] : e.push(I), s++;
                            }
                        }
                        if (l.var !== void 0 && o.call(l, "var")) {
                            let w = l.var;
                            if (typeof w == "string") {
                                if (!ie.test(w)) {
                                    let I = { instancePath: t + "/ops/" + i + "/var", schemaPath: "#/$defs/CaptureOp/oneOf/2/properties/var/pattern", keyword: "pattern", params: { pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" }, message: 'must match pattern "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$"' };
                                    e === null ? e = [I] : e.push(I), s++;
                                }
                            }
                            else {
                                let I = { instancePath: t + "/ops/" + i + "/var", schemaPath: "#/$defs/CaptureOp/oneOf/2/properties/var/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                e === null ? e = [I] : e.push(I), s++;
                            }
                        }
                    }
                    else {
                        let w = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                        e === null ? e = [w] : e.push(w), s++;
                    }
                    var p = g === s;
                    if (p && f)
                        f = !1, u = [u, 2];
                    else {
                        p && (f = !0, u = 2, m !== !0 && (m = !0));
                        let w = s;
                        if (l && typeof l == "object" && !Array.isArray(l)) {
                            if (l.op === void 0 || !o.call(l, "op")) {
                                let x = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/3/required", keyword: "required", params: { missingProperty: "op" }, message: "must have required property 'op'" };
                                e === null ? e = [x] : e.push(x), s++;
                            }
                            if (l.var === void 0 || !o.call(l, "var")) {
                                let x = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/3/required", keyword: "required", params: { missingProperty: "var" }, message: "must have required property 'var'" };
                                e === null ? e = [x] : e.push(x), s++;
                            }
                            if (l.value === void 0 || !o.call(l, "value")) {
                                let x = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/3/required", keyword: "required", params: { missingProperty: "value" }, message: "must have required property 'value'" };
                                e === null ? e = [x] : e.push(x), s++;
                            }
                            for (let x of Object.keys(l))
                                if (!(x === "op" || x === "var" || x === "value" || x === "key")) {
                                    let d = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/3/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: x }, message: "must NOT have additional properties" };
                                    e === null ? e = [d] : e.push(d), s++;
                                }
                            if (l.op !== void 0 && o.call(l, "op") && l.op !== "merge") {
                                let x = { instancePath: t + "/ops/" + i + "/op", schemaPath: "#/$defs/CaptureOp/oneOf/3/properties/op/const", keyword: "const", params: { allowedValue: "merge" }, message: "must be equal to constant" };
                                e === null ? e = [x] : e.push(x), s++;
                            }
                            if (l.var !== void 0 && o.call(l, "var")) {
                                let x = l.var;
                                if (typeof x == "string") {
                                    if (!ie.test(x)) {
                                        let d = { instancePath: t + "/ops/" + i + "/var", schemaPath: "#/$defs/CaptureOp/oneOf/3/properties/var/pattern", keyword: "pattern", params: { pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" }, message: 'must match pattern "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$"' };
                                        e === null ? e = [d] : e.push(d), s++;
                                    }
                                }
                                else {
                                    let d = { instancePath: t + "/ops/" + i + "/var", schemaPath: "#/$defs/CaptureOp/oneOf/3/properties/var/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                    e === null ? e = [d] : e.push(d), s++;
                                }
                            }
                            if (l.value !== void 0 && o.call(l, "value") && typeof l.value != "string") {
                                let x = { instancePath: t + "/ops/" + i + "/value", schemaPath: "#/$defs/CaptureOp/oneOf/3/properties/value/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                e === null ? e = [x] : e.push(x), s++;
                            }
                            if (l.key !== void 0 && o.call(l, "key")) {
                                let x = l.key;
                                if (typeof x == "string") {
                                    if (N(x) < 1) {
                                        let d = { instancePath: t + "/ops/" + i + "/key", schemaPath: "#/$defs/CaptureOp/oneOf/3/properties/key/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                        e === null ? e = [d] : e.push(d), s++;
                                    }
                                }
                                else {
                                    let d = { instancePath: t + "/ops/" + i + "/key", schemaPath: "#/$defs/CaptureOp/oneOf/3/properties/key/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                    e === null ? e = [d] : e.push(d), s++;
                                }
                            }
                        }
                        else {
                            let x = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                            e === null ? e = [x] : e.push(x), s++;
                        }
                        var p = w === s;
                        if (p && f)
                            f = !1, u = [u, 3];
                        else {
                            p && (f = !0, u = 3, m !== !0 && (m = !0));
                            let x = s;
                            if (l && typeof l == "object" && !Array.isArray(l)) {
                                if (l.op === void 0 || !o.call(l, "op")) {
                                    let h = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/4/required", keyword: "required", params: { missingProperty: "op" }, message: "must have required property 'op'" };
                                    e === null ? e = [h] : e.push(h), s++;
                                }
                                if (l.var === void 0 || !o.call(l, "var")) {
                                    let h = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/4/required", keyword: "required", params: { missingProperty: "var" }, message: "must have required property 'var'" };
                                    e === null ? e = [h] : e.push(h), s++;
                                }
                                if (l.value === void 0 || !o.call(l, "value")) {
                                    let h = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/4/required", keyword: "required", params: { missingProperty: "value" }, message: "must have required property 'value'" };
                                    e === null ? e = [h] : e.push(h), s++;
                                }
                                for (let h of Object.keys(l))
                                    if (!(h === "op" || h === "var" || h === "value")) {
                                        let k = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/4/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: h }, message: "must NOT have additional properties" };
                                        e === null ? e = [k] : e.push(k), s++;
                                    }
                                if (l.op !== void 0 && o.call(l, "op") && l.op !== "patch") {
                                    let h = { instancePath: t + "/ops/" + i + "/op", schemaPath: "#/$defs/CaptureOp/oneOf/4/properties/op/const", keyword: "const", params: { allowedValue: "patch" }, message: "must be equal to constant" };
                                    e === null ? e = [h] : e.push(h), s++;
                                }
                                if (l.var !== void 0 && o.call(l, "var")) {
                                    let h = l.var;
                                    if (typeof h == "string") {
                                        if (!ie.test(h)) {
                                            let k = { instancePath: t + "/ops/" + i + "/var", schemaPath: "#/$defs/CaptureOp/oneOf/4/properties/var/pattern", keyword: "pattern", params: { pattern: "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$" }, message: 'must match pattern "^chat\\.[a-z][a-z0-9_]{0,63}(\\.[A-Za-z0-9_]{1,64})*$"' };
                                            e === null ? e = [k] : e.push(k), s++;
                                        }
                                    }
                                    else {
                                        let k = { instancePath: t + "/ops/" + i + "/var", schemaPath: "#/$defs/CaptureOp/oneOf/4/properties/var/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                        e === null ? e = [k] : e.push(k), s++;
                                    }
                                }
                                if (l.value !== void 0 && o.call(l, "value") && typeof l.value != "string") {
                                    let h = { instancePath: t + "/ops/" + i + "/value", schemaPath: "#/$defs/CaptureOp/oneOf/4/properties/value/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                    e === null ? e = [h] : e.push(h), s++;
                                }
                            }
                            else {
                                let h = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf/4/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                                e === null ? e = [h] : e.push(h), s++;
                            }
                            var p = x === s;
                            p && f ? (f = !1, u = [u, 4]) : p && (f = !0, u = 4, m !== !0 && (m = !0));
                        }
                    }
                }
                if (f)
                    s = c, e !== null && (c ? e.length = c : e = null);
                else {
                    let g = { instancePath: t + "/ops/" + i, schemaPath: "#/$defs/CaptureOp/oneOf", keyword: "oneOf", params: { passingSchemas: u }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [g] : e.push(g), s++;
                }
            }
        }
        else {
            let a = { instancePath: t + "/ops", schemaPath: "#/properties/ops/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.strip !== void 0 && o.call(r, "strip") && typeof r.strip != "boolean") {
        let n = { instancePath: t + "/strip", schemaPath: "#/properties/strip/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [n] : e.push(n), s++;
    }
}
else {
    let n = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [n] : e.push(n), s++;
} return Y.errors = e, s === 0; }
Y.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var ue = { type: "object", additionalProperties: !1, properties: { id: { $ref: "#/$defs/Id" }, name: { type: "string" }, description: { type: "string" }, group: { $ref: "#/$defs/Id" }, find: { type: "string", minLength: 1 }, flags: { type: "string", pattern: "^[gimsu]*$", description: "Each flag at most once (spec 10)." }, replace: { type: "string" }, trim: { type: "array", items: { type: "string" } }, inputs: { type: "array", minItems: 1, uniqueItems: !0, items: { enum: ["assistant", "user", "reasoning", "lore"] } }, effects: { type: "array", minItems: 1, uniqueItems: !0, items: { enum: ["display", "prompt", "stored"] } }, depth: { type: "object", additionalProperties: !1, properties: { min: { type: "integer", minimum: 0 }, max: { type: "integer", minimum: 0 } } }, on_edit: { type: "boolean" }, enabled: { type: "boolean" }, when: { $ref: "#/$defs/Expr" }, profile: { enum: ["portable", "native"] } }, required: ["id", "find", "inputs", "effects"] }, De = new RegExp("^[gimsu]*$", "u");
function ee(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = ee.evaluated; if (P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0), r && typeof r == "object" && !Array.isArray(r)) {
    if (r.id === void 0 || !o.call(r, "id")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.find === void 0 || !o.call(r, "find")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "find" }, message: "must have required property 'find'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.inputs === void 0 || !o.call(r, "inputs")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "inputs" }, message: "must have required property 'inputs'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.effects === void 0 || !o.call(r, "effects")) {
        let m = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "effects" }, message: "must have required property 'effects'" };
        e === null ? e = [m] : e.push(m), s++;
    }
    for (let m of Object.keys(r))
        if (!o.call(ue.properties, m)) {
            let p = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: m }, message: "must NOT have additional properties" };
            e === null ? e = [p] : e.push(p), s++;
        }
    if (r.id !== void 0 && o.call(r, "id")) {
        let m = r.id;
        if (typeof m == "string") {
            if (!T.test(m)) {
                let p = { instancePath: t + "/id", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/id", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.name !== void 0 && o.call(r, "name") && typeof r.name != "string") {
        let m = { instancePath: t + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.description !== void 0 && o.call(r, "description") && typeof r.description != "string") {
        let m = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.group !== void 0 && o.call(r, "group")) {
        let m = r.group;
        if (typeof m == "string") {
            if (!T.test(m)) {
                let p = { instancePath: t + "/group", schemaPath: "#/$defs/Id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"' };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/group", schemaPath: "#/$defs/Id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.find !== void 0 && o.call(r, "find")) {
        let m = r.find;
        if (typeof m == "string") {
            if (N(m) < 1) {
                let p = { instancePath: t + "/find", schemaPath: "#/properties/find/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/find", schemaPath: "#/properties/find/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.flags !== void 0 && o.call(r, "flags")) {
        let m = r.flags;
        if (typeof m == "string") {
            if (!De.test(m)) {
                let p = { instancePath: t + "/flags", schemaPath: "#/properties/flags/pattern", keyword: "pattern", params: { pattern: "^[gimsu]*$" }, message: 'must match pattern "^[gimsu]*$"' };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/flags", schemaPath: "#/properties/flags/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.replace !== void 0 && o.call(r, "replace") && typeof r.replace != "string") {
        let m = { instancePath: t + "/replace", schemaPath: "#/properties/replace/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.trim !== void 0 && o.call(r, "trim")) {
        let m = r.trim;
        if (Array.isArray(m)) {
            let p = m.length;
            for (let n = 0; n < p; n++)
                if (typeof m[n] != "string") {
                    let a = { instancePath: t + "/trim/" + n, schemaPath: "#/properties/trim/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [a] : e.push(a), s++;
                }
        }
        else {
            let p = { instancePath: t + "/trim", schemaPath: "#/properties/trim/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.inputs !== void 0 && o.call(r, "inputs")) {
        let m = r.inputs;
        if (Array.isArray(m)) {
            if (m.length < 1) {
                let i = { instancePath: t + "/inputs", schemaPath: "#/properties/inputs/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [i] : e.push(i), s++;
            }
            let p = m.length;
            for (let i = 0; i < p; i++) {
                let l = m[i];
                if (!(l === "assistant" || l === "user" || l === "reasoning" || l === "lore")) {
                    let c = { instancePath: t + "/inputs/" + i, schemaPath: "#/properties/inputs/items/enum", keyword: "enum", params: { allowedValues: ue.properties.inputs.items.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [c] : e.push(c), s++;
                }
            }
            let n = m.length, a;
            if (n > 1) {
                e: for (; n--;)
                    for (a = n; a--;)
                        if (R(m[n], m[a])) {
                            let i = { instancePath: t + "/inputs", schemaPath: "#/properties/inputs/uniqueItems", keyword: "uniqueItems", params: { i: n, j: a }, message: "must NOT have duplicate items (items ## " + a + " and " + n + " are identical)" };
                            e === null ? e = [i] : e.push(i), s++;
                            break e;
                        }
            }
        }
        else {
            let p = { instancePath: t + "/inputs", schemaPath: "#/properties/inputs/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.effects !== void 0 && o.call(r, "effects")) {
        let m = r.effects;
        if (Array.isArray(m)) {
            if (m.length < 1) {
                let i = { instancePath: t + "/effects", schemaPath: "#/properties/effects/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [i] : e.push(i), s++;
            }
            let p = m.length;
            for (let i = 0; i < p; i++) {
                let l = m[i];
                if (!(l === "display" || l === "prompt" || l === "stored")) {
                    let c = { instancePath: t + "/effects/" + i, schemaPath: "#/properties/effects/items/enum", keyword: "enum", params: { allowedValues: ue.properties.effects.items.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [c] : e.push(c), s++;
                }
            }
            let n = m.length, a;
            if (n > 1) {
                e: for (; n--;)
                    for (a = n; a--;)
                        if (R(m[n], m[a])) {
                            let i = { instancePath: t + "/effects", schemaPath: "#/properties/effects/uniqueItems", keyword: "uniqueItems", params: { i: n, j: a }, message: "must NOT have duplicate items (items ## " + a + " and " + n + " are identical)" };
                            e === null ? e = [i] : e.push(i), s++;
                            break e;
                        }
            }
        }
        else {
            let p = { instancePath: t + "/effects", schemaPath: "#/properties/effects/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.depth !== void 0 && o.call(r, "depth")) {
        let m = r.depth;
        if (m && typeof m == "object" && !Array.isArray(m)) {
            for (let p of Object.keys(m))
                if (!(p === "min" || p === "max")) {
                    let n = { instancePath: t + "/depth", schemaPath: "#/properties/depth/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: p }, message: "must NOT have additional properties" };
                    e === null ? e = [n] : e.push(n), s++;
                }
            if (m.min !== void 0 && o.call(m, "min")) {
                let p = m.min;
                if (!(typeof p == "number" && !(p % 1) && !isNaN(p))) {
                    let n = { instancePath: t + "/depth/min", schemaPath: "#/properties/depth/properties/min/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [n] : e.push(n), s++;
                }
                if (typeof p == "number" && (p < 0 || isNaN(p))) {
                    let n = { instancePath: t + "/depth/min", schemaPath: "#/properties/depth/properties/min/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [n] : e.push(n), s++;
                }
            }
            if (m.max !== void 0 && o.call(m, "max")) {
                let p = m.max;
                if (!(typeof p == "number" && !(p % 1) && !isNaN(p))) {
                    let n = { instancePath: t + "/depth/max", schemaPath: "#/properties/depth/properties/max/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [n] : e.push(n), s++;
                }
                if (typeof p == "number" && (p < 0 || isNaN(p))) {
                    let n = { instancePath: t + "/depth/max", schemaPath: "#/properties/depth/properties/max/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [n] : e.push(n), s++;
                }
            }
        }
        else {
            let p = { instancePath: t + "/depth", schemaPath: "#/properties/depth/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.on_edit !== void 0 && o.call(r, "on_edit") && typeof r.on_edit != "boolean") {
        let m = { instancePath: t + "/on_edit", schemaPath: "#/properties/on_edit/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.enabled !== void 0 && o.call(r, "enabled") && typeof r.enabled != "boolean") {
        let m = { instancePath: t + "/enabled", schemaPath: "#/properties/enabled/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [m] : e.push(m), s++;
    }
    if (r.when !== void 0 && o.call(r, "when")) {
        let m = r.when;
        if (typeof m == "string") {
            if (N(m) < 1) {
                let p = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [p] : e.push(p), s++;
            }
        }
        else {
            let p = { instancePath: t + "/when", schemaPath: "#/$defs/Expr/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
    if (r.profile !== void 0 && o.call(r, "profile")) {
        let m = r.profile;
        if (!(m === "portable" || m === "native")) {
            let p = { instancePath: t + "/profile", schemaPath: "#/properties/profile/enum", keyword: "enum", params: { allowedValues: ue.properties.profile.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [p] : e.push(p), s++;
        }
    }
}
else {
    let m = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [m] : e.push(m), s++;
} return ee.errors = e, s === 0; }
ee.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Ve = new RegExp("^[a-z0-9_.-]+@[^\\s]+$", "u"), Me = new RegExp("^[a-z0-9_-]+\\.[a-z0-9_.-]+$", "u");
function fe(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = fe.evaluated; if (P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0), r && typeof r == "object" && !Array.isArray(r)) {
    if (r.format === void 0 || !o.call(r, "format")) {
        let n = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "format" }, message: "must have required property 'format'" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.version === void 0 || !o.call(r, "version")) {
        let n = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "version" }, message: "must have required property 'version'" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.id === void 0 || !o.call(r, "id")) {
        let n = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.name === void 0 || !o.call(r, "name")) {
        let n = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.blocks === void 0 || !o.call(r, "blocks")) {
        let n = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "blocks" }, message: "must have required property 'blocks'" };
        e === null ? e = [n] : e.push(n), s++;
    }
    for (let n of Object.keys(r))
        if (!o.call(pe.properties, n)) {
            let a = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
            e === null ? e = [a] : e.push(a), s++;
        }
    if (r.$schema !== void 0 && o.call(r, "$schema") && typeof r.$schema != "string") {
        let n = { instancePath: t + "/$schema", schemaPath: "#/properties/%24schema/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.format !== void 0 && o.call(r, "format") && r.format !== "mors.preset") {
        let n = { instancePath: t + "/format", schemaPath: "#/properties/format/const", keyword: "const", params: { allowedValue: "mors.preset" }, message: "must be equal to constant" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.version !== void 0 && o.call(r, "version") && r.version !== "0.1") {
        let n = { instancePath: t + "/version", schemaPath: "#/properties/version/const", keyword: "const", params: { allowedValue: "0.1" }, message: "must be equal to constant" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.id !== void 0 && o.call(r, "id")) {
        let n = r.id;
        if (typeof n == "string") {
            if (N(n) < 1) {
                let a = { instancePath: t + "/id", schemaPath: "#/properties/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [a] : e.push(a), s++;
            }
        }
        else {
            let a = { instancePath: t + "/id", schemaPath: "#/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.name !== void 0 && o.call(r, "name")) {
        let n = r.name;
        if (typeof n == "string") {
            if (N(n) < 1) {
                let a = { instancePath: t + "/name", schemaPath: "#/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [a] : e.push(a), s++;
            }
        }
        else {
            let a = { instancePath: t + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.description !== void 0 && o.call(r, "description") && typeof r.description != "string") {
        let n = { instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.authors !== void 0 && o.call(r, "authors")) {
        let n = r.authors;
        if (Array.isArray(n)) {
            let a = n.length;
            for (let i = 0; i < a; i++)
                if (typeof n[i] != "string") {
                    let l = { instancePath: t + "/authors/" + i, schemaPath: "#/properties/authors/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [l] : e.push(l), s++;
                }
        }
        else {
            let a = { instancePath: t + "/authors", schemaPath: "#/properties/authors/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.license !== void 0 && o.call(r, "license") && typeof r.license != "string") {
        let n = { instancePath: t + "/license", schemaPath: "#/properties/license/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.homepage !== void 0 && o.call(r, "homepage") && typeof r.homepage != "string") {
        let n = { instancePath: t + "/homepage", schemaPath: "#/properties/homepage/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.preset_version !== void 0 && o.call(r, "preset_version") && typeof r.preset_version != "string") {
        let n = { instancePath: t + "/preset_version", schemaPath: "#/properties/preset_version/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.requires !== void 0 && o.call(r, "requires")) {
        let n = r.requires;
        if (n && typeof n == "object" && !Array.isArray(n)) {
            for (let a of Object.keys(n))
                if (!(a === "profiles" || a === "state" || a === "transforms")) {
                    let i = { instancePath: t + "/requires", schemaPath: "#/properties/requires/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            if (n.profiles !== void 0 && o.call(n, "profiles")) {
                let a = n.profiles;
                if (Array.isArray(a)) {
                    let i = a.length;
                    for (let f = 0; f < i; f++) {
                        let u = a[f];
                        if (!(u === "core" || u === "logic" || u === "state" || u === "transforms")) {
                            let b = { instancePath: t + "/requires/profiles/" + f, schemaPath: "#/properties/requires/properties/profiles/items/enum", keyword: "enum", params: { allowedValues: pe.properties.requires.properties.profiles.items.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [b] : e.push(b), s++;
                        }
                    }
                    let l = a.length, c;
                    if (l > 1) {
                        e: for (; l--;)
                            for (c = l; c--;)
                                if (R(a[l], a[c])) {
                                    let f = { instancePath: t + "/requires/profiles", schemaPath: "#/properties/requires/properties/profiles/uniqueItems", keyword: "uniqueItems", params: { i: l, j: c }, message: "must NOT have duplicate items (items ## " + c + " and " + l + " are identical)" };
                                    e === null ? e = [f] : e.push(f), s++;
                                    break e;
                                }
                    }
                }
                else {
                    let i = { instancePath: t + "/requires/profiles", schemaPath: "#/properties/requires/properties/profiles/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            }
            if (n.state !== void 0 && o.call(n, "state")) {
                let a = n.state;
                if (!(a === "S0" || a === "S1" || a === "S2")) {
                    let i = { instancePath: t + "/requires/state", schemaPath: "#/properties/requires/properties/state/enum", keyword: "enum", params: { allowedValues: pe.properties.requires.properties.state.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            }
            if (n.transforms !== void 0 && o.call(n, "transforms")) {
                let a = n.transforms;
                if (!(a === "portable" || a === "native")) {
                    let i = { instancePath: t + "/requires/transforms", schemaPath: "#/properties/requires/properties/transforms/enum", keyword: "enum", params: { allowedValues: pe.properties.requires.properties.transforms.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            }
        }
        else {
            let a = { instancePath: t + "/requires", schemaPath: "#/properties/requires/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.groups !== void 0 && o.call(r, "groups")) {
        let n = r.groups;
        if (Array.isArray(n)) {
            let a = n.length;
            for (let i = 0; i < a; i++)
                Z(n[i], { instancePath: t + "/groups/" + i, parentData: n, parentDataProperty: i, rootData: v, dynamicAnchors: j }) || (e = e === null ? Z.errors : e.concat(Z.errors), s = e.length);
        }
        else {
            let a = { instancePath: t + "/groups", schemaPath: "#/properties/groups/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.options !== void 0 && o.call(r, "options")) {
        let n = r.options;
        if (Array.isArray(n)) {
            let a = n.length;
            for (let i = 0; i < a; i++)
                J(n[i], { instancePath: t + "/options/" + i, parentData: n, parentDataProperty: i, rootData: v, dynamicAnchors: j }) || (e = e === null ? J.errors : e.concat(J.errors), s = e.length);
        }
        else {
            let a = { instancePath: t + "/options", schemaPath: "#/properties/options/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.variables !== void 0 && o.call(r, "variables")) {
        let n = r.variables;
        if (Array.isArray(n)) {
            let a = n.length;
            for (let i = 0; i < a; i++)
                Q(n[i], { instancePath: t + "/variables/" + i, parentData: n, parentDataProperty: i, rootData: v, dynamicAnchors: j }) || (e = e === null ? Q.errors : e.concat(Q.errors), s = e.length);
        }
        else {
            let a = { instancePath: t + "/variables", schemaPath: "#/properties/variables/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.blocks !== void 0 && o.call(r, "blocks")) {
        let n = r.blocks;
        if (Array.isArray(n)) {
            if (n.length < 1) {
                let i = { instancePath: t + "/blocks", schemaPath: "#/properties/blocks/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [i] : e.push(i), s++;
            }
            let a = n.length;
            for (let i = 0; i < a; i++)
                X(n[i], { instancePath: t + "/blocks/" + i, parentData: n, parentDataProperty: i, rootData: v, dynamicAnchors: j }) || (e = e === null ? X.errors : e.concat(X.errors), s = e.length);
        }
        else {
            let a = { instancePath: t + "/blocks", schemaPath: "#/properties/blocks/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.captures !== void 0 && o.call(r, "captures")) {
        let n = r.captures;
        if (Array.isArray(n)) {
            let a = n.length;
            for (let i = 0; i < a; i++)
                Y(n[i], { instancePath: t + "/captures/" + i, parentData: n, parentDataProperty: i, rootData: v, dynamicAnchors: j }) || (e = e === null ? Y.errors : e.concat(Y.errors), s = e.length);
        }
        else {
            let a = { instancePath: t + "/captures", schemaPath: "#/properties/captures/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.transforms !== void 0 && o.call(r, "transforms")) {
        let n = r.transforms;
        if (Array.isArray(n)) {
            let a = n.length;
            for (let i = 0; i < a; i++)
                ee(n[i], { instancePath: t + "/transforms/" + i, parentData: n, parentDataProperty: i, rootData: v, dynamicAnchors: j }) || (e = e === null ? ee.errors : e.concat(ee.errors), s = e.length);
        }
        else {
            let a = { instancePath: t + "/transforms", schemaPath: "#/properties/transforms/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.sampling !== void 0 && o.call(r, "sampling")) {
        let n = r.sampling;
        if (n && typeof n == "object" && !Array.isArray(n)) {
            for (let a of Object.keys(n))
                if (!o.call(Oe.properties, a)) {
                    let i = { instancePath: t + "/sampling", schemaPath: "#/$defs/Sampling/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            if (n.temperature !== void 0 && o.call(n, "temperature") && typeof n.temperature != "number") {
                let a = { instancePath: t + "/sampling/temperature", schemaPath: "#/$defs/Sampling/properties/temperature/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [a] : e.push(a), s++;
            }
            if (n.top_p !== void 0 && o.call(n, "top_p") && typeof n.top_p != "number") {
                let a = { instancePath: t + "/sampling/top_p", schemaPath: "#/$defs/Sampling/properties/top_p/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [a] : e.push(a), s++;
            }
            if (n.top_k !== void 0 && o.call(n, "top_k") && typeof n.top_k != "number") {
                let a = { instancePath: t + "/sampling/top_k", schemaPath: "#/$defs/Sampling/properties/top_k/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [a] : e.push(a), s++;
            }
            if (n.top_a !== void 0 && o.call(n, "top_a") && typeof n.top_a != "number") {
                let a = { instancePath: t + "/sampling/top_a", schemaPath: "#/$defs/Sampling/properties/top_a/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [a] : e.push(a), s++;
            }
            if (n.min_p !== void 0 && o.call(n, "min_p") && typeof n.min_p != "number") {
                let a = { instancePath: t + "/sampling/min_p", schemaPath: "#/$defs/Sampling/properties/min_p/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [a] : e.push(a), s++;
            }
            if (n.frequency_penalty !== void 0 && o.call(n, "frequency_penalty") && typeof n.frequency_penalty != "number") {
                let a = { instancePath: t + "/sampling/frequency_penalty", schemaPath: "#/$defs/Sampling/properties/frequency_penalty/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [a] : e.push(a), s++;
            }
            if (n.presence_penalty !== void 0 && o.call(n, "presence_penalty") && typeof n.presence_penalty != "number") {
                let a = { instancePath: t + "/sampling/presence_penalty", schemaPath: "#/$defs/Sampling/properties/presence_penalty/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [a] : e.push(a), s++;
            }
            if (n.repetition_penalty !== void 0 && o.call(n, "repetition_penalty") && typeof n.repetition_penalty != "number") {
                let a = { instancePath: t + "/sampling/repetition_penalty", schemaPath: "#/$defs/Sampling/properties/repetition_penalty/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                e === null ? e = [a] : e.push(a), s++;
            }
            if (n.reasoning_effort !== void 0 && o.call(n, "reasoning_effort")) {
                let a = n.reasoning_effort;
                if (!(a === "auto" || a === "min" || a === "low" || a === "medium" || a === "high" || a === "max")) {
                    let i = { instancePath: t + "/sampling/reasoning_effort", schemaPath: "#/$defs/Sampling/properties/reasoning_effort/enum", keyword: "enum", params: { allowedValues: Oe.properties.reasoning_effort.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            }
            if (n.bias !== void 0 && o.call(n, "bias")) {
                let a = n.bias;
                if (Array.isArray(a)) {
                    let i = a.length;
                    for (let l = 0; l < i; l++) {
                        let c = a[l];
                        if (c && typeof c == "object" && !Array.isArray(c)) {
                            if (c.text === void 0 || !o.call(c, "text")) {
                                let f = { instancePath: t + "/sampling/bias/" + l, schemaPath: "#/$defs/Sampling/properties/bias/items/required", keyword: "required", params: { missingProperty: "text" }, message: "must have required property 'text'" };
                                e === null ? e = [f] : e.push(f), s++;
                            }
                            if (c.value === void 0 || !o.call(c, "value")) {
                                let f = { instancePath: t + "/sampling/bias/" + l, schemaPath: "#/$defs/Sampling/properties/bias/items/required", keyword: "required", params: { missingProperty: "value" }, message: "must have required property 'value'" };
                                e === null ? e = [f] : e.push(f), s++;
                            }
                            for (let f of Object.keys(c))
                                if (!(f === "text" || f === "value")) {
                                    let u = { instancePath: t + "/sampling/bias/" + l, schemaPath: "#/$defs/Sampling/properties/bias/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: f }, message: "must NOT have additional properties" };
                                    e === null ? e = [u] : e.push(u), s++;
                                }
                            if (c.text !== void 0 && o.call(c, "text")) {
                                let f = c.text;
                                if (typeof f == "string") {
                                    if (N(f) < 1) {
                                        let u = { instancePath: t + "/sampling/bias/" + l + "/text", schemaPath: "#/$defs/Sampling/properties/bias/items/properties/text/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                        e === null ? e = [u] : e.push(u), s++;
                                    }
                                }
                                else {
                                    let u = { instancePath: t + "/sampling/bias/" + l + "/text", schemaPath: "#/$defs/Sampling/properties/bias/items/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                    e === null ? e = [u] : e.push(u), s++;
                                }
                            }
                            if (c.value !== void 0 && o.call(c, "value")) {
                                let f = c.value;
                                if (typeof f == "number") {
                                    if (f > 100 || isNaN(f)) {
                                        let u = { instancePath: t + "/sampling/bias/" + l + "/value", schemaPath: "#/$defs/Sampling/properties/bias/items/properties/value/maximum", keyword: "maximum", params: { comparison: "<=", limit: 100 }, message: "must be <= 100" };
                                        e === null ? e = [u] : e.push(u), s++;
                                    }
                                    if (f < -100 || isNaN(f)) {
                                        let u = { instancePath: t + "/sampling/bias/" + l + "/value", schemaPath: "#/$defs/Sampling/properties/bias/items/properties/value/minimum", keyword: "minimum", params: { comparison: ">=", limit: -100 }, message: "must be >= -100" };
                                        e === null ? e = [u] : e.push(u), s++;
                                    }
                                }
                                else {
                                    let u = { instancePath: t + "/sampling/bias/" + l + "/value", schemaPath: "#/$defs/Sampling/properties/bias/items/properties/value/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                    e === null ? e = [u] : e.push(u), s++;
                                }
                            }
                        }
                        else {
                            let f = { instancePath: t + "/sampling/bias/" + l, schemaPath: "#/$defs/Sampling/properties/bias/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                            e === null ? e = [f] : e.push(f), s++;
                        }
                    }
                }
                else {
                    let i = { instancePath: t + "/sampling/bias", schemaPath: "#/$defs/Sampling/properties/bias/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            }
            if (n.stop !== void 0 && o.call(n, "stop")) {
                let a = n.stop;
                if (Array.isArray(a)) {
                    let i = a.length;
                    for (let l = 0; l < i; l++)
                        if (typeof a[l] != "string") {
                            let c = { instancePath: t + "/sampling/stop/" + l, schemaPath: "#/$defs/Sampling/properties/stop/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [c] : e.push(c), s++;
                        }
                }
                else {
                    let i = { instancePath: t + "/sampling/stop", schemaPath: "#/$defs/Sampling/properties/stop/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            }
        }
        else {
            let a = { instancePath: t + "/sampling", schemaPath: "#/$defs/Sampling/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.delivery !== void 0 && o.call(r, "delivery")) {
        let n = r.delivery;
        if (n && typeof n == "object" && !Array.isArray(n)) {
            for (let a of Object.keys(n))
                if (!(a === "merge_system_messages" || a === "names_field")) {
                    let i = { instancePath: t + "/delivery", schemaPath: "#/$defs/Delivery/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            if (n.merge_system_messages !== void 0 && o.call(n, "merge_system_messages") && typeof n.merge_system_messages != "boolean") {
                let a = { instancePath: t + "/delivery/merge_system_messages", schemaPath: "#/$defs/Delivery/properties/merge_system_messages/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [a] : e.push(a), s++;
            }
            if (n.names_field !== void 0 && o.call(n, "names_field") && typeof n.names_field != "boolean") {
                let a = { instancePath: t + "/delivery/names_field", schemaPath: "#/$defs/Delivery/properties/names_field/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [a] : e.push(a), s++;
            }
        }
        else {
            let a = { instancePath: t + "/delivery", schemaPath: "#/$defs/Delivery/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.budget !== void 0 && o.call(r, "budget")) {
        let n = r.budget;
        if (n && typeof n == "object" && !Array.isArray(n)) {
            for (let a of Object.keys(n))
                if (!(a === "reply_tokens" || a === "context_tokens" || a === "history" || a === "trim_order")) {
                    let i = { instancePath: t + "/budget", schemaPath: "#/$defs/Budget/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            if (n.reply_tokens !== void 0 && o.call(n, "reply_tokens")) {
                let a = n.reply_tokens;
                if (!(typeof a == "number" && !(a % 1) && !isNaN(a))) {
                    let i = { instancePath: t + "/budget/reply_tokens", schemaPath: "#/$defs/Budget/properties/reply_tokens/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [i] : e.push(i), s++;
                }
                if (typeof a == "number" && (a < 1 || isNaN(a))) {
                    let i = { instancePath: t + "/budget/reply_tokens", schemaPath: "#/$defs/Budget/properties/reply_tokens/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            }
            if (n.context_tokens !== void 0 && o.call(n, "context_tokens")) {
                let a = n.context_tokens;
                if (!(typeof a == "number" && !(a % 1) && !isNaN(a))) {
                    let i = { instancePath: t + "/budget/context_tokens", schemaPath: "#/$defs/Budget/properties/context_tokens/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [i] : e.push(i), s++;
                }
                if (typeof a == "number" && (a < 1 || isNaN(a))) {
                    let i = { instancePath: t + "/budget/context_tokens", schemaPath: "#/$defs/Budget/properties/context_tokens/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            }
            if (n.history !== void 0 && o.call(n, "history")) {
                let a = n.history;
                if (a && typeof a == "object" && !Array.isArray(a)) {
                    for (let i of Object.keys(a))
                        if (i !== "keep_min_messages") {
                            let l = { instancePath: t + "/budget/history", schemaPath: "#/$defs/Budget/properties/history/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
                            e === null ? e = [l] : e.push(l), s++;
                        }
                    if (a.keep_min_messages !== void 0 && o.call(a, "keep_min_messages")) {
                        let i = a.keep_min_messages;
                        if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
                            let l = { instancePath: t + "/budget/history/keep_min_messages", schemaPath: "#/$defs/Budget/properties/history/properties/keep_min_messages/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                            e === null ? e = [l] : e.push(l), s++;
                        }
                        if (typeof i == "number" && (i < 0 || isNaN(i))) {
                            let l = { instancePath: t + "/budget/history/keep_min_messages", schemaPath: "#/$defs/Budget/properties/history/properties/keep_min_messages/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                            e === null ? e = [l] : e.push(l), s++;
                        }
                    }
                }
                else {
                    let i = { instancePath: t + "/budget/history", schemaPath: "#/$defs/Budget/properties/history/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            }
            if (n.trim_order !== void 0 && o.call(n, "trim_order")) {
                let a = n.trim_order;
                if (Array.isArray(a)) {
                    let i = a.length;
                    for (let f = 0; f < i; f++) {
                        let u = a[f];
                        if (!(u === "history" || u === "examples")) {
                            let b = { instancePath: t + "/budget/trim_order/" + f, schemaPath: "#/$defs/Budget/properties/trim_order/items/enum", keyword: "enum", params: { allowedValues: ze.properties.trim_order.items.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [b] : e.push(b), s++;
                        }
                    }
                    let l = a.length, c;
                    if (l > 1) {
                        e: for (; l--;)
                            for (c = l; c--;)
                                if (R(a[l], a[c])) {
                                    let f = { instancePath: t + "/budget/trim_order", schemaPath: "#/$defs/Budget/properties/trim_order/uniqueItems", keyword: "uniqueItems", params: { i: l, j: c }, message: "must NOT have duplicate items (items ## " + c + " and " + l + " are identical)" };
                                    e === null ? e = [f] : e.push(f), s++;
                                    break e;
                                }
                    }
                }
                else {
                    let i = { instancePath: t + "/budget/trim_order", schemaPath: "#/$defs/Budget/properties/trim_order/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [i] : e.push(i), s++;
                }
            }
        }
        else {
            let a = { instancePath: t + "/budget", schemaPath: "#/$defs/Budget/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.native !== void 0 && o.call(r, "native")) {
        let n = r.native;
        if (n && typeof n == "object" && !Array.isArray(n))
            for (let a of Object.keys(n)) {
                let i = s;
                if (typeof a == "string" && !Ve.test(a)) {
                    let l = { instancePath: t + "/native", schemaPath: "#/properties/native/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z0-9_.-]+@[^\\s]+$" }, message: 'must match pattern "^[a-z0-9_.-]+@[^\\s]+$"', propertyName: a };
                    e === null ? e = [l] : e.push(l), s++;
                }
                var m = i === s;
                if (!m) {
                    let l = { instancePath: t + "/native", schemaPath: "#/properties/native/propertyNames", keyword: "propertyNames", params: { propertyName: a }, message: "property name must be valid" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
        else {
            let a = { instancePath: t + "/native", schemaPath: "#/properties/native/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.extensions !== void 0 && o.call(r, "extensions")) {
        let n = r.extensions;
        if (n && typeof n == "object" && !Array.isArray(n))
            for (let a of Object.keys(n)) {
                let i = s;
                if (typeof a == "string" && !Me.test(a)) {
                    let l = { instancePath: t + "/extensions", schemaPath: "#/properties/extensions/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z0-9_-]+\\.[a-z0-9_.-]+$" }, message: 'must match pattern "^[a-z0-9_-]+\\.[a-z0-9_.-]+$"', propertyName: a };
                    e === null ? e = [l] : e.push(l), s++;
                }
                var p = i === s;
                if (!p) {
                    let l = { instancePath: t + "/extensions", schemaPath: "#/properties/extensions/propertyNames", keyword: "propertyNames", params: { propertyName: a }, message: "property name must be valid" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
        else {
            let a = { instancePath: t + "/extensions", schemaPath: "#/properties/extensions/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
}
else {
    let n = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [n] : e.push(n), s++;
} return fe.errors = e, s === 0; }
fe.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Je = ce;
var Be = { type: "object", required: ["name"], properties: { id: { type: "string" }, name: { type: "string" }, description: { type: "string" }, language: { type: "string" }, authors: { type: "array", items: { type: "string" } }, license: { type: "string" }, source: { type: "array", items: { type: "string" } }, revision: { type: "string" }, tags: { type: "array", items: { type: "string" } }, state: { description: "Reserved for the state module (0.2+). Consumers MUST preserve and MUST NOT interpret." }, namespace: { type: "string", minLength: 1, description: "Books with the same namespace share tags and groups (spec 6.6)." } }, additionalProperties: !1 }, Ke = { type: "object", properties: { depth: { oneOf: [{ type: "integer", minimum: 0 }, { const: "all" }], default: 2 }, include_names: { type: "boolean", default: !0 }, sources: { type: "array", items: { enum: ["chat", "character", "persona", "scenario", "lore"] }, uniqueItems: !0, default: ["chat"], description: 'Scan sources (spec 6 step 1). "lore" is accepted and has no effect in 0.1: text recursion reads the lore buffer whatever sources says (spec 6 step 7).' }, whole_words: { type: "boolean", default: !0 }, max_recursion: { oneOf: [{ type: "integer", minimum: 0 }, { const: "unlimited" }], default: 3, description: 'Recursion passes after the direct scan. 0 = off; "unlimited" = no bound; another pass runs only while some entry could be woken in it (spec 6 step 7).' }, budget: { type: "object", properties: { tokens: { type: "integer", minimum: 0 }, context_fraction: { type: "number", exclusiveMinimum: 0, maximum: 1, description: "Fraction of the host's context size, in the cost function's units: the IEEE-754 double product, rounded down (spec 6 step 8)." }, max_entries: { type: "integer", minimum: 0 } }, additionalProperties: !1, minProperties: 1, not: { required: ["tokens", "context_fraction"] }, description: "At most one of tokens / context_fraction (checked here, not as a static check); max_entries caps admitted entries other than budget_exempt ones (spec 6 step 8)." } }, additionalProperties: !1, description: "Book-level scan settings. Every member is optional; absent members take their defaults, and an entry's activation.scan overrides them member by member (spec 3)." };
var Re = { type: "object", required: ["id", "content"], properties: { id: { type: "string", minLength: 1 }, title: { type: "string" }, content: { type: "string" }, parent: { type: "string", description: "Organisation only. A parent that names no entry or forms a cycle is a lint (lore.lint) and is ignored (spec 3.1)." }, enabled: { type: "boolean", default: !0 }, comment: { type: "string" }, language: { type: "string" }, tags: { type: "array", items: { type: "string" } }, activation: { $ref: "#/$defs/Activation" }, placement: { $ref: "#/$defs/Placement" }, order: { type: "number", default: 100 }, priority: { type: "number", default: 0 }, extensions: { $ref: "#/$defs/Extensions" } }, additionalProperties: !1 }, Ae = { oneOf: [{ type: "object", required: ["slot"], properties: { slot: { enum: ["before_character", "after_character", "before_examples", "after_examples", "before_scenario", "after_scenario", "author_note_top", "author_note_bottom", "prompt_top", "prompt_bottom", "before_chat", "personality_append", "scenario_append"] } }, additionalProperties: !1 }, { type: "object", required: ["slot", "depth"], properties: { slot: { const: "at_depth" }, depth: { type: "integer", minimum: 0 }, role: { enum: ["system", "user", "assistant"], default: "system" } }, additionalProperties: !1 }, { type: "object", required: ["slot", "name"], properties: { slot: { const: "named" }, name: { type: "string", minLength: 1 } }, additionalProperties: !1 }] }, ae = { type: "object", required: ["mode"], properties: { mode: { enum: ["always", "triggered", "manual"] }, triggers: { type: "array", items: { $ref: "#/$defs/Trigger" } }, secondary: { type: "object", required: ["logic", "keys"], properties: { logic: { enum: ["and_any", "and_all", "not_any", "not_all"] }, keys: { type: "array", minItems: 1, items: { $ref: "#/$defs/KeyPattern" } } }, additionalProperties: !1 }, probability: { type: "number", minimum: 0, maximum: 1, default: 1 }, group: { type: "object", required: ["names"], properties: { names: { type: "array", minItems: 1, items: { type: "string", minLength: 1 }, uniqueItems: !0 }, weight: { type: "number", minimum: 0, default: 100 }, select: { enum: ["weight", "order", "score"], default: "weight" } }, additionalProperties: !1, description: "Inclusion group (spec 6 step 6). In a book without a namespace, a select: weight group whose members, valid or not, all have weight 0 is the static check zero_weights (spec 3.1)." }, emits: { type: "array", items: { type: "string", minLength: 1 } }, recursion: { type: "object", properties: { triggerable_by_lore: { type: "boolean", default: !0 }, can_trigger: { type: "boolean", default: !0 } }, additionalProperties: !1 }, window: { type: "object", properties: { min_messages: { type: "integer", minimum: 0 }, max_messages: { type: "integer", minimum: 0 } }, additionalProperties: !1, description: "Chat length gates on the message count (spec 6 step 4); min_messages above max_messages is the static check window_range (spec 3.1)." }, timing: { type: "object", properties: { sticky: { type: "integer", minimum: 0, default: 0 }, cooldown: { type: "integer", minimum: 0, default: 0 } }, additionalProperties: !1, description: "In generations, derived from the path's activation history (spec 6.4). SillyTavern delay maps to window.min_messages." }, scan: { type: "object", properties: { depth: { oneOf: [{ type: "integer", minimum: 0 }, { const: "all" }], default: 2 }, include_names: { type: "boolean", default: !0 }, sources: { type: "array", items: { enum: ["chat", "character", "persona", "scenario", "lore"] }, uniqueItems: !0, default: ["chat"], description: 'Scan sources (spec 6 step 1). "lore" is accepted and has no effect in 0.1: text recursion reads the lore buffer whatever sources says (spec 6 step 7).' }, whole_words: { type: "boolean", default: !0 }, max_recursion: { oneOf: [{ type: "integer", minimum: 0 }, { const: "unlimited" }], default: 3, description: 'Recursion passes after the direct scan. 0 = off; "unlimited" = no bound; another pass runs only while some entry could be woken in it (spec 6 step 7).' } }, additionalProperties: !1, description: "Per-entry override of ScanSettings, member by member (no budget)." }, budget_exempt: { type: "boolean", default: !1 }, when: { description: "Reserved for the state module (0.2+). Consumers MUST preserve and MUST NOT interpret." }, greetings: { type: "array", items: { type: "integer", minimum: 0 }, uniqueItems: !0, description: "Only when the chat's selected greeting is one of these (spec 6 step 4). An empty list is the same as none (spec 4.2)." }, retrieval: { type: "boolean", default: !1, description: "Accepts retrieval evidence (spec 6.3)." } }, additionalProperties: !1 };
function se(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = se.evaluated; P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0); let m = s, p = !1, n = null, a = s; if (r && typeof r == "object" && !Array.isArray(r)) {
    if (r.type === void 0 || !o.call(r, "type")) {
        let u = { instancePath: t, schemaPath: "#/oneOf/0/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [u] : e.push(u), s++;
    }
    if (r.keys === void 0 || !o.call(r, "keys")) {
        let u = { instancePath: t, schemaPath: "#/oneOf/0/required", keyword: "required", params: { missingProperty: "keys" }, message: "must have required property 'keys'" };
        e === null ? e = [u] : e.push(u), s++;
    }
    for (let u of Object.keys(r))
        if (!(u === "type" || u === "keys")) {
            let b = { instancePath: t, schemaPath: "#/oneOf/0/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: u }, message: "must NOT have additional properties" };
            e === null ? e = [b] : e.push(b), s++;
        }
    if (r.type !== void 0 && o.call(r, "type") && r.type !== "keyword") {
        let u = { instancePath: t + "/type", schemaPath: "#/oneOf/0/properties/type/const", keyword: "const", params: { allowedValue: "keyword" }, message: "must be equal to constant" };
        e === null ? e = [u] : e.push(u), s++;
    }
    if (r.keys !== void 0 && o.call(r, "keys")) {
        let u = r.keys;
        if (Array.isArray(u)) {
            if (u.length < 1) {
                let y = { instancePath: t + "/keys", schemaPath: "#/oneOf/0/properties/keys/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                e === null ? e = [y] : e.push(y), s++;
            }
            let b = u.length;
            for (let y = 0; y < b; y++) {
                let g = u[y], $ = s, w = !1, I = null, x = s;
                if (typeof g == "string") {
                    if (N(g) < 1) {
                        let h = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/0/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        e === null ? e = [h] : e.push(h), s++;
                    }
                }
                else {
                    let h = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [h] : e.push(h), s++;
                }
                var i = x === s;
                i && (w = !0, I = 0);
                let d = s;
                if (g && typeof g == "object" && !Array.isArray(g)) {
                    if (g.text === void 0 || !o.call(g, "text")) {
                        let h = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/1/required", keyword: "required", params: { missingProperty: "text" }, message: "must have required property 'text'" };
                        e === null ? e = [h] : e.push(h), s++;
                    }
                    for (let h of Object.keys(g))
                        if (!(h === "text" || h === "case_sensitive" || h === "whole_words" || h === "prefix")) {
                            let k = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: h }, message: "must NOT have additional properties" };
                            e === null ? e = [k] : e.push(k), s++;
                        }
                    if (g.text !== void 0 && o.call(g, "text")) {
                        let h = g.text;
                        if (typeof h == "string") {
                            if (N(h) < 1) {
                                let k = { instancePath: t + "/keys/" + y + "/text", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/text/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [k] : e.push(k), s++;
                            }
                        }
                        else {
                            let k = { instancePath: t + "/keys/" + y + "/text", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [k] : e.push(k), s++;
                        }
                    }
                    if (g.case_sensitive !== void 0 && o.call(g, "case_sensitive") && typeof g.case_sensitive != "boolean") {
                        let h = { instancePath: t + "/keys/" + y + "/case_sensitive", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/case_sensitive/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                        e === null ? e = [h] : e.push(h), s++;
                    }
                    if (g.whole_words !== void 0 && o.call(g, "whole_words") && typeof g.whole_words != "boolean") {
                        let h = { instancePath: t + "/keys/" + y + "/whole_words", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/whole_words/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                        e === null ? e = [h] : e.push(h), s++;
                    }
                    if (g.prefix !== void 0 && o.call(g, "prefix") && typeof g.prefix != "boolean") {
                        let h = { instancePath: t + "/keys/" + y + "/prefix", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/prefix/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                        e === null ? e = [h] : e.push(h), s++;
                    }
                }
                else {
                    let h = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [h] : e.push(h), s++;
                }
                var i = d === s;
                if (i && w ? (w = !1, I = [I, 1]) : i && (w = !0, I = 1), w)
                    s = $, e !== null && ($ ? e.length = $ : e = null);
                else {
                    let h = { instancePath: t + "/keys/" + y, schemaPath: "#/$defs/KeyPattern/oneOf", keyword: "oneOf", params: { passingSchemas: I }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [h] : e.push(h), s++;
                }
            }
        }
        else {
            let b = { instancePath: t + "/keys", schemaPath: "#/oneOf/0/properties/keys/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [b] : e.push(b), s++;
        }
    }
}
else {
    let u = { instancePath: t, schemaPath: "#/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [u] : e.push(u), s++;
} var f = a === s; if (f) {
    p = !0, n = 0;
    var l = !0;
} let c = s; if (r && typeof r == "object" && !Array.isArray(r)) {
    if (r.type === void 0 || !o.call(r, "type")) {
        let u = { instancePath: t, schemaPath: "#/oneOf/1/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
        e === null ? e = [u] : e.push(u), s++;
    }
    if (r.pattern === void 0 || !o.call(r, "pattern")) {
        let u = { instancePath: t, schemaPath: "#/oneOf/1/required", keyword: "required", params: { missingProperty: "pattern" }, message: "must have required property 'pattern'" };
        e === null ? e = [u] : e.push(u), s++;
    }
    for (let u of Object.keys(r))
        if (!(u === "type" || u === "pattern" || u === "flags")) {
            let b = { instancePath: t, schemaPath: "#/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: u }, message: "must NOT have additional properties" };
            e === null ? e = [b] : e.push(b), s++;
        }
    if (r.type !== void 0 && o.call(r, "type") && r.type !== "regex") {
        let u = { instancePath: t + "/type", schemaPath: "#/oneOf/1/properties/type/const", keyword: "const", params: { allowedValue: "regex" }, message: "must be equal to constant" };
        e === null ? e = [u] : e.push(u), s++;
    }
    if (r.pattern !== void 0 && o.call(r, "pattern")) {
        let u = r.pattern;
        if (typeof u == "string") {
            if (N(u) < 1) {
                let b = { instancePath: t + "/pattern", schemaPath: "#/oneOf/1/properties/pattern/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [b] : e.push(b), s++;
            }
        }
        else {
            let b = { instancePath: t + "/pattern", schemaPath: "#/oneOf/1/properties/pattern/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [b] : e.push(b), s++;
        }
    }
    if (r.flags !== void 0 && o.call(r, "flags")) {
        let u = r.flags;
        if (typeof u == "string") {
            if (!Ie.test(u)) {
                let b = { instancePath: t + "/flags", schemaPath: "#/oneOf/1/properties/flags/pattern", keyword: "pattern", params: { pattern: "^[imsu]*$" }, message: 'must match pattern "^[imsu]*$"' };
                e === null ? e = [b] : e.push(b), s++;
            }
        }
        else {
            let b = { instancePath: t + "/flags", schemaPath: "#/oneOf/1/properties/flags/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [b] : e.push(b), s++;
        }
    }
}
else {
    let u = { instancePath: t, schemaPath: "#/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [u] : e.push(u), s++;
} var f = c === s; if (f && p)
    p = !1, n = [n, 1];
else {
    f && (p = !0, n = 1, l !== !0 && (l = !0));
    let u = s;
    if (r && typeof r == "object" && !Array.isArray(r)) {
        if (r.type === void 0 || !o.call(r, "type")) {
            let y = { instancePath: t, schemaPath: "#/oneOf/2/required", keyword: "required", params: { missingProperty: "type" }, message: "must have required property 'type'" };
            e === null ? e = [y] : e.push(y), s++;
        }
        if (r.tag === void 0 || !o.call(r, "tag")) {
            let y = { instancePath: t, schemaPath: "#/oneOf/2/required", keyword: "required", params: { missingProperty: "tag" }, message: "must have required property 'tag'" };
            e === null ? e = [y] : e.push(y), s++;
        }
        for (let y of Object.keys(r))
            if (!(y === "type" || y === "tag")) {
                let g = { instancePath: t, schemaPath: "#/oneOf/2/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: y }, message: "must NOT have additional properties" };
                e === null ? e = [g] : e.push(g), s++;
            }
        if (r.type !== void 0 && o.call(r, "type") && r.type !== "tag") {
            let y = { instancePath: t + "/type", schemaPath: "#/oneOf/2/properties/type/const", keyword: "const", params: { allowedValue: "tag" }, message: "must be equal to constant" };
            e === null ? e = [y] : e.push(y), s++;
        }
        if (r.tag !== void 0 && o.call(r, "tag")) {
            let y = r.tag;
            if (typeof y == "string") {
                if (N(y) < 1) {
                    let g = { instancePath: t + "/tag", schemaPath: "#/oneOf/2/properties/tag/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                    e === null ? e = [g] : e.push(g), s++;
                }
            }
            else {
                let g = { instancePath: t + "/tag", schemaPath: "#/oneOf/2/properties/tag/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [g] : e.push(g), s++;
            }
        }
    }
    else {
        let y = { instancePath: t, schemaPath: "#/oneOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        e === null ? e = [y] : e.push(y), s++;
    }
    var f = u === s;
    f && p ? (p = !1, n = [n, 2]) : f && (p = !0, n = 2, l !== !0 && (l = !0));
} if (p)
    s = m, e !== null && (m ? e.length = m : e = null);
else {
    let u = { instancePath: t, schemaPath: "#/oneOf", keyword: "oneOf", params: { passingSchemas: n }, message: "must match exactly one schema in oneOf" };
    e === null ? e = [u] : e.push(u), s++;
} return se.errors = e, P.props = l, s === 0; }
se.evaluated = { dynamicProps: !0, dynamicItems: !1 };
function re(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = re.evaluated; if (P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0), r && typeof r == "object" && !Array.isArray(r)) {
    if (r.mode === void 0 || !o.call(r, "mode")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "mode" }, message: "must have required property 'mode'" };
        e === null ? e = [a] : e.push(a), s++;
    }
    for (let a of Object.keys(r))
        if (!o.call(ae.properties, a)) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), s++;
        }
    if (r.mode !== void 0 && o.call(r, "mode")) {
        let a = r.mode;
        if (!(a === "always" || a === "triggered" || a === "manual")) {
            let i = { instancePath: t + "/mode", schemaPath: "#/properties/mode/enum", keyword: "enum", params: { allowedValues: ae.properties.mode.enum }, message: "must be equal to one of the allowed values" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.triggers !== void 0 && o.call(r, "triggers")) {
        let a = r.triggers;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                se(a[l], { instancePath: t + "/triggers/" + l, parentData: a, parentDataProperty: l, rootData: v, dynamicAnchors: j }) || (e = e === null ? se.errors : e.concat(se.errors), s = e.length);
        }
        else {
            let i = { instancePath: t + "/triggers", schemaPath: "#/properties/triggers/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.secondary !== void 0 && o.call(r, "secondary")) {
        let a = r.secondary;
        if (a && typeof a == "object" && !Array.isArray(a)) {
            if (a.logic === void 0 || !o.call(a, "logic")) {
                let i = { instancePath: t + "/secondary", schemaPath: "#/properties/secondary/required", keyword: "required", params: { missingProperty: "logic" }, message: "must have required property 'logic'" };
                e === null ? e = [i] : e.push(i), s++;
            }
            if (a.keys === void 0 || !o.call(a, "keys")) {
                let i = { instancePath: t + "/secondary", schemaPath: "#/properties/secondary/required", keyword: "required", params: { missingProperty: "keys" }, message: "must have required property 'keys'" };
                e === null ? e = [i] : e.push(i), s++;
            }
            for (let i of Object.keys(a))
                if (!(i === "logic" || i === "keys")) {
                    let l = { instancePath: t + "/secondary", schemaPath: "#/properties/secondary/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            if (a.logic !== void 0 && o.call(a, "logic")) {
                let i = a.logic;
                if (!(i === "and_any" || i === "and_all" || i === "not_any" || i === "not_all")) {
                    let l = { instancePath: t + "/secondary/logic", schemaPath: "#/properties/secondary/properties/logic/enum", keyword: "enum", params: { allowedValues: ae.properties.secondary.properties.logic.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
            if (a.keys !== void 0 && o.call(a, "keys")) {
                let i = a.keys;
                if (Array.isArray(i)) {
                    if (i.length < 1) {
                        let c = { instancePath: t + "/secondary/keys", schemaPath: "#/properties/secondary/properties/keys/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                        e === null ? e = [c] : e.push(c), s++;
                    }
                    let l = i.length;
                    for (let c = 0; c < l; c++) {
                        let f = i[c], u = s, b = !1, y = null, g = s;
                        if (typeof f == "string") {
                            if (N(f) < 1) {
                                let w = { instancePath: t + "/secondary/keys/" + c, schemaPath: "#/$defs/KeyPattern/oneOf/0/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [w] : e.push(w), s++;
                            }
                        }
                        else {
                            let w = { instancePath: t + "/secondary/keys/" + c, schemaPath: "#/$defs/KeyPattern/oneOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [w] : e.push(w), s++;
                        }
                        var m = g === s;
                        m && (b = !0, y = 0);
                        let $ = s;
                        if (f && typeof f == "object" && !Array.isArray(f)) {
                            if (f.text === void 0 || !o.call(f, "text")) {
                                let w = { instancePath: t + "/secondary/keys/" + c, schemaPath: "#/$defs/KeyPattern/oneOf/1/required", keyword: "required", params: { missingProperty: "text" }, message: "must have required property 'text'" };
                                e === null ? e = [w] : e.push(w), s++;
                            }
                            for (let w of Object.keys(f))
                                if (!(w === "text" || w === "case_sensitive" || w === "whole_words" || w === "prefix")) {
                                    let I = { instancePath: t + "/secondary/keys/" + c, schemaPath: "#/$defs/KeyPattern/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: w }, message: "must NOT have additional properties" };
                                    e === null ? e = [I] : e.push(I), s++;
                                }
                            if (f.text !== void 0 && o.call(f, "text")) {
                                let w = f.text;
                                if (typeof w == "string") {
                                    if (N(w) < 1) {
                                        let I = { instancePath: t + "/secondary/keys/" + c + "/text", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/text/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                        e === null ? e = [I] : e.push(I), s++;
                                    }
                                }
                                else {
                                    let I = { instancePath: t + "/secondary/keys/" + c + "/text", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                    e === null ? e = [I] : e.push(I), s++;
                                }
                            }
                            if (f.case_sensitive !== void 0 && o.call(f, "case_sensitive") && typeof f.case_sensitive != "boolean") {
                                let w = { instancePath: t + "/secondary/keys/" + c + "/case_sensitive", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/case_sensitive/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                e === null ? e = [w] : e.push(w), s++;
                            }
                            if (f.whole_words !== void 0 && o.call(f, "whole_words") && typeof f.whole_words != "boolean") {
                                let w = { instancePath: t + "/secondary/keys/" + c + "/whole_words", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/whole_words/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                e === null ? e = [w] : e.push(w), s++;
                            }
                            if (f.prefix !== void 0 && o.call(f, "prefix") && typeof f.prefix != "boolean") {
                                let w = { instancePath: t + "/secondary/keys/" + c + "/prefix", schemaPath: "#/$defs/KeyPattern/oneOf/1/properties/prefix/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                e === null ? e = [w] : e.push(w), s++;
                            }
                        }
                        else {
                            let w = { instancePath: t + "/secondary/keys/" + c, schemaPath: "#/$defs/KeyPattern/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                            e === null ? e = [w] : e.push(w), s++;
                        }
                        var m = $ === s;
                        if (m && b ? (b = !1, y = [y, 1]) : m && (b = !0, y = 1), b)
                            s = u, e !== null && (u ? e.length = u : e = null);
                        else {
                            let w = { instancePath: t + "/secondary/keys/" + c, schemaPath: "#/$defs/KeyPattern/oneOf", keyword: "oneOf", params: { passingSchemas: y }, message: "must match exactly one schema in oneOf" };
                            e === null ? e = [w] : e.push(w), s++;
                        }
                    }
                }
                else {
                    let l = { instancePath: t + "/secondary/keys", schemaPath: "#/properties/secondary/properties/keys/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
        }
        else {
            let i = { instancePath: t + "/secondary", schemaPath: "#/properties/secondary/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.probability !== void 0 && o.call(r, "probability")) {
        let a = r.probability;
        if (typeof a == "number") {
            if (a > 1 || isNaN(a)) {
                let i = { instancePath: t + "/probability", schemaPath: "#/properties/probability/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1 }, message: "must be <= 1" };
                e === null ? e = [i] : e.push(i), s++;
            }
            if (a < 0 || isNaN(a)) {
                let i = { instancePath: t + "/probability", schemaPath: "#/properties/probability/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                e === null ? e = [i] : e.push(i), s++;
            }
        }
        else {
            let i = { instancePath: t + "/probability", schemaPath: "#/properties/probability/type", keyword: "type", params: { type: "number" }, message: "must be number" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.group !== void 0 && o.call(r, "group")) {
        let a = r.group;
        if (a && typeof a == "object" && !Array.isArray(a)) {
            if (a.names === void 0 || !o.call(a, "names")) {
                let i = { instancePath: t + "/group", schemaPath: "#/properties/group/required", keyword: "required", params: { missingProperty: "names" }, message: "must have required property 'names'" };
                e === null ? e = [i] : e.push(i), s++;
            }
            for (let i of Object.keys(a))
                if (!(i === "names" || i === "weight" || i === "select")) {
                    let l = { instancePath: t + "/group", schemaPath: "#/properties/group/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            if (a.names !== void 0 && o.call(a, "names")) {
                let i = a.names;
                if (Array.isArray(i)) {
                    if (i.length < 1) {
                        let u = { instancePath: t + "/group/names", schemaPath: "#/properties/group/properties/names/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                        e === null ? e = [u] : e.push(u), s++;
                    }
                    let l = i.length;
                    for (let u = 0; u < l; u++) {
                        let b = i[u];
                        if (typeof b == "string") {
                            if (N(b) < 1) {
                                let y = { instancePath: t + "/group/names/" + u, schemaPath: "#/properties/group/properties/names/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                e === null ? e = [y] : e.push(y), s++;
                            }
                        }
                        else {
                            let y = { instancePath: t + "/group/names/" + u, schemaPath: "#/properties/group/properties/names/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [y] : e.push(y), s++;
                        }
                    }
                    let c = i.length, f;
                    if (c > 1) {
                        let u = {};
                        for (; c--;) {
                            let b = i[c];
                            if (typeof b == "string") {
                                if (typeof u[b] == "number") {
                                    f = u[b];
                                    let y = { instancePath: t + "/group/names", schemaPath: "#/properties/group/properties/names/uniqueItems", keyword: "uniqueItems", params: { i: c, j: f }, message: "must NOT have duplicate items (items ## " + f + " and " + c + " are identical)" };
                                    e === null ? e = [y] : e.push(y), s++;
                                    break;
                                }
                                u[b] = c;
                            }
                        }
                    }
                }
                else {
                    let l = { instancePath: t + "/group/names", schemaPath: "#/properties/group/properties/names/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
            if (a.weight !== void 0 && o.call(a, "weight")) {
                let i = a.weight;
                if (typeof i == "number") {
                    if (i < 0 || isNaN(i)) {
                        let l = { instancePath: t + "/group/weight", schemaPath: "#/properties/group/properties/weight/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                        e === null ? e = [l] : e.push(l), s++;
                    }
                }
                else {
                    let l = { instancePath: t + "/group/weight", schemaPath: "#/properties/group/properties/weight/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
            if (a.select !== void 0 && o.call(a, "select")) {
                let i = a.select;
                if (!(i === "weight" || i === "order" || i === "score")) {
                    let l = { instancePath: t + "/group/select", schemaPath: "#/properties/group/properties/select/enum", keyword: "enum", params: { allowedValues: ae.properties.group.properties.select.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
        }
        else {
            let i = { instancePath: t + "/group", schemaPath: "#/properties/group/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.emits !== void 0 && o.call(r, "emits")) {
        let a = r.emits;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++) {
                let c = a[l];
                if (typeof c == "string") {
                    if (N(c) < 1) {
                        let f = { instancePath: t + "/emits/" + l, schemaPath: "#/properties/emits/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        e === null ? e = [f] : e.push(f), s++;
                    }
                }
                else {
                    let f = { instancePath: t + "/emits/" + l, schemaPath: "#/properties/emits/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [f] : e.push(f), s++;
                }
            }
        }
        else {
            let i = { instancePath: t + "/emits", schemaPath: "#/properties/emits/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.recursion !== void 0 && o.call(r, "recursion")) {
        let a = r.recursion;
        if (a && typeof a == "object" && !Array.isArray(a)) {
            for (let i of Object.keys(a))
                if (!(i === "triggerable_by_lore" || i === "can_trigger")) {
                    let l = { instancePath: t + "/recursion", schemaPath: "#/properties/recursion/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            if (a.triggerable_by_lore !== void 0 && o.call(a, "triggerable_by_lore") && typeof a.triggerable_by_lore != "boolean") {
                let i = { instancePath: t + "/recursion/triggerable_by_lore", schemaPath: "#/properties/recursion/properties/triggerable_by_lore/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [i] : e.push(i), s++;
            }
            if (a.can_trigger !== void 0 && o.call(a, "can_trigger") && typeof a.can_trigger != "boolean") {
                let i = { instancePath: t + "/recursion/can_trigger", schemaPath: "#/properties/recursion/properties/can_trigger/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [i] : e.push(i), s++;
            }
        }
        else {
            let i = { instancePath: t + "/recursion", schemaPath: "#/properties/recursion/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.window !== void 0 && o.call(r, "window")) {
        let a = r.window;
        if (a && typeof a == "object" && !Array.isArray(a)) {
            for (let i of Object.keys(a))
                if (!(i === "min_messages" || i === "max_messages")) {
                    let l = { instancePath: t + "/window", schemaPath: "#/properties/window/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            if (a.min_messages !== void 0 && o.call(a, "min_messages")) {
                let i = a.min_messages;
                if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
                    let l = { instancePath: t + "/window/min_messages", schemaPath: "#/properties/window/properties/min_messages/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [l] : e.push(l), s++;
                }
                if (typeof i == "number" && (i < 0 || isNaN(i))) {
                    let l = { instancePath: t + "/window/min_messages", schemaPath: "#/properties/window/properties/min_messages/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
            if (a.max_messages !== void 0 && o.call(a, "max_messages")) {
                let i = a.max_messages;
                if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
                    let l = { instancePath: t + "/window/max_messages", schemaPath: "#/properties/window/properties/max_messages/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [l] : e.push(l), s++;
                }
                if (typeof i == "number" && (i < 0 || isNaN(i))) {
                    let l = { instancePath: t + "/window/max_messages", schemaPath: "#/properties/window/properties/max_messages/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
        }
        else {
            let i = { instancePath: t + "/window", schemaPath: "#/properties/window/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.timing !== void 0 && o.call(r, "timing")) {
        let a = r.timing;
        if (a && typeof a == "object" && !Array.isArray(a)) {
            for (let i of Object.keys(a))
                if (!(i === "sticky" || i === "cooldown")) {
                    let l = { instancePath: t + "/timing", schemaPath: "#/properties/timing/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            if (a.sticky !== void 0 && o.call(a, "sticky")) {
                let i = a.sticky;
                if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
                    let l = { instancePath: t + "/timing/sticky", schemaPath: "#/properties/timing/properties/sticky/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [l] : e.push(l), s++;
                }
                if (typeof i == "number" && (i < 0 || isNaN(i))) {
                    let l = { instancePath: t + "/timing/sticky", schemaPath: "#/properties/timing/properties/sticky/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
            if (a.cooldown !== void 0 && o.call(a, "cooldown")) {
                let i = a.cooldown;
                if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
                    let l = { instancePath: t + "/timing/cooldown", schemaPath: "#/properties/timing/properties/cooldown/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [l] : e.push(l), s++;
                }
                if (typeof i == "number" && (i < 0 || isNaN(i))) {
                    let l = { instancePath: t + "/timing/cooldown", schemaPath: "#/properties/timing/properties/cooldown/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
        }
        else {
            let i = { instancePath: t + "/timing", schemaPath: "#/properties/timing/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.scan !== void 0 && o.call(r, "scan")) {
        let a = r.scan;
        if (a && typeof a == "object" && !Array.isArray(a)) {
            for (let i of Object.keys(a))
                if (!(i === "depth" || i === "include_names" || i === "sources" || i === "whole_words" || i === "max_recursion")) {
                    let l = { instancePath: t + "/scan", schemaPath: "#/properties/scan/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            if (a.depth !== void 0 && o.call(a, "depth")) {
                let i = a.depth, l = s, c = !1, f = null, u = s;
                if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/properties/scan/properties/depth/oneOf/0/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                if (typeof i == "number" && (i < 0 || isNaN(i))) {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/properties/scan/properties/depth/oneOf/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                var p = u === s;
                p && (c = !0, f = 0);
                let b = s;
                if (i !== "all") {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/properties/scan/properties/depth/oneOf/1/const", keyword: "const", params: { allowedValue: "all" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                var p = b === s;
                if (p && c ? (c = !1, f = [f, 1]) : p && (c = !0, f = 1), c)
                    s = l, e !== null && (l ? e.length = l : e = null);
                else {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/properties/scan/properties/depth/oneOf", keyword: "oneOf", params: { passingSchemas: f }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), s++;
                }
            }
            if (a.include_names !== void 0 && o.call(a, "include_names") && typeof a.include_names != "boolean") {
                let i = { instancePath: t + "/scan/include_names", schemaPath: "#/properties/scan/properties/include_names/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [i] : e.push(i), s++;
            }
            if (a.sources !== void 0 && o.call(a, "sources")) {
                let i = a.sources;
                if (Array.isArray(i)) {
                    let l = i.length;
                    for (let u = 0; u < l; u++) {
                        let b = i[u];
                        if (!(b === "chat" || b === "character" || b === "persona" || b === "scenario" || b === "lore")) {
                            let y = { instancePath: t + "/scan/sources/" + u, schemaPath: "#/properties/scan/properties/sources/items/enum", keyword: "enum", params: { allowedValues: ae.properties.scan.properties.sources.items.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [y] : e.push(y), s++;
                        }
                    }
                    let c = i.length, f;
                    if (c > 1) {
                        e: for (; c--;)
                            for (f = c; f--;)
                                if (R(i[c], i[f])) {
                                    let u = { instancePath: t + "/scan/sources", schemaPath: "#/properties/scan/properties/sources/uniqueItems", keyword: "uniqueItems", params: { i: c, j: f }, message: "must NOT have duplicate items (items ## " + f + " and " + c + " are identical)" };
                                    e === null ? e = [u] : e.push(u), s++;
                                    break e;
                                }
                    }
                }
                else {
                    let l = { instancePath: t + "/scan/sources", schemaPath: "#/properties/scan/properties/sources/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
            if (a.whole_words !== void 0 && o.call(a, "whole_words") && typeof a.whole_words != "boolean") {
                let i = { instancePath: t + "/scan/whole_words", schemaPath: "#/properties/scan/properties/whole_words/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [i] : e.push(i), s++;
            }
            if (a.max_recursion !== void 0 && o.call(a, "max_recursion")) {
                let i = a.max_recursion, l = s, c = !1, f = null, u = s;
                if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/properties/scan/properties/max_recursion/oneOf/0/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                if (typeof i == "number" && (i < 0 || isNaN(i))) {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/properties/scan/properties/max_recursion/oneOf/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                var n = u === s;
                n && (c = !0, f = 0);
                let b = s;
                if (i !== "unlimited") {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/properties/scan/properties/max_recursion/oneOf/1/const", keyword: "const", params: { allowedValue: "unlimited" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                var n = b === s;
                if (n && c ? (c = !1, f = [f, 1]) : n && (c = !0, f = 1), c)
                    s = l, e !== null && (l ? e.length = l : e = null);
                else {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/properties/scan/properties/max_recursion/oneOf", keyword: "oneOf", params: { passingSchemas: f }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), s++;
                }
            }
        }
        else {
            let i = { instancePath: t + "/scan", schemaPath: "#/properties/scan/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.budget_exempt !== void 0 && o.call(r, "budget_exempt") && typeof r.budget_exempt != "boolean") {
        let a = { instancePath: t + "/budget_exempt", schemaPath: "#/properties/budget_exempt/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), s++;
    }
    if (r.greetings !== void 0 && o.call(r, "greetings")) {
        let a = r.greetings;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let f = 0; f < i; f++) {
                let u = a[f];
                if (!(typeof u == "number" && !(u % 1) && !isNaN(u))) {
                    let b = { instancePath: t + "/greetings/" + f, schemaPath: "#/properties/greetings/items/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [b] : e.push(b), s++;
                }
                if (typeof u == "number" && (u < 0 || isNaN(u))) {
                    let b = { instancePath: t + "/greetings/" + f, schemaPath: "#/properties/greetings/items/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [b] : e.push(b), s++;
                }
            }
            let l = a.length, c;
            if (l > 1) {
                let f = {};
                for (; l--;) {
                    let u = a[l];
                    if (typeof u == "number" && !(u % 1) && !isNaN(u)) {
                        if (typeof f[u] == "number") {
                            c = f[u];
                            let b = { instancePath: t + "/greetings", schemaPath: "#/properties/greetings/uniqueItems", keyword: "uniqueItems", params: { i: l, j: c }, message: "must NOT have duplicate items (items ## " + c + " and " + l + " are identical)" };
                            e === null ? e = [b] : e.push(b), s++;
                            break;
                        }
                        f[u] = l;
                    }
                }
            }
        }
        else {
            let i = { instancePath: t + "/greetings", schemaPath: "#/properties/greetings/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.retrieval !== void 0 && o.call(r, "retrieval") && typeof r.retrieval != "boolean") {
        let a = { instancePath: t + "/retrieval", schemaPath: "#/properties/retrieval/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [a] : e.push(a), s++;
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), s++;
} return re.errors = e, s === 0; }
re.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function te(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = te.evaluated; if (P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0), r && typeof r == "object" && !Array.isArray(r)) {
    if (r.id === void 0 || !o.call(r, "id")) {
        let n = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "id" }, message: "must have required property 'id'" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.content === void 0 || !o.call(r, "content")) {
        let n = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "content" }, message: "must have required property 'content'" };
        e === null ? e = [n] : e.push(n), s++;
    }
    for (let n of Object.keys(r))
        if (!o.call(Re.properties, n)) {
            let a = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: n }, message: "must NOT have additional properties" };
            e === null ? e = [a] : e.push(a), s++;
        }
    if (r.id !== void 0 && o.call(r, "id")) {
        let n = r.id;
        if (typeof n == "string") {
            if (N(n) < 1) {
                let a = { instancePath: t + "/id", schemaPath: "#/properties/id/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                e === null ? e = [a] : e.push(a), s++;
            }
        }
        else {
            let a = { instancePath: t + "/id", schemaPath: "#/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.title !== void 0 && o.call(r, "title") && typeof r.title != "string") {
        let n = { instancePath: t + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.content !== void 0 && o.call(r, "content") && typeof r.content != "string") {
        let n = { instancePath: t + "/content", schemaPath: "#/properties/content/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.parent !== void 0 && o.call(r, "parent") && typeof r.parent != "string") {
        let n = { instancePath: t + "/parent", schemaPath: "#/properties/parent/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.enabled !== void 0 && o.call(r, "enabled") && typeof r.enabled != "boolean") {
        let n = { instancePath: t + "/enabled", schemaPath: "#/properties/enabled/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.comment !== void 0 && o.call(r, "comment") && typeof r.comment != "string") {
        let n = { instancePath: t + "/comment", schemaPath: "#/properties/comment/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.language !== void 0 && o.call(r, "language") && typeof r.language != "string") {
        let n = { instancePath: t + "/language", schemaPath: "#/properties/language/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.tags !== void 0 && o.call(r, "tags")) {
        let n = r.tags;
        if (Array.isArray(n)) {
            let a = n.length;
            for (let i = 0; i < a; i++)
                if (typeof n[i] != "string") {
                    let l = { instancePath: t + "/tags/" + i, schemaPath: "#/properties/tags/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [l] : e.push(l), s++;
                }
        }
        else {
            let a = { instancePath: t + "/tags", schemaPath: "#/properties/tags/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
    if (r.activation !== void 0 && o.call(r, "activation") && (re(r.activation, { instancePath: t + "/activation", parentData: r, parentDataProperty: "activation", rootData: v, dynamicAnchors: j }) || (e = e === null ? re.errors : e.concat(re.errors), s = e.length)), r.placement !== void 0 && o.call(r, "placement")) {
        let n = r.placement, a = s, i = !1, l = null, c = s;
        if (n && typeof n == "object" && !Array.isArray(n)) {
            if (n.slot === void 0 || !o.call(n, "slot")) {
                let u = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/0/required", keyword: "required", params: { missingProperty: "slot" }, message: "must have required property 'slot'" };
                e === null ? e = [u] : e.push(u), s++;
            }
            for (let u of Object.keys(n))
                if (u !== "slot") {
                    let b = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/0/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: u }, message: "must NOT have additional properties" };
                    e === null ? e = [b] : e.push(b), s++;
                }
            if (n.slot !== void 0 && o.call(n, "slot")) {
                let u = n.slot;
                if (!(u === "before_character" || u === "after_character" || u === "before_examples" || u === "after_examples" || u === "before_scenario" || u === "after_scenario" || u === "author_note_top" || u === "author_note_bottom" || u === "prompt_top" || u === "prompt_bottom" || u === "before_chat" || u === "personality_append" || u === "scenario_append")) {
                    let b = { instancePath: t + "/placement/slot", schemaPath: "#/$defs/Placement/oneOf/0/properties/slot/enum", keyword: "enum", params: { allowedValues: Ae.oneOf[0].properties.slot.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [b] : e.push(b), s++;
                }
            }
        }
        else {
            let u = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [u] : e.push(u), s++;
        }
        var p = c === s;
        if (p) {
            i = !0, l = 0;
            var m = !0;
        }
        let f = s;
        if (n && typeof n == "object" && !Array.isArray(n)) {
            if (n.slot === void 0 || !o.call(n, "slot")) {
                let u = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/1/required", keyword: "required", params: { missingProperty: "slot" }, message: "must have required property 'slot'" };
                e === null ? e = [u] : e.push(u), s++;
            }
            if (n.depth === void 0 || !o.call(n, "depth")) {
                let u = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/1/required", keyword: "required", params: { missingProperty: "depth" }, message: "must have required property 'depth'" };
                e === null ? e = [u] : e.push(u), s++;
            }
            for (let u of Object.keys(n))
                if (!(u === "slot" || u === "depth" || u === "role")) {
                    let b = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: u }, message: "must NOT have additional properties" };
                    e === null ? e = [b] : e.push(b), s++;
                }
            if (n.slot !== void 0 && o.call(n, "slot") && n.slot !== "at_depth") {
                let u = { instancePath: t + "/placement/slot", schemaPath: "#/$defs/Placement/oneOf/1/properties/slot/const", keyword: "const", params: { allowedValue: "at_depth" }, message: "must be equal to constant" };
                e === null ? e = [u] : e.push(u), s++;
            }
            if (n.depth !== void 0 && o.call(n, "depth")) {
                let u = n.depth;
                if (!(typeof u == "number" && !(u % 1) && !isNaN(u))) {
                    let b = { instancePath: t + "/placement/depth", schemaPath: "#/$defs/Placement/oneOf/1/properties/depth/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [b] : e.push(b), s++;
                }
                if (typeof u == "number" && (u < 0 || isNaN(u))) {
                    let b = { instancePath: t + "/placement/depth", schemaPath: "#/$defs/Placement/oneOf/1/properties/depth/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [b] : e.push(b), s++;
                }
            }
            if (n.role !== void 0 && o.call(n, "role")) {
                let u = n.role;
                if (!(u === "system" || u === "user" || u === "assistant")) {
                    let b = { instancePath: t + "/placement/role", schemaPath: "#/$defs/Placement/oneOf/1/properties/role/enum", keyword: "enum", params: { allowedValues: Ae.oneOf[1].properties.role.enum }, message: "must be equal to one of the allowed values" };
                    e === null ? e = [b] : e.push(b), s++;
                }
            }
        }
        else {
            let u = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [u] : e.push(u), s++;
        }
        var p = f === s;
        if (p && i)
            i = !1, l = [l, 1];
        else {
            p && (i = !0, l = 1, m !== !0 && (m = !0));
            let u = s;
            if (n && typeof n == "object" && !Array.isArray(n)) {
                if (n.slot === void 0 || !o.call(n, "slot")) {
                    let y = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/2/required", keyword: "required", params: { missingProperty: "slot" }, message: "must have required property 'slot'" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                if (n.name === void 0 || !o.call(n, "name")) {
                    let y = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/2/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                for (let y of Object.keys(n))
                    if (!(y === "slot" || y === "name")) {
                        let g = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/2/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: y }, message: "must NOT have additional properties" };
                        e === null ? e = [g] : e.push(g), s++;
                    }
                if (n.slot !== void 0 && o.call(n, "slot") && n.slot !== "named") {
                    let y = { instancePath: t + "/placement/slot", schemaPath: "#/$defs/Placement/oneOf/2/properties/slot/const", keyword: "const", params: { allowedValue: "named" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                if (n.name !== void 0 && o.call(n, "name")) {
                    let y = n.name;
                    if (typeof y == "string") {
                        if (N(y) < 1) {
                            let g = { instancePath: t + "/placement/name", schemaPath: "#/$defs/Placement/oneOf/2/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                            e === null ? e = [g] : e.push(g), s++;
                        }
                    }
                    else {
                        let g = { instancePath: t + "/placement/name", schemaPath: "#/$defs/Placement/oneOf/2/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        e === null ? e = [g] : e.push(g), s++;
                    }
                }
            }
            else {
                let y = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                e === null ? e = [y] : e.push(y), s++;
            }
            var p = u === s;
            p && i ? (i = !1, l = [l, 2]) : p && (i = !0, l = 2, m !== !0 && (m = !0));
        }
        if (i)
            s = a, e !== null && (a ? e.length = a : e = null);
        else {
            let u = { instancePath: t + "/placement", schemaPath: "#/$defs/Placement/oneOf", keyword: "oneOf", params: { passingSchemas: l }, message: "must match exactly one schema in oneOf" };
            e === null ? e = [u] : e.push(u), s++;
        }
    }
    if (r.order !== void 0 && o.call(r, "order") && typeof r.order != "number") {
        let n = { instancePath: t + "/order", schemaPath: "#/properties/order/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.priority !== void 0 && o.call(r, "priority") && typeof r.priority != "number") {
        let n = { instancePath: t + "/priority", schemaPath: "#/properties/priority/type", keyword: "type", params: { type: "number" }, message: "must be number" };
        e === null ? e = [n] : e.push(n), s++;
    }
    if (r.extensions !== void 0 && o.call(r, "extensions")) {
        let n = r.extensions;
        if (!(n && typeof n == "object" && !Array.isArray(n))) {
            let a = { instancePath: t + "/extensions", schemaPath: "#/$defs/Extensions/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [a] : e.push(a), s++;
        }
    }
}
else {
    let n = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [n] : e.push(n), s++;
} return te.errors = e, s === 0; }
te.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
function ce(r, { instancePath: t = "", parentData: O, parentDataProperty: A, rootData: v = r, dynamicAnchors: j = {} } = {}) { let e = null, s = 0, P = ce.evaluated; if (P.dynamicProps && (P.props = void 0), P.dynamicItems && (P.items = void 0), r && typeof r == "object" && !Array.isArray(r)) {
    if (r.format === void 0 || !o.call(r, "format")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "format" }, message: "must have required property 'format'" };
        e === null ? e = [a] : e.push(a), s++;
    }
    if (r.version === void 0 || !o.call(r, "version")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "version" }, message: "must have required property 'version'" };
        e === null ? e = [a] : e.push(a), s++;
    }
    if (r.book === void 0 || !o.call(r, "book")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "book" }, message: "must have required property 'book'" };
        e === null ? e = [a] : e.push(a), s++;
    }
    if (r.entries === void 0 || !o.call(r, "entries")) {
        let a = { instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: "entries" }, message: "must have required property 'entries'" };
        e === null ? e = [a] : e.push(a), s++;
    }
    for (let a of Object.keys(r))
        if (!(a === "$schema" || a === "format" || a === "version" || a === "book" || a === "scan" || a === "entries" || a === "extensions" || a === "joiner")) {
            let i = { instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" };
            e === null ? e = [i] : e.push(i), s++;
        }
    if (r.$schema !== void 0 && o.call(r, "$schema") && typeof r.$schema != "string") {
        let a = { instancePath: t + "/$schema", schemaPath: "#/properties/%24schema/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), s++;
    }
    if (r.format !== void 0 && o.call(r, "format") && r.format !== "mors.lore") {
        let a = { instancePath: t + "/format", schemaPath: "#/properties/format/const", keyword: "const", params: { allowedValue: "mors.lore" }, message: "must be equal to constant" };
        e === null ? e = [a] : e.push(a), s++;
    }
    if (r.version !== void 0 && o.call(r, "version") && r.version !== "0.1") {
        let a = { instancePath: t + "/version", schemaPath: "#/properties/version/const", keyword: "const", params: { allowedValue: "0.1" }, message: "must be equal to constant" };
        e === null ? e = [a] : e.push(a), s++;
    }
    if (r.book !== void 0 && o.call(r, "book")) {
        let a = r.book;
        if (a && typeof a == "object" && !Array.isArray(a)) {
            if (a.name === void 0 || !o.call(a, "name")) {
                let i = { instancePath: t + "/book", schemaPath: "#/$defs/BookMeta/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                e === null ? e = [i] : e.push(i), s++;
            }
            for (let i of Object.keys(a))
                if (!o.call(Be.properties, i)) {
                    let l = { instancePath: t + "/book", schemaPath: "#/$defs/BookMeta/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            if (a.id !== void 0 && o.call(a, "id") && typeof a.id != "string") {
                let i = { instancePath: t + "/book/id", schemaPath: "#/$defs/BookMeta/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [i] : e.push(i), s++;
            }
            if (a.name !== void 0 && o.call(a, "name") && typeof a.name != "string") {
                let i = { instancePath: t + "/book/name", schemaPath: "#/$defs/BookMeta/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [i] : e.push(i), s++;
            }
            if (a.description !== void 0 && o.call(a, "description") && typeof a.description != "string") {
                let i = { instancePath: t + "/book/description", schemaPath: "#/$defs/BookMeta/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [i] : e.push(i), s++;
            }
            if (a.language !== void 0 && o.call(a, "language") && typeof a.language != "string") {
                let i = { instancePath: t + "/book/language", schemaPath: "#/$defs/BookMeta/properties/language/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [i] : e.push(i), s++;
            }
            if (a.authors !== void 0 && o.call(a, "authors")) {
                let i = a.authors;
                if (Array.isArray(i)) {
                    let l = i.length;
                    for (let c = 0; c < l; c++)
                        if (typeof i[c] != "string") {
                            let f = { instancePath: t + "/book/authors/" + c, schemaPath: "#/$defs/BookMeta/properties/authors/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [f] : e.push(f), s++;
                        }
                }
                else {
                    let l = { instancePath: t + "/book/authors", schemaPath: "#/$defs/BookMeta/properties/authors/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
            if (a.license !== void 0 && o.call(a, "license") && typeof a.license != "string") {
                let i = { instancePath: t + "/book/license", schemaPath: "#/$defs/BookMeta/properties/license/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [i] : e.push(i), s++;
            }
            if (a.source !== void 0 && o.call(a, "source")) {
                let i = a.source;
                if (Array.isArray(i)) {
                    let l = i.length;
                    for (let c = 0; c < l; c++)
                        if (typeof i[c] != "string") {
                            let f = { instancePath: t + "/book/source/" + c, schemaPath: "#/$defs/BookMeta/properties/source/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [f] : e.push(f), s++;
                        }
                }
                else {
                    let l = { instancePath: t + "/book/source", schemaPath: "#/$defs/BookMeta/properties/source/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
            if (a.revision !== void 0 && o.call(a, "revision") && typeof a.revision != "string") {
                let i = { instancePath: t + "/book/revision", schemaPath: "#/$defs/BookMeta/properties/revision/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                e === null ? e = [i] : e.push(i), s++;
            }
            if (a.tags !== void 0 && o.call(a, "tags")) {
                let i = a.tags;
                if (Array.isArray(i)) {
                    let l = i.length;
                    for (let c = 0; c < l; c++)
                        if (typeof i[c] != "string") {
                            let f = { instancePath: t + "/book/tags/" + c, schemaPath: "#/$defs/BookMeta/properties/tags/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            e === null ? e = [f] : e.push(f), s++;
                        }
                }
                else {
                    let l = { instancePath: t + "/book/tags", schemaPath: "#/$defs/BookMeta/properties/tags/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
            if (a.namespace !== void 0 && o.call(a, "namespace")) {
                let i = a.namespace;
                if (typeof i == "string") {
                    if (N(i) < 1) {
                        let l = { instancePath: t + "/book/namespace", schemaPath: "#/$defs/BookMeta/properties/namespace/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                        e === null ? e = [l] : e.push(l), s++;
                    }
                }
                else {
                    let l = { instancePath: t + "/book/namespace", schemaPath: "#/$defs/BookMeta/properties/namespace/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
        }
        else {
            let i = { instancePath: t + "/book", schemaPath: "#/$defs/BookMeta/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.scan !== void 0 && o.call(r, "scan")) {
        let a = r.scan;
        if (a && typeof a == "object" && !Array.isArray(a)) {
            for (let i of Object.keys(a))
                if (!(i === "depth" || i === "include_names" || i === "sources" || i === "whole_words" || i === "max_recursion" || i === "budget")) {
                    let l = { instancePath: t + "/scan", schemaPath: "#/$defs/ScanSettings/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            if (a.depth !== void 0 && o.call(a, "depth")) {
                let i = a.depth, l = s, c = !1, f = null, u = s;
                if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/$defs/ScanSettings/properties/depth/oneOf/0/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                if (typeof i == "number" && (i < 0 || isNaN(i))) {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/$defs/ScanSettings/properties/depth/oneOf/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                var m = u === s;
                m && (c = !0, f = 0);
                let b = s;
                if (i !== "all") {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/$defs/ScanSettings/properties/depth/oneOf/1/const", keyword: "const", params: { allowedValue: "all" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                var m = b === s;
                if (m && c ? (c = !1, f = [f, 1]) : m && (c = !0, f = 1), c)
                    s = l, e !== null && (l ? e.length = l : e = null);
                else {
                    let y = { instancePath: t + "/scan/depth", schemaPath: "#/$defs/ScanSettings/properties/depth/oneOf", keyword: "oneOf", params: { passingSchemas: f }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), s++;
                }
            }
            if (a.include_names !== void 0 && o.call(a, "include_names") && typeof a.include_names != "boolean") {
                let i = { instancePath: t + "/scan/include_names", schemaPath: "#/$defs/ScanSettings/properties/include_names/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [i] : e.push(i), s++;
            }
            if (a.sources !== void 0 && o.call(a, "sources")) {
                let i = a.sources;
                if (Array.isArray(i)) {
                    let l = i.length;
                    for (let u = 0; u < l; u++) {
                        let b = i[u];
                        if (!(b === "chat" || b === "character" || b === "persona" || b === "scenario" || b === "lore")) {
                            let y = { instancePath: t + "/scan/sources/" + u, schemaPath: "#/$defs/ScanSettings/properties/sources/items/enum", keyword: "enum", params: { allowedValues: Ke.properties.sources.items.enum }, message: "must be equal to one of the allowed values" };
                            e === null ? e = [y] : e.push(y), s++;
                        }
                    }
                    let c = i.length, f;
                    if (c > 1) {
                        e: for (; c--;)
                            for (f = c; f--;)
                                if (R(i[c], i[f])) {
                                    let u = { instancePath: t + "/scan/sources", schemaPath: "#/$defs/ScanSettings/properties/sources/uniqueItems", keyword: "uniqueItems", params: { i: c, j: f }, message: "must NOT have duplicate items (items ## " + f + " and " + c + " are identical)" };
                                    e === null ? e = [u] : e.push(u), s++;
                                    break e;
                                }
                    }
                }
                else {
                    let l = { instancePath: t + "/scan/sources", schemaPath: "#/$defs/ScanSettings/properties/sources/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                    e === null ? e = [l] : e.push(l), s++;
                }
            }
            if (a.whole_words !== void 0 && o.call(a, "whole_words") && typeof a.whole_words != "boolean") {
                let i = { instancePath: t + "/scan/whole_words", schemaPath: "#/$defs/ScanSettings/properties/whole_words/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                e === null ? e = [i] : e.push(i), s++;
            }
            if (a.max_recursion !== void 0 && o.call(a, "max_recursion")) {
                let i = a.max_recursion, l = s, c = !1, f = null, u = s;
                if (!(typeof i == "number" && !(i % 1) && !isNaN(i))) {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/$defs/ScanSettings/properties/max_recursion/oneOf/0/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                if (typeof i == "number" && (i < 0 || isNaN(i))) {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/$defs/ScanSettings/properties/max_recursion/oneOf/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                var p = u === s;
                p && (c = !0, f = 0);
                let b = s;
                if (i !== "unlimited") {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/$defs/ScanSettings/properties/max_recursion/oneOf/1/const", keyword: "const", params: { allowedValue: "unlimited" }, message: "must be equal to constant" };
                    e === null ? e = [y] : e.push(y), s++;
                }
                var p = b === s;
                if (p && c ? (c = !1, f = [f, 1]) : p && (c = !0, f = 1), c)
                    s = l, e !== null && (l ? e.length = l : e = null);
                else {
                    let y = { instancePath: t + "/scan/max_recursion", schemaPath: "#/$defs/ScanSettings/properties/max_recursion/oneOf", keyword: "oneOf", params: { passingSchemas: f }, message: "must match exactly one schema in oneOf" };
                    e === null ? e = [y] : e.push(y), s++;
                }
            }
            if (a.budget !== void 0 && o.call(a, "budget")) {
                let i = a.budget, l = s, c = s;
                if (i && typeof i == "object" && !Array.isArray(i)) {
                    let f;
                    if ((i.tokens === void 0 || !o.call(i, "tokens")) && (f = "tokens") || (i.context_fraction === void 0 || !o.call(i, "context_fraction")) && (f = "context_fraction")) {
                        let u = {};
                        e === null ? e = [u] : e.push(u), s++;
                    }
                }
                var n = c === s;
                if (n) {
                    let f = { instancePath: t + "/scan/budget", schemaPath: "#/$defs/ScanSettings/properties/budget/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    e === null ? e = [f] : e.push(f), s++;
                }
                else
                    s = l, e !== null && (l ? e.length = l : e = null);
                if (i && typeof i == "object" && !Array.isArray(i)) {
                    if (Object.keys(i).length < 1) {
                        let f = { instancePath: t + "/scan/budget", schemaPath: "#/$defs/ScanSettings/properties/budget/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
                        e === null ? e = [f] : e.push(f), s++;
                    }
                    for (let f of Object.keys(i))
                        if (!(f === "tokens" || f === "context_fraction" || f === "max_entries")) {
                            let u = { instancePath: t + "/scan/budget", schemaPath: "#/$defs/ScanSettings/properties/budget/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: f }, message: "must NOT have additional properties" };
                            e === null ? e = [u] : e.push(u), s++;
                        }
                    if (i.tokens !== void 0 && o.call(i, "tokens")) {
                        let f = i.tokens;
                        if (!(typeof f == "number" && !(f % 1) && !isNaN(f))) {
                            let u = { instancePath: t + "/scan/budget/tokens", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/tokens/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                            e === null ? e = [u] : e.push(u), s++;
                        }
                        if (typeof f == "number" && (f < 0 || isNaN(f))) {
                            let u = { instancePath: t + "/scan/budget/tokens", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/tokens/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                            e === null ? e = [u] : e.push(u), s++;
                        }
                    }
                    if (i.context_fraction !== void 0 && o.call(i, "context_fraction")) {
                        let f = i.context_fraction;
                        if (typeof f == "number") {
                            if (f > 1 || isNaN(f)) {
                                let u = { instancePath: t + "/scan/budget/context_fraction", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/context_fraction/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1 }, message: "must be <= 1" };
                                e === null ? e = [u] : e.push(u), s++;
                            }
                            if (f <= 0 || isNaN(f)) {
                                let u = { instancePath: t + "/scan/budget/context_fraction", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/context_fraction/exclusiveMinimum", keyword: "exclusiveMinimum", params: { comparison: ">", limit: 0 }, message: "must be > 0" };
                                e === null ? e = [u] : e.push(u), s++;
                            }
                        }
                        else {
                            let u = { instancePath: t + "/scan/budget/context_fraction", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/context_fraction/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                            e === null ? e = [u] : e.push(u), s++;
                        }
                    }
                    if (i.max_entries !== void 0 && o.call(i, "max_entries")) {
                        let f = i.max_entries;
                        if (!(typeof f == "number" && !(f % 1) && !isNaN(f))) {
                            let u = { instancePath: t + "/scan/budget/max_entries", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/max_entries/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                            e === null ? e = [u] : e.push(u), s++;
                        }
                        if (typeof f == "number" && (f < 0 || isNaN(f))) {
                            let u = { instancePath: t + "/scan/budget/max_entries", schemaPath: "#/$defs/ScanSettings/properties/budget/properties/max_entries/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
                            e === null ? e = [u] : e.push(u), s++;
                        }
                    }
                }
                else {
                    let f = { instancePath: t + "/scan/budget", schemaPath: "#/$defs/ScanSettings/properties/budget/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    e === null ? e = [f] : e.push(f), s++;
                }
            }
        }
        else {
            let i = { instancePath: t + "/scan", schemaPath: "#/$defs/ScanSettings/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.entries !== void 0 && o.call(r, "entries")) {
        let a = r.entries;
        if (Array.isArray(a)) {
            let i = a.length;
            for (let l = 0; l < i; l++)
                te(a[l], { instancePath: t + "/entries/" + l, parentData: a, parentDataProperty: l, rootData: v, dynamicAnchors: j }) || (e = e === null ? te.errors : e.concat(te.errors), s = e.length);
        }
        else {
            let i = { instancePath: t + "/entries", schemaPath: "#/properties/entries/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.extensions !== void 0 && o.call(r, "extensions")) {
        let a = r.extensions;
        if (!(a && typeof a == "object" && !Array.isArray(a))) {
            let i = { instancePath: t + "/extensions", schemaPath: "#/$defs/Extensions/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            e === null ? e = [i] : e.push(i), s++;
        }
    }
    if (r.joiner !== void 0 && o.call(r, "joiner") && typeof r.joiner != "string") {
        let a = { instancePath: t + "/joiner", schemaPath: "#/properties/joiner/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        e === null ? e = [a] : e.push(a), s++;
    }
}
else {
    let a = { instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    e === null ? e = [a] : e.push(a), s++;
} return ce.errors = e, s === 0; }
ce.evaluated = { props: !0, dynamicProps: !1, dynamicItems: !1 };
var Qe = new Map([["A", "a"], ["B", "b"], ["C", "c"], ["D", "d"], ["E", "e"], ["F", "f"], ["G", "g"], ["H", "h"], ["I", "i"], ["J", "j"], ["K", "k"], ["L", "l"], ["M", "m"], ["N", "n"], ["O", "o"], ["P", "p"], ["Q", "q"], ["R", "r"], ["S", "s"], ["T", "t"], ["U", "u"], ["V", "v"], ["W", "w"], ["X", "x"], ["Y", "y"], ["Z", "z"], ["\xB5", "\u03BC"], ["\xC0", "\xE0"], ["\xC1", "\xE1"], ["\xC2", "\xE2"], ["\xC3", "\xE3"], ["\xC4", "\xE4"], ["\xC5", "\xE5"], ["\xC6", "\xE6"], ["\xC7", "\xE7"], ["\xC8", "\xE8"], ["\xC9", "\xE9"], ["\xCA", "\xEA"], ["\xCB", "\xEB"], ["\xCC", "\xEC"], ["\xCD", "\xED"], ["\xCE", "\xEE"], ["\xCF", "\xEF"], ["\xD0", "\xF0"], ["\xD1", "\xF1"], ["\xD2", "\xF2"], ["\xD3", "\xF3"], ["\xD4", "\xF4"], ["\xD5", "\xF5"], ["\xD6", "\xF6"], ["\xD8", "\xF8"], ["\xD9", "\xF9"], ["\xDA", "\xFA"], ["\xDB", "\xFB"], ["\xDC", "\xFC"], ["\xDD", "\xFD"], ["\xDE", "\xFE"], ["\u0100", "\u0101"], ["\u0102", "\u0103"], ["\u0104", "\u0105"], ["\u0106", "\u0107"], ["\u0108", "\u0109"], ["\u010A", "\u010B"], ["\u010C", "\u010D"], ["\u010E", "\u010F"], ["\u0110", "\u0111"], ["\u0112", "\u0113"], ["\u0114", "\u0115"], ["\u0116", "\u0117"], ["\u0118", "\u0119"], ["\u011A", "\u011B"], ["\u011C", "\u011D"], ["\u011E", "\u011F"], ["\u0120", "\u0121"], ["\u0122", "\u0123"], ["\u0124", "\u0125"], ["\u0126", "\u0127"], ["\u0128", "\u0129"], ["\u012A", "\u012B"], ["\u012C", "\u012D"], ["\u012E", "\u012F"], ["\u0132", "\u0133"], ["\u0134", "\u0135"], ["\u0136", "\u0137"], ["\u0139", "\u013A"], ["\u013B", "\u013C"], ["\u013D", "\u013E"], ["\u013F", "\u0140"], ["\u0141", "\u0142"], ["\u0143", "\u0144"], ["\u0145", "\u0146"], ["\u0147", "\u0148"], ["\u014A", "\u014B"], ["\u014C", "\u014D"], ["\u014E", "\u014F"], ["\u0150", "\u0151"], ["\u0152", "\u0153"], ["\u0154", "\u0155"], ["\u0156", "\u0157"], ["\u0158", "\u0159"], ["\u015A", "\u015B"], ["\u015C", "\u015D"], ["\u015E", "\u015F"], ["\u0160", "\u0161"], ["\u0162", "\u0163"], ["\u0164", "\u0165"], ["\u0166", "\u0167"], ["\u0168", "\u0169"], ["\u016A", "\u016B"], ["\u016C", "\u016D"], ["\u016E", "\u016F"], ["\u0170", "\u0171"], ["\u0172", "\u0173"], ["\u0174", "\u0175"], ["\u0176", "\u0177"], ["\u0178", "\xFF"], ["\u0179", "\u017A"], ["\u017B", "\u017C"], ["\u017D", "\u017E"], ["\u017F", "s"], ["\u0181", "\u0253"], ["\u0182", "\u0183"], ["\u0184", "\u0185"], ["\u0186", "\u0254"], ["\u0187", "\u0188"], ["\u0189", "\u0256"], ["\u018A", "\u0257"], ["\u018B", "\u018C"], ["\u018E", "\u01DD"], ["\u018F", "\u0259"], ["\u0190", "\u025B"], ["\u0191", "\u0192"], ["\u0193", "\u0260"], ["\u0194", "\u0263"], ["\u0196", "\u0269"], ["\u0197", "\u0268"], ["\u0198", "\u0199"], ["\u019C", "\u026F"], ["\u019D", "\u0272"], ["\u019F", "\u0275"], ["\u01A0", "\u01A1"], ["\u01A2", "\u01A3"], ["\u01A4", "\u01A5"], ["\u01A6", "\u0280"], ["\u01A7", "\u01A8"], ["\u01A9", "\u0283"], ["\u01AC", "\u01AD"], ["\u01AE", "\u0288"], ["\u01AF", "\u01B0"], ["\u01B1", "\u028A"], ["\u01B2", "\u028B"], ["\u01B3", "\u01B4"], ["\u01B5", "\u01B6"], ["\u01B7", "\u0292"], ["\u01B8", "\u01B9"], ["\u01BC", "\u01BD"], ["\u01C4", "\u01C6"], ["\u01C5", "\u01C6"], ["\u01C7", "\u01C9"], ["\u01C8", "\u01C9"], ["\u01CA", "\u01CC"], ["\u01CB", "\u01CC"], ["\u01CD", "\u01CE"], ["\u01CF", "\u01D0"], ["\u01D1", "\u01D2"], ["\u01D3", "\u01D4"], ["\u01D5", "\u01D6"], ["\u01D7", "\u01D8"], ["\u01D9", "\u01DA"], ["\u01DB", "\u01DC"], ["\u01DE", "\u01DF"], ["\u01E0", "\u01E1"], ["\u01E2", "\u01E3"], ["\u01E4", "\u01E5"], ["\u01E6", "\u01E7"], ["\u01E8", "\u01E9"], ["\u01EA", "\u01EB"], ["\u01EC", "\u01ED"], ["\u01EE", "\u01EF"], ["\u01F1", "\u01F3"], ["\u01F2", "\u01F3"], ["\u01F4", "\u01F5"], ["\u01F6", "\u0195"], ["\u01F7", "\u01BF"], ["\u01F8", "\u01F9"], ["\u01FA", "\u01FB"], ["\u01FC", "\u01FD"], ["\u01FE", "\u01FF"], ["\u0200", "\u0201"], ["\u0202", "\u0203"], ["\u0204", "\u0205"], ["\u0206", "\u0207"], ["\u0208", "\u0209"], ["\u020A", "\u020B"], ["\u020C", "\u020D"], ["\u020E", "\u020F"], ["\u0210", "\u0211"], ["\u0212", "\u0213"], ["\u0214", "\u0215"], ["\u0216", "\u0217"], ["\u0218", "\u0219"], ["\u021A", "\u021B"], ["\u021C", "\u021D"], ["\u021E", "\u021F"], ["\u0220", "\u019E"], ["\u0222", "\u0223"], ["\u0224", "\u0225"], ["\u0226", "\u0227"], ["\u0228", "\u0229"], ["\u022A", "\u022B"], ["\u022C", "\u022D"], ["\u022E", "\u022F"], ["\u0230", "\u0231"], ["\u0232", "\u0233"], ["\u023A", "\u2C65"], ["\u023B", "\u023C"], ["\u023D", "\u019A"], ["\u023E", "\u2C66"], ["\u0241", "\u0242"], ["\u0243", "\u0180"], ["\u0244", "\u0289"], ["\u0245", "\u028C"], ["\u0246", "\u0247"], ["\u0248", "\u0249"], ["\u024A", "\u024B"], ["\u024C", "\u024D"], ["\u024E", "\u024F"], ["\u0345", "\u03B9"], ["\u0370", "\u0371"], ["\u0372", "\u0373"], ["\u0376", "\u0377"], ["\u037F", "\u03F3"], ["\u0386", "\u03AC"], ["\u0388", "\u03AD"], ["\u0389", "\u03AE"], ["\u038A", "\u03AF"], ["\u038C", "\u03CC"], ["\u038E", "\u03CD"], ["\u038F", "\u03CE"], ["\u0391", "\u03B1"], ["\u0392", "\u03B2"], ["\u0393", "\u03B3"], ["\u0394", "\u03B4"], ["\u0395", "\u03B5"], ["\u0396", "\u03B6"], ["\u0397", "\u03B7"], ["\u0398", "\u03B8"], ["\u0399", "\u03B9"], ["\u039A", "\u03BA"], ["\u039B", "\u03BB"], ["\u039C", "\u03BC"], ["\u039D", "\u03BD"], ["\u039E", "\u03BE"], ["\u039F", "\u03BF"], ["\u03A0", "\u03C0"], ["\u03A1", "\u03C1"], ["\u03A3", "\u03C3"], ["\u03A4", "\u03C4"], ["\u03A5", "\u03C5"], ["\u03A6", "\u03C6"], ["\u03A7", "\u03C7"], ["\u03A8", "\u03C8"], ["\u03A9", "\u03C9"], ["\u03AA", "\u03CA"], ["\u03AB", "\u03CB"], ["\u03C2", "\u03C3"], ["\u03CF", "\u03D7"], ["\u03D0", "\u03B2"], ["\u03D1", "\u03B8"], ["\u03D5", "\u03C6"], ["\u03D6", "\u03C0"], ["\u03D8", "\u03D9"], ["\u03DA", "\u03DB"], ["\u03DC", "\u03DD"], ["\u03DE", "\u03DF"], ["\u03E0", "\u03E1"], ["\u03E2", "\u03E3"], ["\u03E4", "\u03E5"], ["\u03E6", "\u03E7"], ["\u03E8", "\u03E9"], ["\u03EA", "\u03EB"], ["\u03EC", "\u03ED"], ["\u03EE", "\u03EF"], ["\u03F0", "\u03BA"], ["\u03F1", "\u03C1"], ["\u03F4", "\u03B8"], ["\u03F5", "\u03B5"], ["\u03F7", "\u03F8"], ["\u03F9", "\u03F2"], ["\u03FA", "\u03FB"], ["\u03FD", "\u037B"], ["\u03FE", "\u037C"], ["\u03FF", "\u037D"], ["\u0400", "\u0450"], ["\u0401", "\u0451"], ["\u0402", "\u0452"], ["\u0403", "\u0453"], ["\u0404", "\u0454"], ["\u0405", "\u0455"], ["\u0406", "\u0456"], ["\u0407", "\u0457"], ["\u0408", "\u0458"], ["\u0409", "\u0459"], ["\u040A", "\u045A"], ["\u040B", "\u045B"], ["\u040C", "\u045C"], ["\u040D", "\u045D"], ["\u040E", "\u045E"], ["\u040F", "\u045F"], ["\u0410", "\u0430"], ["\u0411", "\u0431"], ["\u0412", "\u0432"], ["\u0413", "\u0433"], ["\u0414", "\u0434"], ["\u0415", "\u0435"], ["\u0416", "\u0436"], ["\u0417", "\u0437"], ["\u0418", "\u0438"], ["\u0419", "\u0439"], ["\u041A", "\u043A"], ["\u041B", "\u043B"], ["\u041C", "\u043C"], ["\u041D", "\u043D"], ["\u041E", "\u043E"], ["\u041F", "\u043F"], ["\u0420", "\u0440"], ["\u0421", "\u0441"], ["\u0422", "\u0442"], ["\u0423", "\u0443"], ["\u0424", "\u0444"], ["\u0425", "\u0445"], ["\u0426", "\u0446"], ["\u0427", "\u0447"], ["\u0428", "\u0448"], ["\u0429", "\u0449"], ["\u042A", "\u044A"], ["\u042B", "\u044B"], ["\u042C", "\u044C"], ["\u042D", "\u044D"], ["\u042E", "\u044E"], ["\u042F", "\u044F"], ["\u0460", "\u0461"], ["\u0462", "\u0463"], ["\u0464", "\u0465"], ["\u0466", "\u0467"], ["\u0468", "\u0469"], ["\u046A", "\u046B"], ["\u046C", "\u046D"], ["\u046E", "\u046F"], ["\u0470", "\u0471"], ["\u0472", "\u0473"], ["\u0474", "\u0475"], ["\u0476", "\u0477"], ["\u0478", "\u0479"], ["\u047A", "\u047B"], ["\u047C", "\u047D"], ["\u047E", "\u047F"], ["\u0480", "\u0481"], ["\u048A", "\u048B"], ["\u048C", "\u048D"], ["\u048E", "\u048F"], ["\u0490", "\u0491"], ["\u0492", "\u0493"], ["\u0494", "\u0495"], ["\u0496", "\u0497"], ["\u0498", "\u0499"], ["\u049A", "\u049B"], ["\u049C", "\u049D"], ["\u049E", "\u049F"], ["\u04A0", "\u04A1"], ["\u04A2", "\u04A3"], ["\u04A4", "\u04A5"], ["\u04A6", "\u04A7"], ["\u04A8", "\u04A9"], ["\u04AA", "\u04AB"], ["\u04AC", "\u04AD"], ["\u04AE", "\u04AF"], ["\u04B0", "\u04B1"], ["\u04B2", "\u04B3"], ["\u04B4", "\u04B5"], ["\u04B6", "\u04B7"], ["\u04B8", "\u04B9"], ["\u04BA", "\u04BB"], ["\u04BC", "\u04BD"], ["\u04BE", "\u04BF"], ["\u04C0", "\u04CF"], ["\u04C1", "\u04C2"], ["\u04C3", "\u04C4"], ["\u04C5", "\u04C6"], ["\u04C7", "\u04C8"], ["\u04C9", "\u04CA"], ["\u04CB", "\u04CC"], ["\u04CD", "\u04CE"], ["\u04D0", "\u04D1"], ["\u04D2", "\u04D3"], ["\u04D4", "\u04D5"], ["\u04D6", "\u04D7"], ["\u04D8", "\u04D9"], ["\u04DA", "\u04DB"], ["\u04DC", "\u04DD"], ["\u04DE", "\u04DF"], ["\u04E0", "\u04E1"], ["\u04E2", "\u04E3"], ["\u04E4", "\u04E5"], ["\u04E6", "\u04E7"], ["\u04E8", "\u04E9"], ["\u04EA", "\u04EB"], ["\u04EC", "\u04ED"], ["\u04EE", "\u04EF"], ["\u04F0", "\u04F1"], ["\u04F2", "\u04F3"], ["\u04F4", "\u04F5"], ["\u04F6", "\u04F7"], ["\u04F8", "\u04F9"], ["\u04FA", "\u04FB"], ["\u04FC", "\u04FD"], ["\u04FE", "\u04FF"], ["\u0500", "\u0501"], ["\u0502", "\u0503"], ["\u0504", "\u0505"], ["\u0506", "\u0507"], ["\u0508", "\u0509"], ["\u050A", "\u050B"], ["\u050C", "\u050D"], ["\u050E", "\u050F"], ["\u0510", "\u0511"], ["\u0512", "\u0513"], ["\u0514", "\u0515"], ["\u0516", "\u0517"], ["\u0518", "\u0519"], ["\u051A", "\u051B"], ["\u051C", "\u051D"], ["\u051E", "\u051F"], ["\u0520", "\u0521"], ["\u0522", "\u0523"], ["\u0524", "\u0525"], ["\u0526", "\u0527"], ["\u0528", "\u0529"], ["\u052A", "\u052B"], ["\u052C", "\u052D"], ["\u052E", "\u052F"], ["\u0531", "\u0561"], ["\u0532", "\u0562"], ["\u0533", "\u0563"], ["\u0534", "\u0564"], ["\u0535", "\u0565"], ["\u0536", "\u0566"], ["\u0537", "\u0567"], ["\u0538", "\u0568"], ["\u0539", "\u0569"], ["\u053A", "\u056A"], ["\u053B", "\u056B"], ["\u053C", "\u056C"], ["\u053D", "\u056D"], ["\u053E", "\u056E"], ["\u053F", "\u056F"], ["\u0540", "\u0570"], ["\u0541", "\u0571"], ["\u0542", "\u0572"], ["\u0543", "\u0573"], ["\u0544", "\u0574"], ["\u0545", "\u0575"], ["\u0546", "\u0576"], ["\u0547", "\u0577"], ["\u0548", "\u0578"], ["\u0549", "\u0579"], ["\u054A", "\u057A"], ["\u054B", "\u057B"], ["\u054C", "\u057C"], ["\u054D", "\u057D"], ["\u054E", "\u057E"], ["\u054F", "\u057F"], ["\u0550", "\u0580"], ["\u0551", "\u0581"], ["\u0552", "\u0582"], ["\u0553", "\u0583"], ["\u0554", "\u0584"], ["\u0555", "\u0585"], ["\u0556", "\u0586"], ["\u10A0", "\u2D00"], ["\u10A1", "\u2D01"], ["\u10A2", "\u2D02"], ["\u10A3", "\u2D03"], ["\u10A4", "\u2D04"], ["\u10A5", "\u2D05"], ["\u10A6", "\u2D06"], ["\u10A7", "\u2D07"], ["\u10A8", "\u2D08"], ["\u10A9", "\u2D09"], ["\u10AA", "\u2D0A"], ["\u10AB", "\u2D0B"], ["\u10AC", "\u2D0C"], ["\u10AD", "\u2D0D"], ["\u10AE", "\u2D0E"], ["\u10AF", "\u2D0F"], ["\u10B0", "\u2D10"], ["\u10B1", "\u2D11"], ["\u10B2", "\u2D12"], ["\u10B3", "\u2D13"], ["\u10B4", "\u2D14"], ["\u10B5", "\u2D15"], ["\u10B6", "\u2D16"], ["\u10B7", "\u2D17"], ["\u10B8", "\u2D18"], ["\u10B9", "\u2D19"], ["\u10BA", "\u2D1A"], ["\u10BB", "\u2D1B"], ["\u10BC", "\u2D1C"], ["\u10BD", "\u2D1D"], ["\u10BE", "\u2D1E"], ["\u10BF", "\u2D1F"], ["\u10C0", "\u2D20"], ["\u10C1", "\u2D21"], ["\u10C2", "\u2D22"], ["\u10C3", "\u2D23"], ["\u10C4", "\u2D24"], ["\u10C5", "\u2D25"], ["\u10C7", "\u2D27"], ["\u10CD", "\u2D2D"], ["\u13F8", "\u13F0"], ["\u13F9", "\u13F1"], ["\u13FA", "\u13F2"], ["\u13FB", "\u13F3"], ["\u13FC", "\u13F4"], ["\u13FD", "\u13F5"], ["\u1C80", "\u0432"], ["\u1C81", "\u0434"], ["\u1C82", "\u043E"], ["\u1C83", "\u0441"], ["\u1C84", "\u0442"], ["\u1C85", "\u0442"], ["\u1C86", "\u044A"], ["\u1C87", "\u0463"], ["\u1C88", "\uA64B"], ["\u1C89", "\u1C8A"], ["\u1C90", "\u10D0"], ["\u1C91", "\u10D1"], ["\u1C92", "\u10D2"], ["\u1C93", "\u10D3"], ["\u1C94", "\u10D4"], ["\u1C95", "\u10D5"], ["\u1C96", "\u10D6"], ["\u1C97", "\u10D7"], ["\u1C98", "\u10D8"], ["\u1C99", "\u10D9"], ["\u1C9A", "\u10DA"], ["\u1C9B", "\u10DB"], ["\u1C9C", "\u10DC"], ["\u1C9D", "\u10DD"], ["\u1C9E", "\u10DE"], ["\u1C9F", "\u10DF"], ["\u1CA0", "\u10E0"], ["\u1CA1", "\u10E1"], ["\u1CA2", "\u10E2"], ["\u1CA3", "\u10E3"], ["\u1CA4", "\u10E4"], ["\u1CA5", "\u10E5"], ["\u1CA6", "\u10E6"], ["\u1CA7", "\u10E7"], ["\u1CA8", "\u10E8"], ["\u1CA9", "\u10E9"], ["\u1CAA", "\u10EA"], ["\u1CAB", "\u10EB"], ["\u1CAC", "\u10EC"], ["\u1CAD", "\u10ED"], ["\u1CAE", "\u10EE"], ["\u1CAF", "\u10EF"], ["\u1CB0", "\u10F0"], ["\u1CB1", "\u10F1"], ["\u1CB2", "\u10F2"], ["\u1CB3", "\u10F3"], ["\u1CB4", "\u10F4"], ["\u1CB5", "\u10F5"], ["\u1CB6", "\u10F6"], ["\u1CB7", "\u10F7"], ["\u1CB8", "\u10F8"], ["\u1CB9", "\u10F9"], ["\u1CBA", "\u10FA"], ["\u1CBD", "\u10FD"], ["\u1CBE", "\u10FE"], ["\u1CBF", "\u10FF"], ["\u1E00", "\u1E01"], ["\u1E02", "\u1E03"], ["\u1E04", "\u1E05"], ["\u1E06", "\u1E07"], ["\u1E08", "\u1E09"], ["\u1E0A", "\u1E0B"], ["\u1E0C", "\u1E0D"], ["\u1E0E", "\u1E0F"], ["\u1E10", "\u1E11"], ["\u1E12", "\u1E13"], ["\u1E14", "\u1E15"], ["\u1E16", "\u1E17"], ["\u1E18", "\u1E19"], ["\u1E1A", "\u1E1B"], ["\u1E1C", "\u1E1D"], ["\u1E1E", "\u1E1F"], ["\u1E20", "\u1E21"], ["\u1E22", "\u1E23"], ["\u1E24", "\u1E25"], ["\u1E26", "\u1E27"], ["\u1E28", "\u1E29"], ["\u1E2A", "\u1E2B"], ["\u1E2C", "\u1E2D"], ["\u1E2E", "\u1E2F"], ["\u1E30", "\u1E31"], ["\u1E32", "\u1E33"], ["\u1E34", "\u1E35"], ["\u1E36", "\u1E37"], ["\u1E38", "\u1E39"], ["\u1E3A", "\u1E3B"], ["\u1E3C", "\u1E3D"], ["\u1E3E", "\u1E3F"], ["\u1E40", "\u1E41"], ["\u1E42", "\u1E43"], ["\u1E44", "\u1E45"], ["\u1E46", "\u1E47"], ["\u1E48", "\u1E49"], ["\u1E4A", "\u1E4B"], ["\u1E4C", "\u1E4D"], ["\u1E4E", "\u1E4F"], ["\u1E50", "\u1E51"], ["\u1E52", "\u1E53"], ["\u1E54", "\u1E55"], ["\u1E56", "\u1E57"], ["\u1E58", "\u1E59"], ["\u1E5A", "\u1E5B"], ["\u1E5C", "\u1E5D"], ["\u1E5E", "\u1E5F"], ["\u1E60", "\u1E61"], ["\u1E62", "\u1E63"], ["\u1E64", "\u1E65"], ["\u1E66", "\u1E67"], ["\u1E68", "\u1E69"], ["\u1E6A", "\u1E6B"], ["\u1E6C", "\u1E6D"], ["\u1E6E", "\u1E6F"], ["\u1E70", "\u1E71"], ["\u1E72", "\u1E73"], ["\u1E74", "\u1E75"], ["\u1E76", "\u1E77"], ["\u1E78", "\u1E79"], ["\u1E7A", "\u1E7B"], ["\u1E7C", "\u1E7D"], ["\u1E7E", "\u1E7F"], ["\u1E80", "\u1E81"], ["\u1E82", "\u1E83"], ["\u1E84", "\u1E85"], ["\u1E86", "\u1E87"], ["\u1E88", "\u1E89"], ["\u1E8A", "\u1E8B"], ["\u1E8C", "\u1E8D"], ["\u1E8E", "\u1E8F"], ["\u1E90", "\u1E91"], ["\u1E92", "\u1E93"], ["\u1E94", "\u1E95"], ["\u1E9B", "\u1E61"], ["\u1EA0", "\u1EA1"], ["\u1EA2", "\u1EA3"], ["\u1EA4", "\u1EA5"], ["\u1EA6", "\u1EA7"], ["\u1EA8", "\u1EA9"], ["\u1EAA", "\u1EAB"], ["\u1EAC", "\u1EAD"], ["\u1EAE", "\u1EAF"], ["\u1EB0", "\u1EB1"], ["\u1EB2", "\u1EB3"], ["\u1EB4", "\u1EB5"], ["\u1EB6", "\u1EB7"], ["\u1EB8", "\u1EB9"], ["\u1EBA", "\u1EBB"], ["\u1EBC", "\u1EBD"], ["\u1EBE", "\u1EBF"], ["\u1EC0", "\u1EC1"], ["\u1EC2", "\u1EC3"], ["\u1EC4", "\u1EC5"], ["\u1EC6", "\u1EC7"], ["\u1EC8", "\u1EC9"], ["\u1ECA", "\u1ECB"], ["\u1ECC", "\u1ECD"], ["\u1ECE", "\u1ECF"], ["\u1ED0", "\u1ED1"], ["\u1ED2", "\u1ED3"], ["\u1ED4", "\u1ED5"], ["\u1ED6", "\u1ED7"], ["\u1ED8", "\u1ED9"], ["\u1EDA", "\u1EDB"], ["\u1EDC", "\u1EDD"], ["\u1EDE", "\u1EDF"], ["\u1EE0", "\u1EE1"], ["\u1EE2", "\u1EE3"], ["\u1EE4", "\u1EE5"], ["\u1EE6", "\u1EE7"], ["\u1EE8", "\u1EE9"], ["\u1EEA", "\u1EEB"], ["\u1EEC", "\u1EED"], ["\u1EEE", "\u1EEF"], ["\u1EF0", "\u1EF1"], ["\u1EF2", "\u1EF3"], ["\u1EF4", "\u1EF5"], ["\u1EF6", "\u1EF7"], ["\u1EF8", "\u1EF9"], ["\u1EFA", "\u1EFB"], ["\u1EFC", "\u1EFD"], ["\u1EFE", "\u1EFF"], ["\u1F08", "\u1F00"], ["\u1F09", "\u1F01"], ["\u1F0A", "\u1F02"], ["\u1F0B", "\u1F03"], ["\u1F0C", "\u1F04"], ["\u1F0D", "\u1F05"], ["\u1F0E", "\u1F06"], ["\u1F0F", "\u1F07"], ["\u1F18", "\u1F10"], ["\u1F19", "\u1F11"], ["\u1F1A", "\u1F12"], ["\u1F1B", "\u1F13"], ["\u1F1C", "\u1F14"], ["\u1F1D", "\u1F15"], ["\u1F28", "\u1F20"], ["\u1F29", "\u1F21"], ["\u1F2A", "\u1F22"], ["\u1F2B", "\u1F23"], ["\u1F2C", "\u1F24"], ["\u1F2D", "\u1F25"], ["\u1F2E", "\u1F26"], ["\u1F2F", "\u1F27"], ["\u1F38", "\u1F30"], ["\u1F39", "\u1F31"], ["\u1F3A", "\u1F32"], ["\u1F3B", "\u1F33"], ["\u1F3C", "\u1F34"], ["\u1F3D", "\u1F35"], ["\u1F3E", "\u1F36"], ["\u1F3F", "\u1F37"], ["\u1F48", "\u1F40"], ["\u1F49", "\u1F41"], ["\u1F4A", "\u1F42"], ["\u1F4B", "\u1F43"], ["\u1F4C", "\u1F44"], ["\u1F4D", "\u1F45"], ["\u1F59", "\u1F51"], ["\u1F5B", "\u1F53"], ["\u1F5D", "\u1F55"], ["\u1F5F", "\u1F57"], ["\u1F68", "\u1F60"], ["\u1F69", "\u1F61"], ["\u1F6A", "\u1F62"], ["\u1F6B", "\u1F63"], ["\u1F6C", "\u1F64"], ["\u1F6D", "\u1F65"], ["\u1F6E", "\u1F66"], ["\u1F6F", "\u1F67"], ["\u1FB8", "\u1FB0"], ["\u1FB9", "\u1FB1"], ["\u1FBA", "\u1F70"], ["\u1FBB", "\u1F71"], ["\u1FBE", "\u03B9"], ["\u1FC8", "\u1F72"], ["\u1FC9", "\u1F73"], ["\u1FCA", "\u1F74"], ["\u1FCB", "\u1F75"], ["\u1FD8", "\u1FD0"], ["\u1FD9", "\u1FD1"], ["\u1FDA", "\u1F76"], ["\u1FDB", "\u1F77"], ["\u1FE8", "\u1FE0"], ["\u1FE9", "\u1FE1"], ["\u1FEA", "\u1F7A"], ["\u1FEB", "\u1F7B"], ["\u1FEC", "\u1FE5"], ["\u1FF8", "\u1F78"], ["\u1FF9", "\u1F79"], ["\u1FFA", "\u1F7C"], ["\u1FFB", "\u1F7D"], ["\u2126", "\u03C9"], ["\u212A", "k"], ["\u212B", "\xE5"], ["\u2132", "\u214E"], ["\u2160", "\u2170"], ["\u2161", "\u2171"], ["\u2162", "\u2172"], ["\u2163", "\u2173"], ["\u2164", "\u2174"], ["\u2165", "\u2175"], ["\u2166", "\u2176"], ["\u2167", "\u2177"], ["\u2168", "\u2178"], ["\u2169", "\u2179"], ["\u216A", "\u217A"], ["\u216B", "\u217B"], ["\u216C", "\u217C"], ["\u216D", "\u217D"], ["\u216E", "\u217E"], ["\u216F", "\u217F"], ["\u2183", "\u2184"], ["\u24B6", "\u24D0"], ["\u24B7", "\u24D1"], ["\u24B8", "\u24D2"], ["\u24B9", "\u24D3"], ["\u24BA", "\u24D4"], ["\u24BB", "\u24D5"], ["\u24BC", "\u24D6"], ["\u24BD", "\u24D7"], ["\u24BE", "\u24D8"], ["\u24BF", "\u24D9"], ["\u24C0", "\u24DA"], ["\u24C1", "\u24DB"], ["\u24C2", "\u24DC"], ["\u24C3", "\u24DD"], ["\u24C4", "\u24DE"], ["\u24C5", "\u24DF"], ["\u24C6", "\u24E0"], ["\u24C7", "\u24E1"], ["\u24C8", "\u24E2"], ["\u24C9", "\u24E3"], ["\u24CA", "\u24E4"], ["\u24CB", "\u24E5"], ["\u24CC", "\u24E6"], ["\u24CD", "\u24E7"], ["\u24CE", "\u24E8"], ["\u24CF", "\u24E9"], ["\u2C00", "\u2C30"], ["\u2C01", "\u2C31"], ["\u2C02", "\u2C32"], ["\u2C03", "\u2C33"], ["\u2C04", "\u2C34"], ["\u2C05", "\u2C35"], ["\u2C06", "\u2C36"], ["\u2C07", "\u2C37"], ["\u2C08", "\u2C38"], ["\u2C09", "\u2C39"], ["\u2C0A", "\u2C3A"], ["\u2C0B", "\u2C3B"], ["\u2C0C", "\u2C3C"], ["\u2C0D", "\u2C3D"], ["\u2C0E", "\u2C3E"], ["\u2C0F", "\u2C3F"], ["\u2C10", "\u2C40"], ["\u2C11", "\u2C41"], ["\u2C12", "\u2C42"], ["\u2C13", "\u2C43"], ["\u2C14", "\u2C44"], ["\u2C15", "\u2C45"], ["\u2C16", "\u2C46"], ["\u2C17", "\u2C47"], ["\u2C18", "\u2C48"], ["\u2C19", "\u2C49"], ["\u2C1A", "\u2C4A"], ["\u2C1B", "\u2C4B"], ["\u2C1C", "\u2C4C"], ["\u2C1D", "\u2C4D"], ["\u2C1E", "\u2C4E"], ["\u2C1F", "\u2C4F"], ["\u2C20", "\u2C50"], ["\u2C21", "\u2C51"], ["\u2C22", "\u2C52"], ["\u2C23", "\u2C53"], ["\u2C24", "\u2C54"], ["\u2C25", "\u2C55"], ["\u2C26", "\u2C56"], ["\u2C27", "\u2C57"], ["\u2C28", "\u2C58"], ["\u2C29", "\u2C59"], ["\u2C2A", "\u2C5A"], ["\u2C2B", "\u2C5B"], ["\u2C2C", "\u2C5C"], ["\u2C2D", "\u2C5D"], ["\u2C2E", "\u2C5E"], ["\u2C2F", "\u2C5F"], ["\u2C60", "\u2C61"], ["\u2C62", "\u026B"], ["\u2C63", "\u1D7D"], ["\u2C64", "\u027D"], ["\u2C67", "\u2C68"], ["\u2C69", "\u2C6A"], ["\u2C6B", "\u2C6C"], ["\u2C6D", "\u0251"], ["\u2C6E", "\u0271"], ["\u2C6F", "\u0250"], ["\u2C70", "\u0252"], ["\u2C72", "\u2C73"], ["\u2C75", "\u2C76"], ["\u2C7E", "\u023F"], ["\u2C7F", "\u0240"], ["\u2C80", "\u2C81"], ["\u2C82", "\u2C83"], ["\u2C84", "\u2C85"], ["\u2C86", "\u2C87"], ["\u2C88", "\u2C89"], ["\u2C8A", "\u2C8B"], ["\u2C8C", "\u2C8D"], ["\u2C8E", "\u2C8F"], ["\u2C90", "\u2C91"], ["\u2C92", "\u2C93"], ["\u2C94", "\u2C95"], ["\u2C96", "\u2C97"], ["\u2C98", "\u2C99"], ["\u2C9A", "\u2C9B"], ["\u2C9C", "\u2C9D"], ["\u2C9E", "\u2C9F"], ["\u2CA0", "\u2CA1"], ["\u2CA2", "\u2CA3"], ["\u2CA4", "\u2CA5"], ["\u2CA6", "\u2CA7"], ["\u2CA8", "\u2CA9"], ["\u2CAA", "\u2CAB"], ["\u2CAC", "\u2CAD"], ["\u2CAE", "\u2CAF"], ["\u2CB0", "\u2CB1"], ["\u2CB2", "\u2CB3"], ["\u2CB4", "\u2CB5"], ["\u2CB6", "\u2CB7"], ["\u2CB8", "\u2CB9"], ["\u2CBA", "\u2CBB"], ["\u2CBC", "\u2CBD"], ["\u2CBE", "\u2CBF"], ["\u2CC0", "\u2CC1"], ["\u2CC2", "\u2CC3"], ["\u2CC4", "\u2CC5"], ["\u2CC6", "\u2CC7"], ["\u2CC8", "\u2CC9"], ["\u2CCA", "\u2CCB"], ["\u2CCC", "\u2CCD"], ["\u2CCE", "\u2CCF"], ["\u2CD0", "\u2CD1"], ["\u2CD2", "\u2CD3"], ["\u2CD4", "\u2CD5"], ["\u2CD6", "\u2CD7"], ["\u2CD8", "\u2CD9"], ["\u2CDA", "\u2CDB"], ["\u2CDC", "\u2CDD"], ["\u2CDE", "\u2CDF"], ["\u2CE0", "\u2CE1"], ["\u2CE2", "\u2CE3"], ["\u2CEB", "\u2CEC"], ["\u2CED", "\u2CEE"], ["\u2CF2", "\u2CF3"], ["\uA640", "\uA641"], ["\uA642", "\uA643"], ["\uA644", "\uA645"], ["\uA646", "\uA647"], ["\uA648", "\uA649"], ["\uA64A", "\uA64B"], ["\uA64C", "\uA64D"], ["\uA64E", "\uA64F"], ["\uA650", "\uA651"], ["\uA652", "\uA653"], ["\uA654", "\uA655"], ["\uA656", "\uA657"], ["\uA658", "\uA659"], ["\uA65A", "\uA65B"], ["\uA65C", "\uA65D"], ["\uA65E", "\uA65F"], ["\uA660", "\uA661"], ["\uA662", "\uA663"], ["\uA664", "\uA665"], ["\uA666", "\uA667"], ["\uA668", "\uA669"], ["\uA66A", "\uA66B"], ["\uA66C", "\uA66D"], ["\uA680", "\uA681"], ["\uA682", "\uA683"], ["\uA684", "\uA685"], ["\uA686", "\uA687"], ["\uA688", "\uA689"], ["\uA68A", "\uA68B"], ["\uA68C", "\uA68D"], ["\uA68E", "\uA68F"], ["\uA690", "\uA691"], ["\uA692", "\uA693"], ["\uA694", "\uA695"], ["\uA696", "\uA697"], ["\uA698", "\uA699"], ["\uA69A", "\uA69B"], ["\uA722", "\uA723"], ["\uA724", "\uA725"], ["\uA726", "\uA727"], ["\uA728", "\uA729"], ["\uA72A", "\uA72B"], ["\uA72C", "\uA72D"], ["\uA72E", "\uA72F"], ["\uA732", "\uA733"], ["\uA734", "\uA735"], ["\uA736", "\uA737"], ["\uA738", "\uA739"], ["\uA73A", "\uA73B"], ["\uA73C", "\uA73D"], ["\uA73E", "\uA73F"], ["\uA740", "\uA741"], ["\uA742", "\uA743"], ["\uA744", "\uA745"], ["\uA746", "\uA747"], ["\uA748", "\uA749"], ["\uA74A", "\uA74B"], ["\uA74C", "\uA74D"], ["\uA74E", "\uA74F"], ["\uA750", "\uA751"], ["\uA752", "\uA753"], ["\uA754", "\uA755"], ["\uA756", "\uA757"], ["\uA758", "\uA759"], ["\uA75A", "\uA75B"], ["\uA75C", "\uA75D"], ["\uA75E", "\uA75F"], ["\uA760", "\uA761"], ["\uA762", "\uA763"], ["\uA764", "\uA765"], ["\uA766", "\uA767"], ["\uA768", "\uA769"], ["\uA76A", "\uA76B"], ["\uA76C", "\uA76D"], ["\uA76E", "\uA76F"], ["\uA779", "\uA77A"], ["\uA77B", "\uA77C"], ["\uA77D", "\u1D79"], ["\uA77E", "\uA77F"], ["\uA780", "\uA781"], ["\uA782", "\uA783"], ["\uA784", "\uA785"], ["\uA786", "\uA787"], ["\uA78B", "\uA78C"], ["\uA78D", "\u0265"], ["\uA790", "\uA791"], ["\uA792", "\uA793"], ["\uA796", "\uA797"], ["\uA798", "\uA799"], ["\uA79A", "\uA79B"], ["\uA79C", "\uA79D"], ["\uA79E", "\uA79F"], ["\uA7A0", "\uA7A1"], ["\uA7A2", "\uA7A3"], ["\uA7A4", "\uA7A5"], ["\uA7A6", "\uA7A7"], ["\uA7A8", "\uA7A9"], ["\uA7AA", "\u0266"], ["\uA7AB", "\u025C"], ["\uA7AC", "\u0261"], ["\uA7AD", "\u026C"], ["\uA7AE", "\u026A"], ["\uA7B0", "\u029E"], ["\uA7B1", "\u0287"], ["\uA7B2", "\u029D"], ["\uA7B3", "\uAB53"], ["\uA7B4", "\uA7B5"], ["\uA7B6", "\uA7B7"], ["\uA7B8", "\uA7B9"], ["\uA7BA", "\uA7BB"], ["\uA7BC", "\uA7BD"], ["\uA7BE", "\uA7BF"], ["\uA7C0", "\uA7C1"], ["\uA7C2", "\uA7C3"], ["\uA7C4", "\uA794"], ["\uA7C5", "\u0282"], ["\uA7C6", "\u1D8E"], ["\uA7C7", "\uA7C8"], ["\uA7C9", "\uA7CA"], ["\uA7CB", "\u0264"], ["\uA7CC", "\uA7CD"], ["\uA7D0", "\uA7D1"], ["\uA7D6", "\uA7D7"], ["\uA7D8", "\uA7D9"], ["\uA7DA", "\uA7DB"], ["\uA7DC", "\u019B"], ["\uA7F5", "\uA7F6"], ["\uAB70", "\u13A0"], ["\uAB71", "\u13A1"], ["\uAB72", "\u13A2"], ["\uAB73", "\u13A3"], ["\uAB74", "\u13A4"], ["\uAB75", "\u13A5"], ["\uAB76", "\u13A6"], ["\uAB77", "\u13A7"], ["\uAB78", "\u13A8"], ["\uAB79", "\u13A9"], ["\uAB7A", "\u13AA"], ["\uAB7B", "\u13AB"], ["\uAB7C", "\u13AC"], ["\uAB7D", "\u13AD"], ["\uAB7E", "\u13AE"], ["\uAB7F", "\u13AF"], ["\uAB80", "\u13B0"], ["\uAB81", "\u13B1"], ["\uAB82", "\u13B2"], ["\uAB83", "\u13B3"], ["\uAB84", "\u13B4"], ["\uAB85", "\u13B5"], ["\uAB86", "\u13B6"], ["\uAB87", "\u13B7"], ["\uAB88", "\u13B8"], ["\uAB89", "\u13B9"], ["\uAB8A", "\u13BA"], ["\uAB8B", "\u13BB"], ["\uAB8C", "\u13BC"], ["\uAB8D", "\u13BD"], ["\uAB8E", "\u13BE"], ["\uAB8F", "\u13BF"], ["\uAB90", "\u13C0"], ["\uAB91", "\u13C1"], ["\uAB92", "\u13C2"], ["\uAB93", "\u13C3"], ["\uAB94", "\u13C4"], ["\uAB95", "\u13C5"], ["\uAB96", "\u13C6"], ["\uAB97", "\u13C7"], ["\uAB98", "\u13C8"], ["\uAB99", "\u13C9"], ["\uAB9A", "\u13CA"], ["\uAB9B", "\u13CB"], ["\uAB9C", "\u13CC"], ["\uAB9D", "\u13CD"], ["\uAB9E", "\u13CE"], ["\uAB9F", "\u13CF"], ["\uABA0", "\u13D0"], ["\uABA1", "\u13D1"], ["\uABA2", "\u13D2"], ["\uABA3", "\u13D3"], ["\uABA4", "\u13D4"], ["\uABA5", "\u13D5"], ["\uABA6", "\u13D6"], ["\uABA7", "\u13D7"], ["\uABA8", "\u13D8"], ["\uABA9", "\u13D9"], ["\uABAA", "\u13DA"], ["\uABAB", "\u13DB"], ["\uABAC", "\u13DC"], ["\uABAD", "\u13DD"], ["\uABAE", "\u13DE"], ["\uABAF", "\u13DF"], ["\uABB0", "\u13E0"], ["\uABB1", "\u13E1"], ["\uABB2", "\u13E2"], ["\uABB3", "\u13E3"], ["\uABB4", "\u13E4"], ["\uABB5", "\u13E5"], ["\uABB6", "\u13E6"], ["\uABB7", "\u13E7"], ["\uABB8", "\u13E8"], ["\uABB9", "\u13E9"], ["\uABBA", "\u13EA"], ["\uABBB", "\u13EB"], ["\uABBC", "\u13EC"], ["\uABBD", "\u13ED"], ["\uABBE", "\u13EE"], ["\uABBF", "\u13EF"], ["\uFF21", "\uFF41"], ["\uFF22", "\uFF42"], ["\uFF23", "\uFF43"], ["\uFF24", "\uFF44"], ["\uFF25", "\uFF45"], ["\uFF26", "\uFF46"], ["\uFF27", "\uFF47"], ["\uFF28", "\uFF48"], ["\uFF29", "\uFF49"], ["\uFF2A", "\uFF4A"], ["\uFF2B", "\uFF4B"], ["\uFF2C", "\uFF4C"], ["\uFF2D", "\uFF4D"], ["\uFF2E", "\uFF4E"], ["\uFF2F", "\uFF4F"], ["\uFF30", "\uFF50"], ["\uFF31", "\uFF51"], ["\uFF32", "\uFF52"], ["\uFF33", "\uFF53"], ["\uFF34", "\uFF54"], ["\uFF35", "\uFF55"], ["\uFF36", "\uFF56"], ["\uFF37", "\uFF57"], ["\uFF38", "\uFF58"], ["\uFF39", "\uFF59"], ["\uFF3A", "\uFF5A"], ["\u{10400}", "\u{10428}"], ["\u{10401}", "\u{10429}"], ["\u{10402}", "\u{1042A}"], ["\u{10403}", "\u{1042B}"], ["\u{10404}", "\u{1042C}"], ["\u{10405}", "\u{1042D}"], ["\u{10406}", "\u{1042E}"], ["\u{10407}", "\u{1042F}"], ["\u{10408}", "\u{10430}"], ["\u{10409}", "\u{10431}"], ["\u{1040A}", "\u{10432}"], ["\u{1040B}", "\u{10433}"], ["\u{1040C}", "\u{10434}"], ["\u{1040D}", "\u{10435}"], ["\u{1040E}", "\u{10436}"], ["\u{1040F}", "\u{10437}"], ["\u{10410}", "\u{10438}"], ["\u{10411}", "\u{10439}"], ["\u{10412}", "\u{1043A}"], ["\u{10413}", "\u{1043B}"], ["\u{10414}", "\u{1043C}"], ["\u{10415}", "\u{1043D}"], ["\u{10416}", "\u{1043E}"], ["\u{10417}", "\u{1043F}"], ["\u{10418}", "\u{10440}"], ["\u{10419}", "\u{10441}"], ["\u{1041A}", "\u{10442}"], ["\u{1041B}", "\u{10443}"], ["\u{1041C}", "\u{10444}"], ["\u{1041D}", "\u{10445}"], ["\u{1041E}", "\u{10446}"], ["\u{1041F}", "\u{10447}"], ["\u{10420}", "\u{10448}"], ["\u{10421}", "\u{10449}"], ["\u{10422}", "\u{1044A}"], ["\u{10423}", "\u{1044B}"], ["\u{10424}", "\u{1044C}"], ["\u{10425}", "\u{1044D}"], ["\u{10426}", "\u{1044E}"], ["\u{10427}", "\u{1044F}"], ["\u{104B0}", "\u{104D8}"], ["\u{104B1}", "\u{104D9}"], ["\u{104B2}", "\u{104DA}"], ["\u{104B3}", "\u{104DB}"], ["\u{104B4}", "\u{104DC}"], ["\u{104B5}", "\u{104DD}"], ["\u{104B6}", "\u{104DE}"], ["\u{104B7}", "\u{104DF}"], ["\u{104B8}", "\u{104E0}"], ["\u{104B9}", "\u{104E1}"], ["\u{104BA}", "\u{104E2}"], ["\u{104BB}", "\u{104E3}"], ["\u{104BC}", "\u{104E4}"], ["\u{104BD}", "\u{104E5}"], ["\u{104BE}", "\u{104E6}"], ["\u{104BF}", "\u{104E7}"], ["\u{104C0}", "\u{104E8}"], ["\u{104C1}", "\u{104E9}"], ["\u{104C2}", "\u{104EA}"], ["\u{104C3}", "\u{104EB}"], ["\u{104C4}", "\u{104EC}"], ["\u{104C5}", "\u{104ED}"], ["\u{104C6}", "\u{104EE}"], ["\u{104C7}", "\u{104EF}"], ["\u{104C8}", "\u{104F0}"], ["\u{104C9}", "\u{104F1}"], ["\u{104CA}", "\u{104F2}"], ["\u{104CB}", "\u{104F3}"], ["\u{104CC}", "\u{104F4}"], ["\u{104CD}", "\u{104F5}"], ["\u{104CE}", "\u{104F6}"], ["\u{104CF}", "\u{104F7}"], ["\u{104D0}", "\u{104F8}"], ["\u{104D1}", "\u{104F9}"], ["\u{104D2}", "\u{104FA}"], ["\u{104D3}", "\u{104FB}"], ["\u{10570}", "\u{10597}"], ["\u{10571}", "\u{10598}"], ["\u{10572}", "\u{10599}"], ["\u{10573}", "\u{1059A}"], ["\u{10574}", "\u{1059B}"], ["\u{10575}", "\u{1059C}"], ["\u{10576}", "\u{1059D}"], ["\u{10577}", "\u{1059E}"], ["\u{10578}", "\u{1059F}"], ["\u{10579}", "\u{105A0}"], ["\u{1057A}", "\u{105A1}"], ["\u{1057C}", "\u{105A3}"], ["\u{1057D}", "\u{105A4}"], ["\u{1057E}", "\u{105A5}"], ["\u{1057F}", "\u{105A6}"], ["\u{10580}", "\u{105A7}"], ["\u{10581}", "\u{105A8}"], ["\u{10582}", "\u{105A9}"], ["\u{10583}", "\u{105AA}"], ["\u{10584}", "\u{105AB}"], ["\u{10585}", "\u{105AC}"], ["\u{10586}", "\u{105AD}"], ["\u{10587}", "\u{105AE}"], ["\u{10588}", "\u{105AF}"], ["\u{10589}", "\u{105B0}"], ["\u{1058A}", "\u{105B1}"], ["\u{1058C}", "\u{105B3}"], ["\u{1058D}", "\u{105B4}"], ["\u{1058E}", "\u{105B5}"], ["\u{1058F}", "\u{105B6}"], ["\u{10590}", "\u{105B7}"], ["\u{10591}", "\u{105B8}"], ["\u{10592}", "\u{105B9}"], ["\u{10594}", "\u{105BB}"], ["\u{10595}", "\u{105BC}"], ["\u{10C80}", "\u{10CC0}"], ["\u{10C81}", "\u{10CC1}"], ["\u{10C82}", "\u{10CC2}"], ["\u{10C83}", "\u{10CC3}"], ["\u{10C84}", "\u{10CC4}"], ["\u{10C85}", "\u{10CC5}"], ["\u{10C86}", "\u{10CC6}"], ["\u{10C87}", "\u{10CC7}"], ["\u{10C88}", "\u{10CC8}"], ["\u{10C89}", "\u{10CC9}"], ["\u{10C8A}", "\u{10CCA}"], ["\u{10C8B}", "\u{10CCB}"], ["\u{10C8C}", "\u{10CCC}"], ["\u{10C8D}", "\u{10CCD}"], ["\u{10C8E}", "\u{10CCE}"], ["\u{10C8F}", "\u{10CCF}"], ["\u{10C90}", "\u{10CD0}"], ["\u{10C91}", "\u{10CD1}"], ["\u{10C92}", "\u{10CD2}"], ["\u{10C93}", "\u{10CD3}"], ["\u{10C94}", "\u{10CD4}"], ["\u{10C95}", "\u{10CD5}"], ["\u{10C96}", "\u{10CD6}"], ["\u{10C97}", "\u{10CD7}"], ["\u{10C98}", "\u{10CD8}"], ["\u{10C99}", "\u{10CD9}"], ["\u{10C9A}", "\u{10CDA}"], ["\u{10C9B}", "\u{10CDB}"], ["\u{10C9C}", "\u{10CDC}"], ["\u{10C9D}", "\u{10CDD}"], ["\u{10C9E}", "\u{10CDE}"], ["\u{10C9F}", "\u{10CDF}"], ["\u{10CA0}", "\u{10CE0}"], ["\u{10CA1}", "\u{10CE1}"], ["\u{10CA2}", "\u{10CE2}"], ["\u{10CA3}", "\u{10CE3}"], ["\u{10CA4}", "\u{10CE4}"], ["\u{10CA5}", "\u{10CE5}"], ["\u{10CA6}", "\u{10CE6}"], ["\u{10CA7}", "\u{10CE7}"], ["\u{10CA8}", "\u{10CE8}"], ["\u{10CA9}", "\u{10CE9}"], ["\u{10CAA}", "\u{10CEA}"], ["\u{10CAB}", "\u{10CEB}"], ["\u{10CAC}", "\u{10CEC}"], ["\u{10CAD}", "\u{10CED}"], ["\u{10CAE}", "\u{10CEE}"], ["\u{10CAF}", "\u{10CEF}"], ["\u{10CB0}", "\u{10CF0}"], ["\u{10CB1}", "\u{10CF1}"], ["\u{10CB2}", "\u{10CF2}"], ["\u{10D50}", "\u{10D70}"], ["\u{10D51}", "\u{10D71}"], ["\u{10D52}", "\u{10D72}"], ["\u{10D53}", "\u{10D73}"], ["\u{10D54}", "\u{10D74}"], ["\u{10D55}", "\u{10D75}"], ["\u{10D56}", "\u{10D76}"], ["\u{10D57}", "\u{10D77}"], ["\u{10D58}", "\u{10D78}"], ["\u{10D59}", "\u{10D79}"], ["\u{10D5A}", "\u{10D7A}"], ["\u{10D5B}", "\u{10D7B}"], ["\u{10D5C}", "\u{10D7C}"], ["\u{10D5D}", "\u{10D7D}"], ["\u{10D5E}", "\u{10D7E}"], ["\u{10D5F}", "\u{10D7F}"], ["\u{10D60}", "\u{10D80}"], ["\u{10D61}", "\u{10D81}"], ["\u{10D62}", "\u{10D82}"], ["\u{10D63}", "\u{10D83}"], ["\u{10D64}", "\u{10D84}"], ["\u{10D65}", "\u{10D85}"], ["\u{118A0}", "\u{118C0}"], ["\u{118A1}", "\u{118C1}"], ["\u{118A2}", "\u{118C2}"], ["\u{118A3}", "\u{118C3}"], ["\u{118A4}", "\u{118C4}"], ["\u{118A5}", "\u{118C5}"], ["\u{118A6}", "\u{118C6}"], ["\u{118A7}", "\u{118C7}"], ["\u{118A8}", "\u{118C8}"], ["\u{118A9}", "\u{118C9}"], ["\u{118AA}", "\u{118CA}"], ["\u{118AB}", "\u{118CB}"], ["\u{118AC}", "\u{118CC}"], ["\u{118AD}", "\u{118CD}"], ["\u{118AE}", "\u{118CE}"], ["\u{118AF}", "\u{118CF}"], ["\u{118B0}", "\u{118D0}"], ["\u{118B1}", "\u{118D1}"], ["\u{118B2}", "\u{118D2}"], ["\u{118B3}", "\u{118D3}"], ["\u{118B4}", "\u{118D4}"], ["\u{118B5}", "\u{118D5}"], ["\u{118B6}", "\u{118D6}"], ["\u{118B7}", "\u{118D7}"], ["\u{118B8}", "\u{118D8}"], ["\u{118B9}", "\u{118D9}"], ["\u{118BA}", "\u{118DA}"], ["\u{118BB}", "\u{118DB}"], ["\u{118BC}", "\u{118DC}"], ["\u{118BD}", "\u{118DD}"], ["\u{118BE}", "\u{118DE}"], ["\u{118BF}", "\u{118DF}"], ["\u{16E40}", "\u{16E60}"], ["\u{16E41}", "\u{16E61}"], ["\u{16E42}", "\u{16E62}"], ["\u{16E43}", "\u{16E63}"], ["\u{16E44}", "\u{16E64}"], ["\u{16E45}", "\u{16E65}"], ["\u{16E46}", "\u{16E66}"], ["\u{16E47}", "\u{16E67}"], ["\u{16E48}", "\u{16E68}"], ["\u{16E49}", "\u{16E69}"], ["\u{16E4A}", "\u{16E6A}"], ["\u{16E4B}", "\u{16E6B}"], ["\u{16E4C}", "\u{16E6C}"], ["\u{16E4D}", "\u{16E6D}"], ["\u{16E4E}", "\u{16E6E}"], ["\u{16E4F}", "\u{16E6F}"], ["\u{16E50}", "\u{16E70}"], ["\u{16E51}", "\u{16E71}"], ["\u{16E52}", "\u{16E72}"], ["\u{16E53}", "\u{16E73}"], ["\u{16E54}", "\u{16E74}"], ["\u{16E55}", "\u{16E75}"], ["\u{16E56}", "\u{16E76}"], ["\u{16E57}", "\u{16E77}"], ["\u{16E58}", "\u{16E78}"], ["\u{16E59}", "\u{16E79}"], ["\u{16E5A}", "\u{16E7A}"], ["\u{16E5B}", "\u{16E7B}"], ["\u{16E5C}", "\u{16E7C}"], ["\u{16E5D}", "\u{16E7D}"], ["\u{16E5E}", "\u{16E7E}"], ["\u{16E5F}", "\u{16E7F}"], ["\u{1E900}", "\u{1E922}"], ["\u{1E901}", "\u{1E923}"], ["\u{1E902}", "\u{1E924}"], ["\u{1E903}", "\u{1E925}"], ["\u{1E904}", "\u{1E926}"], ["\u{1E905}", "\u{1E927}"], ["\u{1E906}", "\u{1E928}"], ["\u{1E907}", "\u{1E929}"], ["\u{1E908}", "\u{1E92A}"], ["\u{1E909}", "\u{1E92B}"], ["\u{1E90A}", "\u{1E92C}"], ["\u{1E90B}", "\u{1E92D}"], ["\u{1E90C}", "\u{1E92E}"], ["\u{1E90D}", "\u{1E92F}"], ["\u{1E90E}", "\u{1E930}"], ["\u{1E90F}", "\u{1E931}"], ["\u{1E910}", "\u{1E932}"], ["\u{1E911}", "\u{1E933}"], ["\u{1E912}", "\u{1E934}"], ["\u{1E913}", "\u{1E935}"], ["\u{1E914}", "\u{1E936}"], ["\u{1E915}", "\u{1E937}"], ["\u{1E916}", "\u{1E938}"], ["\u{1E917}", "\u{1E939}"], ["\u{1E918}", "\u{1E93A}"], ["\u{1E919}", "\u{1E93B}"], ["\u{1E91A}", "\u{1E93C}"], ["\u{1E91B}", "\u{1E93D}"], ["\u{1E91C}", "\u{1E93E}"], ["\u{1E91D}", "\u{1E93F}"], ["\u{1E91E}", "\u{1E940}"], ["\u{1E91F}", "\u{1E941}"], ["\u{1E920}", "\u{1E942}"], ["\u{1E921}", "\u{1E943}"], ["\xDF", "ss"], ["\u0130", "i\u0307"], ["\u0149", "\u02BCn"], ["\u01F0", "j\u030C"], ["\u0390", "\u03B9\u0308\u0301"], ["\u03B0", "\u03C5\u0308\u0301"], ["\u0587", "\u0565\u0582"], ["\u1E96", "h\u0331"], ["\u1E97", "t\u0308"], ["\u1E98", "w\u030A"], ["\u1E99", "y\u030A"], ["\u1E9A", "a\u02BE"], ["\u1E9E", "ss"], ["\u1F50", "\u03C5\u0313"], ["\u1F52", "\u03C5\u0313\u0300"], ["\u1F54", "\u03C5\u0313\u0301"], ["\u1F56", "\u03C5\u0313\u0342"], ["\u1F80", "\u1F00\u03B9"], ["\u1F81", "\u1F01\u03B9"], ["\u1F82", "\u1F02\u03B9"], ["\u1F83", "\u1F03\u03B9"], ["\u1F84", "\u1F04\u03B9"], ["\u1F85", "\u1F05\u03B9"], ["\u1F86", "\u1F06\u03B9"], ["\u1F87", "\u1F07\u03B9"], ["\u1F88", "\u1F00\u03B9"], ["\u1F89", "\u1F01\u03B9"], ["\u1F8A", "\u1F02\u03B9"], ["\u1F8B", "\u1F03\u03B9"], ["\u1F8C", "\u1F04\u03B9"], ["\u1F8D", "\u1F05\u03B9"], ["\u1F8E", "\u1F06\u03B9"], ["\u1F8F", "\u1F07\u03B9"], ["\u1F90", "\u1F20\u03B9"], ["\u1F91", "\u1F21\u03B9"], ["\u1F92", "\u1F22\u03B9"], ["\u1F93", "\u1F23\u03B9"], ["\u1F94", "\u1F24\u03B9"], ["\u1F95", "\u1F25\u03B9"], ["\u1F96", "\u1F26\u03B9"], ["\u1F97", "\u1F27\u03B9"], ["\u1F98", "\u1F20\u03B9"], ["\u1F99", "\u1F21\u03B9"], ["\u1F9A", "\u1F22\u03B9"], ["\u1F9B", "\u1F23\u03B9"], ["\u1F9C", "\u1F24\u03B9"], ["\u1F9D", "\u1F25\u03B9"], ["\u1F9E", "\u1F26\u03B9"], ["\u1F9F", "\u1F27\u03B9"], ["\u1FA0", "\u1F60\u03B9"], ["\u1FA1", "\u1F61\u03B9"], ["\u1FA2", "\u1F62\u03B9"], ["\u1FA3", "\u1F63\u03B9"], ["\u1FA4", "\u1F64\u03B9"], ["\u1FA5", "\u1F65\u03B9"], ["\u1FA6", "\u1F66\u03B9"], ["\u1FA7", "\u1F67\u03B9"], ["\u1FA8", "\u1F60\u03B9"], ["\u1FA9", "\u1F61\u03B9"], ["\u1FAA", "\u1F62\u03B9"], ["\u1FAB", "\u1F63\u03B9"], ["\u1FAC", "\u1F64\u03B9"], ["\u1FAD", "\u1F65\u03B9"], ["\u1FAE", "\u1F66\u03B9"], ["\u1FAF", "\u1F67\u03B9"], ["\u1FB2", "\u1F70\u03B9"], ["\u1FB3", "\u03B1\u03B9"], ["\u1FB4", "\u03AC\u03B9"], ["\u1FB6", "\u03B1\u0342"], ["\u1FB7", "\u03B1\u0342\u03B9"], ["\u1FBC", "\u03B1\u03B9"], ["\u1FC2", "\u1F74\u03B9"], ["\u1FC3", "\u03B7\u03B9"], ["\u1FC4", "\u03AE\u03B9"], ["\u1FC6", "\u03B7\u0342"], ["\u1FC7", "\u03B7\u0342\u03B9"], ["\u1FCC", "\u03B7\u03B9"], ["\u1FD2", "\u03B9\u0308\u0300"], ["\u1FD3", "\u03B9\u0308\u0301"], ["\u1FD6", "\u03B9\u0342"], ["\u1FD7", "\u03B9\u0308\u0342"], ["\u1FE2", "\u03C5\u0308\u0300"], ["\u1FE3", "\u03C5\u0308\u0301"], ["\u1FE4", "\u03C1\u0313"], ["\u1FE6", "\u03C5\u0342"], ["\u1FE7", "\u03C5\u0308\u0342"], ["\u1FF2", "\u1F7C\u03B9"], ["\u1FF3", "\u03C9\u03B9"], ["\u1FF4", "\u03CE\u03B9"], ["\u1FF6", "\u03C9\u0342"], ["\u1FF7", "\u03C9\u0342\u03B9"], ["\u1FFC", "\u03C9\u03B9"], ["\uFB00", "ff"], ["\uFB01", "fi"], ["\uFB02", "fl"], ["\uFB03", "ffi"], ["\uFB04", "ffl"], ["\uFB05", "st"], ["\uFB06", "st"], ["\uFB13", "\u0574\u0576"], ["\uFB14", "\u0574\u0565"], ["\uFB15", "\u0574\u056B"], ["\uFB16", "\u057E\u0576"], ["\uFB17", "\u0574\u056D"]]);
export { Qe as folding, Je as loreSchema, Fe as presetSchema };
