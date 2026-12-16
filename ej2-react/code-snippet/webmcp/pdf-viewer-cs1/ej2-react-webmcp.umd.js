/* @syncfusion/ej2-react-webmcp preview bundle for this sample: WebMcp, PdfViewerWebMcp, useWebMcp. Generated; do not edit. */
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
  var target3 = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target3[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target3[prop] = source[prop];
    }
  return target3;
};
var __export = (target3, all) => {
  for (var name in all)
    __defProp(target3, name, { get: all[name], enumerable: true });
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
  PdfViewerWebMcp: () => PdfViewerWebMcp,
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
  const records = /* @__PURE__ */ new Map();
  const live = (key, sessionRef) => {
    const entry2 = records.get(key);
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
      (_a = records.get(key)) == null ? void 0 : _a.drop();
      const entry2 = {
        binding,
        result,
        at: now(),
        drop: () => {
          session.removeEventListener("abort", entry2.drop);
          records.delete(key);
        }
      };
      session.addEventListener("abort", entry2.drop, { once: true });
      records.set(key, entry2);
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
    const started2 = now();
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
      durationMs: Math.max(0, now() - started2)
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
    const view = { counted: false };
    const provider = createProvider(module2, control, given, {
      session,
      limiter,
      audit,
      pageSwitches: { covers: (t) => view.counted && pageSwitches.covers(t), listen: pageSwitches.listen }
    });
    const counted = countedDeclarations(provider, (_a = given.transports) != null ? _a : ["webmcp"]);
    view.counted = true;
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
  const target3 = own != null ? own : page.aiRegistry;
  if (target3 === void 0) {
    console.warn("ej2-webmcp: the ai-sdk transport needs an aiRegistry (WebMcp.configure or register); its tools are offered on the other transports only.");
    (_a = page.onTransportUnavailable) == null ? void 0 : _a.call(page, { transport: "ai-sdk", reason: "ai-core-missing" });
    return () => void 0;
  }
  if (typeof (target3 == null ? void 0 : target3.registerControl) !== "function") {
    throw new TypeError("ej2-webmcp: aiRegistry needs a registerControl function.");
  }
  const view = aiSdkView(handle.provider);
  view.webMcpPolicyApplied = true;
  const undo = target3.registerControl(view, {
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

// node_modules/@syncfusion/ej2-webmcp/dist/pdfviewer/catalog.js
function pdfViewerTool(name, description, kind, permission, input, required, output, additions = {}) {
  const reads = kind === "read" || kind === "raw";
  const exports = kind === "export";
  const changes = !reads && !exports && kind !== "view";
  return __spreadValues(__spreadProps(__spreadValues(__spreadValues({
    name,
    description,
    mutability: reads ? "ReadOnly" : exports ? "ExternalExport" : changes ? "DataMutation" : "ViewStateMutation",
    access: kind === "destructive" ? "destructive" : reads ? "read" : "write",
    category: reads ? "read" : exports ? "export" : changes ? "data-change" : "view",
    readOnly: reads,
    consequential: changes || exports,
    destructive: kind === "destructive",
    idempotent: !changes && !exports,
    returnsUntrustedContent: kind === "raw",
    rawDataRead: kind === "raw"
  }, kind === "single" ? { singleItem: true } : {}), kind === "destructive" || exports ? { requiresConfirmation: true } : {}), {
    requiredPermissions: [permission],
    inputSchema: { type: "object", additionalProperties: false, properties: input, required },
    outputSchema: { type: "object", additionalProperties: false, properties: output, required: Object.keys(output) }
  }), additions);
}
var PAGE = { type: "integer", minimum: 1, maximum: 1e5 };
function pagesOf(ctx) {
  const count = ctx.control.pageCount;
  return count > 0 ? count : ctx.fail("NotReady", "The PdfViewer has no document loaded.");
}
function checkPage(ctx, page2) {
  if (page2 > pagesOf(ctx)) {
    ctx.fail("InvalidArgument", "The document has no such page.");
  }
}
function feature(ctx, available) {
  if (!available) {
    ctx.fail("InvalidArgument", "The PdfViewer has this feature turned off.");
  }
}
function boxOf(field) {
  const b = field.bounds;
  return [b.x, b.y, b.width, b.height];
}
function documentHash(viewer) {
  const fields = viewer.pageCount === 0 ? [] : viewer.retrieveFormFields().map((f) => [
    f.id,
    f.name,
    f.type,
    f.value,
    f.isReadOnly,
    f.isRequired,
    f.tooltip,
    f.maxLength,
    f.visibility,
    boxOf(f)
  ]);
  const text = JSON.stringify([viewer.annotationCollection, fields]);
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash = Math.imul(hash ^ text.charCodeAt(i), 16777619) >>> 0;
  }
  return `${text.length.toString(16)}-${hash.toString(16)}`;
}
var IRREVERSIBLE = /* @__PURE__ */ new WeakSet();
function markIrreversible(viewer) {
  IRREVERSIBLE.add(viewer);
}
function irreversibleSinceCheckpoint(viewer) {
  const changed = IRREVERSIBLE.has(viewer);
  IRREVERSIBLE.delete(viewer);
  return changed;
}

// node_modules/@syncfusion/ej2-webmcp/dist/pdfviewer/read.js
var MAX_TEXT_PAGES = 10;
var TEXT = { type: "string" };
var NUMBER = { type: "number" };
var BOOLEAN = { type: "boolean" };
var list = (properties) => ({
  type: "array",
  items: { type: "object", additionalProperties: false, properties }
});
var ONE_PAGE = { pageNumber: PAGE };
var PDF_VIEWER_READ_TOOLS = [
  pdfViewerTool("getPageInfo", "Returns the size and rotation of one page of the PdfViewer document, and its page count.", "read", "pdfviewer.document.read", ONE_PAGE, ["pageNumber"], { pageNumber: NUMBER, width: NUMBER, height: NUMBER, rotation: NUMBER, pageCount: NUMBER }),
  pdfViewerTool("getPageText", `Returns the text of up to ${MAX_TEXT_PAGES} pages of the PdfViewer document (1-based, endPage inclusive).`, "raw", "pdfviewer.text.read", { startPage: PAGE, endPage: PAGE }, ["startPage"], { pages: list({ pageNumber: NUMBER, text: TEXT }) }, { resultItemsField: "pages" }),
  pdfViewerTool("getFormFields", "Returns the form fields of the PdfViewer document with their values, optionally for one page.", "raw", "pdfviewer.forms.read", ONE_PAGE, [], {
    formFields: list({
      id: TEXT,
      name: TEXT,
      type: TEXT,
      value: TEXT,
      isReadOnly: BOOLEAN,
      isRequired: BOOLEAN,
      pageNumber: NUMBER
    })
  }, { resultItemsField: "formFields" }),
  pdfViewerTool("getAnnotations", "Returns the annotations of the PdfViewer document, optionally for one page.", "raw", "pdfviewer.annotations.read", ONE_PAGE, [], {
    annotations: list({ id: TEXT, type: TEXT, subject: TEXT, author: TEXT, content: TEXT, pageNumber: NUMBER })
  }, { resultItemsField: "annotations" }),
  pdfViewerTool("getBookmarks", "Returns the bookmarks of the PdfViewer document with their target pages.", "read", "pdfviewer.document.read", {}, [], { bookmarks: list({ id: NUMBER, title: TEXT, pageNumber: NUMBER, level: NUMBER }) }, { resultItemsField: "bookmarks", returnsUntrustedContent: true })
];
function optionalText(name, value) {
  return typeof value === "string" ? { [name]: value } : {};
}
function bookmarksOf(viewer) {
  const found = viewer.bookmark.getBookmarks();
  if (found === void 0) {
    return [];
  }
  const targets = new Map(Object.entries(found.bookmarksDestination.bookMarkDestination));
  const out = [];
  const walk = (nodes, level) => nodes.forEach((node) => {
    const target3 = targets.get(String(node.Id));
    out.push({ id: node.Id, title: node.Title, pageNumber: target3.PageIndex + 1, level });
    walk(node.Child, level + 1);
  });
  walk(found.bookmarks.bookMark, 0);
  return out;
}
function pdfViewerReads() {
  return {
    getPageInfo: async (ctx, args) => {
      const { pageNumber } = args;
      checkPage(ctx, pageNumber);
      const info = ctx.control.getPageInfo(pageNumber - 1);
      return { pageNumber, width: info.width, height: info.height, rotation: info.rotation, pageCount: ctx.control.pageCount };
    },
    getPageText: async (ctx, args) => {
      const { startPage, endPage = startPage } = args;
      checkPage(ctx, endPage);
      if (endPage < startPage || endPage - startPage >= MAX_TEXT_PAGES) {
        ctx.fail("InvalidArgument", `Give a page range of 1 to ${MAX_TEXT_PAGES} pages.`);
      }
      const pages = [];
      for (let page2 = startPage; page2 <= endPage; page2++) {
        const { pageText } = await ctx.control.extractText(page2 - 1, "TextOnly");
        pages.push({ pageNumber: page2, text: pageText });
      }
      return { pages };
    },
    getFormFields: async (ctx, args) => {
      const { pageNumber } = args;
      pagesOf(ctx);
      const formFields = ctx.control.retrieveFormFields().filter((f) => pageNumber === void 0 || f.pageNumber === pageNumber).map((f) => ({
        id: f.id,
        name: f.name,
        type: String(f.type),
        value: String(f.value),
        isReadOnly: f.isReadOnly === true,
        isRequired: f.isRequired === true,
        pageNumber: f.pageNumber
      }));
      return { formFields };
    },
    getAnnotations: async (ctx, args) => {
      const { pageNumber } = args;
      pagesOf(ctx);
      const annotations = ctx.control.annotationCollection.filter((a) => pageNumber === void 0 || a.pageNumber + 1 === pageNumber).map((a) => __spreadValues(__spreadValues(__spreadValues(__spreadValues({
        id: String(a.annotationId),
        type: String(a.shapeAnnotationType)
      }, Number.isFinite(a.pageNumber) ? { pageNumber: a.pageNumber + 1 } : {}), optionalText("subject", a.subject)), optionalText("author", a.author)), optionalText("content", a.note)));
      return { annotations };
    },
    getBookmarks: async (ctx) => {
      pagesOf(ctx);
      feature(ctx, ctx.control.bookmark !== void 0 && ctx.control.enableBookmark);
      return { bookmarks: bookmarksOf(ctx.control) };
    }
  };
}

// node_modules/@syncfusion/ej2-webmcp/dist/pdfviewer/view.js
var VIEW = "pdfviewer.view.update";
var NUMBER2 = { type: "number" };
var MOVE_MS = 1e3;
var TARGETS = ["page", "first", "last", "next", "previous"];
var PDF_VIEWER_VIEW_TOOLS = [
  pdfViewerTool("goToPage", "Moves the PdfViewer to a page (1-based), or to the first, last, next or previous page.", "view", VIEW, { target: { type: "string", enum: TARGETS }, pageNumber: PAGE }, ["target"], { pageNumber: NUMBER2, pageCount: NUMBER2 }),
  pdfViewerTool("goToBookmark", "Moves the PdfViewer to the target of a bookmark, by the id getBookmarks returns.", "view", VIEW, { bookmarkId: { type: "integer", minimum: 0 } }, ["bookmarkId"], { bookmarkId: NUMBER2, pageNumber: NUMBER2 }),
  pdfViewerTool("searchText", "Highlights the matches of a text in the PdfViewer document and returns how many each page has.", "view", VIEW, { searchText: { type: "string", minLength: 1, maxLength: 256 }, matchCase: { type: "boolean" } }, ["searchText"], {
    totalMatches: NUMBER2,
    pages: { type: "array", items: { type: "object", additionalProperties: false, properties: { pageNumber: NUMBER2, matches: NUMBER2 } } }
  }),
  pdfViewerTool("setZoom", "Sets the PdfViewer zoom in percent, zooms in or out, or fits the page or its width.", "view", VIEW, {
    mode: { type: "string", enum: ["absolute", "in", "out", "fitPage", "fitWidth"] },
    zoomValue: { type: "number", minimum: 10, maximum: 400 }
  }, ["mode"], { zoomValue: NUMBER2 })
];
var ZOOM = /* @__PURE__ */ new WeakMap();
function trackZoom(viewer) {
  if (!ZOOM.has(viewer)) {
    ZOOM.set(viewer, viewer.zoomValue);
    viewer.addEventListener("zoomChange", (args) => ZOOM.set(viewer, args.zoomValue));
  }
}
async function moveTo(ctx, page2, move) {
  for (let attempt = 0; attempt < 3 && ctx.control.currentPageNumber !== page2; attempt++) {
    const changed = ctx.waitForEvent("pageChange", MOVE_MS);
    move();
    await changed.catch(() => void 0);
  }
  if (ctx.control.currentPageNumber !== page2) {
    ctx.fail("ExecutionFailed", "The PdfViewer did not move to the page.");
  }
}
function pdfViewerView() {
  return {
    goToPage: async (ctx, args) => {
      var _a;
      const { target: target3, pageNumber } = args;
      const count = pagesOf(ctx);
      const viewer = ctx.control;
      feature(ctx, viewer.enableNavigation);
      const current = viewer.currentPageNumber;
      const page2 = (_a = (/* @__PURE__ */ new Map([
        ["page", pageNumber],
        ["first", 1],
        ["last", count],
        ["next", Math.min(current + 1, count)],
        ["previous", Math.max(current - 1, 1)]
      ])).get(target3)) != null ? _a : ctx.fail("InvalidArgument", "Give the pageNumber to go to.");
      checkPage(ctx, page2);
      await moveTo(ctx, page2, () => viewer.navigation.goToPage(page2));
      return { pageNumber: page2, pageCount: count };
    },
    goToBookmark: async (ctx, args) => {
      var _a;
      const { bookmarkId } = args;
      pagesOf(ctx);
      const viewer = ctx.control;
      feature(ctx, viewer.enableBookmark);
      const found = viewer.bookmark.getBookmarks();
      const target3 = (_a = found === void 0 ? void 0 : new Map(Object.entries(found.bookmarksDestination.bookMarkDestination)).get(String(bookmarkId))) != null ? _a : ctx.fail("InvalidArgument", "The document has no such bookmark.");
      await moveTo(ctx, target3.PageIndex + 1, () => viewer.bookmark.goToBookmark(target3.PageIndex, target3.Y));
      return { bookmarkId, pageNumber: target3.PageIndex + 1 };
    },
    searchText: async (ctx, args) => {
      const { searchText, matchCase = false } = args;
      pagesOf(ctx);
      const viewer = ctx.control;
      feature(ctx, viewer.enableTextSearch);
      const pages = (await viewer.textSearch.findTextAsync(searchText, matchCase)).map((r) => ({
        pageNumber: r.pageIndex + 1,
        matches: r.bounds.length
      })).filter((p) => p.matches > 0);
      viewer.textSearch.searchText(searchText, matchCase);
      return { totalMatches: pages.reduce((sum, p) => sum + p.matches, 0), pages };
    },
    setZoom: async (ctx, args) => {
      const { mode, zoomValue } = args;
      pagesOf(ctx);
      const viewer = ctx.control;
      feature(ctx, viewer.enableMagnification);
      trackZoom(viewer);
      const actions = /* @__PURE__ */ new Map([
        ["absolute", () => viewer.magnification.zoomTo(zoomValue != null ? zoomValue : ctx.fail("InvalidArgument", "Give the zoomValue in percent."))],
        ["in", () => viewer.magnification.zoomIn()],
        ["out", () => viewer.magnification.zoomOut()],
        ["fitPage", () => viewer.magnification.fitToPage()],
        ["fitWidth", () => viewer.magnification.fitToWidth()]
      ]);
      actions.get(mode)();
      return { zoomValue: ZOOM.get(viewer) };
    }
  };
}

// node_modules/@syncfusion/ej2-webmcp/dist/pdfviewer/annotations.js
var COORD = { type: "number", minimum: 0, maximum: 2e4 };
var BOX = {
  type: "object",
  additionalProperties: false,
  required: ["x", "y", "width", "height"],
  properties: { x: COORD, y: COORD, width: { type: "number", minimum: 1, maximum: 2e4 }, height: { type: "number", minimum: 1, maximum: 2e4 } }
};
var COLOR = { type: "string", minLength: 7, maxLength: 7 };
var HEX = /^#[0-9a-fA-F]{6}$/;
var TEXT2 = { type: "string" };
var ITEM = { id: TEXT2, type: TEXT2, pageNumber: { type: "number" } };
var IDS = { type: "array", items: { type: "string", minLength: 1, maxLength: 128 }, minItems: 1, maxItems: 50 };
var STYLE = {
  strokeColor: COLOR,
  fillColor: COLOR,
  opacity: { type: "number", minimum: 0, maximum: 1 },
  thickness: { type: "number", minimum: 0, maximum: 50 },
  content: { type: "string", maxLength: 2e3 },
  fontSize: { type: "number", minimum: 4, maximum: 144 },
  fontColor: COLOR
};
var POINTS = {
  type: "array",
  minItems: 2,
  maxItems: 50,
  items: { type: "object", additionalProperties: false, required: ["x", "y"], properties: { x: COORD, y: COORD } }
};
var SHAPES = ["Rectangle", "Circle"];
var LINES = ["Line", "Arrow", "Polygon"];
var MARKUP = ["Highlight", "Underline", "Strikethrough", "Squiggly"];
var TYPES = [...SHAPES, ...LINES, ...MARKUP, "FreeText", "StickyNotes", "Stamp"];
var STAMPS = [
  "Approved",
  "NotApproved",
  "Draft",
  "Final",
  "Completed",
  "Confidential",
  "ForPublicRelease",
  "NotForPublicRelease",
  "ForComment",
  "Void",
  "PreliminaryResults",
  "InformationOnly"
];
var PDF_VIEWER_ANNOTATION_TOOLS = [
  pdfViewerTool("addAnnotation", "Adds one annotation to a page of the PdfViewer document. Lines need points, other types need bounds.", "single", "pdfviewer.annotations.write", __spreadValues({
    type: { type: "string", enum: TYPES },
    pageNumber: PAGE,
    bounds: BOX,
    points: POINTS,
    stamp: { type: "string", enum: STAMPS }
  }, STYLE), ["type", "pageNumber"], ITEM),
  pdfViewerTool("updateAnnotation", "Changes the bounds, colours, opacity, thickness, text or font of one PdfViewer annotation.", "single", "pdfviewer.annotations.write", {
    id: { type: "string", minLength: 1, maxLength: 128 },
    changes: { type: "object", additionalProperties: false, properties: __spreadValues({ bounds: BOX }, STYLE) }
  }, ["id", "changes"], ITEM),
  pdfViewerTool("deleteAnnotations", "Deletes PdfViewer annotations by id, after approval.", "destructive", "pdfviewer.annotations.delete", { ids: IDS }, ["ids"], { deletedIds: { type: "array", items: TEXT2 } })
];
function annotationsOf(viewer) {
  return viewer.annotationCollection;
}
function itemOf(a) {
  return { id: a.annotationId, type: a.shapeAnnotationType, pageNumber: a.pageNumber + 1 };
}
function checkColors(ctx, given) {
  for (const key of ["strokeColor", "fillColor", "fontColor"]) {
    const value = new Map(Object.entries(given)).get(key);
    if (value !== void 0 && !HEX.test(String(value))) {
      ctx.fail("InvalidArgument", "Colours are #rrggbb.");
    }
  }
}
function writable(ctx) {
  checkPage(ctx, 1);
  feature(ctx, ctx.control.enableAnnotation && ctx.control.annotation !== void 0);
  if (ctx.control.annotationSettings.isLock === true) {
    ctx.fail("READ_ONLY_FIELD", "The PdfViewer locks its annotations.");
  }
}
function target(ctx, id, kind = () => true) {
  var _a;
  const found = annotationsOf(ctx.control).find((a) => a.annotationId === id && kind(a));
  if (found === void 0) {
    return ctx.fail("InvalidArgument", "The PdfViewer has no such annotation.");
  }
  if (found.isLock === true || ((_a = found.annotationSettings) == null ? void 0 : _a.isLock) === true) {
    ctx.fail("READ_ONLY_FIELD", "The annotation is locked.");
  }
  return found;
}
function addedSince(ctx, before) {
  const added = annotationsOf(ctx.control).filter((a) => !before.has(a.annotationId));
  return added.length > 0 ? added : ctx.fail("ExecutionFailed", "The PdfViewer did not add the annotation.");
}
function update(ctx, a, patch) {
  const before = JSON.stringify(a);
  ctx.control.annotation.updateAnnotation(__spreadValues(__spreadValues({}, a), patch));
  const after = annotationsOf(ctx.control).find((x) => x.annotationId === a.annotationId);
  if (after === void 0 || JSON.stringify(after) === before) {
    ctx.fail("ExecutionFailed", "The PdfViewer did not change the annotation.");
  }
  return itemOf(after);
}
function boundsPatch(old, b) {
  return { bounds: __spreadProps(__spreadValues({}, old), {
    x: b.x,
    y: b.y,
    left: b.x,
    top: b.y,
    width: b.width,
    height: b.height,
    right: b.x + b.width,
    bottom: b.y + b.height
  }) };
}
function settingsOf(ctx, args) {
  const _a = args, { type, pageNumber, bounds, points, stamp, content } = _a, style = __objRest(_a, ["type", "pageNumber", "bounds", "points", "stamp", "content"]);
  const base = __spreadProps(__spreadValues({}, style), { pageNumber, author: ctx.control.annotationSettings.author });
  if (LINES.includes(type)) {
    return points === void 0 || type === "Polygon" && points.length < 3 ? ctx.fail("InvalidArgument", "This annotation type needs points.") : __spreadProps(__spreadValues({}, base), { vertexPoints: points });
  }
  if (bounds === void 0) {
    return ctx.fail("InvalidArgument", "This annotation type needs bounds.");
  }
  if (MARKUP.includes(type)) {
    return __spreadProps(__spreadValues({}, base), { bounds: [bounds] });
  }
  return __spreadValues(__spreadProps(__spreadValues({}, base), {
    offset: { x: bounds.x, y: bounds.y },
    width: bounds.width,
    height: bounds.height
  }), type === "FreeText" ? { defaultText: content != null ? content : "" } : {});
}
function pdfViewerAnnotations() {
  return {
    addAnnotation: async (ctx, args) => {
      var _a;
      const given = args;
      writable(ctx);
      checkPage(ctx, given.pageNumber);
      checkColors(ctx, given);
      const settings = settingsOf(ctx, given);
      const before = new Set(annotationsOf(ctx.control).map((a) => a.annotationId));
      ctx.control.annotation.addAnnotation(given.type, settings, void 0, void 0, given.type === "Stamp" ? (_a = given.stamp) != null ? _a : "Approved" : void 0);
      return itemOf(addedSince(ctx, before)[0]);
    },
    updateAnnotation: async (ctx, args) => {
      const { id, changes } = args;
      writable(ctx);
      const a = target(ctx, id);
      if (Object.keys(changes).length === 0) {
        ctx.fail("InvalidArgument", "Name at least one change.");
      }
      checkColors(ctx, changes);
      const _a = changes, { bounds, content } = _a, style = __objRest(_a, ["bounds", "content"]);
      const text = content === void 0 ? {} : a.shapeAnnotationType === "FreeText" ? { dynamicText: content } : { note: content };
      return update(ctx, a, __spreadValues(__spreadValues(__spreadValues({}, style), text), bounds === void 0 ? {} : boundsPatch(a.bounds, bounds)));
    },
    deleteAnnotations: async (ctx, args) => {
      const ids = [...new Set(args.ids)];
      writable(ctx);
      ids.forEach((id) => target(ctx, id));
      ids.forEach((id) => ctx.control.annotation.deleteAnnotationById(id));
      if (annotationsOf(ctx.control).some((a) => ids.includes(a.annotationId))) {
        ctx.fail("ExecutionFailed", "The PdfViewer did not delete every annotation.");
      }
      return { deletedIds: ids };
    }
  };
}
function previewAnnotations(ctx, tool, args) {
  const given = args;
  writable(ctx);
  const changes = tool === "addAnnotation" ? [{ type: given.type, pageNumber: given.pageNumber }] : (tool === "updateAnnotation" ? [given.id] : given.ids).map((id) => itemOf(target(ctx, id)));
  return { affectedCount: changes.length, changes, expectedBaseStateHash: documentHash(ctx.control) };
}

// node_modules/@syncfusion/ej2-webmcp/dist/pdfviewer/document.js
var EXPORT = "pdfviewer.document.export";
var HISTORY = "pdfviewer.history.update";
var NUMBER3 = { type: "number" };
var WAIT_MS = 6e4;
var SELECTION = /* @__PURE__ */ new WeakMap();
var PDF_VIEWER_DOCUMENT_TOOLS = [
  pdfViewerTool("download", "Downloads the PdfViewer document as a PDF file, after approval.", "export", EXPORT, {}, [], { fileName: { type: "string" } }),
  pdfViewerTool("print", "Prints the PdfViewer document, after approval.", "export", EXPORT, {}, [], { pageCount: NUMBER3 }),
  pdfViewerTool("copySelectedText", "Copies the text selected in the PdfViewer to the clipboard, after approval. Returns its length only.", "export", EXPORT, {}, [], { characters: NUMBER3 }),
  pdfViewerTool("extractPages", "Replaces the PdfViewer document with the named pages, for example 1,3,5-7, after approval. Cannot be undone.", "destructive", "pdfviewer.pages.extract", { pages: { type: "string", minLength: 1, maxLength: 200 } }, ["pages"], { pageCount: NUMBER3 }),
  pdfViewerTool("undo", "Undoes the last change the PdfViewer recorded.", "data", HISTORY, {}, [], { changed: { type: "boolean" } }),
  pdfViewerTool("redo", "Redoes the last change the PdfViewer undid.", "data", HISTORY, {}, [], { changed: { type: "boolean" } })
];
function trackSelection(viewer) {
  if (!SELECTION.has(viewer)) {
    SELECTION.set(viewer, 0);
    viewer.addEventListener("textSelectionEnd", (args) => SELECTION.set(viewer, args.textContent.length));
  }
}
function countPages(ctx, pages) {
  const count = pagesOf(ctx);
  return pages.split(",").reduce((total, part) => {
    const ends = part.split("-").map((end) => end.trim());
    const first = Number(ends[0]);
    const last = Number(ends[ends.length - 1]);
    if (ends.length > 2 || !ends.every((end) => /^\d+$/.test(end)) || first < 1 || last < first || last > count) {
      ctx.fail("InvalidArgument", "Name pages the document has, for example 1,3,5-7.");
    }
    return total + last - first + 1;
  }, 0);
}
async function started(ctx, event, start) {
  const seen = ctx.waitForEvent(event, WAIT_MS);
  start();
  return seen;
}
function pdfViewerDocument() {
  const history = (action) => async (ctx) => {
    pagesOf(ctx);
    const before = documentHash(ctx.control);
    if (action === "undo") {
      ctx.control.undo();
    } else {
      ctx.control.redo();
    }
    return { changed: documentHash(ctx.control) !== before };
  };
  return {
    download: async (ctx) => {
      pagesOf(ctx);
      feature(ctx, ctx.control.enableDownload);
      const args = await started(ctx, "downloadStart", () => ctx.control.download());
      return { fileName: String(args.fileName) };
    },
    print: async (ctx) => {
      const pageCount = pagesOf(ctx);
      feature(ctx, ctx.control.enablePrint && ctx.control.print !== void 0);
      await started(ctx, "printStart", () => ctx.control.print.print());
      return { pageCount };
    },
    copySelectedText: async (ctx) => {
      pagesOf(ctx);
      feature(ctx, ctx.control.enableTextSelection && ctx.control.textSelection !== void 0);
      const characters = SELECTION.get(ctx.control);
      if (characters === 0) {
        ctx.fail("InvalidArgument", "Nothing is selected in the PdfViewer.");
      }
      ctx.control.textSelection.copyText();
      return { characters };
    },
    extractPages: async (ctx, args) => {
      const pages = args.pages;
      countPages(ctx, pages);
      feature(ctx, !ctx.control.serviceUrl);
      const bytes = ctx.control.extractPages(pages);
      markIrreversible(ctx.control);
      await started(ctx, "documentLoad", () => ctx.control.load(bytes, ""));
      return { pageCount: ctx.control.pageCount };
    },
    undo: history("undo"),
    redo: history("redo")
  };
}
function previewDocument(ctx, tool, args) {
  const changes = tool === "extractPages" ? [{ pageCount: countPages(ctx, args.pages) }] : [{ step: tool }];
  return { affectedCount: changes.length, changes, expectedBaseStateHash: documentHash(ctx.control) };
}

// node_modules/@syncfusion/ej2-webmcp/dist/pdfviewer/redaction.js
var MAX_MARKS = 100;
var RELOAD_MS = 6e4;
var MARK_STYLE = { fillColor: COLOR, fontColor: COLOR, overlayText: { type: "string", maxLength: 200 } };
var isMark = (a) => a.shapeAnnotationType === "Redaction";
var PDF_VIEWER_REDACTION_TOOLS = [
  pdfViewerTool("addRedaction", `Marks PdfViewer content for redaction: an area of a page, whole pages, or every match of a text (at most ${MAX_MARKS} marks). The content stays until applyRedactions.`, "data", "pdfviewer.redaction.write", __spreadValues({
    mode: { type: "string", enum: ["area", "pages", "search"] },
    pageNumber: PAGE,
    bounds: BOX,
    pageNumbers: { type: "array", items: PAGE, minItems: 1, maxItems: MAX_MARKS },
    searchText: { type: "string", minLength: 1, maxLength: 256 },
    matchCase: { type: "boolean" }
  }, MARK_STYLE), ["mode"], { ids: { type: "array", items: TEXT2 } }),
  pdfViewerTool("updateRedaction", "Changes the bounds, fill, overlay text or font colour of one PdfViewer redaction mark.", "single", "pdfviewer.redaction.write", {
    id: { type: "string", minLength: 1, maxLength: 128 },
    changes: { type: "object", additionalProperties: false, properties: __spreadValues({ bounds: BOX }, MARK_STYLE) }
  }, ["id", "changes"], ITEM),
  pdfViewerTool("applyRedactions", "Applies every PdfViewer redaction mark, after approval. Removes the marked content for good: it cannot be undone.", "destructive", "pdfviewer.redaction.apply", {}, [], { appliedCount: { type: "number" } })
];
function redactable(ctx) {
  writable(ctx);
  feature(ctx, !ctx.control.serviceUrl);
}
async function areasOf(ctx, args) {
  var _a, _b;
  if (args.mode === "area") {
    if (args.pageNumber === void 0 || args.bounds === void 0) {
      ctx.fail("InvalidArgument", "Area mode needs pageNumber and bounds.");
    }
    checkPage(ctx, args.pageNumber);
    return [{ pageNumber: args.pageNumber, bounds: args.bounds }];
  }
  if (args.mode === "pages") {
    ((_a = args.pageNumbers) != null ? _a : ctx.fail("InvalidArgument", "Pages mode needs pageNumbers.")).forEach((page2) => checkPage(ctx, page2));
    return [];
  }
  feature(ctx, ctx.control.textSearch !== void 0);
  const found = await ctx.control.textSearch.findTextAsync((_b = args.searchText) != null ? _b : ctx.fail("InvalidArgument", "Search mode needs searchText."), args.matchCase === true);
  const areas = found.flatMap((r) => r.bounds.map((b) => ({
    pageNumber: r.pageIndex + 1,
    bounds: { x: b.x, y: b.y, width: b.width, height: b.height }
  })));
  if (areas.length === 0 || areas.length > MAX_MARKS) {
    ctx.fail("InvalidArgument", `The text has no matches, or more than ${MAX_MARKS}.`);
  }
  return areas;
}
function pdfViewerRedaction() {
  return {
    addRedaction: async (ctx, args) => {
      const given = args;
      redactable(ctx);
      checkColors(ctx, given);
      const areas = await areasOf(ctx, given);
      const before = new Set(annotationsOf(ctx.control).map((a) => a.annotationId));
      const style = {
        fillColor: given.fillColor,
        fontColor: given.fontColor,
        overlayText: given.overlayText,
        author: ctx.control.annotationSettings.author
      };
      if (given.mode === "pages") {
        ctx.control.annotation.addPageRedactions(given.pageNumbers);
      }
      for (const area of areas) {
        ctx.control.annotation.addAnnotation("Redaction", __spreadProps(__spreadValues({}, style), { pageNumber: area.pageNumber, bound: area.bounds }));
      }
      return { ids: addedSince(ctx, before).map((a) => a.annotationId) };
    },
    updateRedaction: async (ctx, args) => {
      const { id, changes } = args;
      redactable(ctx);
      const mark = target(ctx, id, isMark);
      if (Object.keys(changes).length === 0) {
        ctx.fail("InvalidArgument", "Name at least one change.");
      }
      checkColors(ctx, changes);
      const _a = changes, { bounds } = _a, style = __objRest(_a, ["bounds"]);
      return update(ctx, mark, __spreadValues(__spreadValues({}, style), bounds === void 0 ? {} : boundsPatch(mark.bounds, bounds)));
    },
    applyRedactions: async (ctx) => {
      redactable(ctx);
      const count = annotationsOf(ctx.control).filter(isMark).length;
      if (count === 0) {
        ctx.fail("InvalidArgument", "The PdfViewer document has no redaction marks.");
      }
      const reloaded = ctx.waitForEvent("documentLoad", RELOAD_MS);
      markIrreversible(ctx.control);
      ctx.control.annotation.redact();
      await reloaded;
      return { appliedCount: count };
    }
  };
}
async function previewRedaction(ctx, tool, args) {
  const given = args;
  redactable(ctx);
  let changes;
  if (tool === "addRedaction") {
    const areas = await areasOf(ctx, given);
    changes = (given.mode === "pages" ? given.pageNumbers.map((pageNumber) => ({ pageNumber })) : areas).map((a) => ({ type: "Redaction", pageNumber: a.pageNumber }));
  } else {
    changes = tool === "updateRedaction" ? [itemOf(target(ctx, given.id, isMark))] : annotationsOf(ctx.control).filter(isMark).map(itemOf);
  }
  return { affectedCount: changes.length, changes, expectedBaseStateHash: documentHash(ctx.control) };
}

// node_modules/@syncfusion/ej2-webmcp/dist/pdfviewer/forms.js
var ADD_TYPES = /* @__PURE__ */ new Map([
  ["Textbox", "Textbox"],
  ["PasswordField", "Password"],
  ["Checkbox", "CheckBox"],
  ["RadioButton", "RadioButton"],
  ["DropdownList", "DropDown"],
  ["ListBox", "ListBox"],
  ["SignatureField", "SignatureField"],
  ["InitialField", "InitialField"]
]);
var PROPS = {
  value: { type: "string", maxLength: 1e3 },
  tooltip: { type: "string", maxLength: 500 },
  maxLength: { type: "integer", minimum: 0, maximum: 1e4 },
  isRequired: { type: "boolean" },
  visibility: { type: "string", enum: ["visible", "hidden"] },
  options: { type: "array", items: { type: "string", minLength: 1, maxLength: 256 }, minItems: 1, maxItems: 100 },
  // A field can be locked, never unlocked.
  isReadOnly: { type: "boolean", const: true }
};
var ITEM2 = { id: TEXT2, name: TEXT2, type: TEXT2, pageNumber: { type: "number" } };
var WAIT_STEPS = 20;
var RENDER_STEPS = 100;
var PDF_VIEWER_FORM_TOOLS = [
  pdfViewerTool("addFormField", "Adds one form field to the PdfViewer document, by type, unique name, page and bounds.", "single", "pdfviewer.forms.write", __spreadValues({
    type: { type: "string", enum: [...ADD_TYPES.values()] },
    name: { type: "string", minLength: 1, maxLength: 128 },
    pageNumber: PAGE,
    bounds: BOX,
    isMultiline: { type: "boolean" }
  }, PROPS), ["type", "name", "pageNumber", "bounds"], ITEM2),
  pdfViewerTool("updateFormField", "Changes one PdfViewer form field: bounds, value, tooltip, limits, visibility, options, or locks it.", "single", "pdfviewer.forms.write", { id: TEXT2, changes: { type: "object", additionalProperties: false, properties: __spreadValues({ bounds: BOX }, PROPS) } }, ["id", "changes"], ITEM2),
  pdfViewerTool("resetFormFields", "Clears the values of up to 50 PdfViewer form fields, by id.", "data", "pdfviewer.forms.write", { ids: IDS }, ["ids"], { resetCount: { type: "number" } }),
  pdfViewerTool("deleteFormFields", "Deletes up to 50 PdfViewer form fields by id, after approval.", "destructive", "pdfviewer.forms.delete", { ids: IDS }, ["ids"], { deletedIds: { type: "array", items: TEXT2 } })
];
var fieldsOf = (viewer) => viewer.retrieveFormFields();
var itemOf2 = (f) => ({ id: f.id, name: f.name, type: String(f.type), pageNumber: f.pageNumber });
var pause = () => new Promise((resolve) => setTimeout(resolve, 50));
function designer(ctx) {
  pagesOf(ctx);
  feature(ctx, ctx.control.enableFormDesigner && ctx.control.formDesigner !== void 0);
}
function target2(ctx, id) {
  const found = fieldsOf(ctx.control).find((f) => f.id === id);
  if (found === void 0) {
    return ctx.fail("InvalidArgument", "The document has no such form field.");
  }
  return found.isReadOnly === true ? ctx.fail("READ_ONLY_FIELD", "The form field is read-only.") : found;
}
function settingsOf2(given) {
  const _a = given, { bounds, options } = _a, rest = __objRest(_a, ["bounds", "options"]);
  return __spreadValues(__spreadValues(__spreadValues({}, rest), bounds === void 0 ? {} : { bounds: { X: bounds.x, Y: bounds.y, Width: bounds.width, Height: bounds.height } }), options === void 0 ? {} : { options: options.map((o) => ({ itemName: o, itemValue: o })) });
}
function saveForms(viewer) {
  return viewer.pageCount === 0 ? [] : fieldsOf(viewer).map((f) => {
    const [x, y, width, height] = boxOf(f);
    return { id: f.id, type: ADD_TYPES.get(String(f.type)), settings: {
      name: f.name,
      pageNumber: f.pageNumber,
      bounds: { X: x, Y: y, Width: width, Height: height },
      value: f.value,
      isReadOnly: f.isReadOnly,
      isRequired: f.isRequired,
      tooltip: f.tooltip,
      maxLength: f.maxLength,
      visibility: f.visibility
    } };
  });
}
function restoreForms(viewer, saved) {
  const ids = new Set(saved.map((s) => s.id));
  fieldsOf(viewer).filter((f) => !ids.has(f.id)).forEach((f) => viewer.formDesigner.deleteFormField(f.id));
  const present = new Set(fieldsOf(viewer).map((f) => f.id));
  for (const s of saved) {
    if (present.has(s.id)) {
      viewer.formDesigner.updateFormField(s.id, s.settings);
    } else {
      viewer.formDesigner.addFormField(s.type, s.settings);
    }
  }
}
async function shows(ctx, done) {
  for (let step = 0; step < WAIT_STEPS && !done(); step++) {
    await pause();
  }
  if (!done()) {
    ctx.fail("ExecutionFailed", "The PdfViewer did not make the form field change.");
  }
}
function pdfViewerForms() {
  return {
    addFormField: async (ctx, args) => {
      const { type, name, pageNumber } = args;
      designer(ctx);
      checkPage(ctx, pageNumber);
      if (fieldsOf(ctx.control).some((f) => f.name === name)) {
        ctx.fail("InvalidArgument", "The document already has a form field with this name.");
      }
      const _a = args, { type: unused } = _a, rest = __objRest(_a, ["type"]);
      ctx.control.formDesigner.addFormField(type, settingsOf2(rest));
      await shows(ctx, () => fieldsOf(ctx.control).some((f) => f.name === name));
      return itemOf2(fieldsOf(ctx.control).find((f) => f.name === name));
    },
    updateFormField: async (ctx, args) => {
      const { id, changes } = args;
      designer(ctx);
      const before = JSON.stringify(saveForms(ctx.control));
      target2(ctx, id);
      if (Object.keys(changes).length === 0) {
        ctx.fail("InvalidArgument", "Name at least one change.");
      }
      ctx.control.formDesigner.updateFormField(id, settingsOf2(changes));
      await shows(ctx, () => JSON.stringify(saveForms(ctx.control)) !== before);
      return itemOf2(fieldsOf(ctx.control).find((f) => f.id === id));
    },
    resetFormFields: async (ctx, args) => {
      designer(ctx);
      const targets = [...new Set(args.ids)].map((id) => target2(ctx, id));
      const startPage = ctx.control.currentPageNumber;
      for (const f of targets) {
        if (document.getElementById(f.id) === null) {
          ctx.control.navigation.goToPage(f.pageNumber);
          for (let step = 0; step < RENDER_STEPS && document.getElementById(f.id) === null; step++) {
            await pause();
          }
        }
        ctx.control.clearFormFields(f);
        ctx.control.formDesigner.updateFormField(f.id, { value: "" });
      }
      if (ctx.control.currentPageNumber !== startPage) {
        ctx.control.navigation.goToPage(startPage);
      }
      const ids = new Set(targets.map((f) => f.id));
      await shows(ctx, () => fieldsOf(ctx.control).every((f) => !ids.has(f.id) || !f.value));
      return { resetCount: targets.length };
    },
    deleteFormFields: async (ctx, args) => {
      designer(ctx);
      const ids = [...new Set(args.ids)];
      ids.forEach((id) => target2(ctx, id));
      ids.forEach((id) => ctx.control.formDesigner.deleteFormField(id));
      await shows(ctx, () => !fieldsOf(ctx.control).some((f) => ids.includes(f.id)));
      return { deletedIds: ids };
    }
  };
}
function previewForms(ctx, tool, args) {
  const given = args;
  designer(ctx);
  const changes = tool === "addFormField" ? [{ name: given.name, type: given.type, pageNumber: given.pageNumber }] : [...new Set(tool === "updateFormField" ? [given.id] : given.ids)].map((id) => itemOf2(target2(ctx, id)));
  return { affectedCount: changes.length, changes, expectedBaseStateHash: documentHash(ctx.control) };
}

// node_modules/@syncfusion/ej2-webmcp/dist/pdfviewer/pdfviewer-webmcp.js
var TOOLS = [
  ...PDF_VIEWER_READ_TOOLS,
  ...PDF_VIEWER_VIEW_TOOLS,
  ...PDF_VIEWER_ANNOTATION_TOOLS,
  ...PDF_VIEWER_REDACTION_TOOLS,
  ...PDF_VIEWER_FORM_TOOLS,
  ...PDF_VIEWER_DOCUMENT_TOOLS
];
var REDACTION = new Set(PDF_VIEWER_REDACTION_TOOLS.map((t) => t.name));
var DOCUMENT = new Set(PDF_VIEWER_DOCUMENT_TOOLS.map((t) => t.name));
var FORMS = new Set(PDF_VIEWER_FORM_TOOLS.map((t) => t.name));
var PUBLIC = "name:string type:string subject:string pageNumber:number isReadOnly:boolean isRequired:boolean title:string level:number width:number height:number rotation:number pageCount:number matches:number totalMatches:number bookmarkId:number";
var FIELDS = [
  { name: "id", type: "string", isPrimaryKey: true, isReadOnly: true, sensitivity: "public" },
  ...PUBLIC.split(" ").map((field) => ({ name: field.split(":")[0], type: field.split(":")[1], sensitivity: "public" })),
  { name: "value", type: "string" },
  { name: "text", type: "string" },
  { name: "content", type: "string" },
  { name: "author", type: "string", sensitivity: "pii" }
];
function listable(limits, field) {
  var _a, _b;
  if (limits.fields === void 0) {
    return true;
  }
  const level = (_b = (_a = limits.fields.get(field)) == null ? void 0 : _a.sensitivity) != null ? _b : "internal";
  return level === "public" || level === "pii" || level === "internal" && limits.allowRawDataRead === true;
}
var PdfViewerWebMcp = {
  controlType: "PdfViewer",
  ej2ModuleName: "PdfViewer",
  isReady: (viewer) => {
    const ready = !viewer.isDestroyed && viewer.element.classList.contains("e-pdfviewer");
    if (ready) {
      trackZoom(viewer);
      trackSelection(viewer);
    }
    return ready;
  },
  catalog: () => TOOLS,
  events: { destroyed: "destroyed" },
  subscribe: (viewer, event, listener) => {
    viewer.addEventListener(event, listener);
    return () => {
      if (!viewer.isDestroyed) {
        viewer.removeEventListener(event, listener);
      }
    };
  },
  fieldSchema: () => FIELDS.map((field) => __spreadValues({}, field)),
  snapshot: (viewer, limits) => {
    const fields = FIELDS.map((f) => f.name).filter((name) => listable(limits, name));
    const pageCount = viewer.pageCount;
    const activeState = {
      currentPageNumber: pageCount > 0 ? viewer.currentPageNumber : 0,
      pageCount,
      annotationCount: viewer.annotationCollection.length,
      formFieldCount: pageCount > 0 ? viewer.retrieveFormFields().length : 0
    };
    return {
      controlId: viewer.element.id,
      controlType: "PdfViewer",
      schemaSummary: { fields },
      currentSelection: [],
      activeState,
      estimatedTokens: Math.ceil(JSON.stringify({ fields, activeState }).length / 4)
    };
  },
  // Annotations are saved and put back through the public export and import, form fields through the form designer.
  // Applied redactions can't be put back.
  checkpoint: async (viewer) => {
    irreversibleSinceCheckpoint(viewer);
    return { annotations: await viewer.exportAnnotationsAsObject(), fields: saveForms(viewer) };
  },
  restore: async (viewer, saved) => {
    if (irreversibleSinceCheckpoint(viewer)) {
      throw new Error("Applied redactions and extracted pages cannot be undone.");
    }
    const { annotations, fields } = saved;
    viewer.deleteAnnotations();
    if (typeof annotations === "string" && annotations !== "") {
      viewer.importAnnotation(JSON.parse(annotations));
    }
    restoreForms(viewer, fields);
  },
  stateHash: documentHash,
  preview: async (ctx, tool, args) => REDACTION.has(tool) ? previewRedaction(ctx, tool, args) : FORMS.has(tool) ? previewForms(ctx, tool, args) : DOCUMENT.has(tool) ? previewDocument(ctx, tool, args) : previewAnnotations(ctx, tool, args),
  handlers: __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({}, pdfViewerReads()), pdfViewerView()), pdfViewerAnnotations()), pdfViewerRedaction()), pdfViewerForms()), pdfViewerDocument())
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
