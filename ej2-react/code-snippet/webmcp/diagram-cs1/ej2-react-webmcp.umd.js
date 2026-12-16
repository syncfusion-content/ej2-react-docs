/* @syncfusion/ej2-react-webmcp preview bundle for this sample: WebMcp, DiagramWebMcp, useWebMcp. Generated; do not edit. */
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key2, value) => key2 in obj ? __defProp(obj, key2, { enumerable: true, configurable: true, writable: true, value }) : obj[key2] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// <stdin>
var stdin_exports = {};
__export(stdin_exports, {
  DiagramWebMcp: () => DiagramWebMcp,
  EjsWebMcp: () => EjsWebMcp,
  WebMcp: () => WebMcp,
  useWebMcp: () => useWebMcp
});
module.exports = __toCommonJS(stdin_exports);

// node_modules/@syncfusion/ej2-webmcp/dist/webmcp.js
var import_ej2_base = require("@syncfusion/ej2-base");

// node_modules/@syncfusion/ej2-webmcp/dist/access.js
var ACCESS = /* @__PURE__ */ new WeakMap();
function recordAccess(control, access) {
  const held = ACCESS.get(control);
  ACCESS.set(control, held === void 0 ? access : {
    webmcp: held.webmcp || access.webmcp,
    allowRawDataRead: held.allowRawDataRead && access.allowRawDataRead,
    revealPii: held.revealPii && access.revealPii,
    detectPii: held.detectPii === true || access.detectPii === true
  });
}
function forgetAccess(control) {
  ACCESS.delete(control);
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/provider.js
var CONTRACT_VERSION = 1;

// node_modules/@syncfusion/ej2-webmcp-core/dist/errors.js
function entry(errorName, errorCode, defaultMessage) {
  return Object.freeze({ errorName, errorCode, defaultMessage });
}
var ERROR_CATALOG = Object.freeze({
  UnknownTool: entry("UnknownTool", 1001, "The requested tool does not exist."),
  ToolDisabled: entry("ToolDisabled", 1002, "The requested tool is disabled."),
  NotReady: entry("NotReady", 1003, "The control is not ready yet."),
  ToolEvicted: entry("ToolEvicted", 1004, "The tool is no longer registered."),
  RateLimited: entry("RateLimited", 2001, "Too many calls. Try again later."),
  Busy: entry("Busy", 2002, "Another operation is in progress."),
  PayloadTooLarge: entry("PayloadTooLarge", 2003, "The request or result is too large."),
  Timeout: entry("Timeout", 2004, "The operation timed out."),
  InvalidArgument: entry("InvalidArgument", 3001, "One or more arguments are invalid."),
  READ_ONLY_FIELD: entry("READ_ONLY_FIELD", 3002, "A field in the request is read-only."),
  FieldNotAllowed: entry("FieldNotAllowed", 3003, "A field in the request is not allowed."),
  Unauthenticated: entry("Unauthenticated", 4001, "No authenticated user."),
  PermissionDenied: entry("PermissionDenied", 4002, "The user lacks a required permission."),
  Unauthorized: entry("Unauthorized", 4003, "The host application did not authorize this call."),
  ACTIVE_EDITOR_LOCK: entry("ACTIVE_EDITOR_LOCK", 5001, "A user is editing. Try again after the edit ends."),
  StaleState: entry("StaleState", 5002, "The data changed. Preview again."),
  ApprovalRequired: entry("ApprovalRequired", 5003, "This operation needs approval."),
  ApprovalExpired: entry("ApprovalExpired", 5004, "The approval expired. Preview again."),
  Conflict: entry("Conflict", 5005, "The operation conflicts with the current state."),
  IdempotencyConflict: entry("IdempotencyConflict", 5006, "The idempotency key was already used with different arguments."),
  CompensationFailed: entry("CompensationFailed", 5007, "The operation failed and could not be fully rolled back."),
  ApprovalDenied: entry("ApprovalDenied", 5008, "The approval was refused. Nothing changed."),
  Cancelled: entry("Cancelled", 6001, "The operation was cancelled."),
  ExecutionFailed: entry("ExecutionFailed", 6002, "The tool failed to run."),
  PageControlLimitExceeded: entry("PageControlLimitExceeded", 7001, "Too many controls are registered on this page."),
  PageToolLimitExceeded: entry("PageToolLimitExceeded", 7002, "Too many tools are registered on this page."),
  CatalogSizeExceeded: entry("CatalogSizeExceeded", 7003, "The tool catalog is too large."),
  SchemaSizeExceeded: entry("SchemaSizeExceeded", 7004, "A tool schema is too large.")
});
var ENTRY_BY_NAME = new Map(Object.values(ERROR_CATALOG).map((e) => [e.errorName, e]));
var WEBMCP_ERROR_BRAND = Symbol.for("@syncfusion/ej2-webmcp-core/WebMcpError");
var WebMcpError = class extends Error {
  /**
   * Creates a typed error.
   * @param {ErrorName} name - Catalog name of the error.
   * @param {string} message - Safe message. Defaults to the catalog's `defaultMessage`.
   */
  constructor(name, message) {
    const catalogEntry = ENTRY_BY_NAME.get(name);
    super(message != null ? message : catalogEntry.defaultMessage);
    Object.defineProperty(this, WEBMCP_ERROR_BRAND, { value: true });
    this.errorName = name;
    this.errorCode = catalogEntry.errorCode;
  }
};
function isWebMcpError(value) {
  var _a;
  return typeof value === "object" && value !== null && ((_a = Object.getOwnPropertyDescriptor(value, WEBMCP_ERROR_BRAND)) == null ? void 0 : _a.value) === true;
}
function toErrorResult(error, toolName) {
  const known = isWebMcpError(error) ? error : new WebMcpError("ExecutionFailed");
  const result = {
    content: [{ type: "text", text: known.message }],
    isError: true,
    errorCode: known.errorCode,
    errorName: known.errorName,
    message: known.message,
    structuredContent: { errorCode: known.errorCode, errorName: known.errorName }
  };
  if (toolName !== void 0) {
    result.toolName = toolName;
  }
  return result;
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/tool-spec.js
var MUTABILITIES = ["ReadOnly", "ViewStateMutation", "DataMutation", "ExternalExport"];
var ACCESS_LEVELS = ["read", "write", "destructive"];
var CATEGORIES = ["selection", "read", "data-change", "view", "export", "bulk"];
var FLAGS = ["readOnly", "consequential", "destructive", "returnsUntrustedContent", "idempotent"];
var NAME_PATTERN = /^[A-Za-z0-9_-]+$/;
var MAX_PREFIXED_NAME_LENGTH = 64;
function validateToolSpecs(specs, prefix) {
  const issues = [];
  specs.forEach((spec, index) => validateToolSpec(spec, index, prefix, issues));
  return issues;
}
function validateToolSpec(value, index, prefix, issues) {
  var _a;
  if (typeof value !== "object" || value === null) {
    issues.push({ path: `catalog[${index}]`, message: "not an object" });
    return;
  }
  const fields = new Map(Object.entries(value));
  const name = fields.get("name");
  const validName = typeof name === "string" && NAME_PATTERN.test(name) && prefix.length + 1 + name.length <= MAX_PREFIXED_NAME_LENGTH;
  const base = validName ? `catalog.${name}` : `catalog[${index}]`;
  const report = (member, message) => {
    issues.push({ path: `${base}.${member}`, message });
  };
  if (!validName) {
    report("name", "[A-Za-z0-9_-], max 64 with prefix");
  }
  const description = fields.get("description");
  if (typeof description !== "string" || description.trim().length === 0) {
    report("description", "empty");
  }
  if (!isOneOf(fields.get("category"), CATEGORIES)) {
    report("category", "unknown category");
  }
  const permissions = fields.get("requiredPermissions");
  if (!Array.isArray(permissions) || permissions.length === 0 || !permissions.every((p) => typeof p === "string" && p.length > 0)) {
    report("requiredPermissions", "needs at least one permission");
  }
  if (!isObjectSchema(fields.get("inputSchema"))) {
    report("inputSchema", "not a closed object");
  }
  const outputSchema = fields.get("outputSchema");
  if (outputSchema !== void 0 && !isObjectSchema(outputSchema)) {
    report("outputSchema", "not a closed object");
  }
  const fieldArguments = fields.get("fieldArguments");
  if (fieldArguments !== void 0 && !(Array.isArray(fieldArguments) && fieldArguments.every((path) => typeof path === "string" && hasSchemaPath(fields.get("inputSchema"), path)))) {
    report("fieldArguments", "path not in inputSchema");
  }
  const itemsField = fields.get("resultItemsField");
  const declared = outputSchema === void 0 || typeof itemsField !== "string" ? void 0 : new Map(Object.entries((_a = outputSchema.properties) != null ? _a : {})).get(itemsField);
  if (fields.has("resultItemsField") && !(typeof itemsField === "string" && itemsField !== "" && (outputSchema === void 0 || (declared == null ? void 0 : declared.type) === "array"))) {
    report("resultItemsField", "not an array in outputSchema");
  }
  if (fields.has("public")) {
    report("public", "set by the app only");
  }
  validateFlags(fields, report);
}
function validateFlags(fields, report) {
  let wellFormed = true;
  for (const flag of FLAGS) {
    if (typeof fields.get(flag) !== "boolean") {
      report(flag, "not a boolean");
      wellFormed = false;
    }
  }
  if (typeof fields.get("rawDataRead") !== "boolean") {
    report("rawDataRead", "not a boolean");
  }
  if (!isOneOf(fields.get("access"), ACCESS_LEVELS)) {
    report("access", "unknown access");
    wellFormed = false;
  }
  if (!isOneOf(fields.get("mutability"), MUTABILITIES)) {
    report("mutability", "unknown mutability");
    wellFormed = false;
  }
  if (!wellFormed) {
    return;
  }
  const readOnly = fields.get("readOnly") === true;
  const consequential = fields.get("consequential") === true;
  const destructive = fields.get("destructive") === true;
  const mutability = fields.get("mutability");
  if (destructive && !consequential) {
    report("consequential", "destructive needs consequential");
  }
  if (readOnly !== (mutability === "ReadOnly")) {
    report("readOnly", "must match ReadOnly mutability");
  }
  if (readOnly && consequential) {
    report("consequential", "readOnly can't be consequential");
  }
  let expectedAccess = "write";
  if (readOnly) {
    expectedAccess = "read";
  } else if (destructive) {
    expectedAccess = "destructive";
  }
  if (fields.get("access") !== expectedAccess) {
    report("access", "disagrees with the flags");
  }
  if (mutability === "ExternalExport" && !consequential) {
    report("consequential", "ExternalExport needs consequential");
  }
}
function isOneOf(value, allowed2) {
  return typeof value === "string" && allowed2.indexOf(value) !== -1;
}
function isObjectSchema(value) {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const schema = value;
  return schema.type === "object" && schema.additionalProperties === false;
}
function hasSchemaPath(schema, path) {
  let node = schema;
  for (const step of path.split(".")) {
    const [name, ...arrays] = step.split("[]");
    const properties = typeof node === "object" && node !== null ? new Map(Object.entries(node)).get("properties") : void 0;
    node = typeof properties === "object" && properties !== null ? new Map(Object.entries(properties)).get(name) : void 0;
    for (const extra of arrays) {
      const items = typeof node === "object" && node !== null ? new Map(Object.entries(node)).get("items") : void 0;
      node = extra === "" && typeof items === "object" && items !== null ? items : void 0;
    }
    if (node === void 0 || name === "") {
      return false;
    }
  }
  return true;
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/module.js
var OPTIONAL_FUNCTIONS = ["checkpoint", "restore", "stateHash", "preview", "activeEditorTargets", "focusState", "subscribe"];
function validateControlModule(module2) {
  const issues = [];
  if (typeof module2 !== "object" || module2 === null) {
    issues.push({ path: "module", message: "not an object" });
    return issues;
  }
  const members = new Map(Object.entries(module2));
  if (!isNonEmptyString(members.get("controlType"))) {
    issues.push({ path: "controlType", message: "empty" });
  }
  for (const name of ["isReady", "catalog", "handlers", "fieldSchema", "snapshot"]) {
    if (name === "handlers") {
      validateHandlers(members.get(name), issues);
    } else if (typeof members.get(name) !== "function") {
      issues.push({ path: name, message: "not a function" });
    }
  }
  validateEvents(members.get("events"), issues);
  for (const name of OPTIONAL_FUNCTIONS) {
    if (members.has(name) && members.get(name) !== void 0 && typeof members.get(name) !== "function") {
      issues.push({ path: name, message: "not a function" });
    }
  }
  if (![void 0, "internal", "excluded"].includes(members.get("undeclaredFields"))) {
    issues.push({ path: "undeclaredFields", message: "not 'internal' or 'excluded'" });
  }
  return issues;
}
function validateHandlers(handlers, issues) {
  if (typeof handlers !== "object" || handlers === null) {
    issues.push({ path: "handlers", message: "not an object" });
    return;
  }
  for (const [tool, handler] of Object.entries(handlers)) {
    if (typeof handler !== "function") {
      issues.push({ path: `handlers.${tool}`, message: "not a function" });
    }
  }
}
function validateEvents(events, issues) {
  if (typeof events !== "object" || events === null) {
    issues.push({ path: "events", message: "needs destroyed" });
    return;
  }
  const names = new Map(Object.entries(events));
  if (!isNonEmptyString(names.get("destroyed"))) {
    issues.push({ path: "events.destroyed", message: "needs destroyed" });
  }
  for (const optional of ["begin", "complete"]) {
    if (names.get(optional) !== void 0 && !isNonEmptyString(names.get(optional))) {
      issues.push({ path: `events.${optional}`, message: "empty" });
    }
  }
}
function isNonEmptyString(value) {
  return typeof value === "string" && value.length > 0;
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/validation.js
var MAX_ARGUMENT_BYTES = 16384;
var MAX_ARRAY_ITEMS = 100;
var MAX_DEPTH = 5;
function findStructureBreach(value, depth) {
  if (typeof value !== "object" || value === null) {
    return null;
  }
  if (depth > MAX_DEPTH) {
    return `Nested deeper than ${MAX_DEPTH}.`;
  }
  const children = Array.isArray(value) ? value : Object.values(value);
  if (Array.isArray(value) && value.length > MAX_ARRAY_ITEMS) {
    return `An array has over ${MAX_ARRAY_ITEMS} items.`;
  }
  for (const child of children) {
    const breach = findStructureBreach(child, depth + 1);
    if (breach !== null) {
      return breach;
    }
  }
  return null;
}
function checkArgumentLimits(args) {
  const breach = findStructureBreach(args, 1);
  if (breach !== null) {
    return new WebMcpError("PayloadTooLarge", breach);
  }
  let json;
  try {
    json = JSON.stringify(args);
  } catch (e) {
    return new WebMcpError("InvalidArgument", "Not JSON.");
  }
  if (new TextEncoder().encode(json).length > MAX_ARGUMENT_BYTES) {
    return new WebMcpError("PayloadTooLarge", `Over ${MAX_ARGUMENT_BYTES} bytes.`);
  }
  return null;
}
var ANNOTATIONS = /* @__PURE__ */ new Set(["title", "description", "default", "examples", "$comment", "deprecated", "format"]);
var NUMBER_KEYWORDS = /* @__PURE__ */ new Set(["minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum"]);
var COUNT_KEYWORDS = /* @__PURE__ */ new Set(["minLength", "maxLength", "minItems", "maxItems"]);
var TYPE_CHECKS = /* @__PURE__ */ new Map([
  ["string", (v) => typeof v === "string"],
  ["number", (v) => typeof v === "number" && Number.isFinite(v)],
  ["integer", (v) => Number.isInteger(v)],
  ["boolean", (v) => typeof v === "boolean"],
  ["null", (v) => v === null],
  ["array", (v) => Array.isArray(v)],
  ["object", (v) => isPlainObject(v)]
]);
var NUMBER_RULES = [
  ["minimum", (v, b) => v >= b, ">="],
  ["maximum", (v, b) => v <= b, "<="],
  ["exclusiveMinimum", (v, b) => v > b, ">"],
  ["exclusiveMaximum", (v, b) => v < b, "<"]
];
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function pointer(path, segment) {
  return `${path}/${String(segment).replace(/~/g, "~0").replace(/\//g, "~1")}`;
}
function isSupportedKeyword(key2, value, output) {
  if (ANNOTATIONS.has(key2) || key2 === "const") {
    return true;
  }
  if (key2 === "type") {
    const types = Array.isArray(value) ? value : [value];
    return types.length > 0 && types.every((t) => typeof t === "string" && TYPE_CHECKS.has(t));
  }
  if (NUMBER_KEYWORDS.has(key2)) {
    return typeof value === "number" && Number.isFinite(value);
  }
  if (COUNT_KEYWORDS.has(key2)) {
    return Number.isInteger(value) && value >= 0;
  }
  if (key2 === "enum") {
    return Array.isArray(value) && value.length > 0;
  }
  if (key2 === "required") {
    return Array.isArray(value) && value.every((n) => typeof n === "string");
  }
  if (key2 === "additionalProperties") {
    return value === false || output && value === true;
  }
  return (key2 === "items" || key2 === "properties") && isPlainObject(value);
}
function findUnsupported(schema, path, output) {
  if (!isPlainObject(schema)) {
    return path || "/";
  }
  for (const [key2, value] of Object.entries(schema)) {
    const at = pointer(path, key2);
    if (!isSupportedKeyword(key2, value, output)) {
      return at;
    }
    const children = key2 === "items" ? [[at, value]] : key2 === "properties" ? Object.entries(value).map(([name, child]) => [pointer(at, name), child]) : [];
    for (const [childPath, child] of children) {
      const found = findUnsupported(child, childPath, output);
      if (found !== null) {
        return found;
      }
    }
  }
  return null;
}
function jsonEqual(a, b) {
  if (a === b) {
    return true;
  }
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null || Array.isArray(a) !== Array.isArray(b)) {
    return false;
  }
  const left = Object.entries(a);
  const right = new Map(Object.entries(b));
  return left.length === right.size && left.every(([k, v]) => right.has(k) && jsonEqual(v, right.get(k)));
}
function fail(path, rule) {
  return `${path || "/"}: ${rule}`;
}
function checkCount(count, kw, keys, path, unit) {
  const min = kw.get(keys[0]);
  const max = kw.get(keys[1]);
  if (typeof min === "number" && count < min) {
    return fail(path, `min ${min} ${unit}`);
  }
  if (typeof max === "number" && count > max) {
    return fail(path, `max ${max} ${unit}`);
  }
  return null;
}
function checkObject(value, kw, path, closed2, output) {
  var _a, _b;
  const entries = new Map(Object.entries(value));
  for (const name of (_a = kw.get("required")) != null ? _a : []) {
    if (!entries.has(name)) {
      return fail(path, `${name} missing`);
    }
  }
  const declared = new Map(Object.entries((_b = kw.get("properties")) != null ? _b : {}));
  for (const [name, child] of entries) {
    if (!declared.has(name)) {
      if (closed2) {
        return fail(path, "undeclared property");
      }
      continue;
    }
    const problem = validateValue(child, declared.get(name), pointer(path, name), output);
    if (problem !== null) {
      return problem;
    }
  }
  return null;
}
function validateValue(value, schema, path, output) {
  var _a;
  const kw = new Map(Object.entries(schema));
  if (kw.has("type")) {
    const type = kw.get("type");
    const types = Array.isArray(type) ? type : [type];
    if (!types.some((t) => TYPE_CHECKS.get(t)(value))) {
      return fail(path, `not ${types.join("|")}`);
    }
  }
  if (kw.has("enum") && !kw.get("enum").some((allowed2) => jsonEqual(allowed2, value))) {
    return fail(path, "not allowed");
  }
  if (kw.has("const") && !jsonEqual(kw.get("const"), value)) {
    return fail(path, "not allowed");
  }
  if (typeof value === "number") {
    for (const [key2, ok, text] of NUMBER_RULES) {
      const bound = kw.get(key2);
      if (typeof bound === "number" && !ok(value, bound)) {
        return fail(path, `not ${text} ${bound}`);
      }
    }
    return null;
  }
  if (typeof value === "string") {
    return checkCount(Array.from(value).length, kw, ["minLength", "maxLength"], path, "characters");
  }
  if (Array.isArray(value)) {
    const problem = checkCount(value.length, kw, ["minItems", "maxItems"], path, "items");
    const items = (_a = kw.get("items")) != null ? _a : {};
    return problem != null ? problem : Object.keys(items).length === 0 ? null : value.reduce((found, item, i) => found != null ? found : validateValue(item, items, pointer(path, i), output), null);
  }
  const open = output && (kw.get("additionalProperties") === true || !kw.has("properties") && !kw.has("additionalProperties"));
  return isPlainObject(value) ? checkObject(value, kw, path, !kw.has("enum") && !kw.has("const") && !open, output) : null;
}
function validateArguments(args, schema, output = false) {
  const unsupported = findUnsupported(schema, "", output);
  if (unsupported !== null) {
    return new WebMcpError("ExecutionFailed", `Unsupported schema at ${unsupported}`);
  }
  const problem = validateValue(args, schema, "", output);
  return problem === null ? null : new WebMcpError("InvalidArgument", problem);
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/policy.js
var RESTRICTIVENESS = ["public", "internal", "pii", "secret", "excluded"];
function toLevel(level) {
  var _a;
  return (_a = RESTRICTIVENESS.find((known) => known === level)) != null ? _a : "secret";
}
function stricter(a, b) {
  return RESTRICTIVENESS.indexOf(a) >= RESTRICTIVENESS.indexOf(b) ? a : b;
}
function resolveFieldPolicy(schema, overrides = {}) {
  var _a;
  const appLevels = new Map(Object.entries(overrides));
  const fields = /* @__PURE__ */ new Map();
  for (const item of schema) {
    const level = toLevel(appLevels.has(item.name) ? appLevels.get(item.name) : (_a = item.sensitivity) != null ? _a : "internal");
    const next = {
      name: item.name,
      sensitivity: level,
      isReadOnly: item.isReadOnly === true,
      isPrimaryKey: item.isPrimaryKey === true
    };
    const seen = fields.get(item.name);
    fields.set(item.name, seen === void 0 ? next : {
      name: item.name,
      sensitivity: stricter(seen.sensitivity, next.sensitivity),
      isReadOnly: seen.isReadOnly || next.isReadOnly,
      isPrimaryKey: seen.isPrimaryKey && next.isPrimaryKey
    });
  }
  for (const [name, level] of appLevels) {
    if (!fields.has(name)) {
      fields.set(name, { name, sensitivity: toLevel(level), isReadOnly: false, isPrimaryKey: false });
    }
  }
  return fields;
}
function matchKey(name) {
  return name.normalize("NFC").toLowerCase();
}
function indexPolicy(policy) {
  const index = /* @__PURE__ */ new Map();
  for (const field of policy.values()) {
    const rule = {
      level: field.sensitivity,
      restricted: field.sensitivity === "secret" || field.sensitivity === "excluded",
      readOnly: field.isReadOnly,
      primaryKey: field.isPrimaryKey,
      name: field.name
    };
    const full = matchKey(field.name);
    for (const key2 of /* @__PURE__ */ new Set([full, full.slice(full.lastIndexOf(".") + 1)])) {
      const seen = index.get(key2);
      index.set(key2, seen === void 0 ? __spreadValues({}, rule) : {
        level: stricter(seen.level, rule.level),
        restricted: seen.restricted || rule.restricted,
        readOnly: seen.readOnly || rule.readOnly,
        primaryKey: seen.primaryKey && rule.primaryKey,
        name: seen.name
      });
    }
  }
  return index;
}
function findViolation(value, index, isWrite, targets = /* @__PURE__ */ new Set()) {
  if (typeof value !== "object" || value === null) {
    return null;
  }
  let worst = null;
  const entries = Array.isArray(value) ? value.map((item) => [null, item]) : Object.entries(value);
  for (const [key2, child] of entries) {
    const rule = key2 === null ? void 0 : index.get(matchKey(key2));
    if (rule == null ? void 0 : rule.restricted) {
      targets.add(`field:${rule.name}`);
      return "restricted";
    }
    if (isWrite && (rule == null ? void 0 : rule.readOnly) && !rule.primaryKey) {
      targets.add(`field:${rule.name}`);
      worst = "readOnly";
    }
    const nested = findViolation(child, index, isWrite, targets);
    if (nested === "restricted") {
      return nested;
    }
    worst = worst != null ? worst : nested;
  }
  return worst;
}
function valuesAt(value, path) {
  let found = [value];
  for (const step of path.split(".")) {
    const [name, ...arrays] = step.split("[]");
    found = found.map((v) => typeof v === "object" && v !== null && !Array.isArray(v) ? new Map(Object.entries(v)).get(name) : void 0);
    for (let i = 0; i < arrays.length; i++) {
      found = found.flatMap((v) => Array.isArray(v) ? v : []);
    }
  }
  return found;
}
function holdsMask(value) {
  return typeof value === "string" ? value.includes(MASK) : value !== null && typeof value === "object" && Object.values(value).some(holdsMask);
}
function checkFieldPolicy(args, policy, tool, targets, access) {
  var _a;
  if (tool.mutability === "DataMutation" && holdsMask(args)) {
    return new WebMcpError("InvalidArgument", "A value holds masked text (***). Use the real value.");
  }
  const index = indexPolicy(policy);
  const hidden = (access == null ? void 0 : access.transport) === "webmcp" && access.allowRawDataRead !== true;
  const piiHidden = access !== void 0 && tool.mutability !== "ExternalExport" && (access.transport === "webmcp" || access.revealPii !== true);
  const names = ((_a = tool.fieldArguments) != null ? _a : []).flatMap((path) => valuesAt(args, path)).filter((v) => typeof v === "string");
  for (const name of names) {
    const rule = index.get(matchKey(name));
    if (hidden && (rule == null ? void 0 : rule.level) === "internal" || piiHidden && (rule == null ? void 0 : rule.level) === "pii") {
      targets == null ? void 0 : targets.add(`field:${rule.name}`);
      return new WebMcpError("FieldNotAllowed", "Field not allowed.");
    }
  }
  const named = names.map((name) => ({ [name]: null }));
  const violation = findViolation([args, ...named], index, tool.mutability === "DataMutation", targets);
  if (violation === "restricted") {
    return new WebMcpError("FieldNotAllowed", "Field not allowed.");
  }
  return violation === "readOnly" ? new WebMcpError("READ_ONLY_FIELD", "Read-only field.") : null;
}
function passesRawReadGate(tool, transport, allowRawDataRead) {
  return !(tool.rawDataRead && transport === "webmcp" && !allowRawDataRead);
}
var MASK = "***";
function maskPii(value) {
  if (value === null) {
    return null;
  }
  if (typeof value !== "string") {
    return MASK;
  }
  const parts = value.split("@");
  if (parts.length === 2) {
    return parts[0] && parts[1] ? `${Array.from(parts[0])[0]}${MASK}@${parts[1]}` : `@${MASK}`;
  }
  if (parts.length > 2) {
    return `${Array.from(value)[0]}${MASK}`;
  }
  const words = value.split(/\s+/).filter((word) => word.length > 0);
  return words.length === 0 ? MASK : words.map((word) => `${Array.from(word)[0]}${MASK}`).join(" ");
}
var DIGIT_RUN = /\+?\(?\d[\d ().-]{7,40}\d\)?/g;
var EMAIL_TOKEN = /[^\s@]{1,64}@[^\s@]{1,253}\.[^\s@]{1,63}/g;
function passesLuhn(digits) {
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let digit = Number(digits.charAt(digits.length - 1 - i));
    if (i % 2 === 1) {
      digit = digit * 2 > 9 ? digit * 2 - 9 : digit * 2;
    }
    sum += digit;
  }
  return sum % 10 === 0;
}
function maskDetected(text) {
  return text.replace(EMAIL_TOKEN, (email) => maskPii(email)).replace(DIGIT_RUN, (run) => {
    const digits = run.replace(/\D/g, "");
    const isPhone = digits.length <= 15 && digits.length >= (/^[+(]/.test(run) ? 7 : 9);
    const isCard = digits.length >= 13 && digits.length <= 19 && passesLuhn(digits);
    return isPhone || isCard ? MASK : run;
  });
}
function isEmpty(value) {
  return Object.keys(value).length === 0;
}
function maskValue(value, index, options, level, inArray = false, inRecord = false) {
  var _a, _b, _c;
  if (level === "pii" && !(options.revealPii && options.transport !== "webmcp")) {
    return maskPii(value);
  }
  if (Array.isArray(value)) {
    return value.map((item) => maskValue(item, index, options, level, options.arrayRecords !== false, inRecord));
  }
  if (typeof value === "string" && level === "internal" && options.detectPii) {
    return maskDetected(value);
  }
  if (typeof value !== "object" || value === null) {
    return value;
  }
  const masked = /* @__PURE__ */ new Map();
  const entries = Object.entries(value);
  const namesField = entries.some(([key2]) => index.has(matchKey(key2)));
  const isRecord = inArray || namesField || inRecord;
  const strict = options.undeclared === "excluded" && (namesField || inRecord);
  for (const [key2, child] of entries) {
    const childLevel = (_c = (_b = (_a = index.get(matchKey(key2))) == null ? void 0 : _a.level) != null ? _b : level) != null ? _c : isRecord && (typeof child !== "object" || child === null) ? strict ? "excluded" : "internal" : null;
    const removed = childLevel === "secret" || childLevel === "excluded" || childLevel === "internal" && options.transport === "webmcp" && !options.allowRawDataRead;
    if (removed) {
      continue;
    }
    let kept = maskValue(child, index, options, childLevel, false, strict && childLevel === null);
    if (strict && childLevel === null) {
      kept = Array.isArray(kept) ? kept.filter((item) => typeof item === "object" && item !== null && !isEmpty(item)) : kept;
      if (isEmpty(kept)) {
        continue;
      }
    }
    masked.set(key2, kept);
  }
  return Object.fromEntries(masked);
}
function maskData(data, policy, options) {
  var _a;
  let copy;
  try {
    copy = JSON.parse((_a = JSON.stringify(data)) != null ? _a : "null");
  } catch (e) {
    throw new WebMcpError("ExecutionFailed", "Result not JSON.");
  }
  return maskValue(copy, indexPolicy(policy), options, null);
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/rbac.js
var MAX_CALLBACK_MS = 2e3;
var FAILED = Symbol("failed");
function callbackLimit(requested) {
  return typeof requested === "number" && Number.isFinite(requested) && requested > 0 ? Math.min(requested, MAX_CALLBACK_MS) : MAX_CALLBACK_MS;
}
async function runLimited(callback, limitMs) {
  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve(FAILED), limitMs);
  });
  try {
    return await Promise.race([Promise.resolve().then(callback), timeout]);
  } catch (e) {
    return FAILED;
  } finally {
    clearTimeout(timer);
  }
}
function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}
function toTrustedContext(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return null;
  }
  const members = new Map(Object.entries(value));
  const userId = members.get("userId");
  const tenantId = members.get("tenantId");
  const roles = members.get("roles");
  const sessionId = members.get("sessionId");
  const optionalStringsValid = [tenantId, sessionId].every((v) => v === void 0 || typeof v === "string");
  if (typeof userId !== "string" || userId === "" || !optionalStringsValid || roles !== void 0 && !isStringArray(roles)) {
    return null;
  }
  const trusted = { userId };
  if (tenantId !== void 0) {
    trusted.tenantId = tenantId;
  }
  if (roles !== void 0) {
    trusted.roles = Object.freeze([...roles]);
  }
  if (sessionId !== void 0) {
    trusted.sessionId = sessionId;
  }
  return Object.freeze(trusted);
}
async function grantedPermissions(context, options, limitMs) {
  var _a, _b;
  const granted = /* @__PURE__ */ new Set();
  const roleMap = new Map(Object.entries((_a = options.rolePermissions) != null ? _a : {}));
  for (const role of (_b = context.roles) != null ? _b : []) {
    const grants = roleMap.get(role);
    if (Array.isArray(grants)) {
      grants.filter((p) => typeof p === "string").forEach((p) => granted.add(p));
    }
  }
  const resolver = options.permissions;
  if (resolver !== void 0) {
    const resolved = await runLimited(() => resolver(context), limitMs);
    if (!Array.isArray(resolved)) {
      return null;
    }
    resolved.filter((p) => typeof p === "string").forEach((p) => granted.add(p));
  }
  return granted;
}
function deny(name, context) {
  const error = new WebMcpError(name);
  return context === void 0 ? { allowed: false, error } : { allowed: false, error, context };
}
async function decideAccess(tool, args, options) {
  var _a, _b, _c, _d, _e;
  const limitMs = callbackLimit(options.callbackTimeoutMs);
  const resolveContext = options.context;
  const resolved = resolveContext === void 0 ? null : await runLimited(resolveContext, limitMs);
  const context = toTrustedContext(resolved);
  if (context === null) {
    const isPublicRead = ((_a = options.publicTools) != null ? _a : []).includes(tool.name) && tool.mutability === "ReadOnly" && tool.rawDataRead === false;
    return isPublicRead ? { allowed: true, context: null } : deny("Unauthenticated");
  }
  (_b = options.session) == null ? void 0 : _b.observe(context);
  const extra = (_d = new Map(Object.entries((_c = options.extraPermissions) != null ? _c : {})).get(tool.name)) != null ? _d : [];
  const required = isStringArray(tool.requiredPermissions) && isStringArray(extra) ? [...tool.requiredPermissions, ...extra] : tool.requiredPermissions;
  const granted = await grantedPermissions(context, options, limitMs);
  const denied = new Set((_e = options.deniedPermissions) != null ? _e : []);
  if (!isStringArray(required) || required.length === 0 || granted === null || !required.every((p) => granted.has(p) && !denied.has(p))) {
    const missing2 = isStringArray(required) ? required.filter((p) => (granted == null ? void 0 : granted.has(p)) !== true || denied.has(p)) : [];
    return { allowed: false, error: new WebMcpError("PermissionDenied"), context, missing: missing2 };
  }
  const authorize = options.authorize;
  if (authorize !== void 0) {
    const summary = Object.freeze({
      name: tool.name,
      requiredPermissions: Object.freeze([...required]),
      mutability: tool.mutability
    });
    if (await runLimited(() => authorize(summary, args, context), limitMs) !== true) {
      return deny("Unauthorized", context);
    }
  }
  return { allowed: true, context };
}
function validatePublicTools(catalog, options) {
  var _a;
  const byName = new Map(catalog.map((spec) => [spec.name, spec]));
  const issues = [];
  for (const name of (_a = options.publicTools) != null ? _a : []) {
    const spec = byName.get(name);
    if (spec === void 0) {
      issues.push({ path: `publicTools.${name}`, message: "not in the catalog" });
      continue;
    }
    if (spec.rawDataRead) {
      issues.push({ path: `publicTools.${name}.rawDataRead`, message: "returns records" });
    }
    if (spec.mutability !== "ReadOnly" && options.allowPublicMutations !== true) {
      issues.push({ path: `publicTools.${name}.mutability`, message: "needs allowPublicMutations" });
    }
  }
  return issues;
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/session.js
var MAX_IDLE_MS = 9e5;
var MAX_SESSION_MS = 288e5;
function clampLimit(requested, maximum) {
  return typeof requested === "number" && Number.isFinite(requested) && requested > 0 ? Math.min(requested, maximum) : maximum;
}
function pageRef() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return `page:${Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("")}`;
}
function identityOf(context) {
  var _a, _b;
  return JSON.stringify([context.userId, (_a = context.tenantId) != null ? _a : null, (_b = context.sessionId) != null ? _b : null]);
}
function createSessionBinding(options = {}) {
  const idleMs = clampLimit(options.sessionIdleMs, MAX_IDLE_MS);
  const maxMs = clampLimit(options.sessionMaxMs, MAX_SESSION_MS);
  let disposed = false;
  let current;
  const end = (reason) => {
    clearTimeout(current.timer);
    current.timer = void 0;
    current.controller.abort(reason);
  };
  const arm = () => {
    clearTimeout(current.timer);
    const now = Date.now();
    const due = Math.min(current.lastActiveAt + idleMs, current.startedAt + maxMs);
    const session = current;
    session.timer = setTimeout(() => end(session.startedAt + maxMs <= Date.now() ? "absolute" : "idle"), Math.max(0, due - now));
  };
  const start = (context) => {
    const now = Date.now();
    const sessionId = context == null ? void 0 : context.sessionId;
    current = {
      identity: context === null ? null : identityOf(context),
      user: context === null ? null : Object.freeze(__spreadValues({ userId: context.userId }, context.tenantId === void 0 ? {} : { tenantId: context.tenantId })),
      ref: sessionId === void 0 ? pageRef() : `session:${sessionId}`,
      controller: new AbortController(),
      startedAt: now,
      lastActiveAt: now,
      timer: void 0
    };
    if (context !== null) {
      arm();
    }
  };
  const expiredReason = () => {
    const now = Date.now();
    if (current.startedAt + maxMs <= now) {
      return "absolute";
    }
    return current.lastActiveAt + idleMs <= now ? "idle" : null;
  };
  const observe = (context) => {
    if (disposed) {
      return;
    }
    const ended = current.controller.signal.aborted;
    const expired = ended ? null : expiredReason();
    if (expired !== null) {
      end(expired);
    }
    if (ended || expired !== null || current.identity === null || current.identity !== identityOf(context)) {
      if (!current.controller.signal.aborted) {
        end("rebind");
      }
      start(context);
      return;
    }
    current.lastActiveAt = Date.now();
    arm();
  };
  start(null);
  return {
    get sessionRef() {
      return current.ref;
    },
    get user() {
      return current.controller.signal.aborted ? null : current.user;
    },
    get signal() {
      return current.controller.signal;
    },
    observe,
    setContext: observe,
    dispose() {
      if (!disposed) {
        end("disposed");
        disposed = true;
      }
    }
  };
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/limits.js
var RANGES = /* @__PURE__ */ new Map([
  ["callBudgetMs", [6e3, 1, 6e4]],
  ["rateCalls", [20, 1, 1e3]],
  ["rateWindowMs", [1e4, 1e3, 36e5]],
  ["unknownToolCalls", [10, 1, 100]],
  ["unknownToolWindowMs", [6e4, 1e3, 36e5]],
  ["unknownToolCooldownMs", [6e4, 1e3, 36e5]],
  ["maxCallsPerPage", [4, 1, 16]],
  ["maxMutationsPerControl", [1, 1, 1]],
  ["maxSessionsPerPage", [4, 1, 16]],
  ["resultItems", [100, 1, 100]],
  ["resultBytes", [65536, 1024, 1048576]],
  ["maxControls", [50, 1, 100]],
  ["maxTools", [200, 1, 500]],
  ["maxCatalogBytes", [1048576, 1, 4194304]],
  ["maxSchemaBytes", [16384, 1, 32768]]
]);
var warned = /* @__PURE__ */ new Set();
function clampOption(requested, range) {
  const [fallback, minimum, maximum] = range;
  if (typeof requested !== "number" || !Number.isFinite(requested) || requested <= 0) {
    return fallback;
  }
  return Math.min(maximum, Math.max(minimum, Math.floor(requested)));
}
function resolveLimits(options = {}) {
  const given = new Map(Object.entries(options));
  const resolved = /* @__PURE__ */ new Map();
  for (const [name, range] of RANGES) {
    const requested = given.get(name);
    const effective = clampOption(requested, range);
    if (requested !== void 0 && requested !== effective && !warned.has(name)) {
      warned.add(name);
      console.warn(`ej2-webmcp: limits.${name} was adjusted to ${effective}.`);
    }
    resolved.set(name, effective);
  }
  return Object.freeze(Object.fromEntries(resolved));
}
var THROTTLE_MS = 6e5;
function createLimiter(options = {}, now = Date.now) {
  const limits = resolveLimits(options);
  const buckets = /* @__PURE__ */ new Map();
  const probes = /* @__PURE__ */ new Map();
  const sessions = /* @__PURE__ */ new Set();
  const mutationsByControl = /* @__PURE__ */ new Map();
  const throttled = /* @__PURE__ */ new Map();
  let runningCalls = 0;
  const limitOf = (limit, sessionRef) => {
    var _a;
    if (now() >= ((_a = throttled.get(sessionRef)) != null ? _a : 0)) {
      throttled.delete(sessionRef);
      return limit;
    }
    return Math.max(1, Math.floor(limit / 2));
  };
  const takeToken = (key2, sessionRef) => {
    var _a;
    const t = now();
    const capacity = limitOf(limits.rateCalls, sessionRef);
    const bucket = (_a = buckets.get(key2)) != null ? _a : { tokens: capacity, updatedAt: t };
    bucket.tokens = Math.min(capacity, bucket.tokens + (t - bucket.updatedAt) * capacity / limits.rateWindowMs);
    bucket.updatedAt = t;
    buckets.set(key2, bucket);
    if (bucket.tokens < 1) {
      return false;
    }
    bucket.tokens -= 1;
    return true;
  };
  const admitUnknownTool = (sessionRef) => {
    var _a;
    const t = now();
    const probe = (_a = probes.get(sessionRef)) != null ? _a : { windowStart: t, count: 0, cooldownUntil: 0 };
    probes.set(sessionRef, probe);
    if (t < probe.cooldownUntil) {
      return new WebMcpError("RateLimited");
    }
    if (t - probe.windowStart >= limits.unknownToolWindowMs) {
      probe.windowStart = t;
      probe.count = 0;
    }
    probe.count += 1;
    if (probe.count > limitOf(limits.unknownToolCalls, sessionRef)) {
      probe.cooldownUntil = t + limits.unknownToolCooldownMs;
      probe.windowStart = probe.cooldownUntil;
      probe.count = 0;
      return new WebMcpError("RateLimited");
    }
    return null;
  };
  const hasSessionPlace = (session) => session.signal.aborted || sessions.has(session.sessionRef) || sessions.size < limits.maxSessionsPerPage;
  const joinSession = (session) => {
    if (!session.signal.aborted && !sessions.has(session.sessionRef)) {
      sessions.add(session.sessionRef);
      session.signal.addEventListener("abort", () => sessions.delete(session.sessionRef), { once: true });
    }
  };
  const admitCall = (request) => {
    var _a;
    const isMutation = request.mutability === "DataMutation";
    const controlMutations = (_a = mutationsByControl.get(request.controlId)) != null ? _a : 0;
    if (!hasSessionPlace(request.session) || runningCalls >= limits.maxCallsPerPage || isMutation && controlMutations >= limits.maxMutationsPerControl) {
      return new WebMcpError("Busy");
    }
    if (!takeToken(JSON.stringify([request.controlId, request.tool]), request.session.sessionRef)) {
      return new WebMcpError("RateLimited");
    }
    joinSession(request.session);
    runningCalls += 1;
    if (isMutation) {
      mutationsByControl.set(request.controlId, controlMutations + 1);
    }
    let released = false;
    return () => {
      if (released) {
        return;
      }
      released = true;
      runningCalls -= 1;
      if (isMutation) {
        mutationsByControl.set(request.controlId, mutationsByControl.get(request.controlId) - 1);
      }
    };
  };
  return { limits, admitUnknownTool, admitCall, throttle: (sessionRef) => {
    throttled.set(sessionRef, now() + THROTTLE_MS);
  } };
}
function capResult(items, limits, offset = 0) {
  const encoder = new TextEncoder();
  const page2 = [];
  let bytes = 0;
  for (const item of items.slice(offset, offset + limits.resultItems)) {
    const size = encoder.encode(JSON.stringify(item)).length + (page2.length > 0 ? 1 : 0);
    if (page2.length > 0 && bytes + size > limits.resultBytes) {
      break;
    }
    page2.push(item);
    bytes += size;
  }
  const next = offset + page2.length;
  return next < items.length ? { items: page2, truncated: true, total: items.length, nextOffset: next } : { items: page2, truncated: false, total: items.length };
}
var CURSOR_TTL_MS = 6e5;
function createCursorStore(now = Date.now) {
  const entries = /* @__PURE__ */ new Map();
  const watched = /* @__PURE__ */ new Set();
  const issue = (key2, offset) => {
    const t = now();
    for (const [handle2, entry2] of entries) {
      if (entry2.expiresAt <= t) {
        entries.delete(handle2);
      }
    }
    const sessionRef = key2.session.sessionRef;
    if (!watched.has(sessionRef)) {
      watched.add(sessionRef);
      key2.session.signal.addEventListener("abort", () => {
        watched.delete(sessionRef);
        for (const [handle2, entry2] of entries) {
          if (entry2.sessionRef === sessionRef) {
            entries.delete(handle2);
          }
        }
      }, { once: true });
    }
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    const handle = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    entries.set(handle, { sessionRef, tool: key2.tool, argsHash: key2.argsHash, offset, expiresAt: t + CURSOR_TTL_MS });
    return handle;
  };
  const take = (cursor, key2) => {
    const entry2 = typeof cursor === "string" ? entries.get(cursor) : void 0;
    if (entry2 === void 0) {
      return new WebMcpError("InvalidArgument");
    }
    entries.delete(cursor);
    const valid = entry2.expiresAt > now() && entry2.sessionRef === key2.session.sessionRef && entry2.tool === key2.tool && entry2.argsHash === key2.argsHash;
    return valid ? entry2.offset : new WebMcpError("InvalidArgument");
  };
  return { issue, take };
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/audit.js
var AUDIT_MEMBERS = [
  "transport",
  "outcome",
  "errorCode",
  "failedStep",
  "tool",
  "requestedName",
  "controlId",
  "controlType",
  "userId",
  "tenantId",
  "sessionRef",
  "targets",
  "argsHash",
  "approvalId",
  "operationKey",
  "affectedCount",
  "durationMs",
  "severityHint"
];
function randomHex() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
}
function createAuditEmitter(options = {}) {
  var _a;
  const onAudit = options.onAudit;
  const now = (_a = options.now) != null ? _a : Date.now;
  let logged = false;
  const fail2 = () => {
    if (!logged) {
      logged = true;
      console.error("ej2-webmcp: the onAudit callback failed; later failures are not logged.");
    }
  };
  const deliver = (event) => {
    try {
      const result = onAudit == null ? void 0 : onAudit(event);
      if (typeof (result == null ? void 0 : result.then) === "function") {
        result.then(void 0, fail2);
      }
    } catch (e) {
      fail2();
    }
  };
  const emit = (input) => {
    const given = new Map(Object.entries(input));
    const event = /* @__PURE__ */ new Map([
      ["eventVersion", 1],
      ["eventId", randomHex()],
      ["timestamp", new Date(now()).toISOString()]
    ]);
    for (const member of AUDIT_MEMBERS) {
      const value = given.get(member);
      if (value !== void 0) {
        event.set(member, Array.isArray(value) ? Object.freeze([...value]) : value);
      }
    }
    const frozen = Object.freeze(Object.fromEntries(event));
    if (onAudit !== void 0) {
      queueMicrotask(() => deliver(frozen));
    }
    return frozen;
  };
  return { emit };
}
function createAuditSalt() {
  return randomHex();
}
function sortKeys(value) {
  if (Array.isArray(value)) {
    return value.map(sortKeys);
  }
  if (typeof value === "object" && value !== null) {
    const entries = Object.entries(value).sort(([a], [b]) => a < b ? -1 : 1);
    return Object.fromEntries(entries.map(([key2, child]) => [key2, sortKeys(child)]));
  }
  return value;
}
async function hashArgs(args, salt) {
  var _a;
  let canonical;
  try {
    canonical = JSON.stringify(sortKeys(JSON.parse((_a = JSON.stringify(args)) != null ? _a : "null")));
  } catch (e) {
    throw new WebMcpError("InvalidArgument", "Arguments must be JSON.");
  }
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}
${canonical}`));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/approval.js
var UNFOCUSED_MODES = ["destructive", "consequential", "all-writes", "off"];
var warned2 = /* @__PURE__ */ new Set();
function clampApprovalOption(name, requested, range) {
  const [fallback, minimum, maximum] = range;
  const effective = typeof requested !== "number" || !Number.isFinite(requested) || requested < 0 ? fallback : Math.min(maximum, Math.max(minimum, Math.floor(requested)));
  if (requested !== void 0 && requested !== effective && !warned2.has(name)) {
    warned2.add(name);
    console.warn(`ej2-webmcp: ${name} was adjusted to ${effective}.`);
  }
  return effective;
}
function resolveApprovalOptions(options) {
  var _a;
  const requested = options.requireApprovalWhenUnfocused;
  const unfocused = (_a = UNFOCUSED_MODES.find((mode) => mode === requested)) != null ? _a : "destructive";
  if (requested !== void 0 && requested !== unfocused && !warned2.has("requireApprovalWhenUnfocused")) {
    warned2.add("requireApprovalWhenUnfocused");
    console.warn("ej2-webmcp: requireApprovalWhenUnfocused was adjusted to destructive.");
  }
  return {
    ttlMs: clampApprovalOption("approvalTtlMs", options.approvalTtlMs, [12e4, 1e4, 12e4]),
    bulkThreshold: clampApprovalOption("bulkApprovalThreshold", options.bulkApprovalThreshold, [10, 0, 10]),
    unfocused
  };
}
function createApprovalStore(ttlMs, now) {
  const tokens = /* @__PURE__ */ new Map();
  return {
    issue: (binding, session) => {
      tokens.forEach((token) => {
        if (now() >= token.expiresAt) {
          token.session.removeEventListener("abort", token.drop);
          token.drop();
        }
      });
      const bytes = crypto.getRandomValues(new Uint8Array(16));
      const approvalId = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
      const expiresAt = now() + ttlMs;
      const drop = () => {
        tokens.delete(approvalId);
      };
      tokens.set(approvalId, { binding, expiresAt, session, drop });
      session.addEventListener("abort", drop, { once: true });
      return { approvalId, expiresAt };
    },
    take: (approvalId, owner = {}) => {
      var _a;
      const token = tokens.get(approvalId);
      const binding = new Map(Object.entries((_a = token == null ? void 0 : token.binding) != null ? _a : {}));
      if (Object.entries(owner).some(([key2, value]) => binding.get(key2) !== value)) {
        return new WebMcpError("ApprovalExpired");
      }
      tokens.delete(approvalId);
      token == null ? void 0 : token.session.removeEventListener("abort", token.drop);
      if (token === void 0 || token.session.aborted || now() >= token.expiresAt) {
        return new WebMcpError("ApprovalExpired");
      }
      return token.binding;
    }
  };
}
var IDENTITY_BINDINGS = ["userId", "tenantId", "sessionRef", "transport", "tool", "policyVersion"];
var DATA_BINDINGS = ["argsHash", "previewDigest", "stateVersion", "affectedCount"];
function compareBindings(issued, fresh2) {
  if (IDENTITY_BINDINGS.some((key2) => issued[`${key2}`] !== fresh2[`${key2}`])) {
    return new WebMcpError("ApprovalExpired");
  }
  if (issued.stateVersion !== "" && issued.argsHash === fresh2.argsHash && issued.affectedCount !== fresh2.affectedCount) {
    return new WebMcpError("Conflict");
  }
  return DATA_BINDINGS.some((key2) => issued[`${key2}`] !== fresh2[`${key2}`]) ? new WebMcpError("StaleState") : null;
}
function checkChangeSet(value) {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const members = new Map(Object.entries(value));
  const count = members.get("affectedCount");
  const hash = members.get("expectedBaseStateHash");
  return typeof count === "number" && Number.isInteger(count) && count >= 0 && Array.isArray(members.get("changes")) && (hash === void 0 || typeof hash === "string");
}
async function awaitApproval(onApprove, request, ttlMs, caller) {
  if ((caller == null ? void 0 : caller.aborted) === true) {
    return "cancelled";
  }
  let timer;
  let onAbort;
  const ended = new Promise((resolve) => {
    timer = setTimeout(() => resolve("expired"), ttlMs);
    onAbort = () => resolve("cancelled");
    caller == null ? void 0 : caller.addEventListener("abort", onAbort, { once: true });
  });
  const decided = Promise.resolve().then(() => onApprove(request)).then((answer) => answer === true ? "approved" : "denied", () => "denied");
  try {
    return await Promise.race([decided, ended]);
  } finally {
    clearTimeout(timer);
    caller == null ? void 0 : caller.removeEventListener("abort", onAbort);
  }
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/transaction.js
var OPERATION_KEY = /^[A-Za-z0-9_.:-]{1,128}$/;
var RECORD_MS = 6e5;
var MAX_RECORDS = 100;
function checkOperationKey(key2) {
  return key2 === void 0 || typeof key2 === "string" && OPERATION_KEY.test(key2) ? null : new WebMcpError("InvalidArgument", "Bad operation key.");
}
function createDuplicateStore(now) {
  const records = /* @__PURE__ */ new Map();
  const live = (key2, sessionRef) => {
    const entry2 = records.get(key2);
    if (entry2 !== void 0 && now() - entry2.at >= RECORD_MS) {
      entry2.drop();
      return void 0;
    }
    return (entry2 == null ? void 0 : entry2.binding.sessionRef) === sessionRef ? entry2 : void 0;
  };
  return {
    has: (key2, sessionRef) => live(key2, sessionRef) !== void 0,
    find: (key2, binding) => {
      const entry2 = live(key2, binding.sessionRef);
      if (entry2 === void 0) {
        return void 0;
      }
      const same = entry2.binding.tool === binding.tool && entry2.binding.transport === binding.transport && entry2.binding.argsHash === binding.argsHash;
      return same ? entry2.result : new WebMcpError("IdempotencyConflict");
    },
    record: (key2, binding, session) => {
      var _a;
      let settle = () => void 0;
      if (session.aborted) {
        return settle;
      }
      const result = new Promise((resolve) => {
        settle = resolve;
      });
      (_a = records.get(key2)) == null ? void 0 : _a.drop();
      const entry2 = {
        binding,
        result,
        at: now(),
        drop: () => {
          session.removeEventListener("abort", entry2.drop);
          records.delete(key2);
        }
      };
      session.addEventListener("abort", entry2.drop, { once: true });
      records.set(key2, entry2);
      for (const oldest of records.values()) {
        if (records.size <= MAX_RECORDS) {
          break;
        }
        oldest.drop();
      }
      return settle;
    },
    clear: () => {
      for (const entry2 of [...records.values()]) {
        entry2.drop();
      }
    }
  };
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/pipeline.js
var SEVERITY = /* @__PURE__ */ new Map([
  ["CompensationFailed", "high"],
  ["READ_ONLY_FIELD", "high"],
  ["FieldNotAllowed", "high"],
  ["RateLimited", "medium"],
  ["Busy", "medium"]
]);
var CALLBACK_LIMIT_MS = 2e3;
async function runWithBudget(run, budgetMs, caller, onStart) {
  const execution = new AbortController();
  let timer;
  let onCallerAbort;
  const stopped = new Promise((_resolve, reject) => {
    const stop = (code) => {
      reject(new WebMcpError(code));
      execution.abort(code === "Timeout" ? "timeout" : "cancelled");
    };
    timer = setTimeout(() => stop("Timeout"), budgetMs);
    onCallerAbort = () => stop("Cancelled");
    caller == null ? void 0 : caller.addEventListener("abort", onCallerAbort, { once: true });
    execution.signal.addEventListener("abort", () => reject(new WebMcpError("Cancelled")), { once: true });
  });
  try {
    const handler = Promise.resolve().then(() => run(execution.signal));
    handler.catch(() => void 0);
    onStart == null ? void 0 : onStart(execution, handler);
    return await Promise.race([handler, stopped]);
  } finally {
    clearTimeout(timer);
    caller == null ? void 0 : caller.removeEventListener("abort", onCallerAbort);
  }
}
var SNAPSHOT_LIMITS = { maxSelectionPreviewItems: 25 };
function waitFor(subscribe, timeoutMs, signal) {
  if (subscribe === void 0) {
    return Promise.reject(new WebMcpError("NotReady", "No subscribe."));
  }
  return new Promise((resolve, reject) => {
    const cleanup = { done: false };
    const finish = () => {
      var _a;
      cleanup.done = true;
      clearTimeout(cleanup.timer);
      signal.removeEventListener("abort", onAbort);
      (_a = cleanup.remove) == null ? void 0 : _a.call(cleanup);
    };
    const onAbort = () => {
      finish();
      reject(new WebMcpError("Cancelled"));
    };
    cleanup.timer = setTimeout(() => {
      finish();
      reject(new WebMcpError("Timeout"));
    }, timeoutMs);
    signal.addEventListener("abort", onAbort, { once: true });
    cleanup.remove = subscribe((detail) => {
      finish();
      resolve(detail);
    });
    if (cleanup.done) {
      cleanup.remove();
    }
  });
}
async function hookAllows(hook, call) {
  if (hook === void 0) {
    return true;
  }
  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve("timeout"), CALLBACK_LIMIT_MS);
  });
  try {
    const result = await Promise.race([Promise.resolve().then(() => hook(call)), timeout]);
    return result === true || result === void 0;
  } catch (e) {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
function rejectIssues(issues) {
  if (issues.length > 0) {
    throw new TypeError(`ej2-webmcp: invalid registration: ${issues.map((i) => i.path).join(", ")}.`);
  }
}
function needsConfirmation(spec, options) {
  var _a;
  return spec.mutability === "ExternalExport" || spec.requiresConfirmation === true || ((_a = options.requireApproval) != null ? _a : []).includes(spec.name);
}
function isApproved(spec) {
  return spec.mutability === "DataMutation" || spec.mutability === "ExternalExport";
}
function maskOptions(transport, options, module2, arrayRecords = true) {
  return {
    transport,
    allowRawDataRead: options.allowRawDataRead === true,
    revealPii: options.revealPii === true,
    detectPii: options.detectPii === true,
    arrayRecords,
    undeclared: module2.undeclaredFields
  };
}
function isEnabled(spec, transport, options) {
  var _a, _b;
  const listed = options.enabledTools === void 0 ? spec.defaultEnabled !== false : options.enabledTools.includes(spec.name);
  return listed && !((_a = options.disabledTools) != null ? _a : []).includes(spec.name) && (options.readOnly !== true || spec.mutability === "ReadOnly") && ((_b = options.transports) != null ? _b : ["webmcp"]).includes(transport) && passesRawReadGate(spec, transport, options.allowRawDataRead === true) && !(transport === "webmcp" && isApproved(spec) && options.onApprove === void 0 && needsConfirmation(spec, options));
}
function toolContext(module2, control, signal, call, budgetMs) {
  const subscribe = module2.subscribe;
  return {
    control,
    signal,
    policy: { fields: call.fields },
    context: call.context,
    waitForEvent: (event, timeoutMs) => waitFor(subscribe === void 0 ? void 0 : (listener) => subscribe(control, event, listener), Math.min(timeoutMs, budgetMs), signal),
    fail: (code, message) => {
      throw new WebMcpError(code, message);
    }
  };
}
function invokeHandler(module2, control, tool, args, call, budgetMs, caller, onStart) {
  const handler = new Map(Object.entries(module2.handlers)).get(tool);
  return runWithBudget((signal) => handler(toolContext(module2, control, signal, call, budgetMs), args), budgetMs, caller, onStart);
}
function checkpoints(module2, control) {
  return {
    captureCheckpoint: async () => {
      if (module2.checkpoint === void 0) {
        throw new WebMcpError("ExecutionFailed");
      }
      return module2.checkpoint(control);
    },
    restoreCheckpoint: async (checkpoint2) => {
      if (module2.restore === void 0) {
        throw new WebMcpError("ExecutionFailed");
      }
      await module2.restore(control, checkpoint2);
    }
  };
}
var PAGE_OUTPUT = {
  truncated: { type: "boolean" },
  total: { type: "integer", minimum: 0 },
  nextCursor: { type: "string" }
};
function pagedSchemas(spec) {
  var _a, _b;
  const output = spec.outputSchema;
  const props = output == null ? void 0 : output.properties;
  const paged = props !== void 0 && new Map(Object.entries(props)).has((_a = spec.resultItemsField) != null ? _a : "items");
  if (!paged) {
    return __spreadValues({ inputSchema: spec.inputSchema }, output === void 0 ? {} : { outputSchema: output });
  }
  const input = spec.inputSchema;
  return {
    inputSchema: __spreadProps(__spreadValues({}, spec.inputSchema), { properties: __spreadValues({ cursor: { type: "string" } }, (_b = input.properties) != null ? _b : {}) }),
    outputSchema: __spreadProps(__spreadValues({}, output), { properties: __spreadValues(__spreadValues({}, props), PAGE_OUTPUT) })
  };
}
function declarations(byName, transport, options, controlType) {
  return [...byName].filter(([, spec]) => isEnabled(spec, transport, options)).map(([name, spec]) => __spreadProps(__spreadValues(__spreadValues({
    name,
    description: spec.description,
    mutability: spec.mutability
  }, pagedSchemas(spec)), needsConfirmation(spec, options) ? { requiresApproval: true } : {}), {
    consequential: spec.consequential || spec.destructive,
    returnsUntrustedContent: spec.returnsUntrustedContent,
    destructive: spec.destructive,
    idempotent: spec.idempotent,
    category: spec.category,
    requiredPermissions: spec.requiredPermissions,
    controlId: options.name,
    controlType
  }));
}
function terminalEvent(input) {
  var _a, _b, _c, _d, _e;
  const { failure, user } = input;
  return __spreadProps(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadProps(__spreadValues(__spreadValues({
    transport: input.transport,
    outcome: failure === void 0 ? "success" : failure.outcome
  }, failure === void 0 ? {} : { errorCode: failure.error.errorName, failedStep: failure.step }), input.tool === void 0 ? { requestedName: input.requested.slice(0, 128) } : { tool: input.tool }), {
    controlId: input.controlId,
    controlType: input.controlType,
    sessionRef: input.sessionRef
  }), user === null ? {} : { userId: user.userId, tenantId: user.tenantId }), input.argsHash === void 0 ? {} : { argsHash: input.argsHash }), ((_a = input.targets) == null ? void 0 : _a.size) ? { targets: [...input.targets] } : {}), input.approvalId === void 0 ? {} : { approvalId: input.approvalId }), ((_b = input.operationKey) != null ? _b : input.approvalId) === void 0 ? {} : { operationKey: (_c = input.operationKey) != null ? _c : input.approvalId }), failure === void 0 ? {} : { severityHint: (_e = (_d = failure.severity) != null ? _d : SEVERITY.get(failure.error.errorName)) != null ? _e : "low" }), input.affectedCount === void 0 ? {} : { affectedCount: input.affectedCount }), {
    durationMs: input.durationMs
  });
}
function admitAndCheck(spec, args, input) {
  var _a, _b, _c;
  const key2 = input.operationKey;
  const slotless = typeof key2 === "string" && checkOperationKey(key2) === null && input.recorded(key2);
  const admitted = input.limiter.admitCall({
    controlId: input.controlId,
    tool: spec.name,
    mutability: slotless ? "ReadOnly" : spec.mutability,
    session: input.session
  });
  if (admitted instanceof WebMcpError) {
    return { step: 4, outcome: "rejected", error: admitted };
  }
  input.progress.release = admitted;
  const reject = (step, error) => error === null ? null : { step, outcome: "rejected", error };
  return (_c = (_b = (_a = reject(4, checkArgumentLimits(args))) != null ? _a : reject(5, checkOperationKey(key2))) != null ? _b : reject(5, validateArguments(args, spec.inputSchema))) != null ? _c : reject(6, checkFieldPolicy(args, input.fields, spec, input.progress.targets, input.mask));
}
function createApprovalEnv(base, budgetMs, life, now) {
  const settings = resolveApprovalOptions(base.options);
  return __spreadProps(__spreadValues({}, base), {
    budgetMs,
    settings,
    now,
    approvals: createApprovalStore(settings.ttlMs, now),
    available: (spec, transport, progress) => {
      if (life.covers(spec.name, transport) || !isEnabled(spec, transport, base.options)) {
        return new WebMcpError("ToolDisabled");
      }
      progress == null ? void 0 : progress(3);
      return life.disposed || !base.module.isReady(base.control) ? new WebMcpError("NotReady") : null;
    }
  });
}
var FOCUS_WINDOW_MS = 6e4;
function matchesUnfocused(spec, mode) {
  return mode === "all-writes" || mode === "consequential" && spec.consequential || mode === "destructive" && spec.destructive;
}
function isFocused(module2, control, now) {
  var _a;
  let state;
  try {
    state = (_a = module2.focusState) == null ? void 0 : _a.call(module2, control);
  } catch (e) {
    return false;
  }
  if (typeof state !== "object" || state === null) {
    return false;
  }
  const { focused, lastInteractionAt } = state;
  if (focused === true) {
    return true;
  }
  const visible = typeof document === "undefined" || document.visibilityState === "visible";
  return visible && typeof lastInteractionAt === "number" && now - lastInteractionAt >= 0 && now - lastInteractionAt <= FOCUS_WINDOW_MS;
}
async function runPreview(env, call, context) {
  const { module: module2, control } = env;
  const exporting = call.spec.mutability === "ExternalExport";
  if (exporting && module2.preview === void 0) {
    return { state: "", changeSet: { affectedCount: 0, changes: [] } };
  }
  const state = exporting ? "" : module2.stateHash(control);
  const preview = module2.preview;
  const value = await runWithBudget((signal) => preview(toolContext(module2, control, signal, { fields: env.fields, context }, env.budgetMs), call.spec.name, call.args), env.budgetMs, call.caller);
  return checkChangeSet(value) ? { state, changeSet: value } : { step: 9, outcome: "failed", error: new WebMcpError("ExecutionFailed") };
}
async function bindingOf(env, call, context, preview) {
  var _a;
  const { affectedCount, changes, expectedBaseStateHash } = preview.changeSet;
  return {
    userId: context.userId,
    tenantId: context.tenantId,
    sessionRef: env.session.sessionRef,
    transport: call.transport,
    tool: call.spec.name,
    argsHash: call.argsHash,
    previewDigest: await hashArgs({ affectedCount, changes, expectedBaseStateHash }, env.salt),
    stateVersion: preview.state,
    affectedCount,
    policyVersion: await hashArgs([call.spec, [...env.fields], (_a = env.options.requireApproval) != null ? _a : [], env.settings.bulkThreshold], env.salt)
  };
}
async function recheckCommit(env, call, issued) {
  var _a;
  const unavailable = env.available(call.spec, call.transport);
  if (unavailable !== null) {
    return { step: 9, outcome: "rejected", error: unavailable };
  }
  const decision = await decideAccess(call.spec, call.args, env.access);
  call.progress.user = (_a = decision.context) != null ? _a : call.progress.user;
  if (!decision.allowed) {
    return { step: 9, outcome: "denied", error: decision.error, severity: decision.context === void 0 ? "critical" : void 0 };
  }
  const context = decision.context;
  const fresh2 = await runPreview(env, call, context);
  if ("error" in fresh2) {
    return fresh2;
  }
  const mismatch = compareBindings(issued, await bindingOf(env, call, context, fresh2));
  return mismatch === null ? context : { step: 9, outcome: "rejected", error: mismatch };
}
async function approveMutation(env, call) {
  const { module: module2, options } = env;
  const pending = { step: 9, outcome: "pending-approval", error: new WebMcpError("ApprovalRequired") };
  const confirm = needsConfirmation(call.spec, options) || matchesUnfocused(call.spec, env.settings.unfocused) && !isFocused(module2, env.control, env.now());
  if (call.spec.mutability !== "ExternalExport" && (module2.preview === void 0 || module2.stateHash === void 0)) {
    return confirm || call.spec.singleItem !== true ? pending : call.context;
  }
  const first = await runPreview(env, call, call.context);
  if ("error" in first) {
    return first;
  }
  const { affectedCount, changes } = first.changeSet;
  call.progress.affectedCount = affectedCount;
  if (!confirm && affectedCount <= env.settings.bulkThreshold) {
    return call.context;
  }
  const resume = call.progress.handOff;
  if (options.onApprove === void 0 && call.transport !== "webmcp" && resume !== void 0) {
    const { userId, tenantId } = call.context;
    const handed = env.approvals.take(resume, {
      userId,
      tenantId,
      sessionRef: env.session.sessionRef,
      transport: call.transport,
      tool: call.spec.name
    });
    if (handed instanceof WebMcpError) {
      return { step: 9, outcome: "rejected", error: handed, severity: "critical" };
    }
    call.progress.approvalId = resume;
    return recheckCommit(env, call, handed);
  }
  if (options.onApprove === void 0 && call.transport === "webmcp") {
    return pending;
  }
  const { approvalId, expiresAt } = env.approvals.issue(await bindingOf(env, call, call.context, first), env.session.signal);
  call.progress.approvalId = approvalId;
  const masked = maskData(changes, env.fields, maskOptions(call.transport, options, module2));
  const request = Object.freeze({
    approvalId,
    tool: call.spec.name,
    controlId: options.name,
    controlType: module2.controlType,
    transport: call.transport,
    affectedCount,
    changes: Object.freeze(masked),
    expiresAt
  });
  if (options.onApprove === void 0) {
    return __spreadProps(__spreadValues({}, pending), { pendingApproval: request });
  }
  const wait = await awaitApproval(options.onApprove, request, env.settings.ttlMs, call.caller);
  const issued = env.approvals.take(approvalId);
  if (wait !== "approved") {
    const [outcome, code] = { denied: ["denied", "ApprovalDenied"], expired: ["rejected", "ApprovalExpired"], cancelled: ["cancelled", "Cancelled"] }[`${wait}`];
    return { step: 9, outcome, error: new WebMcpError(code) };
  }
  return issued instanceof WebMcpError ? { step: 9, outcome: "rejected", error: issued } : recheckCommit(env, call, issued);
}
function shapeResult(raw, input) {
  const masked = maskData(raw, input.fields, input.mask);
  const holder = typeof masked === "object" && masked !== null && !Array.isArray(masked) ? masked : null;
  const list2 = Array.isArray(masked) ? masked : holder === null ? void 0 : new Map(Object.entries(holder)).get(input.field);
  let content;
  if (Array.isArray(list2)) {
    const page2 = capResult(list2, input.limiter.limits, input.offset);
    content = __spreadValues(__spreadProps(__spreadValues({}, holder != null ? holder : {}), {
      [holder === null ? "items" : input.field]: page2.items,
      truncated: page2.truncated,
      total: page2.total
    }), page2.nextOffset === void 0 ? {} : { nextCursor: input.cursors.issue(input.key, page2.nextOffset) });
  } else {
    content = holder != null ? holder : { value: masked };
    if (new TextEncoder().encode(JSON.stringify(content)).length > input.limiter.limits.resultBytes) {
      return { step: 10, outcome: "failed", error: new WebMcpError("PayloadTooLarge") };
    }
  }
  return { content: [{ type: "text", text: JSON.stringify(content) }], structuredContent: content, isError: false };
}
function itemCount(outcome, spec) {
  var _a, _b, _c;
  return (_c = (_b = outcome.structuredContent) == null ? void 0 : _b[(_a = spec == null ? void 0 : spec.resultItemsField) != null ? _a : "items"]) == null ? void 0 : _c.length;
}
function checkDuplicate(duplicates, session, call, progress) {
  const key2 = progress.operationKey;
  if (key2 === void 0) {
    return null;
  }
  const found = duplicates.find(key2, __spreadValues({ sessionRef: session.sessionRef }, call));
  if (found instanceof WebMcpError || found === void 0 && progress.slotless === true) {
    return { step: 9, outcome: "rejected", error: found != null ? found : new WebMcpError("Busy") };
  }
  return found != null ? found : null;
}
async function prepareMutation(env, duplicates, call) {
  const binding = { tool: call.spec.name, transport: call.transport, argsHash: call.argsHash };
  const duplicate = checkDuplicate(duplicates, env.session, binding, call.progress);
  if (duplicate !== null) {
    return duplicate;
  }
  const approved = await approveMutation(env, call);
  const key2 = call.progress.operationKey;
  if (!("error" in approved) && key2 !== void 0) {
    call.progress.settle = duplicates.record(key2, __spreadValues({ sessionRef: env.session.sessionRef }, binding), env.session.signal);
  }
  return approved;
}
function approveCall(env, duplicates, call) {
  const locked = lockFailure(env.module, env.control, call.spec, call.args, call.progress);
  if (locked !== null) {
    return Promise.resolve(locked);
  }
  call.progress.step = 9;
  return call.spec.mutability === "DataMutation" ? prepareMutation(env, duplicates, call) : approveMutation(env, call);
}
async function runWithCheckpoint(env, invoke, track) {
  const { module: module2, control } = env;
  if (module2.checkpoint === void 0 || module2.restore === void 0) {
    return invoke(track);
  }
  const restore2 = async (saved2) => module2.restore(control, saved2);
  let saved;
  try {
    saved = await module2.checkpoint(control);
  } catch (e) {
    throw new WebMcpError("ExecutionFailed");
  }
  const handler = { done: false };
  try {
    return await invoke((execution, settled) => {
      handler.settled = settled;
      settled.then(() => {
        handler.done = true;
      }, () => {
        handler.done = true;
      });
      track(execution, settled);
    });
  } catch (error) {
    if (!handler.done) {
      const noop = () => void 0;
      const settled = handler.settled;
      env.progress.hold = settled.then(noop, noop).then(() => restore2(saved)).then(noop, env.onLateFailure);
    } else {
      await restore2(saved).catch(() => {
        throw new WebMcpError("CompensationFailed");
      });
    }
    throw error;
  }
}
var TRANSPORTS = ["webmcp", "ai-sdk", "mcp"];
function checkScope(scope, known) {
  const given = new Map(typeof scope === "object" && scope !== null ? Object.entries(scope) : []);
  const transport = given.get("transport");
  const tools = given.get("tools");
  if (given.size !== 1 || given.has("transport") && !TRANSPORTS.includes(transport)) {
    throw new TypeError("ej2-webmcp: bad kill switch scope.");
  }
  if (given.has("tools")) {
    if (known === void 0 || !Array.isArray(tools) || tools.length === 0) {
      throw new TypeError("ej2-webmcp: bad kill switch scope.");
    }
    const unknown = tools.find((name) => typeof name !== "string" || !known(name));
    if (unknown !== void 0) {
      throw new TypeError(`ej2-webmcp: no tool ${String(unknown)}.`);
    }
  }
  return { transport, tools };
}
function createLifecycle(now, onDispose, known, page2) {
  const active = /* @__PURE__ */ new Map();
  const flags = { disposed: false, disabled: false, calls: 0 };
  const transports = /* @__PURE__ */ new Set();
  const tools = /* @__PURE__ */ new Set();
  const covers = (tool, transport) => flags.disabled || transports.has(transport) || tools.has(tool) || (page2 == null ? void 0 : page2.covers(transport)) === true;
  const abortRunning = (scoped) => {
    for (const run of active.values()) {
      if (!scoped || covers(run.call.tool, run.call.transport)) {
        run.execution.abort("cancelled");
      }
    }
  };
  const toggle = (on, scope) => {
    const checked = scope === void 0 ? void 0 : checkScope(scope, known);
    if (checked === void 0) {
      flags.disabled = on;
    } else if (checked.transport !== void 0) {
      transports[on ? "add" : "delete"](checked.transport);
    } else {
      checked.tools.forEach((tool) => tools[on ? "add" : "delete"](tool));
    }
    if (on) {
      abortRunning(true);
    }
  };
  const stopListening = page2 == null ? void 0 : page2.listen(() => abortRunning(true));
  const dispose = () => {
    var _a;
    if (!flags.disposed) {
      flags.disposed = true;
      (_a = flags.unsubscribe) == null ? void 0 : _a.call(flags);
      stopListening == null ? void 0 : stopListening();
      abortRunning(false);
      onDispose();
    }
  };
  const begin = (tool, transport) => {
    flags.calls += 1;
    const callId = `c${flags.calls}`;
    return {
      track: (execution, settled) => {
        const call = Object.freeze({ callId, tool, transport, startedAt: now(), abandoned: false });
        active.set(callId, { call, execution });
        settled.then(() => active.delete(callId), () => active.delete(callId));
      },
      abandon: () => {
        const run = active.get(callId);
        if (run !== void 0) {
          active.set(callId, __spreadProps(__spreadValues({}, run), { call: Object.freeze(__spreadProps(__spreadValues({}, run.call), { abandoned: true })) }));
        }
      }
    };
  };
  return {
    get disposed() {
      return flags.disposed;
    },
    covers,
    watch: (subscribe) => {
      flags.unsubscribe = subscribe == null ? void 0 : subscribe(dispose);
    },
    begin,
    getActiveCalls: () => [...active.values()].map((run) => run.call),
    dispose,
    disable: (scope) => toggle(true, scope),
    enable: (scope) => toggle(false, scope)
  };
}
function logOnce(message) {
  let logged = false;
  return () => {
    if (!logged) {
      logged = true;
      console.error(message);
    }
  };
}
function isLocked(module2, control, args) {
  var _a, _b;
  let locked;
  try {
    locked = new Set(((_b = (_a = module2.activeEditorTargets) == null ? void 0 : _a.call(module2, control)) != null ? _b : []).map(String));
  } catch (e) {
    return true;
  }
  const named = (value) => typeof value === "object" && value !== null ? Object.values(value).some(named) : locked.has(String(value));
  return locked.size > 0 && named(args);
}
function lockFailure(module2, control, spec, args, progress) {
  progress.step = 8;
  return spec.mutability === "DataMutation" && isLocked(module2, control, args) ? { step: 8, outcome: "rejected", error: new WebMcpError("ACTIVE_EDITOR_LOCK") } : null;
}
async function runHandlerStep(env, call) {
  var _a;
  const { module: module2, control, fields, limiter, cursors, life } = env;
  const { spec, transport, progress } = call;
  const key2 = { session: env.session, tool: spec.name, argsHash: progress.argsHash };
  const offset = call.cursor === void 0 ? 0 : cursors.take(call.cursor, key2);
  if (offset instanceof WebMcpError) {
    return { step: 5, outcome: "rejected", error: offset };
  }
  const mutation = spec.mutability === "DataMutation";
  const locked = lockFailure(module2, control, spec, call.args, progress);
  if (locked !== null) {
    return locked;
  }
  const run = life.begin(spec.name, transport);
  const invoke = (track) => invokeHandler(module2, control, spec.name, call.args, { fields, context: call.context }, limiter.limits.callBudgetMs, call.caller, track);
  let raw;
  try {
    raw = await (mutation ? runWithCheckpoint({ module: module2, control, progress, onLateFailure: env.onLateFailure }, invoke, run.track) : invoke(run.track));
  } catch (error) {
    run.abandon();
    throw error;
  }
  progress.step = 10;
  if (spec.outputSchema !== void 0 && validateArguments(raw, spec.outputSchema, true) !== null) {
    return { step: 10, outcome: "failed", error: new WebMcpError("ExecutionFailed") };
  }
  return shapeResult(raw, {
    fields,
    mask: maskOptions(transport, env.options, env.module, spec.rawDataRead),
    limiter,
    cursors,
    key: key2,
    offset,
    field: (_a = spec.resultItemsField) != null ? _a : "items"
  });
}
function failureResult(failure, name) {
  const result = toErrorResult(failure.error, name);
  return failure.pendingApproval === void 0 ? result : __spreadProps(__spreadValues({}, result), { pendingApproval: failure.pendingApproval });
}
function splitCursor(args, spec) {
  var _a;
  const given = new Map(Object.entries(args != null ? args : {}));
  if (Object.keys((_a = spec == null ? void 0 : spec.inputSchema.properties) != null ? _a : {}).includes("cursor")) {
    return [Object.fromEntries(given), void 0];
  }
  const cursor = given.get("cursor");
  given.delete("cursor");
  return [Object.fromEntries(given), cursor];
}
function withDefaults(services, options) {
  var _a, _b, _c, _d;
  return {
    session: (_a = services.session) != null ? _a : createSessionBinding(),
    limiter: (_b = services.limiter) != null ? _b : createLimiter(options.limits),
    audit: (_c = services.audit) != null ? _c : createAuditEmitter({ onAudit: options.onAudit }),
    now: (_d = services.now) != null ? _d : Date.now
  };
}
function validateRegistration(module2, control, options) {
  rejectIssues(validateControlModule(module2));
  const catalog = module2.catalog(control);
  const handlerNames = new Set(Object.keys(module2.handlers));
  rejectIssues([
    ...validateToolSpecs(catalog, options.name),
    ...catalog.filter((spec) => !handlerNames.has(spec.name)).map((spec) => ({ path: `handlers.${spec.name}`, message: "missing" })),
    ...validatePublicTools(catalog, options)
  ]);
  return catalog;
}
function createProvider(module2, control, options, services = {}) {
  const catalog = validateRegistration(module2, control, options);
  const byName = new Map(catalog.map((spec) => [`${options.name}_${spec.name}`, spec]));
  const fields = resolveFieldPolicy(module2.fieldSchema(control), options.fields);
  const { session, limiter, audit, now } = withDefaults(services, options);
  const access = __spreadProps(__spreadValues({}, options), { session });
  const cursors = createCursorStore(now);
  const salt = createAuditSalt();
  const duplicates = createDuplicateStore(now);
  const life = createLifecycle(now, duplicates.clear, (tool) => byName.has(`${options.name}_${tool}`), services.pageSwitches);
  const approvalEnv = createApprovalEnv({ module: module2, control, fields, options, access, session, salt }, limiter.limits.callBudgetMs, life, now);
  const handlerEnv = { module: module2, control, fields, options, session, limiter, cursors, life, onLateFailure: logOnce("ej2-webmcp: a checkpoint could not be restored after a cancelled call.") };
  life.watch(module2.subscribe === void 0 ? void 0 : (dispose) => module2.subscribe(control, module2.events.destroyed, dispose));
  const getToolDeclarations = (transport = "webmcp") => declarations(byName, transport, options, module2.controlType);
  const runSteps = async (spec, args, transport, progress, caller, cursor) => {
    var _a, _b, _c, _d;
    progress.step = 2;
    const unavailable = approvalEnv.available(spec, transport, (step) => {
      progress.step = step;
    });
    if (unavailable !== null) {
      return { step: unavailable.errorName === "ToolDisabled" ? 2 : 3, outcome: "rejected", error: unavailable };
    }
    progress.step = 4;
    const early = admitAndCheck(spec, args, {
      limiter,
      fields,
      session,
      controlId: options.name,
      progress,
      operationKey: spec.mutability === "DataMutation" ? progress.operationKey : void 0,
      recorded: (key2) => progress.slotless = duplicates.has(key2, session.sessionRef),
      mask: maskOptions(transport, options, module2)
    });
    if (early !== null) {
      return early;
    }
    progress.step = 7;
    const decision = await decideAccess(spec, args, access);
    progress.user = (_a = decision.context) != null ? _a : null;
    if (!decision.allowed) {
      (_b = decision.missing) == null ? void 0 : _b.forEach((p) => progress.targets.add(`permission:${p}`));
      return { step: 7, outcome: "denied", error: decision.error };
    }
    if (!await hookAllows(options.onToolCall, Object.freeze({ tool: spec.name, transport, userId: (_d = (_c = progress.user) == null ? void 0 : _c.userId) != null ? _d : null }))) {
      return { step: 7, outcome: "cancelled", error: new WebMcpError("Cancelled") };
    }
    let context = decision.context;
    if (isApproved(spec)) {
      progress.step = 9;
      const approved = await approveCall(approvalEnv, duplicates, {
        spec,
        args,
        transport,
        caller,
        argsHash: progress.argsHash,
        context,
        progress
      });
      if (!("userId" in approved)) {
        return approved;
      }
      context = approved;
    }
    return runHandlerStep(handlerEnv, { spec, args, transport, caller, cursor, context, progress });
  };
  const executeTool = async (name, args, call) => {
    var _a, _b, _c, _d, _e, _f;
    const started = now();
    const spec = byName.get(name);
    const progress = {
      step: 1,
      user: null,
      operationKey: call.operationKey,
      targets: /* @__PURE__ */ new Set(),
      handOff: call.approvalId
    };
    const [toolArgs, cursor] = splitCursor(args, spec);
    let outcome;
    try {
      if (spec === void 0) {
        const unknownError = (_a = limiter.admitUnknownTool(session.sessionRef)) != null ? _a : new WebMcpError("UnknownTool");
        outcome = { step: 1, outcome: "rejected", error: unknownError };
      } else {
        progress.argsHash = await hashArgs(toolArgs, salt);
        outcome = ((_b = call.signal) == null ? void 0 : _b.aborted) === true ? { step: 8, outcome: "cancelled", error: new WebMcpError("Cancelled") } : await runSteps(spec, toolArgs, call.transport, progress, call.signal, cursor);
      }
    } catch (error) {
      const known = isWebMcpError(error) ? new WebMcpError(error.errorName, maskDetected(error.message)) : new WebMcpError("ExecutionFailed");
      const step = progress.argsHash === void 0 && spec !== void 0 ? 4 : progress.step;
      outcome = { step, outcome: known.errorName === "Cancelled" ? "cancelled" : "failed", error: known };
    } finally {
      const release = progress.release;
      if (progress.hold === void 0) {
        release == null ? void 0 : release();
      } else {
        progress.hold.then(release);
      }
    }
    (_c = progress.settle) == null ? void 0 : _c.call(progress, outcome);
    const failure = "error" in outcome ? outcome : void 0;
    audit.emit(terminalEvent({
      transport: call.transport,
      failure,
      requested: name,
      tool: spec == null ? void 0 : spec.name,
      controlId: options.name,
      // A call refused before step 7 never resolves the context; it names the session's known user instead.
      controlType: module2.controlType,
      sessionRef: session.sessionRef,
      user: (_e = progress.user) != null ? _e : failure !== void 0 && failure.step < 7 ? (_d = session.user) != null ? _d : null : null,
      argsHash: progress.argsHash,
      approvalId: progress.approvalId,
      targets: progress.targets,
      affectedCount: (_f = progress.affectedCount) != null ? _f : failure === void 0 ? itemCount(outcome, spec) : void 0,
      operationKey: (spec == null ? void 0 : spec.mutability) === "DataMutation" && checkOperationKey(call.operationKey) === null ? call.operationKey : void 0,
      durationMs: Math.max(0, now() - started)
    }));
    return failure === void 0 ? outcome : failureResult(failure, name);
  };
  const getContextSnapshot = async () => {
    const _a = module2.snapshot(control, __spreadProps(__spreadValues({}, SNAPSHOT_LIMITS), {
      fields,
      allowRawDataRead: options.allowRawDataRead === true
    })), { controlId, controlType, estimatedTokens } = _a, rest = __objRest(_a, ["controlId", "controlType", "estimatedTokens"]);
    return __spreadProps(__spreadValues({}, maskData(rest, fields, maskOptions("webmcp", options, module2))), { controlId, controlType, estimatedTokens });
  };
  return __spreadProps(__spreadValues({
    contractVersion: CONTRACT_VERSION,
    controlId: options.name,
    controlType: module2.controlType,
    getToolDeclarations: (transport = "webmcp") => getToolDeclarations(transport).filter((d) => !life.covers(d.name.slice(options.name.length + 1), transport)),
    executeTool,
    getContextSnapshot
  }, checkpoints(module2, control)), {
    getActiveCalls: life.getActiveCalls,
    dispose: life.dispose,
    disable: life.disable,
    enable: life.enable
  });
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/detection.js
var QUEUE_SIZE = 1e3;
var RESERVED = 200;
var COOLDOWN_MS = 6e5;
var PROBE_MS = 12e4;
var HISTORY_MS = 3e5;
function isRefused(event) {
  return event.outcome === "denied" && event.errorCode !== "ApprovalRequired" && event.errorCode !== "ApprovalDenied";
}
function isDenial(event) {
  return isRefused(event) || event.errorCode === "FieldNotAllowed" || event.errorCode === "READ_ONLY_FIELD";
}
var RULES = [
  { rule: "repeated-denials", severity: "High", windowMs: 12e4, count: 10, match: (e) => isRefused(e) },
  { rule: "restricted-field-access", severity: "High", windowMs: 3e5, count: 3, match: (e) => e.errorCode === "FieldNotAllowed" },
  { rule: "rate-limit-hits", severity: "Medium", windowMs: 3e5, count: 3, match: (e) => e.errorCode === "RateLimited" },
  { rule: "fuzzing", severity: "Medium", windowMs: 12e4, count: 15, match: (e) => e.errorCode === "InvalidArgument" }
];
function distinct(events, pick) {
  return Object.freeze([...new Set(events.flatMap(pick))]);
}
function buildAlert(rule, severity, events) {
  const first = events[0];
  const last = events[events.length - 1];
  return Object.freeze(__spreadProps(__spreadValues(__spreadValues({
    alertVersion: 1,
    alertId: crypto.randomUUID(),
    rule,
    severity,
    sessionRef: last.sessionRef
  }, last.userId === void 0 ? {} : { userId: last.userId }), last.tenantId === void 0 ? {} : { tenantId: last.tenantId }), {
    window: Object.freeze({ from: first.timestamp, to: last.timestamp }),
    counts: Object.freeze({ events: events.length }),
    toolsAttempted: distinct(events, (e) => e.tool === void 0 ? [] : [e.tool]),
    knownTargets: distinct(events, (e) => {
      var _a;
      return (_a = e.targets) != null ? _a : [];
    }),
    unknownTools: distinct(events, (e) => e.requestedName === void 0 ? [] : [e.requestedName]),
    dataExposed: false,
    recommendedAction: "review"
  }));
}
function createDetector(options = {}) {
  var _a, _b;
  const now = (_a = options.now) != null ? _a : Date.now;
  const queue = [];
  const history = /* @__PURE__ */ new Map();
  const fired = /* @__PURE__ */ new Map();
  const state = { scheduled: false };
  const sent = [];
  const historyMs = (_b = options.historyMs) != null ? _b : HISTORY_MS;
  const raise = (rule, severity, events) => {
    var _a2, _b2;
    const key2 = `${rule}|${events[events.length - 1].sessionRef}`;
    const t = now();
    if (t - ((_a2 = fired.get(key2)) != null ? _a2 : -Infinity) < COOLDOWN_MS) {
      return;
    }
    fired.set(key2, t);
    while (sent.length > 0 && t - sent[0] >= 6e4) {
      sent.shift();
    }
    if (sent.length >= ((_b2 = options.maxAlertsPerMinute) != null ? _b2 : 30)) {
      return;
    }
    sent.push(t);
    const alert = buildAlert(rule, severity, events);
    queueMicrotask(() => {
      var _a3;
      try {
        (_a3 = options.onSecurityAlert) == null ? void 0 : _a3.call(options, alert);
      } catch (e) {
      }
    });
  };
  const evaluate = (event) => {
    var _a2, _b2;
    const t = Date.parse(event.timestamp);
    const recent = ((_a2 = history.get(event.sessionRef)) != null ? _a2 : []).filter((e) => t - Date.parse(e.timestamp) < historyMs);
    recent.push(event);
    history.set(event.sessionRef, recent);
    for (const r of RULES) {
      const hits = recent.filter((e) => t - Date.parse(e.timestamp) < r.windowMs && r.match(e));
      if (r.match(event) && hits.length >= r.count) {
        raise(r.rule, r.severity, hits);
      }
    }
    const denial = recent.filter(isDenial).pop();
    if (event.errorCode === "UnknownTool" && denial !== void 0) {
      const since = Date.parse(denial.timestamp);
      const probes = recent.filter((e) => e.errorCode === "UnknownTool" && Date.parse(e.timestamp) >= since && Date.parse(e.timestamp) - since <= PROBE_MS);
      if (probes.length >= 3) {
        raise("probing-after-denial", "High", [denial, ...probes]);
      }
    }
    for (const custom of (_b2 = options.rules) != null ? _b2 : []) {
      try {
        const hit = custom(recent, event);
        if (hit) {
          raise(hit.rule, hit.severity, hit.events);
        }
      } catch (e) {
      }
    }
  };
  const drain = () => {
    state.scheduled = false;
    for (const event of queue.splice(0)) {
      try {
        evaluate(event);
      } catch (e) {
      }
    }
  };
  return {
    observe: (event) => {
      var _a2;
      const denial = isDenial(event);
      if (queue.length >= QUEUE_SIZE - (denial ? 0 : RESERVED)) {
        const oldest = queue.findIndex((e) => !isDenial(e));
        raise("detection-queue-overflow", "High", [event]);
        try {
          (_a2 = options.onOverflow) == null ? void 0 : _a2.call(options, event);
        } catch (e) {
        }
        if (oldest === -1) {
          return;
        }
        queue.splice(oldest, 1);
      }
      queue.push(event);
      if (!state.scheduled) {
        state.scheduled = true;
        setTimeout(drain, 0);
      }
    }
  };
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/registry.js
var PAGE_OPTIONS = ["onAudit", "limits", "onSecurityAlert", "detection", "detectionOptions"];
function jsonBytes(value) {
  return new TextEncoder().encode(JSON.stringify(value)).length;
}
function countedDeclarations(provider, transports) {
  var _a;
  const byName = /* @__PURE__ */ new Map();
  for (const transport of transports) {
    for (const declaration of provider.getToolDeclarations(transport)) {
      byName.set(declaration.name, (_a = byName.get(declaration.name)) != null ? _a : declaration);
    }
  }
  return [...byName.values()];
}
function limitError(counted, page2, limits) {
  const schemaTooLarge = counted.some((d) => jsonBytes(d.inputSchema) > limits.maxSchemaBytes || d.outputSchema !== void 0 && jsonBytes(d.outputSchema) > limits.maxSchemaBytes);
  if (schemaTooLarge) {
    return new WebMcpError("SchemaSizeExceeded");
  }
  if (page2.tools + counted.length > limits.maxTools) {
    return new WebMcpError("PageToolLimitExceeded");
  }
  return page2.bytes + jsonBytes(counted) > limits.maxCatalogBytes ? new WebMcpError("CatalogSizeExceeded") : null;
}
function notify(listeners) {
  listeners.forEach((listener) => {
    try {
      listener();
    } catch (e) {
    }
  });
}
function pageAudit(options, limiter) {
  const emitter = createAuditEmitter({ onAudit: options.onAudit });
  if (options.detection === false) {
    return emitter;
  }
  const detector = createDetector(__spreadProps(__spreadValues({}, options.detectionOptions), {
    onSecurityAlert: (alert) => {
      var _a;
      if (alert.severity === "High" && alert.rule !== "detection-queue-overflow") {
        limiter.throttle(alert.sessionRef);
      }
      return (_a = options.onSecurityAlert) == null ? void 0 : _a.call(options, alert);
    },
    onOverflow: (dropped) => emitter.emit({
      transport: dropped.transport,
      outcome: "failed",
      errorCode: "DetectionQueueOverflow",
      sessionRef: dropped.sessionRef,
      durationMs: 0,
      severityHint: "high"
    })
  }));
  return {
    emit: (input) => {
      const event = emitter.emit(input);
      detector.observe(event);
      return event;
    }
  };
}
function createToolRegistry(options = {}) {
  const session = createSessionBinding(options);
  const limiter = createLimiter(options.limits);
  const audit = pageAudit(options, limiter);
  const registrations = /* @__PURE__ */ new Map();
  const routes = /* @__PURE__ */ new Map();
  let disposed = false;
  const off2 = { all: false, transports: /* @__PURE__ */ new Set(), listeners: /* @__PURE__ */ new Set() };
  const watchers = /* @__PURE__ */ new Set();
  const changed = () => notify(watchers);
  const pageSwitches = {
    covers: (transport) => off2.all || off2.transports.has(transport),
    listen: (onDisable) => {
      off2.listeners.add(onDisable);
      return () => off2.listeners.delete(onDisable);
    }
  };
  const register = (module2, control, own) => {
    var _a, _b;
    const given = own.rolePermissions === void 0 && options.rolePermissions !== void 0 ? __spreadProps(__spreadValues({}, own), { rolePermissions: options.rolePermissions }) : own;
    const pageOption = PAGE_OPTIONS.find((option) => option in given);
    if (disposed || pageOption !== void 0) {
      throw new TypeError(disposed ? "ej2-webmcp: registry disposed." : `ej2-webmcp: ${pageOption} belongs on the registry.`);
    }
    if (registrations.has(given.name)) {
      throw new TypeError(`ej2-webmcp: ${given.name} is taken.`);
    }
    if (registrations.size >= limiter.limits.maxControls) {
      throw new WebMcpError("PageControlLimitExceeded");
    }
    const view = { counted: false };
    const provider = createProvider(module2, control, given, {
      session,
      limiter,
      audit,
      pageSwitches: { covers: (t) => view.counted && pageSwitches.covers(t), listen: pageSwitches.listen }
    });
    const counted = countedDeclarations(provider, (_a = given.transports) != null ? _a : ["webmcp"]);
    view.counted = true;
    const taken2 = counted.find((d) => routes.has(d.name));
    const page2 = { tools: routes.size, bytes: 0 };
    registrations.forEach((r) => {
      page2.bytes += r.bytes;
    });
    const error = taken2 === void 0 ? limitError(counted, page2, limiter.limits) : new TypeError(`ej2-webmcp: ${taken2.name} is taken.`);
    if (error !== null) {
      provider.dispose();
      throw error;
    }
    const listener = {};
    const handle = {
      name: given.name,
      provider,
      disable: (scope) => {
        provider.disable(scope);
        changed();
      },
      enable: (scope) => {
        provider.enable(scope);
        changed();
      },
      dispose: () => {
        var _a2, _b2;
        if (((_a2 = registrations.get(given.name)) == null ? void 0 : _a2.handle) === handle) {
          registrations.delete(given.name);
          counted.forEach((d) => routes.delete(d.name));
          (_b2 = listener.unsubscribe) == null ? void 0 : _b2.call(listener);
          provider.dispose();
          changed();
        }
      }
    };
    registrations.set(given.name, { handle, tools: counted.map((d) => d.name), bytes: jsonBytes(counted) });
    counted.forEach((d) => routes.set(d.name, provider));
    listener.unsubscribe = (_b = module2.subscribe) == null ? void 0 : _b.call(module2, control, module2.events.destroyed, handle.dispose);
    changed();
    return handle;
  };
  const executeTool = async (name, args, call) => {
    var _a;
    const provider = routes.get(name);
    if (provider !== void 0) {
      return provider.executeTool(name, args, call);
    }
    const error = (_a = limiter.admitUnknownTool(session.sessionRef)) != null ? _a : new WebMcpError("UnknownTool");
    audit.emit(__spreadValues({
      transport: call.transport,
      outcome: "rejected",
      errorCode: error.errorName,
      failedStep: 1,
      requestedName: String(name).slice(0, 128),
      sessionRef: session.sessionRef,
      durationMs: 0
    }, session.user ? __spreadValues({}, session.user) : {}));
    return toErrorResult(error, name);
  };
  const toggle = (on, scope) => {
    const transport = scope === void 0 ? void 0 : checkScope(scope).transport;
    if (transport === void 0) {
      off2.all = on;
    } else {
      off2.transports[on ? "add" : "delete"](transport);
    }
    if (on) {
      [...off2.listeners].forEach((onDisable) => onDisable());
    }
    changed();
  };
  return {
    register,
    executeTool,
    setContext: session.setContext,
    emitAudit: (input) => audit.emit(__spreadProps(__spreadValues({}, input), { sessionRef: session.sessionRef })),
    disable: (scope) => toggle(true, scope),
    enable: (scope) => toggle(false, scope),
    getToolDeclarations: (transport = "webmcp") => [...registrations.values()].flatMap((r) => r.handle.provider.getToolDeclarations(transport)),
    dispose: () => {
      if (!disposed) {
        disposed = true;
        [...registrations.values()].forEach((r) => r.handle.dispose());
        session.dispose();
      }
    },
    onChange: (listener) => {
      watchers.add(listener);
      return () => watchers.delete(listener);
    }
  };
}

// node_modules/@syncfusion/ej2-webmcp-core/dist/webmcp.js
var WEBMCP_COMPATIBILITY = Object.freeze({
  source: "https://github.com/webmachinelearning/webmcp",
  documentDate: "2026-11-24",
  retrieved: "2026-11-26",
  commit: "47e2b993ea9fd0599ffca3f58588eb3fd5f474f2",
  exposedTo: Object.freeze([])
});
var KNOWN_OPTIONS = ["exposedTo", "onTransportUnavailable", "verifyExposedTo"];
function modelContext() {
  var _a;
  const page2 = globalThis;
  const context = (_a = page2.document) == null ? void 0 : _a.modelContext;
  if (typeof (context == null ? void 0 : context.registerTool) !== "function") {
    return "api-missing";
  }
  if (page2.isSecureContext !== true) {
    return "insecure-context";
  }
  return page2.originAgentCluster === true ? context : "origin-isolation-unmet";
}
function connectWebMcp(registry2, options = {}) {
  var _a, _b, _c;
  const logged = /* @__PURE__ */ new Set();
  const report = (reason, tool) => {
    var _a2;
    if (!logged.has(reason)) {
      logged.add(reason);
      console.error(`ej2-webmcp: WebMCP ${reason}.`);
    }
    try {
      (_a2 = options.onTransportUnavailable) == null ? void 0 : _a2.call(options, Object.freeze(__spreadValues({ transport: "webmcp", reason }, tool === void 0 ? {} : { tool })));
    } catch (e) {
    }
  };
  Object.keys(options).filter((key2) => !KNOWN_OPTIONS.includes(key2)).forEach((key2) => console.warn(`ej2-webmcp: unknown option ${key2}${key2 === "exposeTo" ? "; use exposedTo" : ""}.`));
  const origins = ((_a = options.exposedTo) != null ? _a : []).filter((o) => typeof o === "string" && /^https?:\/\/[^/*\s]+$/.test(o));
  let exposedTo = [];
  if (((_b = options.exposedTo) != null ? _b : []).length > 0) {
    let verified = false;
    try {
      verified = ((_c = options.verifyExposedTo) == null ? void 0 : _c.call(options)) === true;
    } catch (e) {
    }
    if (verified && origins.length === options.exposedTo.length) {
      exposedTo = origins;
    } else {
      report("exposedTo-unsupported");
    }
  }
  const live = /* @__PURE__ */ new Map();
  const sync = () => {
    var _a2;
    const context = modelContext();
    if (typeof context === "string") {
      report(context);
    }
    const wanted = new Map(typeof context === "string" ? [] : registry2.getToolDeclarations("webmcp").map((d) => [d.name, d]));
    live.forEach((entry2, name) => {
      if (JSON.stringify(wanted.get(name)) !== entry2.key) {
        entry2.controller.abort();
        live.delete(name);
      }
    });
    const batch = [];
    wanted.forEach((d, name) => {
      if (!live.has(name)) {
        const controller = new AbortController();
        live.set(name, { key: JSON.stringify(d), controller });
        const tool = __spreadProps(__spreadValues({
          name,
          description: d.description,
          inputSchema: d.inputSchema
        }, d.outputSchema === void 0 ? {} : { outputSchema: d.outputSchema }), {
          annotations: {
            readOnlyHint: d.mutability === "ReadOnly",
            consequentialHint: d.consequential === true,
            untrustedContentHint: d.returnsUntrustedContent === true
          },
          execute: (args, call) => registry2.executeTool(name, args, { transport: "webmcp", signal: call.signal })
        });
        batch.push(Promise.resolve().then(() => context.registerTool(tool, {
          signal: controller.signal,
          exposedTo: [...exposedTo]
        })).catch(() => {
          if (!controller.signal.aborted) {
            controller.abort();
            live.delete(name);
            report("registration-failed", name);
          }
        }));
      }
    });
    if (batch.length > 0 && typeof context.waitForToolsUntil === "function") {
      try {
        (_a2 = context.waitForToolsUntil) == null ? void 0 : _a2.call(context, Promise.all(batch));
      } catch (e) {
      }
    }
  };
  const stop = registry2.onChange(sync);
  sync();
  return {
    dispose: () => {
      stop();
      live.forEach((entry2) => entry2.controller.abort());
      live.clear();
    }
  };
}

// node_modules/@syncfusion/ej2-webmcp/dist/webmcp.js
var REGISTER_KEYS = [
  "name",
  "transports",
  "enabledTools",
  "disabledTools",
  "readOnly",
  "allowRawDataRead",
  "revealPii",
  "detectPii",
  "fields",
  "onToolCall",
  "extraPermissions",
  "onAudit",
  "limits",
  "requireApproval",
  "context",
  "rolePermissions",
  "permissions",
  "deniedPermissions",
  "authorize",
  "publicTools",
  "allowPublicMutations",
  "callbackTimeoutMs",
  "onApprove",
  "approvalTtlMs",
  "bulkApprovalThreshold",
  "requireApprovalWhenUnfocused",
  "aiRegistry"
];
var PAGE_ONLY = ["exposedTo", "onTransportUnavailable", "sessionIdleMs", "sessionMaxMs", "mcpHost"];
var CONFIGURE_KEYS = [
  "onAudit",
  "limits",
  "onSecurityAlert",
  "detection",
  "sessionIdleMs",
  "sessionMaxMs",
  "exposedTo",
  "onTransportUnavailable",
  "aiRegistry",
  "mcpHost",
  "transports",
  "context",
  "rolePermissions",
  "permissions",
  "deniedPermissions",
  "onApprove",
  "requireApprovalWhenUnfocused",
  "discovery",
  "detectionOptions",
  "verifyExposedTo",
  "bulkJobs"
];
var FIXED = ["limits", "detection", "detectionOptions", "sessionIdleMs", "sessionMaxMs", "discovery", "bulkJobs"];
var CONNECTION = ["exposedTo", "verifyExposedTo"];
var DEFAULTS = ["transports", "context", "rolePermissions", "permissions", "onApprove", "requireApprovalWhenUnfocused"];
var modules = /* @__PURE__ */ new Map();
var registry;
var discoveryAddon;
var jobsAddon;
var jobs;
var connection;
var page = {};
var pendingContext;
var pendingSwitches = [];
var SHIPPED = [["grid", "Grid", "GridWebMcp"]];
function pageRegistry() {
  if (registry !== void 0) {
    return registry;
  }
  registry = createToolRegistry({
    limits: page.limits,
    detection: page.detection,
    detectionOptions: page.detectionOptions,
    sessionIdleMs: page.sessionIdleMs,
    sessionMaxMs: page.sessionMaxMs,
    onAudit: (event) => {
      var _a;
      return (_a = page.onAudit) == null ? void 0 : _a.call(page, event);
    },
    onSecurityAlert: (alert) => {
      var _a;
      return (_a = page.onSecurityAlert) == null ? void 0 : _a.call(page, alert);
    }
  });
  if (page.discovery) {
    if (discoveryAddon === void 0) {
      console.warn("ej2-webmcp: discovery needs WebMcp.Inject(DiscoveryWebMcp); tools stay eager.");
    } else {
      registry = discoveryAddon.wrap(registry, __spreadValues({
        context: page.context,
        rolePermissions: page.rolePermissions,
        permissions: page.permissions,
        deniedPermissions: page.deniedPermissions
      }, page.discovery === true ? {} : page.discovery));
    }
  }
  if (page.bulkJobs) {
    startJobs(registry);
  }
  if (pendingContext !== void 0) {
    registry.setContext(pendingContext);
    pendingContext = void 0;
  }
  for (const [off2, scope] of pendingSwitches) {
    if (off2) {
      registry.disable(scope);
    } else {
      registry.enable(scope);
    }
  }
  pendingSwitches = [];
  return registry;
}
function startJobs(reg) {
  if (jobsAddon === void 0) {
    console.warn("ej2-webmcp: bulkJobs needs WebMcp.Inject(BulkJobsWebMcp); bulk tools are not added.");
    return;
  }
  const _a = page.bulkJobs === true ? {} : page.bulkJobs, { onProgress } = _a, options = __objRest(_a, ["onProgress"]);
  const runner = jobsAddon.create(__spreadProps(__spreadValues({}, options), { audit: reg.emitAudit }));
  if (onProgress !== void 0) {
    runner.onProgress(onProgress);
  }
  jobs = { runner, maxItems: typeof options.maxItems === "number" && options.maxItems > 0 ? options.maxItems : 1e4 };
  const set = new Map(Object.entries(page));
  reg.register(runner.module, {}, __spreadProps(__spreadValues({}, Object.fromEntries(DEFAULTS.filter((k) => set.get(k) !== void 0).map((k) => [k, set.get(k)]))), { deniedPermissions: page.deniedPermissions, name: "page" }));
  connectPage(reg);
}
function callOptions(transport, options) {
  const given = options instanceof AbortSignal ? { signal: options } : options != null ? options : {};
  const picked = { transport };
  for (const key2 of ["signal", "approvalId", "operationKey"]) {
    if (given[`${key2}`] !== void 0) {
      Object.assign(picked, { [key2]: given[`${key2}`] });
    }
  }
  return picked;
}
function aiSdkView(provider, transport = "ai-sdk") {
  return {
    controlId: provider.controlId,
    controlType: provider.controlType,
    getToolDeclarations: () => provider.getToolDeclarations(transport),
    executeTool: (toolName, args, options) => provider.executeTool(toolName, args != null ? args : {}, callOptions(transport, options)),
    getContextSnapshot: (signal) => provider.getContextSnapshot(signal),
    captureCheckpoint: () => provider.captureCheckpoint(),
    restoreCheckpoint: (checkpoint2) => provider.restoreCheckpoint(checkpoint2)
  };
}
function connectAiSdk(handle, own, options) {
  var _a;
  const target = own != null ? own : page.aiRegistry;
  if (target === void 0) {
    console.warn("ej2-webmcp: the ai-sdk transport needs an aiRegistry (WebMcp.configure or register); its tools are offered on the other transports only.");
    (_a = page.onTransportUnavailable) == null ? void 0 : _a.call(page, { transport: "ai-sdk", reason: "ai-core-missing" });
    return () => void 0;
  }
  if (typeof (target == null ? void 0 : target.registerControl) !== "function") {
    throw new TypeError("ej2-webmcp: aiRegistry needs a registerControl function.");
  }
  const view = aiSdkView(handle.provider);
  view.webMcpPolicyApplied = true;
  const undo = target.registerControl(view, {
    instanceName: options.name,
    enableWebMcp: false,
    allowRawDataRead: options.allowRawDataRead === true,
    allowedTools: view.getToolDeclarations().map((d) => d.name),
    policyApplied: true
  });
  return typeof undo === "function" ? undo : () => void 0;
}
function connectMcp(handle) {
  var _a;
  const host = page.mcpHost;
  if (typeof (host == null ? void 0 : host.registerControl) !== "function") {
    console.warn("ej2-webmcp: the mcp transport needs an mcpHost (WebMcp.configure); its tools are offered on the other transports only.");
    (_a = page.onTransportUnavailable) == null ? void 0 : _a.call(page, { transport: "mcp", reason: "host-missing" });
    return () => void 0;
  }
  const undo = host.registerControl(aiSdkView(handle.provider, "mcp"));
  return typeof undo === "function" ? undo : () => void 0;
}
function connectPage(pageReg) {
  connection = connection != null ? connection : connectWebMcp(pageReg, {
    exposedTo: page.exposedTo,
    verifyExposedTo: page.verifyExposedTo,
    onTransportUnavailable: (info) => {
      var _a;
      return (_a = page.onTransportUnavailable) == null ? void 0 : _a.call(page, info);
    }
  });
}
function moduleIssues(module2) {
  const issues = validateControlModule(module2);
  if (typeof module2 === "object" && module2 !== null) {
    const name = module2.ej2ModuleName;
    if (typeof name !== "string" || name.length === 0) {
      issues.push({ path: "ej2ModuleName", message: "empty" });
    }
  }
  return issues;
}
function conflict(held, module2) {
  for (const other of held) {
    if (other !== module2 && other.controlType === module2.controlType) {
      return `controlType '${module2.controlType}' is taken by module '${other.controlType}'`;
    }
    if (other !== module2 && other.ej2ModuleName === module2.ej2ModuleName) {
      return `ej2ModuleName '${module2.ej2ModuleName}' is taken by module '${other.controlType}'`;
    }
  }
  return void 0;
}
function reports(element, name, instance) {
  try {
    return (0, import_ej2_base.getComponent)(element, name) === instance;
  } catch (e) {
    return false;
  }
}
function findModule(instance) {
  const element = typeof instance === "object" && instance !== null ? instance.element : void 0;
  if (!(element instanceof HTMLElement) || !Array.isArray(element.ej2_instances)) {
    return "not-a-control";
  }
  for (const module2 of modules.values()) {
    if (reports(element, module2.ej2ModuleName, instance)) {
      return module2;
    }
  }
  return void 0;
}
function resolveModule(instance) {
  const found = findModule(instance);
  if (found === "not-a-control") {
    console.error("ej2-webmcp: register() needs an EJ2 control instance.");
    return void 0;
  }
  if (found !== void 0) {
    return found;
  }
  const element = instance.element;
  const shipped = SHIPPED.find((entry2) => reports(element, entry2[0], instance));
  console.error(shipped !== void 0 ? `ej2-webmcp: no module is injected for this ${shipped[1]} control. Call WebMcp.Inject(${shipped[2]}) first.` : "ej2-webmcp: no module is injected for this control. Call WebMcp.Inject(<Control>WebMcp) for this control first.");
  return void 0;
}
function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  [...a].forEach((charA, i) => {
    const next = [i + 1];
    [...b].forEach((charB, j) => {
      next.push(Math.min(row.at(j + 1) + 1, next.at(j) + 1, row.at(j) + (charA === charB ? 0 : 1)));
    });
    row = next;
  });
  return row.at(-1);
}
function warnUnknown(options, known) {
  for (const key2 of Object.keys(options).filter((k) => !known.includes(k))) {
    const scored = known.map((k) => [k, k.toLowerCase() === key2.toLowerCase() ? 0 : distance(k, key2)]);
    const best = scored.filter((s) => s[1] <= 2).sort((x, y) => x[1] - y[1])[0];
    console.warn(best === void 0 ? `ej2-webmcp: unknown option ${key2}.` : `ej2-webmcp: unknown option ${key2}; did you mean ${best[0]}?`);
  }
}
var WebMcp = class {
  /**
   * Adds control modules to the page, like EJ2's `Grid.Inject(Page, Sort)`. The same module again is a no-op.
   * Every module of the call is checked first; when one is invalid or conflicts, none is added.
   * Injecting registers nothing: a module costs nothing until an instance of its control is registered.
   * @param {...Ej2ControlModule<C>} moduleList - The control modules, for example `GridWebMcp`, or the `DiscoveryWebMcp` add-on.
   * @returns {void}
   */
  static Inject(...moduleList) {
    const accepted = new Map(modules);
    for (const module2 of moduleList) {
      if ((module2 == null ? void 0 : module2.ej2Addon) === "bulkJobs") {
        jobsAddon = module2;
        continue;
      }
      if ((module2 == null ? void 0 : module2.ej2Addon) === "discovery") {
        discoveryAddon = module2;
        continue;
      }
      const issues = moduleIssues(module2);
      if (issues.length > 0) {
        const label = issues[0].path === "module" ? "module" : `module '${String(module2.controlType)}'`;
        throw new TypeError(`ej2-webmcp: ${label} is invalid: ${issues.map((i) => `${i.path} ${i.message}`).join(", ")}.`);
      }
      const taken2 = conflict(accepted.values(), module2);
      if (taken2 !== void 0) {
        throw new TypeError(`ej2-webmcp: ${taken2}.`);
      }
      accepted.set(module2.controlType, module2);
    }
    accepted.forEach((module2, controlType) => modules.set(controlType, module2));
  }
  /**
   * Sets page options and defaults for later registrations. Calls merge: a later call changes only the keys it passes.
   * `limits`, `detection`, `detectionOptions`, `sessionIdleMs`, `sessionMaxMs` and `discovery` apply when the page registry
   * is created, `exposedTo` and `verifyExposedTo` when the WebMCP connection is made; afterwards they warn.
   * @param {ConfigureOptions} options - The page options.
   * @returns {void}
   */
  static configure(options) {
    if (typeof options !== "object" || options === null) {
      throw new TypeError("ej2-webmcp: configure() needs an options object.");
    }
    warnUnknown(options, CONFIGURE_KEYS);
    const known = Object.entries(options).filter((entry2) => CONFIGURE_KEYS.includes(entry2[0]));
    for (const [key2] of known) {
      if (registry !== void 0 && FIXED.includes(key2) || connection !== void 0 && CONNECTION.includes(key2)) {
        console.warn(`ej2-webmcp: ${key2} applies to a new page only; the running page keeps its value.`);
      }
    }
    page = __spreadValues(__spreadValues({}, page), Object.fromEntries(known));
  }
  /**
   * Tells whether a control can register now: a module is injected for it, and the module reports it rendered and not
   * destroyed. Logs nothing and registers nothing; framework bindings use it to wait for the control's `created` event.
   * @param {unknown} instance - The EJ2 control, for example a Grid.
   * @returns {boolean} True when `register` would reach the core.
   */
  static isReady(instance) {
    if ((instance == null ? void 0 : instance.isDestroyed) === true) {
      return false;
    }
    const found = findModule(instance);
    return typeof found === "object" && found.isReady(instance);
  }
  /**
   * Tells the page session that the signed-in user changed: the session rebinds when the identity changes.
   * Before the first registration it is kept, and applied when the page session is created.
   * @param {ExecutionContext} context - The new identity, from the app's own authentication.
   * @returns {void}
   */
  static setContext(context) {
    const userId = context == null ? void 0 : context.userId;
    if (typeof userId !== "string" || userId.length === 0) {
      throw new TypeError("ej2-webmcp: setContext() needs a context with a userId.");
    }
    if (registry === void 0) {
      pendingContext = context;
    } else {
      registry.setContext(context);
    }
  }
  /**
   * Page kill switch: every tool of every control, now and registered later, or one transport.
   * @param {{ transport: TransportKind }} scope - Optional: one transport only.
   * @param {TransportKind} scope.transport - The transport.
   * @returns {void}
   */
  static disable(scope) {
    if (registry === void 0) {
      pendingSwitches.push([true, scope]);
      return;
    }
    registry.disable(scope);
  }
  /**
   * Turns off the page switch of that scope; switches set on a handle stay on.
   * @param {{ transport: TransportKind }} scope - Optional: one transport only.
   * @param {TransportKind} scope.transport - The transport.
   * @returns {void}
   */
  static enable(scope) {
    if (registry === void 0) {
      pendingSwitches.push([false, scope]);
      return;
    }
    registry.enable(scope);
  }
  /**
   * Puts a rendered control's tools on the page, through the module injected for its type.
   * All-or-nothing: core errors (a taken name, page limits, an invalid catalog) are thrown and leave nothing behind.
   * @param {unknown} instance - The EJ2 control, for example a rendered Grid.
   * @param {RegisterOptions} options - At least `name`, the tool prefix (`<name>_<tool>`).
   * @returns {RegistrationHandle | undefined} The handle, or undefined when no module is injected for the control.
   */
  static register(instance, options) {
    var _a, _b, _c;
    const name = options == null ? void 0 : options.name;
    if (typeof name !== "string" || !/^[A-Za-z0-9_-]+$/.test(name)) {
      throw new TypeError("ej2-webmcp: register() needs a name of letters, digits, _ or -, for example { name: 'orders' }.");
    }
    warnUnknown(options, [...REGISTER_KEYS, ...PAGE_ONLY, "onSecurityAlert", "detection"]);
    const given = Object.entries(options).filter((entry2) => {
      if (PAGE_ONLY.includes(entry2[0])) {
        console.warn(`ej2-webmcp: ${entry2[0]} belongs on WebMcp.configure; ignored here.`);
      }
      return !PAGE_ONLY.includes(entry2[0]) && entry2[0] !== "aiRegistry";
    });
    if ((instance == null ? void 0 : instance.isDestroyed) === true) {
      console.error("ej2-webmcp: register() got a destroyed control.");
      return void 0;
    }
    const module2 = resolveModule(instance);
    if (module2 === void 0) {
      return void 0;
    }
    if (!module2.isReady(instance)) {
      console.error("ej2-webmcp: the control isn't rendered yet. Call WebMcp.register in or after its 'created' event.");
      return void 0;
    }
    const set = new Map(Object.entries(page));
    const defaults = DEFAULTS.filter((key2) => set.get(key2) !== void 0).map((key2) => [key2, set.get(key2)]);
    const merged = __spreadProps(__spreadValues(__spreadValues({}, Object.fromEntries(defaults)), Object.fromEntries(given)), { name });
    if (page.deniedPermissions !== void 0 || options.deniedPermissions !== void 0) {
      merged.deniedPermissions = [...(_a = page.deniedPermissions) != null ? _a : [], ...(_b = options.deniedPermissions) != null ? _b : []];
    }
    const pageReg = pageRegistry();
    const used = jobs === void 0 ? module2 : jobsAddon.extend(module2, jobs.runner, jobs.maxItems);
    const handle = pageReg.register(used, instance, merged);
    const transports = (_c = merged.transports) != null ? _c : ["webmcp"];
    let unregisterAi = () => void 0;
    if (transports.includes("ai-sdk")) {
      try {
        unregisterAi = connectAiSdk(handle, options.aiRegistry, merged);
      } catch (error) {
        handle.dispose();
        throw error;
      }
    }
    recordAccess(instance, {
      webmcp: transports.includes("webmcp"),
      allowRawDataRead: merged.allowRawDataRead === true,
      revealPii: merged.revealPii === true,
      detectPii: merged.detectPii === true
    });
    const unregisterMcp = transports.includes("mcp") ? connectMcp(handle) : () => void 0;
    if (transports.includes("webmcp")) {
      connectPage(pageReg);
    }
    const control = instance;
    const event = module2.events.destroyed;
    let disposed = false;
    const dispose = () => {
      if (disposed) {
        return;
      }
      disposed = true;
      unregisterAi();
      unregisterMcp();
      forgetAccess(instance);
      handle.dispose();
      if (control.isDestroyed !== true) {
        control.removeEventListener(event, dispose);
      }
    };
    control.addEventListener(event, dispose);
    return __spreadProps(__spreadValues({}, handle), { dispose });
  }
};

// node_modules/@syncfusion/ej2-webmcp/dist/diagram/catalog.js
var ID = { type: "string", minLength: 1, maxLength: 128 };
var IDS = { type: "array", items: ID, minItems: 1, maxItems: 500 };
var NUMBER = { type: "number", minimum: -1e6, maximum: 1e6 };
var POINT = { type: "object", additionalProperties: false, required: ["x", "y"], properties: { x: NUMBER, y: NUMBER } };
var SIZE = { type: "number", exclusiveMinimum: 0, maximum: 1e6 };
function viewTool(name, description, category, input, required, output) {
  return {
    name,
    description,
    mutability: "ViewStateMutation",
    access: "write",
    category,
    readOnly: false,
    consequential: false,
    destructive: false,
    idempotent: true,
    returnsUntrustedContent: false,
    rawDataRead: false,
    requiredPermissions: [`diagram.${category}.update`],
    inputSchema: { type: "object", additionalProperties: false, properties: input, required },
    outputSchema: { type: "object", additionalProperties: false, properties: output, required: Object.keys(output) }
  };
}
var DIAGRAM_VIEW_TOOLS = [
  viewTool("manageNodeSelection", "Selects Diagram nodes and connectors by id, selects all of them, or clears the selection.", "selection", {
    objectIds: IDS,
    selectMode: { type: "string", enum: ["single", "multiple", "all", "none"] },
    multipleSelection: { type: "boolean" }
  }, [], {
    selectedIds: { type: "array", items: { type: "string" } },
    selectionCount: { type: "integer" },
    notFound: { type: "array", items: { type: "string" } }
  }),
  viewTool("navigateAndZoomDiagram", "Zooms, pans, resets or fits the Diagram viewport, or brings an area of the Diagram into view.", "view", {
    action: { type: "string", enum: ["zoom", "pan", "reset", "fitToPage", "bringIntoView"] },
    zoomFactor: { type: "number", exclusiveMinimum: 0, maximum: 30 },
    horizontalOffset: NUMBER,
    verticalOffset: NUMBER,
    focusPoint: POINT,
    bounds: {
      type: "object",
      additionalProperties: false,
      required: ["x", "y", "width", "height"],
      properties: { x: NUMBER, y: NUMBER, width: SIZE, height: SIZE }
    }
  }, ["action"], { action: { type: "string" }, zoom: { type: "number" } })
];
var DIAGRAM_CONTENT_READ_TOOL = {
  name: "getDiagramData",
  description: "Returns the Diagram content as JSON, Mermaid text, or PNG, JPG or SVG image data.",
  mutability: "ReadOnly",
  access: "read",
  category: "read",
  readOnly: true,
  consequential: false,
  destructive: false,
  idempotent: true,
  returnsUntrustedContent: true,
  rawDataRead: true,
  requiredPermissions: ["diagram.content.read"],
  inputSchema: {
    type: "object",
    additionalProperties: false,
    required: ["format"],
    properties: { format: { type: "string", enum: ["json", "mermaid", "png", "jpg", "svg"] } }
  },
  outputSchema: {
    type: "object",
    additionalProperties: false,
    required: ["format", "mimeType", "content", "size"],
    properties: { format: { type: "string" }, mimeType: { type: "string" }, content: { type: "string" }, size: { type: "integer" } }
  }
};

// node_modules/@syncfusion/ej2-webmcp/dist/diagram/state.js
var USER_INTERACTION = 1 << 4;
function checkpoint(diagram) {
  var _a, _b;
  return { json: diagram.saveDiagram(), depth: ((_b = (_a = diagram.historyManager) == null ? void 0 : _a.undoStack) != null ? _b : []).length };
}
async function restore(diagram, saved) {
  var _a, _b, _c, _d;
  const { json, depth } = saved;
  const undoStack = (_b = (_a = diagram.historyManager) == null ? void 0 : _a.undoStack) != null ? _b : [];
  const redoStack = (_d = (_c = diagram.historyManager) == null ? void 0 : _c.redoStack) != null ? _d : [];
  const grew = undoStack.length > depth;
  for (let n = undoStack.length - depth; n > 0 && undoStack.length > depth; n--) {
    diagram.undo();
  }
  if (grew && undoStack.length <= depth) {
    redoStack.length = 0;
  } else {
    diagram.loadDiagram(json);
  }
}
function stateHash(diagram) {
  const text = JSON.stringify(JSON.parse(diagram.saveDiagram(), (key2, value) => key2 === "serializationSettings" || key2 === "constraints" ? void 0 : value));
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash = Math.imul(hash ^ text.charCodeAt(i), 16777619) >>> 0;
  }
  return `${text.length.toString(16)}-${hash.toString(16)}`;
}
function editable(diagram) {
  return (diagram.constraints & USER_INTERACTION) !== 0;
}

// node_modules/@syncfusion/ej2-webmcp/dist/diagram/schema.js
var TEXT = { type: "string", maxLength: 500 };
var ID2 = { type: "string", minLength: 1, maxLength: 128 };
var IDS2 = { type: "array", items: ID2, minItems: 1, maxItems: 500 };
var COORD = { type: "number", minimum: -1e6, maximum: 1e6 };
var SIZE2 = { type: "number", exclusiveMinimum: 0, maximum: 1e5 };
var COLOR = { type: "string", minLength: 1, maxLength: 32 };
var WIDTH = { type: "number", minimum: 0, maximum: 100 };
var STRING = { type: "string" };
var STRINGS = { type: "array", items: STRING };
var enumOf = (values) => ({ type: "string", enum: values.split(" ") });
var list = (items, maxItems) => ({ type: "array", items, maxItems });
var closed = (properties, required = []) => ({ type: "object", additionalProperties: false, properties, required });
var READ_ONLY = {
  annotation: 1 << 1,
  node: 1 << 23,
  connector: 1 << 14
};
function missing(ctx, what) {
  ctx.fail("InvalidArgument", `The Diagram has no such ${what}.`);
}
function taken(ctx, what) {
  ctx.fail("Conflict", `The Diagram already has this ${what}.`);
}
var defined = (value) => Object.fromEntries(Object.entries(value).filter(([, v]) => v !== void 0));
var FLAGS2 = {
  node: { drag: 1 << 2, resize: 1044480, delete: 1 << 6 },
  connector: { drag: 1 << 3, delete: 1 << 2 }
};
var FLAG_BY_KIND = /* @__PURE__ */ new Map([
  ["node.drag", FLAGS2.node.drag],
  ["node.resize", FLAGS2.node.resize],
  ["node.delete", FLAGS2.node.delete],
  ["connector.drag", FLAGS2.connector.drag],
  ["connector.delete", FLAGS2.connector.delete]
]);
function allowed(ctx, objects, action) {
  const connectors = new Set(ctx.control.connectors.map((c) => c.id));
  for (const o of objects) {
    const isConnector = connectors.has(o.id);
    const flag = FLAG_BY_KIND.get(`${isConnector ? "connector" : "node"}.${action}`);
    const bits = o.constraints;
    if (action === "delete" ? (bits & flag) === 0 : (bits & (isConnector ? READ_ONLY.connector : READ_ONLY.node)) !== 0 || flag !== void 0 && (bits & flag) === 0) {
      ctx.fail("Conflict", "The Diagram object does not allow this change.");
    }
  }
}
function keepSelection(diagram, objects, run) {
  const { nodes = [], connectors = [] } = diagram.selectedItems;
  const before = [...nodes, ...connectors].map((o) => o.id);
  diagram.clearSelection();
  diagram.select(objects, true);
  try {
    run();
  } finally {
    diagram.clearSelection();
    const kept = before.flatMap((id) => {
      var _a;
      return (_a = diagram.getObject(id)) != null ? _a : [];
    });
    if (kept.length > 0) {
      diagram.select(kept, true);
    }
  }
}
var IDENTIFIER = /(ids?|objects|targetLayer|rootNode)$/i;
function sanitize(ctx, value, key2 = "", tip = false) {
  if (typeof value === "string") {
    if (tip || key2 === "tooltip") {
      return value.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    return IDENTIFIER.test(key2) && /[<>]/.test(value) ? ctx.fail("InvalidArgument", "A Diagram id must not contain < or >.") : value;
  }
  if (Array.isArray(value)) {
    return value.map((v) => sanitize(ctx, v, key2, tip));
  }
  return typeof value === "object" && value !== null ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, sanitize(ctx, v, k, tip || k === "tooltip")])) : value;
}
var UNGROUPED = /* @__PURE__ */ new Set(["manageUndoRedo", "clearHistory", "loadDiagram"]);
function dataTool(name, description, permission, input, required, output, destructive = false) {
  return {
    name,
    description,
    mutability: "DataMutation",
    access: destructive ? "destructive" : "write",
    category: "data-change",
    readOnly: false,
    consequential: true,
    destructive,
    idempotent: false,
    returnsUntrustedContent: false,
    rawDataRead: false,
    requiresConfirmation: true,
    requiredPermissions: [permission],
    inputSchema: closed(input, required),
    outputSchema: closed(output, Object.keys(output))
  };
}
function writeTools(specs, plan3, unlocked = /* @__PURE__ */ new Set()) {
  const check = (ctx, tool, args) => {
    if (!unlocked.has(tool) && !editable(ctx.control)) {
      ctx.fail("Conflict", "The Diagram is read-only.");
    }
    return plan3(ctx, tool, sanitize(ctx, args));
  };
  return {
    handlers: Object.fromEntries(specs.map((spec) => [spec.name, async (ctx, args) => {
      const planned = check(ctx, spec.name, args);
      const grouped = !UNGROUPED.has(spec.name) && ctx.control.historyManager !== void 0;
      if (grouped) {
        ctx.control.startGroupAction();
      }
      try {
        planned.apply();
      } finally {
        if (grouped) {
          ctx.control.endGroupAction();
        }
      }
      ctx.control.dataBind();
      return planned.result;
    }])),
    preview: async (ctx, tool, args) => {
      const { changes } = check(ctx, tool, args);
      return { affectedCount: changes.length, changes, expectedBaseStateHash: stateHash(ctx.control) };
    }
  };
}
var MIME_TYPES = /* @__PURE__ */ new Map([
  ["json", "application/json"],
  ["mermaid", "text/markdown"],
  ["png", "image/png"],
  ["jpg", "image/jpeg"],
  ["svg", "image/svg+xml"]
]);
function serialize(ctx, format) {
  const diagram = ctx.control;
  if (format === "json") {
    return diagram.saveDiagram();
  }
  if (format === "mermaid") {
    return diagram.saveDiagramAsMermaid();
  }
  const options = { format: format === "jpg" ? "JPG" : format.toUpperCase(), mode: "Data", region: "Content" };
  const data = diagram.exportDiagram(options);
  const text = typeof data === "string" ? data : new XMLSerializer().serializeToString(data);
  return text.length > 0 ? text : ctx.fail("NotReady", "The Diagram cannot export images: inject PrintAndExport.");
}

// node_modules/@syncfusion/ej2-webmcp/dist/diagram/create.js
var NEW_ID = ID2;
var BASIC = "Rectangle Ellipse Hexagon Parallelogram Triangle Plus Star Pentagon Heptagon Octagon Trapezoid Decagon RightTriangle Cylinder Diamond Polygon";
var FLOW = "Terminator Process Decision Document PreDefinedProcess PaperTap DirectData SequentialData Sort MultiDocument Collate SummingJunction Or InternalStorage Extract ManualOperation Merge OffPageReference SequentialAccessStorage Annotation Annotation2 Data Card Delay Preparation Display ManualInput LoopLimit StoredData";
var UML_ACTIVITY = "Action Decision MergeNode InitialNode FinalNode ForkNode JoinNode TimeEvent AcceptingEvent SendSignal ReceiveSignal StructuredNode Note";
var DECORATORS = enumOf("Arrow None Diamond OpenArrow Circle Square Fletch OpenFetch IndentedArrow OutdentedArrow DoubleArrow");
var MULTIPLICITY = enumOf("One OneAndOnlyOne Many ZeroOrOne OneOrMany ZeroOrMany");
var key = (name) => name.toLowerCase().replace(/[\s_-]/g, "");
var STANDARD = new Map([
  ...BASIC.split(" ").map((s) => [key(s), ["Basic", s]]),
  ...FLOW.split(" ").map((s) => [key(s), ["Flow", s]]),
  ["circle", ["Basic", "Ellipse"]]
]);
var BPMN_EVENTS = /* @__PURE__ */ new Map([
  ["bpmnstart", "Start"],
  ["bpmnstartevent", "Start"],
  ["event", "Start"],
  ["bpmnend", "End"],
  ["bpmnendevent", "End"],
  ["bpmnintermediateevent", "Intermediate"]
]);
var BPMN_SHAPES = /* @__PURE__ */ new Map([
  ["activity", "Activity"],
  ["bpmnactivity", "Activity"],
  ["gateway", "Gateway"],
  ["bpmngateway", "Gateway"],
  ["bpmndecision", "Gateway"],
  ["message", "Message"],
  ["dataobject", "DataObject"],
  ["datasource", "DataSource"],
  ["bpmngroup", "Group"],
  ["textannotation", "TextAnnotation"]
]);
var UML_SHAPES = new Map([
  ...UML_ACTIVITY.split(" ").filter((s) => s !== "Decision").map((s) => [key(s), s]),
  ["umlaction", "Action"],
  ["umldecision", "Decision"]
]);
var SPECIALIZED = [
  ...BPMN_EVENTS.keys(),
  ...BPMN_SHAPES.keys(),
  ...UML_SHAPES.keys(),
  "entity",
  "erentity",
  "table",
  "umlclass",
  "class",
  "swimlane"
];
var NODE_INPUT = {
  nodeId: NEW_ID,
  label: TEXT,
  x: COORD,
  y: COORD,
  width: SIZE2,
  height: SIZE2,
  style: closed({ fill: COLOR, strokeColor: COLOR, strokeWidth: WIDTH, opacity: { type: "number", minimum: 0, maximum: 1 } }),
  tooltip: TEXT,
  parentId: ID2,
  swimlaneId: ID2,
  laneId: ID2
};
var LINE_INPUT = {
  connectorId: NEW_ID,
  sourceId: ID2,
  targetId: ID2,
  label: TEXT,
  lineType: enumOf("Straight Orthogonal Bezier"),
  lineColor: COLOR,
  lineWidth: WIDTH
};
var NAMED = closed({ name: TEXT, type: TEXT, scope: enumOf("Public Protected Private Package") }, ["name"]);
var NODE_OUTPUT = { nodeId: { type: "string" }, shapeType: { type: "string" }, shape: { type: "string" } };
var LINE_OUTPUT = {
  connectorId: { type: "string" },
  sourceId: { type: "string" },
  targetId: { type: "string" },
  shapeType: { type: "string" }
};
var createDataTool = (name, description, permission, input, required, output) => dataTool(name, description, permission, input, required, output);
var DIAGRAM_CREATE_TOOLS = [
  createDataTool("createDiagramNode", "Adds a Basic or Flow shape node to the Diagram, after approval; use createSpecializedDiagramNode for BPMN, ER, UML and swimlane nodes.", "diagram.nodes.create", __spreadProps(__spreadValues({}, NODE_INPUT), { shape: { type: "string", maxLength: 40 } }), ["nodeId"], NODE_OUTPUT),
  createDataTool("createSpecializedDiagramNode", "Adds a BPMN, ER entity, UML or swimlane node to the Diagram from structured fields, after approval; the result lists the swimlane lane ids.", "diagram.nodes.create", __spreadProps(__spreadValues({}, NODE_INPUT), {
    shape: { type: "string", enum: SPECIALIZED },
    eventType: enumOf("Start Intermediate End NonInterruptingStart NonInterruptingIntermediate ThrowingIntermediate"),
    trigger: enumOf("None Message Timer Escalation Link Error Compensation Signal Multiple Parallel Cancel Conditional Terminate"),
    gatewayType: enumOf("None Exclusive Inclusive Parallel Complex EventBased ExclusiveEventBased ParallelEventBased"),
    taskType: enumOf("None Service Receive Send InstantiatingReceive Manual BusinessRule User Script"),
    fields: list(closed({
      name: TEXT,
      dataType: { type: "string", maxLength: 40 },
      isPrimaryKey: { type: "boolean" },
      isForeignKey: { type: "boolean" }
    }, ["name"]), 100),
    // UML class members sit at the top level: the core accepts arguments nested at most five levels deep.
    attributes: list(NAMED, 100),
    methods: list(closed({
      name: TEXT,
      type: TEXT,
      scope: enumOf("Public Protected Private Package"),
      parameters: list(closed({ name: TEXT, type: TEXT }, ["name"]), 20)
    }, ["name"]), 100),
    lanes: list(closed({ id: NEW_ID, label: TEXT, height: SIZE2 }, ["id"]), 20),
    phases: list(closed({ id: NEW_ID, label: TEXT, offset: SIZE2 }, ["id"]), 20),
    orientation: enumOf("Horizontal Vertical")
  }), ["nodeId", "shape"], __spreadProps(__spreadValues({}, NODE_OUTPUT), { laneIds: { type: "array", items: { type: "string" } } })),
  createDataTool("createDiagramConnector", "Connects two Diagram nodes, after approval; BPMN, UML class and ER end nodes get the matching connector notation.", "diagram.connectors.create", __spreadProps(__spreadValues({}, LINE_INPUT), {
    startDecorator: DECORATORS,
    endDecorator: DECORATORS,
    tooltip: TEXT
  }), ["connectorId", "sourceId", "targetId"], LINE_OUTPUT),
  createDataTool("createSpecializedRelationship", "Adds an ER, UML class or BPMN relationship between two Diagram nodes, after approval.", "diagram.connectors.create", __spreadProps(__spreadValues({}, LINE_INPUT), {
    notation: enumOf("Er Uml Bpmn"),
    erRelationship: enumOf("Identifying NonIdentifying"),
    sourceMultiplicity: MULTIPLICITY,
    targetMultiplicity: MULTIPLICITY,
    umlRelationship: enumOf("Association Aggregation Composition Inheritance Dependency Realization"),
    associationType: enumOf("Default Directional BiDirectional"),
    bpmnFlow: enumOf("Sequence Message Association")
  }), ["sourceId", "targetId"], LINE_OUTPUT)
];
var fresh = (ctx, id) => ctx.control.getObject(id) === void 0 ? id : taken(ctx, "id");
var nodeOf = (ctx, id) => {
  const found = ctx.control.nodes.find((n) => n.id === id);
  return found != null ? found : missing(ctx, "node");
};
var annotations = (label) => typeof label === "string" ? [{ content: label }] : [];
var shapeFor = (ctx, tool, a) => {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
  const name = key(String((_a = a.shape) != null ? _a : "rectangle"));
  if (tool === "createDiagramNode") {
    const [type, shape] = (_b = STANDARD.get(name)) != null ? _b : missing(ctx, "Basic or Flow shape");
    return { type, shape };
  }
  const event = BPMN_EVENTS.get(name);
  if (event !== void 0) {
    return { type: "Bpmn", shape: "Event", event: { event: (_c = a.eventType) != null ? _c : event, trigger: (_d = a.trigger) != null ? _d : "None" } };
  }
  const bpmn = BPMN_SHAPES.get(name);
  if (bpmn === "Gateway") {
    return { type: "Bpmn", shape: bpmn, gateway: { type: (_e = a.gatewayType) != null ? _e : "Exclusive" } };
  }
  if (bpmn === "Activity") {
    return { type: "Bpmn", shape: bpmn, activity: { activity: "Task", task: { type: (_f = a.taskType) != null ? _f : "None" } } };
  }
  if (bpmn !== void 0) {
    return __spreadValues({ type: "Bpmn", shape: bpmn }, bpmn === "DataObject" ? { dataObject: { type: "None", collection: false } } : {});
  }
  const uml = UML_SHAPES.get(name);
  if (uml !== void 0) {
    return { type: "UmlActivity", shape: uml };
  }
  const id = String(a.nodeId);
  if (name === "swimlane") {
    const lanes = (_g = a.lanes) != null ? _g : [{ id: `${id}_lane_1` }];
    const phases = (_h = a.phases) != null ? _h : [{ id: `${id}_phase_1` }];
    const parts = [id, ...lanes, ...phases].map((part) => String(typeof part === "string" ? part : part.id));
    parts.forEach((part, i) => {
      fresh(ctx, part);
      if (parts.indexOf(part) !== i) {
        taken(ctx, "id");
      }
    });
    return {
      type: "SwimLane",
      orientation: (_i = a.orientation) != null ? _i : "Horizontal",
      phaseSize: 20,
      header: { annotation: { content: (_j = a.label) != null ? _j : "Swimlane" } },
      phases: phases.map((p) => {
        var _a2, _b2;
        return { id: p.id, offset: (_a2 = p.offset) != null ? _a2 : 100, header: { annotation: { content: (_b2 = p.label) != null ? _b2 : "" } } };
      }),
      lanes: lanes.map((l) => {
        var _a2, _b2;
        return {
          id: l.id,
          height: (_a2 = l.height) != null ? _a2 : 100,
          header: { annotation: { content: (_b2 = l.label) != null ? _b2 : "" } },
          children: []
        };
      })
    };
  }
  if (name === "umlclass" || name === "class") {
    const scoped = (m, type) => {
      var _a2, _b2;
      return { name: m.name, type: (_a2 = m.type) != null ? _a2 : type, scope: (_b2 = m.scope) != null ? _b2 : "Public" };
    };
    return { type: "UmlClassifier", classifier: "Class", classShape: {
      name: (_k = a.label) != null ? _k : "Class",
      attributes: ((_l = a.attributes) != null ? _l : []).map((m) => scoped(m, "string")),
      methods: ((_m = a.methods) != null ? _m : []).map((m) => {
        var _a2;
        return __spreadProps(__spreadValues({}, scoped(m, "void")), {
          parameters: ((_a2 = m.parameters) != null ? _a2 : []).map((p) => {
            var _a3;
            return { name: p.name, type: (_a3 = p.type) != null ? _a3 : "" };
          })
        });
      })
    } };
  }
  return {
    type: "Er",
    shape: "Entity",
    header: { annotation: { content: (_n = a.label) != null ? _n : "Entity" } },
    fields: ((_o = a.fields) != null ? _o : []).map((f, i) => {
      var _a2;
      return {
        id: `${id}_field_${i + 1}`,
        name: f.name,
        dataType: (_a2 = f.dataType) != null ? _a2 : "VARCHAR",
        isPrimaryKey: f.isPrimaryKey === true,
        isForeignKey: f.isForeignKey === true
      };
    })
  };
};
var planNode = (ctx, tool, a) => {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const diagram = ctx.control;
  const id = fresh(ctx, String(a.nodeId));
  const shape = shapeFor(ctx, tool, a);
  const type = String(shape.type);
  const sized = type !== "Er" && type !== "UmlClassifier";
  const node = defined({
    id,
    offsetX: (_a = a.x) != null ? _a : 100,
    offsetY: (_b = a.y) != null ? _b : 100,
    width: sized ? (_c = a.width) != null ? _c : 100 : void 0,
    height: sized ? (_d = a.height) != null ? _d : 100 : void 0,
    shape,
    annotations: ["Basic", "Flow", "Bpmn", "UmlActivity"].includes(type) ? annotations(a.label) : [],
    style: a.style,
    tooltip: typeof a.tooltip === "string" ? { content: a.tooltip } : void 0
  });
  const { swimlaneId, laneId, parentId } = a;
  if (swimlaneId !== void 0 || laneId !== void 0) {
    const lanes = (_f = (_e = nodeOf(ctx, String(swimlaneId)).shape) == null ? void 0 : _e.lanes) != null ? _f : [];
    if (!lanes.some((lane) => lane.id === laneId)) {
      missing(ctx, "lane");
    }
  }
  const group = parentId === void 0 ? void 0 : nodeOf(ctx, parentId);
  const laneIds = ((_g = shape.lanes) != null ? _g : []).map((lane) => lane.id);
  const named = String((_h = shape.shape) != null ? _h : type === "UmlClassifier" ? "Class" : type);
  return {
    id,
    shapeType: type,
    result: __spreadValues({ nodeId: id, shapeType: type, shape: named }, tool === "createSpecializedDiagramNode" ? { laneIds } : {}),
    apply: () => {
      if (swimlaneId !== void 0) {
        diagram.addNodeToLane(node, swimlaneId, String(laneId));
      } else {
        diagram.addNode(node);
      }
      if (group !== void 0) {
        diagram.addChildToGroup(group, id);
      }
    }
  };
};
var planConnector = (ctx, tool, a) => {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const diagram = ctx.control;
  const source = nodeOf(ctx, String(a.sourceId));
  const target = nodeOf(ctx, String(a.targetId));
  const ends = [source, target].map((n) => {
    var _a2;
    return String((_a2 = n.shape) == null ? void 0 : _a2.type);
  });
  const same = ends[0] === ends[1] ? ends[0] : void 0;
  const notation = (_a = a.notation) != null ? _a : same === "Bpmn" ? "Bpmn" : same === "Er" ? "Er" : tool === "createSpecializedRelationship" || same === "UmlClassifier" ? "Uml" : void 0;
  let id = String((_b = a.connectorId) != null ? _b : `rel_${source.id}_${target.id}`);
  for (let n = 2; a.connectorId === void 0 && diagram.getObject(id) !== void 0; n++) {
    id = `rel_${source.id}_${target.id}_${n}`;
  }
  fresh(ctx, id);
  const flow = (_c = a.bpmnFlow) != null ? _c : "Sequence";
  const shape = notation === "Bpmn" ? __spreadValues({ type: "Bpmn", flow }, flow === "Sequence" ? { sequence: "Normal" } : {}) : notation === "Er" ? {
    type: "Er",
    relationship: (_d = a.erRelationship) != null ? _d : "NonIdentifying",
    sourceMultiplicity: { type: (_e = a.sourceMultiplicity) != null ? _e : "One" },
    targetMultiplicity: { type: (_f = a.targetMultiplicity) != null ? _f : "One" }
  } : notation === "Uml" ? {
    type: "UmlClassifier",
    relationship: (_g = a.umlRelationship) != null ? _g : "Association",
    associationType: (_h = a.associationType) != null ? _h : "Default"
  } : void 0;
  const connector = defined({
    id,
    sourceID: source.id,
    targetID: target.id,
    type: (_i = a.lineType) != null ? _i : "Orthogonal",
    shape,
    style: defined({ strokeColor: a.lineColor, strokeWidth: a.lineWidth }),
    annotations: annotations(a.label),
    sourceDecorator: { shape: (_j = a.startDecorator) != null ? _j : "None" },
    targetDecorator: { shape: (_k = a.endDecorator) != null ? _k : "Arrow" },
    tooltip: typeof a.tooltip === "string" ? { content: a.tooltip } : void 0
  });
  const shapeType = String((_l = shape == null ? void 0 : shape.type) != null ? _l : "None");
  return {
    id,
    shapeType,
    result: { connectorId: id, sourceId: source.id, targetId: target.id, shapeType },
    apply: () => {
      diagram.addConnector(connector);
    }
  };
};
function diagramCreate() {
  return writeTools(DIAGRAM_CREATE_TOOLS, (ctx, tool, a) => {
    const planned = tool === "createDiagramNode" || tool === "createSpecializedDiagramNode" ? planNode(ctx, tool, a) : planConnector(ctx, tool, a);
    return { changes: [{ tool, id: planned.id, shapeType: planned.shapeType }], result: planned.result, apply: planned.apply };
  });
}

// node_modules/@syncfusion/ej2-webmcp/dist/diagram/edit.js
var ALIGN = /* @__PURE__ */ new Map([
  ["left", "Left"],
  ["right", "Right"],
  ["center", "Center"],
  ["top", "Top"],
  ["bottom", "Bottom"],
  ["middle", "Middle"]
]);
var DISTRIBUTE = /* @__PURE__ */ new Map([
  ["horizontalCenter", "Center"],
  ["horizontalSpacing", "RightToLeft"],
  ["verticalCenter", "Middle"],
  ["verticalSpacing", "BottomToTop"]
]);
var SIZING = /* @__PURE__ */ new Map([["width", "Width"], ["height", "Height"], ["both", "Size"]]);
var Z_ORDER = ["toFront", "toBack", "forward", "backward"];
var DIAGRAM_EDIT_TOOLS = [
  dataTool("arrangeAndAlignObjects", "Aligns, distributes or sizes Diagram objects (the given ids, or the selection), after approval.", "diagram.objects.update", {
    objectIds: IDS2,
    alignMode: enumOf([...ALIGN.keys()].join(" ")),
    distributeMode: enumOf([...DISTRIBUTE.keys()].join(" ")),
    sizeMode: enumOf([...SIZING.keys()].join(" "))
  }, [], { objectIds: STRINGS, operationsApplied: STRINGS }),
  dataTool("arrangeZOrder", "Changes the stacking order of Diagram objects (the given ids, or the selection), after approval.", "diagram.objects.update", { objectIds: IDS2, order: enumOf(Z_ORDER.join(" ")) }, ["order"], { objectIds: STRINGS, order: STRING }),
  dataTool("manageGroupsAndHierarchies", "Groups or ungroups Diagram nodes, or adds or removes children of a Diagram group, after approval.", "diagram.objects.update", {
    operation: enumOf("group unGroup addChild removeChild"),
    objectIds: IDS2,
    groupId: ID2,
    parentId: ID2,
    childIds: IDS2
  }, ["operation"], { operation: STRING, groupId: STRING, childIds: STRINGS })
];
function objectsOf(ctx, ids) {
  const diagram = ctx.control;
  const objects = ids === void 0 ? [...diagram.selectedItems.nodes, ...diagram.selectedItems.connectors] : ids.map((id) => {
    var _a;
    return (_a = diagram.getObject(id)) != null ? _a : missing(ctx, "object");
  });
  return objects.length > 0 ? objects : ctx.fail("InvalidArgument", "Name the Diagram objects, or select them first.");
}
function groupOf(ctx, id) {
  var _a;
  const found = ctx.control.nodes.find((n) => n.id === id);
  return found !== void 0 && ((_a = found.children) != null ? _a : []).length > 0 ? found : missing(ctx, "group");
}
function planGroup(ctx, a) {
  var _a, _b, _c;
  const diagram = ctx.control;
  const operation = a.operation;
  if (operation === "group") {
    const objects = objectsOf(ctx, a.objectIds);
    const childIds2 = objects.map((o) => o.id);
    if (objects.length < 2) {
      ctx.fail("InvalidArgument", "A Diagram group needs at least two objects.");
    }
    allowed(ctx, objects, "edit");
    const result = { operation, groupId: "", childIds: childIds2 };
    return { changes: [{ tool: "manageGroupsAndHierarchies", operation, childIds: childIds2 }], result, apply: () => {
      keepSelection(diagram, objects, () => {
        diagram.group();
        result.groupId = diagram.selectedItems.nodes[0].id;
      });
    } };
  }
  if (operation === "unGroup") {
    const group2 = groupOf(ctx, (_b = a.groupId) != null ? _b : (_a = diagram.selectedItems.nodes.at(0)) == null ? void 0 : _a.id);
    allowed(ctx, [group2], "edit");
    const result = { operation, groupId: group2.id, childIds: [...group2.children] };
    return { changes: [{ tool: "manageGroupsAndHierarchies", operation, groupId: group2.id }], result, apply: () => {
      keepSelection(diagram, [group2], () => {
        diagram.unGroup();
      });
    } };
  }
  const group = groupOf(ctx, a.parentId);
  const childIds = (_c = a.childIds) != null ? _c : ctx.fail("InvalidArgument", "Name the children to change.");
  allowed(ctx, [group, ...objectsOf(ctx, childIds)], "edit");
  if (operation === "removeChild" && childIds.some((id) => !group.children.includes(id))) {
    missing(ctx, "group child");
  }
  return {
    changes: [{ tool: "manageGroupsAndHierarchies", operation, groupId: group.id, childIds }],
    result: { operation, groupId: group.id, childIds },
    apply: () => {
      for (const id of childIds) {
        if (operation === "addChild") {
          diagram.addChildToGroup(group, id);
        } else {
          diagram.removeChildFromGroup(group, id);
        }
      }
    }
  };
}
function plan(ctx, tool, a) {
  const diagram = ctx.control;
  if (tool === "manageGroupsAndHierarchies") {
    return planGroup(ctx, a);
  }
  const objects = objectsOf(ctx, a.objectIds);
  const objectIds = objects.map((o) => o.id);
  if (tool === "arrangeZOrder") {
    const order = a.order;
    allowed(ctx, objects, "edit");
    return { changes: [{ tool, order, objectIds }], result: { objectIds, order }, apply: () => {
      const move = {
        toFront: () => diagram.bringToFront(),
        toBack: () => diagram.sendToBack(),
        forward: () => diagram.moveForward(),
        backward: () => diagram.sendBackward()
      };
      keepSelection(diagram, objects, move[order]);
    } };
  }
  const operationsApplied = [a.alignMode, a.distributeMode, a.sizeMode].filter((m) => m !== void 0);
  if (operationsApplied.length === 0) {
    ctx.fail("InvalidArgument", "Give alignMode, distributeMode or sizeMode.");
  }
  if (a.alignMode !== void 0 || a.distributeMode !== void 0) {
    allowed(ctx, objects, "drag");
  }
  if (a.sizeMode !== void 0) {
    allowed(ctx, objects, "resize");
  }
  return { changes: [{ tool, operationsApplied, objectIds }], result: { objectIds, operationsApplied }, apply: () => {
    keepSelection(diagram, objects, () => {
      if (a.alignMode !== void 0) {
        diagram.align(ALIGN.get(a.alignMode), objects);
      }
      if (a.distributeMode !== void 0) {
        diagram.distribute(DISTRIBUTE.get(a.distributeMode), objects);
      }
      if (a.sizeMode !== void 0) {
        diagram.sameSize(SIZING.get(a.sizeMode), objects);
      }
    });
  } };
}
function diagramEdit() {
  return writeTools(DIAGRAM_EDIT_TOOLS, plan);
}

// node_modules/@syncfusion/ej2-webmcp/dist/diagram/structure.js
var FRACTION = { type: "number", minimum: 0, maximum: 1 };
var POSITIONS = /* @__PURE__ */ new Map([
  ["top", [0.5, 0]],
  ["bottom", [0.5, 1]],
  ["left", [0, 0.5]],
  ["right", [1, 0.5]],
  ["topLeft", [0, 0]],
  ["topRight", [1, 0]],
  ["bottomLeft", [0, 1]],
  ["bottomRight", [1, 1]],
  ["center", [0.5, 0.5]]
]);
var VISIBILITY = /* @__PURE__ */ new Map([["Visible", 1], ["Hidden", 2], ["Hover", 4], ["Connect", 8]]);
var LAYOUTS = /* @__PURE__ */ new Map([
  ["hierarchical", "HierarchicalTree"],
  ["hierarchicaltree", "HierarchicalTree"],
  ["organization", "HierarchicalTree"],
  ["org", "HierarchicalTree"],
  ["radial", "RadialTree"],
  ["radialtree", "RadialTree"],
  ["mindmap", "MindMap"],
  ["flowchart", "Flowchart"],
  ["network", "Flowchart"],
  ["symmetric", "SymmetricalLayout"],
  ["symmetrical", "SymmetricalLayout"],
  ["symmetricallayout", "SymmetricalLayout"],
  ["complexhierarchical", "ComplexHierarchicalTree"]
]);
var SPACING = { type: "number", minimum: 0, maximum: 1e3 };
var ALIGNMENT = "Left Right Center Stretch";
var DIAGRAM_STRUCTURE_TOOLS = [
  dataTool("manageAnnotationsAndLabels", "Adds, updates or deletes a label on a Diagram node or connector, after approval.", "diagram.annotations.update", {
    objectId: ID2,
    operation: enumOf("add update delete"),
    labelText: TEXT,
    labelId: ID2,
    fontSize: { type: "number", minimum: 1, maximum: 200 },
    color: COLOR,
    horizontalAlignment: enumOf(ALIGNMENT),
    verticalAlignment: enumOf("Top Bottom Center Stretch")
  }, ["objectId"], { objectId: STRING, labelId: STRING, operation: STRING }, true),
  dataTool("managePorts", "Adds connection ports to a Diagram node, or removes one, after approval.", "diagram.ports.update", {
    nodeId: ID2,
    action: enumOf("add remove"),
    portDefinitions: list(closed({
      id: ID2,
      offset: closed({ x: FRACTION, y: FRACTION }, ["x", "y"]),
      visibility: enumOf([...VISIBILITY.keys()].join(" "))
    }), 20),
    positions: list(enumOf([...POSITIONS.keys()].join(" ")), 20),
    portCount: { type: "integer", minimum: 1, maximum: 20 },
    portId: ID2,
    visibility: enumOf([...VISIBILITY.keys()].join(" ")),
    shape: enumOf("X Circle Square"),
    width: { type: "number", exclusiveMinimum: 0, maximum: 100 },
    height: { type: "number", exclusiveMinimum: 0, maximum: 100 }
  }, ["nodeId", "action"], { nodeId: STRING, action: STRING, portIds: STRINGS }, true),
  dataTool("manageLayers", "Adds or removes a Diagram layer, or moves Diagram objects into a layer, after approval.", "diagram.layers.update", {
    operation: enumOf("addLayer removeLayer moveObjects"),
    layerId: ID2,
    layerName: TEXT,
    objects: IDS2,
    targetLayer: ID2
  }, ["operation"], { operation: STRING, layerId: STRING, objectIds: STRINGS }, true),
  dataTool("applyLayoutToNodes", "Applies an automatic layout to the Diagram, optionally chaining unconnected nodes, after approval.", "diagram.layout.update", {
    layoutType: enumOf([.../* @__PURE__ */ new Set([...LAYOUTS.values(), ...LAYOUTS.keys()])].join(" ")),
    orientation: enumOf("TopToBottom BottomToTop LeftToRight RightToLeft"),
    rootNode: ID2,
    horizontalSpacing: SPACING,
    verticalSpacing: SPACING,
    connectorStrokeColor: COLOR,
    autoConnect: { type: "boolean" },
    enableAnimation: { type: "boolean" }
  }, [], { layoutType: STRING, orientation: STRING, nodeCount: { type: "integer" }, connectorsCreated: STRINGS })
];
function freeId(prefix, taken2) {
  let n = 1;
  while (taken2(`${prefix}_${n}`)) {
    n++;
  }
  return `${prefix}_${n}`;
}
function planLabel(ctx, a) {
  var _a, _b, _c;
  const diagram = ctx.control;
  const operation = (_a = a.operation) != null ? _a : "add";
  const target = (_b = diagram.getObject(a.objectId)) != null ? _b : missing(ctx, "object");
  const isConnector = diagram.connectors.some((c) => c.id === target.id);
  if ((target.constraints & (isConnector ? READ_ONLY.connector : READ_ONLY.node)) !== 0) {
    ctx.fail("Conflict", "The Diagram object is read-only.");
  }
  const existing = target.annotations;
  if (operation !== "delete" && a.labelText === void 0) {
    ctx.fail("InvalidArgument", "Give labelText.");
  }
  const style = defined({ fontSize: a.fontSize, color: a.color });
  const placement = defined({ horizontalAlignment: a.horizontalAlignment, verticalAlignment: a.verticalAlignment });
  if (operation === "add") {
    const used = (id) => existing.some((l) => l.id === id);
    const labelId = a.labelId === void 0 ? freeId(`${target.id}_label`, used) : used(a.labelId) ? taken(ctx, "label") : a.labelId;
    return {
      changes: [{ tool: "manageAnnotationsAndLabels", operation, objectId: target.id, labelId }],
      result: { objectId: target.id, labelId, operation },
      apply: () => {
        diagram.addLabels(target, [__spreadValues({ id: labelId, content: a.labelText, style }, placement)]);
      }
    };
  }
  if (operation === "delete" && a.labelId === void 0) {
    ctx.fail("InvalidArgument", "Give the labelId to delete.");
  }
  const label = (_c = a.labelId === void 0 ? existing[0] : existing.find((l) => l.id === a.labelId)) != null ? _c : missing(ctx, "label");
  if ((label.constraints & READ_ONLY.annotation) !== 0) {
    ctx.fail("Conflict", "The Diagram label is read-only.");
  }
  return {
    changes: [{ tool: "manageAnnotationsAndLabels", operation, objectId: target.id, labelId: label.id }],
    result: { objectId: target.id, labelId: label.id, operation },
    apply: () => {
      if (operation === "delete") {
        diagram.removeLabels(target, [label]);
        return;
      }
      label.content = a.labelText;
      Object.assign(label, placement);
      Object.assign(label.style, style);
    }
  };
}
function planPorts(ctx, a) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const diagram = ctx.control;
  const target = (_a = diagram.nodes.find((n) => n.id === a.nodeId)) != null ? _a : missing(ctx, "node");
  const existing = target.ports;
  allowed(ctx, [target], "edit");
  const added = [];
  const used = (id) => existing.some((p) => p.id === id) || added.some((p) => p.id === id);
  const nodeId = target.id;
  if (a.action === "remove") {
    const port = (_b = existing.find((p) => p.id === a.portId)) != null ? _b : missing(ctx, "port");
    return {
      changes: [{ tool: "managePorts", action: "remove", nodeId, portIds: [port.id] }],
      result: { nodeId, action: "remove", portIds: [port.id] },
      apply: () => {
        diagram.removePorts(target, [port]);
      }
    };
  }
  const definitions = (_c = a.portDefinitions) != null ? _c : [];
  const positions = (_d = a.positions) != null ? _d : [];
  const count = definitions.length || positions.length || a.portCount || 1;
  for (let i = 0; i < count; i++) {
    const definition = (_e = definitions.at(i)) != null ? _e : {};
    const named = (_f = definition.id) != null ? _f : count === 1 ? a.portId : void 0;
    const id = named === void 0 ? freeId(`${nodeId}_port`, used) : used(named) ? taken(ctx, "port") : named;
    const position = positions.at(i);
    const [x, y] = position === void 0 ? [0.5, 0.5] : POSITIONS.get(position);
    added.push({
      id,
      offset: (_g = definition.offset) != null ? _g : { x, y },
      visibility: VISIBILITY.get((_i = (_h = definition.visibility) != null ? _h : a.visibility) != null ? _i : "Connect"),
      shape: (_j = a.shape) != null ? _j : "Square",
      width: (_k = a.width) != null ? _k : 12,
      height: (_l = a.height) != null ? _l : 12
    });
  }
  const portIds = added.map((p) => p.id);
  return {
    changes: [{ tool: "managePorts", action: "add", nodeId, portIds }],
    result: { nodeId, action: "add", portIds },
    apply: () => {
      diagram.addPorts(target, added);
    }
  };
}
function planLayers(ctx, a) {
  var _a, _b, _c;
  const diagram = ctx.control;
  const operation = a.operation;
  const layerOf = (id) => {
    var _a2;
    return (_a2 = diagram.layers.find((l) => l.id === id)) != null ? _a2 : missing(ctx, "layer");
  };
  const done = (layerId, objectIds, apply) => ({ changes: [{ tool: "manageLayers", operation, layerId, objectIds }], result: { operation, layerId, objectIds }, apply });
  if (operation === "addLayer") {
    const layerId = (_a = a.layerId) != null ? _a : ctx.fail("InvalidArgument", "Give layerId and layerName.");
    const name = (_b = a.layerName) != null ? _b : ctx.fail("InvalidArgument", "Give layerId and layerName.");
    if (diagram.layers.some((l) => l.id === layerId) || diagram.getObject(layerId) !== void 0) {
      taken(ctx, "id");
    }
    return done(layerId, [], () => {
      diagram.addLayer({ id: layerId, addInfo: { name }, visible: true });
    });
  }
  if (operation === "removeLayer") {
    const layer2 = layerOf(a.layerId);
    if (diagram.layers.length === 1) {
      ctx.fail("Conflict", "The Diagram keeps at least one layer.");
    }
    allowed(ctx, layer2.objects.map((id) => diagram.getObject(id)).filter(Boolean), "delete");
    return done(layer2.id, [...layer2.objects], () => {
      diagram.removeLayer(layer2.id);
    });
  }
  const objects = (_c = a.objects) != null ? _c : ctx.fail("InvalidArgument", "Give objects and targetLayer.");
  const layer = layerOf(a.targetLayer);
  allowed(ctx, objects.map((id) => {
    var _a2;
    return (_a2 = diagram.getObject(id)) != null ? _a2 : missing(ctx, "object");
  }), "edit");
  return done(layer.id, objects, () => {
    diagram.moveObjects(objects, layer.id);
  });
}
function planLayout(ctx, a) {
  var _a, _b, _c, _d, _e;
  const diagram = ctx.control;
  const type = LAYOUTS.get(String((_a = a.layoutType) != null ? _a : "hierarchical").toLowerCase().replace(/[\s_-]/g, ""));
  if (a.rootNode !== void 0 && !diagram.nodes.some((n) => n.id === a.rootNode)) {
    missing(ctx, "node");
  }
  const chain = diagram.nodes.length > 1 && diagram.connectors.length === 0;
  if (chain && a.autoConnect !== true) {
    ctx.fail("InvalidArgument", "The Diagram has no connectors to lay out; create them or set autoConnect.");
  }
  const prefix = `layout_${type.toLowerCase()}`;
  const ids = [];
  const created = chain ? diagram.nodes.slice(1).map((target, i) => {
    var _a2;
    const id = freeId(prefix, (candidate) => diagram.getObject(candidate) !== void 0 || ids.includes(candidate));
    ids.push(id);
    return { id, sourceID: (_a2 = diagram.nodes.at(i)) == null ? void 0 : _a2.id, targetID: target.id, type: "Orthogonal", targetDecorator: { shape: "Arrow" } };
  }) : [];
  const orientation = (_b = a.orientation) != null ? _b : "TopToBottom";
  const layout = defined({
    type,
    orientation,
    root: a.rootNode,
    horizontalSpacing: (_c = a.horizontalSpacing) != null ? _c : 40,
    verticalSpacing: (_d = a.verticalSpacing) != null ? _d : 40,
    enableAnimation: (_e = a.enableAnimation) != null ? _e : true
  });
  const connectorsCreated = created.map((c) => c.id);
  return {
    changes: [{ tool: "applyLayoutToNodes", layoutType: type, connectorsCreated }],
    result: { layoutType: type, orientation, nodeCount: diagram.nodes.length, connectorsCreated },
    apply: () => {
      created.forEach((c) => diagram.addConnector(c));
      if (a.connectorStrokeColor !== void 0) {
        diagram.connectors.forEach((c) => {
          c.style.strokeColor = a.connectorStrokeColor;
        });
      }
      let ran = false;
      const seen = () => {
        ran = true;
      };
      diagram.addEventListener("layoutUpdated", seen);
      try {
        diagram.layout = layout;
        diagram.dataBind();
      } finally {
        diagram.removeEventListener("layoutUpdated", seen);
      }
      if (!ran) {
        ctx.fail("NotReady", "The Diagram cannot lay out nodes: inject the layout module for this layout type.");
      }
    }
  };
}
var PLANS = /* @__PURE__ */ new Map([
  ["manageAnnotationsAndLabels", planLabel],
  ["managePorts", planPorts],
  ["manageLayers", planLayers],
  ["applyLayoutToNodes", planLayout]
]);
function diagramStructure() {
  return writeTools(DIAGRAM_STRUCTURE_TOOLS, (ctx, tool, a) => PLANS.get(tool)(ctx, a));
}

// node_modules/@syncfusion/ej2-webmcp/dist/diagram/content.js
var DELETE = { node: FLAGS2.node.delete, connector: FLAGS2.connector.delete };
var BOOL = { type: "boolean" };
var HISTORY = { canUndo: BOOL, canRedo: BOOL };
var INTERACTION = { mode: STRING, userInteraction: BOOL };
var off = (spec, extra = {}) => __spreadValues(__spreadProps(__spreadValues({}, spec), { defaultEnabled: false }), extra);
var DIAGRAM_CONTENT_TOOLS = [
  dataTool("deleteFromDiagram", "Deletes Diagram objects (the given ids, or the selection) and their connectors, after approval.", "diagram.objects.delete", { objectIds: IDS2, deleteMode: enumOf("specified selected withDependents"), includeDependents: BOOL }, [], { deletedIds: STRINGS, dependentIds: STRINGS }, true),
  off(dataTool("clearDiagram", "Deletes every node and connector of the Diagram, after approval.", "diagram.objects.delete", {}, [], { deletedCount: { type: "integer" } }, true), { category: "bulk" }),
  dataTool("manageUndoRedo", "Undoes or redoes the last Diagram change, after approval.", "diagram.history.update", { action: enumOf("undo redo") }, ["action"], __spreadValues({ action: STRING }, HISTORY)),
  off(dataTool("clearHistory", "Clears the Diagram undo and redo history, after approval.", "diagram.history.delete", {}, [], __spreadValues({}, HISTORY), true)),
  dataTool("manageClipboardOperations", "Copies or cuts Diagram objects (the given ids, or the selection), or pastes them, after approval.", "diagram.clipboard.update", { operation: enumOf("copy cut paste"), objectIds: IDS2 }, ["operation"], { operation: STRING, objectIds: STRINGS }, true),
  off(dataTool("manageInteractionMode", "Makes the Diagram read-only or editable for the user, after approval.", "diagram.settings.update", { mode: enumOf("readOnly readWrite") }, ["mode"], __spreadValues({}, INTERACTION))),
  off(dataTool("enableEditingMode", "Turns Diagram editing on or off for the user, after approval.", "diagram.settings.update", { enabled: BOOL }, ["enabled"], __spreadValues({}, INTERACTION)))
];
function plan2(ctx, tool, a) {
  var _a;
  const diagram = ctx.control;
  const history = () => ({
    canUndo: diagram.historyManager.undoStack.length > 0,
    canRedo: diagram.historyManager.redoStack.length > 0
  });
  const result = {};
  const changes = (objects) => objects.map((o) => ({ tool, id: o.id }));
  if (tool === "deleteFromDiagram") {
    const selected = a.deleteMode === "selected";
    const targets = objectsOf(ctx, selected ? void 0 : (_a = a.objectIds) != null ? _a : ctx.fail("InvalidArgument", "Give objectIds."));
    const ids = new Set(targets.map((o) => o.id));
    const dependents = a.includeDependents === false && a.deleteMode !== "withDependents" ? [] : diagram.connectors.filter((c) => !ids.has(c.id) && (ids.has(c.sourceID) || ids.has(c.targetID)));
    allowed(ctx, [...targets, ...dependents], "delete");
    return {
      changes: changes([...dependents, ...targets]),
      result: { deletedIds: [...ids], dependentIds: dependents.map((c) => c.id) },
      apply: () => {
        [...dependents, ...targets].forEach((o) => {
          diagram.remove(o);
        });
      }
    };
  }
  if (tool === "clearDiagram") {
    const all = [...diagram.nodes, ...diagram.connectors];
    allowed(ctx, all, "delete");
    return { changes: changes(all), result: { deletedCount: all.length }, apply: () => {
      diagram.clear();
    } };
  }
  if (tool === "manageUndoRedo") {
    const action = a.action;
    const state = history();
    if (action === "undo" && !state.canUndo || action === "redo" && !state.canRedo) {
      ctx.fail("InvalidArgument", `The Diagram has nothing to ${action}.`);
    }
    return { changes: [{ tool, action }], result, apply: () => {
      if (action === "undo") {
        diagram.undo();
      } else {
        diagram.redo();
      }
      Object.assign(result, { action }, history());
    } };
  }
  if (tool === "clearHistory") {
    return { changes: [{ tool }], result: { canUndo: false, canRedo: false }, apply: () => {
      diagram.clearHistory();
    } };
  }
  if (tool === "manageClipboardOperations") {
    const operation = a.operation;
    const objects = operation === "paste" ? [] : objectsOf(ctx, a.objectIds);
    if (operation === "cut") {
      allowed(ctx, objects, "delete");
    }
    return { changes: [{ tool, operation, ids: objects.map((o) => o.id) }], result, apply: () => {
      const before = new Set([...diagram.nodes, ...diagram.connectors].map((o) => o.id));
      if (operation === "paste") {
        diagram.paste();
        Object.assign(result, { operation, objectIds: [...diagram.nodes, ...diagram.connectors].map((o) => o.id).filter((id) => !before.has(id)) });
        return;
      }
      keepSelection(diagram, objects, () => {
        if (operation === "cut") {
          diagram.cut();
        } else {
          diagram.copy();
        }
      });
      Object.assign(result, { operation, objectIds: objects.map((o) => o.id) });
    } };
  }
  const lock = tool === "manageInteractionMode" ? a.mode === "readOnly" : a.enabled === false;
  return { changes: [{ tool, lock }], result: { mode: lock ? "readOnly" : "readWrite", userInteraction: !lock }, apply: () => {
    if (lock) {
      diagram.clearSelection();
    }
    diagram.constraints = lock ? diagram.constraints & ~USER_INTERACTION : diagram.constraints | USER_INTERACTION;
  } };
}
function diagramContent() {
  return writeTools(DIAGRAM_CONTENT_TOOLS, plan2, /* @__PURE__ */ new Set(["manageInteractionMode", "enableEditingMode"]));
}

// node_modules/@syncfusion/ej2-webmcp/dist/diagram/export.js
var FORMATS = "json mermaid png jpg svg";
var EXTENSIONS = /* @__PURE__ */ new Map([["mermaid", "md"]]);
var SIZE3 = { type: "integer" };
var externalTool = (name, description, input, output) => ({
  name,
  description,
  mutability: "ExternalExport",
  access: "write",
  category: "export",
  readOnly: false,
  consequential: true,
  destructive: false,
  idempotent: false,
  returnsUntrustedContent: false,
  rawDataRead: false,
  requiresConfirmation: true,
  requiredPermissions: ["diagram.content.export"],
  inputSchema: closed(input),
  outputSchema: closed(output, Object.keys(output))
});
var DIAGRAM_EXPORT_TOOLS = [
  externalTool("exportDiagram", "Downloads the Diagram as JSON, Mermaid, PNG, JPG or SVG for the user, after approval; the result holds no content.", { format: enumOf(FORMATS), fileName: { type: "string", minLength: 1, maxLength: 128 } }, { format: STRING, fileName: STRING, size: SIZE3 }),
  externalTool("printDiagram", "Prints the Diagram, after approval.", { region: enumOf("Content PageSettings"), pageOrientation: enumOf("Landscape Portrait"), multiplePage: { type: "boolean" } }, { region: STRING }),
  __spreadProps(__spreadValues({}, dataTool("loadDiagram", "Replaces the Diagram with saved Diagram JSON, after approval.", "diagram.content.load", { diagramData: { type: "string", minLength: 2, maxLength: 1e6 } }, ["diagramData"], { nodeCount: SIZE3, connectorCount: SIZE3 }, true)), { defaultEnabled: false })
];
var badLink = (link) => {
  var _a;
  const visible = [...link].filter((c) => {
    const code = c.charCodeAt(0);
    return code > 32 && (code < 127 || code > 159);
  }).join("");
  const scheme = (_a = /^([a-z][a-z\d+.-]*):/i.exec(visible)) == null ? void 0 : _a[1];
  return scheme !== void 0 && !["http", "https", "mailto"].includes(scheme.toLowerCase());
};
var unsafe = (value) => typeof value === "object" && value !== null && Object.entries(value).some(([key2, v]) => key2 === "template" && Boolean(v) || key2 === "type" && (v === "HTML" || v === "Native") || key2 === "link" && typeof v === "string" && badLink(v) || unsafe(v));
function planLoad(ctx, tool, a) {
  var _a, _b;
  let parsed = {};
  try {
    parsed = JSON.parse(a.diagramData);
  } catch (e) {
    ctx.fail("InvalidArgument", "The Diagram data is not JSON.");
  }
  if (typeof parsed !== "object" || parsed === null || unsafe(parsed)) {
    ctx.fail("InvalidArgument", "The Diagram data holds content that could run script.");
  }
  const data = sanitize(ctx, parsed);
  const nodes = (_a = data.nodes) != null ? _a : [];
  const connectors = (_b = data.connectors) != null ? _b : [];
  const result = { nodeCount: nodes.length, connectorCount: connectors.length };
  const changes = [...nodes.map((o) => [o, "node"]), ...connectors.map((o) => [o, "connector"])].slice(0, 200).map(([o, kind]) => {
    var _a2, _b2, _c;
    return { tool, kind, id: o.id, label: String((_c = (_b2 = (_a2 = o.annotations) == null ? void 0 : _a2[0]) == null ? void 0 : _b2.content) != null ? _c : "").slice(0, 60) };
  });
  return { changes, result, apply: () => {
    ctx.control.loadDiagram(JSON.stringify(data));
  } };
}
function diagramExport() {
  const load = writeTools([DIAGRAM_EXPORT_TOOLS[2]], planLoad);
  return {
    // An export or print previews what it sends: the tool and its options, never the content.
    preview: (ctx, tool, args) => tool === "loadDiagram" ? load.preview(ctx, tool, args) : Promise.resolve({ affectedCount: 1, changes: [__spreadValues({ tool }, args)], expectedBaseStateHash: stateHash(ctx.control) }),
    handlers: __spreadProps(__spreadValues({}, load.handlers), {
      exportDiagram: async (ctx, args) => {
        var _a;
        const { format, fileName } = args;
        const content = serialize(ctx, format);
        const name = fileName != null ? fileName : `diagram.${(_a = EXTENSIONS.get(format)) != null ? _a : format}`;
        const url = content.startsWith("data:") ? content : URL.createObjectURL(new Blob([content], { type: MIME_TYPES.get(format) }));
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = name;
        anchor.click();
        if (!content.startsWith("data:")) {
          setTimeout(() => {
            URL.revokeObjectURL(url);
          }, 1e4);
        }
        return { format, fileName: name, size: content.length };
      },
      printDiagram: async (ctx, args) => {
        const probe = ctx.control.exportDiagram({
          format: "SVG",
          mode: "Data",
          region: "CustomBounds",
          bounds: { x: 0, y: 0, width: 1, height: 1 }
        });
        if (probe === "") {
          ctx.fail("NotReady", "The Diagram cannot print: inject PrintAndExport.");
        }
        const options = __spreadValues({ region: "Content" }, args);
        ctx.control.print(options);
        return { region: options.region };
      }
    })
  };
}

// node_modules/@syncfusion/ej2-webmcp/dist/diagram/diagram-webmcp.js
var CREATE = diagramCreate();
var EDIT = diagramEdit();
var STRUCTURE = diagramStructure();
var CONTENT = diagramContent();
var EXPORT = diagramExport();
var PREVIEWS = new Map([
  ...DIAGRAM_CREATE_TOOLS.map((t) => [t.name, CREATE]),
  ...DIAGRAM_EDIT_TOOLS.map((t) => [t.name, EDIT]),
  ...DIAGRAM_STRUCTURE_TOOLS.map((t) => [t.name, STRUCTURE]),
  ...DIAGRAM_CONTENT_TOOLS.map((t) => [t.name, CONTENT]),
  ...DIAGRAM_EXPORT_TOOLS.map((t) => [t.name, EXPORT])
]);
var RESTRICTED = /* @__PURE__ */ new Set(["pii", "secret", "excluded"]);
var MAX_IMAGE_CHARS = 2e5;
function selectedIds(diagram) {
  const { nodes = [], connectors = [] } = diagram.selectedItems;
  return [...nodes, ...connectors].map((item) => item.id);
}
function listable(limits) {
  return (field) => {
    var _a, _b, _c;
    const level = (_c = (_b = (_a = limits.fields) == null ? void 0 : _a.get(field)) == null ? void 0 : _b.sensitivity) != null ? _c : limits.fields === void 0 ? "public" : "internal";
    return level === "public" || level === "pii" || level === "internal" && limits.allowRawDataRead === true;
  };
}
var DiagramWebMcp = {
  controlType: "Diagram",
  ej2ModuleName: "diagram",
  isReady: (diagram) => !diagram.isDestroyed && Boolean(diagram.element) && diagram.element.childElementCount > 0,
  catalog: () => [
    ...DIAGRAM_VIEW_TOOLS,
    DIAGRAM_CONTENT_READ_TOOL,
    ...DIAGRAM_CREATE_TOOLS,
    ...DIAGRAM_EDIT_TOOLS,
    ...DIAGRAM_STRUCTURE_TOOLS,
    ...DIAGRAM_CONTENT_TOOLS,
    ...DIAGRAM_EXPORT_TOOLS
  ],
  events: { destroyed: "destroyed" },
  checkpoint,
  restore,
  stateHash,
  // Every data change previews through its own tool group.
  preview: (ctx, tool, args) => PREVIEWS.get(tool).preview(ctx, tool, args),
  subscribe: (diagram, event, listener) => {
    diagram.addEventListener(event, listener);
    return () => {
      if (!diagram.isDestroyed) {
        diagram.removeEventListener(event, listener);
      }
    };
  },
  // Only the id is public. Labels, tooltips and addInfo keep the core default (internal); apps change them with `fields`.
  fieldSchema: () => [
    { name: "id", type: "string", isPrimaryKey: true, sensitivity: "public" },
    { name: "label", type: "string" },
    { name: "tooltip", type: "string" },
    { name: "addInfo", type: "object" }
  ],
  snapshot: (diagram, limits) => {
    const fields = ["id", "label", "tooltip", "addInfo"].filter(listable(limits));
    const selection = selectedIds(diagram).slice(0, limits.maxSelectionPreviewItems);
    const activeState = {
      nodeCount: diagram.nodes.length,
      connectorCount: diagram.connectors.length,
      layers: diagram.layers.map((layer) => layer.id),
      zoom: diagram.scrollSettings.currentZoom,
      userInteraction: editable(diagram)
    };
    return {
      controlId: diagram.element.id,
      controlType: "Diagram",
      schemaSummary: { fields },
      currentSelection: selection,
      activeState,
      estimatedTokens: Math.ceil(JSON.stringify({ fields, selection, activeState }).length / 4)
    };
  },
  handlers: __spreadProps(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({}, CREATE.handlers), EDIT.handlers), STRUCTURE.handlers), CONTENT.handlers), EXPORT.handlers), {
    manageNodeSelection: async (ctx, args) => {
      const diagram = ctx.control;
      const { objectIds, selectMode = "multiple", multipleSelection } = args;
      const notFound = [];
      if (selectMode === "all") {
        diagram.selectAll();
      } else if (selectMode === "none") {
        diagram.clearSelection();
      } else if (objectIds !== void 0) {
        const objects = objectIds.flatMap((id) => {
          const found = diagram.getObject(id);
          if (found === void 0) {
            notFound.push(id);
          }
          return found === void 0 ? [] : [found];
        });
        if (objects.length === 0) {
          ctx.fail("InvalidArgument", "None of the requested Diagram objects exist.");
        }
        if (selectMode === "single") {
          diagram.select([objects[0]], false);
        } else {
          diagram.select(objects, multipleSelection !== false);
        }
      }
      const ids = selectedIds(diagram);
      return { selectedIds: ids, selectionCount: ids.length, notFound };
    },
    navigateAndZoomDiagram: async (ctx, args) => {
      const diagram = ctx.control;
      const { action, zoomFactor = 1.2, horizontalOffset = 0, verticalOffset = 0, focusPoint, bounds } = args;
      if (action === "zoom") {
        diagram.zoom(zoomFactor, focusPoint);
      } else if (action === "pan") {
        diagram.pan(horizontalOffset, verticalOffset, focusPoint);
      } else if (action === "reset") {
        diagram.reset();
      } else if (action === "fitToPage") {
        diagram.fitToPage();
      } else {
        const area = bounds != null ? bounds : ctx.fail("InvalidArgument", "bringIntoView needs bounds.");
        diagram.bringIntoView(__spreadProps(__spreadValues({}, area), { left: area.x, top: area.y, right: area.x + area.width, bottom: area.y + area.height }));
      }
      return { action, zoom: diagram.scrollSettings.currentZoom };
    },
    getDiagramData: async (ctx, args) => {
      const { format } = args;
      if ([...ctx.policy.fields.values()].some((f) => RESTRICTED.has(f.sensitivity))) {
        ctx.fail("FieldNotAllowed", "The app restricts a Diagram field that this content holds.");
      }
      const content = serialize(ctx, format);
      if (content.startsWith("data:") && content.length > MAX_IMAGE_CHARS) {
        ctx.fail("PayloadTooLarge", "The Diagram image is too large to return.");
      }
      return { format, mimeType: MIME_TYPES.get(format), content, size: content.length };
    }
  })
};

// node_modules/@syncfusion/ej2-react-webmcp/dist/webmcp/use-webmcp.js
var import_react = require("react");
function optionsKey(options) {
  return JSON.stringify(options, (_key, value) => typeof value === "function" ? "fn" : value);
}
function attach(control, options) {
  let handle;
  let waiting;
  const onCreated = () => {
    waiting == null ? void 0 : waiting.removeEventListener("created", onCreated);
    waiting = void 0;
    handle = WebMcp.register(control, options());
  };
  if (WebMcp.isReady(control)) {
    handle = WebMcp.register(control, options());
  } else if (typeof (control == null ? void 0 : control.addEventListener) === "function") {
    waiting = control;
    waiting.addEventListener("created", onCreated);
  }
  return () => {
    waiting == null ? void 0 : waiting.removeEventListener("created", onCreated);
    waiting = void 0;
    handle == null ? void 0 : handle.dispose();
    handle = void 0;
  };
}
function useWebMcp(ref, options) {
  const latest = (0, import_react.useRef)(options);
  latest.current = options;
  const key2 = optionsKey(options);
  (0, import_react.useEffect)(() => attach(ref.current, () => latest.current), [ref, key2]);
}
function EjsWebMcp(props) {
  useWebMcp(props.target, props.options);
  return (0, import_react.createElement)(import_react.Fragment, null, props.children);
}
