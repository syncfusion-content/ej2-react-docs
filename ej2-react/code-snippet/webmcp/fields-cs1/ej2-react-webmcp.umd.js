/* @syncfusion/ej2-react-webmcp preview bundle for this sample: WebMcp, GridWebMcp, useWebMcp. Generated; do not edit. */
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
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
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// <stdin>
var stdin_exports = {};
__export(stdin_exports, {
  EjsWebMcp: () => EjsWebMcp,
  GridWebMcp: () => GridWebMcp,
  WebMcp: () => WebMcp,
  useWebMcp: () => useWebMcp
});
module.exports = __toCommonJS(stdin_exports);

// node_modules/@syncfusion/ej2-webmcp/dist/webmcp.js
var import_ej2_base = require("@syncfusion/ej2-base");

// node_modules/@syncfusion/ej2-webmcp/dist/access.js
var STRICTEST = { webmcp: true, allowRawDataRead: false, revealPii: false, detectPii: true };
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
function accessOf(control) {
  var _a;
  return (_a = ACCESS.get(control)) != null ? _a : STRICTEST;
}
function forgetAccess(control) {
  ACCESS.delete(control);
}
function mayReach(level, access, use) {
  if (level === "public") {
    return true;
  }
  if (level === "internal") {
    return !access.webmcp || access.allowRawDataRead;
  }
  if (level === "pii") {
    return use === "name" || !access.webmcp && access.revealPii;
  }
  return false;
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
function isOneOf(value, allowed) {
  return typeof value === "string" && allowed.indexOf(value) !== -1;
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
function isSupportedKeyword(key, value, output) {
  if (ANNOTATIONS.has(key) || key === "const") {
    return true;
  }
  if (key === "type") {
    const types = Array.isArray(value) ? value : [value];
    return types.length > 0 && types.every((t) => typeof t === "string" && TYPE_CHECKS.has(t));
  }
  if (NUMBER_KEYWORDS.has(key)) {
    return typeof value === "number" && Number.isFinite(value);
  }
  if (COUNT_KEYWORDS.has(key)) {
    return Number.isInteger(value) && value >= 0;
  }
  if (key === "enum") {
    return Array.isArray(value) && value.length > 0;
  }
  if (key === "required") {
    return Array.isArray(value) && value.every((n) => typeof n === "string");
  }
  if (key === "additionalProperties") {
    return value === false || output && value === true;
  }
  return (key === "items" || key === "properties") && isPlainObject(value);
}
function findUnsupported(schema, path, output) {
  if (!isPlainObject(schema)) {
    return path || "/";
  }
  for (const [key, value] of Object.entries(schema)) {
    const at = pointer(path, key);
    if (!isSupportedKeyword(key, value, output)) {
      return at;
    }
    const children = key === "items" ? [[at, value]] : key === "properties" ? Object.entries(value).map(([name, child]) => [pointer(at, name), child]) : [];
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
function checkObject(value, kw, path, closed, output) {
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
      if (closed) {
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
  if (kw.has("enum") && !kw.get("enum").some((allowed) => jsonEqual(allowed, value))) {
    return fail(path, "not allowed");
  }
  if (kw.has("const") && !jsonEqual(kw.get("const"), value)) {
    return fail(path, "not allowed");
  }
  if (typeof value === "number") {
    for (const [key, ok, text] of NUMBER_RULES) {
      const bound = kw.get(key);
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
    for (const key of /* @__PURE__ */ new Set([full, full.slice(full.lastIndexOf(".") + 1)])) {
      const seen = index.get(key);
      index.set(key, seen === void 0 ? __spreadValues({}, rule) : {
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
  for (const [key, child] of entries) {
    const rule = key === null ? void 0 : index.get(matchKey(key));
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
  const hidden2 = (access == null ? void 0 : access.transport) === "webmcp" && access.allowRawDataRead !== true;
  const piiHidden = access !== void 0 && tool.mutability !== "ExternalExport" && (access.transport === "webmcp" || access.revealPii !== true);
  const names = ((_a = tool.fieldArguments) != null ? _a : []).flatMap((path) => valuesAt(args, path)).filter((v) => typeof v === "string");
  for (const name of names) {
    const rule = index.get(matchKey(name));
    if (hidden2 && (rule == null ? void 0 : rule.level) === "internal" || piiHidden && (rule == null ? void 0 : rule.level) === "pii") {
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
  const namesField = entries.some(([key]) => index.has(matchKey(key)));
  const isRecord = inArray || namesField || inRecord;
  const strict = options.undeclared === "excluded" && (namesField || inRecord);
  for (const [key, child] of entries) {
    const childLevel = (_c = (_b = (_a = index.get(matchKey(key))) == null ? void 0 : _a.level) != null ? _b : level) != null ? _c : isRecord && (typeof child !== "object" || child === null) ? strict ? "excluded" : "internal" : null;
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
    masked.set(key, kept);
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
    const missing = isStringArray(required) ? required.filter((p) => (granted == null ? void 0 : granted.has(p)) !== true || denied.has(p)) : [];
    return { allowed: false, error: new WebMcpError("PermissionDenied"), context, missing };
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
  const takeToken = (key, sessionRef) => {
    var _a;
    const t = now();
    const capacity = limitOf(limits.rateCalls, sessionRef);
    const bucket = (_a = buckets.get(key)) != null ? _a : { tokens: capacity, updatedAt: t };
    bucket.tokens = Math.min(capacity, bucket.tokens + (t - bucket.updatedAt) * capacity / limits.rateWindowMs);
    bucket.updatedAt = t;
    buckets.set(key, bucket);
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
  const issue = (key, offset) => {
    const t = now();
    for (const [handle2, entry2] of entries) {
      if (entry2.expiresAt <= t) {
        entries.delete(handle2);
      }
    }
    const sessionRef = key.session.sessionRef;
    if (!watched.has(sessionRef)) {
      watched.add(sessionRef);
      key.session.signal.addEventListener("abort", () => {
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
    entries.set(handle, { sessionRef, tool: key.tool, argsHash: key.argsHash, offset, expiresAt: t + CURSOR_TTL_MS });
    return handle;
  };
  const take = (cursor, key) => {
    const entry2 = typeof cursor === "string" ? entries.get(cursor) : void 0;
    if (entry2 === void 0) {
      return new WebMcpError("InvalidArgument");
    }
    entries.delete(cursor);
    const valid = entry2.expiresAt > now() && entry2.sessionRef === key.session.sessionRef && entry2.tool === key.tool && entry2.argsHash === key.argsHash;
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
    return Object.fromEntries(entries.map(([key, child]) => [key, sortKeys(child)]));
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
      if (Object.entries(owner).some(([key, value]) => binding.get(key) !== value)) {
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
function compareBindings(issued, fresh) {
  if (IDENTITY_BINDINGS.some((key) => issued[`${key}`] !== fresh[`${key}`])) {
    return new WebMcpError("ApprovalExpired");
  }
  if (issued.stateVersion !== "" && issued.argsHash === fresh.argsHash && issued.affectedCount !== fresh.affectedCount) {
    return new WebMcpError("Conflict");
  }
  return DATA_BINDINGS.some((key) => issued[`${key}`] !== fresh[`${key}`]) ? new WebMcpError("StaleState") : null;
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
function checkOperationKey(key) {
  return key === void 0 || typeof key === "string" && OPERATION_KEY.test(key) ? null : new WebMcpError("InvalidArgument", "Bad operation key.");
}
function createDuplicateStore(now) {
  const records2 = /* @__PURE__ */ new Map();
  const live = (key, sessionRef) => {
    const entry2 = records2.get(key);
    if (entry2 !== void 0 && now() - entry2.at >= RECORD_MS) {
      entry2.drop();
      return void 0;
    }
    return (entry2 == null ? void 0 : entry2.binding.sessionRef) === sessionRef ? entry2 : void 0;
  };
  return {
    has: (key, sessionRef) => live(key, sessionRef) !== void 0,
    find: (key, binding) => {
      const entry2 = live(key, binding.sessionRef);
      if (entry2 === void 0) {
        return void 0;
      }
      const same = entry2.binding.tool === binding.tool && entry2.binding.transport === binding.transport && entry2.binding.argsHash === binding.argsHash;
      return same ? entry2.result : new WebMcpError("IdempotencyConflict");
    },
    record: (key, binding, session) => {
      var _a;
      let settle = () => void 0;
      if (session.aborted) {
        return settle;
      }
      const result = new Promise((resolve) => {
        settle = resolve;
      });
      (_a = records2.get(key)) == null ? void 0 : _a.drop();
      const entry2 = {
        binding,
        result,
        at: now(),
        drop: () => {
          session.removeEventListener("abort", entry2.drop);
          records2.delete(key);
        }
      };
      session.addEventListener("abort", entry2.drop, { once: true });
      records2.set(key, entry2);
      for (const oldest of records2.values()) {
        if (records2.size <= MAX_RECORDS) {
          break;
        }
        oldest.drop();
      }
      return settle;
    },
    clear: () => {
      for (const entry2 of [...records2.values()]) {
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
    restoreCheckpoint: async (checkpoint) => {
      if (module2.restore === void 0) {
        throw new WebMcpError("ExecutionFailed");
      }
      await module2.restore(control, checkpoint);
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
  const key = input.operationKey;
  const slotless = typeof key === "string" && checkOperationKey(key) === null && input.recorded(key);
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
  return (_c = (_b = (_a = reject(4, checkArgumentLimits(args))) != null ? _a : reject(5, checkOperationKey(key))) != null ? _b : reject(5, validateArguments(args, spec.inputSchema))) != null ? _c : reject(6, checkFieldPolicy(args, input.fields, spec, input.progress.targets, input.mask));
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
  const fresh = await runPreview(env, call, context);
  if ("error" in fresh) {
    return fresh;
  }
  const mismatch = compareBindings(issued, await bindingOf(env, call, context, fresh));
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
  const list = Array.isArray(masked) ? masked : holder === null ? void 0 : new Map(Object.entries(holder)).get(input.field);
  let content;
  if (Array.isArray(list)) {
    const page2 = capResult(list, input.limiter.limits, input.offset);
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
  const key = progress.operationKey;
  if (key === void 0) {
    return null;
  }
  const found = duplicates.find(key, __spreadValues({ sessionRef: session.sessionRef }, call));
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
  const key = call.progress.operationKey;
  if (!("error" in approved) && key !== void 0) {
    call.progress.settle = duplicates.record(key, __spreadValues({ sessionRef: env.session.sessionRef }, binding), env.session.signal);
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
  const restore = async (saved2) => module2.restore(control, saved2);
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
      env.progress.hold = settled.then(noop, noop).then(() => restore(saved)).then(noop, env.onLateFailure);
    } else {
      await restore(saved).catch(() => {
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
  const key = { session: env.session, tool: spec.name, argsHash: progress.argsHash };
  const offset = call.cursor === void 0 ? 0 : cursors.take(call.cursor, key);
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
    key,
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
      recorded: (key) => progress.slotless = duplicates.has(key, session.sessionRef),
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
    const key = `${rule}|${events[events.length - 1].sessionRef}`;
    const t = now();
    if (t - ((_a2 = fired.get(key)) != null ? _a2 : -Infinity) < COOLDOWN_MS) {
      return;
    }
    fired.set(key, t);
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
  const off = { all: false, transports: /* @__PURE__ */ new Set(), listeners: /* @__PURE__ */ new Set() };
  const watchers = /* @__PURE__ */ new Set();
  const changed = () => notify(watchers);
  const pageSwitches = {
    covers: (transport) => off.all || off.transports.has(transport),
    listen: (onDisable) => {
      off.listeners.add(onDisable);
      return () => off.listeners.delete(onDisable);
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
    const view2 = { counted: false };
    const provider = createProvider(module2, control, given, {
      session,
      limiter,
      audit,
      pageSwitches: { covers: (t) => view2.counted && pageSwitches.covers(t), listen: pageSwitches.listen }
    });
    const counted = countedDeclarations(provider, (_a = given.transports) != null ? _a : ["webmcp"]);
    view2.counted = true;
    const taken = counted.find((d) => routes.has(d.name));
    const page2 = { tools: routes.size, bytes: 0 };
    registrations.forEach((r) => {
      page2.bytes += r.bytes;
    });
    const error = taken === void 0 ? limitError(counted, page2, limiter.limits) : new TypeError(`ej2-webmcp: ${taken.name} is taken.`);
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
      off.all = on;
    } else {
      off.transports[on ? "add" : "delete"](transport);
    }
    if (on) {
      [...off.listeners].forEach((onDisable) => onDisable());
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
  Object.keys(options).filter((key) => !KNOWN_OPTIONS.includes(key)).forEach((key) => console.warn(`ej2-webmcp: unknown option ${key}${key === "exposeTo" ? "; use exposedTo" : ""}.`));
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
  for (const [off, scope] of pendingSwitches) {
    if (off) {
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
  for (const key of ["signal", "approvalId", "operationKey"]) {
    if (given[`${key}`] !== void 0) {
      Object.assign(picked, { [key]: given[`${key}`] });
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
    restoreCheckpoint: (checkpoint) => provider.restoreCheckpoint(checkpoint)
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
  const view2 = aiSdkView(handle.provider);
  view2.webMcpPolicyApplied = true;
  const undo = target.registerControl(view2, {
    instanceName: options.name,
    enableWebMcp: false,
    allowRawDataRead: options.allowRawDataRead === true,
    allowedTools: view2.getToolDeclarations().map((d) => d.name),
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
  for (const key of Object.keys(options).filter((k) => !known.includes(k))) {
    const scored = known.map((k) => [k, k.toLowerCase() === key.toLowerCase() ? 0 : distance(k, key)]);
    const best = scored.filter((s) => s[1] <= 2).sort((x, y) => x[1] - y[1])[0];
    console.warn(best === void 0 ? `ej2-webmcp: unknown option ${key}.` : `ej2-webmcp: unknown option ${key}; did you mean ${best[0]}?`);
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
      const taken = conflict(accepted.values(), module2);
      if (taken !== void 0) {
        throw new TypeError(`ej2-webmcp: ${taken}.`);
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
    for (const [key] of known) {
      if (registry !== void 0 && FIXED.includes(key) || connection !== void 0 && CONNECTION.includes(key)) {
        console.warn(`ej2-webmcp: ${key} applies to a new page only; the running page keeps its value.`);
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
    const defaults = DEFAULTS.filter((key) => set.get(key) !== void 0).map((key) => [key, set.get(key)]);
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

// node_modules/@syncfusion/ej2-webmcp/dist/grid/focus.js
var LAST = /* @__PURE__ */ new WeakMap();
var WATCHED = /* @__PURE__ */ new WeakSet();
function trackFocus(grid) {
  if (!WATCHED.has(grid)) {
    WATCHED.add(grid);
    const touch = () => {
      LAST.set(grid, Date.now());
    };
    for (const event of ["focusin", "pointerdown", "keydown"]) {
      grid.element.addEventListener(event, touch);
    }
  }
}
function focusState(grid) {
  const at = LAST.get(grid);
  return __spreadValues({ focused: grid.element.contains(document.activeElement) }, at === void 0 ? {} : { lastInteractionAt: at });
}

// node_modules/@syncfusion/ej2-webmcp/dist/grid/catalog.js
var NO_ARGS = { type: "object", additionalProperties: false, properties: {} };
var COLUMN_ITEM = {
  type: "object",
  additionalProperties: false,
  properties: {
    field: { type: "string" },
    headerText: { type: "string" },
    type: { type: "string" },
    visible: { type: "boolean" },
    isPrimaryKey: { type: "boolean" },
    uid: { type: "string" }
  }
};
function itemsOf(output, records2) {
  if (records2) {
    return { type: "object", additionalProperties: true };
  }
  return output === "columns" ? COLUMN_ITEM : { type: "number" };
}
function read(name, description, output, permission, records2) {
  return {
    name,
    description,
    resultItemsField: output,
    mutability: "ReadOnly",
    access: "read",
    category: "read",
    readOnly: true,
    consequential: false,
    destructive: false,
    idempotent: true,
    returnsUntrustedContent: records2,
    rawDataRead: records2,
    requiredPermissions: [permission],
    inputSchema: NO_ARGS,
    outputSchema: {
      type: "object",
      additionalProperties: false,
      required: [output],
      properties: { [output]: { type: "array", items: itemsOf(output, records2) } }
    }
  };
}
var GRID_READ_TOOLS = [
  read("getSelectedRecords", "Returns the currently selected Grid records.", "selectedRecords", "grid.rows.read", true),
  read("getSelectedRowIndexes", "Returns the 0-based indexes of the selected Grid rows.", "selectedRowIndexes", "grid.rows.read", false),
  read("getCurrentViewRecords", "Returns the visible records on the current Grid page.", "currentViewRecords", "grid.data.read", true),
  read("getFilteredRecords", "Returns the records matching the active Grid filters.", "filteredRecords", "grid.data.read", true),
  read("getColumns", "Returns the Grid column definitions (field, headerText, type, visible, isPrimaryKey).", "columns", "grid.columns.read", false)
];
var GRID_OPERATOR_ALIASES = {
  "==": "equal",
  "===": "equal",
  "=": "equal",
  eq: "equal",
  "is_equal": "equal",
  "is-equal-to": "equal",
  "!=": "notequal",
  "<>": "notequal",
  "=/=": "notequal",
  neq: "notequal",
  "not_equal": "notequal",
  "not-equals": "notequal",
  "^": "startswith",
  "starts_with": "startswith",
  "starts-with": "startswith",
  "begins_with": "startswith",
  prefix: "startswith",
  "does_not_start_with": "doesnotstartwith",
  "not_starts_with": "doesnotstartwith",
  "$": "endswith",
  "ends_with": "endswith",
  "ends-with": "endswith",
  suffix: "endswith",
  "does_not_end_with": "doesnotendwith",
  "*": "contains",
  contain: "contains",
  has: "contains",
  includes: "contains",
  substring: "contains",
  "does_not_contain": "doesnotcontain",
  "not_contains": "doesnotcontain",
  excludes: "doesnotcontain",
  like: "like",
  wildcard: "wildcard",
  glob: "wildcard",
  match: "wildcard",
  ">": "greaterthan",
  gt: "greaterthan",
  "greater_than": "greaterthan",
  ">=": "greaterthanorequal",
  gte: "greaterthanorequal",
  "greater_or_equal": "greaterthanorequal",
  "<": "lessthan",
  lt: "lessthan",
  "less_than": "lessthan",
  "<=": "lessthanorequal",
  lte: "lessthanorequal",
  "less_or_equal": "lessthanorequal",
  null: "isnull",
  "is_null": "isnull",
  "is_nil": "isnull",
  "is-nil": "isnull",
  "not_null": "isnotnull",
  "is_not_null": "isnotnull",
  "is_not_nil": "isnotnull",
  empty: "isempty",
  "is_empty": "isempty",
  "is_blank": "isempty",
  "not_empty": "isnotempty",
  "is_not_empty": "isnotempty",
  "is_not_blank": "isnotempty"
};
var COLUMN = { type: "string", minLength: 1, maxLength: 256 };
var VALUE = { type: ["string", "number", "boolean", "null"], maxLength: 1024 };
var NAMES = { type: "array", items: { type: "string" } };
var CONFIRMATIONS = /* @__PURE__ */ new Map([
  ["navigateToPage", { pageNo: { type: "integer" } }],
  ["sortByColumn", { sortedColumns: { type: "array", items: {
    type: "object",
    additionalProperties: false,
    required: ["field", "direction"],
    properties: { field: { type: "string" }, direction: { type: "string" } }
  } } }],
  ["filterByColumn", { filteredFields: NAMES, filterCount: { type: "integer" } }],
  ["groupColumn", { groupedColumns: NAMES }],
  ["search", { searchActive: { type: "boolean" } }],
  ["selectRows", { selectedCount: { type: "integer" } }]
]);
var SAME_AS = /* @__PURE__ */ new Map([
  ["clearSorting", "sortByColumn"],
  ["clearFiltering", "filterByColumn"],
  ["ungroupColumn", "groupColumn"],
  ["clearSelection", "selectRows"]
]);
function confirmation(name) {
  var _a;
  const properties = CONFIRMATIONS.get((_a = SAME_AS.get(name)) != null ? _a : name);
  return { type: "object", additionalProperties: false, required: Object.keys(properties), properties };
}
function view(name, description, properties, required, selection = false, fieldArguments) {
  return __spreadValues({
    name,
    description,
    mutability: "ViewStateMutation",
    access: "write",
    category: selection ? "selection" : "view",
    readOnly: false,
    consequential: false,
    destructive: false,
    idempotent: true,
    returnsUntrustedContent: false,
    rawDataRead: false,
    requiredPermissions: [selection ? "grid.selection.update" : "grid.view.update"],
    inputSchema: { type: "object", additionalProperties: false, properties, required },
    outputSchema: confirmation(name)
  }, fieldArguments === void 0 ? {} : { fieldArguments });
}
var GRID_VIEW_TOOLS = [
  view("navigateToPage", "Navigates the Grid to a 1-based page number.", {
    pageNo: { type: "integer", minimum: 1 }
  }, ["pageNo"]),
  view("sortByColumn", "Sorts the Grid by a column in Ascending or Descending direction.", {
    columnName: COLUMN,
    direction: { type: "string", enum: ["Ascending", "Descending"] },
    isMultiSort: { type: "boolean" }
  }, ["columnName", "direction"], false, ["columnName"]),
  view("clearSorting", "Clears all active sorting from the Grid.", {}, []),
  view("filterByColumn", "Applies a filter predicate to a Grid column.", {
    fieldName: COLUMN,
    filterOperator: { type: "string", minLength: 1, maxLength: 32 },
    filterValue: {
      type: ["string", "number", "boolean", "null", "array"],
      items: VALUE,
      minItems: 1,
      maxItems: 100,
      maxLength: 1024
    },
    predicate: { type: "string", enum: ["and", "or"] },
    matchCase: { type: "boolean" },
    ignoreAccent: { type: "boolean" }
  }, ["fieldName", "filterOperator", "filterValue"], false, ["fieldName"]),
  view("clearFiltering", "Clears active filters from the Grid, or only those of the given fields.", {
    fields: { type: "array", items: COLUMN, minItems: 1, maxItems: 100 }
  }, [], false, ["fields[]"]),
  view("groupColumn", "Groups the Grid by the specified column field name.", { columnName: COLUMN }, ["columnName"], false, ["columnName"]),
  view("ungroupColumn", "Ungroups the Grid by the specified column field name.", { columnName: COLUMN }, ["columnName"], false, ["columnName"]),
  view("search", "Runs a full-text search across visible Grid columns; an empty text clears it.", {
    searchText: { type: "string", maxLength: 1024 }
  }, ["searchText"]),
  view("selectRows", "Selects one or more Grid rows by 0-based index on the current page.", {
    indexes: { type: "array", items: { type: "integer", minimum: 0 }, minItems: 1, maxItems: 100 }
  }, ["indexes"], true),
  view("clearSelection", "Clears all row and cell selections in the Grid.", {}, [], true)
];
var KEY = { type: ["string", "number"], maxLength: 256 };
var CELL = { type: ["string", "number", "boolean", "null"], maxLength: 4096 };
function edit(name, description, properties, required, action, fieldArguments) {
  return {
    name,
    description,
    mutability: "DataMutation",
    access: action === "delete" ? "destructive" : "write",
    category: "data-change",
    readOnly: false,
    consequential: true,
    destructive: action === "delete",
    idempotent: false,
    returnsUntrustedContent: false,
    rawDataRead: false,
    requiresConfirmation: true,
    requiredPermissions: [`grid.rows.${action}`],
    inputSchema: { type: "object", additionalProperties: false, properties, required },
    outputSchema: { type: "object", additionalProperties: false, properties: {} },
    fieldArguments
  };
}
var PAIRS = {
  type: "array",
  minItems: 1,
  maxItems: 100,
  items: { type: "object", additionalProperties: false, required: ["field", "value"], properties: { field: COLUMN, value: CELL } }
};
var GRID_EDIT_TOOLS = [
  edit("setCellValue", "Updates a single Grid cell value identified by primary key and field name.", {
    key: KEY,
    field: COLUMN,
    value: CELL
  }, ["key", "field", "value"], "update", ["field"]),
  edit("setRowData", "Updates the given fields of a Grid row identified by primary key.", { key: KEY, rowData: PAIRS }, ["key", "rowData"], "update", ["rowData[].field"]),
  edit("addRecord", "Inserts a new record into the Grid; the fields include its primary key.", {
    data: PAIRS,
    index: { type: "integer", minimum: 0 }
  }, ["data"], "create", ["data[].field"]),
  edit("deleteRecord", "Deletes one Grid record identified by primary key.", { fieldName: COLUMN, data: {
    type: "object",
    additionalProperties: false,
    required: ["key"],
    properties: { key: KEY }
  } }, ["data"], "delete", ["fieldName"])
];
var GRID_EXPORT_TOOL = {
  name: "exportGrid",
  description: "Exports Grid data to Excel, CSV, or PDF for the user, after approval; the result holds no record data.",
  mutability: "ExternalExport",
  access: "write",
  category: "export",
  readOnly: false,
  consequential: true,
  destructive: false,
  idempotent: false,
  returnsUntrustedContent: false,
  rawDataRead: false,
  // The core requires approval for every ExternalExport.
  requiresConfirmation: true,
  requiredPermissions: ["grid.rows.export"],
  fieldArguments: ["exportOptions.columns[]"],
  inputSchema: {
    type: "object",
    additionalProperties: false,
    required: ["exportType"],
    properties: {
      exportType: { type: "string", enum: ["excel", "csv", "pdf"] },
      exportOptions: {
        type: "object",
        additionalProperties: false,
        properties: {
          fileName: { type: "string", minLength: 1, maxLength: 128 },
          scope: { type: "string", enum: ["AllPages", "CurrentPage"] },
          columns: { type: "array", items: COLUMN, minItems: 1, maxItems: 100 },
          includeHiddenColumn: { type: "boolean" }
        }
      }
    }
  },
  outputSchema: {
    type: "object",
    additionalProperties: false,
    required: ["exportType", "fileName", "columns"],
    properties: {
      exportType: { type: "string" },
      fileName: { type: "string" },
      rowCount: { type: "integer" },
      columns: { type: "array", items: { type: "string" } }
    }
  }
};
function gridTool(name, description, kind, permission, input, required, output, additions = {}) {
  const reads = kind === "read" || kind === "raw";
  const approved = kind === "data" || kind === "external";
  return __spreadValues(__spreadProps(__spreadValues({
    name,
    description,
    mutability: reads ? "ReadOnly" : kind === "data" ? "DataMutation" : kind === "external" ? "ExternalExport" : "ViewStateMutation",
    access: reads ? "read" : "write",
    category: reads ? "read" : kind === "select" ? "selection" : kind === "data" ? "data-change" : kind === "external" ? "export" : "view",
    readOnly: reads,
    consequential: approved,
    destructive: false,
    idempotent: !approved,
    returnsUntrustedContent: kind === "raw",
    rawDataRead: kind === "raw"
  }, approved ? { requiresConfirmation: true } : {}), {
    requiredPermissions: [permission],
    inputSchema: { type: "object", additionalProperties: false, properties: input, required },
    outputSchema: { type: "object", additionalProperties: false, properties: output, required: Object.keys(output) }
  }), additions);
}
var OUTPUT = { columns: NAMES, piiColumns: NAMES, rowCount: { type: "integer" } };
var GRID_CLIPBOARD_PRINT_TOOLS = [
  gridTool("copy", "Copies the selected Grid rows to the clipboard, after approval.", "external", "grid.rows.export", { withHeader: { type: "boolean" } }, [], OUTPUT),
  gridTool("print", "Prints the Grid, after approval.", "external", "grid.rows.export", {}, [], OUTPUT)
];

// node_modules/@syncfusion/ej2-webmcp/dist/grid/columns.js
var INDEX = { type: "integer", minimum: 0 };
var FIELDS = { type: "array", items: COLUMN, minItems: 1, maxItems: 100 };
var RECORDS = { type: "array", items: { type: "object", additionalProperties: true } };
var ORDER = { columnOrder: NAMES };
var HIDDEN = { hiddenColumns: NAMES };
var COLS = "grid.columns.read";
var VIEW = "grid.view.update";
var GRID_COLUMN_TOOLS = [
  gridTool("getColumnByField", "Returns one Grid column definition by its field name.", "read", COLS, { field: COLUMN }, ["field"], { column: COLUMN_ITEM }, { fieldArguments: ["field"] }),
  gridTool("getColumnByUid", "Returns one Grid column definition by its uid.", "read", COLS, { uid: { type: "string", minLength: 1, maxLength: 256 } }, ["uid"], { column: COLUMN_ITEM }),
  gridTool("getPrimaryKeyFieldNames", "Returns the Grid primary key field names.", "read", COLS, {}, [], { primaryKeyFieldNames: NAMES }),
  gridTool("getColumnFieldNames", "Returns the Grid column field names.", "read", COLS, {}, [], { columnFieldNames: NAMES }),
  gridTool("getVisibleColumns", "Returns the visible Grid column definitions.", "read", COLS, {}, [], { visibleColumns: { type: "array", items: COLUMN_ITEM } }),
  gridTool("getBatchChanges", "Returns the pending Grid batch edits: added, changed and deleted records.", "raw", "grid.rows.read", {}, [], {
    batchChanges: {
      type: "object",
      additionalProperties: false,
      required: ["addedRecords", "changedRecords", "deletedRecords"],
      properties: { addedRecords: RECORDS, changedRecords: RECORDS, deletedRecords: RECORDS }
    }
  }),
  gridTool("showColumns", "Shows Grid columns by field name.", "view", VIEW, { fields: FIELDS }, ["fields"], HIDDEN, { fieldArguments: ["fields[]"] }),
  gridTool("hideColumns", "Hides Grid columns by field name.", "view", VIEW, { fields: FIELDS }, ["fields"], HIDDEN, { fieldArguments: ["fields[]"] }),
  gridTool("autoFitColumns", "Fits Grid column widths to their content; all columns when none are named.", "view", VIEW, {
    fields: FIELDS,
    startRowIndex: INDEX,
    endRowIndex: INDEX
  }, [], {}, { fieldArguments: ["fields[]"] }),
  gridTool("reorderColumns", "Moves a Grid column to the position of another column, by field name.", "view", VIEW, {
    fromFieldName: COLUMN,
    toFieldName: COLUMN
  }, ["fromFieldName", "toFieldName"], ORDER, { fieldArguments: ["fromFieldName", "toFieldName"] }),
  gridTool("reorderColumnByIndex", "Moves a Grid column from one 0-based column index to another.", "view", VIEW, {
    fromIndex: INDEX,
    toIndex: INDEX
  }, ["fromIndex", "toIndex"], ORDER),
  gridTool("refreshColumns", "Re-renders the Grid columns from their current definitions.", "view", VIEW, {}, [], {}),
  gridTool("openColumnChooser", "Opens the Grid column chooser for the user.", "view", VIEW, {}, [], {})
];
function gridColumns(h) {
  const one = (ctx, keep) => {
    var _a;
    return { column: (_a = h.columnsOf(ctx, keep, true).at(0)) != null ? _a : ctx.fail("InvalidArgument", "The Grid has no such column.") };
  };
  const fold2 = (name) => String(name).normalize("NFC").toLowerCase();
  const order = (ctx) => ({ columnOrder: h.shownNames(ctx, ctx.control.getColumns().map((c) => c.field)) });
  const hidden2 = (ctx) => ({ hiddenColumns: h.shownNames(ctx, ctx.control.getColumns().filter((c) => c.visible === false).map((c) => c.field)) });
  const showHide = (show) => async (ctx, args) => {
    const { fields } = args;
    fields.forEach((f) => h.column(ctx, f));
    await h.act(ctx, () => show ? ctx.control.showColumns(fields, "field") : ctx.control.hideColumns(fields, "field"));
    return hidden2(ctx);
  };
  const run = (method) => async (ctx) => {
    await h.act(ctx, () => method(ctx.control));
    return {};
  };
  return {
    getColumnByField: async (ctx, args) => one(ctx, (c) => fold2(c.field) === fold2(args.field)),
    getColumnByUid: async (ctx, args) => {
      const found = ctx.control.getColumnByUid(args.uid);
      return one(ctx, (c) => found !== void 0 && c === found);
    },
    getPrimaryKeyFieldNames: async (ctx) => ({ primaryKeyFieldNames: h.shownNames(ctx, ctx.control.getPrimaryKeyFieldNames()) }),
    getColumnFieldNames: async (ctx) => ({
      columnFieldNames: h.shownNames(ctx, h.columnsOf(ctx).map((c) => c.field))
    }),
    getVisibleColumns: async (ctx) => {
      const visible = ctx.control.getVisibleColumns();
      return { visibleColumns: h.columnsOf(ctx, (c) => visible.includes(c), true) };
    },
    getBatchChanges: async (ctx) => {
      var _a, _b, _c;
      const changes = ctx.control.getBatchChanges();
      return { batchChanges: {
        addedRecords: (_a = changes.addedRecords) != null ? _a : [],
        changedRecords: (_b = changes.changedRecords) != null ? _b : [],
        deletedRecords: (_c = changes.deletedRecords) != null ? _c : []
      } };
    },
    showColumns: showHide(true),
    hideColumns: showHide(false),
    autoFitColumns: async (ctx, args) => {
      const { fields, startRowIndex, endRowIndex } = args;
      (fields != null ? fields : []).forEach((f) => h.column(ctx, f));
      const names = fields != null ? fields : h.shownNames(ctx, ctx.control.getColumns().map((c) => c.field));
      ctx.control.autoFitColumns(names, startRowIndex, endRowIndex);
      return {};
    },
    reorderColumns: async (ctx, args) => {
      const { fromFieldName, toFieldName } = args;
      h.feature(ctx, ctx.control.allowReordering);
      [fromFieldName, toFieldName].forEach((f) => h.column(ctx, f, (c) => c.allowReordering));
      await h.act(ctx, () => ctx.control.reorderColumns(fromFieldName, toFieldName));
      return order(ctx);
    },
    reorderColumnByIndex: async (ctx, args) => {
      const { fromIndex, toIndex } = args;
      h.feature(ctx, ctx.control.allowReordering);
      if (Math.max(fromIndex, toIndex) >= ctx.control.getColumns().length) {
        ctx.fail("InvalidArgument", "Column index outside the Grid.");
      }
      await h.act(ctx, () => ctx.control.reorderColumnByIndex(fromIndex, toIndex));
      return order(ctx);
    },
    refreshColumns: run((grid) => grid.refreshColumns()),
    openColumnChooser: async (ctx) => {
      h.feature(ctx, ctx.control.showColumnChooser);
      ctx.control.openColumnChooser();
      return {};
    }
  };
}

// node_modules/@syncfusion/ej2-webmcp/dist/grid/bulk-edit.js
var UPDATE = "grid.rows.update";
var INDEX2 = { type: "integer", minimum: 0 };
var KEY2 = { type: ["string", "number"], maxLength: 256 };
var PAIRS2 = {
  type: "array",
  minItems: 1,
  maxItems: 100,
  items: {
    type: "object",
    additionalProperties: false,
    required: ["field", "value"],
    properties: { field: COLUMN, value: { type: ["string", "number", "boolean", "null"], maxLength: 4096 } }
  }
};
var COUNT = { affectedCount: { type: "integer" } };
var GRID_BULK_EDIT_TOOLS = [
  gridTool("saveBulkChanges", "Writes the same field values to several Grid rows by primary key, after approval.", "data", UPDATE, {
    keys: { type: "array", items: KEY2, minItems: 1, maxItems: 100 },
    changes: PAIRS2
  }, ["keys", "changes"], COUNT, { fieldArguments: ["changes[].field"] }),
  gridTool("changeDataSource", "Replaces the Grid data with the given records, after approval.", "data", UPDATE, {
    records: { type: "array", minItems: 1, maxItems: 1e3, items: {
      type: "object",
      additionalProperties: false,
      required: ["fields"],
      properties: { fields: PAIRS2 }
    } }
  }, ["records"], COUNT, { fieldArguments: ["records[].fields[].field"], defaultEnabled: false }),
  gridTool("reorderRows", "Moves Grid rows of the current page to another 0-based row index, after approval.", "data", UPDATE, {
    fromIndexes: { type: "array", items: INDEX2, minItems: 1, maxItems: 100 },
    toIndex: INDEX2
  }, ["fromIndexes", "toIndex"], COUNT)
];
function gridBulkEdit(h, stateHash) {
  const field = (ctx, name) => {
    h.column(ctx, name, (c) => c.allowEditing !== false && c.isPrimaryKey !== true);
    return ctx.control.getColumnByField(name).field;
  };
  const record = (ctx, pairs) => Object.fromEntries(pairs.map((p) => [field(ctx, p.field), p.value]));
  const local = (ctx) => Array.isArray(ctx.control.dataSource) ? ctx.control.dataSource : ctx.fail("NotReady", "Edits need local Grid data.");
  const plan2 = (ctx, tool, args) => {
    var _a;
    const grid = ctx.control;
    if (tool === "saveBulkChanges") {
      const { keys, changes } = args;
      h.feature(ctx, grid.editSettings.allowEditing === true);
      const after = record(ctx, changes);
      const id = (_a = grid.getPrimaryKeyFieldNames()[0]) != null ? _a : ctx.fail("InvalidArgument", "The Grid has no primary key.");
      const rows = keys.map((k) => {
        var _a2;
        return (_a2 = local(ctx).find((r) => String(new Map(Object.entries(r)).get(id)) === String(k))) != null ? _a2 : ctx.fail("InvalidArgument", "The Grid has no record with this key.");
      });
      return { count: rows.length, change: { keys, after }, run: () => grid.saveBulkChanges(after, rows) };
    }
    if (tool === "changeDataSource") {
      local(ctx);
      const rows = args.records.map((r) => record(ctx, r.fields));
      return { count: rows.length, change: { recordCount: rows.length }, run: () => grid.changeDataSource(rows) };
    }
    const { fromIndexes, toIndex } = args;
    h.feature(ctx, grid.allowRowDragAndDrop);
    const page2 = grid.pageSettings;
    const start = grid.allowPaging ? (page2.currentPage - 1) * page2.pageSize : 0;
    const shown = Math.min(local(ctx).length - start, grid.allowPaging ? page2.pageSize : Infinity);
    if ([...fromIndexes, toIndex].some((i) => i >= shown)) {
      ctx.fail("InvalidArgument", "Row index outside the current Grid page.");
    }
    return { count: fromIndexes.length, change: { fromIndexes, toIndex }, run: () => grid.reorderRows(fromIndexes, toIndex) };
  };
  const handler = (tool) => async (ctx, args) => {
    const { count, run } = plan2(ctx, tool, args);
    await h.act(ctx, run);
    return { affectedCount: count };
  };
  return {
    handlers: {
      saveBulkChanges: handler("saveBulkChanges"),
      changeDataSource: handler("changeDataSource"),
      reorderRows: handler("reorderRows")
    },
    preview: (ctx, tool, args) => {
      const { count, change } = plan2(ctx, tool, args);
      return { affectedCount: count, changes: [__spreadValues({ tool }, change)], expectedBaseStateHash: stateHash(ctx.control) };
    }
  };
}

// node_modules/@syncfusion/ej2-webmcp/dist/grid/edit.js
var RESTORE_WAIT_MS = 5e3;
function sameKey(a, b) {
  const plain = (v) => typeof v === "string" || typeof v === "number";
  return plain(a) && plain(b) && String(a) === String(b);
}
function fold(name) {
  return name.normalize("NFC").toLowerCase();
}
function columnOf(ctx, name) {
  return ctx.control.getColumns().find((c) => typeof c.field === "string" && fold(c.field) === fold(name));
}
function recordOf(ctx, pairs) {
  const record = new Map(pairs.map((p) => {
    var _a, _b;
    return [(_b = (_a = columnOf(ctx, p.field)) == null ? void 0 : _a.field) != null ? _b : p.field, p.value];
  }));
  return record.size === pairs.length ? Object.fromEntries(record) : ctx.fail("InvalidArgument", "A Grid field is given twice.");
}
function localData(grid) {
  const source = grid.dataSource;
  return Array.isArray(source) ? source : void 0;
}
function dataOf(ctx) {
  var _a;
  return (_a = localData(ctx.control)) != null ? _a : ctx.fail("NotReady", "Edits need local Grid data.");
}
function keyField(ctx) {
  var _a;
  return (_a = ctx.control.getPrimaryKeyFieldNames()[0]) != null ? _a : ctx.fail("InvalidArgument", "The Grid has no primary key.");
}
function recordIndex(ctx, key) {
  const field = keyField(ctx);
  const index = dataOf(ctx).findIndex((r) => sameKey(new Map(Object.entries(r)).get(field), key));
  return index >= 0 ? index : ctx.fail("InvalidArgument", "The Grid has no record with this key.");
}
function editable(ctx, allowed) {
  if (allowed !== true) {
    ctx.fail("InvalidArgument", "The Grid does not allow this edit.");
  }
}
function writable(ctx, fields, keyAllowed = false) {
  const key = keyField(ctx);
  for (const field of fields) {
    const column2 = columnOf(ctx, field);
    if (column2 === void 0) {
      ctx.fail("InvalidArgument", "The Grid has no such column.");
    }
    if (field === key && !keyAllowed || column2.allowEditing === false) {
      ctx.fail("READ_ONLY_FIELD", "Read-only field.");
    }
  }
}
function plan(ctx, tool, args) {
  var _a, _b, _c;
  const given = new Map(Object.entries(args));
  const data = dataOf(ctx);
  const settings = ctx.control.editSettings;
  const field = keyField(ctx);
  if (tool === "addRecord") {
    editable(ctx, settings.allowAdding);
    const record = recordOf(ctx, given.get("data"));
    writable(ctx, Object.keys(record), true);
    const key2 = new Map(Object.entries(record)).get(field);
    if (typeof key2 !== "string" && typeof key2 !== "number" || key2 === "" || data.some((r) => sameKey(new Map(Object.entries(r)).get(field), key2))) {
      ctx.fail("InvalidArgument", "A new Grid record needs a new primary key.");
    }
    return { index: Math.min((_a = given.get("index")) != null ? _a : 0, data.length), key: key2, after: __spreadValues({}, record) };
  }
  if (tool === "deleteRecord") {
    editable(ctx, settings.allowDeleting);
    const named = given.get("fieldName");
    if (named !== void 0 && fold(String(named)) !== fold(field)) {
      ctx.fail("InvalidArgument", "deleteRecord identifies the Grid record by its primary key.");
    }
    const index2 = recordIndex(ctx, given.get("data").key);
    const key2 = new Map(Object.entries(data.at(index2))).get(field);
    return { index: index2, key: key2, before: __spreadValues({}, data.at(index2)) };
  }
  editable(ctx, settings.allowEditing);
  const key = given.get("key");
  const index = recordIndex(ctx, key);
  const change = tool === "setCellValue" ? Object.fromEntries([[(_c = (_b = columnOf(ctx, given.get("field"))) == null ? void 0 : _b.field) != null ? _c : given.get("field"), given.get("value")]]) : recordOf(ctx, given.get("rowData"));
  writable(ctx, Object.keys(change));
  const current = new Map(Object.entries(data.at(index)));
  const before = Object.fromEntries(Object.keys(change).map((f) => [f, current.get(f)]));
  return { index, key, before, after: change };
}
async function update(ctx, act2, index, change) {
  const grid = ctx.control;
  const record = dataOf(ctx).at(index);
  const row = grid.getRowIndexByPrimaryKey(new Map(Object.entries(record)).get(keyField(ctx)));
  if (row >= 0) {
    await act2(ctx, () => grid.updateRow(row, __spreadValues(__spreadValues({}, record), change)));
  } else {
    Object.assign(record, change);
    await act2(ctx, () => grid.refresh());
  }
}
function applied(ctx, key, present) {
  const field = keyField(ctx);
  if (dataOf(ctx).some((r) => sameKey(new Map(Object.entries(r)).get(field), key)) !== present) {
    ctx.fail("ExecutionFailed", "The Grid did not apply the edit.");
  }
}
function gridEdits(act2) {
  const stateHash = (grid) => {
    var _a;
    const text = JSON.stringify((_a = localData(grid)) != null ? _a : null);
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
      hash = Math.imul(hash ^ text.charCodeAt(i), 16777619) >>> 0;
    }
    return `${text.length.toString(16)}-${hash.toString(16)}`;
  };
  return {
    handlers: {
      setCellValue: async (ctx, args) => {
        const { index, after } = plan(ctx, "setCellValue", args);
        await update(ctx, act2, index, after);
        return {};
      },
      setRowData: async (ctx, args) => {
        const { index, after } = plan(ctx, "setRowData", args);
        await update(ctx, act2, index, after);
        return {};
      },
      addRecord: async (ctx, args) => {
        const { index, key, after } = plan(ctx, "addRecord", args);
        await act2(ctx, () => ctx.control.addRecord(after, index));
        applied(ctx, key, true);
        return {};
      },
      deleteRecord: async (ctx, args) => {
        const { key } = plan(ctx, "deleteRecord", args);
        const field = keyField(ctx);
        await act2(ctx, () => ctx.control.deleteRecord(field, Object.fromEntries([[field, key]])));
        applied(ctx, key, false);
        return {};
      }
    },
    checkpoint: (grid) => {
      const data = localData(grid);
      if (data === void 0) {
        throw new Error("No local data.");
      }
      return { records: [...data], values: data.map((r) => __spreadValues({}, r)) };
    },
    restore: async (grid, saved) => {
      const { records: records2, values } = saved;
      const data = localData(grid);
      records2.forEach((record, i) => {
        Object.keys(record).forEach((k) => Reflect.deleteProperty(record, k));
        Object.assign(record, values.at(i));
      });
      data.splice(0, data.length, ...records2);
      let onComplete;
      let timer;
      const done = new Promise((resolve, reject) => {
        onComplete = () => resolve();
        timer = setTimeout(() => reject(new Error("The Grid did not refresh.")), RESTORE_WAIT_MS);
        grid.addEventListener("actionComplete", onComplete);
      });
      try {
        grid.refresh();
        await done;
      } finally {
        clearTimeout(timer);
        if (!grid.isDestroyed) {
          grid.removeEventListener("actionComplete", onComplete);
        }
      }
    },
    stateHash,
    preview: async (ctx, tool, args) => {
      const { index, key, before, after } = plan(ctx, tool, args);
      return {
        affectedCount: 1,
        changes: [__spreadValues(__spreadValues(__spreadValues({
          tool,
          key
        }, tool === "addRecord" ? { placement: { index } } : {}), before === void 0 ? {} : { before }), after === void 0 ? {} : { after })],
        expectedBaseStateHash: stateHash(ctx.control)
      };
    }
  };
}

// node_modules/@syncfusion/ej2-webmcp/dist/grid/edit-session.js
var UPDATE2 = "grid.rows.update";
var OPEN = /* @__PURE__ */ new WeakMap();
var TRACKED = /* @__PURE__ */ new WeakSet();
function trackEdits(grid) {
  if (!TRACKED.has(grid)) {
    TRACKED.add(grid);
    grid.addEventListener("actionComplete", (e) => {
      if (e.requestType === "beginEdit" || e.requestType === "add") {
        OPEN.set(grid, e.requestType === "add" ? [] : grid.getPrimaryKeyFieldNames().map((f) => e.rowData[`${f}`]));
      } else if (["save", "cancel", "delete", "refresh"].includes(`${e.requestType}`)) {
        OPEN.delete(grid);
      }
    });
  }
}
function editTargets(grid) {
  var _a;
  return ((_a = OPEN.get(grid)) != null ? _a : []).map(String);
}
var GRID_EDIT_SESSION_TOOLS = [
  gridTool("startEdit", "Opens the Grid editor on the selected row for the user.", "view", UPDATE2, {}, [], {}),
  gridTool("endEdit", "Saves the open Grid edit, after approval.", "data", UPDATE2, {}, [], { changed: { type: "boolean" } }),
  gridTool("closeEdit", "Closes the open Grid edit without saving.", "view", UPDATE2, {}, [], {})
];
function gridEditSession(h, stateHash) {
  const editing = (ctx) => h.feature(ctx, ctx.control.editSettings.allowEditing === true);
  return {
    handlers: {
      startEdit: async (ctx) => {
        editing(ctx);
        if (ctx.control.getSelectedRowIndexes().length === 0) {
          ctx.fail("InvalidArgument", "Select a Grid row first.");
        }
        await h.act(ctx, () => ctx.control.startEdit());
        return {};
      },
      endEdit: async (ctx) => {
        if (!OPEN.has(ctx.control)) {
          ctx.fail("InvalidArgument", "No Grid edit is open.");
        }
        const before = stateHash(ctx.control);
        await h.act(ctx, () => ctx.control.endEdit());
        return { changed: stateHash(ctx.control) !== before };
      },
      closeEdit: async (ctx) => {
        await h.act(ctx, () => ctx.control.closeEdit());
        return {};
      }
    },
    // The open editor's values aren't public, so the approval names the save, bound to the data it saves into.
    preview: (ctx) => ({
      affectedCount: 1,
      changes: [{ tool: "endEdit" }],
      expectedBaseStateHash: stateHash(ctx.control)
    })
  };
}

// node_modules/@syncfusion/ej2-webmcp/dist/grid/display.js
var VIEW2 = "grid.view.update";
var OFF = { defaultEnabled: false };
var GRID_DISPLAY_TOOLS = [
  gridTool("refresh", "Re-renders the Grid from its data.", "view", VIEW2, {}, [], {}, OFF),
  gridTool("refreshHeader", "Re-renders the Grid header row.", "view", VIEW2, {}, [], {}, OFF),
  gridTool("showSpinner", "Shows the Grid loading spinner.", "view", VIEW2, {}, [], {}, OFF),
  gridTool("hideSpinner", "Hides the Grid loading spinner.", "view", VIEW2, {}, [], {}, OFF),
  gridTool("enableToolbarItems", "Enables or disables Grid toolbar items by item id.", "view", VIEW2, {
    items: { type: "array", items: { type: "string", minLength: 1, maxLength: 256 }, minItems: 1, maxItems: 50 },
    enabled: { type: "boolean" }
  }, ["items", "enabled"], {}, OFF)
];
function gridDisplay(h) {
  const run = (method) => async (ctx) => {
    await h.act(ctx, () => method(ctx.control));
    return {};
  };
  return {
    refresh: run((grid) => grid.refresh()),
    refreshHeader: run((grid) => grid.refreshHeader()),
    showSpinner: run((grid) => grid.showSpinner()),
    hideSpinner: run((grid) => grid.hideSpinner()),
    enableToolbarItems: async (ctx, args) => {
      var _a;
      const { items, enabled } = args;
      h.feature(ctx, ((_a = ctx.control.toolbar) != null ? _a : []).length > 0);
      ctx.control.enableToolbarItems(items, enabled);
      return {};
    }
  };
}

// node_modules/@syncfusion/ej2-webmcp/dist/grid/grouping.js
var GRID_GROUPING_TOOLS = [
  gridTool("clearGrouping", "Removes all grouping from the Grid.", "view", "grid.view.update", {}, [], { groupedColumns: NAMES }),
  gridTool("groupExpandAll", "Expands every group of the Grid.", "view", "grid.view.update", {}, [], {}),
  gridTool("groupCollapseAll", "Collapses every group of the Grid.", "view", "grid.view.update", {}, [], {})
];
function gridGrouping(h) {
  const all = (expand) => async (ctx) => {
    h.feature(ctx, ctx.control.allowGrouping);
    await h.act(ctx, () => expand ? ctx.control.groupExpandAll() : ctx.control.groupCollapseAll());
    return {};
  };
  return {
    clearGrouping: async (ctx) => {
      await h.act(ctx, () => ctx.control.clearGrouping());
      return { groupedColumns: h.shownNames(ctx, ctx.control.groupSettings.columns) };
    },
    groupExpandAll: all(true),
    groupCollapseAll: all(false)
  };
}

// node_modules/@syncfusion/ej2-webmcp/dist/grid/row-pinning.js
var KEYS = { type: "array", items: { type: ["string", "number"], maxLength: 256 }, minItems: 1, maxItems: 100 };
var GRID_ROW_PINNING_TOOLS = [
  gridTool("pinRows", "Pins Grid rows of the current page to the top, by primary key.", "view", "grid.view.update", { keys: KEYS }, ["keys"], {}),
  gridTool("unpinRows", "Unpins Grid rows of the current page, by primary key.", "view", "grid.view.update", { keys: KEYS }, ["keys"], {})
];
function records(ctx, keys) {
  var _a;
  const field = (_a = ctx.control.getPrimaryKeyFieldNames()[0]) != null ? _a : ctx.fail("InvalidArgument", "The Grid has no primary key.");
  const view2 = ctx.control.getCurrentViewRecords();
  return keys.map((key) => {
    var _a2;
    return (_a2 = view2.find((r) => String(new Map(Object.entries(r)).get(field)) === String(key))) != null ? _a2 : ctx.fail("InvalidArgument", "The Grid has no record with this key on the current page.");
  });
}
function gridRowPinning() {
  const pin = (on) => async (ctx, args) => {
    const rows = records(ctx, args.keys);
    if (on) {
      ctx.control.pinRows(rows);
    } else {
      ctx.control.unpinRows(rows);
    }
    return {};
  };
  return { pinRows: pin(true), unpinRows: pin(false) };
}

// node_modules/@syncfusion/ej2-webmcp/dist/grid/selection.js
var INDEX3 = { type: "integer", minimum: 0 };
var SELECT = "grid.selection.update";
var GRID_SELECTION_TOOLS = [
  gridTool("selectCells", "Selects Grid cells by 0-based row index and column indexes on the current page.", "select", SELECT, {
    cells: { type: "array", minItems: 1, maxItems: 100, items: {
      type: "object",
      additionalProperties: false,
      required: ["rowIndex", "cellIndexes"],
      properties: {
        rowIndex: INDEX3,
        cellIndexes: { type: "array", items: INDEX3, minItems: 1, maxItems: 100 }
      }
    } }
  }, ["cells"], { selectedCellCount: { type: "integer" } }),
  gridTool("selectRowByRange", "Selects the Grid rows from a start to an end 0-based index on the current page.", "select", SELECT, {
    startIndex: INDEX3,
    endIndex: INDEX3
  }, ["startIndex"], { selectedCount: { type: "integer" } })
];
function gridSelection(h) {
  const selectable = (ctx, rows) => {
    h.feature(ctx, ctx.control.allowSelection);
    if (rows.some((i) => i >= ctx.control.getDataRows().length)) {
      ctx.fail("InvalidArgument", "Row index outside the current Grid page.");
    }
  };
  return {
    selectCells: async (ctx, args) => {
      const { cells } = args;
      const grid = ctx.control;
      selectable(ctx, cells.map((c) => c.rowIndex));
      if (grid.selectionSettings.mode !== "Cell" && grid.selectionSettings.mode !== "Both") {
        ctx.fail("InvalidArgument", "The Grid does not allow cell selection.");
      }
      if (cells.some((c) => c.cellIndexes.some((i) => i >= grid.getColumns().length))) {
        ctx.fail("InvalidArgument", "Column index outside the Grid.");
      }
      grid.selectCells(cells);
      const count = grid.getSelectedRowCellIndexes().reduce((n, c) => n + c.cellIndexes.length, 0);
      return count > 0 ? { selectedCellCount: count } : ctx.fail("ExecutionFailed", "The Grid did not select the cells.");
    },
    selectRowByRange: async (ctx, args) => {
      const { startIndex, endIndex } = args;
      const end = endIndex != null ? endIndex : startIndex;
      const grid = ctx.control;
      selectable(ctx, [startIndex, end]);
      if (end !== startIndex && grid.selectionSettings.type !== "Multiple") {
        ctx.fail("InvalidArgument", "The Grid allows one selected row.");
      }
      grid.selectRowsByRange(startIndex, end);
      const selected = grid.getSelectedRowIndexes();
      if (!selected.includes(startIndex) || !selected.includes(end)) {
        ctx.fail("ExecutionFailed", "The Grid did not select the rows.");
      }
      return { selectedCount: selected.length };
    }
  };
}

// node_modules/@syncfusion/ej2-webmcp/dist/grid/export.js
var EXTENSIONS = /* @__PURE__ */ new Map([["excel", "xlsx"], ["csv", "csv"], ["pdf", "pdf"]]);
var MASK2 = "***";
function isPii(ctx, field) {
  const key = field.normalize("NFC").toLowerCase();
  return [...ctx.policy.fields.values()].some((f) => f.name.normalize("NFC").toLowerCase() === key && f.sensitivity === "pii");
}
function isInternal(ctx, field) {
  const key = field.normalize("NFC").toLowerCase();
  const found = [...ctx.policy.fields.values()].find((f) => f.name.normalize("NFC").toLowerCase() === key);
  return found === void 0 || found.sensitivity === "internal";
}
function hidden(ctx, field) {
  const key = field.normalize("NFC").toLowerCase();
  return [...ctx.policy.fields.values()].some((f) => f.name.normalize("NFC").toLowerCase() === key && (f.sensitivity === "secret" || f.sensitivity === "excluded"));
}
function columnsOf(ctx, options) {
  const grid = ctx.control;
  const fields = options.columns === void 0 ? grid.getColumns().filter((c) => typeof c.field === "string" && c.field.length > 0 && (options.includeHiddenColumn === true || c.visible !== false)).map((c) => c.field) : options.columns.map((name) => {
    var _a;
    const found = grid.getColumns().find((c) => typeof c.field === "string" && c.field.normalize("NFC").toLowerCase() === name.normalize("NFC").toLowerCase());
    return (_a = found == null ? void 0 : found.field) != null ? _a : ctx.fail("InvalidArgument", "The Grid has no such column.");
  });
  const allowed = fields.filter((field) => !hidden(ctx, field));
  return allowed.length > 0 ? allowed : ctx.fail("InvalidArgument", "No column can be exported.");
}
async function rowCountOf(grid, options) {
  var _a;
  if (options.scope === "CurrentPage") {
    return grid.getCurrentViewRecords().length;
  }
  if (!Array.isArray(grid.dataSource)) {
    return void 0;
  }
  if (((_a = grid.filterSettings.columns) != null ? _a : []).length === 0 && !grid.searchSettings.key) {
    return grid.dataSource.length;
  }
  return (await grid.getFilteredRecords()).length;
}
function exportColumn(grid, field) {
  const column2 = grid.getColumns().find((c) => c.field === field);
  const settings = {
    headerText: column2.headerText,
    type: column2.type,
    format: column2.format,
    textAlign: column2.textAlign,
    width: column2.width
  };
  const kept = Object.entries(settings).filter(([, value]) => value !== void 0 && value !== null && value !== "");
  return __spreadValues({ field }, Object.fromEntries(kept));
}
function fileNameOf(ctx, given, extension) {
  if (given === void 0) {
    return `Export.${extension}`;
  }
  if (/[\\/:*?"<>|\u0000-\u001f]/.test(given) || given.includes("..")) {
    ctx.fail("InvalidArgument", "The file name must be a plain name, without a folder.");
  }
  const stem = given.replace(/\.(xlsx|xls|csv|pdf)$/i, "").trim();
  return stem.length > 0 ? `${stem}.${extension}` : ctx.fail("InvalidArgument", "The file name is empty.");
}
async function planExport(ctx, args) {
  var _a;
  const { exportType, exportOptions = {} } = args;
  const grid = ctx.control;
  if (!(exportType === "pdf" ? grid.allowPdfExport : grid.allowExcelExport)) {
    ctx.fail("InvalidArgument", "The Grid does not allow this export.");
  }
  const columns = columnsOf(ctx, exportOptions);
  const fileName = fileNameOf(ctx, exportOptions.fileName, EXTENSIONS.get(exportType));
  const props = __spreadValues({
    fileName,
    exportType: (_a = exportOptions.scope) != null ? _a : "AllPages",
    columns: columns.map((field) => exportColumn(grid, field))
  }, exportOptions.includeHiddenColumn === void 0 ? {} : { includeHiddenColumn: exportOptions.includeHiddenColumn });
  const piiColumns = columns.filter((field) => isPii(ctx, field));
  const maskedColumns = piiColumns.filter(() => !mayReach("pii", accessOf(grid), "value"));
  return { format: exportType, fileName, columns, rowCount: await rowCountOf(grid, exportOptions), props, piiColumns, maskedColumns };
}
async function previewExport(ctx, args) {
  const { format, fileName, columns, rowCount, piiColumns, maskedColumns } = await planExport(ctx, args);
  const flags = piiColumns.length > 0 ? { piiColumns, maskedColumns } : {};
  return { affectedCount: rowCount != null ? rowCount : 0, changes: [__spreadValues({ format, fileName, columns }, flags)] };
}
async function exportGrid(ctx, args) {
  const { format, fileName, columns, rowCount, props, maskedColumns } = await planExport(ctx, args);
  const grid = ctx.control;
  const event = format === "pdf" ? "pdfQueryCellInfo" : "excelQueryCellInfo";
  const masked = new Set(maskedColumns.map((f) => f.normalize("NFC").toLowerCase()));
  const scanned = new Set(accessOf(grid).detectPii === true ? columns.filter((f) => isInternal(ctx, f)).map((f) => f.normalize("NFC").toLowerCase()) : []);
  const mask = (cell) => {
    var _a;
    const field = typeof ((_a = cell == null ? void 0 : cell.column) == null ? void 0 : _a.field) === "string" ? cell.column.field.normalize("NFC").toLowerCase() : void 0;
    if (field !== void 0 && masked.has(field)) {
      cell.value = MASK2;
    } else if (field !== void 0 && scanned.has(field) && typeof cell.value === "string") {
      cell.value = maskDetected(cell.value);
    }
  };
  if (masked.size > 0 || scanned.size > 0) {
    grid.addEventListener(event, mask);
  }
  try {
    const started = format === "pdf" ? grid.pdfExport(props) : format === "csv" ? grid.csvExport(props) : grid.excelExport(props);
    if (started === null || started === void 0) {
      ctx.fail("InvalidArgument", "The Grid does not allow this export.");
    }
    await started;
  } finally {
    if ((masked.size > 0 || scanned.size > 0) && !grid.isDestroyed) {
      grid.removeEventListener(event, mask);
    }
  }
  return __spreadProps(__spreadValues({ exportType: format, fileName }, rowCount === void 0 ? {} : { rowCount }), { columns });
}
function planOutput(ctx, tool) {
  const grid = ctx.control;
  const shown = grid.getVisibleColumns().map((c) => c.field).filter((f) => typeof f === "string" && f !== "");
  const piiColumns = shown.filter((f) => isPii(ctx, f));
  const action = tool === "copy" ? "Copying" : "Printing";
  if (shown.some((f) => hidden(ctx, f))) {
    ctx.fail("InvalidArgument", `${action} is blocked: the Grid shows a protected column. Hide it and try again.`);
  }
  if (piiColumns.length > 0 && !mayReach("pii", accessOf(grid), "value")) {
    ctx.fail("InvalidArgument", `${action} is blocked: the Grid shows personal data (${piiColumns.join(", ")}) that ${tool === "copy" ? "a copy" : "a printout"} cannot mask. Hide ${piiColumns.length > 1 ? "those columns" : "that column"} and try again.`);
  }
  const rowCount = tool === "copy" ? grid.getSelectedRowIndexes().length : grid.getCurrentViewRecords().length;
  return { columns: shown, piiColumns, rowCount };
}
function previewOutput(ctx, tool) {
  const plan2 = planOutput(ctx, tool);
  return { affectedCount: plan2.rowCount, changes: [__spreadValues({ tool }, plan2)] };
}
function outputOf(tool) {
  return async (ctx, args) => {
    const plan2 = planOutput(ctx, tool);
    if (tool === "copy") {
      ctx.control.copy(args.withHeader === true);
    } else {
      ctx.control.print();
    }
    return plan2;
  };
}

// node_modules/@syncfusion/ej2-webmcp/dist/grid/grid-webmcp.js
var TOOLS = [
  ...GRID_READ_TOOLS,
  ...GRID_VIEW_TOOLS,
  ...GRID_EDIT_TOOLS,
  GRID_EXPORT_TOOL,
  ...GRID_COLUMN_TOOLS,
  ...GRID_GROUPING_TOOLS,
  ...GRID_ROW_PINNING_TOOLS,
  ...GRID_DISPLAY_TOOLS,
  ...GRID_SELECTION_TOOLS,
  ...GRID_EDIT_SESSION_TOOLS,
  ...GRID_BULK_EDIT_TOOLS,
  ...GRID_CLIPBOARD_PRINT_TOOLS
];
var ALIASES = new Map(Object.entries(GRID_OPERATOR_ALIASES));
var OPERATORS = new Set(ALIASES.values());
var WAIT_MS = 6e4;
async function act(ctx, start) {
  var _a, _b;
  const run = {};
  const onBegin = (args) => {
    if (run.begin === void 0) {
      run.begin = args;
      run.done = ctx.waitForEvent("actionComplete", WAIT_MS);
      run.done.catch(() => void 0);
    }
  };
  ctx.control.addEventListener("actionBegin", onBegin);
  try {
    start();
  } catch (error) {
    if (((_a = run.begin) == null ? void 0 : _a.cancel) !== true) {
      throw error;
    }
  } finally {
    ctx.control.removeEventListener("actionBegin", onBegin);
  }
  if (((_b = run.begin) == null ? void 0 : _b.cancel) === true) {
    ctx.fail("Cancelled", "The Grid action was cancelled.");
  }
  await run.done;
}
function operatorOf(ctx, given) {
  const key = given.toLowerCase();
  const operator = OPERATORS.has(key) ? key : ALIASES.get(key);
  return operator != null ? operator : ctx.fail("InvalidArgument", "Unknown filter operator.");
}
function listable(limits) {
  var _a, _b;
  const levels = new Map([...(_b = (_a = limits.fields) == null ? void 0 : _a.values()) != null ? _b : []].map((f) => [f.name.normalize("NFC").toLowerCase(), f.sensitivity]));
  return (field) => {
    var _a2;
    if (limits.fields === void 0) {
      return true;
    }
    const level = (_a2 = levels.get((field != null ? field : "").normalize("NFC").toLowerCase())) != null ? _a2 : "internal";
    return level === "public" || level === "pii" || level === "internal" && limits.allowRawDataRead === true;
  };
}
function column(ctx, field, allow = () => true) {
  const found = ctx.control.getColumnByField(field);
  if (found === void 0) {
    ctx.fail("InvalidArgument", "The Grid has no such column.");
  }
  if (allow(found) === false) {
    ctx.fail("InvalidArgument", "The Grid column does not allow this action.");
  }
}
function feature(ctx, enabled) {
  if (!enabled) {
    ctx.fail("InvalidArgument", "The Grid has this feature turned off.");
  }
}
function levelOf(ctx, field) {
  var _a, _b;
  const key = field.normalize("NFC").toLowerCase();
  return (_b = (_a = [...ctx.policy.fields.values()].find((f) => f.name.normalize("NFC").toLowerCase() === key)) == null ? void 0 : _a.sensitivity) != null ? _b : "internal";
}
function shownNames(ctx, fields) {
  const access = accessOf(ctx.control);
  return fields.filter((f) => typeof f === "string" && mayReach(levelOf(ctx, f), access, "name"));
}
var APP_SEARCH_FIELDS = /* @__PURE__ */ new WeakMap();
function scopeSearch(ctx, text) {
  var _a;
  const grid = ctx.control;
  const app = (_a = APP_SEARCH_FIELDS.get(grid)) != null ? _a : [...grid.searchSettings.fields];
  if (text === "") {
    if (APP_SEARCH_FIELDS.has(grid)) {
      grid.searchSettings.fields = app;
      APP_SEARCH_FIELDS.delete(grid);
    }
    return;
  }
  const access = accessOf(grid);
  const candidates = app.length > 0 ? app : grid.getColumnFieldNames().filter((f) => typeof f === "string" && f !== "");
  const allowed = candidates.filter((f) => mayReach(levelOf(ctx, f), access, "value"));
  if (allowed.length === 0) {
    ctx.fail("InvalidArgument", "No Grid column can be searched.");
  }
  APP_SEARCH_FIELDS.set(grid, app);
  grid.searchSettings.fields = allowed;
}
function sortState(ctx) {
  const columns = ctx.control.sortSettings.columns;
  const shown = shownNames(ctx, columns.map((c) => c.field));
  return { sortedColumns: columns.filter((c) => shown.includes(c.field)).map((c) => ({ field: c.field, direction: c.direction })) };
}
function filterState(ctx) {
  const columns = ctx.control.filterSettings.columns;
  return { filteredFields: [...new Set(shownNames(ctx, columns.map((c) => c.field)))], filterCount: columns.length };
}
function readable(ctx) {
  const access = accessOf(ctx.control);
  return ctx.control.getColumns().filter((c) => !(typeof c.field === "string" && c.field !== "" && !mayReach(levelOf(ctx, c.field), access, "name")));
}
function columnsOf2(ctx, keep = () => true, uid = false) {
  return readable(ctx).filter(keep).map((c) => (
    // A command column has no field and a null type: such keys are left out, so the exact outputSchema holds.
    Object.fromEntries(Object.entries({
      field: c.field,
      headerText: c.headerText,
      type: c.type,
      visible: c.visible !== false,
      isPrimaryKey: c.isPrimaryKey === true,
      uid: uid ? c.uid : void 0
    }).filter(([, value]) => value !== void 0 && value !== null))
  ));
}
var EDITS = gridEdits(act);
var HELPERS = { act, column, feature, columnsOf: columnsOf2, shownNames };
var SESSION = gridEditSession(HELPERS, EDITS.stateHash);
var BULK = gridBulkEdit(HELPERS, EDITS.stateHash);
var BULK_TOOLS = new Set(GRID_BULK_EDIT_TOOLS.map((t) => t.name));
var GridWebMcp = {
  controlType: "Grid",
  ej2ModuleName: "grid",
  isReady: (grid) => {
    const ready = !grid.isDestroyed && Boolean(grid.getContent());
    if (ready) {
      trackEdits(grid);
      trackFocus(grid);
    }
    return ready;
  },
  activeEditorTargets: editTargets,
  focusState,
  // A data source can hold more fields than the Grid has columns. Fields with no column (and not in the app's `fields`)
  // never reach the AI, on any transport: the AI sees at most what the Grid can show.
  undeclaredFields: "excluded",
  catalog: () => TOOLS,
  events: { destroyed: "destroyed" },
  checkpoint: EDITS.checkpoint,
  restore: EDITS.restore,
  stateHash: EDITS.stateHash,
  // An export previews what it would export; the edits preview their change.
  preview: (ctx, tool, args) => {
    if (tool === "exportGrid") {
      return previewExport(ctx, args);
    }
    if (tool === "copy" || tool === "print") {
      return Promise.resolve(previewOutput(ctx, tool));
    }
    if (tool === "endEdit") {
      return Promise.resolve(SESSION.preview(ctx));
    }
    return BULK_TOOLS.has(tool) ? Promise.resolve(BULK.preview(ctx, tool, args)) : EDITS.preview(ctx, tool, args);
  },
  subscribe: (grid, event, listener) => {
    grid.addEventListener(event, listener);
    return () => {
      if (!grid.isDestroyed) {
        grid.removeEventListener(event, listener);
      }
    };
  },
  fieldSchema: (grid) => grid.getColumns().filter((c) => typeof c.field === "string" && c.field.length > 0).map((c) => {
    const field = {
      name: c.field,
      type: c.type || "string",
      isPrimaryKey: c.isPrimaryKey === true,
      isReadOnly: c.allowEditing === false
    };
    if (field.isPrimaryKey) {
      field.sensitivity = "public";
    }
    return field;
  }),
  snapshot: (grid, limits) => {
    const shown = listable(limits);
    const fields = grid.getColumnFieldNames().filter((f) => typeof f === "string" && f.length > 0 && shown(f));
    const selection = grid.getSelectedRowIndexes().slice(0, limits.maxSelectionPreviewItems);
    const activeState = {
      currentPage: grid.pageSettings.currentPage,
      sortedColumns: (grid.sortSettings.columns || []).filter((c) => shown(c.field)).map((c) => ({ field: c.field, direction: c.direction })),
      filteredFields: (grid.filterSettings.columns || []).map((c) => c.field).filter(shown)
    };
    return {
      controlId: grid.element.id,
      controlType: "Grid",
      schemaSummary: { fields },
      currentSelection: selection,
      activeState,
      estimatedTokens: Math.ceil(JSON.stringify({ fields, selection, activeState }).length / 4)
    };
  },
  handlers: __spreadProps(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
    getSelectedRecords: async (ctx) => ({ selectedRecords: ctx.control.getSelectedRecords() }),
    getSelectedRowIndexes: async (ctx) => ({ selectedRowIndexes: ctx.control.getSelectedRowIndexes() }),
    getCurrentViewRecords: async (ctx) => ({ currentViewRecords: ctx.control.getCurrentViewRecords() }),
    getFilteredRecords: async (ctx) => {
      var _a;
      const grid = ctx.control;
      const active = grid.allowFiltering && ((_a = grid.filterSettings.columns) != null ? _a : []).length > 0 || !!grid.searchSettings.key;
      if (!active && Array.isArray(grid.dataSource)) {
        return { filteredRecords: grid.dataSource };
      }
      const filtered = active ? grid.getFilteredRecords() : grid.dataSource.executeQuery(grid.getDataModule().generateQuery(true));
      const value = await filtered;
      const records2 = Array.isArray(value) ? value : value == null ? void 0 : value.result;
      return Array.isArray(records2) ? { filteredRecords: records2 } : ctx.fail("ExecutionFailed", "The Grid data source returned no records.");
    },
    getColumns: async (ctx) => ({ columns: columnsOf2(ctx) }),
    navigateToPage: async (ctx, args) => {
      const { pageNo } = args;
      feature(ctx, ctx.control.allowPaging || pageNo === 1);
      await act(ctx, () => ctx.control.goToPage(pageNo));
      if (ctx.control.pageSettings.currentPage !== pageNo) {
        ctx.fail("InvalidArgument", "The Grid has no such page.");
      }
      return { pageNo };
    },
    sortByColumn: async (ctx, args) => {
      const { columnName, direction, isMultiSort } = args;
      feature(ctx, ctx.control.allowSorting);
      column(ctx, columnName, (c) => c.allowSorting);
      await act(ctx, () => ctx.control.sortColumn(columnName, direction, isMultiSort === true));
      return sortState(ctx);
    },
    clearSorting: async (ctx) => {
      await act(ctx, () => ctx.control.clearSorting());
      return sortState(ctx);
    },
    filterByColumn: async (ctx, args) => {
      const { fieldName, filterOperator, filterValue, predicate, matchCase, ignoreAccent } = args;
      feature(ctx, ctx.control.allowFiltering);
      column(ctx, fieldName, (c) => c.allowFiltering);
      const operator = operatorOf(ctx, filterOperator);
      const joined = predicate != null ? predicate : Array.isArray(filterValue) ? "or" : "and";
      const grid = ctx.control;
      const field = fieldName;
      const earlier = grid.filterSettings.columns.filter((c) => c.field === field);
      if (earlier.length === 0 || operator === "between" || operator === "in" || operator === "notin") {
        await act(ctx, () => grid.filterByColumn(field, operator, filterValue, joined, matchCase === true, ignoreAccent === true));
        return filterState(ctx);
      }
      const values = Array.isArray(filterValue) ? filterValue : [filterValue];
      const added = values.map((value) => ({
        field,
        operator,
        value,
        predicate: joined,
        matchCase: matchCase === true,
        ignoreAccent: ignoreAccent === true
      }));
      await act(ctx, () => {
        grid.filterSettings.columns = [...grid.filterSettings.columns, ...added];
        grid.dataBind();
      });
      return filterState(ctx);
    },
    clearFiltering: async (ctx, args) => {
      const { fields } = args;
      (fields != null ? fields : []).forEach((field) => column(ctx, field));
      await act(ctx, () => ctx.control.clearFiltering(fields));
      return filterState(ctx);
    },
    groupColumn: async (ctx, args) => {
      const { columnName } = args;
      feature(ctx, ctx.control.allowGrouping);
      column(ctx, columnName, (c) => c.allowGrouping);
      await act(ctx, () => ctx.control.groupColumn(columnName));
      return { groupedColumns: shownNames(ctx, ctx.control.groupSettings.columns) };
    },
    ungroupColumn: async (ctx, args) => {
      const { columnName } = args;
      column(ctx, columnName);
      await act(ctx, () => ctx.control.ungroupColumn(columnName));
      return { groupedColumns: shownNames(ctx, ctx.control.groupSettings.columns) };
    },
    search: async (ctx, args) => {
      const { searchText } = args;
      if (searchText !== "") {
        scopeSearch(ctx, searchText);
      }
      await act(ctx, () => ctx.control.search(searchText));
      if (searchText === "") {
        scopeSearch(ctx, searchText);
      }
      return { searchActive: Boolean(ctx.control.searchSettings.key) };
    },
    selectRows: async (ctx, args) => {
      const { indexes } = args;
      const grid = ctx.control;
      feature(ctx, grid.allowSelection);
      if (indexes.length > 1 && grid.selectionSettings.type !== "Multiple") {
        ctx.fail("InvalidArgument", "The Grid allows one selected row.");
      }
      if (indexes.some((i) => i >= grid.getDataRows().length)) {
        ctx.fail("InvalidArgument", "Row index outside the current Grid page.");
      }
      grid.selectRows(indexes);
      const selected = grid.getSelectedRowIndexes();
      if (!indexes.every((i) => selected.includes(i))) {
        ctx.fail("ExecutionFailed", "The Grid did not select the rows.");
      }
      return { selectedCount: selected.length };
    },
    clearSelection: async (ctx) => {
      ctx.control.clearSelection();
      return { selectedCount: ctx.control.getSelectedRowIndexes().length };
    }
  }, EDITS.handlers), gridColumns(HELPERS)), gridGrouping(HELPERS)), gridRowPinning()), gridDisplay(HELPERS)), gridSelection(HELPERS)), SESSION.handlers), BULK.handlers), {
    exportGrid,
    copy: outputOf("copy"),
    print: outputOf("print")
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
  const key = optionsKey(options);
  (0, import_react.useEffect)(() => attach(ref.current, () => latest.current), [ref, key]);
}
function EjsWebMcp(props) {
  useWebMcp(props.target, props.options);
  return (0, import_react.createElement)(import_react.Fragment, null, props.children);
}
