/* @syncfusion/ej2-react-webmcp preview bundle for this sample: WebMcp, AutoCompleteWebMcp, useWebMcp. Generated; do not edit. */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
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
  AutoCompleteWebMcp: () => AutoCompleteWebMcp,
  EjsWebMcp: () => EjsWebMcp,
  WebMcp: () => WebMcp,
  useWebMcp: () => useWebMcp
});
module.exports = __toCommonJS(stdin_exports);

// src/webmcp.ts
var import_ej2_base = require("@syncfusion/ej2-base");

// src/access.ts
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
var WEBMCP_ERROR_BRAND = /* @__PURE__ */ Symbol.for("@syncfusion/ej2-webmcp-core/WebMcpError");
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
      index.set(key, seen === void 0 ? { ...rule } : {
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
var DIGIT_RUN = /\+?\(?\d[\d ().-]{5,40}\d\)?/g;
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
var TEXT_RULES = /* @__PURE__ */ new Set(["minLength", "maxLength", "enum", "const"]);
function relaxSchema(schema, index, inArray) {
  var _a;
  if (typeof schema !== "object" || schema === null) {
    return schema;
  }
  const s = { ...schema };
  s.items = relaxSchema(s.items, index, true);
  const props = new Map(Object.entries((_a = s.properties) != null ? _a : {}));
  const levelOf = (name) => {
    var _a2;
    return (_a2 = index.get(matchKey(name))) == null ? void 0 : _a2.level;
  };
  const isRecord = inArray || [...props.keys()].some((name) => levelOf(name) !== void 0);
  if (s.properties !== void 0) {
    s.properties = Object.fromEntries([...props].map(([name, prop]) => {
      const types = prop.type;
      const level = levelOf(name);
      if (level === "internal") {
        return [name, Object.fromEntries(Object.entries(relaxSchema(prop, index, false)).filter(([key]) => !TEXT_RULES.has(key)))];
      }
      return [name, level !== "pii" ? relaxSchema(prop, index, false) : {
        ...prop.description === void 0 ? {} : { description: prop.description },
        ...types === void 0 ? {} : { type: [.../* @__PURE__ */ new Set([...Array.isArray(types) ? types : [types], "string"])] }
      }];
    }));
  }
  if (Array.isArray(s.required)) {
    s.required = s.required.filter((name) => levelOf(name) === "public" || levelOf(name) === "pii" || levelOf(name) === void 0 && !isRecord);
  }
  return Object.fromEntries(Object.entries(s).filter(([, v]) => v !== void 0));
}
function maskedSchema(schema, policy) {
  return relaxSchema(schema, indexPolicy(policy), false);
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

// node_modules/@syncfusion/ej2-webmcp-core/dist/limits.js
var RANGES = /* @__PURE__ */ new Map([
  ["callBudgetMs", [6e3, 1, 6e4]],
  ["rateCalls", [20, 1, 1e3]],
  ["rateWindowMs", [1e4, 1e3, 36e5]],
  ["unknownToolCalls", [10, 1, 100]],
  ["unknownToolWindowMs", [6e4, 1e3, 36e5]],
  ["unknownToolCooldownMs", [6e4, 1e3, 36e5]],
  ["maxCallsPerPage", [4, 1, 16]],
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
    if (!hasSessionPlace(request.session) || runningCalls >= limits.maxCallsPerPage || isMutation && controlMutations >= 1) {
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

// node_modules/@syncfusion/ej2-webmcp-core/dist/rbac.js
var MAX_CALLBACK_MS = 2e3;
var FAILED = /* @__PURE__ */ Symbol("failed");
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
      user: context === null ? null : Object.freeze({ userId: context.userId, ...context.tenantId === void 0 ? {} : { tenantId: context.tenantId } }),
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
    return Promise.reject(new WebMcpError("NotReady", "The control module provides no event subscription to wait on."));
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
    transport: call.transport,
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
function pagedSchemas(spec, fields) {
  var _a, _b;
  const output = spec.outputSchema && maskedSchema(spec.outputSchema, fields);
  const props = output == null ? void 0 : output.properties;
  const paged = props !== void 0 && new Map(Object.entries(props)).has((_a = spec.resultItemsField) != null ? _a : "items");
  if (!paged) {
    return { inputSchema: spec.inputSchema, ...output === void 0 ? {} : { outputSchema: output } };
  }
  const input = spec.inputSchema;
  return {
    inputSchema: { ...spec.inputSchema, properties: { cursor: { type: "string" }, ...(_b = input.properties) != null ? _b : {} } },
    outputSchema: { ...output, properties: { ...props, ...PAGE_OUTPUT } }
  };
}
function declarations(byName, transport, options, controlType, fields) {
  return [...byName].filter(([, spec]) => isEnabled(spec, transport, options)).map(([name, spec]) => ({
    name,
    description: spec.description,
    mutability: spec.mutability,
    ...pagedSchemas(spec, fields),
    ...needsConfirmation(spec, options) ? { requiresApproval: true } : {},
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
  return {
    transport: input.transport,
    outcome: failure === void 0 ? "success" : failure.outcome,
    ...failure === void 0 ? {} : { errorCode: failure.error.errorName, failedStep: failure.step },
    ...input.tool === void 0 ? { requestedName: input.requested.slice(0, 128) } : { tool: input.tool },
    controlId: input.controlId,
    controlType: input.controlType,
    sessionRef: input.sessionRef,
    ...user === null ? {} : { userId: user.userId, tenantId: user.tenantId },
    ...input.argsHash === void 0 ? {} : { argsHash: input.argsHash },
    ...((_a = input.targets) == null ? void 0 : _a.size) ? { targets: [...input.targets] } : {},
    ...input.approvalId === void 0 ? {} : { approvalId: input.approvalId },
    ...((_b = input.operationKey) != null ? _b : input.approvalId) === void 0 ? {} : { operationKey: (_c = input.operationKey) != null ? _c : input.approvalId },
    ...failure === void 0 ? {} : { severityHint: (_e = (_d = failure.severity) != null ? _d : SEVERITY.get(failure.error.errorName)) != null ? _e : "low" },
    ...input.affectedCount === void 0 ? {} : { affectedCount: input.affectedCount },
    durationMs: input.durationMs
  };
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
  return {
    ...base,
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
  };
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
  const value = await runWithBudget((signal) => preview(toolContext(module2, control, signal, { fields: env.fields, context, transport: call.transport }, env.budgetMs), call.spec.name, call.args), env.budgetMs, call.caller);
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
    return { ...pending, pendingApproval: request };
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
    content = {
      ...holder != null ? holder : {},
      [holder === null ? "items" : input.field]: page2.items,
      truncated: page2.truncated,
      total: page2.total,
      ...page2.nextOffset === void 0 ? {} : { nextCursor: input.cursors.issue(input.key, page2.nextOffset) }
    };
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
  const found = duplicates.find(key, { sessionRef: session.sessionRef, ...call });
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
    call.progress.settle = duplicates.record(key, { sessionRef: env.session.sessionRef, ...binding }, env.session.signal);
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
  const restore = async (saved3) => module2.restore(control, saved3);
  let saved2;
  try {
    saved2 = await module2.checkpoint(control);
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
      env.progress.hold = settled.then(noop, noop).then(() => restore(saved2)).then(noop, env.onLateFailure);
    } else {
      await restore(saved2).catch(() => {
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
    throw new TypeError("ej2-webmcp: a kill switch scope is { transport } with a known transport, or { tools }.");
  }
  if (given.has("tools")) {
    if (known === void 0) {
      throw new TypeError("ej2-webmcp: this kill switch takes only a { transport } scope.");
    }
    if (!Array.isArray(tools) || tools.length === 0) {
      throw new TypeError("ej2-webmcp: a { tools } kill switch scope needs a non-empty list of tool names.");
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
          active.set(callId, { ...run, call: Object.freeze({ ...run.call, abandoned: true }) });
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
  const invoke = (track) => invokeHandler(module2, control, spec.name, call.args, { fields, context: call.context, transport }, limiter.limits.callBudgetMs, call.caller, track);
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
  const shaped = shapeResult(raw, {
    fields,
    mask: maskOptions(transport, env.options, env.module, spec.rawDataRead),
    limiter,
    cursors,
    key,
    offset,
    field: (_a = spec.resultItemsField) != null ? _a : "items"
  });
  const advertised = pagedSchemas(spec, fields).outputSchema;
  return advertised !== void 0 && "structuredContent" in shaped && validateArguments(shaped.structuredContent, advertised, true) !== null ? { step: 10, outcome: "failed", error: new WebMcpError("ExecutionFailed") } : shaped;
}
function failureResult(failure, name) {
  const result = toErrorResult(failure.error, name);
  return failure.pendingApproval === void 0 ? result : { ...result, pendingApproval: failure.pendingApproval };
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
  const access = { ...options, session };
  const cursors = createCursorStore(now);
  const salt = createAuditSalt();
  const duplicates = createDuplicateStore(now);
  const life = createLifecycle(now, duplicates.clear, (tool) => byName.has(`${options.name}_${tool}`), services.pageSwitches);
  const approvalEnv = createApprovalEnv({ module: module2, control, fields, options, access, session, salt }, limiter.limits.callBudgetMs, life, now);
  const handlerEnv = { module: module2, control, fields, options, session, limiter, cursors, life, onLateFailure: logOnce("ej2-webmcp: a checkpoint could not be restored after a cancelled call.") };
  life.watch(module2.subscribe === void 0 ? void 0 : (dispose) => module2.subscribe(control, module2.events.destroyed, dispose));
  const getToolDeclarations = (transport = "webmcp") => declarations(byName, transport, options, module2.controlType, fields);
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
      controlType: module2.controlType,
      sessionRef: session.sessionRef,
      // A call refused before step 7 never resolves the context; it names the session's known user instead.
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
    const { controlId, controlType, estimatedTokens, ...rest } = module2.snapshot(control, {
      ...SNAPSHOT_LIMITS,
      fields,
      allowRawDataRead: options.allowRawDataRead === true
    });
    return { ...maskData(rest, fields, maskOptions("webmcp", options, module2)), controlId, controlType, estimatedTokens };
  };
  return {
    contractVersion: CONTRACT_VERSION,
    controlId: options.name,
    controlType: module2.controlType,
    getToolDeclarations: (transport = "webmcp") => getToolDeclarations(transport).filter((d) => !life.covers(d.name.slice(options.name.length + 1), transport)),
    executeTool,
    getContextSnapshot,
    ...checkpoints(module2, control),
    getActiveCalls: life.getActiveCalls,
    dispose: life.dispose,
    disable: life.disable,
    enable: life.enable
  };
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
  return Object.freeze({
    alertVersion: 1,
    alertId: crypto.randomUUID(),
    rule,
    severity,
    sessionRef: last.sessionRef,
    ...last.userId === void 0 ? {} : { userId: last.userId },
    ...last.tenantId === void 0 ? {} : { tenantId: last.tenantId },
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
  });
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
    while (sent.length > 0 && t - sent[0] >= 6e4) {
      sent.shift();
    }
    if (sent.length >= ((_b2 = options.maxAlertsPerMinute) != null ? _b2 : 30)) {
      return;
    }
    fired.set(key, t);
    sent.push(t);
    const alert = buildAlert(rule, severity, events);
    queueMicrotask(() => {
      var _a3;
      try {
        const result = (_a3 = options.onSecurityAlert) == null ? void 0 : _a3.call(options, alert);
        if (typeof (result == null ? void 0 : result.then) === "function") {
          result.then(void 0, () => void 0);
        }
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
  const detector = createDetector({
    ...options.detectionOptions,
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
  });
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
    const given = own.rolePermissions === void 0 && options.rolePermissions !== void 0 ? { ...own, rolePermissions: options.rolePermissions } : own;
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
    registrations.set(given.name, { handle, bytes: jsonBytes(counted) });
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
    audit.emit({
      transport: call.transport,
      outcome: "rejected",
      errorCode: error.errorName,
      failedStep: 1,
      requestedName: String(name).slice(0, 128),
      sessionRef: session.sessionRef,
      durationMs: 0,
      // The context is never resolved for an unknown name; the session's known user (setContext, earlier calls) is named.
      ...session.user ? { ...session.user } : {}
    });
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
    emitAudit: (input) => audit.emit({ ...input, sessionRef: session.sessionRef }),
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
      (_a2 = options.onTransportUnavailable) == null ? void 0 : _a2.call(options, Object.freeze({ transport: "webmcp", reason, ...tool === void 0 ? {} : { tool } }));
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
        const tool = {
          name,
          description: d.description,
          inputSchema: d.inputSchema,
          ...d.outputSchema === void 0 ? {} : { outputSchema: d.outputSchema },
          annotations: {
            readOnlyHint: d.mutability === "ReadOnly",
            consequentialHint: d.consequential === true,
            untrustedContentHint: d.returnsUntrustedContent === true
          },
          // A success returns its result, the value `outputSchema` describes; an error returns the error result with its errorCode.
          execute: async (args, call) => {
            const result = await registry2.executeTool(name, args, { transport: "webmcp", signal: call.signal });
            return result.isError ? result : result.structuredContent;
          }
        };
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

// src/webmcp.ts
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
      registry = discoveryAddon.wrap(registry, {
        context: page.context,
        rolePermissions: page.rolePermissions,
        permissions: page.permissions,
        deniedPermissions: page.deniedPermissions,
        ...page.discovery === true ? {} : page.discovery
      });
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
  const { onProgress, ...options } = page.bulkJobs === true ? {} : page.bulkJobs;
  const runner = jobsAddon.create({ ...options, audit: reg.emitAudit });
  if (onProgress !== void 0) {
    runner.onProgress(onProgress);
  }
  jobs = { runner, maxItems: typeof options.maxItems === "number" && options.maxItems > 0 ? options.maxItems : 1e4 };
  const set = new Map(Object.entries(page));
  reg.register(runner.module, {}, { ...Object.fromEntries(DEFAULTS.filter((k) => set.get(k) !== void 0).map((k) => [k, set.get(k)])), deniedPermissions: page.deniedPermissions, name: "page" });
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
    page = { ...page, ...Object.fromEntries(known) };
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
    const merged = { ...Object.fromEntries(defaults), ...Object.fromEntries(given), name };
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
    return { ...handle, dispose };
  }
};

// src/auto-complete/items.ts
function fieldsOf(ac) {
  return { value: ac.fields.value, label: ac.fields.text, disabled: ac.fields.disabled || void 0 };
}
function keyed(fields, value, label) {
  return Object.fromEntries(/* @__PURE__ */ new Map([[fields.value, value], [fields.label, label]]));
}
function itemOf(fields, entry2) {
  if (entry2 === null || typeof entry2 !== "object") {
    return { value: entry2, label: entry2, disabled: false, data: keyed(fields, entry2, entry2) };
  }
  const values = new Map(Object.entries(entry2));
  const value = values.get(fields.value);
  const label = values.get(fields.label);
  const disabled = fields.disabled !== void 0 && values.get(fields.disabled) === true;
  return { value, label, disabled, data: keyed(fields, value, label) };
}
function localEntries(ctx) {
  const source = ctx.control.dataSource;
  return Array.isArray(source) ? source : ctx.fail("Conflict", "The AutoComplete items come from a remote data source.");
}
function editable(ctx) {
  if (ctx.control.readonly || !ctx.control.enabled) {
    ctx.fail("Conflict", "The AutoComplete is read-only or disabled.");
  }
}
function matches(a, b) {
  return String(a) === String(b);
}
function valueOf(ac, value = ac.value) {
  if (value === null || value === void 0) {
    return { index: null, data: null };
  }
  const fields = fieldsOf(ac);
  if (!Array.isArray(ac.dataSource)) {
    return { index: null, data: { [fields.value]: value } };
  }
  const entries = ac.dataSource;
  const index = entries.findIndex((entry2) => matches(itemOf(fields, entry2).value, value));
  return index < 0 ? { index: null, data: keyed(fields, value, value) } : { index, data: itemOf(fields, entries.at(index)).data };
}
function reaches(ctx, field) {
  return mayReach(ctx.policy.fields.get(field).sensitivity, accessOf(ctx.control), "value");
}

// src/auto-complete/reads.ts
var SIZE_PATTERN = /^\d{1,4}(px|%|em|rem)?$/;
var SIZE = { type: ["string", "number"], maxLength: 8, description: "A size such as 300, 300px, 50% or 20rem." };
var SETTINGS = {
  placeholder: { type: ["string", "null"], maxLength: 200 },
  width: SIZE,
  popupHeight: SIZE,
  popupWidth: SIZE,
  showClearButton: { type: "boolean" },
  floatLabelType: { type: "string", enum: ["Never", "Always", "Auto"] },
  debounceDelay: { type: "number", minimum: 0 },
  sortOrder: { type: "string", enum: ["None", "Ascending", "Descending"] },
  enableRtl: { type: "boolean" },
  filterType: { type: "string", enum: ["StartsWith", "EndsWith", "Contains"] },
  ignoreCase: { type: "boolean" },
  ignoreAccent: { type: "boolean" },
  highlight: { type: "boolean" },
  suggestionCount: { type: "integer", minimum: 0 },
  minLength: { type: "integer", minimum: 0 },
  showPopupButton: { type: "boolean" }
};
var DATA = { type: "object" };
function read(name, description, permission, input, output, appData) {
  return {
    name,
    description,
    mutability: "ReadOnly",
    access: "read",
    category: "read",
    readOnly: true,
    consequential: false,
    destructive: false,
    idempotent: true,
    returnsUntrustedContent: appData,
    rawDataRead: appData,
    requiredPermissions: [permission],
    inputSchema: { type: "object", additionalProperties: false, properties: input },
    outputSchema: { type: "object", additionalProperties: false, required: Object.keys(output), properties: output }
  };
}
var STATE = { enabled: { type: "boolean" }, readonly: { type: "boolean" }, isPopupOpen: { type: "boolean" } };
var SETTINGS_OUTPUT = { properties: { type: "object", additionalProperties: false, properties: SETTINGS } };
var AUTO_COMPLETE_READ_TOOLS = [
  read(
    "getValue",
    "Returns the AutoComplete value and text, with the index of the matching item in listSuggestions (null for free text), or nulls when it is empty.",
    "autocomplete.value.read",
    {},
    { index: { type: ["integer", "null"] }, data: { type: ["object", "null"] } },
    true
  ),
  read("listSuggestions", "Lists the AutoComplete items in data order with their index, disabled state, value and text, and the total count.", "autocomplete.items.read", {
    maxItems: { type: "integer", minimum: 1, maximum: 100, description: "Most items to return. Default 50." }
  }, {
    count: { type: "integer" },
    items: { type: "array", items: {
      type: "object",
      additionalProperties: false,
      required: ["index", "disabled", "data"],
      properties: { index: { type: "integer" }, disabled: { type: "boolean" }, data: DATA }
    } }
  }, true),
  read(
    "getState",
    "Returns whether the AutoComplete is enabled, read-only and has its popup open.",
    "autocomplete.state.read",
    {},
    STATE,
    false
  ),
  read(
    "getProperties",
    "Returns the AutoComplete settings that updateProperties can change.",
    "autocomplete.settings.read",
    {},
    SETTINGS_OUTPUT,
    false
  )
];
function isPopupOpen(ac) {
  return ac.element.getAttribute("aria-expanded") === "true";
}
function stateOf(ac) {
  return { enabled: ac.enabled, readonly: ac.readonly, isPopupOpen: isPopupOpen(ac) };
}
function settingsOf(ac) {
  return { properties: Object.fromEntries(Object.keys(SETTINGS).map((name) => [name, Reflect.get(ac, name)])) };
}
function autoCompleteReads() {
  return {
    getValue: async (ctx) => valueOf(ctx.control),
    listSuggestions: async (ctx, args) => {
      var _a;
      const fields = fieldsOf(ctx.control);
      const entries = localEntries(ctx);
      const max = (_a = args.maxItems) != null ? _a : 50;
      return { count: entries.length, items: entries.slice(0, max).map((entry2, index) => {
        const item = itemOf(fields, entry2);
        return { index, disabled: item.disabled, data: item.data };
      }) };
    },
    getState: async (ctx) => stateOf(ctx.control),
    getProperties: async (ctx) => settingsOf(ctx.control)
  };
}

// src/auto-complete/value.ts
var HAS_VALUE = { hasValue: { type: "boolean" } };
function refuseDisabled(ctx, text) {
  const fields = fieldsOf(ctx.control);
  const entries = Array.isArray(ctx.control.dataSource) ? ctx.control.dataSource : [];
  const held = entries.some((entry2) => {
    const item = itemOf(fields, entry2);
    return item.disabled && (matches(item.value, text) || matches(item.label, text));
  });
  if (held) {
    ctx.fail("Conflict", "The text matches a disabled AutoComplete item.");
  }
}
function change(name, description, permission, input, destructive) {
  return {
    name,
    description,
    mutability: "DataMutation",
    access: destructive ? "destructive" : "write",
    category: "data-change",
    readOnly: false,
    consequential: true,
    destructive,
    idempotent: true,
    returnsUntrustedContent: false,
    rawDataRead: false,
    requiresConfirmation: true,
    singleItem: true,
    requiredPermissions: [permission],
    inputSchema: { type: "object", additionalProperties: false, required: Object.keys(input), properties: input },
    outputSchema: { type: "object", additionalProperties: false, required: Object.keys(HAS_VALUE), properties: HAS_VALUE }
  };
}
var AUTO_COMPLETE_VALUE_TOOLS = [
  change("setValue", "Sets the AutoComplete value to any text. Text that equals an item value (see listSuggestions) selects that item.", "autocomplete.value.update", {
    value: { type: "string", minLength: 1, maxLength: 1e3, description: "The text to set." }
  }, false),
  change("clearValue", "Clears the AutoComplete value.", "autocomplete.value.delete", {}, true)
];
function previewValue(ctx, tool, args) {
  editable(ctx);
  const after = tool === "setValue" ? args.value : null;
  if (typeof after === "string") {
    refuseDisabled(ctx, after);
  }
  return { affectedCount: 1, changes: [{ before: valueOf(ctx.control).data, after: valueOf(ctx.control, after).data }] };
}
function autoCompleteValue() {
  const assign = (ctx, value) => {
    editable(ctx);
    if (value !== null) {
      refuseDisabled(ctx, value);
    }
    ctx.control.value = value;
    ctx.control.dataBind();
    return { hasValue: ctx.control.value !== null && ctx.control.value !== void 0 };
  };
  return {
    setValue: async (ctx, args) => assign(ctx, args.value),
    clearValue: async (ctx) => assign(ctx, null)
  };
}

// src/auto-complete/display.ts
function view(name, description, permission, input, output) {
  return {
    name,
    description,
    mutability: "ViewStateMutation",
    access: "write",
    category: "view",
    readOnly: false,
    consequential: false,
    destructive: false,
    idempotent: true,
    returnsUntrustedContent: false,
    rawDataRead: false,
    defaultEnabled: false,
    requiredPermissions: [permission],
    inputSchema: { type: "object", additionalProperties: false, required: Object.keys(input), properties: input },
    outputSchema: { type: "object", additionalProperties: false, required: Object.keys(output), properties: output }
  };
}
function protection(name, flag, description) {
  return {
    ...view(name, description, "autocomplete.state.update", { [flag]: { type: "boolean" } }, STATE),
    mutability: "DataMutation",
    category: "data-change",
    consequential: true,
    requiresConfirmation: true,
    singleItem: true
  };
}
var AUTO_COMPLETE_DISPLAY_TOOLS = [
  view("closePopup", "Closes the AutoComplete suggestion popup.", "autocomplete.view.update", {}, STATE),
  protection("setEnabled", "enabled", "Enables or disables the AutoComplete. Needs the person's approval."),
  protection("setReadOnly", "readonly", "Makes the AutoComplete read-only or editable. Needs the person's approval."),
  view("updateProperties", "Changes AutoComplete settings, such as placeholder, filterType or suggestionCount. Every value is checked before any changes.", "autocomplete.settings.update", {
    properties: { type: "object", additionalProperties: false, properties: SETTINGS }
  }, SETTINGS_OUTPUT)
];
function previewProtection(ctx, tool, args) {
  const flag = tool === "setEnabled" ? "enabled" : "readonly";
  const before = { [flag]: Reflect.get(ctx.control, flag) };
  return { affectedCount: 1, changes: [{ before, after: { [flag]: Reflect.get(args, flag) } }] };
}
function autoCompleteDisplay() {
  const assign = (ctx, values) => {
    for (const [name, value] of Object.entries(values)) {
      Reflect.set(ctx.control, name, value);
    }
    ctx.control.dataBind();
  };
  return {
    closePopup: async (ctx) => {
      ctx.control.hidePopup();
      return stateOf(ctx.control);
    },
    setEnabled: async (ctx, args) => {
      assign(ctx, args);
      return stateOf(ctx.control);
    },
    setReadOnly: async (ctx, args) => {
      assign(ctx, args);
      return stateOf(ctx.control);
    },
    updateProperties: async (ctx, args) => {
      editable(ctx);
      const settings = Object.values(args)[0];
      for (const name of ["width", "popupHeight", "popupWidth"]) {
        const size = Reflect.get(settings, name);
        if (typeof size === "string" && !SIZE_PATTERN.test(size)) {
          ctx.fail("InvalidArgument", `${name} must be a size such as 300px, 50% or 20rem.`);
        }
      }
      assign(ctx, settings);
      return settingsOf(ctx.control);
    }
  };
}

// src/auto-complete/item-editing.ts
var VALUE = { type: ["string", "number", "boolean"] };
var COUNT = { count: { type: "integer", minimum: 0 } };
function edit(name, description, permission, input, required) {
  return {
    name,
    description,
    mutability: "DataMutation",
    access: "write",
    category: "data-change",
    readOnly: false,
    consequential: true,
    destructive: false,
    idempotent: name !== "addItems",
    returnsUntrustedContent: false,
    rawDataRead: false,
    requiresConfirmation: true,
    requiredPermissions: [permission],
    inputSchema: { type: "object", additionalProperties: false, required, properties: input },
    outputSchema: { type: "object", additionalProperties: false, required: ["count"], properties: COUNT }
  };
}
var STATE_INPUT = {
  value: { ...VALUE, description: "The value of one item, or its text when no value matches." },
  values: { type: "array", minItems: 1, maxItems: 50, items: VALUE, description: "Several item values (or texts)." }
};
var ADD_INPUT = {
  items: { type: "array", minItems: 1, maxItems: 50, items: {
    type: "object",
    additionalProperties: false,
    required: ["value", "text"],
    properties: { value: VALUE, text: { type: "string", maxLength: 1e3 } }
  } },
  index: { type: "integer", minimum: 0, description: "Position to insert at. Default the end." }
};
var AUTO_COMPLETE_ITEM_EDITING_TOOLS = [
  edit("disableItem", "Disables AutoComplete suggestion items so they can't be picked. Give value or values. A value held by a disabled item is cleared. Needs fields.disabled mapped.", "autocomplete.items.update", STATE_INPUT, []),
  edit(
    "enableItem",
    "Enables disabled AutoComplete suggestion items. Give value or values. Needs fields.disabled mapped.",
    "autocomplete.items.update",
    STATE_INPUT,
    []
  ),
  edit(
    "addItems",
    "Adds suggestion items to the AutoComplete, each with a value and a text, at the end or at index.",
    "autocomplete.items.create",
    ADD_INPUT,
    ["items"]
  )
];
function planState(ctx, args, disabled) {
  var _a;
  if (args.value === void 0 === (args.values === void 0)) {
    ctx.fail("InvalidArgument", "Give value or values.");
  }
  const entries = localEntries(ctx);
  const fields = fieldsOf(ctx.control);
  const flag = fields.disabled;
  if (flag === void 0 || entries.some((entry2) => entry2 === null || typeof entry2 !== "object")) {
    return ctx.fail("Conflict", "The AutoComplete items can only be disabled with object items and fields.disabled mapped.");
  }
  if (!reaches(ctx, fields.value)) {
    ctx.fail("FieldNotAllowed", "The AutoComplete values are not visible to the agent.");
  }
  const items = entries.map((entry2) => itemOf(fields, entry2));
  const byLabel = reaches(ctx, fields.label);
  const targets = new Set(((_a = args.values) != null ? _a : [args.value]).map((wanted) => {
    const at = items.findIndex((item) => matches(item.value, wanted));
    const found = at < 0 && byLabel ? items.findIndex((item) => matches(item.label, wanted)) : at;
    return found < 0 ? ctx.fail("InvalidArgument", "The AutoComplete has no such item.") : found;
  }));
  const changed = [...targets].filter((index) => items.at(index).disabled !== disabled);
  const copies = entries.map((entry2, index) => changed.includes(index) ? { ...entry2, [flag]: disabled } : { ...entry2 });
  const value = ctx.control.value;
  return {
    changes: changed.map((index) => {
      const data = items.at(index).data;
      return { before: { index, disabled: !disabled, data }, after: { index, disabled, data } };
    }),
    entries: copies,
    count: changed.length,
    cleared: disabled && changed.some((index) => matches(items.at(index).value, value))
  };
}
function planAdd(ctx, args) {
  const entries = localEntries(ctx);
  const fields = fieldsOf(ctx.control);
  const primitive = entries.length > 0 && entries.every((entry2) => entry2 === null || typeof entry2 !== "object");
  if (!reaches(ctx, fields.label) || !primitive && !reaches(ctx, fields.value)) {
    ctx.fail("FieldNotAllowed", "The AutoComplete values are not writable by the agent.");
  }
  const current = entries.map((entry2) => itemOf(fields, entry2));
  const sample = current.length > 0 ? primitive ? current[0].label : current[0].value : void 0;
  const taken = new Set(current.map((item) => String(primitive ? item.label : item.value)));
  const position = new Map(Object.entries(args)).get("index");
  const at = Math.min(typeof position === "number" ? position : entries.length, entries.length);
  const added = args.items.map((item) => {
    const given = new Map(Object.entries(item));
    const value = given.get("value");
    const label = given.get("text");
    if (!primitive && fields.value === fields.label && value !== label) {
      ctx.fail("InvalidArgument", "The value and text fields are the same field, so each text must equal its value.");
    }
    const key = primitive ? label : value;
    if (sample !== void 0 && typeof key !== typeof sample) {
      ctx.fail("InvalidArgument", `The AutoComplete items hold ${typeof sample} values.`);
    }
    if (taken.has(String(key))) {
      ctx.fail("Conflict", "The AutoComplete already has an item with this value.");
    }
    taken.add(String(key));
    return primitive ? label : keyed(fields, value, label);
  });
  return {
    changes: added.map((entry2, offset) => ({ after: { index: at + offset, data: itemOf(fields, entry2).data } })),
    entries: [...entries.slice(0, at), ...added, ...entries.slice(at)],
    count: added.length,
    cleared: false
  };
}
function plan(ctx, tool, args) {
  editable(ctx);
  return tool === "addItems" ? planAdd(ctx, args) : planState(ctx, args, tool === "disableItem");
}
function previewItems(ctx, tool, args) {
  const { changes } = plan(ctx, tool, args);
  return { affectedCount: changes.length, changes };
}
function autoCompleteItemEditing() {
  const apply = async (ctx, tool, args) => {
    const planned = plan(ctx, tool, args);
    if (planned.count > 0) {
      ctx.control.dataSource = planned.entries;
      ctx.control.dataBind();
    }
    if (planned.cleared) {
      ctx.control.value = null;
      ctx.control.dataBind();
    }
    return { count: planned.count };
  };
  return {
    disableItem: (ctx, args) => apply(ctx, "disableItem", args),
    enableItem: (ctx, args) => apply(ctx, "enableItem", args),
    addItems: (ctx, args) => apply(ctx, "addItems", args)
  };
}

// src/auto-complete/auto-complete-webmcp.ts
var TOOLS = [
  ...AUTO_COMPLETE_READ_TOOLS,
  ...AUTO_COMPLETE_VALUE_TOOLS,
  ...AUTO_COMPLETE_DISPLAY_TOOLS,
  ...AUTO_COMPLETE_ITEM_EDITING_TOOLS
];
var PREVIEWS = /* @__PURE__ */ new Map([
  ["setValue", previewValue],
  ["clearValue", previewValue],
  ["setEnabled", previewProtection],
  ["setReadOnly", previewProtection],
  ["disableItem", previewItems],
  ["enableItem", previewItems],
  ["addItems", previewItems]
]);
function copyEntries(entries) {
  return entries.map((entry2) => entry2 !== null && typeof entry2 === "object" ? { ...entry2 } : entry2);
}
function sameEntry(a, b) {
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") {
    return Object.is(a, b);
  }
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => Object.is(Reflect.get(a, key), Reflect.get(b, key)));
}
function saved(ac) {
  return {
    value: ac.value,
    enabled: ac.enabled,
    readonly: ac.readonly,
    // EJ2 properties are accessors on the prototype, so they are read by name.
    settings: Object.fromEntries(Object.keys(SETTINGS).map((name) => [name, Reflect.get(ac, name)])),
    dataSource: Array.isArray(ac.dataSource) ? copyEntries(ac.dataSource) : null
  };
}
function fieldNames(ac) {
  const fields = fieldsOf(ac);
  const names = [fields.value, fields.label, ac.fields.groupBy];
  return [...new Set(names.filter((name) => !!name))];
}
function typeOf(ac, name) {
  const first = Array.isArray(ac.dataSource) ? ac.dataSource[0] : void 0;
  const value = first !== null && typeof first === "object" ? new Map(Object.entries(first)).get(name) : first;
  return typeof value === "number" || typeof value === "boolean" ? typeof value : "string";
}
function listable(limits, name) {
  if (limits.fields === void 0) {
    return true;
  }
  const level = limits.fields.get(name).sensitivity;
  return level === "public" || level === "pii" || level === "internal" && limits.allowRawDataRead === true;
}
var AutoCompleteWebMcp = {
  controlType: "AutoComplete",
  ej2ModuleName: "autocomplete",
  isReady: (ac) => {
    var _a;
    return !ac.isDestroyed && ((_a = ac.element) == null ? void 0 : _a.isConnected) === true;
  },
  catalog: () => TOOLS,
  handlers: { ...autoCompleteReads(), ...autoCompleteValue(), ...autoCompleteDisplay(), ...autoCompleteItemEditing() },
  checkpoint: (ac) => saved(ac),
  restore: async (ac, checkpoint) => {
    const state = checkpoint;
    for (const [name, value] of Object.entries(state.settings)) {
      Reflect.set(ac, name, value);
    }
    ac.enabled = state.enabled;
    ac.readonly = state.readonly;
    const copies = state.dataSource;
    const current = Array.isArray(ac.dataSource) ? ac.dataSource : null;
    if (copies !== null && (current === null || current.length !== copies.length || current.some((entry2, index) => !sameEntry(entry2, copies.at(index))))) {
      ac.dataSource = copyEntries(copies);
    }
    ac.dataBind();
    ac.value = state.value;
    ac.dataBind();
  },
  // FNV-1a over the state the write tools change, with each item read as text: binds an approval to the control's state
  // without copying the data source, and never throws on a circular, BigInt or Date value.
  stateHash: (ac) => {
    const fields = fieldsOf(ac);
    const items = Array.isArray(ac.dataSource) ? ac.dataSource.map((entry2) => {
      const item = itemOf(fields, entry2);
      return [String(item.value), String(item.label), item.disabled];
    }) : null;
    const text = JSON.stringify([
      String(ac.value),
      ac.enabled,
      ac.readonly,
      Object.keys(SETTINGS).map((name) => String(Reflect.get(ac, name))),
      items
    ]);
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
      hash = Math.imul(hash ^ text.charCodeAt(i), 16777619) >>> 0;
    }
    return `${text.length.toString(16)}-${hash.toString(16)}`;
  },
  // The core calls preview only for the approval-required tools listed in PREVIEWS.
  preview: async (ctx, tool, args) => PREVIEWS.get(tool)(ctx, tool, args),
  events: { destroyed: "destroyed" },
  // No field is declared public: values and texts keep the core default (internal). Apps widen it with `fields`.
  fieldSchema: (ac) => fieldNames(ac).map((name) => ({ name, type: typeOf(ac, name), isPrimaryKey: false, isReadOnly: false })),
  snapshot: (ac, limits) => {
    const fields = fieldNames(ac).filter((name) => listable(limits, name));
    const activeState = {
      itemCount: Array.isArray(ac.dataSource) ? ac.dataSource.length : null,
      hasValue: ac.value !== null && ac.value !== void 0,
      enabled: ac.enabled,
      readonly: ac.readonly
    };
    return {
      controlId: ac.element.id,
      controlType: "AutoComplete",
      schemaSummary: { fields },
      currentSelection: [],
      activeState,
      estimatedTokens: Math.ceil(JSON.stringify({ fields, activeState }).length / 4)
    };
  }
};

// third-party/staticfiles/react/src/webmcp/use-webmcp.ts
var import_react = require("react");
function optionsKey(options) {
  return JSON.stringify(options, (_key, value) => typeof value === "function" ? "fn" : value);
}
function liveOptions(read2) {
  const latest = (key) => new Map(Object.entries(read2())).get(key);
  return Object.fromEntries(Object.entries(read2()).map(([key, value]) => [key, typeof value !== "function" ? value : (...args) => {
    const current = latest(key);
    return typeof current === "function" ? current(...args) : void 0;
  }]));
}
function attach(control, options) {
  let handle;
  let waiting;
  const onCreated = () => {
    waiting == null ? void 0 : waiting.removeEventListener("created", onCreated);
    waiting = void 0;
    handle = WebMcp.register(control, liveOptions(options));
  };
  if (WebMcp.isReady(control)) {
    handle = WebMcp.register(control, liveOptions(options));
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
