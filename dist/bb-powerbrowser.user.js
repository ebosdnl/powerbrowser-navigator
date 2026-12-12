// ==UserScript==
// @name         Power Browser Navigator V2
// @description  Navigation, Quick switcher+, settings, diagnostics, and developer productivity tools for Betty Blocks.
// @tag          Productivity
// @version      3.6.8
// @updateURL    https://github.com/ebosdnl/powerbrowser-navigator/releases/latest/download/bb-powerbrowser.user.js
// @downloadURL  https://github.com/ebosdnl/powerbrowser-navigator/releases/latest/download/bb-powerbrowser.user.js
// @author       Enrique Bos, Menno Weijling (OG grondlegger), Sven Truschel, Hacker
// @match        https://*.betty.app/*
// @match        https://*.betty.services/*
// @match        https://*.bettyblocks.com/*
// @exclude      https://www.bettyblocks.com/*
// @exclude      https://bettyblocks.com/*
// @exclude      https://www*.bettyblocks.com/*
// @exclude      https://docs.bettyblocks.com/*
// @exclude      https://jobs.bettyblocks.com/*
// @exclude      https://status.bettyblocks.com/*
// @exclude      https://blog.bettyblocks.com/*
// @exclude      https://gitlab.betty.services/*
// @exclude      https://synapse.bettyblocks.com/*
// @exclude      https://academy.bettyblocks.com/*
// @exclude      https://assets.bettyblocks.com/*
// @exclude      https://assets.*.bettyblocks.com/*
// @exclude      https://content.bettyblocks.com/*
// @exclude      https://email.bettyblocks.com/*
// @exclude      https://hubspot.bettyblocks.com/*
// @exclude      https://id.bettyblocks.com/*
// @exclude      https://id.*.bettyblocks.com/*
// @exclude      https://jira.bettyblocks.com/*
// @exclude      https://l.bettyblocks.com/*
// @exclude      https://login.bettyblocks.com/*
// @exclude      https://login.*.bettyblocks.com/*
// @exclude      https://s3.*.bettyblocks.com/*
// @exclude      https://trial.bettyblocks.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=bettyblocks.com
// @grant        GM_setClipboard
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
// @grant        GM_addValueChangeListener
// @grant        GM_deleteValue
// @grant        GM_openInTab
// @grant        GM_registerMenuCommand
// @grant        GM_notification
// @grant        GM_cookie
// @grant        GM_info
// @grant        unsafeWindow
// @grant        window.onurlchange
// @connect      *
// @noframes
// @run-at       document-start
// ==/UserScript==

"use strict";
var PowerBrowserCore = (() => {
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

  // src/core/index.ts
  var index_exports = {};
  __export(index_exports, {
    QUICK_SWITCHER_RESULT_TYPES: () => QUICK_SWITCHER_RESULT_TYPES,
    RELEASE_NOTES: () => RELEASE_NOTES,
    auditArtifact: () => auditArtifact,
    buildArtifactSearchEntries: () => buildArtifactSearchEntries,
    createApplicationContext: () => createApplicationContext,
    createArtifactSnapshot: () => createArtifactSnapshot,
    createAuthStateMachine: () => createAuthStateMachine,
    createDiagnosticTimeline: () => createDiagnosticTimeline,
    createFeatureRegistry: () => createFeatureRegistry,
    createLogger: () => createLogger,
    createRuntimeNameLookup: () => createRuntimeNameLookup,
    csvCell: () => csvCell,
    describeRuntimeOptionValue: () => describeRuntimeOptionValue,
    diffArtifactSnapshots: () => diffArtifactSnapshots,
    emptyJsonLeafValues: () => emptyJsonLeafValues,
    findCurrentNavigatorDestination: () => findCurrentNavigatorDestination,
    findRuntimeBoundProperty: () => findRuntimeBoundProperty,
    getArtifactRelationships: () => getArtifactRelationships,
    getDockDividerGroups: () => getDockDividerGroups,
    getQuickSwitcherViewCachePolicy: () => getQuickSwitcherViewCachePolicy,
    hasApplicationOverride: () => hasApplicationOverride,
    isAuthenticationError: () => isAuthenticationError,
    isQuickSwitcherResultPreferences: () => isQuickSwitcherResultPreferences,
    isQuickSwitcherViewCacheFresh: () => isQuickSwitcherViewCacheFresh,
    isVersionNewer: () => isVersionNewer,
    layoutSandboxMenu: () => layoutSandboxMenu,
    listRuntimeInteractions: () => listRuntimeInteractions,
    listRuntimeQueries: () => listRuntimeQueries,
    normalizeEndpoints: () => normalizeEndpoints,
    normalizeQuickSwitcherResultPreferences: () => normalizeQuickSwitcherResultPreferences,
    normalizeUrlWithoutQuery: () => normalizeUrlWithoutQuery,
    readRuntimeRecords: () => readRuntimeRecords,
    redactDiagnosticValue: () => redactDiagnosticValue,
    removeApplicationOverride: () => removeApplicationOverride,
    removeApplicationProfile: () => removeApplicationProfile,
    resolveEditableSetting: () => resolveEditableSetting,
    resolveEffectiveSetting: () => resolveEffectiveSetting,
    searchArtifactEntries: () => searchArtifactEntries,
    selectors: () => selectors,
    setApplicationOverride: () => setApplicationOverride
  });

  // src/core/context.ts
  function createApplicationContext(initial = {}) {
    let snapshot = Object.freeze({ ...initial });
    const subscribers = /* @__PURE__ */ new Set();
    return Object.freeze({
      get current() {
        return snapshot;
      },
      update(patch) {
        const previous = snapshot;
        snapshot = Object.freeze({ ...snapshot, ...patch });
        subscribers.forEach((subscriber) => {
          subscriber(snapshot, previous);
        });
        return snapshot;
      },
      subscribe(subscriber) {
        subscribers.add(subscriber);
        return () => subscribers.delete(subscriber);
      }
    });
  }

  // src/core/auth-state.ts
  var AUTH_STATES = Object.freeze([
    "idle",
    "loading",
    "reauthenticating",
    "ready",
    "manual-login-required"
  ]);
  function createAuthStateMachine({
    initialState = "idle",
    onTransition,
    clock = () => (/* @__PURE__ */ new Date()).toISOString()
  } = {}) {
    if (!AUTH_STATES.includes(initialState)) {
      throw new Error(`Unknown authentication state "${initialState}".`);
    }
    let snapshot = Object.freeze({
      status: initialState,
      message: "",
      updatedAt: clock()
    });
    const subscribers = /* @__PURE__ */ new Set();
    return Object.freeze({
      get current() {
        return snapshot;
      },
      transition(status, message, details = {}) {
        if (!AUTH_STATES.includes(status)) {
          throw new Error(`Unknown authentication state "${status}".`);
        }
        const previous = snapshot;
        snapshot = Object.freeze({
          status,
          message: String(message || ""),
          updatedAt: clock(),
          ...details
        });
        onTransition?.(snapshot, previous);
        subscribers.forEach((subscriber) => {
          subscriber(snapshot, previous);
        });
        return snapshot;
      },
      subscribe(subscriber, { immediate = true } = {}) {
        subscribers.add(subscriber);
        if (immediate) subscriber(snapshot, null);
        return () => subscribers.delete(subscriber);
      }
    });
  }

  // src/core/diagnostic-timeline.ts
  var SENSITIVE_KEY = /authorization|bearer|cookie|csrf|xsrf|password|secret|token/i;
  var SENSITIVE_VALUE = /\bBearer\s+[A-Za-z0-9._~+/-]+=*|eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/gi;
  function redactDiagnosticValue(value, key = "") {
    if (SENSITIVE_KEY.test(key)) return "[REDACTED]";
    if (typeof value === "string") {
      return value.replace(SENSITIVE_VALUE, "[REDACTED]");
    }
    if (Array.isArray(value)) {
      return value.map((item) => redactDiagnosticValue(item));
    }
    if (value && typeof value === "object") {
      return Object.fromEntries(
        Object.entries(value).map(([childKey, childValue]) => [
          childKey,
          redactDiagnosticValue(childValue, childKey)
        ])
      );
    }
    return value;
  }
  function createDiagnosticTimeline({
    limit = 100,
    clock = () => (/* @__PURE__ */ new Date()).toISOString()
  } = {}) {
    const entries = [];
    return Object.freeze({
      add({ source, status, message, details }) {
        const entry = Object.freeze({
          timestamp: clock(),
          source: String(source || "general"),
          status: String(status || "info"),
          message: String(redactDiagnosticValue(String(message || ""))),
          ...details === void 0 ? {} : { details: redactDiagnosticValue(details) }
        });
        entries.push(entry);
        if (entries.length > limit) entries.splice(0, entries.length - limit);
        return entry;
      },
      entries() {
        return entries.map((entry) => ({ ...entry }));
      }
    });
  }

  // src/core/feature-registry.ts
  function createFeatureRegistry(logger) {
    const features = /* @__PURE__ */ new Map();
    async function invoke(feature, method, context) {
      const hook = feature[method];
      if (typeof hook !== "function") return;
      try {
        await hook(context);
      } catch (error) {
        logger?.error(`${feature.name}.${method} failed`, error);
      }
    }
    return Object.freeze({
      register(feature) {
        if (!feature?.name)
          throw new TypeError("Features require a unique name.");
        if (features.has(feature.name)) {
          throw new Error(`Feature "${feature.name}" is already registered.`);
        }
        features.set(feature.name, feature);
        return feature;
      },
      async start(context) {
        for (const feature of features.values())
          await invoke(feature, "start", context);
      },
      async sync(context) {
        for (const feature of features.values())
          await invoke(feature, "sync", context);
      },
      async stop(context) {
        for (const feature of [...features.values()].reverse()) {
          await invoke(feature, "stop", context);
        }
      },
      names: () => [...features.keys()]
    });
  }

  // src/core/logger.ts
  var LEVELS = Object.freeze({
    debug: 10,
    info: 20,
    warn: 30,
    error: 40,
    silent: Number.POSITIVE_INFINITY
  });
  function isLogLevel(value) {
    return typeof value === "string" && value in LEVELS;
  }
  function resolveLevel() {
    try {
      const value = GM_getValue("powerBrowserLogLevel", "debug");
      return isLogLevel(value) ? value : "warn";
    } catch {
      return "warn";
    }
  }
  function createLogger(scope, level = resolveLevel()) {
    const threshold = LEVELS[level] ?? LEVELS.warn;
    function write(method, message, details) {
      if (LEVELS[method] < threshold) return;
      const prefix = `[Power Browser:${scope}]`;
      if (details === void 0) {
        console[method](prefix, message);
      } else {
        console[method](prefix, message, details);
      }
    }
    return Object.freeze({
      child: (childScope) => createLogger(`${scope}:${childScope}`, level),
      debug: (message, details) => write("debug", message, details),
      info: (message, details) => write("info", message, details),
      warn: (message, details) => write("warn", message, details),
      error: (message, details) => write("error", message, details)
    });
  }

  // src/core/navigator-layout.ts
  function normalizePath(pathname) {
    return pathname.replace(/\/+$/, "") || "/";
  }
  function continues(value, prefix) {
    return value === prefix || value.startsWith(`${prefix}/`);
  }
  function findCurrentNavigatorDestination(candidates, currentHref) {
    let page;
    try {
      page = new URL(currentHref);
    } catch {
      return null;
    }
    const pagePath = normalizePath(page.pathname);
    let best = null;
    for (const candidate of candidates) {
      let target;
      try {
        target = new URL(candidate.href);
      } catch {
        continue;
      }
      if (target.origin !== page.origin) continue;
      const targetPath = normalizePath(target.pathname);
      const pathMatches = targetPath === "/" ? pagePath === "/" : continues(pagePath, targetPath);
      const hashMatches = !target.hash || continues(page.hash, target.hash);
      if (!pathMatches || !hashMatches) continue;
      const score = targetPath.length + target.hash.length;
      if (!best || score > best.score) best = { id: candidate.id, score };
    }
    return best?.id ?? null;
  }
  function getDockDividerGroups(groupOrder, items) {
    return groupOrder.filter(
      (group) => items.some((item) => item.group === group && item.visible)
    ).slice(1);
  }
  function layoutSandboxMenu(entries, liftToParentLevel) {
    const roots = [];
    const lastAtDepth = [];
    for (const { application, depth } of entries) {
      const parent = depth > 0 ? lastAtDepth[depth - 1] ?? null : null;
      const node = { application, parent, children: [] };
      if (parent) parent.children.push(node);
      else roots.push(node);
      lastAtDepth[parent ? depth : 0] = node;
      lastAtDepth.length = (parent ? depth : 0) + 1;
    }
    const rows = [];
    const emit = (node, depth, connectsTo, liftedToParentLevel) => {
      const index = rows.length;
      rows.push({
        application: node.application,
        depth,
        parent: node.parent?.application ?? null,
        liftedToParentLevel,
        connectorSpan: connectsTo < 0 ? 0 : index - connectsTo
      });
      const lifted = node.children.filter(
        (child) => liftToParentLevel(child.application)
      );
      for (const child of node.children) {
        if (!lifted.includes(child)) emit(child, depth + 1, index, false);
      }
      for (const child of lifted) emit(child, depth, connectsTo, true);
    };
    for (const root of roots) emit(root, 0, -1, false);
    return rows;
  }

  // src/core/selectors.ts
  var selectors = Object.freeze({
    csrfMeta: 'meta[name="csrf-token"]',
    actionPlaygroundDialog: '[role="dialog"][data-state="open"]',
    actionPlaygroundPublicIcon: '[data-testid="icon_publicaction"]',
    actionPlaygroundTab: '[role="tab"]',
    actionPlaygroundPanel: '[role="tabpanel"]',
    betty5VariableBrowser: ".variables_browser, .model_browser"
  });

  // src/core/domain-utils.ts
  function normalizeEndpoints(endpoints) {
    if (Array.isArray(endpoints)) return endpoints;
    if (endpoints && typeof endpoints === "object")
      return Object.values(endpoints);
    return [];
  }
  function csvCell(value) {
    const text2 = value == null ? "" : String(value);
    return `"${text2.replaceAll('"', '""')}"`;
  }
  function isAuthenticationError(errors) {
    return (Array.isArray(errors) ? errors : [errors]).some((error) => {
      const structured = error && typeof error === "object" ? error : void 0;
      const code = String(
        structured?.extensions?.code ?? structured?.code ?? ""
      ).toUpperCase();
      const message = String(structured?.message ?? error ?? "");
      return ["UNAUTHENTICATED", "UNAUTHORIZED", "TOKEN_EXPIRED"].includes(code) || /(?:not authenticated|unauthenticated|authentication required|jwt expired|token (?:has )?expired|invalid (?:access )?token)/i.test(
        message
      );
    });
  }

  // src/core/artifact-insights.ts
  var ARTIFACT_COLLECTIONS = [
    "models",
    "properties",
    "pages",
    "endpoints",
    "actions",
    "actionVariables",
    "forms",
    "variables",
    "partials",
    "fileAssets",
    "customModelAttributes"
  ];
  var KIND_BY_COLLECTION = {
    models: "model",
    properties: "property",
    pages: "page",
    endpoints: "endpoint",
    actions: "action",
    actionVariables: "action variable",
    forms: "form",
    variables: "variable",
    partials: "partial",
    fileAssets: "file asset",
    customModelAttributes: "model validation"
  };
  function isRecord(value) {
    return Boolean(value && typeof value === "object" && !Array.isArray(value));
  }
  function collectionRecords(collection) {
    if (Array.isArray(collection)) {
      return collection.map((record, index) => ({ key: String(index), record })).filter(
        (entry) => isRecord(entry.record)
      );
    }
    if (!isRecord(collection)) return [];
    return Object.entries(collection).map(([key, record]) => ({ key, record })).filter(
      (entry) => isRecord(entry.record)
    );
  }
  function text(value) {
    return value == null ? "" : String(value);
  }
  function recordId(record, key) {
    return text(record.id || record.uuid || record.identifier || key);
  }
  function recordLabel(collection, record, key) {
    const preferred = record.name || record.label || record.title || record.filename || record.url || record.id || key;
    const label = text(preferred);
    return collection === "properties" && record.label && record.name ? `${text(record.label)} (${text(record.name)})` : label;
  }
  function stableStringify(value) {
    if (Array.isArray(value)) {
      return `[${value.map(stableStringify).join(",")}]`;
    }
    if (isRecord(value)) {
      return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(",")}}`;
    }
    return JSON.stringify(value) ?? "null";
  }
  function fingerprint(value) {
    const source = stableStringify(value);
    let hash = 2166136261;
    for (let index = 0; index < source.length; index += 1) {
      hash ^= source.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, "0");
  }
  function buildArtifactSearchEntries(artifact) {
    if (!isRecord(artifact)) return [];
    const entries = [];
    const modelNames = new Map(
      collectionRecords(artifact.models).map(({ key, record }) => [
        recordId(record, key),
        recordLabel("models", record, key)
      ])
    );
    for (const collection of ARTIFACT_COLLECTIONS) {
      for (const { key, record } of collectionRecords(artifact[collection])) {
        const id = recordId(record, key);
        const label = recordLabel(collection, record, key);
        const details = [
          record.kind,
          record.apiVersion,
          record.url,
          record.modelId ? modelNames.get(text(record.modelId)) : ""
        ].filter(Boolean).map(text);
        const meta = [KIND_BY_COLLECTION[collection], ...details].join(" \xB7 ");
        entries.push({
          collection,
          kind: KIND_BY_COLLECTION[collection],
          id,
          label,
          meta,
          searchText: [
            collection,
            KIND_BY_COLLECTION[collection],
            id,
            label,
            ...details,
            record.mutation
          ].join(" ").toLowerCase(),
          record
        });
      }
    }
    return entries.sort(
      (left, right) => left.label.localeCompare(right.label, void 0, {
        sensitivity: "base"
      }) || left.kind.localeCompare(right.kind)
    );
  }
  function searchArtifactEntries(entries, query, limit = 100) {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return entries.slice(0, limit);
    const terms = normalized.split(/\s+/).filter(Boolean);
    return entries.filter((entry) => terms.every((term) => entry.searchText.includes(term))).map((entry) => {
      const label = entry.label.toLowerCase();
      const id = entry.id.toLowerCase();
      const score = id === normalized ? 0 : label === normalized ? 1 : label.startsWith(normalized) ? 2 : label.includes(normalized) ? 3 : 4;
      return { entry, score };
    }).sort(
      (left, right) => left.score - right.score || left.entry.label.localeCompare(right.entry.label)
    ).slice(0, limit).map(({ entry }) => entry);
  }
  function collectReferences(value, path = "", output = []) {
    if (Array.isArray(value)) {
      value.forEach((item) => {
        collectReferences(item, path, output);
      });
      return output;
    }
    if (!isRecord(value)) return output;
    for (const [key, nested] of Object.entries(value)) {
      const field = path ? `${path}.${key}` : key;
      if (/Ids?$/i.test(key) || /^(variables|properties|fields|actions|endpoints|pages|models|partials)$/i.test(
        key
      )) {
        const values = Array.isArray(nested) ? nested : [nested];
        values.filter(
          (candidate) => typeof candidate === "string" || typeof candidate === "number"
        ).forEach((candidate) => {
          output.push({ field, id: String(candidate) });
        });
      } else if (isRecord(nested) || Array.isArray(nested)) {
        collectReferences(nested, field, output);
      }
    }
    return output;
  }
  function getArtifactRelationships(entries, selected) {
    const byId = /* @__PURE__ */ new Map();
    entries.forEach((entry) => {
      byId.set(entry.id, [...byId.get(entry.id) || [], entry]);
    });
    const relationships = [];
    const seen = /* @__PURE__ */ new Set();
    const add = (direction, field, entry) => {
      if (entry === selected) return;
      const key = `${direction}:${field}:${entry.collection}:${entry.id}`;
      if (seen.has(key)) return;
      seen.add(key);
      relationships.push({ direction, field, entry });
    };
    collectReferences(selected.record).forEach(({ field, id }) => {
      (byId.get(id) || []).forEach((entry) => {
        add("outgoing", field, entry);
      });
    });
    entries.forEach((entry) => {
      if (entry === selected) return;
      collectReferences(entry.record).forEach(({ field, id }) => {
        if (id === selected.id) add("incoming", field, entry);
      });
    });
    return relationships.sort(
      (left, right) => left.direction.localeCompare(right.direction) || left.entry.kind.localeCompare(right.entry.kind) || left.entry.label.localeCompare(right.entry.label)
    );
  }
  function auditArtifact(artifact) {
    if (!isRecord(artifact)) {
      return [
        {
          severity: "error",
          collection: "artifact",
          id: "",
          message: "The artifact is unavailable or invalid."
        }
      ];
    }
    const issues = [];
    const models = collectionRecords(artifact.models);
    const properties = collectionRecords(artifact.properties);
    const pages = collectionRecords(artifact.pages);
    const endpoints = collectionRecords(artifact.endpoints);
    const modelIds = new Set(
      models.map(({ key, record }) => recordId(record, key))
    );
    const propertyById = new Map(
      properties.map(({ key, record }) => [recordId(record, key), record])
    );
    const pageIds = new Set(
      pages.map(({ key, record }) => recordId(record, key))
    );
    const endpointIds = new Set(
      endpoints.map(({ key, record }) => recordId(record, key))
    );
    models.forEach(({ key, record }) => {
      const id = recordId(record, key);
      const labelPropertyId = text(record.labelPropertyId);
      if (labelPropertyId && (!propertyById.has(labelPropertyId) || text(propertyById.get(labelPropertyId)?.modelId) !== id)) {
        issues.push({
          severity: "error",
          collection: "models",
          id,
          message: `Label property ${labelPropertyId} is missing or belongs to another model.`
        });
      }
    });
    properties.forEach(({ key, record }) => {
      const id = recordId(record, key);
      const modelId = text(record.modelId);
      const referenceModelId = text(record.referenceModelId);
      if (modelId && !modelIds.has(modelId)) {
        issues.push({
          severity: "error",
          collection: "properties",
          id,
          message: `Model ${modelId} does not exist.`
        });
      }
      if (referenceModelId && !modelIds.has(referenceModelId)) {
        issues.push({
          severity: "error",
          collection: "properties",
          id,
          message: `Referenced model ${referenceModelId} does not exist.`
        });
      }
    });
    pages.forEach(({ key, record }) => {
      const id = recordId(record, key);
      const endpointId = text(record.endpointId);
      if (endpointId && !endpointIds.has(endpointId)) {
        issues.push({
          severity: "error",
          collection: "pages",
          id,
          message: `Endpoint ${endpointId} does not exist.`
        });
      }
    });
    const endpointsByUrl = /* @__PURE__ */ new Map();
    endpoints.forEach(({ key, record }) => {
      const id = recordId(record, key);
      const url = text(record.url);
      if (!url) {
        issues.push({
          severity: "warning",
          collection: "endpoints",
          id,
          message: "Endpoint has no URL."
        });
        return;
      }
      endpointsByUrl.set(url, [...endpointsByUrl.get(url) || [], id]);
    });
    endpointsByUrl.forEach((ids, url) => {
      if (ids.length > 1) {
        issues.push({
          severity: "warning",
          collection: "endpoints",
          id: ids.join(", "),
          message: `Duplicate endpoint URL ${url}.`
        });
      }
    });
    const application = isRecord(artifact.application) ? artifact.application : {};
    const notFoundPageId = text(
      artifact.notFoundPageId || application.notFoundPageId
    );
    if (notFoundPageId && !pageIds.has(notFoundPageId)) {
      issues.push({
        severity: "error",
        collection: "application",
        id: notFoundPageId,
        message: "The configured not-found page does not exist."
      });
    }
    collectionRecords(artifact.fileAssets).forEach(({ key, record }) => {
      if (!record.url) {
        issues.push({
          severity: "warning",
          collection: "fileAssets",
          id: recordId(record, key),
          message: "File asset has no URL."
        });
      }
    });
    collectionRecords(artifact.actions).forEach(({ key, record }) => {
      if (!record.mutation) {
        issues.push({
          severity: "warning",
          collection: "actions",
          id: recordId(record, key),
          message: "Action has no mutation."
        });
      }
    });
    return issues.sort(
      (left, right) => ["error", "warning", "info"].indexOf(left.severity) - ["error", "warning", "info"].indexOf(right.severity) || left.collection.localeCompare(right.collection) || left.id.localeCompare(right.id)
    );
  }
  function createArtifactSnapshot(artifact, capturedAt = (/* @__PURE__ */ new Date()).toISOString()) {
    const source = isRecord(artifact) ? artifact : {};
    const application = isRecord(source.application) ? source.application : {};
    const applicationIdentifier = text(
      source.applicationIdentifier || application.identifier
    );
    const collections = {};
    for (const collection of ARTIFACT_COLLECTIONS) {
      collections[collection] = collectionRecords(source[collection]).map(({ key, record }) => ({
        id: recordId(record, key),
        label: recordLabel(collection, record, key),
        fingerprint: fingerprint(record)
      })).sort((left, right) => left.id.localeCompare(right.id));
    }
    return {
      formatVersion: 1,
      applicationIdentifier,
      capturedAt,
      collections
    };
  }
  function diffArtifactSnapshots(previous, current) {
    const collectionNames = /* @__PURE__ */ new Set([
      ...Object.keys(previous.collections || {}),
      ...Object.keys(current.collections || {})
    ]);
    return [...collectionNames].sort().map((collection) => {
      const before = new Map(
        (previous.collections?.[collection] || []).map((item) => [
          item.id,
          item
        ])
      );
      const after = new Map(
        (current.collections?.[collection] || []).map((item) => [
          item.id,
          item
        ])
      );
      return {
        collection,
        added: [...after.values()].filter((item) => !before.has(item.id)),
        removed: [...before.values()].filter((item) => !after.has(item.id)),
        changed: [...after.values()].filter(
          (item) => before.has(item.id) && before.get(item.id)?.fingerprint !== item.fingerprint
        )
      };
    }).filter(
      ({ added, removed, changed }) => added.length || removed.length || changed.length
    );
  }

  // src/core/settings-profiles.ts
  function hasApplicationOverride(profiles, identifier, key) {
    return Boolean(
      identifier && profiles[identifier] && Object.hasOwn(profiles[identifier], key)
    );
  }
  function resolveEffectiveSetting(globalValue, profiles, identifier, key) {
    return hasApplicationOverride(profiles, identifier, key) ? profiles[identifier][key] : globalValue;
  }
  function resolveEditableSetting(scope, globalValue, profiles, identifier, key) {
    return scope === "application" ? resolveEffectiveSetting(globalValue, profiles, identifier, key) : globalValue;
  }
  function setApplicationOverride(profiles, identifier, key, value) {
    return {
      ...profiles,
      [identifier]: {
        ...profiles[identifier] || {},
        [key]: value
      }
    };
  }
  function removeApplicationOverride(profiles, identifier, key) {
    if (!hasApplicationOverride(profiles, identifier, key)) return profiles;
    const nextProfile = { ...profiles[identifier] };
    delete nextProfile[key];
    const nextProfiles = { ...profiles };
    if (Object.keys(nextProfile).length) nextProfiles[identifier] = nextProfile;
    else delete nextProfiles[identifier];
    return nextProfiles;
  }
  function removeApplicationProfile(profiles, identifier) {
    if (!Object.hasOwn(profiles, identifier)) {
      return profiles;
    }
    const nextProfiles = { ...profiles };
    delete nextProfiles[identifier];
    return nextProfiles;
  }

  // src/core/release-notes.ts
  var RELEASE_NOTES = {
    summary: "A runtime inspector, a redesigned Betty 5 back office and a repaired Next-gen action canvas.",
    features: [
      {
        title: "Runtime inspector",
        description: "On a runtime page, hold Alt and hover a component to see its options, parents and interactions, and the data on the page. Alt + click opens it in the page builder.",
        tag: "New",
        icon: "inspect",
        settingKey: "buttonRuntimeInspectHidden"
      },
      {
        title: "Betty 5 back office redesign",
        description: "The classic back office gets a modern look in the colours of your theme: a graphite menu, rounded sheets, and restyled lists and action diagrams.",
        tag: "New",
        icon: "backoffice",
        settingKey: "extraB5ModernBackoffice"
      },
      {
        title: "Duplicate and paste work again",
        description: "Duplicate and Paste no longer fail with a missing store on the Next-gen action canvas, and the canvas stays filled after a refresh.",
        tag: "Improved",
        icon: "copy",
        settingKey: "nextgenActionStepCopyPaste"
      },
      {
        title: "More exact undo",
        description: "Undo puts a deleted step back in its exact position, and a duplicate takes one undo instead of two.",
        tag: "Improved",
        icon: "arrowUp",
        settingKey: "nextgenActionStepHistory"
      }
    ],
    alsoInRelease: [
      "The navigator bar is more compact.",
      "The page builder's component sidebar opens on Components instead of Widgets.",
      "Shift + click selects a range of rows in Betty 5 grids in Firefox.",
      "Loading a saved version of an action can remove steps from the canvas instead of failing.",
      "The Betty theme shows the Betty Blocks gradient on the navigator bar and the side menus.",
      "The scope menu closes when you choose an option or press Escape.",
      "The delete message says that undo brings the step back when history is on."
    ]
  };

  // src/core/runtime-inspector.ts
  var ID_PATTERN = /[0-9a-f]{32}/g;
  function isRecord2(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }
  function toList(collection) {
    const items = Array.isArray(collection) ? collection : isRecord2(collection) ? Object.values(collection) : [];
    return items.filter(isRecord2);
  }
  function isPropertyPath(value) {
    return isRecord2(value) && Array.isArray(value.id) && value.id.length > 0 && value.id.every((id) => typeof id === "string");
  }
  function createRuntimeNameLookup(artifact) {
    const source = isRecord2(artifact) ? artifact : {};
    const models = /* @__PURE__ */ new Map();
    for (const model of toList(source.models)) {
      if (typeof model.id === "string" && typeof model.name === "string") {
        models.set(model.id, model.name);
      }
    }
    const names = new Map(models);
    for (const property of toList(source.properties)) {
      if (typeof property.id !== "string" || typeof property.name !== "string") {
        continue;
      }
      const model = typeof property.modelId === "string" ? models.get(property.modelId) : void 0;
      names.set(property.id, model ? `${model}.${property.name}` : property.name);
    }
    return (id) => names.get(id) ?? null;
  }
  function describePropertyPath(path, lookup) {
    const names = path.id.map(lookup);
    if (names.some((name) => name === null)) {
      return typeof path.name === "string" && path.name ? path.name : path.id.join(".");
    }
    return names.map((name, index) => index === 0 ? name : String(name).split(".").pop()).join(".");
  }
  function describeRuntimeOptionValue(value, lookup) {
    if (value === null || value === void 0) return "";
    if (typeof value === "string") return lookup(value) ?? value;
    if (typeof value !== "object") return String(value);
    if (Array.isArray(value)) {
      const text2 = value.some(
        (item) => item !== null && typeof item === "object"
      );
      return value.map(
        (item) => isPropertyPath(item) ? `{{${describePropertyPath(item, lookup)}}}` : describeRuntimeOptionValue(item, lookup)
      ).join(text2 ? "" : ", ");
    }
    if (isPropertyPath(value)) return describePropertyPath(value, lookup);
    return JSON.stringify(value).replace(ID_PATTERN, (id) => lookup(id) ?? id);
  }
  function findRuntimeBoundProperty(options, lookup) {
    if (!isRecord2(options)) return null;
    const path = [options.property, ...Object.values(options)].find(
      isPropertyPath
    );
    return path ? describePropertyPath(path, lookup) : null;
  }
  function listRuntimeQueries(cache) {
    const root = isRecord2(cache) && isRecord2(cache.ROOT_QUERY) ? cache.ROOT_QUERY : {};
    return Object.keys(root).filter((key) => key !== "__typename").map((key) => {
      const open = key.indexOf("(");
      const hasArgs = open !== -1 && key.endsWith(")");
      let args = null;
      if (hasArgs) {
        const text2 = key.slice(open + 1, -1);
        try {
          args = JSON.parse(text2);
        } catch {
          args = text2;
        }
      }
      const value = root[key];
      const items = isRecord2(value) && Array.isArray(value.results) ? value.results : Array.isArray(value) ? value : [value];
      return {
        key,
        name: hasArgs ? key.slice(0, open) : key,
        args,
        refs: items.flatMap(
          (item) => isRecord2(item) && typeof item.__ref === "string" ? [item.__ref] : []
        ),
        totalCount: isRecord2(value) && typeof value.totalCount === "number" ? value.totalCount : null
      };
    });
  }
  function simplifyCacheValue(value) {
    if (Array.isArray(value)) return value.map(simplifyCacheValue);
    if (isRecord2(value) && typeof value.__ref === "string") return value.__ref;
    return value;
  }
  function readRuntimeRecords(cache, refs, limit = Infinity) {
    if (!isRecord2(cache)) return [];
    return refs.slice(0, limit).map((ref) => cache[ref]).filter(isRecord2).map(
      (record) => Object.fromEntries(
        Object.entries(record).filter(([key]) => key !== "__typename").map(([key, value]) => [key, simplifyCacheValue(value)])
      )
    );
  }
  var INTERACTION_CALL_PATTERN = /=([\w$]+)\.current\)\|\|null==\([\w$]+=[\w$]+(?:\.([\w$]+)|\["([^"]+)"\])\)/g;
  function findRuntimeInteractionTarget(script, from, ref) {
    const name = ref.replace(/\$/g, "\\$");
    let start = 0;
    let end = script.length;
    const declarations = new RegExp(
      `(?<![\\w$])${name}=\\(0,[\\w$]+\\.useRef\\)\\(`,
      "g"
    );
    for (const declaration of script.matchAll(declarations)) {
      if (declaration.index > from) {
        end = declaration.index;
        break;
      }
      start = declaration.index;
    }
    const target = new RegExp(`uuid:"([^"]+)",ref:${name}[,}]`).exec(
      script.slice(start, end)
    );
    return target ? target[1] : null;
  }
  function listRuntimeInteractions(handlers, uuid, script) {
    const text2 = script ?? "";
    const component = uuid ? text2.indexOf(`uuid:"${uuid}"`) : -1;
    return Object.entries(handlers).map(([event, source]) => {
      const from = component === -1 ? -1 : text2.indexOf(source, component);
      return {
        event,
        calls: [...source.matchAll(INTERACTION_CALL_PATTERN)].map((call) => ({
          name: call[2] ?? call[3],
          target: from === -1 ? null : findRuntimeInteractionTarget(text2, from, call[1])
        }))
      };
    });
  }

  // src/core/version.ts
  function parseVersion(version) {
    const normalized = String(version || "").trim().replace(/^v/i, "").split("+", 1)[0];
    const [numberPart, prereleasePart = ""] = normalized.split("-", 2);
    return {
      numbers: numberPart.split(".").map((part) => Number.parseInt(part, 10) || 0),
      prerelease: prereleasePart ? prereleasePart.split(".") : []
    };
  }
  function compareVersions(left, right) {
    const a = parseVersion(left);
    const b = parseVersion(right);
    const length = Math.max(a.numbers.length, b.numbers.length);
    for (let index = 0; index < length; index += 1) {
      const difference = (a.numbers[index] || 0) - (b.numbers[index] || 0);
      if (difference) return Math.sign(difference);
    }
    if (!a.prerelease.length && b.prerelease.length) return 1;
    if (a.prerelease.length && !b.prerelease.length) return -1;
    const prereleaseLength = Math.max(a.prerelease.length, b.prerelease.length);
    for (let index = 0; index < prereleaseLength; index += 1) {
      const leftPart = a.prerelease[index];
      const rightPart = b.prerelease[index];
      if (leftPart === void 0) return -1;
      if (rightPart === void 0) return 1;
      if (leftPart === rightPart) continue;
      const leftNumber = /^\d+$/.test(leftPart) ? Number(leftPart) : null;
      const rightNumber = /^\d+$/.test(rightPart) ? Number(rightPart) : null;
      if (leftNumber !== null && rightNumber !== null) {
        return Math.sign(leftNumber - rightNumber);
      }
      if (leftNumber !== null) return -1;
      if (rightNumber !== null) return 1;
      return leftPart.localeCompare(rightPart);
    }
    return 0;
  }
  function isVersionNewer(candidate, current) {
    return compareVersions(candidate, current) > 0;
  }

  // src/core/view-cache-policy.ts
  var parseTimestamp = (value) => {
    const timestamp = Date.parse(value || "");
    return Number.isNaN(timestamp) ? 0 : timestamp;
  };
  function getQuickSwitcherViewCachePolicy(identifier, applicationFamily) {
    const applications = (Array.isArray(applicationFamily) ? applicationFamily : applicationFamily ? [applicationFamily] : []).filter((application) => application?.id && application?.identifier);
    const currentApplication = applications.find(
      (application) => application.identifier === identifier
    );
    if (!currentApplication) {
      return {
        kind: "unknown",
        cacheKey: "unknown",
        lowerMergeVersions: {}
      };
    }
    const currentId = String(currentApplication.id);
    const lowerApplications = applications.filter((application) => {
      const parentId = application.parentId ?? application.parent?.id;
      return !application.isBranch && String(parentId || "") === currentId;
    });
    if (currentApplication.isBranch || !lowerApplications.length) {
      return {
        kind: "development",
        cacheKey: "development",
        lowerMergeVersions: {}
      };
    }
    const lowerMergeVersions = Object.fromEntries(
      lowerApplications.map(
        (application) => [
          String(application.id),
          parseTimestamp(application.lastMerge?.insertedAt)
        ]
      ).sort(([left], [right]) => left.localeCompare(right))
    );
    return {
      kind: "merge-aware",
      cacheKey: `merge:${Object.entries(lowerMergeVersions).map(([id, timestamp]) => `${id}:${timestamp}`).join(",")}`,
      lowerMergeVersions
    };
  }
  function isQuickSwitcherViewCacheFresh(entry, policy, now = Date.now(), developmentTtl = 5 * 60 * 1e3) {
    if (entry.environmentKind !== policy.kind) {
      return false;
    }
    if (policy.kind === "merge-aware") {
      const cachedMergeVersions = entry.lowerMergeVersions || {};
      return Object.entries(policy.lowerMergeVersions).every(
        ([applicationId, timestamp]) => Number(cachedMergeVersions[applicationId] || 0) >= timestamp
      );
    }
    return now - Number(entry.savedAt || 0) <= developmentTtl;
  }

  // src/core/quick-switcher-preferences.ts
  var QUICK_SWITCHER_RESULT_TYPES = Object.freeze([
    Object.freeze({ id: "navigation", label: "Navigation" }),
    Object.freeze({ id: "view", label: "View" }),
    Object.freeze({ id: "page", label: "Page" }),
    Object.freeze({ id: "action", label: "Action" }),
    Object.freeze({ id: "model", label: "Model" }),
    Object.freeze({ id: "property", label: "Property" }),
    Object.freeze({ id: "relation", label: "Relation" })
  ]);
  function normalizeQuickSwitcherResultPreferences(value) {
    const knownIds = new Set(
      QUICK_SWITCHER_RESULT_TYPES.map(({ id }) => id)
    );
    const seen = /* @__PURE__ */ new Set();
    const normalized = [];
    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (!item || typeof item !== "object") return;
        const id = String(item.id || "");
        if (!knownIds.has(id) || seen.has(id)) return;
        seen.add(id);
        normalized.push({
          id,
          enabled: item.enabled !== false
        });
      });
    }
    QUICK_SWITCHER_RESULT_TYPES.forEach(({ id }) => {
      if (!seen.has(id)) normalized.push({ id, enabled: true });
    });
    return normalized;
  }
  function isQuickSwitcherResultPreferences(value) {
    if (!Array.isArray(value) || value.length !== QUICK_SWITCHER_RESULT_TYPES.length) {
      return false;
    }
    const normalized = normalizeQuickSwitcherResultPreferences(value);
    return normalized.every(
      (item, index) => item.id === value[index]?.id && typeof value[index]?.enabled === "boolean"
    );
  }
  function normalizeUrlWithoutQuery(value, base = "https://power-browser.invalid/") {
    try {
      const url = new URL(value, base);
      url.search = "";
      return url.toString();
    } catch {
      return String(value || "").split("?", 1)[0];
    }
  }
  function emptyJsonLeafValues(value) {
    if (Array.isArray(value)) return value.map(emptyJsonLeafValues);
    if (value && typeof value === "object") {
      return Object.fromEntries(
        Object.entries(value).map(([key, child]) => [
          key,
          emptyJsonLeafValues(child)
        ])
      );
    }
    return "";
  }
  return __toCommonJS(index_exports);
})();
globalThis.PowerBrowserCore = PowerBrowserCore;

GM_addStyle("\n    /* Font stacks for every Power Browser element, including the ones it adds\n       to Betty Blocks dialogs, so they are defined on the page root. */\n    :root {\n      --pb-font-sans: Inter, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n      --pb-font-mono: ui-monospace, SFMono-Regular, Consolas, monospace;\n    }\n\n    .power-browser-action-playground-dialog-v2 {\n      top: 72px !important;\n      width: min(900px, calc(100vw - 48px)) !important;\n      max-width: min(900px, calc(100vw - 48px)) !important;\n      height: min(880px, calc(100vh - 88px)) !important;\n      min-height: min(720px, calc(100vh - 88px)) !important;\n      max-height: calc(100vh - 88px) !important;\n      grid-template-rows: auto minmax(0, 1fr) auto auto !important;\n      overflow: hidden !important;\n      transform: translateX(-50%) !important;\n    }\n\n    .power-browser-action-playground-dialog-v2\n      > .box-border.overflow-auto {\n      min-height: 0 !important;\n      overflow-x: hidden !important;\n      overflow-y: auto !important;\n      padding-right: 6px;\n    }\n\n    .power-browser-action-playground-dialog-v2\n      > .flex.flex-row.justify-between.gap-2 {\n      position: relative;\n      z-index: 1;\n      flex-shrink: 0;\n      background: white;\n    }\n\n    .power-browser-action-playground-dialog-v2\n      [data-power-browser-action-headers-v2] {\n      padding-bottom: 4px;\n    }\n\n    .power-browser-action-playground-dialog-v2\n      [data-power-browser-action-headers-v2]\n      textarea {\n      min-height: 112px;\n    }\n\n    .power-browser-action-playground-dialog-v2\n      textarea[data-power-browser-action-variables-v2] {\n      max-height: calc(12em + 16px) !important;\n    }\n\n    .power-browser-action-alert-v2 {\n      display: none;\n      margin: 4px 0 12px;\n      padding: 10px 12px;\n      color: #991b1b;\n      background: #fef2f2;\n      border: 1px solid #fecaca;\n      border-radius: 6px;\n      font: 500 12px/1.4 var(--pb-font-sans);\n    }\n\n    .power-browser-action-alert-v2.open {\n      display: block;\n    }\n\n    .power-browser-action-logs-panel-v350 {\n      min-height: 260px;\n      padding: 12px 2px 4px;\n      color: #343844;\n      font: 13px/1.4 var(--pb-font-sans);\n    }\n\n    .power-browser-action-logs-toolbar-v350,\n    .power-browser-action-logs-toolbar-v350 > div {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n    }\n\n    .power-browser-action-logs-toolbar-v350 button {\n      padding: 6px 9px;\n      border: 1px solid #d1d5db;\n      border-radius: 5px;\n      background: #fff;\n      cursor: pointer;\n    }\n\n    .power-browser-action-logs-toolbar-v350 button:disabled {\n      opacity: 0.45;\n      cursor: not-allowed;\n    }\n\n    .power-browser-action-logs-list-v350 {\n      margin-top: 12px;\n      overflow: hidden;\n      border: 1px solid #e5e7eb;\n      border-radius: 6px;\n    }\n\n    .power-browser-action-log-row-v350 {\n      display: grid;\n      grid-template-columns: 16px 70px minmax(0, 1fr) 120px auto;\n      align-items: center;\n      gap: 12px;\n      padding: 9px 10px;\n      border-bottom: 1px solid #e5e7eb;\n      border-left: 4px solid #6b7280;\n      color: inherit;\n      cursor: pointer;\n      text-decoration: none;\n    }\n\n    .power-browser-action-log-item-v350:last-child\n      .power-browser-action-log-row-v350 {\n      border-bottom: 0;\n    }\n\n    .power-browser-action-log-row-v350:focus-visible {\n      outline: 2px solid #f97316;\n      outline-offset: -2px;\n    }\n\n    .power-browser-action-log-chevron-v350 {\n      color: #6b7280;\n      font-size: 18px;\n      line-height: 1;\n      text-align: center;\n    }\n\n    .power-browser-action-log-row-v350[data-level=\"error\"] {\n      border-left-color: #b91c1c;\n      background: #fff7f7;\n    }\n\n    .power-browser-action-log-row-v350[data-level=\"warning\"],\n    .power-browser-action-log-row-v350[data-level=\"warn\"] {\n      border-left-color: #b45309;\n    }\n\n    .power-browser-action-log-row-v350[data-level=\"info\"] {\n      border-left-color: #15803d;\n    }\n\n    .power-browser-action-log-level-v350 {\n      padding: 3px 6px;\n      border-radius: 4px;\n      background: #f3f4f6;\n      font-size: 11px;\n      text-align: center;\n      text-transform: capitalize;\n    }\n\n    .power-browser-action-log-message-v350 {\n      min-width: 0;\n      overflow: hidden;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n\n    .power-browser-action-log-service-v350,\n    .power-browser-action-log-row-v350 time {\n      color: #6b7280;\n      font-size: 11px;\n      white-space: nowrap;\n    }\n\n    .power-browser-action-logs-empty-v350 {\n      padding: 30px;\n      color: #6b7280;\n      text-align: center;\n    }\n\n    .power-browser-action-log-details-v350 {\n      padding: 10px 12px 14px 28px;\n      color: #4b5563;\n      background: #fafafa;\n      border-bottom: 1px solid #e5e7eb;\n    }\n\n    .power-browser-action-local-log-v350\n      .power-browser-action-log-row-v350 {\n      border-left-color: #ea580c;\n      background: #fff7ed;\n    }\n\n    .power-browser-action-response-v350 > strong {\n      display: block;\n      margin-bottom: 7px;\n      color: #374151;\n    }\n\n    .power-browser-action-response-v350 > pre {\n      max-height: 360px;\n      margin: 0;\n      padding: 10px;\n      overflow: auto;\n      color: #e5e7eb;\n      background: #1f2937;\n      border-radius: 5px;\n      font: 11px/1.5 var(--pb-font-mono);\n      white-space: pre-wrap;\n      word-break: break-word;\n    }\n\n    /* Navigator bar: a floating dock at the top centre of the page. The\n       container is only as wide as the dock; in auto-hide mode it slides up\n       by its own height, which leaves the handle below it at the top edge. */\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b {\n      position: fixed;\n      top: 0;\n      left: 50%;\n      z-index: 2147483647;\n      box-sizing: border-box;\n      width: max-content;\n      max-width: calc(100vw - 16px);\n      margin: 0;\n      padding: 6px 0 0;\n      color: var(--pb-nav-text);\n      background: transparent !important;\n      box-shadow: none !important;\n      font: 500 13px/18px var(--pb-font-sans);\n      letter-spacing: normal;\n      text-align: left;\n      transform: translateX(-50%);\n    }\n\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b [hidden] {\n      display: none !important;\n    }\n\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b *,\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b *::before,\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b *::after {\n      box-sizing: border-box;\n    }\n\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732 {\n      position: relative;\n      display: flex !important;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: center;\n      gap: 2px;\n      width: max-content;\n      max-width: 100%;\n      margin: 0;\n      padding: 4px;\n      color: var(--pb-nav-text-muted);\n      background: var(--pb-nav-fill, var(--pb-nav-bg));\n      border: 1px solid var(--pb-nav-border);\n      border-radius: 13px;\n      box-shadow: var(--pb-nav-shadow);\n      white-space: nowrap;\n    }\n\n    .power-browser-dock-group-v2 {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: center;\n      gap: 2px;\n    }\n\n    .power-browser-dock-group-divided-v2::before {\n      width: 1px;\n      height: 20px;\n      margin: 0 4px;\n      content: \"\";\n      background: var(--pb-nav-divider);\n    }\n\n    .power-browser-dock-group-wrapped-v2::before {\n      visibility: hidden;\n    }\n\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732 .power-browser-nav-item-v2 {\n      position: relative;\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      gap: 6px;\n      min-width: 36px;\n      height: 36px;\n      margin: 0;\n      padding: 0 9px;\n      color: var(--pb-nav-text-muted);\n      background: transparent;\n      border: 0;\n      border-radius: 9px;\n      box-shadow: none;\n      font: inherit;\n      text-decoration: none;\n      text-transform: none;\n      white-space: nowrap;\n      cursor: pointer;\n    }\n\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      .power-browser-nav-item-v2:hover {\n      color: var(--pb-nav-text);\n      background: var(--pb-nav-item-hover);\n      text-decoration: none;\n    }\n\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      .power-browser-nav-item-v2:focus-visible {\n      outline: 2px solid var(--pb-nav-text);\n      outline-offset: 1px;\n    }\n\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      .power-browser-nav-item-v2:is([aria-current=\"page\"], [aria-expanded=\"true\"]) {\n      color: var(--pb-nav-text);\n      background: var(--pb-nav-item-active);\n      font-weight: 600;\n    }\n\n    /* The current destination carries a short bar under its icon, so the\n       state never depends on the background colour alone. */\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      .power-browser-nav-item-v2[aria-current=\"page\"]::after {\n      position: absolute;\n      bottom: 3px;\n      left: 10px;\n      width: 16px;\n      height: 3px;\n      content: \"\";\n      background: var(--pb-nav-accent);\n      border-radius: 2px;\n    }\n\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732 .power-browser-nav-item-v2 svg {\n      flex: 0 0 auto;\n      width: 18px;\n      height: 18px;\n      margin: 0;\n    }\n\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      .power-browser-nav-item-v2\n      svg:not(.power-browser-stroke-icon-v2) {\n      fill: currentColor;\n    }\n\n    .power-browser-nav-label-v2 {\n      max-width: 200px;\n      overflow: hidden;\n      text-overflow: ellipsis;\n    }\n\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b:not(.power-browser-icon-only-v2)\n      .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      .power-browser-nav-labelled-v2:not(.power-browser-state-toggle-v2) {\n      padding: 0 8px;\n    }\n\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b:not(.power-browser-icon-only-v2)\n      .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      .power-browser-nav-labelled-v2[aria-current=\"page\"]::after {\n      left: 9px;\n    }\n\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b:not(.power-browser-icon-only-v2)\n      .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      #buttonRuntimeModelSearch {\n      padding: 0 10px;\n      background: var(--pb-nav-item-hover);\n    }\n\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b:not(.power-browser-icon-only-v2)\n      .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      #buttonRuntimeModelSearch:hover {\n      background: var(--pb-nav-item-active);\n    }\n\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      .button-disabled-6b6a60d4-9e38-4279-84a5-5ef466dde62f {\n      color: var(--pb-nav-text-disabled) !important;\n      background: transparent !important;\n      cursor: not-allowed !important;\n      pointer-events: none;\n    }\n\n    /* The bearer button keeps pointer events while disabled so that its\n       tooltip can explain why the token is unavailable. */\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      #buttonCopyBearer.button-disabled-6b6a60d4-9e38-4279-84a5-5ef466dde62f {\n      pointer-events: auto;\n    }\n\n    .power-browser-hidden-v2,\n    .power-browser-settings-file-input-v2,\n    .power-browser-setting-hidden-v2 {\n      display: none !important;\n    }\n\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      .power-browser-bearer-copied-v2 {\n      color: var(--pb-nav-text) !important;\n      background: var(--pb-nav-success) !important;\n    }\n\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      .power-browser-bearer-error-v2 {\n      color: var(--pb-nav-text) !important;\n      background: var(--pb-nav-danger) !important;\n    }\n\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      #settingsButton.power-browser-update-available-v2::after {\n      position: absolute;\n      top: 6px;\n      right: 6px;\n      width: 8px;\n      height: 8px;\n      content: \"\";\n      background: var(--pb-nav-accent);\n      border-radius: 50%;\n      box-shadow: 0 0 0 2px var(--pb-nav-bg);\n    }\n\n    .power-browser-environment-badge-v2 {\n      margin: 0 2px;\n      padding: 3px 8px;\n      color: var(--pb-nav-text);\n      background: var(--pb-nav-item-active);\n      border-radius: 6px;\n      font: 700 11px/16px var(--pb-font-sans);\n      letter-spacing: 0.04em;\n    }\n\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b[data-environment=\"production\"]\n      .power-browser-environment-badge-v2 {\n      background: var(--pb-nav-danger);\n    }\n\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b[data-environment=\"production\"]\n      .dropdown-1aaab757-b16d-413a-9499-a72197bb1732 {\n      box-shadow:\n        0 0 0 2px var(--pb-nav-danger),\n        var(--pb-nav-shadow);\n    }\n\n    /* Hotfix mode recolours the whole dock as a warning and adds a dashed\n       outline, so it reads as a warning without relying on colour. */\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b.power-browser-hotfix-active-v2 {\n      --pb-nav-bg: var(--pb-hotfix-bg);\n      /* Drop a theme's gradient, so the warning colour shows. */\n      --pb-nav-fill: initial;\n      --pb-nav-border: var(--pb-hotfix-outline);\n      --pb-nav-text: var(--pb-hotfix-text);\n      --pb-nav-text-muted: var(--pb-hotfix-text);\n      --pb-nav-text-disabled: var(--pb-hotfix-outline);\n      --pb-nav-item-hover: var(--pb-hotfix-hover);\n      --pb-nav-item-active: var(--pb-hotfix-active);\n      --pb-nav-divider: var(--pb-hotfix-active);\n      --pb-nav-accent: var(--pb-hotfix-text);\n    }\n\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b.power-browser-hotfix-active-v2\n      .dropdown-1aaab757-b16d-413a-9499-a72197bb1732 {\n      outline: 2px dashed var(--pb-hotfix-outline);\n      outline-offset: 2px;\n    }\n\n    .power-browser-nav-tooltip-v2 {\n      position: absolute;\n      top: 0;\n      left: 0;\n      z-index: 4;\n      width: max-content;\n      max-width: min(320px, calc(100vw - 16px));\n      padding: 5px 9px;\n      color: var(--pb-tooltip-text);\n      background: var(--pb-tooltip-bg);\n      border: 1px solid var(--pb-tooltip-border);\n      border-radius: 8px;\n      box-shadow: var(--pb-tooltip-shadow);\n      font: 500 12px/16px var(--pb-font-sans);\n      white-space: normal;\n    }\n\n    .power-browser-navigation-handle-v2 {\n      position: absolute;\n      top: 100%;\n      left: 50%;\n      display: none;\n      align-items: flex-start;\n      justify-content: center;\n      width: 72px;\n      height: 44px;\n      margin: 0;\n      padding: 0;\n      background: transparent;\n      border: 0;\n      transform: translateX(-50%);\n      cursor: pointer;\n    }\n\n    .power-browser-navigation-handle-tab-v2 {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      width: 64px;\n      height: 22px;\n      color: var(--pb-nav-text-muted);\n      background: var(--pb-nav-fill, var(--pb-nav-bg));\n      border: 1px solid var(--pb-nav-border);\n      border-top: 0;\n      border-radius: 0 0 11px 11px;\n    }\n\n    .power-browser-navigation-handle-v2:hover\n      .power-browser-navigation-handle-tab-v2 {\n      color: var(--pb-nav-text);\n    }\n\n    .power-browser-navigation-handle-tab-v2 svg {\n      width: 16px;\n      height: 16px;\n      transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);\n    }\n\n    .power-browser-navigation-auto-hide-v2 {\n      transform: translate(-50%, -100%);\n      transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);\n      will-change: transform;\n    }\n\n    .power-browser-navigation-auto-hide-v2.power-browser-navigation-open-v2 {\n      transform: translate(-50%, 0);\n    }\n\n    /* The hidden dock sits just above the viewport; without this its shadow,\n       production ring and hotfix outline would show along the top edge. */\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b.power-browser-navigation-auto-hide-v2:not(.power-browser-navigation-open-v2)\n      .dropdown-1aaab757-b16d-413a-9499-a72197bb1732 {\n      outline: none;\n      box-shadow: none;\n    }\n\n    .power-browser-navigation-auto-hide-v2\n      .power-browser-navigation-handle-v2 {\n      display: flex;\n    }\n\n    .power-browser-navigation-auto-hide-v2.power-browser-navigation-open-v2\n      .power-browser-navigation-handle-tab-v2\n      svg {\n      transform: rotate(180deg);\n    }\n\n    .power-browser-state-switcher-v2 {\n      position: relative;\n      display: inline-flex;\n    }\n\n    .power-browser-state-toggle-label-v2 {\n      max-width: 180px;\n    }\n\n    .power-browser-state-toggle-chevron-v2 {\n      display: inline-flex;\n      margin-left: -2px;\n    }\n\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      .power-browser-state-toggle-chevron-v2\n      svg {\n      width: 16px;\n      height: 16px;\n      transition: transform 140ms ease;\n    }\n\n    .power-browser-state-toggle-v2[aria-expanded=\"true\"]\n      .power-browser-state-toggle-chevron-v2\n      svg {\n      transform: rotate(180deg);\n    }\n\n    .power-browser-icon-only-v2:not(.power-browser-show-sandbox-name-v2)\n      .power-browser-state-toggle-chevron-v2 {\n      display: none;\n    }\n\n    .power-browser-state-menu-v2,\n    .power-browser-state-status-v2 {\n      position: absolute;\n      top: calc(100% + 14px);\n      left: 0;\n      z-index: 3;\n      display: none;\n      flex-direction: column;\n      max-width: calc(100vw - 16px);\n      color: var(--pb-text-control);\n      background: var(--pb-menu-bg);\n      border: 1px solid var(--pb-menu-border);\n      border-radius: 14px;\n      box-shadow: var(--pb-menu-shadow);\n      font: 400 13px/18px var(--pb-font-sans);\n      text-align: left;\n      white-space: normal;\n      cursor: default;\n    }\n\n    .power-browser-state-menu-v2 {\n      gap: 2px;\n      width: 360px;\n      max-height: calc(100vh - 96px);\n      padding: 8px;\n      overflow-y: auto;\n      overscroll-behavior: contain;\n    }\n\n    .power-browser-state-switcher-v2.open .power-browser-state-menu-v2 {\n      display: flex;\n    }\n\n    .power-browser-state-menu-header-v2 {\n      display: flex;\n      flex-direction: column;\n      gap: 2px;\n      padding: 8px 10px 10px;\n    }\n\n    .power-browser-state-menu-header-v2 strong {\n      color: var(--pb-text-control);\n      font-weight: 600;\n    }\n\n    .power-browser-state-menu-header-v2 span,\n    .power-browser-state-option-v2 small {\n      color: var(--pb-text-muted);\n      font: 500 12px/16px var(--pb-font-sans);\n    }\n\n    /* Rows are 44px high with a 2px gap, which the connector height below\n       relies on: each connector reaches up to the row it belongs under. */\n    .power-browser-state-option-v2 {\n      position: relative;\n      display: flex;\n      flex: 0 0 44px;\n      align-items: center;\n      gap: 8px;\n      width: 100%;\n      height: 44px;\n      margin: 0;\n      padding: 0 10px 0\n        calc(\n          10px + var(--power-browser-depth, 0) * 20px +\n            min(var(--power-browser-depth, 0), 1) * 4px\n        );\n      color: var(--pb-text-control);\n      background: transparent;\n      border: 0;\n      border-radius: 9px;\n      font: 500 13px/18px var(--pb-font-sans);\n      text-align: left;\n      cursor: pointer;\n    }\n\n    .power-browser-state-option-v2 > span:first-child {\n      flex: 1;\n      min-width: 0;\n      overflow: hidden;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n\n    .power-browser-state-option-v2 small {\n      flex: 0 1 auto;\n      max-width: 50%;\n      overflow: hidden;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n\n    .power-browser-state-option-nested-v2::before {\n      position: absolute;\n      bottom: 21px;\n      left: calc(var(--power-browser-depth) * 20px - 4px);\n      width: 10px;\n      height: calc(var(--power-browser-tree-span) * 46px - 16px);\n      content: \"\";\n      border-bottom: 1.5px solid var(--pb-menu-tree-line);\n      border-left: 1.5px solid var(--pb-menu-tree-line);\n      border-radius: 0 0 0 5px;\n      pointer-events: none;\n    }\n\n    .power-browser-state-option-v2:hover:not(:disabled),\n    .power-browser-state-option-v2:focus-visible {\n      background: var(--pb-menu-item-hover);\n    }\n\n    .power-browser-state-option-v2:focus-visible {\n      outline: 2px solid var(--pb-focus-ring);\n      outline-offset: -2px;\n    }\n\n    .power-browser-state-option-root-v2,\n    .power-browser-state-option-v2.current {\n      font-weight: 600;\n    }\n\n    .power-browser-state-option-v2.current {\n      background: var(--pb-menu-item-hover);\n      cursor: default;\n    }\n\n    .power-browser-state-current-v2 {\n      display: inline-flex;\n      color: var(--pb-text-accent);\n    }\n\n    .power-browser-state-current-v2 svg {\n      width: 16px;\n      height: 16px;\n    }\n\n    .power-browser-state-option-v2.no-access,\n    .power-browser-state-option-v2.no-access small {\n      color: var(--pb-menu-disabled-text);\n      cursor: not-allowed;\n    }\n\n    .power-browser-state-group-v2 {\n      display: block;\n      margin: 6px 0 0;\n      padding: 10px 10px 4px;\n      color: var(--pb-text-muted);\n      border-top: 1px solid var(--pb-surface-divider);\n      font: 600 11px/14px var(--pb-font-sans);\n      letter-spacing: 0.06em;\n      text-transform: uppercase;\n    }\n\n    .power-browser-state-status-v2 {\n      gap: 8px;\n      width: 320px;\n      padding: 14px;\n      color: var(--pb-text-muted);\n    }\n\n    /* Bridges the gap to the toggle so the popover stays open while the\n       pointer moves onto it. */\n    .power-browser-state-status-v2::before {\n      position: absolute;\n      bottom: 100%;\n      left: 0;\n      width: 100%;\n      height: 14px;\n      content: \"\";\n    }\n\n    .power-browser-state-switcher-v2:not([data-status=\"ready\"]):hover\n      .power-browser-state-status-v2,\n    .power-browser-state-switcher-v2:not([data-status=\"ready\"]):focus-within\n      .power-browser-state-status-v2 {\n      display: flex;\n    }\n\n    .power-browser-state-status-v2 strong {\n      color: var(--pb-text-control);\n      font-weight: 600;\n    }\n\n    .power-browser-state-status-actions-v2 {\n      display: flex;\n      flex-wrap: wrap;\n      gap: 8px;\n      margin-top: 4px;\n    }\n\n    /* Shared button styles for the redesigned surfaces. */\n    .power-browser-button-v2,\n    .power-browser-button-primary-v2,\n    .power-browser-button-danger-v2 {\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      gap: 8px;\n      min-height: 44px;\n      margin: 0;\n      padding: 0 16px;\n      color: var(--pb-text);\n      background: var(--pb-surface);\n      border: 1px solid var(--pb-control-border);\n      border-radius: 11px;\n      font: 600 13px/18px var(--pb-font-sans);\n      text-align: center;\n      text-decoration: none;\n      white-space: nowrap;\n      cursor: pointer;\n    }\n\n    .power-browser-button-v2:hover:not(:disabled) {\n      background: var(--pb-surface-muted);\n    }\n\n    .power-browser-button-primary-v2 {\n      color: var(--pb-primary-text);\n      background: var(--pb-primary-bg);\n      border-color: var(--pb-primary-bg);\n    }\n\n    .power-browser-button-primary-v2:hover:not(:disabled) {\n      background: var(--pb-primary-hover-bg);\n      border-color: var(--pb-primary-hover-bg);\n    }\n\n    .power-browser-button-danger-v2 {\n      color: #fff;\n      background: var(--pb-danger-button-bg);\n      border-color: var(--pb-danger-button-bg);\n    }\n\n    .power-browser-button-danger-v2:hover:not(:disabled) {\n      background: var(--pb-danger-button-hover-bg);\n      border-color: var(--pb-danger-button-hover-bg);\n    }\n\n    :is(\n        .power-browser-button-v2,\n        .power-browser-button-primary-v2,\n        .power-browser-button-danger-v2\n      ):disabled {\n      cursor: not-allowed;\n      opacity: 0.55;\n    }\n\n    :is(\n        .power-browser-button-v2,\n        .power-browser-button-primary-v2,\n        .power-browser-button-danger-v2\n      ):focus-visible {\n      outline: 2px solid var(--pb-focus-ring);\n      outline-offset: 2px;\n    }\n\n    .power-browser-link-v2 {\n      display: inline-flex;\n      align-items: center;\n      align-self: flex-start;\n      min-height: 28px;\n      margin: 0;\n      padding: 0;\n      color: var(--pb-text-accent);\n      background: none;\n      border: 0;\n      font: 600 13px/18px var(--pb-font-sans);\n      text-align: left;\n      text-decoration: none;\n      cursor: pointer;\n    }\n\n    .power-browser-link-v2:hover {\n      color: var(--pb-text-accent-hover);\n      text-decoration: underline;\n    }\n\n    .power-browser-link-v2:focus-visible {\n      outline: 2px solid var(--pb-focus-ring);\n      outline-offset: 2px;\n    }\n\n    .power-browser-chip-v2 {\n      position: relative;\n      display: inline-flex;\n      align-items: center;\n      padding: 2px 8px;\n      color: var(--pb-chip-text);\n      background: var(--pb-chip-bg);\n      border-radius: 999px;\n      font: 700 11px/16px var(--pb-font-sans);\n      white-space: nowrap;\n    }\n\n    .power-browser-chip-v2[data-tone=\"info\"] {\n      color: var(--pb-chip-info-text);\n      background: var(--pb-chip-info-bg);\n    }\n\n    .power-browser-chip-v2[data-tone=\"warn\"] {\n      color: var(--pb-chip-warn-text);\n      background: var(--pb-chip-warn-bg);\n    }\n\n    .power-browser-chip-v2[data-tone=\"success\"] {\n      color: var(--pb-chip-success-text);\n      background: var(--pb-chip-success-bg);\n    }\n\n    .power-browser-model-search-overlay-v2,\n    .power-browser-artifact-overlay-v2,\n    .power-browser-settings-overlay-v2,\n    .power-browser-command-overlay-v2,\n    .power-browser-education-overlay-v2 {\n      position: fixed;\n      inset: 0;\n      display: none;\n      background: rgba(19, 23, 34, 0.5);\n      backdrop-filter: blur(4px);\n      z-index: 2147483646;\n    }\n\n    .power-browser-model-search-overlay-v2.open,\n    .power-browser-artifact-overlay-v2.open,\n    .power-browser-settings-overlay-v2.open,\n    .power-browser-command-overlay-v2.open,\n    .power-browser-education-overlay-v2.open {\n      display: block;\n    }\n\n    .power-browser-model-search-overlay-v2 {\n      background: rgba(20, 24, 35, 0.45);\n      backdrop-filter: blur(2px);\n    }\n\n    .power-browser-model-search-dialog-v2,\n    .power-browser-artifact-dialog-v2,\n    .power-browser-settings-dialog-v2,\n    .power-browser-command-dialog-v2,\n    .power-browser-education-dialog-v2 {\n      position: fixed;\n      left: 50%;\n      display: none;\n      overflow: hidden;\n      font-family: var(--pb-font-sans);\n      z-index: 2147483647;\n    }\n\n    .power-browser-model-search-dialog-v2.open,\n    .power-browser-command-dialog-v2.open,\n    .power-browser-education-dialog-v2.open {\n      display: flex;\n      flex-direction: column;\n    }\n\n    :root[data-power-browser-native-search-proxy=\"true\"] #searchbox,\n    #searchbox[data-power-browser-quick-switcher-proxy=\"true\"] {\n      display: none !important;\n    }\n\n    .power-browser-model-search-dialog-v2 {\n      top: clamp(55px, 10vh, 120px);\n      width: min(720px, calc(100vw - 32px));\n      max-height: min(720px, 80vh);\n      transform: translateX(-50%);\n      color: var(--pb-text, #262a3a);\n      background: var(--pb-search-bg, #fff);\n      border: 1px solid var(--pb-dialog-border, rgba(233, 0, 76, 0.2));\n      border-radius: 14px;\n      box-shadow: var(--pb-search-shadow, 0 28px 80px rgba(20, 24, 35, 0.28));\n    }\n\n    .power-browser-model-search-header-v2 {\n      display: flex;\n      align-items: center;\n      gap: 12px;\n      padding: 16px 18px;\n      background: var(--pb-search-bg, transparent);\n      border-bottom: 1px solid var(--pb-search-border, #e6e7eb);\n    }\n\n    .power-browser-model-search-header-v2 svg {\n      width: 20px;\n      height: 20px;\n      fill: #e9004c;\n    }\n\n    .power-browser-model-search-input-v2 {\n      flex: 1;\n      min-width: 0;\n      padding: 0;\n      border: 0;\n      outline: 0;\n      color: var(--pb-text, #262a3a);\n      background: transparent;\n      font: 500 17px var(--pb-font-sans);\n    }\n\n    .power-browser-model-search-shortcut-v2,\n    .power-browser-model-search-count-v2 {\n      color: #777d8c;\n      font-size: 12px;\n      white-space: nowrap;\n    }\n\n    .power-browser-model-search-results-v2 {\n      display: flex;\n      flex-direction: column;\n      gap: 4px;\n      min-width: 0;\n      margin: 0;\n      padding: 8px;\n      overflow-x: hidden;\n      overflow-y: auto;\n      overscroll-behavior: contain;\n      list-style: none;\n    }\n\n    .power-browser-model-search-result-row-v2 {\n      display: grid;\n      grid-template-columns: minmax(0, 1fr) auto;\n      align-items: stretch;\n      gap: 4px;\n      min-width: 0;\n    }\n\n    .power-browser-model-search-result-v2 {\n      box-sizing: border-box;\n      display: grid;\n      grid-template-columns: auto minmax(0, 1fr) auto;\n      align-items: center;\n      gap: 12px;\n      min-width: 0;\n      width: 100%;\n      padding: 11px 12px;\n      border: 0;\n      border-radius: 8px;\n      color: #262a3a;\n      background: transparent;\n      text-align: left;\n      cursor: pointer;\n    }\n\n    .power-browser-model-search-result-v2:hover,\n    .power-browser-model-search-result-v2.active {\n      background: var(--pb-highlight-bg, #fff0f5);\n    }\n\n    .power-browser-model-search-chip-v2 {\n      min-width: 58px;\n      padding: 4px 7px;\n      border-radius: 999px;\n      color: #6b2541;\n      background: #ffdbe8;\n      font-size: 10px;\n      font-weight: 700;\n      text-align: center;\n      text-transform: uppercase;\n    }\n\n    .power-browser-model-search-chip-v2.property {\n      color: #24546c;\n      background: #dceff8;\n    }\n\n    .power-browser-model-search-chip-v2.relation {\n      color: #614e13;\n      background: #fff0b8;\n    }\n\n    .power-browser-model-search-chip-v2.navigation {\n      color: #3d4050;\n      background: #e7e9ef;\n    }\n\n    .power-browser-model-search-chip-v2.page {\n      color: #31543a;\n      background: #dff2e3;\n    }\n\n    .power-browser-model-search-chip-v2.action {\n      color: #58398a;\n      background: #eadffd;\n    }\n\n    .power-browser-model-search-chip-v2.view {\n      color: #6b4521;\n      background: #f8e6ce;\n    }\n\n    .power-browser-model-search-copy-v2 {\n      min-width: 0;\n    }\n\n    .power-browser-model-search-title-v2 {\n      display: block;\n      overflow: hidden;\n      color: var(--pb-text, #262a3a);\n      font-size: 14px;\n      font-weight: 650;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n\n    .power-browser-model-search-meta-v2 {\n      display: block;\n      margin-top: 3px;\n      overflow: hidden;\n      color: #777d8c;\n      font-size: 11px;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n\n    .power-browser-model-search-open-v2 {\n      box-sizing: border-box;\n      padding: 5px 8px;\n      border: 1px solid var(--pb-field-border, #d9dbe2);\n      border-radius: 6px;\n      color: var(--pb-text-secondary, #4e5360);\n      background: var(--pb-surface, #fff);\n      font-size: 11px;\n      white-space: nowrap;\n      cursor: pointer;\n      appearance: none;\n    }\n\n    .power-browser-model-search-open-v2:hover,\n    .power-browser-model-search-open-v2:focus-visible {\n      border-color: var(--pb-search-open-border, #e9004c);\n      color: var(--pb-text-accent, #e9004c);\n      background: var(--pb-surface-hover, #fff);\n      outline: none;\n    }\n\n    .power-browser-model-search-backoffice-v2 {\n      box-sizing: border-box;\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      min-width: 42px;\n      width: 42px;\n      padding: 0;\n      border: 1px solid transparent;\n      border-radius: 8px;\n      color: var(--pb-backoffice-text, #000);\n      background: transparent;\n      cursor: pointer;\n    }\n\n    .power-browser-model-search-backoffice-v2:hover,\n    .power-browser-model-search-backoffice-v2:focus-visible {\n      color: var(--pb-backoffice-text, #e9004c);\n      background: var(--pb-surface-hover, #fff0f5);\n      border-color: var(--pb-border-hover, #ffd0df);\n      outline: none;\n    }\n\n    .power-browser-model-search-backoffice-v2 svg {\n      width: 18px;\n      height: 18px;\n      fill: currentColor;\n    }\n\n    .power-browser-model-search-empty-v2 {\n      padding: 32px 20px;\n      color: #777d8c;\n      font-size: 13px;\n      text-align: center;\n    }\n\n    .power-browser-model-search-footer-v2 {\n      display: flex;\n      justify-content: space-between;\n      gap: 12px;\n      padding: 9px 16px;\n      color: #777d8c;\n      background: var(--pb-search-bg, #f7f7f9);\n      border-top: 1px solid var(--pb-search-border, #e6e7eb);\n      font-size: 11px;\n    }\n\n    .power-browser-artifact-dialog-v2 {\n      top: 50%;\n      width: min(1120px, calc(100vw - 32px));\n      height: min(800px, calc(100vh - 32px));\n      transform: translate(-50%, -50%);\n      color: var(--pb-text, #282c3a);\n      background: var(--pb-dialog-bg, #f7f7f9);\n      border: 1px solid var(--pb-dialog-border, rgba(233, 0, 76, 0.2));\n      border-radius: 16px;\n      box-shadow: var(--pb-dialog-shadow, 0 32px 100px rgba(15, 18, 28, 0.34));\n    }\n\n    .power-browser-artifact-dialog-v2.open {\n      display: grid;\n      grid-template-rows: auto auto minmax(0, 1fr);\n    }\n\n    .power-browser-artifact-header-v2 {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 16px;\n      padding: 17px 20px;\n      color: #fff;\n      background: var(--pb-header-bg, #262a3a);\n    }\n\n    .power-browser-artifact-header-v2 strong,\n    .power-browser-artifact-header-v2 span {\n      display: block;\n    }\n\n    .power-browser-artifact-header-v2 strong {\n      font-size: 17px;\n    }\n\n    .power-browser-artifact-header-v2 span {\n      margin-top: 3px;\n      color: #adb2c1;\n      font-size: 10px;\n    }\n\n    .power-browser-artifact-close-v2 {\n      width: 32px;\n      height: 32px;\n      color: #d9dce5;\n      background: rgba(255, 255, 255, 0.08);\n      border: 0;\n      border-radius: 7px;\n      font-size: 21px;\n      cursor: pointer;\n    }\n\n    .power-browser-artifact-tabs-v2 {\n      display: flex;\n      gap: 4px;\n      padding: 8px 14px;\n      background: var(--pb-surface, #fff);\n      border-bottom: 1px solid var(--pb-surface-border, #e2e4e9);\n    }\n\n    .power-browser-artifact-tabs-v2 button {\n      padding: 8px 11px;\n      color: #5c6270;\n      background: transparent;\n      border: 0;\n      border-radius: 7px;\n      font-size: 11px;\n      font-weight: 650;\n      cursor: pointer;\n    }\n\n    .power-browser-artifact-tabs-v2 button:hover,\n    .power-browser-artifact-tabs-v2 button.active {\n      color: var(--pb-text-highlight, #8d1238);\n      background: var(--pb-highlight-bg, #fff0f5);\n    }\n\n    .power-browser-artifact-body-v2 {\n      min-height: 0;\n      padding: 16px;\n      overflow: auto;\n    }\n\n    .power-browser-artifact-split-v2 {\n      display: grid;\n      grid-template-columns: minmax(300px, 0.8fr) minmax(0, 1.2fr);\n      gap: 14px;\n      height: 100%;\n      min-height: 0;\n    }\n\n    .power-browser-artifact-browser-v2,\n    .power-browser-artifact-details-v2 {\n      min-height: 0;\n      overflow: hidden;\n      background: var(--pb-surface, #fff);\n      border: 1px solid var(--pb-surface-border, #e1e3e8);\n      border-radius: 10px;\n    }\n\n    .power-browser-artifact-browser-v2 {\n      display: grid;\n      grid-template-rows: auto minmax(0, 1fr);\n    }\n\n    .power-browser-artifact-details-v2 {\n      padding: 14px;\n      overflow: auto;\n    }\n\n    .power-browser-artifact-search-v2 {\n      box-sizing: border-box;\n      width: calc(100% - 20px);\n      margin: 10px;\n      padding: 9px 11px;\n      color: var(--pb-text, #303442);\n      background: var(--pb-field-bg, #f8f8fa);\n      border: 1px solid var(--pb-field-border, #d8dae1);\n      border-radius: 7px;\n      outline: none;\n      font-size: 11px;\n    }\n\n    .power-browser-artifact-results-v2 {\n      display: flex;\n      min-height: 0;\n      flex-direction: column;\n      gap: 3px;\n      padding: 0 7px 8px;\n      overflow: auto;\n    }\n\n    .power-browser-artifact-entry-v2 {\n      display: grid;\n      grid-template-columns: auto minmax(0, 1fr);\n      align-items: center;\n      gap: 9px;\n      width: 100%;\n      padding: 9px 10px;\n      color: var(--pb-text, #303442);\n      background: var(--pb-surface, transparent);\n      border: 0;\n      border-radius: 7px;\n      text-align: left;\n      cursor: pointer;\n    }\n\n    .power-browser-artifact-entry-v2:hover,\n    .power-browser-artifact-entry-v2.active {\n      background: #fff0f5;\n    }\n\n    .power-browser-artifact-entry-v2 strong,\n    .power-browser-artifact-entry-v2 small {\n      display: block;\n      overflow: hidden;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n\n    .power-browser-artifact-entry-v2 strong {\n      font-size: 11px;\n    }\n\n    .power-browser-artifact-entry-v2 small {\n      margin-top: 3px;\n      color: #858a97;\n      font-size: 9px;\n    }\n\n    .power-browser-artifact-kind-v2 {\n      padding: 3px 6px;\n      color: #603047;\n      background: #ffe0eb;\n      border-radius: 999px;\n      font-size: 8px;\n      font-weight: 750;\n      text-transform: uppercase;\n    }\n\n    .power-browser-artifact-detail-heading-v2,\n    .power-browser-artifact-section-header-v2 {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      margin-bottom: 12px;\n    }\n\n    .power-browser-artifact-detail-heading-v2 h3 {\n      margin: 0;\n      font-size: 15px;\n    }\n\n    .power-browser-artifact-detail-heading-v2 span,\n    .power-browser-artifact-section-header-v2 span,\n    .power-browser-artifact-snapshot-v2 span {\n      display: block;\n      margin-top: 4px;\n      color: #7c818e;\n      font-size: 9px;\n    }\n\n    .power-browser-artifact-detail-heading-v2 > div:last-child,\n    .power-browser-artifact-snapshot-v2 > div:last-child {\n      display: flex;\n      gap: 6px;\n    }\n\n    .power-browser-artifact-action-v2,\n    .power-browser-artifact-primary-v2 {\n      padding: 7px 9px;\n      color: #4e5360;\n      background: #fff;\n      border: 1px solid #d7d9df;\n      border-radius: 6px;\n      font-size: 9px;\n      font-weight: 700;\n      cursor: pointer;\n    }\n\n    .power-browser-artifact-action-v2.danger {\n      color: #a12840;\n      border-color: #efbdc7;\n    }\n\n    .power-browser-artifact-action-v2:disabled {\n      opacity: 0.45;\n      cursor: not-allowed;\n    }\n\n    .power-browser-artifact-code-v2 {\n      box-sizing: border-box;\n      max-height: 55vh;\n      margin: 0;\n      padding: 13px;\n      overflow: auto;\n      color: #e8e9ee;\n      background: #20232e;\n      border-radius: 8px;\n      font: 10px/1.5 var(--pb-font-mono);\n      white-space: pre-wrap;\n      overflow-wrap: anywhere;\n    }\n\n    .power-browser-artifact-code-secondary-v2 {\n      max-height: 220px;\n      margin-top: 10px;\n      color: var(--pb-text, #424755);\n      background: var(--pb-field-bg, #f2f3f6);\n    }\n\n    .power-browser-artifact-empty-v2 {\n      padding: 30px 18px;\n      color: #7c818e;\n      font-size: 11px;\n      text-align: center;\n    }\n\n    .power-browser-artifact-relationship-list-v2,\n    .power-browser-artifact-health-list-v2 {\n      display: flex;\n      flex-direction: column;\n      gap: 5px;\n    }\n\n    .power-browser-artifact-relationship-list-v2\n      .power-browser-artifact-entry-v2 {\n      grid-template-columns: 150px auto minmax(0, 1fr);\n      background: var(--pb-surface, #fff);\n      border: 1px solid var(--pb-surface-border, #e1e3e8);\n    }\n\n    .power-browser-artifact-relationship-direction-v2 {\n      color: #6b7080;\n      font-size: 9px;\n    }\n\n    .power-browser-artifact-health-summary-v2 {\n      display: flex;\n      gap: 7px;\n      margin-bottom: 12px;\n    }\n\n    .power-browser-artifact-health-summary-v2 span {\n      padding: 5px 8px;\n      color: #4e5360;\n      background: #fff;\n      border: 1px solid #dfe1e7;\n      border-radius: 999px;\n      font-size: 9px;\n      font-weight: 700;\n      text-transform: uppercase;\n    }\n\n    .power-browser-artifact-health-summary-v2\n      span[data-severity=\"error\"] {\n      color: #a12840;\n      background: #fff0f2;\n      border-color: #efbdc7;\n    }\n\n    .power-browser-artifact-health-summary-v2\n      span[data-severity=\"warning\"] {\n      color: #76510a;\n      background: #fff8dd;\n      border-color: #edda94;\n    }\n\n    .power-browser-artifact-health-item-v2 {\n      display: flex;\n      flex-direction: column;\n      gap: 3px;\n      padding: 10px 12px;\n      color: var(--pb-text, #343844);\n      background: var(--pb-surface, #fff);\n      border: 1px solid var(--pb-surface-border, #e0e2e7);\n      border-left: 3px solid var(--pb-surface-border, #9ca1ad);\n      border-radius: 7px;\n      text-align: left;\n    }\n\n    .power-browser-artifact-health-item-v2:not(:disabled) {\n      cursor: pointer;\n    }\n\n    .power-browser-artifact-health-item-v2[data-severity=\"error\"] {\n      border-left-color: var(--pb-surface-border, #c8324f);\n    }\n\n    .power-browser-artifact-health-item-v2[data-severity=\"warning\"] {\n      border-left-color: var(--pb-surface-border, #d19416);\n    }\n\n    .power-browser-artifact-health-item-v2 span {\n      color: #858a97;\n      font-size: 8px;\n      text-transform: uppercase;\n    }\n\n    .power-browser-artifact-health-item-v2 strong {\n      font-size: 10px;\n    }\n\n    .power-browser-artifact-snapshot-layout-v2 {\n      display: grid;\n      grid-template-columns: minmax(280px, 0.7fr) minmax(0, 1.3fr);\n      gap: 14px;\n      min-height: 0;\n    }\n\n    .power-browser-artifact-snapshot-list-v2 {\n      display: flex;\n      flex-direction: column;\n      gap: 6px;\n    }\n\n    .power-browser-artifact-snapshot-v2 {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 10px;\n      padding: 11px;\n      background: var(--pb-surface, #fff);\n      border: 1px solid var(--pb-surface-border, #e0e2e7);\n      border-radius: 8px;\n    }\n\n    .power-browser-artifact-snapshot-v2 strong {\n      font-size: 10px;\n    }\n\n    .power-browser-artifact-snapshot-diff-v2 {\n      min-width: 0;\n    }\n\n    .power-browser-artifact-snapshot-diff-v2 h3 {\n      margin: 0 0 10px;\n      font-size: 13px;\n    }\n\n    .power-browser-artifact-diff-group-v2 {\n      margin-bottom: 8px;\n      padding: 10px;\n      background: var(--pb-surface, #fff);\n      border: 1px solid var(--pb-surface-border, #e0e2e7);\n      border-radius: 8px;\n    }\n\n    .power-browser-artifact-diff-group-v2 strong {\n      font-size: 10px;\n      text-transform: capitalize;\n    }\n\n    .power-browser-artifact-diff-group-v2 ul {\n      margin: 7px 0 0;\n      padding: 0;\n      list-style: none;\n    }\n\n    .power-browser-artifact-diff-group-v2 li {\n      padding: 2px 0;\n      color: #505563;\n      font: 9px/1.4 var(--pb-font-mono);\n      overflow-wrap: anywhere;\n    }\n\n    .power-browser-artifact-diff-group-v2 li[data-change=\"+\"] {\n      color: #197044;\n    }\n\n    .power-browser-artifact-diff-group-v2 li[data-change=\"−\"] {\n      color: #a12840;\n    }\n\n    @media (max-width: 760px) {\n      .power-browser-artifact-split-v2,\n      .power-browser-artifact-snapshot-layout-v2 {\n        grid-template-columns: 1fr;\n        height: auto;\n      }\n\n      .power-browser-artifact-browser-v2 {\n        min-height: 300px;\n      }\n\n      .power-browser-artifact-tabs-v2 {\n        overflow-x: auto;\n      }\n    }\n\n    .power-browser-artifact-search-v2:focus {\n      background: var(--pb-field-bg, #fff);\n      border-color: var(--pb-field-border, #e9004c);\n      box-shadow: 0 0 0 3px rgba(233, 0, 76, 0.1);\n    }\n\n    .power-browser-settings-overlay-v2 {\n      background: rgba(19, 23, 34, 0.48);\n    }\n\n    /* Settings dialog. Text sizes come from the --pb-settings-font-* tokens,\n       which the text-size setting changes; controls keep their 44px targets\n       at every size. */\n    .power-browser-settings-dialog-v2 {\n      --power-browser-settings-flash-rgb: var(--pb-flash-rgb, 209, 0, 69);\n      --pb-settings-font-micro: 11px;\n      --pb-settings-font-small: 12px;\n      --pb-settings-font-body: 13px;\n      --pb-settings-font-large: 14px;\n      --pb-settings-font-title: 24px;\n      top: 50%;\n      grid-template-columns: 248px minmax(0, 1fr);\n      width: min(1000px, calc(100vw - 32px));\n      height: min(740px, calc(100vh - 32px));\n      color: var(--pb-text);\n      background: var(--pb-surface);\n      border-radius: 16px;\n      box-shadow: var(--pb-settings-shadow, 0 32px 100px rgba(15, 18, 28, 0.32));\n      font-size: var(--pb-settings-font-body);\n      line-height: 1.45;\n      transform: translate(-50%, -50%);\n    }\n\n    .power-browser-settings-dialog-v2.open {\n      display: grid;\n    }\n\n    .power-browser-settings-dialog-v2 [hidden] {\n      display: none !important;\n    }\n\n    .power-browser-settings-sidebar-v2 {\n      display: flex;\n      flex-direction: column;\n      gap: 16px;\n      min-width: 0;\n      min-height: 0;\n      overflow: hidden;\n      padding: 20px 14px;\n      color: var(--pb-sidebar-text);\n      background: var(--pb-sidebar-fill, var(--pb-sidebar-bg));\n      border-right: 1px solid var(--pb-sidebar-border);\n    }\n\n    .power-browser-settings-dialog-v2\n      .power-browser-settings-sidebar-v2\n      :is(button, input):focus-visible {\n      outline-color: var(--pb-sidebar-text-strong);\n    }\n\n    .power-browser-settings-brand-v2 {\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      min-height: 44px;\n      padding: 0 6px;\n    }\n\n    .power-browser-settings-brand-mark-v2 {\n      display: flex;\n      flex: 0 0 30px;\n      align-items: center;\n      justify-content: center;\n      width: 30px;\n      height: 30px;\n      color: var(--pb-sidebar-text-strong);\n      background: var(--pb-brand-mark-bg);\n      border-radius: 9px;\n    }\n\n    .power-browser-settings-brand-mark-v2 svg {\n      width: 18px;\n      height: 18px;\n    }\n\n    .power-browser-settings-brand-name-v2 {\n      display: flex;\n      flex-direction: column;\n      min-width: 0;\n    }\n\n    .power-browser-settings-brand-name-v2 strong {\n      color: var(--pb-sidebar-text-strong);\n      font-size: var(--pb-settings-font-large);\n      font-weight: 600;\n      line-height: 1.3;\n    }\n\n    .power-browser-settings-version-v2 {\n      color: var(--pb-sidebar-muted);\n      font-size: var(--pb-settings-font-small);\n      line-height: 1.35;\n    }\n\n    .power-browser-settings-search-v2 {\n      display: flex;\n      flex: 0 0 auto;\n      align-items: center;\n      gap: 8px;\n      min-height: 44px;\n      padding: 0 12px;\n      color: var(--pb-sidebar-muted);\n      background: var(--pb-sidebar-field);\n      border-radius: 11px;\n    }\n\n    .power-browser-settings-search-v2:focus-within {\n      box-shadow: 0 0 0 2px var(--pb-sidebar-text-strong);\n    }\n\n    .power-browser-settings-search-icon-v2 {\n      display: inline-flex;\n    }\n\n    .power-browser-settings-search-icon-v2 svg {\n      width: 16px;\n      height: 16px;\n      fill: currentColor;\n    }\n\n    .power-browser-settings-search-v2 input {\n      flex: 1;\n      min-width: 0;\n      height: 40px;\n      margin: 0;\n      padding: 0;\n      color: var(--pb-sidebar-text-strong);\n      background: transparent;\n      border: 0;\n      font: inherit;\n      font-size: var(--pb-settings-font-body);\n    }\n\n    .power-browser-settings-dialog-v2\n      .power-browser-settings-search-v2\n      input:focus-visible {\n      outline: none;\n    }\n\n    .power-browser-settings-search-v2 input::placeholder {\n      color: var(--pb-sidebar-muted);\n      opacity: 1;\n    }\n\n    .power-browser-settings-tabs-v2 {\n      display: flex;\n      flex: 1 1 0;\n      flex-direction: column;\n      gap: 2px;\n      min-height: 0;\n      overflow-y: auto;\n      overscroll-behavior: contain;\n      scrollbar-width: none;\n    }\n\n    .power-browser-settings-tabs-v2::-webkit-scrollbar {\n      display: none;\n    }\n\n    .power-browser-settings-tab-v2,\n    .power-browser-settings-feedback-v2 {\n      display: flex;\n      flex: 0 0 auto;\n      align-items: center;\n      gap: 10px;\n      min-height: 44px;\n      margin: 0;\n      padding: 0 12px;\n      color: var(--pb-sidebar-text);\n      background: transparent;\n      border: 0;\n      border-radius: 11px;\n      font: 500 var(--pb-settings-font-body) / 1.3 var(--pb-font-sans);\n      text-align: left;\n      cursor: pointer;\n    }\n\n    .power-browser-settings-tab-v2 svg {\n      flex: 0 0 18px;\n      width: 18px;\n      height: 18px;\n    }\n\n    .power-browser-settings-tab-v2 svg:not(.power-browser-stroke-icon-v2) {\n      fill: currentColor;\n    }\n\n    .power-browser-settings-tab-v2:hover,\n    .power-browser-settings-feedback-v2:hover {\n      color: var(--pb-sidebar-text-strong);\n      background: var(--pb-sidebar-hover);\n    }\n\n    .power-browser-settings-tab-v2.active {\n      color: var(--pb-sidebar-text-strong);\n      background: var(--pb-sidebar-highlight);\n      font-weight: 600;\n    }\n\n    .power-browser-settings-feedback-v2 {\n      justify-content: center;\n      gap: 8px;\n      color: var(--pb-sidebar-text-strong);\n      border: 1px solid var(--pb-sidebar-outline);\n    }\n\n    .power-browser-settings-feedback-v2 svg {\n      width: 14px;\n      height: 14px;\n      fill: currentColor;\n    }\n\n    .power-browser-settings-main-v2 {\n      display: flex;\n      flex-direction: column;\n      min-width: 0;\n      min-height: 0;\n      overflow: hidden;\n      background: var(--pb-settings-bg);\n    }\n\n    /* The close button keeps the top-right corner while the title and the\n       scope control wrap in a narrow dialog. */\n    .power-browser-settings-header-v2 {\n      position: relative;\n      display: flex;\n      flex: 0 0 auto;\n      flex-wrap: wrap;\n      align-items: flex-start;\n      gap: 12px 16px;\n      padding: 20px 76px 16px 28px;\n      background: var(--pb-surface);\n    }\n\n    .power-browser-settings-header-v2:has(\n        + .power-browser-settings-sections-v2[hidden]\n      ) {\n      border-bottom: 1px solid var(--pb-surface-border);\n    }\n\n    .power-browser-settings-heading-v2 {\n      display: flex;\n      flex: 1 1 240px;\n      flex-direction: column;\n      gap: 4px;\n      min-width: 0;\n    }\n\n    .power-browser-settings-heading-v2 h2 {\n      margin: 0;\n      padding: 0;\n      color: var(--pb-text);\n      font: 700 var(--pb-settings-font-title) / 1.25 var(--pb-font-sans);\n    }\n\n    .power-browser-settings-heading-v2 p {\n      margin: 0;\n      color: var(--pb-text-muted);\n      font-size: var(--pb-settings-font-body);\n      line-height: 1.5;\n    }\n\n    /* Segmented controls: the edit scope and the choice settings. */\n    .power-browser-settings-scope-v2,\n    .power-browser-settings-choice-picker-v2 {\n      display: inline-flex;\n      flex: 0 0 auto;\n      flex-wrap: wrap;\n      padding: 3px;\n      background: var(--pb-surface-muted);\n      border-radius: 11px;\n    }\n\n    .power-browser-settings-scope-v2 button,\n    .power-browser-settings-choice-option-v2 {\n      min-height: 38px;\n      margin: 0;\n      padding: 0 14px;\n      color: var(--pb-text-muted);\n      background: transparent;\n      border: 0;\n      border-radius: 9px;\n      font: 500 var(--pb-settings-font-body) / 1.3 var(--pb-font-sans);\n      white-space: nowrap;\n      cursor: pointer;\n    }\n\n    .power-browser-settings-scope-v2 button:hover:not(:disabled),\n    .power-browser-settings-choice-option-v2:hover {\n      color: var(--pb-text);\n    }\n\n    .power-browser-settings-scope-v2 button[aria-pressed=\"true\"],\n    .power-browser-settings-choice-option-v2.active {\n      color: var(--pb-text);\n      background: var(--pb-segment-active-bg);\n      box-shadow: var(--pb-segment-shadow);\n      font-weight: 600;\n    }\n\n    .power-browser-settings-scope-v2 button:disabled {\n      cursor: not-allowed;\n    }\n\n    .power-browser-settings-close-v2 {\n      position: absolute;\n      top: 20px;\n      right: 20px;\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      width: 44px;\n      height: 44px;\n      margin: 0;\n      padding: 0;\n      color: var(--pb-text-muted);\n      background: transparent;\n      border: 0;\n      border-radius: 11px;\n      cursor: pointer;\n    }\n\n    .power-browser-settings-close-v2:hover {\n      color: var(--pb-text);\n      background: var(--pb-surface-muted);\n    }\n\n    .power-browser-settings-close-v2 svg {\n      width: 20px;\n      height: 20px;\n    }\n\n    .power-browser-settings-sections-v2 {\n      display: flex;\n      flex: 0 0 auto;\n      flex-wrap: wrap;\n      column-gap: 18px;\n      padding: 0 28px;\n      background: var(--pb-surface);\n      border-bottom: 1px solid var(--pb-surface-border);\n    }\n\n    .power-browser-settings-section-link-v2 {\n      display: inline-flex;\n      align-items: center;\n      min-height: 40px;\n      margin: 0 0 -1px;\n      padding: 0 4px;\n      color: var(--pb-text-muted);\n      background: transparent;\n      border: 0;\n      border-bottom: 2px solid transparent;\n      font: 500 var(--pb-settings-font-body) / 1.3 var(--pb-font-sans);\n      cursor: pointer;\n    }\n\n    .power-browser-settings-section-link-v2:hover {\n      color: var(--pb-text);\n    }\n\n    .power-browser-settings-section-link-v2[aria-current=\"true\"] {\n      color: var(--pb-text);\n      border-bottom-color: var(--pb-accent);\n      font-weight: 600;\n    }\n\n    .power-browser-settings-alert-v2 {\n      display: none;\n      flex: 0 0 auto;\n      align-items: center;\n      justify-content: space-between;\n      gap: 16px;\n      padding: 12px 28px;\n      color: var(--pb-alert-text);\n      background: var(--pb-alert-bg);\n      border-bottom: 1px solid var(--pb-alert-border);\n      font-size: var(--pb-settings-font-body);\n    }\n\n    .power-browser-settings-alert-v2.open {\n      display: flex;\n    }\n\n    .power-browser-settings-alert-v2 strong {\n      display: block;\n      margin-bottom: 2px;\n      color: var(--pb-alert-title);\n    }\n\n    .power-browser-settings-content-v2 {\n      flex: 1;\n      min-height: 0;\n      padding: 20px 28px 24px;\n      overflow-y: auto;\n      overscroll-behavior: contain;\n    }\n\n    .power-browser-settings-list-v2 {\n      display: flex;\n      flex-direction: column;\n      gap: 12px;\n    }\n\n    .power-browser-settings-section-v2 {\n      margin: 12px 0 -4px;\n      padding: 0 2px;\n      scroll-margin-top: 12px;\n      color: var(--pb-text-muted);\n      font: 600 var(--pb-settings-font-micro) / 1.4 var(--pb-font-sans);\n      letter-spacing: 0.06em;\n      text-transform: uppercase;\n    }\n\n    .power-browser-settings-section-v2:first-child {\n      margin-top: 0;\n    }\n\n    .power-browser-settings-group-v2,\n    .power-browser-settings-card-v2 {\n      background: var(--pb-surface);\n      border: 1px solid var(--pb-surface-border);\n      border-radius: 14px;\n    }\n\n    .power-browser-settings-group-v2 {\n      display: flex;\n      flex-direction: column;\n    }\n\n    .power-browser-settings-card-v2 {\n      padding: 16px 18px;\n    }\n\n    .power-browser-settings-row-v2,\n    .power-browser-settings-update-v2,\n    .power-browser-settings-profile-v2 {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      gap: 12px 20px;\n    }\n\n    .power-browser-settings-row-v2 {\n      margin: 0;\n      padding: 12px 18px;\n      color: inherit;\n      background: transparent;\n      border: 0;\n      border-bottom: 1px solid var(--pb-surface-divider);\n      font: inherit;\n      text-align: left;\n    }\n\n    .power-browser-settings-row-v2:first-child {\n      border-radius: 13px 13px 0 0;\n    }\n\n    .power-browser-settings-row-v2:last-child {\n      border-bottom: 0;\n      border-radius: 0 0 13px 13px;\n    }\n\n    .power-browser-settings-row-v2:only-child {\n      border-radius: 13px;\n    }\n\n    .power-browser-settings-row-v2 > :last-child:not(:first-child),\n    .power-browser-settings-update-v2 > :last-child,\n    .power-browser-settings-profile-v2 > :last-child {\n      margin-left: auto;\n    }\n\n    .power-browser-settings-row-list-v2\n      > .power-browser-settings-sortable-list-v2 {\n      flex: 1 1 100%;\n      margin-left: 0;\n    }\n\n    .power-browser-settings-row-v2.setting-disabled {\n      opacity: 0.55;\n    }\n\n    .power-browser-settings-row-v2.setting-flash {\n      animation: power-browser-settings-flash-v2 1.65s ease;\n    }\n\n    @keyframes power-browser-settings-flash-v2 {\n      0%,\n      100% {\n        background: transparent;\n        box-shadow: none;\n      }\n\n      18%,\n      55% {\n        background: rgba(var(--power-browser-settings-flash-rgb), 0.06);\n        box-shadow: inset 0 0 0 2px rgb(var(--power-browser-settings-flash-rgb));\n      }\n    }\n\n    .power-browser-settings-search-result-v2 {\n      width: 100%;\n      cursor: pointer;\n    }\n\n    .power-browser-settings-search-result-v2:hover {\n      background: var(--pb-surface-muted);\n    }\n\n    .power-browser-settings-copy-v2 {\n      display: flex;\n      flex: 1 1 260px;\n      flex-direction: column;\n      gap: 2px;\n      min-width: 0;\n    }\n\n    .power-browser-settings-label-row-v2 {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      gap: 4px 8px;\n    }\n\n    .power-browser-settings-copy-v2 strong {\n      color: var(--pb-text);\n      font-size: var(--pb-settings-font-large);\n      font-weight: 600;\n      line-height: 1.4;\n    }\n\n    .power-browser-settings-description-v2 {\n      display: block;\n      color: var(--pb-text-muted);\n      font-size: var(--pb-settings-font-body);\n      line-height: 1.45;\n    }\n\n    .power-browser-settings-dialog-v2 .power-browser-chip-v2 {\n      font-size: var(--pb-settings-font-micro);\n    }\n\n    .power-browser-settings-dialog-v2 .power-browser-link-v2 {\n      font-size: var(--pb-settings-font-small);\n    }\n\n    .power-browser-chip-v2[data-tone=\"flag\"] {\n      color: var(--pb-badge-text);\n      background: var(--pb-badge-bg);\n    }\n\n    .power-browser-chip-v2[data-tone=\"danger\"] {\n      color: var(--pb-chip-danger-text);\n      background: var(--pb-chip-danger-bg);\n    }\n\n    .power-browser-settings-toggle-v2 {\n      position: relative;\n      display: inline-flex;\n      flex: 0 0 auto;\n      align-items: center;\n      height: 44px;\n      cursor: pointer;\n    }\n\n    .power-browser-settings-toggle-v2 input {\n      position: absolute;\n      width: 1px;\n      height: 1px;\n      margin: 0;\n      opacity: 0;\n      pointer-events: none;\n    }\n\n    .power-browser-settings-toggle-track-v2 {\n      position: relative;\n      display: block;\n      width: 44px;\n      height: 26px;\n      background: var(--pb-switch-off);\n      border-radius: 999px;\n      transition: background 0.18s ease;\n    }\n\n    .power-browser-settings-toggle-track-v2::after {\n      position: absolute;\n      top: 3px;\n      left: 3px;\n      width: 20px;\n      height: 20px;\n      content: \"\";\n      background: var(--pb-switch-knob);\n      border-radius: 50%;\n      box-shadow: 0 1px 3px rgba(20, 24, 35, 0.3);\n      transition: transform 0.18s ease;\n    }\n\n    .power-browser-settings-toggle-v2\n      input:checked\n      + .power-browser-settings-toggle-track-v2 {\n      background: var(--pb-switch-on);\n    }\n\n    .power-browser-settings-toggle-v2\n      input:checked\n      + .power-browser-settings-toggle-track-v2::after {\n      transform: translateX(18px);\n    }\n\n    .power-browser-settings-toggle-v2\n      input:focus-visible\n      + .power-browser-settings-toggle-track-v2 {\n      outline: 2px solid var(--pb-focus-ring);\n      outline-offset: 2px;\n    }\n\n    .power-browser-settings-toggle-v2\n      input:disabled\n      + .power-browser-settings-toggle-track-v2 {\n      cursor: not-allowed;\n    }\n\n    .power-browser-settings-theme-picker-v2,\n    .power-browser-settings-size-picker-v2 {\n      display: flex;\n      flex: 0 1 auto;\n      flex-wrap: wrap;\n      gap: 8px;\n    }\n\n    .power-browser-settings-size-picker-v2 {\n      gap: 6px;\n    }\n\n    .power-browser-settings-theme-option-v2,\n    .power-browser-settings-size-option-v2 {\n      display: flex;\n      flex-direction: column;\n      gap: 6px;\n      width: 92px;\n      margin: 0;\n      padding: 6px 6px 8px;\n      color: var(--pb-text);\n      background: var(--pb-surface);\n      border: 1px solid var(--pb-control-border);\n      border-radius: 11px;\n      font: 500 var(--pb-settings-font-small) / 1.3 var(--pb-font-sans);\n      text-align: left;\n      cursor: pointer;\n    }\n\n    .power-browser-settings-size-option-v2 {\n      width: 60px;\n      text-align: center;\n    }\n\n    .power-browser-settings-theme-option-v2:hover,\n    .power-browser-settings-size-option-v2:hover {\n      border-color: var(--pb-text-muted);\n    }\n\n    .power-browser-settings-theme-option-v2.active,\n    .power-browser-settings-size-option-v2.active {\n      padding: 5px 5px 7px;\n      border: 2px solid var(--pb-accent);\n      font-weight: 600;\n    }\n\n    /* The swatches depict each theme, so they keep their colours in every\n       theme. */\n    .power-browser-settings-theme-preview-v2 {\n      display: block;\n      height: 34px;\n      background: #f1f2f6;\n      border: 1px solid #d5d9e3;\n      border-radius: 7px;\n    }\n\n    .power-browser-settings-theme-option-v2[data-theme=\"dark\"]\n      .power-browser-settings-theme-preview-v2 {\n      background: #1c1f2b;\n      border-color: #1c1f2b;\n    }\n\n    .power-browser-settings-theme-option-v2[data-theme=\"betty\"]\n      .power-browser-settings-theme-preview-v2 {\n      background: linear-gradient(259deg, #e9004c 0%, #395afc 52%, #11abd1 100%)\n        border-box;\n      border-color: transparent;\n    }\n\n    .power-browser-settings-size-preview-v2 {\n      display: grid;\n      height: 30px;\n      place-items: center;\n      overflow: hidden;\n      color: var(--pb-text);\n      background: var(--pb-surface-muted);\n      border-radius: 6px;\n    }\n\n    .power-browser-settings-size-option-v2[data-size-kind=\"dialog\"]\n      .power-browser-settings-size-preview-v2::before {\n      box-sizing: border-box;\n      width: 68%;\n      height: 62%;\n      content: \"\";\n      background: var(--pb-surface);\n      border: 1px solid var(--pb-control-border);\n      border-radius: 3px;\n      box-shadow: inset 6px 0 0 var(--pb-sidebar-bg);\n    }\n\n    .power-browser-settings-size-option-v2[data-size-kind=\"dialog\"][data-size=\"xs\"]\n      .power-browser-settings-size-preview-v2::before {\n      width: 42%;\n      height: 42%;\n    }\n\n    .power-browser-settings-size-option-v2[data-size-kind=\"dialog\"][data-size=\"sm\"]\n      .power-browser-settings-size-preview-v2::before {\n      width: 55%;\n      height: 52%;\n    }\n\n    .power-browser-settings-size-option-v2[data-size-kind=\"dialog\"][data-size=\"lg\"]\n      .power-browser-settings-size-preview-v2::before {\n      width: 82%;\n      height: 72%;\n    }\n\n    .power-browser-settings-size-option-v2[data-size-kind=\"dialog\"][data-size=\"xl\"]\n      .power-browser-settings-size-preview-v2::before {\n      width: 94%;\n      height: 82%;\n    }\n\n    .power-browser-settings-size-option-v2[data-size-kind=\"text\"]\n      .power-browser-settings-size-preview-v2::before {\n      content: \"Aa\";\n      font-size: 14px;\n      font-weight: 700;\n      line-height: 1;\n    }\n\n    .power-browser-settings-size-option-v2[data-size-kind=\"text\"][data-size=\"xs\"]\n      .power-browser-settings-size-preview-v2::before {\n      font-size: 9px;\n    }\n\n    .power-browser-settings-size-option-v2[data-size-kind=\"text\"][data-size=\"sm\"]\n      .power-browser-settings-size-preview-v2::before {\n      font-size: 11px;\n    }\n\n    .power-browser-settings-size-option-v2[data-size-kind=\"text\"][data-size=\"lg\"]\n      .power-browser-settings-size-preview-v2::before {\n      font-size: 17px;\n    }\n\n    .power-browser-settings-size-option-v2[data-size-kind=\"text\"][data-size=\"xl\"]\n      .power-browser-settings-size-preview-v2::before {\n      font-size: 20px;\n    }\n\n    .power-browser-settings-shortcut-v2,\n    .power-browser-settings-profile-name-v2 {\n      box-sizing: border-box;\n      width: 180px;\n      height: 44px;\n      margin: 0;\n      padding: 0 12px;\n      color: var(--pb-text);\n      background: var(--pb-field-bg);\n      border: 1px solid var(--pb-field-border);\n      border-radius: 11px;\n      font: 500 var(--pb-settings-font-body) / 1 var(--pb-font-mono);\n    }\n\n    .power-browser-settings-number-v2 {\n      width: 96px;\n      font-family: var(--pb-font-sans);\n    }\n\n    .power-browser-settings-profile-name-v2 {\n      width: min(360px, 100%);\n      font-family: var(--pb-font-sans);\n      font-weight: 600;\n    }\n\n    .power-browser-settings-sortable-list-v2 {\n      display: flex;\n      flex-direction: column;\n      gap: 6px;\n      min-width: 0;\n    }\n\n    .power-browser-settings-sortable-item-v2 {\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      min-width: 0;\n      min-height: 48px;\n      padding: 2px 8px 2px 10px;\n      color: var(--pb-text);\n      background: var(--pb-surface);\n      border: 1px solid var(--pb-surface-border);\n      border-radius: 11px;\n      cursor: grab;\n      touch-action: none;\n      user-select: none;\n      -webkit-user-drag: none;\n    }\n\n    .power-browser-settings-sortable-item-v2:focus-visible {\n      outline: 2px solid var(--pb-focus-ring);\n      outline-offset: 2px;\n    }\n\n    .power-browser-settings-sortable-item-v2.dragging {\n      opacity: 0.5;\n    }\n\n    .power-browser-settings-sortable-list-v2.dragging,\n    .power-browser-settings-sortable-list-v2.dragging * {\n      cursor: grabbing !important;\n    }\n\n    html.power-browser-settings-sorting-v2,\n    html.power-browser-settings-sorting-v2 * {\n      cursor: grabbing !important;\n      user-select: none !important;\n      -webkit-user-drag: none !important;\n    }\n\n    .power-browser-settings-drag-handle-v2 {\n      display: inline-flex;\n      width: 20px;\n      height: 20px;\n      color: var(--pb-text-muted);\n    }\n\n    .power-browser-settings-drag-handle-v2 svg {\n      width: 100%;\n      height: 100%;\n    }\n\n    .power-browser-settings-priority-v2 {\n      display: inline-flex;\n      flex: 0 0 24px;\n      align-items: center;\n      justify-content: center;\n      width: 24px;\n      height: 24px;\n      color: var(--pb-text-muted);\n      background: var(--pb-surface-muted);\n      border-radius: 50%;\n      font-size: var(--pb-settings-font-micro);\n      font-weight: 700;\n    }\n\n    .power-browser-settings-sortable-item-v2 > strong {\n      flex: 1;\n      min-width: 0;\n      overflow: hidden;\n      font-size: var(--pb-settings-font-body);\n      font-weight: 600;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n\n    .power-browser-settings-info-card-v2 {\n      display: block;\n    }\n\n    .power-browser-settings-info-title-v2 {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      margin-bottom: 12px;\n      color: var(--pb-text);\n      font-size: var(--pb-settings-font-large);\n      font-weight: 600;\n      line-height: 1.4;\n    }\n\n    .power-browser-settings-info-grid-v2 {\n      display: grid;\n      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n      gap: 12px 20px;\n      margin: 0;\n    }\n\n    .power-browser-settings-info-item-v2 {\n      min-width: 0;\n    }\n\n    .power-browser-settings-info-item-v2 dt {\n      margin: 0 0 3px;\n      color: var(--pb-text-muted);\n      font-size: var(--pb-settings-font-micro);\n      font-weight: 600;\n      letter-spacing: 0.05em;\n      text-transform: uppercase;\n    }\n\n    .power-browser-settings-info-value-v2 {\n      display: flex;\n      align-items: flex-start;\n      gap: 8px;\n    }\n\n    .power-browser-settings-info-item-v2 dd {\n      flex: 1;\n      min-width: 0;\n      margin: 0;\n      overflow-wrap: anywhere;\n      color: var(--pb-text);\n      font: var(--pb-settings-font-small) / 1.45 var(--pb-font-mono);\n    }\n\n    .power-browser-settings-dialog-v2 .power-browser-settings-copy-value-v2 {\n      min-height: 28px;\n      padding: 0 10px;\n      border-radius: 8px;\n      font-size: var(--pb-settings-font-small);\n    }\n\n    .power-browser-settings-data-v2 .power-browser-settings-info-title-v2 {\n      margin-bottom: 2px;\n    }\n\n    .power-browser-settings-data-v2 .power-browser-settings-actions-v2 {\n      margin-top: 14px;\n    }\n\n    .power-browser-settings-diagnostics-v2 {\n      display: grid;\n      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n      gap: 12px;\n    }\n\n    .power-browser-settings-diagnostic-v2 {\n      display: flex;\n      flex-direction: column;\n      gap: 4px;\n      padding: 14px 16px 14px 14px;\n      color: var(--pb-text-muted);\n      background: var(--pb-surface);\n      border: 1px solid var(--pb-surface-border);\n      border-left: 4px solid var(--pb-status-idle);\n      border-radius: 12px;\n      font-size: var(--pb-settings-font-small);\n      line-height: 1.45;\n    }\n\n    .power-browser-settings-diagnostic-v2[data-status=\"loading\"] {\n      border-left-color: var(--pb-status-loading);\n    }\n\n    .power-browser-settings-diagnostic-v2[data-status=\"success\"] {\n      border-left-color: var(--pb-status-success);\n    }\n\n    .power-browser-settings-diagnostic-v2[data-status=\"warning\"] {\n      border-left-color: var(--pb-status-warning);\n    }\n\n    .power-browser-settings-diagnostic-v2[data-status=\"error\"] {\n      border-left-color: var(--pb-status-error);\n    }\n\n    .power-browser-settings-diagnostic-title-v2 {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n    }\n\n    .power-browser-settings-diagnostic-title-v2 strong {\n      color: var(--pb-text);\n      font-size: var(--pb-settings-font-body);\n      font-weight: 600;\n    }\n\n    .power-browser-settings-actions-v2,\n    .power-browser-settings-profile-actions-v2 {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      gap: 8px;\n    }\n\n    .power-browser-settings-operation-status-v2 {\n      color: var(--pb-text-muted);\n      font-size: var(--pb-settings-font-small);\n    }\n\n    .power-browser-settings-operation-status-v2[data-status=\"success\"] {\n      color: var(--pb-chip-success-text);\n    }\n\n    .power-browser-settings-operation-status-v2[data-status=\"error\"] {\n      color: var(--pb-chip-danger-text);\n    }\n\n    .power-browser-settings-profile-clear-v2 {\n      color: var(--pb-chip-danger-text);\n    }\n\n    .power-browser-settings-timeline-v2 {\n      display: flex;\n      flex-direction: column;\n      gap: 6px;\n      margin: 0;\n      padding: 0;\n      list-style: none;\n    }\n\n    .power-browser-settings-timeline-v2 li {\n      display: flex;\n      flex-direction: column;\n      gap: 2px;\n      padding: 10px 12px;\n      color: var(--pb-text);\n      background: var(--pb-surface);\n      border: 1px solid var(--pb-surface-border);\n      border-left: 3px solid var(--pb-status-idle);\n      border-radius: 10px;\n    }\n\n    .power-browser-settings-timeline-v2\n      li:is([data-status=\"success\"], [data-status=\"ready\"]) {\n      border-left-color: var(--pb-status-success);\n    }\n\n    .power-browser-settings-timeline-v2\n      li:is([data-status=\"error\"], [data-status=\"manual-login-required\"]) {\n      border-left-color: var(--pb-status-error);\n    }\n\n    .power-browser-settings-timeline-v2\n      li:is([data-status=\"loading\"], [data-status=\"reauthenticating\"]) {\n      border-left-color: var(--pb-status-loading);\n    }\n\n    .power-browser-settings-timeline-v2 li[data-status=\"warning\"] {\n      border-left-color: var(--pb-status-warning);\n    }\n\n    .power-browser-settings-timeline-v2 li span {\n      color: var(--pb-text-muted);\n      font-size: var(--pb-settings-font-small);\n    }\n\n    .power-browser-settings-timeline-v2 li strong {\n      font-size: var(--pb-settings-font-body);\n      font-weight: 500;\n    }\n\n    .power-browser-settings-info-empty-v2 {\n      padding: 22px;\n      color: var(--pb-text-muted);\n      background: var(--pb-surface);\n      border: 1px dashed var(--pb-control-border);\n      border-radius: 14px;\n      text-align: center;\n    }\n\n    .power-browser-settings-danger-v2 {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px 20px;\n      padding: 16px 18px;\n      background: var(--pb-danger-bg);\n      border: 1px solid var(--pb-danger-border);\n      border-radius: 14px;\n    }\n\n    .power-browser-settings-danger-v2 strong {\n      display: block;\n      margin-bottom: 2px;\n      color: var(--pb-danger-title);\n      font-size: var(--pb-settings-font-large);\n      font-weight: 600;\n    }\n\n    .power-browser-settings-danger-v2 span {\n      display: block;\n      color: var(--pb-danger-text);\n    }\n\n    .power-browser-settings-footer-v2 {\n      display: flex;\n      flex: 0 0 auto;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      padding: 10px 28px;\n      color: var(--pb-text-muted);\n      background: var(--pb-surface);\n      border-top: 1px solid var(--pb-surface-border);\n      font-size: var(--pb-settings-font-small);\n    }\n\n    .power-browser-settings-dialog-v2\n      :is(\n        .power-browser-button-v2,\n        .power-browser-button-primary-v2,\n        .power-browser-button-danger-v2\n      ) {\n      font-size: var(--pb-settings-font-body);\n    }\n\n    .power-browser-settings-dialog-v2[data-dialog-size=\"xs\"] {\n      grid-template-columns: 200px minmax(0, 1fr);\n      width: min(780px, calc(100vw - 32px));\n      height: min(580px, calc(100vh - 32px));\n    }\n\n    .power-browser-settings-dialog-v2[data-dialog-size=\"sm\"] {\n      grid-template-columns: 224px minmax(0, 1fr);\n      width: min(900px, calc(100vw - 32px));\n      height: min(660px, calc(100vh - 32px));\n    }\n\n    .power-browser-settings-dialog-v2[data-dialog-size=\"md\"] {\n      grid-template-columns: 248px minmax(0, 1fr);\n      width: min(1000px, calc(100vw - 32px));\n      height: min(740px, calc(100vh - 32px));\n    }\n\n    .power-browser-settings-dialog-v2[data-dialog-size=\"lg\"] {\n      grid-template-columns: 256px minmax(0, 1fr);\n      width: min(1100px, calc(100vw - 24px));\n      height: min(790px, calc(100vh - 24px));\n    }\n\n    .power-browser-settings-dialog-v2[data-dialog-size=\"xl\"] {\n      grid-template-columns: 264px minmax(0, 1fr);\n      width: min(1200px, calc(100vw - 20px));\n      height: min(860px, calc(100vh - 20px));\n    }\n\n    .power-browser-settings-dialog-v2[data-text-size=\"xs\"] {\n      --pb-settings-font-micro: 9.5px;\n      --pb-settings-font-small: 10.5px;\n      --pb-settings-font-body: 11.5px;\n      --pb-settings-font-large: 12.5px;\n      --pb-settings-font-title: 20px;\n    }\n\n    .power-browser-settings-dialog-v2[data-text-size=\"sm\"] {\n      --pb-settings-font-micro: 10px;\n      --pb-settings-font-small: 11px;\n      --pb-settings-font-body: 12px;\n      --pb-settings-font-large: 13px;\n      --pb-settings-font-title: 22px;\n    }\n\n    .power-browser-settings-dialog-v2[data-text-size=\"lg\"] {\n      --pb-settings-font-micro: 12px;\n      --pb-settings-font-small: 13.5px;\n      --pb-settings-font-body: 15px;\n      --pb-settings-font-large: 16px;\n      --pb-settings-font-title: 27px;\n    }\n\n    .power-browser-settings-dialog-v2[data-text-size=\"xl\"] {\n      --pb-settings-font-micro: 13px;\n      --pb-settings-font-small: 15px;\n      --pb-settings-font-body: 17px;\n      --pb-settings-font-large: 18px;\n      --pb-settings-font-title: 30px;\n    }\n\n    .power-browser-command-overlay-v2 {\n      background: rgba(19, 23, 34, 0.48);\n      backdrop-filter: blur(3px);\n    }\n\n    .power-browser-command-dialog-v2 {\n      top: clamp(70px, 14vh, 150px);\n      width: min(640px, calc(100vw - 32px));\n      max-height: min(560px, 72vh);\n      transform: translateX(-50%);\n      color: var(--pb-text, #282c3a);\n      background: var(--pb-dialog-bg, #fff);\n      border: 1px solid var(--pb-dialog-border, rgba(233, 0, 76, 0.2));\n      border-radius: 13px;\n      box-shadow: var(--pb-dialog-shadow, 0 28px 80px rgba(20, 24, 35, 0.3));\n    }\n\n    .power-browser-command-input-v2 {\n      box-sizing: border-box;\n      width: 100%;\n      padding: 17px 18px;\n      color: var(--pb-text, #282c3a);\n      background: var(--pb-surface, #fff);\n      border: 0;\n      border-bottom: 1px solid var(--pb-surface-border, #e5e6eb);\n      outline: 0;\n      font-size: 16px;\n    }\n\n    .power-browser-command-results-v2 {\n      display: flex;\n      flex-direction: column;\n      gap: 3px;\n      padding: 7px;\n      overflow-y: auto;\n    }\n\n    .power-browser-command-result-v2 {\n      padding: 11px 12px;\n      color: var(--pb-text, #303442);\n      background: var(--pb-surface, transparent);\n      border: 0;\n      border-radius: 8px;\n      font: 500 13px Inter, sans-serif;\n      text-align: left;\n      cursor: pointer;\n    }\n\n    .power-browser-command-result-v2:hover,\n    .power-browser-command-result-v2.active {\n      color: var(--pb-text-highlight, #78102f);\n      background: var(--pb-highlight-bg, #fff0f5);\n    }\n\n    .power-browser-command-empty-v2 {\n      padding: 26px 18px;\n      color: var(--pb-text-muted, #777d8c);\n      font-size: 12px;\n      text-align: center;\n    }\n\n    .power-browser-education-dialog-v2 {\n      top: 50%;\n      width: min(720px, calc(100vw - 32px));\n      max-height: min(760px, calc(100vh - 32px));\n      color: var(--pb-text);\n      background: var(--pb-dialog-bg);\n      border-radius: 16px;\n      box-shadow:\n        0 0 0 1px var(--pb-surface-border),\n        var(--pb-dialog-shadow, 0 32px 100px rgba(15, 18, 28, 0.34));\n      transform: translate(-50%, -50%);\n    }\n\n    .power-browser-education-header-v2 {\n      display: flex;\n      flex: 0 0 auto;\n      flex-direction: column;\n      gap: 10px;\n      padding: 20px 20px 24px 28px;\n      color: var(--pb-header-title);\n      background: var(--pb-header-bg);\n    }\n\n    .power-browser-education-header-row-v2 {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n    }\n\n    .power-browser-education-eyebrow-v2 {\n      padding: 4px 10px;\n      color: var(--pb-header-title);\n      background: var(--pb-header-chip-bg);\n      border-radius: 999px;\n      font: 600 12px/16px var(--pb-font-sans);\n    }\n\n    .power-browser-education-header-v2 h2 {\n      margin: 0;\n      padding: 0;\n      color: var(--pb-header-title);\n      font: 700 28px/34px var(--pb-font-sans);\n    }\n\n    .power-browser-education-header-v2 p {\n      margin: 0 8px 0 0;\n      color: var(--pb-header-text);\n      font: 400 14px/21px var(--pb-font-sans);\n    }\n\n    .power-browser-education-header-v2 p:empty {\n      display: none;\n    }\n\n    .power-browser-education-close-v2 {\n      display: inline-flex;\n      flex: 0 0 auto;\n      align-items: center;\n      justify-content: center;\n      width: 44px;\n      height: 44px;\n      margin: 0;\n      padding: 0;\n      color: var(--pb-header-text);\n      background: transparent;\n      border: 0;\n      border-radius: 11px;\n      cursor: pointer;\n    }\n\n    .power-browser-education-close-v2:hover {\n      color: var(--pb-header-title);\n      background: var(--pb-header-hover);\n    }\n\n    .power-browser-education-dialog-v2\n      .power-browser-education-close-v2:focus-visible {\n      outline-color: var(--pb-header-title);\n    }\n\n    .power-browser-education-close-v2 svg {\n      width: 20px;\n      height: 20px;\n    }\n\n    .power-browser-education-body-v2 {\n      display: grid;\n      grid-template-columns: repeat(2, minmax(0, 1fr));\n      align-content: start;\n      gap: 12px;\n      min-height: 0;\n      padding: 24px 28px;\n      overflow-y: auto;\n      overscroll-behavior: contain;\n    }\n\n    .power-browser-education-feature-v2 {\n      display: flex;\n      gap: 14px;\n      padding: 16px;\n      background: var(--pb-surface);\n      border: 1px solid var(--pb-surface-border);\n      border-radius: 14px;\n    }\n\n    .power-browser-education-icon-v2 {\n      display: flex;\n      flex: 0 0 40px;\n      align-items: center;\n      justify-content: center;\n      width: 40px;\n      height: 40px;\n      color: var(--pb-edu-icon-text);\n      background: var(--pb-edu-icon-bg);\n      border-radius: 10px;\n    }\n\n    .power-browser-education-icon-v2 svg {\n      width: 20px;\n      height: 20px;\n    }\n\n    .power-browser-education-icon-v2 svg:not(.power-browser-stroke-icon-v2) {\n      fill: currentColor;\n    }\n\n    .power-browser-education-feature-copy-v2 {\n      display: flex;\n      flex: 1;\n      flex-direction: column;\n      gap: 6px;\n      min-width: 0;\n    }\n\n    .power-browser-education-feature-title-v2 {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      gap: 8px;\n    }\n\n    .power-browser-education-feature-title-v2 h3 {\n      margin: 0;\n      padding: 0;\n      color: var(--pb-text);\n      font: 600 15px/22px var(--pb-font-sans);\n    }\n\n    .power-browser-education-feature-copy-v2 p {\n      margin: 0;\n      color: var(--pb-text-muted);\n      font: 400 13px/20px var(--pb-font-sans);\n    }\n\n    .power-browser-education-changes-v2 {\n      display: flex;\n      grid-column: 1 / -1;\n      flex-direction: column;\n      gap: 8px;\n      margin-top: 8px;\n    }\n\n    .power-browser-education-changes-v2 h3 {\n      margin: 0;\n      padding: 0;\n      color: var(--pb-text-muted);\n      font: 600 12px/16px var(--pb-font-sans);\n      letter-spacing: 0.06em;\n      text-transform: uppercase;\n    }\n\n    .power-browser-education-changes-v2 ul {\n      display: flex;\n      flex-direction: column;\n      gap: 4px;\n      margin: 0;\n      padding: 0 0 0 18px;\n      color: var(--pb-text);\n      font: 400 13px/20px var(--pb-font-sans);\n    }\n\n    .power-browser-education-footer-v2 {\n      display: flex;\n      flex: 0 0 auto;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      padding: 16px 28px 20px;\n      background: var(--pb-dialog-bg);\n      border-top: 1px solid var(--pb-surface-border);\n    }\n\n    .power-browser-education-footer-v2 .power-browser-education-secondary-v2 {\n      min-height: 44px;\n    }\n\n    .power-browser-education-footer-v2 .power-browser-education-primary-v2 {\n      padding: 0 22px;\n      font-size: 14px;\n    }\n\n    .power-browser-artifact-primary-v2 {\n      color: #fff;\n      background: #e9004c;\n      border-color: #e9004c;\n    }\n\n    /* Text for screen readers only. Unlike the live region it stays inside\n       its positioned parent, so it never widens a scrolling container.\n       Navigator labels use it as each control's name: the labels mode shows\n       them on destinations and Quick switcher+, and the sandbox name also\n       shows while \"Show application name\" is on. */\n    .power-browser-visually-hidden-v2,\n    .power-browser-icon-only-v2\n      .power-browser-nav-label-v2:not(.power-browser-state-toggle-label-v2),\n    .power-browser-icon-only-v2:not(.power-browser-show-sandbox-name-v2)\n      .power-browser-state-toggle-label-v2,\n    .power-browser-nav-item-v2:not(.power-browser-nav-labelled-v2)\n      > .power-browser-nav-label-v2 {\n      position: absolute !important;\n      width: 1px !important;\n      height: 1px !important;\n      margin: -1px !important;\n      padding: 0 !important;\n      overflow: hidden !important;\n      clip-path: inset(50%) !important;\n      white-space: nowrap !important;\n      border: 0 !important;\n    }\n\n    .power-browser-sr-only-v2 {\n      position: fixed !important;\n      width: 1px !important;\n      height: 1px !important;\n      padding: 0 !important;\n      overflow: hidden !important;\n      clip: rect(0, 0, 0, 0) !important;\n      white-space: nowrap !important;\n      border: 0 !important;\n    }\n\n    /* Theme tokens. Older rules carry the light value as the var() fallback.\n       The redesigned surfaces (the navigator bar, the settings dialog and the\n       What's new dialog) declare their light values in the first block below.\n       The dark and Betty blocks override tokens on every themed surface; a\n       token a theme block leaves out keeps its light value. Text pairs are at\n       least 4.5:1 and icons and control boundaries at least 3:1 in every\n       theme; tree lines and group dividers are decorative. */\n    .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b,\n    .power-browser-settings-dialog-v2,\n    .power-browser-education-dialog-v2,\n    .power-browser-inspector-v2 {\n      /* Graphite chrome: the navigator dock and its tooltips. */\n      --pb-nav-bg: #1c1f2b;\n      --pb-nav-border: transparent;\n      --pb-nav-shadow: 0 12px 32px rgba(20, 24, 35, 0.28);\n      --pb-nav-text: #fff;\n      --pb-nav-text-muted: #c9cdd9;\n      --pb-nav-text-disabled: #6b7080;\n      --pb-nav-item-hover: rgba(255, 255, 255, 0.08);\n      --pb-nav-item-active: rgba(255, 255, 255, 0.14);\n      --pb-nav-divider: rgba(255, 255, 255, 0.16);\n      --pb-nav-accent: #ff3d7f;\n      --pb-nav-danger: #c83232;\n      --pb-nav-success: #1f7a4d;\n      --pb-tooltip-bg: #1c1f2b;\n      --pb-tooltip-text: #fff;\n      --pb-tooltip-border: transparent;\n      --pb-tooltip-shadow: 0 6px 16px rgba(20, 24, 35, 0.24);\n      /* Hotfix mode recolours the dock the same way in every theme. */\n      --pb-hotfix-bg: #ff9c9c;\n      --pb-hotfix-text: #4a111b;\n      --pb-hotfix-hover: rgba(74, 17, 27, 0.12);\n      --pb-hotfix-active: rgba(74, 17, 27, 0.2);\n      --pb-hotfix-outline: #a3121f;\n      /* Graphite chrome: the settings sidebar and the What's new header. */\n      --pb-sidebar-bg: #1c1f2b;\n      --pb-sidebar-border: transparent;\n      --pb-sidebar-text: #c9cdd9;\n      --pb-sidebar-text-strong: #fff;\n      --pb-sidebar-muted: #a9aebd;\n      --pb-sidebar-hover: rgba(255, 255, 255, 0.08);\n      --pb-sidebar-highlight: rgba(255, 255, 255, 0.14);\n      --pb-sidebar-field: rgba(255, 255, 255, 0.08);\n      --pb-sidebar-outline: rgba(255, 255, 255, 0.22);\n      --pb-brand-mark-bg: #d10045;\n      --pb-header-bg: #1c1f2b;\n      --pb-header-title: #fff;\n      --pb-header-text: #c9cdd9;\n      --pb-header-chip-bg: rgba(255, 255, 255, 0.14);\n      --pb-header-hover: rgba(255, 255, 255, 0.08);\n      /* Light surfaces: menus, dialog bodies, cards and controls. */\n      --pb-text: #1c1f2b;\n      --pb-text-muted: #4a5061;\n      --pb-text-control: #1c1f2b;\n      --pb-text-accent: #a30036;\n      --pb-text-accent-hover: #7a0028;\n      --pb-dialog-bg: #fff;\n      --pb-settings-bg: #f7f8fb;\n      --pb-surface: #fff;\n      --pb-surface-muted: #f1f2f6;\n      --pb-surface-border: #e1e4ec;\n      --pb-surface-divider: #eceef3;\n      --pb-field-bg: #fff;\n      --pb-field-border: #8a90a2;\n      --pb-control-border: #c9cdd9;\n      --pb-menu-bg: #fff;\n      --pb-menu-border: #dfe2ea;\n      --pb-menu-shadow: 0 18px 40px rgba(20, 24, 35, 0.2);\n      --pb-menu-item-hover: #f1f2f6;\n      --pb-menu-disabled-text: #6b7180;\n      --pb-menu-tree-line: #b4bac8;\n      --pb-accent: #d10045;\n      --pb-focus-ring: #d10045;\n      --pb-primary-bg: #d10045;\n      --pb-primary-hover-bg: #b0003a;\n      --pb-primary-text: #fff;\n      --pb-switch-off: #8a90a2;\n      --pb-switch-on: #d10045;\n      --pb-switch-knob: #fff;\n      --pb-chip-bg: #f1f2f6;\n      --pb-chip-text: #4a5061;\n      --pb-chip-info-bg: #dbe6ff;\n      --pb-chip-info-text: #1d3fa8;\n      --pb-chip-warn-bg: #fde7c5;\n      --pb-chip-warn-text: #7a3d00;\n      --pb-chip-success-bg: #d6f2e1;\n      --pb-chip-success-text: #17603a;\n      --pb-chip-danger-bg: #fde2e2;\n      --pb-chip-danger-text: #9b1c1c;\n      --pb-badge-bg: #f0eaff;\n      --pb-badge-text: #6d3bd1;\n      --pb-segment-active-bg: #fff;\n      --pb-segment-shadow: 0 1px 3px rgba(20, 24, 35, 0.16);\n      --pb-alert-bg: #ffe4ed;\n      --pb-alert-border: #ffc1d5;\n      --pb-alert-text: #6e1836;\n      --pb-alert-title: #4f1027;\n      --pb-danger-bg: #fff7f7;\n      --pb-danger-border: #f3b8b8;\n      --pb-danger-title: #8f1d1d;\n      --pb-danger-text: #9b4a4a;\n      --pb-edu-icon-bg: #f1f2f6;\n      --pb-edu-icon-text: #1c1f2b;\n      --pb-danger-button-bg: #c62828;\n      --pb-danger-button-hover-bg: #a91f1f;\n      --pb-status-idle: #8a8f9d;\n      --pb-status-loading: #395afc;\n      --pb-status-success: #22935c;\n      --pb-status-warning: #d78b14;\n      --pb-status-error: #d02d3d;\n    }\n\n    .power-browser-dark-v2 {\n      scrollbar-color: #5d6476 #202431;\n      --pb-text: #f4f5f7;\n      --pb-text-secondary: #d5d8e0;\n      --pb-text-muted: #aeb4c2;\n      --pb-text-accent: #ff9cbd;\n      --pb-text-accent-hover: #ffc1d5;\n      --pb-text-highlight: #fff;\n      --pb-text-control: #f4f5f7;\n      --pb-dialog-bg: #1f2330;\n      --pb-dialog-border: #494f60;\n      --pb-surface: #282d3b;\n      --pb-surface-muted: #343949;\n      --pb-surface-border: #404657;\n      --pb-surface-divider: #363b4b;\n      --pb-surface-hover: #343949;\n      --pb-highlight-bg: #343949;\n      --pb-field-bg: #202431;\n      --pb-field-border: #7a8196;\n      --pb-control-border: #565c6d;\n      --pb-border-hover: #737b91;\n      --pb-accent: #ff5c91;\n      --pb-focus-ring: #ff5c91;\n      --pb-switch-off: #7a8196;\n      --pb-switch-on: #e8457e;\n      --pb-nav-bg: #171a23;\n      --pb-nav-border: rgba(255, 255, 255, 0.14);\n      --pb-nav-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);\n      --pb-tooltip-bg: #2c3140;\n      --pb-tooltip-border: rgba(255, 255, 255, 0.16);\n      --pb-tooltip-shadow: 0 6px 16px rgba(0, 0, 0, 0.5);\n      --pb-menu-bg: #262a3a;\n      --pb-menu-border: #444a5b;\n      --pb-menu-shadow: 0 18px 40px rgba(0, 0, 0, 0.5);\n      --pb-menu-item-hover: #343949;\n      --pb-menu-disabled-text: #858b9b;\n      --pb-menu-tree-line: #5a6173;\n      --pb-search-bg: #242836;\n      --pb-search-border: #444a5b;\n      --pb-search-open-border: #8d5268;\n      --pb-backoffice-text: #fff;\n      --pb-sidebar-bg: #171a23;\n      --pb-sidebar-border: rgba(255, 255, 255, 0.08);\n      --pb-header-bg: #171a23;\n      --pb-chip-bg: #343949;\n      --pb-chip-text: #c8ccd6;\n      --pb-chip-info-bg: #24345e;\n      --pb-chip-info-text: #b8cbff;\n      --pb-chip-warn-bg: #4a3416;\n      --pb-chip-warn-text: #ffd59a;\n      --pb-chip-success-bg: #183d2a;\n      --pb-chip-success-text: #9be0b9;\n      --pb-chip-danger-bg: #4a1f24;\n      --pb-chip-danger-text: #ffc0c7;\n      --pb-segment-active-bg: #3a4052;\n      --pb-segment-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);\n      --pb-edu-icon-bg: #343949;\n      --pb-edu-icon-text: #f4f5f7;\n      --pb-settings-bg: #1f2330;\n      --pb-flash-rgb: 255, 92, 145;\n      --pb-badge-text: #d8c7ff;\n      --pb-badge-bg: #3b3155;\n      --pb-danger-bg: #421f25;\n      --pb-danger-border: #75404a;\n      --pb-danger-title: #ffccd3;\n      --pb-danger-text: #e7aab4;\n      --pb-alert-text: #ffc4d7;\n      --pb-alert-bg: #552134;\n      --pb-alert-border: #733047;\n      --pb-alert-title: #ffe4ed;\n    }\n\n    /* Betty Blocks theme: the graphite chrome becomes Betty blue. The\n       navigator bar, its handle and the settings sidebar carry the Betty\n       gradient, from pink through that blue to cyan, so their hover and\n       current states are white washes that work on every part of it. The\n       solid blue stays for what cannot take a gradient, such as rings. */\n    .power-browser-betty-theme-v2 {\n      --pb-brand-gradient: linear-gradient(\n        259deg,\n        #e9004c 0%,\n        #395afc 52%,\n        #11abd1 100%\n      );\n      --pb-text-highlight: #233fc4;\n      --pb-text-control: #29304a;\n      --pb-text-accent: #233fc4;\n      --pb-text-accent-hover: #1a2f99;\n      --pb-dialog-border: #7189ff;\n      --pb-dialog-shadow: 0 28px 90px rgba(57, 90, 252, 0.28);\n      --pb-highlight-bg: linear-gradient(\n        90deg,\n        rgba(233, 0, 76, 0.08),\n        rgba(57, 90, 252, 0.12),\n        rgba(17, 171, 209, 0.1)\n      );\n      --pb-surface-muted: #eef2ff;\n      --pb-surface-border: #dce2ff;\n      --pb-surface-divider: #e6ebff;\n      --pb-control-border: #bec9ff;\n      --pb-accent: #395afc;\n      --pb-focus-ring: #395afc;\n      --pb-primary-bg: #395afc;\n      --pb-primary-hover-bg: #2a45cf;\n      --pb-switch-on: #395afc;\n      --pb-nav-bg: #395afc;\n      --pb-nav-fill: var(--pb-brand-gradient);\n      --pb-nav-shadow: 0 12px 32px rgba(57, 90, 252, 0.3);\n      --pb-nav-text-muted: #fff;\n      --pb-nav-text-disabled: rgba(255, 255, 255, 0.56);\n      --pb-nav-item-hover: rgba(255, 255, 255, 0.16);\n      --pb-nav-item-active: rgba(255, 255, 255, 0.24);\n      --pb-nav-divider: rgba(255, 255, 255, 0.35);\n      --pb-nav-accent: #fff;\n      --pb-menu-bg: #fff;\n      --pb-menu-border: #cad3ff;\n      --pb-menu-shadow: 0 18px 40px rgba(57, 90, 252, 0.22);\n      --pb-menu-item-hover: #eef2ff;\n      --pb-menu-tree-line: #aebcff;\n      --pb-search-shadow: 0 26px 80px rgba(57, 90, 252, 0.25);\n      --pb-backoffice-text: #000;\n      --pb-chip-bg: #eef2ff;\n      --pb-edu-icon-text: #314fcf;\n      --pb-edu-icon-bg: #e8edff;\n      --pb-settings-bg: #f3f6ff;\n      --pb-settings-shadow: 0 32px 100px rgba(42, 61, 160, 0.32);\n      --pb-flash-rgb: 57, 90, 252;\n      --pb-sidebar-bg: #395afc;\n      --pb-sidebar-fill: var(--pb-brand-gradient);\n      --pb-sidebar-text: #fff;\n      --pb-sidebar-muted: #f2f4ff;\n      --pb-sidebar-hover: rgba(255, 255, 255, 0.16);\n      --pb-sidebar-highlight: rgba(255, 255, 255, 0.24);\n      --pb-sidebar-field: rgba(255, 255, 255, 0.16);\n      --pb-sidebar-outline: rgba(255, 255, 255, 0.6);\n      --pb-brand-mark-bg: #e9004c;\n      --pb-header-bg: #395afc;\n      --pb-header-text: #fff;\n      --pb-header-chip-bg: #2a45cf;\n      --pb-header-hover: #3350e8;\n    }\n\n    .power-browser-navigation-handle-v2:focus-visible,\n    .power-browser-settings-feedback-v2:focus-visible,\n    :is(\n        .power-browser-settings-dialog-v2,\n        .power-browser-model-search-dialog-v2,\n        .power-browser-artifact-dialog-v2,\n        .power-browser-command-dialog-v2,\n        .power-browser-education-dialog-v2\n      )\n      :is(button, a, input, select, textarea):focus-visible {\n      outline: 2px solid var(--pb-focus-ring, #d10045);\n      outline-offset: 2px;\n    }\n\n    :is(\n        .power-browser-settings-dialog-v2,\n        .power-browser-model-search-dialog-v2,\n        .power-browser-artifact-dialog-v2,\n        .power-browser-command-dialog-v2,\n        .power-browser-education-dialog-v2\n      )\n      :is(button, a, input, select, textarea) {\n      transition:\n        color 140ms ease,\n        background-color 140ms ease,\n        border-color 140ms ease,\n        box-shadow 140ms ease;\n    }\n\n    :is(\n        .power-browser-settings-dialog-v2,\n        .power-browser-model-search-dialog-v2,\n        .power-browser-artifact-dialog-v2,\n        .power-browser-command-dialog-v2,\n        .power-browser-education-dialog-v2\n      )\n      :is(button, input, select, textarea):disabled {\n      opacity: 0.62;\n    }\n\n    .power-browser-dark-v2 ::-webkit-scrollbar {\n      width: 10px;\n      height: 10px;\n    }\n\n    .power-browser-dark-v2 ::-webkit-scrollbar-track {\n      background: #202431;\n    }\n\n    .power-browser-dark-v2 ::-webkit-scrollbar-thumb {\n      background: #5d6476;\n      border: 2px solid #202431;\n      border-radius: 999px;\n    }\n\n    .power-browser-dark-v2 ::-webkit-scrollbar-thumb:hover {\n      background: #737b91;\n    }\n\n    .power-browser-shift-hidden-v2 {\n      visibility: hidden !important;\n      pointer-events: none !important;\n    }\n\n    .power-browser-b5-highlighting-v2 .pane .body .action_diagram .event.active .symbol {\n      box-shadow: 0 0 15px 2px rgba(255, 126, 117, 1);\n    }\n\n    .power-browser-b5-password-v2 {\n      filter: blur(3px);\n      transition: filter 0.25s ease;\n    }\n\n    .power-browser-b5-password-v2:hover,\n    .power-browser-b5-password-v2:focus {\n      filter: blur(0);\n    }\n\n    :is(\n        .power-browser-dark-v2,\n        .power-browser-betty-theme-v2\n      )\n      .power-browser-artifact-entry-v2:is(:hover, .active) {\n      color: var(--pb-text-highlight);\n      background: var(--pb-highlight-bg);\n    }\n\n    .power-browser-betty-theme-v2\n      .power-browser-model-search-backoffice-v2:hover {\n      background: var(--pb-highlight-bg);\n    }\n\n    @media (max-width: 720px) {\n      .power-browser-settings-dialog-v2[data-dialog-size],\n      .power-browser-settings-dialog-v2.open {\n        grid-template-columns: minmax(0, 1fr);\n        grid-template-rows: auto minmax(0, 1fr);\n      }\n\n      .power-browser-settings-sidebar-v2 {\n        gap: 10px;\n        padding: 12px;\n        border-right: 0;\n        border-bottom: 1px solid var(--pb-sidebar-border);\n      }\n\n      .power-browser-settings-brand-v2 {\n        display: none;\n      }\n\n      .power-browser-settings-tabs-v2 {\n        flex: none;\n        flex-direction: row;\n        overflow-x: auto;\n        overflow-y: hidden;\n        touch-action: pan-x;\n      }\n\n      .power-browser-settings-tab-v2 {\n        white-space: nowrap;\n      }\n\n      .power-browser-settings-header-v2 {\n        padding: 16px 68px 12px 20px;\n      }\n\n      .power-browser-settings-close-v2 {\n        top: 16px;\n        right: 12px;\n      }\n\n      .power-browser-settings-sections-v2,\n      .power-browser-settings-alert-v2,\n      .power-browser-settings-footer-v2 {\n        padding-right: 20px;\n        padding-left: 20px;\n      }\n\n      .power-browser-settings-content-v2 {\n        padding: 16px 20px 20px;\n      }\n\n      .power-browser-education-header-v2 {\n        padding: 16px 16px 20px 20px;\n      }\n\n      .power-browser-education-body-v2 {\n        grid-template-columns: minmax(0, 1fr);\n        padding: 20px;\n      }\n\n      .power-browser-education-footer-v2 {\n        padding: 12px 20px 16px;\n      }\n    }\n\n    @media (prefers-reduced-motion: reduce) {\n      .power-browser-navigation-auto-hide-v2,\n      .power-browser-navigation-handle-v2 svg {\n        transition-duration: 0.01ms !important;\n      }\n\n      :is(\n          .power-browser-settings-dialog-v2,\n          .power-browser-model-search-dialog-v2,\n          .power-browser-artifact-dialog-v2,\n          .power-browser-command-dialog-v2,\n          .power-browser-education-dialog-v2,\n          .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b\n        )\n        *,\n      :is(\n          .power-browser-settings-dialog-v2,\n          .power-browser-model-search-dialog-v2,\n          .power-browser-artifact-dialog-v2,\n          .power-browser-command-dialog-v2,\n          .power-browser-education-dialog-v2,\n          .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b\n        )\n        *::before,\n      :is(\n          .power-browser-settings-dialog-v2,\n          .power-browser-model-search-dialog-v2,\n          .power-browser-artifact-dialog-v2,\n          .power-browser-command-dialog-v2,\n          .power-browser-education-dialog-v2,\n          .nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b\n        )\n        *::after {\n        scroll-behavior: auto !important;\n        animation-duration: 0.01ms !important;\n        animation-iteration-count: 1 !important;\n        transition-duration: 0.01ms !important;\n      }\n    }\n\n    /* Next-gen action-step history controls and dialogs */\n    .power-browser-action-history-minimap {\n      overflow: visible !important;\n    }\n\n    .power-browser-action-history-controls {\n      position: absolute;\n      top: calc(100% + 8px);\n      right: 0;\n      z-index: 25;\n      display: flex;\n      gap: 2px;\n      padding: 3px;\n      border: 1px solid #e5e7eb;\n      border-radius: 6px;\n      background: #fff;\n      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.14);\n    }\n\n    .power-browser-action-history-controls button {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      width: 28px;\n      height: 28px;\n      padding: 0;\n      border: 0;\n      border-radius: 4px;\n      background: transparent;\n      cursor: pointer;\n      opacity: 0.8;\n    }\n\n    .power-browser-action-history-controls button:hover:not(:disabled),\n    .power-browser-action-history-controls button:focus-visible:not(:disabled) {\n      background: #f3f4f6;\n      opacity: 1;\n      outline: none;\n    }\n\n    .power-browser-action-history-controls button:disabled {\n      cursor: not-allowed;\n      opacity: 0.3;\n    }\n\n    .power-browser-action-history-controls svg {\n      width: 14px;\n      height: 14px;\n      fill: #374151;\n    }\n\n    .power-browser-action-history-overlay {\n      position: fixed;\n      inset: 0;\n      z-index: 2147483004;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      padding: 24px;\n      background: rgba(15, 23, 42, 0.4);\n    }\n\n    .power-browser-action-history-overlay[aria-hidden=\"true\"] {\n      display: none;\n    }\n\n    .power-browser-action-history-dialog {\n      display: flex;\n      flex-direction: column;\n      width: min(620px, calc(100vw - 48px));\n      max-height: min(720px, calc(100vh - 48px));\n      padding: 20px;\n      border: 1px solid #e5e7eb;\n      border-radius: 10px;\n      background: #fff;\n      box-shadow: 0 20px 50px rgba(15, 23, 42, 0.24);\n      color: #111827;\n    }\n\n    .power-browser-action-history-dialog > header {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 16px;\n    }\n\n    .power-browser-action-history-dialog h2 {\n      margin: 0;\n      font-size: 18px;\n      font-weight: 600;\n    }\n\n    .power-browser-action-history-dialog > header button {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      width: 30px;\n      height: 30px;\n      padding: 0;\n      border: 0;\n      border-radius: 5px;\n      background: transparent;\n      color: #4b5563;\n      font-size: 24px;\n      line-height: 1;\n      cursor: pointer;\n    }\n\n    .power-browser-action-history-dialog > header button:hover {\n      background: #f3f4f6;\n      color: #111827;\n    }\n\n    .power-browser-action-history-dialog > p {\n      margin: 8px 0 16px;\n      color: #6b7280;\n      font-size: 13px;\n    }\n\n    .power-browser-action-history-list {\n      display: flex;\n      flex-direction: column;\n      gap: 8px;\n      min-height: 0;\n      overflow: auto;\n    }\n\n    .power-browser-action-history-row {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 16px;\n      padding: 11px 12px;\n      border: 1px solid #e5e7eb;\n      border-radius: 7px;\n      background: #fff;\n    }\n\n    .power-browser-action-history-copy {\n      display: flex;\n      flex-direction: column;\n      min-width: 0;\n      gap: 3px;\n    }\n\n    .power-browser-action-history-copy strong {\n      overflow: hidden;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n      font-size: 13px;\n      font-weight: 600;\n    }\n\n    .power-browser-action-history-copy span {\n      color: #6b7280;\n      font-size: 12px;\n    }\n\n    .power-browser-action-history-row > button {\n      flex: 0 0 auto;\n      padding: 6px 10px;\n      border: 1px solid #d1d5db;\n      border-radius: 5px;\n      background: #fff;\n      color: #374151;\n      font-size: 12px;\n      font-weight: 600;\n      cursor: pointer;\n    }\n\n    .power-browser-action-history-row > button:hover:not(:disabled) {\n      border-color: #9ca3af;\n      background: #f9fafb;\n    }\n\n    .power-browser-action-history-row > button:disabled {\n      cursor: not-allowed;\n      opacity: 0.4;\n    }\n\n    .power-browser-action-history-empty {\n      padding: 28px 12px;\n      text-align: center !important;\n      color: #6b7280 !important;\n    }\n\n    .power-browser-action-version-save {\n      display: flex;\n      gap: 8px;\n      margin: 0 0 16px;\n    }\n\n    .power-browser-action-version-save input {\n      min-width: 0;\n      flex: 1;\n      padding: 8px 10px;\n      border: 1px solid #d1d5db;\n      border-radius: 6px;\n      color: #111827;\n      font-size: 13px;\n      outline: none;\n    }\n\n    .power-browser-action-version-save input:focus {\n      border-color: #6366f1;\n      box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);\n    }\n\n    .power-browser-action-version-save button,\n    .power-browser-action-version-actions button {\n      padding: 7px 11px;\n      border: 1px solid #d1d5db;\n      border-radius: 5px;\n      background: #fff;\n      color: #374151;\n      font-size: 12px;\n      font-weight: 600;\n      cursor: pointer;\n    }\n\n    .power-browser-action-version-save button {\n      border-color: #4f46e5;\n      background: #4f46e5;\n      color: #fff;\n    }\n\n    .power-browser-action-version-save button:hover:not(:disabled) {\n      background: #4338ca;\n    }\n\n    .power-browser-action-version-actions {\n      display: flex;\n      flex: 0 0 auto;\n      gap: 6px;\n    }\n\n    .power-browser-action-version-actions button:hover:not(:disabled) {\n      border-color: #9ca3af;\n      background: #f9fafb;\n    }\n\n    .power-browser-action-version-actions button:last-child {\n      color: #dc2626;\n    }\n\n    .power-browser-action-version-save button:disabled,\n    .power-browser-action-version-actions button:disabled {\n      cursor: not-allowed;\n      opacity: 0.45;\n    }\n\n    /* Next-gen paste buttons on canvas edges */\n    .power-browser-action-step-edge-paste {\n      display: none;\n      overflow: visible;\n      pointer-events: none;\n    }\n\n    html.power-browser-action-step-edge-paste-shortcut-active\n      .power-browser-action-step-edge-paste {\n      display: block;\n      pointer-events: all;\n    }\n\n    .react-flow__edge:not(.inactive) > .power-browser-action-step-edge-paste,\n    .react-flow__edge:has(circle.scale-100)\n      > .power-browser-action-step-edge-paste {\n      display: none;\n      pointer-events: none;\n    }\n\n    .power-browser-action-step-edge-paste > div {\n      display: flex;\n      width: 32px;\n      height: 32px;\n      align-items: center;\n      justify-content: center;\n      transform-origin: center;\n    }\n\n    .power-browser-action-step-edge-paste > div.is-new {\n      animation: power-browser-edge-paste-in 0.18s ease-out;\n    }\n\n    .power-browser-action-step-edge-paste button {\n      display: flex;\n      width: 26px;\n      height: 26px;\n      align-items: center;\n      justify-content: center;\n      padding: 0;\n      border: 2px dashed #5597ed;\n      border-radius: 999px;\n      background: #fff;\n      box-shadow: 0 2px 7px rgba(15, 23, 42, 0.18);\n      cursor: pointer;\n      transition:\n        transform 0.15s,\n        background 0.15s,\n        border-color 0.15s;\n    }\n\n    .power-browser-action-step-edge-paste button:hover,\n    .power-browser-action-step-edge-paste button:focus-visible {\n      transform: scale(1.12);\n      background: #eff6ff;\n      border-color: #2563eb;\n      outline: none;\n    }\n\n    .power-browser-action-step-edge-paste button:disabled {\n      cursor: wait;\n      opacity: 0.55;\n    }\n\n    .power-browser-action-step-edge-paste button.is-loading {\n      background: #f3f4f6;\n      border-color: #9ca3af;\n    }\n\n    .power-browser-action-step-edge-paste svg {\n      width: 12px;\n      height: 12px;\n      fill: #2563eb;\n    }\n\n    .power-browser-action-step-edge-paste button.is-loading svg {\n      fill: #9ca3af;\n    }\n\n    @keyframes power-browser-edge-paste-in {\n      from {\n        opacity: 0;\n        transform: scale(0.65);\n      }\n      to {\n        opacity: 1;\n        transform: scale(1);\n      }\n    }\n\n    /* Runtime inspector: a component's outline, its hover card and the side\n       panel. The page keeps every pointer event except the panel's. */\n    .power-browser-inspector-v2 {\n      position: fixed;\n      inset: 0;\n      z-index: 2147483000;\n      pointer-events: none;\n      font: 400 13px/1.4 var(--pb-font-sans);\n      letter-spacing: normal;\n      text-align: left;\n      text-transform: none;\n    }\n\n    .power-browser-inspector-v2 *,\n    .power-browser-inspector-v2 *::before,\n    .power-browser-inspector-v2 *::after {\n      box-sizing: border-box;\n    }\n\n    .power-browser-inspector-v2 [hidden] {\n      display: none !important;\n    }\n\n    .power-browser-inspector-v2 :is(h2, h3, p, dl, dd, table) {\n      margin: 0;\n      padding: 0;\n    }\n\n    .power-browser-inspector-v2 code {\n      padding: 0;\n      color: inherit;\n      background: none;\n      font-family: var(--pb-font-mono);\n    }\n\n    .power-browser-inspector-v2 button {\n      margin: 0;\n      font: inherit;\n      letter-spacing: inherit;\n      text-transform: none;\n      cursor: pointer;\n    }\n\n    .power-browser-inspector-v2 button:disabled {\n      cursor: default;\n      opacity: 0.5;\n    }\n\n    .power-browser-inspector-v2 button:focus-visible {\n      outline: 2px solid var(--pb-sidebar-text-strong);\n      outline-offset: 2px;\n    }\n\n    .dropdown-1aaab757-b16d-413a-9499-a72197bb1732\n      .power-browser-nav-item-v2[aria-pressed=\"true\"] {\n      color: var(--pb-nav-text);\n      background: var(--pb-nav-item-active);\n    }\n\n    .power-browser-inspector-outline-v2 {\n      position: fixed;\n      background: color-mix(in srgb, var(--pb-primary-bg) 6%, transparent);\n      border: 2px solid var(--pb-primary-bg);\n      border-radius: 2px;\n    }\n\n    .power-browser-inspector-tag-v2 {\n      position: absolute;\n      bottom: 100%;\n      left: -2px;\n      padding: 0 8px;\n      color: var(--pb-primary-text);\n      background: var(--pb-primary-bg);\n      border-radius: 6px 6px 0 0;\n      font-size: 11px;\n      font-weight: 600;\n      line-height: 22px;\n      white-space: nowrap;\n    }\n\n    .power-browser-inspector-tag-v2.inside {\n      top: -2px;\n      bottom: auto;\n      border-radius: 0 0 6px;\n    }\n\n    .power-browser-inspector-card-v2 {\n      position: fixed;\n      display: flex;\n      flex-direction: column;\n      gap: 8px;\n      width: 336px;\n      max-width: calc(100vw - 16px);\n      padding: 12px 14px;\n      color: var(--pb-text);\n      background: var(--pb-menu-bg);\n      border: 1px solid var(--pb-menu-border);\n      border-radius: 12px;\n      box-shadow: var(--pb-menu-shadow);\n    }\n\n    .power-browser-inspector-card-title-v2 {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      font-size: 15px;\n    }\n\n    .power-browser-inspector-card-chip-v2 {\n      flex: none;\n      padding: 2px 8px;\n      color: var(--pb-chip-text);\n      background: var(--pb-chip-bg);\n      border-radius: 999px;\n      font-size: 11px;\n      font-weight: 600;\n    }\n\n    .power-browser-inspector-card-line-v2 {\n      overflow-wrap: anywhere;\n      color: var(--pb-text-muted);\n      font-size: 12px;\n    }\n\n    .power-browser-inspector-card-line-v2 code {\n      color: var(--pb-text);\n      font-weight: 600;\n    }\n\n    .power-browser-inspector-panel-v2 {\n      position: absolute;\n      top: 0;\n      right: 0;\n      bottom: 0;\n      display: flex;\n      flex-direction: column;\n      width: 380px;\n      max-width: 100vw;\n      color: var(--pb-sidebar-text);\n      background: var(--pb-sidebar-fill, var(--pb-sidebar-bg));\n      border-left: 1px solid var(--pb-sidebar-border);\n      box-shadow: -12px 0 32px rgba(20, 24, 35, 0.18);\n      pointer-events: auto;\n    }\n\n    .power-browser-inspector-panel-v2.left {\n      right: auto;\n      left: 0;\n      border-right: 1px solid var(--pb-sidebar-border);\n      border-left: 0;\n      box-shadow: 12px 0 32px rgba(20, 24, 35, 0.18);\n    }\n\n    .power-browser-inspector-header-v2 {\n      display: flex;\n      flex: none;\n      flex-direction: column;\n      gap: 6px;\n      padding: 12px 20px 16px;\n    }\n\n    .power-browser-inspector-eyebrow-v2,\n    .power-browser-inspector-label-v2 {\n      color: var(--pb-sidebar-muted);\n      font-size: 11px;\n      font-weight: 600;\n      letter-spacing: 0.08em;\n      text-transform: uppercase;\n    }\n\n    .power-browser-inspector-eyebrow-v2 {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n    }\n\n    .power-browser-inspector-label-v2 {\n      margin-bottom: 8px !important;\n    }\n\n    .power-browser-inspector-close-v2 {\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      width: 44px;\n      height: 44px;\n      margin-right: -12px !important;\n      padding: 0;\n      color: var(--pb-sidebar-muted);\n      background: transparent;\n      border: 0;\n      border-radius: 8px;\n    }\n\n    .power-browser-inspector-close-v2:hover {\n      color: var(--pb-sidebar-text-strong);\n      background: var(--pb-sidebar-hover);\n    }\n\n    .power-browser-inspector-v2 button svg {\n      flex: none;\n      width: 16px;\n      height: 16px;\n    }\n\n    .power-browser-inspector-v2 button svg:not(.power-browser-stroke-icon-v2) {\n      fill: currentColor;\n    }\n\n    .power-browser-inspector-title-v2 {\n      overflow-wrap: anywhere;\n      color: var(--pb-sidebar-text-strong);\n      font-size: 22px;\n      font-weight: 600;\n      line-height: 1.25;\n    }\n\n    .power-browser-inspector-id-v2 {\n      overflow-wrap: anywhere;\n      color: var(--pb-sidebar-muted) !important;\n      font-size: 12px;\n    }\n\n    .power-browser-inspector-actions-v2 {\n      display: flex;\n      gap: 8px;\n    }\n\n    .power-browser-inspector-header-v2 .power-browser-inspector-actions-v2 {\n      margin-top: 10px;\n    }\n\n    .power-browser-inspector-button-v2 {\n      display: inline-flex;\n      flex: 1;\n      align-items: center;\n      justify-content: center;\n      gap: 8px;\n      min-height: 44px;\n      padding: 0 14px;\n      color: var(--pb-sidebar-text-strong);\n      background: var(--pb-sidebar-field);\n      border: 1px solid var(--pb-sidebar-outline);\n      border-radius: 8px;\n      font-size: 13px !important;\n      font-weight: 600 !important;\n    }\n\n    .power-browser-inspector-button-v2:hover:not(:disabled) {\n      background: var(--pb-sidebar-highlight);\n    }\n\n    .power-browser-inspector-primary-v2 {\n      flex: 2;\n      color: var(--pb-primary-text);\n      background: var(--pb-primary-bg);\n      border-color: transparent;\n    }\n\n    .power-browser-inspector-primary-v2:hover:not(:disabled) {\n      background: var(--pb-primary-hover-bg);\n    }\n\n    /* The Betty theme's panel is its blue gradient, so the main button turns\n       white there. */\n    .power-browser-betty-theme-v2 .power-browser-inspector-primary-v2,\n    .power-browser-betty-theme-v2\n      .power-browser-inspector-primary-v2:hover:not(:disabled) {\n      color: #1d3fa8;\n      background: #fff;\n    }\n\n    .power-browser-inspector-tabs-v2 {\n      display: flex;\n      flex: none;\n      padding: 0 20px;\n      border-bottom: 1px solid var(--pb-sidebar-outline);\n    }\n\n    .power-browser-inspector-tab-v2 {\n      flex: 1;\n      min-height: 44px;\n      padding: 0;\n      color: var(--pb-sidebar-muted);\n      background: transparent;\n      border: 0;\n      border-bottom: 2px solid transparent;\n      font-size: 13px !important;\n      font-weight: 600 !important;\n    }\n\n    .power-browser-inspector-tab-v2:hover,\n    .power-browser-inspector-tab-v2[aria-selected=\"true\"] {\n      color: var(--pb-sidebar-text-strong);\n    }\n\n    .power-browser-inspector-tab-v2[aria-selected=\"true\"] {\n      border-bottom-color: var(--pb-sidebar-text-strong);\n    }\n\n    .power-browser-inspector-body-v2 {\n      display: flex;\n      flex: 1;\n      flex-direction: column;\n      gap: 22px;\n      min-height: 0;\n      padding: 18px 20px 20px;\n      overflow-y: auto;\n    }\n\n    .power-browser-inspector-note-v2,\n    .power-browser-inspector-hint-v2 {\n      color: var(--pb-sidebar-muted);\n      font-size: 12px;\n      line-height: 1.5;\n    }\n\n    .power-browser-inspector-hint-v2 {\n      flex: none;\n      padding: 12px 20px !important;\n      border-top: 1px solid var(--pb-sidebar-outline);\n    }\n\n    .power-browser-inspector-parents-v2,\n    .power-browser-inspector-queries-v2 {\n      display: flex;\n      flex-direction: column;\n      gap: 2px;\n    }\n\n    .power-browser-inspector-queries-v2 {\n      gap: 6px;\n    }\n\n    .power-browser-inspector-parents-v2 .power-browser-inspector-note-v2 {\n      padding: 0 10px 4px;\n    }\n\n    .power-browser-inspector-parent-v2,\n    .power-browser-inspector-query-v2 {\n      width: 100%;\n      color: var(--pb-sidebar-text);\n      background: transparent;\n      border: 1px solid transparent;\n      border-radius: 8px;\n      text-align: left;\n    }\n\n    .power-browser-inspector-parent-v2 {\n      min-height: 36px;\n      padding: 0 10px;\n      font-size: 13px !important;\n    }\n\n    .power-browser-inspector-query-v2 {\n      display: flex;\n      flex-direction: column;\n      justify-content: center;\n      gap: 3px;\n      min-height: 54px;\n      padding: 8px 12px;\n      background: var(--pb-sidebar-field);\n      font-size: 12px !important;\n    }\n\n    .power-browser-inspector-query-v2 code {\n      overflow-wrap: anywhere;\n      color: var(--pb-sidebar-text-strong);\n      font-size: 13px;\n      font-weight: 600;\n    }\n\n    .power-browser-inspector-query-v2 span {\n      color: var(--pb-sidebar-muted);\n    }\n\n    .power-browser-inspector-parent-v2:hover,\n    .power-browser-inspector-query-v2:hover {\n      background: var(--pb-sidebar-hover);\n    }\n\n    .power-browser-inspector-parent-v2[aria-current=\"true\"],\n    .power-browser-inspector-query-v2[aria-pressed=\"true\"] {\n      color: var(--pb-sidebar-text-strong);\n      background: var(--pb-sidebar-highlight);\n      font-weight: 600 !important;\n    }\n\n    .power-browser-inspector-query-v2[aria-pressed=\"true\"] {\n      border-color: var(--pb-sidebar-outline);\n    }\n\n    .power-browser-inspector-list-v2 > div {\n      display: flex;\n      align-items: baseline;\n      justify-content: space-between;\n      gap: 12px;\n      padding: 9px 0;\n      border-bottom: 1px solid var(--pb-sidebar-hover);\n    }\n\n    .power-browser-inspector-list-v2 dt {\n      flex: none;\n      max-width: 50%;\n      overflow-wrap: anywhere;\n      color: var(--pb-sidebar-muted);\n      font: 400 12px/1.4 var(--pb-font-mono);\n    }\n\n    .power-browser-inspector-list-v2 dd {\n      overflow-wrap: anywhere;\n      color: var(--pb-sidebar-text-strong);\n      text-align: right;\n    }\n\n    .power-browser-inspector-table-v2 :is(th, td) {\n      overflow: hidden;\n      color: var(--pb-sidebar-text-strong);\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n\n    .power-browser-inspector-table-v2 {\n      width: 100%;\n      table-layout: fixed;\n      background: var(--pb-sidebar-field);\n      border-collapse: separate;\n      border-spacing: 0;\n      border-radius: 8px;\n    }\n\n    .power-browser-inspector-table-v2 :is(th, td) {\n      height: 34px;\n      padding: 0 10px;\n      background: none;\n      border: 0;\n      border-bottom: 1px solid var(--pb-sidebar-hover);\n      font: 400 12px/1.4 var(--pb-font-mono);\n      text-align: left;\n    }\n\n    .power-browser-inspector-table-v2 th {\n      color: var(--pb-sidebar-muted);\n      font-weight: 600;\n    }\n\n    .power-browser-inspector-table-v2 tbody tr:last-child td {\n      border-bottom: 0;\n    }\n");
/*
  Credits:
  PageUI remove uneditable layer: Sven Truschel
  Hotfix mode: Hacker
  Navigator bar & everything else: Enrique Bos

  If you want to updated it...
  Ensure CSS has a UUID to avoid conflicts
  Use jsdoc style function documentation for better readability

  HTML tag uses (To avoid conflicts)
  h1 -> header-1
  h2 -> header-2
  h3 -> header-3
  h4 -> header-4
  h5 -> header-5
  h6 -> header-6
  span -> spandoek
  div -> divider
  br -> breakline
*/

(async function () {
  "use strict";

  const {
    auditArtifact,
    buildArtifactSearchEntries,
    createApplicationContext,
    createArtifactSnapshot,
    createAuthStateMachine,
    createDiagnosticTimeline,
    createFeatureRegistry,
    createLogger,
    createRuntimeNameLookup,
    csvCell: powerBrowserCsvCell,
    describeRuntimeOptionValue,
    diffArtifactSnapshots,
    getArtifactRelationships,
    getQuickSwitcherViewCachePolicy,
    hasApplicationOverride,
    QUICK_SWITCHER_RESULT_TYPES,
    emptyJsonLeafValues,
    findCurrentNavigatorDestination,
    findRuntimeBoundProperty,
    getDockDividerGroups,
    isQuickSwitcherResultPreferences,
    isAuthenticationError: isPowerBrowserAuthenticationError,
    isQuickSwitcherViewCacheFresh,
    isVersionNewer,
    layoutSandboxMenu,
    listRuntimeInteractions,
    listRuntimeQueries,
    normalizeQuickSwitcherResultPreferences,
    normalizeUrlWithoutQuery,
    normalizeEndpoints,
    readRuntimeRecords,
    redactDiagnosticValue,
    RELEASE_NOTES,
    removeApplicationOverride,
    removeApplicationProfile,
    resolveEditableSetting,
    resolveEffectiveSetting,
    searchArtifactEntries,
    selectors: PowerBrowserSelectors,
    setApplicationOverride,
  } = globalThis.PowerBrowserCore;
  const logger = createLogger("runtime");
  const diagnosticTimeline = createDiagnosticTimeline();
  const applicationAuthState = createAuthStateMachine({
    onTransition(snapshot) {
      diagnosticTimeline.add({
        source: "authentication",
        status: snapshot.status,
        message: snapshot.message,
      });
      if (activePowerBrowserNavigator) {
        renderApplicationSwitcherStatus(
          activePowerBrowserNavigator,
          snapshot,
        );
      }
      renderOpenSettingsInfoTab();
    },
  });

  if (location.hostname === "my.bettyblocks.com") {
    return;
  }

  const pageWindow = globalThis.unsafeWindow || window;
  const NEXTGEN_RUNTIME_BRIDGE_KEY = "__POWER_BROWSER_NEXTGEN_RUNTIME__";

  function installNextgenRuntimeBridge() {
    const bridge =
      pageWindow[NEXTGEN_RUNTIME_BRIDGE_KEY] ||
      (pageWindow[NEXTGEN_RUNTIME_BRIDGE_KEY] = {
        apolloClients: [],
        reduxStores: [],
        actionMutationHooks: [],
        graphqlResponseHooks: [],
        suppressActionHistory: 0,
      });
    bridge.actionMutationHooks ||= [];
    bridge.graphqlResponseHooks ||= [];
    bridge.suppressActionHistory ||= 0;
    bridge.apolloActionHistoryDepth ||= 0;
    const getActionMutationDetails = (mutation, variables = {}) => {
      const operation = mutation?.definitions?.find(
        (definition) => definition?.kind === "OperationDefinition",
      );
      if (operation?.operation !== "mutation") return null;
      const fieldNames = new Set(
        (operation.selectionSet?.selections || []).map(
          (selection) => selection?.name?.value,
        ),
      );
      const mutationType = fieldNames.has("createActionStep")
        ? "create"
        : fieldNames.has("updateActionStep")
          ? "update"
          : fieldNames.has("deleteActionStep")
            ? "delete"
            : null;
      return mutationType
        ? {
            mutationType,
            operationName: operation.name?.value || "",
            query: "",
            variables,
          }
        : null;
    };
    const runActionMutationHooks = async (
      phase,
      details,
      captures = [],
      hooks = bridge.actionMutationHooks || [],
    ) =>
      Promise.all(
        hooks.map(async (hook, index) => {
          try {
            return phase === "before"
              ? await hook.before?.(details)
              : await hook.after?.(details, captures[index]);
          } catch (error) {
            console.error(
              `[Power Browser] Unable to capture action history ${phase} mutation.`,
              error,
            );
            return null;
          }
        }),
      );
    const runGraphqlResponseHooks = async (payload, result) =>
      Promise.all(
        (bridge.graphqlResponseHooks || []).map(async (hook) => {
          try {
            await hook({ payload, result });
          } catch (error) {
            console.error(
              "[Power Browser] Unable to process a GraphQL response hook.",
              error,
            );
          }
        }),
      );
    const hookApolloClient = (client) => {
      if (
        typeof client?.mutate !== "function" ||
        client.mutate.powerBrowserActionHistoryBridge
      ) {
        return;
      }
      const originalMutate = client.mutate;
      async function powerBrowserApolloMutate(options) {
        const details = getActionMutationDetails(
          options?.mutation,
          options?.variables || {},
        );
        if (
          !details ||
          bridge.suppressActionHistory > 0 ||
          !bridge.actionMutationHooks.length
        ) {
          return Reflect.apply(originalMutate, this, [options]);
        }
        const captures = await runActionMutationHooks("before", details);
        bridge.apolloActionHistoryDepth += 1;
        try {
          const result = await Reflect.apply(originalMutate, this, [options]);
          if (!result?.errors?.length) {
            await runActionMutationHooks("after", details, captures);
          }
          return result;
        } finally {
          bridge.apolloActionHistoryDepth = Math.max(
            0,
            bridge.apolloActionHistoryDepth - 1,
          );
        }
      }
      powerBrowserApolloMutate.powerBrowserActionHistoryBridge = true;
      powerBrowserApolloMutate.powerBrowserOriginal = originalMutate;
      client.mutate = powerBrowserApolloMutate;
      bridge.apolloHistoryHookCount =
        (bridge.apolloHistoryHookCount || 0) + 1;
      if (bridge.apolloHistoryHookCount === 1) {
        console.info(
          "[Power Browser] Action history Apollo mutation hook installed.",
        );
      } else {
        console.debug(
          "[Power Browser] Additional Apollo client connected to action history.",
          { clientCount: bridge.apolloHistoryHookCount },
        );
      }
    };
    const captureProviderProps = (props) => {
      const client = props?.client;
      if (
        client?.cache &&
        typeof client.refetchQueries === "function" &&
        !bridge.apolloClients.includes(client)
      ) {
        bridge.apolloClients.push(client);
      }
      hookApolloClient(client);
      const store = props?.store;
      if (
        typeof store?.dispatch === "function" &&
        typeof store?.getState === "function" &&
        !bridge.reduxStores.includes(store)
      ) {
        try {
          if ("action" in (store.getState() || {})) {
            bridge.reduxStores.push(store);
          }
        } catch {
          // Ignore provider stores that are not ready yet.
        }
      }
    };
    const hookReact = () => {
      const react = pageWindow.React;
      if (
        typeof react?.createElement !== "function" ||
        react.createElement.powerBrowserRuntimeBridge
      ) {
        return Boolean(react?.createElement?.powerBrowserRuntimeBridge);
      }
      const originalCreateElement = react.createElement;
      function powerBrowserCreateElement(type, props, ...children) {
        captureProviderProps(props);
        return Reflect.apply(originalCreateElement, this, [
          type,
          props,
          ...children,
        ]);
      }
      powerBrowserCreateElement.powerBrowserRuntimeBridge = true;
      powerBrowserCreateElement.powerBrowserOriginal = originalCreateElement;
      react.createElement = powerBrowserCreateElement;
      return true;
    };
    const hookFetch = () => {
      const currentFetch = pageWindow.fetch;
      if (
        typeof currentFetch !== "function" ||
        currentFetch.powerBrowserActionHistoryBridge
      ) {
        return;
      }
      const originalFetch = currentFetch;
      async function powerBrowserFetch(input, init) {
        const hooks = bridge.actionMutationHooks || [];
        const responseHooks = bridge.graphqlResponseHooks || [];
        const url =
          typeof input === "string" || input instanceof URL
            ? String(input)
            : input?.url || "";
        if (
          !url.includes("/api/meta/graphql") ||
          (!hooks.length && !responseHooks.length)
        ) {
          return Reflect.apply(originalFetch, this, [input, init]);
        }
        let payload = null;
        try {
          const body =
            typeof init?.body === "string"
              ? init.body
              : typeof input?.clone === "function"
                ? await input.clone().text()
                : "";
          payload = body ? JSON.parse(body) : null;
        } catch {
          // Non-JSON GraphQL traffic is not part of action-step history.
        }
        const query = payload?.query || "";
        const mutationType = query.includes("createActionStep(input:")
          ? "create"
          : query.includes("updateActionStep(input:")
            ? "update"
            : query.includes("deleteActionStep(input:")
              ? "delete"
              : null;
        const details = mutationType
          ? {
              mutationType,
              operationName: payload.operationName || "",
              query,
              variables: payload.variables || {},
            }
          : null;
        const captures =
          details &&
          bridge.suppressActionHistory === 0 &&
          bridge.apolloActionHistoryDepth === 0
            ? await runActionMutationHooks("before", details, [], hooks)
            : null;
        const response = await Reflect.apply(originalFetch, this, [input, init]);
        let succeeded = response.ok;
        let result = null;
        try {
          result = await response.clone().json();
          succeeded = succeeded && !result.errors?.length;
        } catch {
          // Preserve the HTTP success result when the response is not JSON.
        }
        if (succeeded && captures) {
          await runActionMutationHooks("after", details, captures, hooks);
        }
        if (succeeded && result && responseHooks.length) {
          await runGraphqlResponseHooks(payload, result);
        }
        return response;
      }
      powerBrowserFetch.powerBrowserActionHistoryBridge = true;
      powerBrowserFetch.powerBrowserOriginal = originalFetch;
      pageWindow.fetch = powerBrowserFetch;
    };
    hookFetch();
    if (hookReact()) return;
    const startedAt = Date.now();
    const timer = pageWindow.setInterval(() => {
      if (hookReact() || Date.now() - startedAt > 30000) {
        pageWindow.clearInterval(timer);
      }
    }, 10);
  }

  installNextgenRuntimeBridge();
  const INITIALIZED_ATTRIBUTE = "data-power-browser-v2-initialized";

  // The DOM marker is shared between userscript sandboxes and prevents duplicate
  // initialization when the same script is accidentally injected more than once.
  if (document.documentElement.hasAttribute(INITIALIZED_ATTRIBUTE)) {
    return;
  }

  document.documentElement.setAttribute(INITIALIZED_ATTRIBUTE, "");

  const SiteType = Object.freeze({
    RUNTIME: "runtime",
    NEXTGEN: "nextgen",
    BETTY5: "betty5",
    PLAYGROUND: "playground",
    UNKNOWN: "unknown",
  });

  const NAV_DISABLED_CLASS =
    "button-disabled-6b6a60d4-9e38-4279-84a5-5ef466dde62f";
  let bearerTokenWatchInterval = null;
  let bearerFeedbackTimeout = null;
  let modelSearchState = null;
  let modelSearchDebounce = null;
  let settingsState = null;
  let commandPaletteState = null;
  let artifactExplorerState = null;
  let runtimeInspectorState = null;
  let powerBrowserUpdateState = null;
  let settingsSectionScrollFrame = null;
  let currentPowerBrowserContext = null;
  let activePowerBrowserNavigator = null;
  let betty5HighlightRetry = null;
  let betty5PasswordObserver = null;
  let betty5PasswordRetry = null;
  let betty5VariableSearchObserver = null;
  let betty5VariableSearchTimer = null;
  let betty5VariableSearchListenersAttached = false;
  let nextgenActionPlaygroundObserver = null;
  let nextgenActionPlaygroundTimer = null;
  let nextgenActionValidationTimer = null;
  let nextgenActionValidationSequence = 0;
  let nextgenActionClipboardSequence = 0;
  let nextgenActionClipboardFocusAttached = false;
  let nextgenActionTypeIconsObserver = null;
  let nextgenActionTypeIconsTimer = null;
  let nextgenActionTypeIconsRequest = 0;
  let nextgenActionTypeIconsRoute = "";
  let nextgenActionTypeIconsById = new Map();
  let nextgenDuplicateActionStepObserver = null;
  let nextgenActionHistoryObserver = null;
  let nextgenLogDownloaderObserver = null;
  let nextgenLogDownloaderOriginalFetch = null;
  let nextgenLogDownloaderPatchedFetch = null;
  let nextgenLogDownloaderCaptureActive = false;
  let capturedGroupedLogsFilter = null;
  const capturedGroupedLogsHeaders = {};
  const pendingReloadSettings = new Set();
  const betty5ReloadBaselines = new Map();
  const POWER_BROWSER_CACHE_TTL = 5 * 60 * 1000;
  const artifactRequestCache = new Map();
  const applicationFamilyRequestCache = new Map();
  const actionSettingsRequestCache = new Map();
  const quickSwitcherActionRequestCache = new Map();
  const quickSwitcherViewRequestCache = new Map();
  const powerBrowserNavigationSubscribers = new Set();
  let powerBrowserNavigationInitialized = false;
  let powerBrowserNavigationScheduled = false;
  let powerBrowserLastUrl = location.href;
  const powerBrowserDiagnostics = {
    health: {
      status: "success",
      message: "No extension health issues detected.",
      updatedAt: null,
    },
    artifact: {
      status: "idle",
      message: "Not requested yet.",
      updatedAt: null,
    },
    applicationFamily: {
      status: "idle",
      message: "Not requested yet.",
      updatedAt: null,
    },
    graphql: {
      status: "idle",
      message: "No GraphQL requests recorded.",
      updatedAt: null,
    },
    actionSettings: {
      status: "idle",
      message: "Not requested on this page.",
      updatedAt: null,
    },
    lastError: null,
  };
  const powerBrowserHealthIssues = [];

  function reportPowerBrowserHealthIssue(source, message, error) {
    const issue = {
      source,
      message,
      updatedAt: new Date().toISOString(),
    };
    powerBrowserHealthIssues.push(issue);
    powerBrowserHealthIssues.splice(
      0,
      Math.max(0, powerBrowserHealthIssues.length - 25),
    );
    powerBrowserDiagnostics.health = {
      status: "error",
      message: `${powerBrowserHealthIssues.length} extension health issue${powerBrowserHealthIssues.length === 1 ? "" : "s"} detected.`,
      updatedAt: issue.updatedAt,
    };
    diagnosticTimeline.add({
      source: `health:${source}`,
      status: "error",
      message,
      details: error
        ? {
            error: getPowerBrowserErrorMessage(error),
          }
        : undefined,
    });
    logger.warn(`[${source}] ${message}`, error);
  }

  /**
   * Returns the message of a thrown Error; other thrown values become a string.
   *
   * @param {unknown} error
   * @param {string} [fallback] message for values that are not an Error
   * @returns {string}
   */
  function getPowerBrowserErrorMessage(error, fallback) {
    if (error instanceof Error) {
      return error.message;
    }
    return fallback === undefined ? String(error) : fallback;
  }

  /**
   * Logs a failed user action and alerts the user with the reason.
   *
   * @param {string} logMessage
   * @param {{ error: unknown }} details logged with the message
   * @param {string} alertMessage shown before the error message
   * @returns {void}
   */
  function reportPowerBrowserActionError(logMessage, details, alertMessage) {
    console.error(logMessage, details);
    window.alert(
      `${alertMessage}: ${getPowerBrowserErrorMessage(details.error)}`,
    );
  }

  /**
   * Adds a feature stylesheet once, after the page's own stylesheets. Use it
   * for rules that style Betty Blocks markup or must beat Betty's base styles
   * at equal specificity; everything else belongs in power-browser.css, which
   * loads before the page styles.
   *
   * @param {string} id
   * @param {string} css
   * @returns {void}
   */
  function ensurePowerBrowserStyle(id, css) {
    if (document.getElementById(id)) {
      return;
    }
    const style = document.createElement("style");
    style.id = id;
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  /**
   * @param {object|object[]|null|undefined} applicationFamily
   * @returns {object[]}
   */
  function toApplicationFamilyList(applicationFamily) {
    if (Array.isArray(applicationFamily)) {
      return applicationFamily;
    }
    return applicationFamily ? [applicationFamily] : [];
  }

  /**
   * Sets the disabled state, aria-disabled and NAV_DISABLED_CLASS of a
   * navigator control. Links have no disabled property and only get the
   * attribute and class.
   *
   * @param {HTMLElement} control
   * @param {boolean} disabled
   * @returns {void}
   */
  function setNavigatorControlDisabled(control, disabled) {
    if ("disabled" in control) {
      control.disabled = disabled;
    }
    control.classList.toggle(NAV_DISABLED_CLASS, disabled);
    control.setAttribute("aria-disabled", String(disabled));
  }

  function updateApplicationSwitcherStatus(status, message) {
    applicationAuthState.transition(status, message);
  }

  /**
   * Updates a diagnostic data source and refreshes an open Info tab.
   *
   * @param {"artifact"|"applicationFamily"|"graphql"|"actionSettings"} source
   * @param {"idle"|"loading"|"success"|"warning"|"error"} status
   * @param {string} message
   * @param {Error|unknown} [error]
   * @returns {void}
   */
  function updatePowerBrowserDiagnostic(
    source,
    status,
    message,
    error,
  ) {
    powerBrowserDiagnostics[source] = {
      status,
      message,
      updatedAt: new Date().toISOString(),
    };
    diagnosticTimeline.add({
      source,
      status,
      message,
      ...(error
        ? {
            details: {
              error: getPowerBrowserErrorMessage(error),
            },
          }
        : {}),
    });
    if (error) {
      powerBrowserDiagnostics.lastError = {
        source,
        message: getPowerBrowserErrorMessage(error),
        updatedAt: new Date().toISOString(),
      };
    }

    renderOpenSettingsInfoTab();
  }

  /**
   * Re-renders the settings Info tab when it is the open tab. A closed dialog
   * is not displayed, and opening it renders the active tab again.
   *
   * @returns {void}
   */
  function renderOpenSettingsInfoTab() {
    if (
      settingsState?.activeTab === "info" &&
      settingsState.dialog.classList.contains("open") &&
      settingsState.navigator
    ) {
      renderSettingsTab(settingsState.navigator);
    }
  }

  /**
   * Returns a non-expired cached value or shares the active request.
   *
   * @template T
   * @param {Map<string, {value?: T, expiresAt?: number, cachedAt?: number, promise?: Promise<T>}>} cache
   * @param {string} key
   * @param {() => Promise<T>} loader
   * @param {boolean} force
   * @returns {Promise<T>}
   */
  async function getCachedPowerBrowserData(
    cache,
    key,
    loader,
    force = false,
  ) {
    const cached = cache.get(key);
    if (!force && cached?.value !== undefined && cached.expiresAt > Date.now()) {
      return cached.value;
    }
    if (!force && cached?.promise) {
      return cached.promise;
    }

    const promise = loader();
    cache.set(key, { promise });
    try {
      const value = await promise;
      cache.set(key, {
        value,
        expiresAt: Date.now() + POWER_BROWSER_CACHE_TTL,
        cachedAt: Date.now(),
      });
      return value;
    } catch (error) {
      cache.delete(key);
      throw error;
    }
  }

  /**
   * Notifies all SPA-aware features once for each URL transition.
   *
   * @param {string} reason
   * @returns {void}
   */
  function schedulePowerBrowserNavigation(reason) {
    if (powerBrowserNavigationScheduled) {
      return;
    }

    powerBrowserNavigationScheduled = true;
    window.queueMicrotask(() => {
      powerBrowserNavigationScheduled = false;
      const previousUrl = powerBrowserLastUrl;
      const currentUrl = location.href;
      if (currentUrl === previousUrl) {
        return;
      }

      powerBrowserLastUrl = currentUrl;
      powerBrowserNavigationSubscribers.forEach((subscriber) => {
        try {
          subscriber({
            previousUrl,
            currentUrl,
            reason,
          });
        } catch (error) {
          console.warn(
            "[Power Browser v2] SPA navigation subscriber failed.",
            error,
          );
        }
      });
    });
  }

  /**
   * Initializes one URL-change source shared by every SPA-aware feature.
   *
   * @returns {void}
   */
  function initializePowerBrowserNavigation() {
    if (powerBrowserNavigationInitialized) {
      return;
    }

    powerBrowserNavigationInitialized = true;
    window.addEventListener("urlchange", () =>
      schedulePowerBrowserNavigation("urlchange"),
    );
    window.addEventListener("popstate", () =>
      schedulePowerBrowserNavigation("popstate"),
    );
    window.addEventListener("hashchange", () =>
      schedulePowerBrowserNavigation("hashchange"),
    );

    ["pushState", "replaceState"].forEach((methodName) => {
      const original = pageWindow.history?.[methodName];
      if (typeof original !== "function") {
        return;
      }

      try {
        pageWindow.history[methodName] = function (...args) {
          const result = Reflect.apply(original, this, args);
          schedulePowerBrowserNavigation(methodName);
          return result;
        };
      } catch (error) {
        console.debug(
          `[Power Browser v2] Unable to wrap history.${methodName}; urlchange events remain active.`,
          error,
        );
      }
    });
  }

  /**
   * Subscribes a feature to centralized SPA navigation.
   *
   * @param {(event: {previousUrl: string, currentUrl: string, reason: string}) => void} subscriber
   * @returns {() => void}
   */
  function subscribePowerBrowserNavigation(subscriber) {
    initializePowerBrowserNavigation();
    powerBrowserNavigationSubscribers.add(subscriber);
    return () => powerBrowserNavigationSubscribers.delete(subscriber);
  }

  /**
   * Creates an element, applies its properties in order and appends children.
   *
   * `dataset` is merged into the data attributes, `role` and hyphenated keys
   * such as `aria-label` become attributes, `on<Event>` functions become
   * listeners and every other key is assigned as a property. Null and
   * undefined values are skipped, as are null, undefined and false children.
   *
   * @param {string} tag
   * @param {Record<string, unknown>} [props]
   * @param {Node|string|false|null|undefined|Array<Node|string|false|null|undefined>} [children]
   * @returns {HTMLElement}
   */
  function el(tag, props = {}, children = []) {
    const element = document.createElement(tag);
    Object.entries(props).forEach(([key, value]) => {
      if (value === null || value === undefined) {
        return;
      }
      if (key === "dataset") {
        Object.assign(element.dataset, value);
      } else if (key === "role" || key.includes("-")) {
        element.setAttribute(key, value);
      } else if (/^on[A-Z]/.test(key)) {
        element.addEventListener(key.slice(2).toLowerCase(), value);
      } else {
        element[key] = value;
      }
    });
    element.append(
      ...[children]
        .flat(Infinity)
        .filter((child) => child !== null && child !== undefined && child !== false),
    );
    return element;
  }

  const powerBrowserModalStates = new WeakMap();
  const powerBrowserActiveModals = new Set();
  const powerBrowserBackgroundStates = new Map();
  let powerBrowserLiveRegion = null;
  let powerBrowserDocumentScrollState = null;
  const POWER_BROWSER_SCROLL_LOCK_STYLES = [
    ["documentElement", "overflow", "hidden"],
    ["documentElement", "overscroll-behavior", "none"],
    ["body", "overflow", "hidden"],
    ["body", "overscroll-behavior", "none"],
  ];

  function capturePowerBrowserStyle(element, property) {
    return {
      value: element.style.getPropertyValue(property),
      priority: element.style.getPropertyPriority(property),
    };
  }

  function restorePowerBrowserStyle(element, property, state) {
    if (state.value) {
      element.style.setProperty(
        property,
        state.value,
        state.priority,
      );
      return;
    }
    element.style.removeProperty(property);
  }

  function lockPowerBrowserDocumentScroll() {
    if (powerBrowserDocumentScrollState) {
      return;
    }
    powerBrowserDocumentScrollState = POWER_BROWSER_SCROLL_LOCK_STYLES.map(
      ([element, property]) =>
        capturePowerBrowserStyle(document[element], property),
    );
    POWER_BROWSER_SCROLL_LOCK_STYLES.forEach(([element, property, value]) =>
      document[element].style.setProperty(property, value, "important"),
    );
  }

  function unlockPowerBrowserDocumentScroll() {
    if (!powerBrowserDocumentScrollState) {
      return;
    }
    POWER_BROWSER_SCROLL_LOCK_STYLES.forEach(([element, property], index) =>
      restorePowerBrowserStyle(
        document[element],
        property,
        powerBrowserDocumentScrollState[index],
      ),
    );
    powerBrowserDocumentScrollState = null;
  }

  function restorePowerBrowserBackground() {
    powerBrowserBackgroundStates.forEach((wasInert, element) => {
      if (element.isConnected) {
        element.inert = wasInert;
      }
    });
    powerBrowserBackgroundStates.clear();
  }

  function updatePowerBrowserModalIsolation() {
    restorePowerBrowserBackground();
    if (!powerBrowserActiveModals.size) {
      unlockPowerBrowserDocumentScroll();
      return;
    }

    lockPowerBrowserDocumentScroll();
    const modalElements = [];
    powerBrowserActiveModals.forEach((dialog) => {
      const state = powerBrowserModalStates.get(dialog);
      modalElements.push(dialog);
      if (state?.overlay) {
        modalElements.push(state.overlay);
      }
    });

    [...document.body.children].forEach((element) => {
      const containsModal = modalElements.some(
        (modalElement) =>
          modalElement === element || element.contains(modalElement),
      );
      if (containsModal || element === powerBrowserLiveRegion) {
        return;
      }
      powerBrowserBackgroundStates.set(element, element.inert);
      element.inert = true;
    });
  }

  function getPowerBrowserFocusableElements(dialog) {
    return [...dialog.querySelectorAll(
      'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
    )].filter(
      (element) =>
        element instanceof window.HTMLElement &&
        !element.hidden &&
        element.getClientRects().length > 0,
    );
  }

  function ensurePowerBrowserLiveRegion() {
    if (powerBrowserLiveRegion?.isConnected) {
      return powerBrowserLiveRegion;
    }
    powerBrowserLiveRegion = document.createElement("div");
    powerBrowserLiveRegion.className = "power-browser-sr-only-v2";
    powerBrowserLiveRegion.setAttribute("role", "status");
    powerBrowserLiveRegion.setAttribute("aria-live", "polite");
    powerBrowserLiveRegion.setAttribute("aria-atomic", "true");
    document.body.appendChild(powerBrowserLiveRegion);
    return powerBrowserLiveRegion;
  }

  function announcePowerBrowser(message, priority = "polite") {
    const region = ensurePowerBrowserLiveRegion();
    region.setAttribute("aria-live", priority);
    region.textContent = "";
    window.setTimeout(() => {
      region.textContent = String(message || "");
    }, 0);
  }

  /**
   * Opens a dialog as a modal: traps focus, isolates the page and closes on
   * Escape. With `toggleOpenClass`, the dialog and overlay also carry the
   * `open` class while the modal is open.
   */
  function openPowerBrowserModal({
    dialog,
    overlay = null,
    close,
    initialFocus = null,
    announcement = "",
    toggleOpenClass = false,
  }) {
    closePowerBrowserModal(dialog, { restoreFocus: false });
    if (toggleOpenClass) {
      overlay?.classList.add("open");
      dialog.classList.add("open");
    }
    const previouslyFocused =
      document.activeElement instanceof window.HTMLElement
        ? document.activeElement
        : null;
    const focusInitialTarget = () => {
      const target =
        (typeof initialFocus === "function"
          ? initialFocus()
          : initialFocus) ||
        getPowerBrowserFocusableElements(dialog)[0] ||
        dialog;
      target.focus?.();
    };
    const handleKeydown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close();
        return;
      }
      if (event.key !== "Tab") {
        return;
      }
      const focusable = getPowerBrowserFocusableElements(dialog);
      if (!focusable.length) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    };
    const handleFocusIn = (event) => {
      if (!dialog.contains(event.target)) {
        focusInitialTarget();
      }
    };
    dialog.tabIndex = -1;
    dialog.setAttribute("aria-hidden", "false");
    overlay?.setAttribute("aria-hidden", "false");
    document.addEventListener("keydown", handleKeydown, true);
    document.addEventListener("focusin", handleFocusIn, true);
    powerBrowserModalStates.set(dialog, {
      previouslyFocused,
      overlay,
      toggleOpenClass,
      handleKeydown,
      handleFocusIn,
    });
    powerBrowserActiveModals.add(dialog);
    updatePowerBrowserModalIsolation();
    window.setTimeout(focusInitialTarget, 0);
    if (announcement) {
      announcePowerBrowser(announcement);
    }
  }

  function closePowerBrowserModal(
    dialog,
    { restoreFocus = true } = {},
  ) {
    const state = dialog
      ? powerBrowserModalStates.get(dialog)
      : null;
    if (!dialog || !state) {
      return;
    }
    if (state.toggleOpenClass) {
      state.overlay?.classList.remove("open");
      dialog.classList.remove("open");
    }
    document.removeEventListener(
      "keydown",
      state.handleKeydown,
      true,
    );
    document.removeEventListener(
      "focusin",
      state.handleFocusIn,
      true,
    );
    dialog.setAttribute("aria-hidden", "true");
    state.overlay?.setAttribute("aria-hidden", "true");
    powerBrowserModalStates.delete(dialog);
    powerBrowserActiveModals.delete(dialog);
    updatePowerBrowserModalIsolation();
    if (restoreFocus && state.previouslyFocused?.isConnected) {
      state.previouslyFocused.focus();
    }
  }
  /**
   * Builds a 24px stroke icon. Stroke icons set their own fill and stroke,
   * so the rules that fill the older solid icons skip them.
   *
   * @param {string} path
   * @param {number} [strokeWidth]
   * @returns {string}
   */
  function createStrokeIcon(path, strokeWidth = 1.8) {
    return `<svg class="power-browser-stroke-icon-v2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  }

  const SvgIcons = Object.freeze({
    organization:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.43 10.58v-1.5H11.9v1.5h1.53zm0 2.93v-1.45H11.9v1.45h1.53zM8.77 4.66V3.21H7.23v1.45h1.54zm0 2.98V6.15H7.23v1.49h1.54zm0 2.94v-1.5H7.23v1.5h1.54zm0 2.93v-1.45H7.23v1.45h1.54zM4.1 7.64V6.15H2.57v1.49H4.1zm0 2.94v-1.5H2.57v1.5H4.1zm0 2.93v-1.45H2.57v1.45H4.1zm6.23-5.87H15V15H1V4.66h4.67V3.21L8 1l2.33 2.21v4.43z"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.1 1 12h3v9h7v-6h2v6h7v-9h3L12 2.1zm0 2.69 6 5.4V19h-3v-6H9v6H6v-8.81l6-5.4z"/></svg>',
    runtime:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18v18H3V3zm2 4v12h14V7H5zm2-2h2v1H7V5zm4 0h2v1h-2V5zm4 0h2v1h-2V5z"/></svg>',
    page: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2.5 2.5c0-.83.65-1.5 1.46-1.5h6.25v6c0 .83.65 1.5 1.46 1.5h5.83v9c0 .83-.65 1.5-1.46 1.5H3.96c-.8 0-1.46-.67-1.46-1.5v-15zm15 4.5h-5.83V1l5.83 6z"/></svg>',
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8.7 16.6-1.4 1.4-6-6 6-6 1.4 1.4L4.1 12l4.6 4.6zm6.6 0 4.6-4.6-4.6-4.6L16.7 6l6 6-6 6-1.4-1.4zM13.9 3 9.8 21h-2L11.9 3h2z"/></svg>',
    backoffice:
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M18 11H2a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1zM5 17a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM18 1H2a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM5 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>',
    model:
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 8.71c4.14 0 7.5-.89 7.5-2v2c0 1.1-3.36 2-7.5 2s-7.5-.9-7.5-2v-2c0 1.11 3.36 2 7.5 2zm0 3.86c4.14 0 7.5-.89 7.5-2v2c0 1.1-3.36 2-7.5 2s-7.5-.9-7.5-2v-2c0 1.11 3.36 2 7.5 2zm0 3.86c4.14 0 7.5-.89 7.5-2v2c0 1.1-3.36 2-7.5 2s-7.5-.9-7.5-2v-2c0 1.11 3.36 2 7.5 2zM10 1c4.14 0 7.5.89 7.5 2v2c0 1.1-3.36 2-7.5 2S2.5 6.1 2.5 5V3c0-1.11 3.36-2 7.5-2z"/></svg>',
    monitor:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h20v14H14v2h4v2H6v-2h4v-2H2V3zm2 2v10h16V5H4zm3 7V9h2v3H7zm4 0V7h2v5h-2zm4 0V8h2v4h-2z"/></svg>',
    playground:
      '<svg type="playground" viewBox="0 0 29.999 30" aria-hidden="true"><path d="M4.08 22.864l-1.1-.636L15.248.98l1.1.636z"/><path d="M2.727 20.53h24.538v1.272H2.727z"/><path d="M15.486 28.332L3.213 21.246l.636-1.1 12.273 7.086zm10.662-18.47L13.874 2.777l.636-1.1 12.273 7.086z"/><path d="M3.852 9.858l-.636-1.1L15.5 1.67l.636 1.1z"/><path d="M25.922 22.864l-12.27-21.25 1.1-.636 12.27 21.25zM3.7 7.914h1.272v14.172H3.7zm21.328 0H26.3v14.172h-1.272z"/><path d="M15.27 27.793l-.555-.962 10.675-6.163.555.962z"/><path d="M27.985 22.5a2.68 2.68 0 0 1-3.654.981 2.68 2.68 0 0 1-.981-3.654 2.68 2.68 0 0 1 3.654-.981c1.287.743 1.724 2.375.98 3.654M6.642 10.174a2.68 2.68 0 0 1-3.654.981A2.68 2.68 0 0 1 2.007 7.5a2.68 2.68 0 0 1 3.654-.981 2.68 2.68 0 0 1 .981 3.654M2.015 22.5a2.68 2.68 0 0 1 .981-3.654 2.68 2.68 0 0 1 3.654.981 2.68 2.68 0 0 1-.981 3.654c-1.287.735-2.92.3-3.654-.98m21.343-12.326a2.68 2.68 0 0 1 .981-3.654 2.68 2.68 0 0 1 3.654.981 2.68 2.68 0 0 1-.981 3.654 2.68 2.68 0 0 1-3.654-.981M15 30a2.674 2.674 0 1 1 2.674-2.673A2.68 2.68 0 0 1 15 30m0-24.652a2.67 2.67 0 0 1-2.674-2.674 2.67 2.67 0 1 1 5.347 0A2.67 2.67 0 0 1 15 5.347"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 1H4a2 2 0 0 0-2 2v12h2V3h12V1zm4 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h12v14z"/></svg>',
    search:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 2a8 8 0 1 0 4.9 14.32L20.59 22 22 20.59l-5.68-5.69A8 8 0 0 0 10 2zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12z"/></svg>',
    settings:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 10.63A2.63 2.63 0 1 0 8 5.37a2.63 2.63 0 0 0 0 5.26zm5.35-1.94 1.51 1.15-1.38 2.89-1.78-.69c-.47.33-1.01.64-1.65.82L9.78 15H6.22l-.27-2.14a5.9 5.9 0 0 1-1.65-.82l-1.78.69-1.38-2.89 1.51-1.15A5.2 5.2 0 0 1 2.62 8c0-.31.01-.54.03-.69L1.14 6.16l1.38-2.89 1.78.69c.47-.33 1.01-.64 1.65-.82L6.22 1h3.56l.27 2.14c.64.18 1.18.49 1.65.82l1.78-.69 1.38 2.89-1.51 1.15c.02.15.03.38.03.69s-.01.54-.03.69z"/></svg>',
    switch:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 4-4v3h9v2h-9v3L7 7zm10 10-4 4v-3H4v-2h9v-3l4 4z"/></svg>',
    dragVertical:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 18C14 18.5523 14.4477 19 15 19C15.5523 19 16 18.5523 16 18C16 17.4477 15.5523 17 15 17C14.4477 17 14 17.4477 14 18Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 18C8 18.5523 8.44772 19 9 19C9.55228 19 10 18.5523 10 18C10 17.4477 9.55228 17 9 17C8.44772 17 8 17.4477 8 18Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 12C14 12.5523 14.4477 13 15 13C15.5523 13 16 12.5523 16 12C16 11.4477 15.5523 11 15 11C14.4477 11 14 11.4477 14 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 12C8 12.5523 8.44772 13 9 13C9.55228 13 10 12.5523 10 12C10 11.4477 9.55228 11 9 11C8.44772 11 8 11.4477 8 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 6C14 6.55228 14.4477 7 15 7C15.5523 7 16 6.55228 16 6C16 5.44772 15.5523 5 15 5C14.4477 5 14 5.44772 14 6Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 6C8 6.55228 8.44772 7 9 7C9.55228 7 10 6.55228 10 6C10 5.44772 9.55228 5 9 5C8.44772 5 8 5.44772 8 6Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    action:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M5.69976 0.33991C5.82627 0.12906 6.05412 0.00005 6.3 0.00005L11.9 0.00005C12.16215 0.00005 12.40243 0.1466 12.52239 0.37975C12.64235 0.6129 12.62196 0.89355 12.46962 1.10692L9.41019 4.90005H11.2C11.48306 4.90005 11.73839 5.0706 11.84671 5.33217C11.95504 5.59374 11.89519 5.89482 11.69499 6.09502L3.99499 13.79499C3.75223 14.0378 3.36923 14.06869 3.09072 13.86787C2.81221 13.66715 2.72038 13.29405 2.87392 12.98701L5.16738 8.40004H2.10002C1.84783 8.40004 1.61514 8.26439 1.49088 8.04493C1.36663 7.82548 1.37002 7.55615 1.49978 7.3399L5.69976 0.33991Z"/></svg>',
    nextgenPage:
      '<svg viewBox="0 0 14 14" aria-hidden="true" fill="none"><g transform="translate(-0.05 -0.05) scale(0.94)"><path id="path6" d="m 8.8671875,2.2148438 a 0.5,0.5 0 0 0 -0.5,0.5 v 2.3242187 c 0,0.4967234 0.4134448,0.9101562 0.9101563,0.9101562 h 2.3242192 a 0.5,0.5 0 0 0 0.5,-0.5 0.5,0.5 0 0 0 -0.5,-0.5 H 9.3671875 V 2.7148438 a 0.5,0.5 0 0 0 -0.5,-0.5 z m -6.4960937,0 c -0.8366244,0 -1.52539067,0.6887335 -1.52539067,1.5253906 V 13.3125 c 0,0.836624 0.69068667,1.525391 1.52734377,1.525391 h 8.2031251 c 0.836624,0 1.525391,-0.688767 1.525391,-1.525391 V 5.2773437 c 0,-0.2411254 -0.09496,-0.4738681 -0.265625,-0.6445312 L 9.6835938,2.4804688 C 9.5131221,2.3099971 9.2803659,2.2148438 9.0390625,2.2148438 Z m 0,1 H 9.0039063 L 11.101563,5.3125 v 8 c 0,0.296126 -0.229266,0.525391 -0.525391,0.525391 H 2.3730469 c -0.296218,0 -0.5273438,-0.229265 -0.5273438,-0.525391 V 3.7402344 c 0,-0.296218 0.229265,-0.5253906 0.5253907,-0.5253906 z M 4.0820312,0.16210937 a 0.5,0.5 0 0 0 -0.4999999,0.5 0.5,0.5 0 0 0 0.4999999,0.50000003 h 6.2871098 l 2.785156,2.7851562 v 8.3378904 a 0.5,0.5 0 0 0 0.5,0.5 0.5,0.5 0 0 0 0.5,-0.5 V 3.7402344 A 0.50005,0.50005 0 0 0 14.007813,3.3867188 L 10.929688,0.30859375 A 0.50005,0.50005 0 0 0 10.576172,0.16210937 Z m 0,5.47070313 a 0.5,0.5 0 0 0 -0.4999999,0.5 0.5,0.5 0 0 0 0.4999999,0.5 h 2.0507813 a 0.5,0.5 0 0 0 0.5,-0.5 0.5,0.5 0 0 0 -0.5,-0.5 z m 0,2.734375 a 0.5,0.5 0 0 0 -0.4999999,0.5 0.5,0.5 0 0 0 0.4999999,0.5 H 4.765625 a 0.5,0.5 0 0 0 0.5,-0.5 0.5,0.5 0 0 0 -0.5,-0.5 z m 0,2.7343755 a 0.5,0.5 0 0 0 -0.4999999,0.5 0.5,0.5 0 0 0 0.4999999,0.5 h 4.7851563 a 0.5,0.5 0 0 0 0.5,-0.5 0.5,0.5 0 0 0 -0.5,-0.5 z" baseline-shift="baseline" display="inline" overflow="visible" vector-effect="none" fill="currentColor" stroke-linecap="round" stroke-linejoin="round" enable-background="accumulate" stop-color="currentColor" stop-opacity="1" opacity="1"></path></g></svg>',
    nextgenModel:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.70004 3.50005V2.10005C0.70004 0.94026 3.52063 0.00005 7.00001 0.00005C10.47935 0.00005 13.3 0.94026 13.3 2.10005V3.50005C13.3 4.65985 10.47935 5.60005 7.00001 5.60005C3.52063 5.60005 0.70004 4.65985 0.70004 3.50005ZM7.00001 6.82511C10.47935 6.82511 13.3 5.88492 13.3 4.72511V7.70011C13.3 8.8599 10.47935 9.80009 7.00001 9.80009C3.52063 9.80009 0.70004 8.8599 0.70004 7.70011V4.72511C0.70004 5.88492 3.52063 6.82511 7.00001 6.82511ZM13.3 8.92509C13.3 10.0849 10.47935 11.02509 7.00001 11.02509C3.52063 11.02509 0.70004 10.0849 0.70004 8.92509V11.90009C0.70004 13.0599 3.52063 14.00009 7.00001 14.00009C10.47935 14.00009 13.3 13.0599 13.3 11.90009V8.92509Z"/></svg>',
    logs:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7.13916 7.43658C7.04213 7.32341 6.92322 7.23732 6.78243 7.17638C6.64259 7.11737 6.48277 7.08739 6.30297 7.08739C6.12223 7.08739 5.96051 7.11737 5.81876 7.17638C5.67702 7.23732 5.55811 7.32341 5.46108 7.43658C5.36404 7.54975 5.28984 7.68711 5.23752 7.84962C5.1852 8.01309 5.15952 8.19494 5.15952 8.39905C5.15952 8.60411 5.1852 8.78693 5.23752 8.95037C5.28984 9.11295 5.36404 9.25024 5.46108 9.36346C5.55811 9.4766 5.67702 9.5627 5.81876 9.62167C5.96051 9.68074 6.12223 9.71066 6.30297 9.71066C6.48277 9.71066 6.64259 9.68074 6.78243 9.62167C6.92322 9.5627 7.04213 9.4766 7.13916 9.36346C7.23715 9.25024 7.31135 9.11295 7.36177 8.95037C7.41409 8.78693 7.44073 8.60411 7.44073 8.39905C7.44073 8.19494 7.41409 8.01309 7.36177 7.84962C7.31135 7.68711 7.23715 7.54975 7.13916 7.43658Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M1.40004 1.4001C1.40004 0.62691 2.02548 0.00011 2.79868 0.00011H8.40002C8.58567 0.00011 8.76374 0.07386 8.89499 0.20513L12.39499 3.70514C12.52624 3.83641 12.6 4.01446 12.6 4.2001V4.9001C13.37315 4.9001 14 5.52691 14 6.30011V10.50009C14 11.27332 13.37315 11.90009 12.6 11.90009V12.60289C12.6 13.37604 11.97324 14.00009 11.2 14.00009H2.80004C2.02684 14.00009 1.40004 13.37332 1.40004 12.60009L1.40004 11.90009C0.62685 11.90009 0.00005 11.27332 0.00005 10.50009V6.30011C0.00005 5.52691 0.62685 4.9001 1.40004 4.9001V1.4001ZM11.2 4.2001V4.9001H2.80004V2.1001C2.80004 1.7135 3.11344 1.4001 3.50004 1.4001H8.40002V3.50011C8.40002 3.88671 8.71342 4.2001 9.1 4.2001L11.2 4.2001ZM3.50004 12.60009C3.11344 12.60009 2.80004 12.28666 2.80004 11.90009H11.2C11.2 12.28666 10.88658 12.60009 10.5 12.60009H3.50004ZM1.40004 10.50009V6.30011H2.33957V9.67636H3.85003V10.50009H1.40004ZM8.40002 8.39914C8.40002 8.6961 8.35055 8.97181 8.25066 9.2281C8.14888 9.48351 8.00618 9.70594 7.82353 9.89459C7.63993 10.0842 7.42018 10.23216 7.16143 10.33953C6.90457 10.44689 6.61728 10.50009 6.30335 10.50009C5.98847 10.50009 5.70213 10.44689 5.44243 10.33953C5.18368 10.23216 4.96297 10.0842 4.77842 9.89459C4.59483 9.70594 4.45118 9.48351 4.35129 9.2281C4.25045 8.97181 4.20003 8.6961 4.20003 8.39914C4.20003 8.10121 4.25045 7.82554 4.35129 7.5692C4.45118 7.31384 4.59483 7.09136 4.77842 6.9037C4.96297 6.71605 5.18368 6.56805 5.44243 6.46068C5.70213 6.3533 5.98847 6.30011 6.30335 6.30011C6.61728 6.30011 6.90457 6.35428 7.16143 6.46261C7.42018 6.56998 7.63993 6.71895 7.82353 6.90563C8.00618 7.09426 8.14888 7.31673 8.25066 7.5721C8.35055 7.82843 8.40002 8.10315 8.40002 8.39914ZM12.31125 7.27321C12.28509 7.31286 12.25192 7.34382 12.21369 7.36606C12.17545 7.38928 12.13424 7.39992 12.08891 7.39992C12.0316 7.39992 11.96921 7.38154 11.90682 7.34382C11.82842 7.29836 11.75597 7.25967 11.68554 7.22677C11.61711 7.19292 11.54571 7.1668 11.47326 7.14649C11.40081 7.12521 11.32434 7.1107 11.24392 7.10103C11.16343 7.09135 11.07391 7.08748 10.97425 7.08748C10.78814 7.08748 10.62119 7.11844 10.47226 7.18131C10.32238 7.24516 10.19664 7.33318 10.09199 7.44829C9.98742 7.56242 9.90587 7.69978 9.85057 7.86132C9.79423 8.0219 9.76605 8.20084 9.76605 8.39914C9.76605 8.61678 9.79624 8.8102 9.85862 8.97951C9.92197 9.14979 10.00851 9.29198 10.11815 9.40896C10.22989 9.52507 10.36061 9.61406 10.51251 9.67601C10.6624 9.73595 10.82944 9.76693 11.00846 9.76693C11.14627 9.76693 11.26807 9.75529 11.37369 9.73306C11.4793 9.71075 11.62499 9.67986 11.71949 9.64311V9.01915H11.24891C11.18758 9.01915 11.13928 9.00366 11.1041 8.97085C11.06884 8.93891 11.05072 8.89927 11.05072 8.84993V8.39914H12.6V10.05996C12.48931 10.1374 12.34651 10.20407 12.22874 10.25833C12.11009 10.31537 11.98435 10.36079 11.84951 10.39561C11.71573 10.4314 11.57389 10.45756 11.42094 10.47594C11.27105 10.49239 11.10708 10.50009 10.93304 10.50009C10.62014 10.50009 10.33042 10.44689 10.06583 10.34145C9.7993 10.23505 9.56786 10.08805 9.3737 9.90036C9.17954 9.71373 9.02562 9.49217 8.91502 9.23493C8.80635 8.97855 8.75 8.69997 8.75 8.39914C8.75 8.09251 8.80329 7.81102 8.90794 7.55373C9.0146 7.29739 9.16545 7.07588 9.36163 6.89016C9.55981 6.70347 9.79624 6.55934 10.07493 6.45487C10.35361 6.35137 10.66441 6.30011 11.00846 6.30011C11.18758 6.30011 11.35452 6.31365 11.5115 6.34267C11.66742 6.37072 11.81128 6.40941 11.9441 6.45777C12.07587 6.5071 12.19759 6.56514 12.30626 6.63189C12.4159 6.70057 12.51346 6.77311 12.6 6.85243L12.31125 7.27321Z"/></svg>',
    configurations:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M13.8852 3.3386C13.80557 3.00741 13.38505 2.89674 13.14416 3.13758L11.04644 5.23483L8.76916 5.23482V2.95843L10.86689 0.86118C11.10786 0.62042 10.99709 0.19991 10.6659 0.12047C10.01674 -0.03548 9.31376 -0.04694 8.5854 0.12727C6.90145 0.52995 5.58744 1.95989 5.31889 3.66924C5.17628 4.37955 5.24479 5.08903 5.45854 5.73004L0.57794 10.60885C-0.19265 11.37911 -0.19265 12.62748 0.57794 13.39748C0.93858 13.7837 1.4428 14.00009 1.92346 14.00009C2.40412 14.00009 2.93302 13.8075 3.31859 13.42241L8.19918 8.54362C8.84205 8.75551 9.55045 8.82411 10.2865 8.70809C11.99677 8.43854 13.42696 7.12475 13.82981 5.4428C14.05232 4.68909 14.04139 3.98782 13.8852 3.3386Z"/></svg>',
    roles:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.83775 10.75996C10.84912 10.78411 10.85962 10.80853 10.86916 10.83329C11.02176 11.2287 10.93916 11.69604 10.62145 12.01366C10.19226 12.44294 9.48981 12.44294 9.06071 12.01366C8.63143 11.58447 8.63144 10.88203 9.06071 10.45292C9.37825 10.13521 9.8455 10.05261 10.24091 10.20513C10.26576 10.21466 10.29026 10.22516 10.3145 10.23663C10.42571 10.28913 10.52984 10.36123 10.62145 10.45292C10.71315 10.54454 10.78525 10.64866 10.83775 10.75996ZM10.23645 9.06343C9.54844 8.9376 8.81212 9.14069 8.28017 9.67251C7.4192 10.5336 7.41939 11.93316 8.28035 12.79416C9.14139 13.65516 10.54095 13.65499 11.40204 12.79399C11.74119 12.45484 11.94655 12.03256 12.0183 11.5927C12.05461 11.36966 12.05663 11.14208 12.02425 10.9186C11.60801 10.14956 10.9879 9.50705 10.23645 9.06343ZM7.52601 14H0.80005C0.35822 14 0.00005 13.64178 0.00005 13.19999C0.00005 10.549 2.14908 8.39998 4.80003 8.39998H7.60777C7.49787 8.48682 7.39183 8.58099 7.29032 8.68249C5.88248 10.09032 5.88248 12.37626 7.29032 13.78405C7.36642 13.86017 7.44506 13.9321 7.52601 14Z"/><rect x="3.5" width="7" height="7" rx="3.5"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12.96278 7.07107L10.79059 9.24324C9.97115 8.85045 8.95921 8.99351 8.28026 9.67251C7.41918 10.5336 7.41918 11.93308 8.28026 12.79416C9.1413 13.65525 10.54086 13.65525 11.40186 12.79416C12.08086 12.11516 12.22401 11.10331 11.83114 10.28379L11.92223 10.1927H12.96278V9.15215H14.00332L13.99291 7.06067L12.96278 7.07107ZM10.62145 12.01375C10.19226 12.44294 9.4899 12.44294 9.06071 12.01375C8.63143 11.58456 8.63143 10.88211 9.06071 10.45292C9.4899 10.02365 10.19226 10.02365 10.62145 10.45292C11.05072 10.88211 11.05072 11.58456 10.62145 12.01375Z"/></svg>',
    translate:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M4.90002 1.39999C4.90002 1.01339 4.58661 0.69999 4.20002 0.69999C3.81342 0.69999 3.50002 1.01339 3.50002 1.39999V2.09999H0.70001C0.31341 2.09999 0.00001 2.41339 0.00001 2.79999C0.00001 3.18659 0.31341 3.49999 0.70001 3.49999H6.07336C5.94006 3.83708 5.75548 4.23253 5.52791 4.65294C5.15109 5.34909 4.66989 6.08878 4.13271 6.72956C4.11625 6.71353 4.09949 6.69702 4.08249 6.68001C3.77226 6.36979 3.38491 5.90453 3.07611 5.28694C2.90322 4.94115 2.48275 4.801 2.13696 4.97389C1.79118 5.14678 1.65102 5.56726 1.82391 5.91304C2.21511 6.69545 2.70277 7.28019 3.09254 7.66996C3.11847 7.6959 3.14401 7.721 3.16908 7.74528C2.46015 8.43978 1.87771 8.90286 1.17865 9.13588C0.81189 9.2582 0.61368 9.65457 0.73594 10.02137C0.85819 10.38809 1.25461 10.58636 1.62138 10.46404C2.64963 10.1213 3.45065 9.44003 4.23138 8.66511C4.2923 8.71525 4.35753 8.76768 4.4265 8.82131C4.84103 9.14366 5.44064 9.55141 6.07865 9.76404C6.44542 9.88636 6.84183 9.68809 6.96409 9.32137C7.08634 8.95458 6.88813 8.55817 6.52137 8.43591C6.10938 8.29858 5.659 8.00629 5.28602 7.7162C5.25428 7.6915 5.22346 7.66712 5.19364 7.64317C5.81116 6.90903 6.3471 6.08054 6.75911 5.3194C7.0193 4.83872 7.23544 4.37502 7.39414 3.96666C7.45561 3.8085 7.5113 3.65154 7.55799 3.49999H8.40002C8.78658 3.49999 9.1 3.18659 9.1 2.79999C9.1 2.41339 8.78658 2.09999 8.40002 2.09999H4.90002V1.39999Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M8.40002 5.59999C8.01342 5.59999 7.70002 5.91339 7.70002 6.29999V12.6C7.70002 12.98657 8.01342 13.3 8.40002 13.3H11.69998C12.9598 13.3 14 12.29183 14 11.025C14 10.18316 13.54071 9.4556 12.86285 9.06211C13.07644 8.7176 13.19999 8.31166 13.19999 7.87499C13.19999 6.60819 12.15987 5.59999 10.90005 5.59999H8.40002ZM11.79999 7.87499C11.79999 8.34788 11.40746 8.74999 10.90005 8.74999H9.1V6.99999H10.90005C11.40746 6.99999 11.79999 7.4021 11.79999 7.87499ZM11.69998 10.15H9.1V11.9H11.69998C12.20747 11.9 12.6 11.49785 12.6 11.025C12.6 10.55206 12.20747 10.15 11.69998 10.15Z"/></svg>',
    theme:
      '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M12.63124 0.00011C12.99629 0.00011 13.31566 0.1212 13.58936 0.36339C13.86315 0.60558 14 0.90896 14 1.27355C14 1.60167 13.88266 1.99489 13.64807 2.45323C11.91698 5.72927 10.70466 7.68761 10.01114 8.32823C9.50539 8.80215 8.93708 9.03919 8.30617 9.03919C7.64918 9.03919 7.08475 8.7983 6.61287 8.31652C6.141 7.83474 5.90505 7.26313 5.90505 6.60167C5.90505 5.935 6.14491 5.38292 6.62461 4.94542L11.61449 0.42198C11.92214 0.14073 12.26111 0.00011 12.63124 0.00011ZM5.52182 8.07824C5.72517 8.47407 6.00282 8.81265 6.35478 9.09388C6.70673 9.3751 7.09909 9.57302 7.53186 9.68765L7.53968 10.24231C7.56054 11.35164 7.22292 12.25534 6.52684 12.95324C5.83075 13.65114 4.92219 14.00009 3.80116 14.00009C3.15982 14.00009 2.59148 13.87899 2.09613 13.63679C1.60079 13.39467 1.20321 13.06261 0.9034 12.64077C0.60359 12.21885 0.37808 11.74233 0.22687 11.21102C0.07566 10.67981 0.00005 10.10686 0.00005 9.49226C0.03655 9.51834 0.14344 9.59647 0.32072 9.72668C0.498 9.85688 0.65964 9.97272 0.80564 10.07431C0.95163 10.1759 1.10545 10.27093 1.26709 10.35947C1.42873 10.44802 1.54865 10.4923 1.62686 10.4923C1.84064 10.4923 1.98403 10.39596 2.05703 10.2032C2.18738 9.8595 2.33728 9.56655 2.50674 9.32435C2.6762 9.08215 2.8574 8.88422 3.05032 8.73057C3.24324 8.57693 3.47267 8.45323 3.73859 8.35948C4.00451 8.26573 4.27304 8.19933 4.54416 8.16027C4.8153 8.1212 5.14119 8.09386 5.52182 8.07824Z"/></svg>',
    check: createStrokeIcon("M5 12l4 4 10-10", 2.4),
    chevronDown: createStrokeIcon("M6 9l6 6 6-6", 2),
    close: createStrokeIcon("M6 6l12 12M18 6L6 18", 2),
    arrowUp: createStrokeIcon("M12 19V6M6 12l6-6 6 6"),
    eye: createStrokeIcon(
      "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
    ),
    keyboard: createStrokeIcon(
      "M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8",
    ),
    sliders: createStrokeIcon("M4 7h8M16 7h4M4 17h4M12 17h8M14 5v4M10 15v4"),
    info: createStrokeIcon("M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM12 11v6M12 7.5h.01"),
    inspect: createStrokeIcon(
      "M12 3v4M12 17v4M3 12h4M17 12h4M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6z",
    ),
    bolt: createStrokeIcon("M13 3L5 14h6l-1 7 8-11h-6z"),
    layout: createStrokeIcon("M3 4h18v16H3zM3 9h18M9 9v11"),
    window: createStrokeIcon("M3 5h18v14H3zM3 9h18M6.5 7h.01"),
    external:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9 2h5v5h-1.5V4.56L7.53 9.53 6.47 8.47l4.97-4.97H9V2Z"/><path d="M3.5 3H7v1.5H3.5v8h8V9H13v3.5A1.5 1.5 0 0 1 11.5 14h-8A1.5 1.5 0 0 1 2 12.5v-8A1.5 1.5 0 0 1 3.5 3Z"/></svg>',
  });

  /**
   * Navigator bar groups in display order. The bar draws a divider between
   * neighbouring groups that have a visible item.
   */
  const NavigatorGroups = Object.freeze(["context", "destinations", "tools"]);

  /**
   * Navigator bar items in display order within their group. The sandbox
   * switcher and environment badge follow the context items, and the
   * settings button follows the tools. In the labels mode, destinations and
   * items with `showLabel` show their label; every other item stays an icon.
   */
  const NavigatorItems = Object.freeze([
    { id: "organizationButton", label: "Organization", icon: SvgIcons.organization, group: "context" },
    { id: "homePageButton", label: "Home page", icon: SvgIcons.home, group: "context" },
    { id: "buttonRuntime", label: "Runtime", icon: SvgIcons.runtime, group: "destinations", dynamic: true },
    { id: "buttonPagebuilder", label: "Page Builder", icon: SvgIcons.page, group: "destinations", dynamic: true },
    { id: "buttonProcoderMode", label: "Pro-coder-mode", icon: SvgIcons.code, group: "destinations", dynamic: true },
    { id: "backOfficeButton", label: "Backoffice", icon: SvgIcons.backoffice, group: "destinations" },
    { id: "b5Models", label: "B5 models", icon: SvgIcons.model, group: "destinations" },
    { id: "monitoringButton", label: "Monitoring", icon: SvgIcons.monitor, group: "destinations" },
    { id: "playgroundButton", label: "Playground", icon: SvgIcons.playground, group: "destinations" },
    { id: "nextgenActionsButton", label: "Actions", icon: SvgIcons.action, group: "destinations", dynamic: true },
    { id: "nextgenPagesButton", label: "Pages", icon: SvgIcons.nextgenPage, group: "destinations", dynamic: true },
    { id: "nextgenModelsButton", label: "Models", icon: SvgIcons.nextgenModel, group: "destinations", dynamic: true },
    { id: "nextgenLogsButton", label: "Logs", icon: SvgIcons.logs, group: "destinations", dynamic: true },
    { id: "nextgenConfigurationsButton", label: "Configurations", icon: SvgIcons.configurations, group: "destinations", dynamic: true },
    { id: "nextgenRolesButton", label: "Roles and permissions", icon: SvgIcons.roles, group: "destinations", dynamic: true },
    { id: "nextgenTranslationsButton", label: "Translations", icon: SvgIcons.translate, group: "destinations", dynamic: true },
    { id: "nextgenThemeBuilderButton", label: "Theme builder", icon: SvgIcons.theme, group: "destinations", dynamic: true },
    { id: "buttonRuntimeModelSearch", label: "Quick switcher+", icon: SvgIcons.search, group: "tools", dynamic: true, button: true, showLabel: true },
    { id: "buttonCopyBearer", label: "Bearer", icon: SvgIcons.copy, group: "tools", dynamic: true, button: true },
    { id: "buttonRuntimeInspect", label: "Inspect", icon: SvgIcons.inspect, group: "tools", dynamic: true, button: true },
  ]);

  const SettingsTabs = Object.freeze([
    {
      id: "info",
      label: "Info",
      icon: SvgIcons.info,
      description:
        "Application, sandbox and runtime artifact details for the current page.",
    },
    {
      id: "general",
      label: "General",
      icon: SvgIcons.sliders,
      description:
        "Choose which navigation tools are visible and how Quick switcher+ behaves.",
    },
    {
      id: "betty5",
      label: "Betty 5",
      icon: SvgIcons.backoffice,
      description: "Legacy Betty 5 behavior and editor preferences.",
    },
    {
      id: "nextgen",
      label: "Next-gen",
      icon: SvgIcons.bolt,
      description:
        "Action, Page Builder and log tooling for Next-gen applications.",
    },
    {
      id: "uiBuilder",
      label: "UI builder",
      icon: SvgIcons.layout,
      description: "Tools for the Betty 5 UI Builder preview.",
    },
    {
      id: "runtime",
      label: "Runtime",
      icon: SvgIcons.window,
      description: "Runtime navigation, authentication and search behavior.",
    },
    {
      id: "shortcuts",
      label: "Shortcuts",
      icon: SvgIcons.keyboard,
      description: "Capture the keyboard combinations that fit your workflow.",
    },
    {
      id: "settings",
      label: "Script",
      icon: SvgIcons.settings,
      description:
        "Power Browser appearance, settings behavior and reset controls.",
    },
  ]);

  /**
   * A navigation-visibility toggle. Its stored "…Hidden" value is the
   * inverse of the "Show …" switch in the dialog.
   */
  function createShowShortcutToggle({ defaultValue = false, ...definition }) {
    return {
      ...definition,
      type: "toggle",
      defaultValue,
      invertedValue: true,
    };
  }

  function createFeatureFlagToggle({
    key,
    tab,
    section,
    label,
    flag,
    defaultValue = false,
    siteType = SiteType.NEXTGEN,
  }) {
    return {
      key,
      tab,
      section,
      badge: "Feature flag",
      label,
      description: flag,
      type: "toggle",
      defaultValue,
      flag,
      siteTypes: [siteType],
    };
  }

  function createNextgenNavigationToggle(
    key,
    label,
    defaultValue = false,
    destination = `${label} overview`,
  ) {
    return {
      key,
      tab: "nextgen",
      section: "Navigation",
      label: `Show ${label} shortcut`,
      description: `Add the Next-gen ${destination} to the Power Browser navigation bar.`,
      type: "toggle",
      defaultValue,
    };
  }

  const SettingsDefinitions = Object.freeze([
    {
      key: "themeMode",
      tab: "settings",
      section: "Appearance",
      label: "Theme",
      description: "Choose the visual style used across Power Browser surfaces.",
      type: "theme",
      defaultValue: "light",
    },
    {
      key: "iconOnlyMode",
      tab: "settings",
      section: "Appearance",
      label: "Icons only",
      description: "Hide labels in the navigation bar to keep it compact.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "navigationBarStyle",
      tab: "settings",
      section: "Appearance",
      label: "Navigation bar style",
      description:
        "Keep the navigation bar visible or reveal it from the top edge when needed.",
      type: "choice",
      options: [
        { value: "default", label: "Default" },
        { value: "auto-hide", label: "Hidden / Auto-hide" },
      ],
      defaultValue: "default",
    },
    {
      key: "settingsDialogSize",
      tab: "settings",
      section: "Appearance",
      label: "Dialog size",
      description:
        "Choose how much screen space the settings dialog uses.",
      type: "size",
      sizeKind: "dialog",
      defaultValue: "md",
    },
    {
      key: "settingsTextSize",
      tab: "settings",
      section: "Appearance",
      label: "Text size",
      description:
        "Adjust settings text and control sizes for comfortable reading.",
      type: "size",
      sizeKind: "text",
      defaultValue: "md",
    },
    createShowShortcutToggle({
      key: "buttonOrganizationHidden",
      tab: "general",
      section: "Navigation visibility",
      label: "Show Organization shortcut",
      description: "Show the My Betty Blocks application shortcut.",
    }),
    createShowShortcutToggle({
      key: "sandboxSwitcherHidden",
      tab: "general",
      section: "Navigation visibility",
      label: "Show sandbox switcher",
      description: "Show the application-family sandbox selector.",
    }),
    {
      key: "sandboxSwitcherShowApplicationName",
      tab: "general",
      section: "Navigation visibility",
      label: "Show application name in sandbox switcher",
      description:
        "Keep the current application name visible while Icons only is enabled.",
      type: "toggle",
      defaultValue: true,
      enabledWhenIconOnly: true,
    },
    createShowShortcutToggle({
      key: "buttonHomePageHidden",
      tab: "general",
      section: "Navigation visibility",
      label: "Show Home page shortcut",
      description: "Show the runtime home page shortcut.",
    }),
    createShowShortcutToggle({
      key: "buttonPlaygroundHidden",
      tab: "general",
      section: "Navigation visibility",
      label: "Show Playground shortcut",
      description: "Show the GraphQL playground shortcut.",
    }),
    {
      key: "environmentSafetyBadge",
      tab: "general",
      section: "Environment safety",
      label: "Environment badge",
      description: "Show whether the current application is production, sandbox, or branch.",
      type: "toggle",
      defaultValue: false,
    },
    createShowShortcutToggle({
      key: "buttonBackOfficeHidden",
      tab: "betty5",
      section: "Navigation visibility",
      label: "Show Backoffice shortcut",
      description: "Show the Betty 5 back-office shortcut.",
    }),
    createShowShortcutToggle({
      key: "buttonB5Models",
      tab: "betty5",
      section: "Navigation visibility",
      label: "Show B5 models shortcut",
      description: "Show the legacy model overview shortcut.",
      defaultValue: true,
    }),
    createShowShortcutToggle({
      key: "buttonB5Monitoring",
      tab: "betty5",
      section: "Navigation visibility",
      label: "Show Monitoring shortcut",
      description: "Show the application monitoring shortcut.",
    }),
    {
      key: "extraHotfix",
      tab: "betty5",
      section: "Editor preferences",
      label: "Hotfix mode",
      description: "Set overrideSandbox and reload Betty 5 when changed.",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "extraAdvancedMode",
      tab: "betty5",
      section: "Editor preferences",
      label: "Always use advanced mode",
      description: "Set advancedOptions and reload Betty 5 when changed.",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "extraB5Highlighting",
      tab: "betty5",
      section: "Editor preferences",
      label: "Improved action highlighting",
      description: "Keep the selected Betty 5 action clearly highlighted while navigating action stacks.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "extraB5PasswordRevealer",
      tab: "betty5",
      section: "Editor preferences",
      label: "Reveal passwords",
      description: "Reveal masked configuration passwords and blur them until hovered.",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "extraB5VariableSearch",
      tab: "betty5",
      section: "Editor preferences",
      label: "Enhanced variable search",
      description:
        "Add reliable search fields and a wider layout to Betty 5 variable and model browsers.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "extraB5ModernBackoffice",
      tab: "betty5",
      section: "Editor preferences",
      label: "Modern back office style",
      description:
        "Show the classic Betty 5 back office in a cleaner, modern style in the colours of the selected theme, instead of its original look.",
      type: "toggle",
      defaultValue: true,
    },
    createFeatureFlagToggle({
      key: "featureFlagWorkflows",
      tab: "nextgen",
      section: "Actions",
      label: "Workflows",
      flag: "workflows",
    }),
    {
      key: "nextgenEditableActionPlayground",
      tab: "nextgen",
      section: "Actions",
      label: "Editable action playground",
      description:
        "Make test-value playground fields editable and add runtime request headers.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "nextgenActionTypeIcons",
      tab: "nextgen",
      section: "Actions",
      label: "Action type icons",
      description:
        "Show whether each action step uses an application, Block Store or native function.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "nextgenAlwaysShowActionName",
      tab: "nextgen",
      section: "Actions",
      label: "Always show action name",
      description:
        "Keep each action step's function name visible instead of only showing it on hover.",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "nextgenSubActionAutoName",
      tab: "nextgen",
      section: "Actions",
      label: "Name Sub Action steps automatically",
      description:
        "Set a Sub Action step label to the selected action name when its Action setting is chosen.",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "nextgenDuplicateActionStep",
      tab: "nextgen",
      section: "Actions",
      label: "Duplicate action steps",
      description:
        "Add a Duplicate button to the action-step editor that copies the step and its configuration.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "nextgenActionStepQuickActions",
      tab: "nextgen",
      section: "Actions",
      label: "Action step quick actions",
      description:
        "Show quick-action controls above an action step when hovering over it.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "nextgenActionStepCopyPaste",
      tab: "nextgen",
      section: "Actions",
      label: "Action step copy and paste",
      description:
        "Add Copy and Paste to the action-step quick actions. Paste requires a matching function type, name and version.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "nextgenActionStepHistory",
      tab: "nextgen",
      section: "Actions",
      label: "Action step undo and redo",
      description:
        "Record action-step creates, updates and deletes across reloads and browser restarts, with separate history for each action.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "nextgenActionStepHistoryLength",
      tab: "nextgen",
      section: "Actions",
      label: "Action step history length",
      description:
        "Maximum number of action-step changes retained for Undo and Redo.",
      type: "number",
      defaultValue: 20,
      min: 1,
      max: 50,
    },
    createNextgenNavigationToggle("nextgenNavigationActions", "Actions"),
    createNextgenNavigationToggle("nextgenNavigationPages", "Pages"),
    createNextgenNavigationToggle("nextgenNavigationModels", "Models"),
    createNextgenNavigationToggle("nextgenNavigationLogs", "Logs", true),
    createNextgenNavigationToggle("nextgenNavigationConfigurations", "Configurations"),
    createNextgenNavigationToggle("nextgenNavigationRoles", "Roles and permissions"),
    createNextgenNavigationToggle("nextgenNavigationTranslations", "Translations"),
    createNextgenNavigationToggle(
      "nextgenNavigationThemeBuilder",
      "Theme builder",
      false,
      "Theme builder",
    ),
    createShowShortcutToggle({
      key: "buttonRuntimeHidden",
      tab: "nextgen",
      section: "Page builder",
      label: "Show Runtime shortcut",
      description: "Show the current Page Builder page’s runtime shortcut.",
    }),
    createShowShortcutToggle({
      key: "buttonProcoderModeHidden",
      tab: "nextgen",
      section: "Page builder",
      label: "Show Pro-coder-mode shortcut",
      description: "Show the Page Builder to Pro-coder-mode shortcut.",
    }),
    createFeatureFlagToggle({
      key: "featureFlagTreeV1",
      tab: "nextgen",
      section: "Page builder",
      label: "Tree V1",
      flag: "treeV1",
    }),
    createFeatureFlagToggle({
      key: "featureFlagPageScore",
      tab: "nextgen",
      section: "Page builder",
      label: "Page Score",
      flag: "pageScore",
      defaultValue: true,
    }),
    createFeatureFlagToggle({
      key: "featureFlagV1FilterOption",
      tab: "nextgen",
      section: "Page builder",
      label: "Filter Option V1",
      flag: "V1_FILTER_OPTION",
    }),
    createFeatureFlagToggle({
      key: "featureFlagDisplayLogicV1",
      tab: "nextgen",
      section: "Page builder",
      label: "Display Logic V1",
      flag: "DISPLAY_LOGIC_V1",
    }),
    {
      key: "nextgenLogDumpDownloader",
      tab: "nextgen",
      section: "Logs",
      label: "Log dump downloader",
      description:
        "Add a CSV download button to grouped logs using the current filters.",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "extraPageUIRemoveUneditableLayer",
      tab: "uiBuilder",
      label: "Remove uneditable layer",
      description: "Remove the pretty-betty-mask overlay from the Betty 5 UI Builder preview.",
      type: "toggle",
      defaultValue: true,
    },
    createShowShortcutToggle({
      key: "buttonPagebuilderHidden",
      tab: "runtime",
      section: "Navigation",
      label: "Show Page Builder shortcut",
      description: "Show the runtime-to-Page-Builder shortcut.",
    }),
    createShowShortcutToggle({
      key: "buttonCopyBearerHidden",
      tab: "runtime",
      section: "Navigation",
      label: "Show Bearer shortcut",
      description: "Show the runtime bearer-token copy button.",
    }),
    createShowShortcutToggle({
      key: "buttonRuntimeInspectHidden",
      tab: "runtime",
      section: "Navigation",
      label: "Show Inspect shortcut",
      description:
        "Show the runtime inspector button. Hold Alt and hover a page to see its page builder components, their options and the page's data.",
    }),
    createFeatureFlagToggle({
      key: "featureFlagInteractionDebug",
      tab: "runtime",
      section: "Debugging",
      label: "Interactions debug",
      flag: "INTERACTIONS_DEBUG",
      defaultValue: true,
      siteType: SiteType.RUNTIME,
    }),
    createShowShortcutToggle({
      key: "buttonRuntimeModelSearchHidden",
      tab: "general",
      section: "Quick switcher+",
      label: "Show Quick switcher+",
      description: "Show the unified navigation and entity switcher button.",
    }),
    {
      key: "runtimeSearchResultTypes",
      tab: "general",
      section: "Quick switcher+",
      label: "Result types",
      description: "Drag result types into priority order and turn off the types you want to hide.",
      type: "sortable-list",
      items: QUICK_SWITCHER_RESULT_TYPES,
      defaultValue: QUICK_SWITCHER_RESULT_TYPES.map(({ id }) => ({
        id,
        enabled: true,
      })),
    },
    {
      key: "extraMenuHideModifier",
      tab: "shortcuts",
      label: "Temporarily hide navigation",
      description: "Hide the navigation bar while this key or key combination is held.",
      type: "shortcut",
      defaultValue: "Shift",
    },
    {
      key: "extraModelSearchShortcut",
      tab: "shortcuts",
      label: "Quick switcher+",
      description: "Open or close Quick switcher+.",
      type: "shortcut",
      defaultValue: "Ctrl+Shift+K",
    },
    {
      key: "extraCommandPaletteShortcut",
      tab: "shortcuts",
      label: "Command palette",
      description: "Search navigation destinations and Power Browser actions.",
      type: "shortcut",
      defaultValue: "Ctrl+Shift+U",
    },
    {
      key: "extraDialogCloseShortcut",
      tab: "shortcuts",
      label: "Close dialogs",
      description: "Close Power Browser dialogs.",
      type: "shortcut",
      defaultValue: "Escape",
    },
    {
      key: "extraMenuToggleShortcut",
      tab: "shortcuts",
      label: "Toggle navigation",
      description: "Show or hide the Power Browser navigation bar.",
      type: "shortcut",
      defaultValue: "Ctrl+Shift+M",
    },
    {
      key: "nextgenActionStepPasteShortcut",
      tab: "shortcuts",
      section: "Next-gen actions",
      label: "Show action-step paste points",
      description:
        "Show the round action-canvas paste buttons while this key or key combination is held.",
      type: "shortcut",
      defaultValue: "Ctrl",
    },
    {
      key: "nextgenActionStepUndoShortcut",
      tab: "shortcuts",
      section: "Next-gen actions",
      label: "Undo action-step change",
      description: "Undo the latest recorded Next-gen action-step change.",
      type: "shortcut",
      defaultValue: "Ctrl+Z",
    },
    {
      key: "nextgenActionStepRedoShortcut",
      tab: "shortcuts",
      section: "Next-gen actions",
      label: "Redo action-step change",
      description: "Redo the latest undone Next-gen action-step change.",
      type: "shortcut",
      defaultValue: "Ctrl+Shift+Z",
    },
  ]);

  // Capture the page's initial grouped-logs request before the async Power
  // Browser initialization begins.
  initializeNextgenLogDownloader();
  const APPLICATION_FAMILY_QUERY = `
    query applicationFamily($identifier: String!) {
        applicationFamily(identifier: $identifier) {
            ... on Application {
                id
                appUuid
                parentId
                identifier
                name
                isBranch
                url
                insertedAt
                launchDate
                initials
                pdmDaysRemaining
                lastMerge {
                    insertedAt
                }
                lastRollback {
                    insertedAt
                }
                permissions {
                    isBuilder
                    isMember
                }
                organization {
                    name
                    id
                }
                applicationZone {
                    id
                    label
                    name
                    skipSandboxName
                }
                parent {
                    id
                    name
                    identifier
                }
            }
        }
    }
  `;

  /**
   * Read a cookie from the current document.
   * @param {string} name
   * @return {string|null}
   */
  function getCookieValue(name) {
    const cookie = document.cookie
      .split("; ")
      .find((entry) => entry.startsWith(`${name}=`));

    if (!cookie) {
      return null;
    }

    return decodeURIComponent(cookie.slice(name.length + 1));
  }

  /**
   * Find the CSRF token used by Betty Blocks APIs.
   * @return {string|null}
   */
  function getCsrfToken() {
    return (
      document.querySelector(PowerBrowserSelectors.csrfMeta)?.content ||
      getCookieValue("x-csrf-token") ||
      getCookieValue("ide_csrf_token") ||
      getCookieValue("csrf_token") ||
      getCookieValue("_csrf_token")
    );
  }

  /**
   * Find the CSRF token for Next-gen API requests, falling back to the token
   * that the log downloader captured or found in page storage.
   * @return {string|null}
   */
  function getNextgenCsrfToken() {
    return getCsrfToken() || getNextgenLogCsrfToken();
  }

  /**
   * POST a GraphQL operation to the Next-gen meta API and return its data.
   * @param {object} body The JSON request body, keys in the order to send.
   * @param {object} options
   * @param {string} options.identifier
   * @param {string} [options.csrfToken] Sent only when present.
   * @param {string} [options.url]
   * @param {object} [options.init] Extra fetch options, such as `referrer`.
   * @param {function(string, object): Promise<Response>} [options.fetchWith]
   *   Defaults to the page's fetch, which passes Power Browser's own hooks.
   * @param {function(number): string} options.statusMessage
   * @param {function(object[]): string} [options.errorMessage]
   * @return {Promise<object>}
   */
  async function requestNextgenMetaGraphql(
    body,
    {
      identifier,
      csrfToken,
      url = `${location.origin}/api/meta/graphql`,
      init = {},
      fetchWith = (resource, options) => pageWindow.fetch(resource, options),
      statusMessage,
      errorMessage = (errors) =>
        errors.map((error) => error.message).join("; "),
    },
  ) {
    const response = await fetchWith(url, {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "*/*",
        "Content-Type": "application/json",
        "application-identifier": identifier,
        ...(csrfToken ? { "x-csrf-token": csrfToken } : {}),
      },
      ...init,
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      throw new Error(statusMessage(response.status));
    }
    const payload = await response.json();
    if (payload.errors?.length) {
      throw new Error(errorMessage(payload.errors));
    }
    return payload.data;
  }

  /**
   * Run an action-step GraphQL operation for the current application
   * through the page's fetch.
   * @param {string} operationName
   * @param {string} query
   * @param {object} variables
   * @return {Promise<object>}
   */
  async function requestNextgenActionStepGraphql(
    operationName,
    query,
    variables,
  ) {
    const identifier = currentPowerBrowserContext?.identifier;
    const csrfToken = getNextgenCsrfToken();
    if (!identifier || !csrfToken) {
      throw new Error("The application identifier or CSRF token is unavailable.");
    }
    return requestNextgenMetaGraphql(
      { operationName, query, variables },
      {
        identifier,
        csrfToken,
        statusMessage: (status) => `Betty Blocks returned status ${status}.`,
      },
    );
  }

  /**
   * Send a request through the userscript manager. The promise resolves with
   * every completed response, whatever its status, and rejects with the
   * error that `networkError` or `timeoutError` names: a message, or a
   * function that may report the failure before returning the Error.
   * @param {object} details GM_xmlhttpRequest details without callbacks; an
   *   empty `cookie` is left out.
   * @param {{networkError: string|function(): Error, timeoutError: string|function(): Error}} failures
   * @return {Promise<object>}
   */
  function sendUserscriptRequest(
    { cookie, ...details },
    { networkError, timeoutError },
  ) {
    const toError = (failure) =>
      typeof failure === "function" ? failure() : new Error(failure);
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        ...details,
        ...(cookie ? { cookie } : {}),
        onload: resolve,
        onerror: () => reject(toError(networkError)),
        ontimeout: () => reject(toError(timeoutError)),
      });
    });
  }

  /**
   * Perform an authenticated GraphQL request through the userscript manager.
   * @param {object} request
   * @param {string} request.url
   * @param {string} request.query
   * @param {object} [request.variables]
   * @param {string} [request.operationName]
   * @param {string} [request.csrfToken]
   * @param {object} [request.headers]
   * @param {number} [request.timeout]
   * @param {string} [request.cookie]
   * @return {Promise<object>}
   */
  async function requestGraphQL({
    url,
    query,
    variables = {},
    operationName,
    csrfToken = getCsrfToken(),
    headers = {},
    timeout = 10000,
    cookie = "",
  }) {
    try {
      if (typeof GM_xmlhttpRequest !== "function") {
        throw new Error("GM_xmlhttpRequest is unavailable.");
      }

      if (!url || !query) {
        throw new Error("A GraphQL URL and query are required.");
      }

      if (!csrfToken) {
        throw new Error("No CSRF token is available.");
      }

      updatePowerBrowserDiagnostic(
        "graphql",
        "loading",
        `${operationName || "GraphQL"} request in progress…`,
      );
      const response = await sendUserscriptRequest(
        {
          method: "POST",
          url,
          headers: {
            Accept: "*/*",
            "Content-Type": "application/json",
            "x-csrf-token": csrfToken,
            ...headers,
          },
          data: JSON.stringify({
            operationName,
            variables,
            query,
          }),
          timeout,
          anonymous: false,
          cookie,
        },
        {
          networkError: "GraphQL network request failed.",
          timeoutError: "GraphQL request timed out.",
        },
      );
      if (response.status < 200 || response.status >= 300) {
        const requestError = new Error(
          `GraphQL request failed with status ${response.status}.`,
        );
        requestError.status = response.status;
        requestError.finalUrl = response.finalUrl;
        throw requestError;
      }

      let graphqlError = null;
      let data;
      try {
        const payload = JSON.parse(response.responseText);

        if (payload.errors?.length) {
          graphqlError = new Error(
            payload.errors.map((error) => error.message).join("; "),
          );
          if (isPowerBrowserAuthenticationError(payload.errors)) {
            graphqlError.status = 401;
            graphqlError.authenticationError = true;
          }
        } else {
          updatePowerBrowserDiagnostic(
            "graphql",
            "success",
            `${operationName || "GraphQL"} request completed.`,
          );
          data = payload.data;
        }
      } catch (error) {
        throw new Error("Unable to parse the GraphQL response.", {
          cause: error,
        });
      }
      if (graphqlError) {
        throw graphqlError;
      }
      return data;
    } catch (error) {
      updatePowerBrowserDiagnostic(
        "graphql",
        "error",
        error.message,
        error,
      );
      throw error;
    }
  }

  /**
   * Read cookies belonging to the My Betty Blocks GraphQL endpoint.
   * @return {Promise<{csrfToken: string|null, cookieHeader: string, cookieNames: string[]}>}
   */
  function getMyBettyCookieContext() {
    const emptyContext = {
      csrfToken: null,
      cookieHeader: "",
      cookieNames: [],
    };
    if (
      typeof GM_cookie === "undefined" ||
      typeof GM_cookie.list !== "function"
    ) {
      return Promise.resolve(emptyContext);
    }

    return new Promise((resolve) => {
      GM_cookie.list(
        {
          url: "https://my.bettyblocks.com/api/graphql",
        },
        (cookies, error) => {
          if (error) {
            console.warn(
              "[Power Browser v2] Unable to read My Betty Blocks cookies.",
              error,
            );
            resolve(emptyContext);
            return;
          }

          const sortedCookies = [...cookies].sort(
            (left, right) =>
              String(right.path || "").length -
              String(left.path || "").length,
          );
          const preferredCookieNames = [
            "csrf_token",
            "_csrf_token",
            "CSRF-TOKEN",
            "XSRF-TOKEN",
            "xsrf-token",
          ];
          const csrfCookie =
            preferredCookieNames
              .map((name) =>
                sortedCookies.find((cookie) => cookie.name === name),
              )
              .find(Boolean) ||
            sortedCookies.find((cookie) =>
              /(?:csrf|xsrf)/i.test(cookie.name),
            );

          resolve({
            csrfToken: csrfCookie?.value
              ? decodeURIComponent(csrfCookie.value)
              : null,
            cookieHeader: sortedCookies
              .map((cookie) => `${cookie.name}=${cookie.value}`)
              .join("; "),
            cookieNames: sortedCookies.map((cookie) => cookie.name),
          });
        },
      );
    });
  }

  /**
   * Refreshes the access token in the existing My Betty Blocks session.
   * This mirrors the request made by the My Betty frontend before GraphQL.
   *
   * @param {string} cookieHeader
   * @returns {Promise<void>}
   */
  async function refreshMyBettySession(cookieHeader) {
    updateApplicationSwitcherStatus(
      "reauthenticating",
      "Trying to re-authenticate with My Betty Blocks…",
    );
    const requireManualLogin = (outcome, error) => {
      updateApplicationSwitcherStatus(
        "manual-login-required",
        `Automatic re-authentication ${outcome}. Visit my.bettyblocks.com, then reload this page.`,
      );
      return error;
    };
    const response = await sendUserscriptRequest(
      {
        method: "GET",
        url: "https://my.bettyblocks.com/api/auth/refresh",
        headers: {
          Accept: "application/json",
        },
        timeout: 10000,
        anonymous: false,
        cookie: cookieHeader,
      },
      {
        networkError: () =>
          requireManualLogin(
            "failed",
            new Error("Unable to refresh the My Betty session."),
          ),
        timeoutError: () =>
          requireManualLogin(
            "timed out",
            new Error("My Betty session refresh timed out."),
          ),
      },
    );
    if (response.status >= 200 && response.status < 300) {
      logger.debug("My Betty session refreshed.");
      updateApplicationSwitcherStatus(
        "loading",
        "Re-authentication succeeded. Loading sandbox information…",
      );
      return;
    }

    const refreshError = new Error(
      `My Betty session refresh failed with status ${response.status}.`,
    );
    refreshError.status = response.status;
    throw requireManualLogin("failed", refreshError);
  }

  /**
   * Retrieve authentication data belonging to the My Betty Blocks session.
   * @param {string} identifier
   * @param {boolean} [forceRefresh]
   * @return {Promise<{csrfToken: string, cookieHeader: string}>}
   */
  async function fetchMyBettyAuthContext(identifier, forceRefresh = false) {
    const initialContext = await getMyBettyCookieContext();

    if (
      !forceRefresh &&
      initialContext.csrfToken &&
      initialContext.cookieHeader
    ) {
      return initialContext;
    }

    if (forceRefresh) {
      await refreshMyBettySession(initialContext.cookieHeader);
      const refreshedContext = await getMyBettyCookieContext();
      if (refreshedContext.csrfToken && refreshedContext.cookieHeader) {
        return refreshedContext;
      }
    }

    const response = await sendUserscriptRequest(
      {
        method: "GET",
        url: `https://my.bettyblocks.com/applications/${encodeURIComponent(identifier)}`,
        headers: {
          Accept: "text/html",
        },
        timeout: 10000,
        anonymous: false,
        cookie: initialContext.cookieHeader,
      },
      {
        networkError: "Unable to connect to My Betty Blocks.",
        timeoutError: "My Betty Blocks token request timed out.",
      },
    );
    if (response.status < 200 || response.status >= 300) {
      throw new Error(
        `Unable to open My Betty Blocks (status ${response.status}).`,
      );
    }

    if (/(?:sign[_-]?in|login)/i.test(response.finalUrl || "")) {
      throw new Error(
        "Your My Betty Blocks session has expired. Sign in at my.bettyblocks.com and reload this page.",
      );
    }

    const page = new DOMParser().parseFromString(
      response.responseText,
      "text/html",
    );
    const refreshedContext = await getMyBettyCookieContext();
    const csrfToken =
      page.querySelector('meta[name="csrf-token"]')?.content ||
      refreshedContext.csrfToken ||
      initialContext.csrfToken;
    const cookieHeader =
      refreshedContext.cookieHeader ||
      initialContext.cookieHeader;

    if (!csrfToken || !cookieHeader) {
      throw new Error(
        "My Betty Blocks authentication cookies are unavailable. Sign in at my.bettyblocks.com and reload this page.",
      );
    }

    return {
      csrfToken,
      cookieHeader,
    };
  }

  /**
   * Fetch application-family information from My Betty Blocks.
   * @param {string} identifier
   * @param {boolean} [force]
   * @return {Promise<object|null>}
   */
  async function fetchApplicationFamily(identifier, force = false) {
    if (!identifier) {
      return null;
    }

    try {
      return await getCachedPowerBrowserData(
        applicationFamilyRequestCache,
        identifier,
        async () => {
          updatePowerBrowserDiagnostic(
            "applicationFamily",
            "loading",
            "Loading application-family data…",
          );
          updateApplicationSwitcherStatus(
            "loading",
            "Loading sandbox information…",
          );
          const requestApplicationFamily = (authContext) =>
            requestGraphQL({
              url: "https://my.bettyblocks.com/api/graphql",
              operationName: "applicationFamily",
              variables: { identifier },
              query: APPLICATION_FAMILY_QUERY,
              csrfToken: authContext.csrfToken,
              cookie: authContext.cookieHeader,
              headers: {
                Referer: `https://my.bettyblocks.com/applications/${encodeURIComponent(identifier)}`,
              },
            });
          let authContext =
            await fetchMyBettyAuthContext(identifier);
          let data;

          try {
            data = await requestApplicationFamily(authContext);
          } catch (error) {
            if (error?.status !== 401) {
              throw error;
            }

            authContext = await fetchMyBettyAuthContext(
              identifier,
              true,
            );

            try {
              data = await requestApplicationFamily(authContext);
            } catch (retryError) {
              if (retryError?.status === 401) {
                throw new Error(
                  "My Betty Blocks rejected the authenticated session. Sign in at https://my.bettyblocks.com and reload this page.",
                  { cause: retryError },
                );
              }

              throw retryError;
            }
          }

          const applicationFamily =
            data?.applicationFamily || null;
          if (
            applicationFamily &&
            !Array.isArray(applicationFamily) &&
            typeof applicationFamily !== "object"
          ) {
            reportPowerBrowserHealthIssue(
              "application-family",
              "My Betty returned an unexpected application-family response shape.",
            );
            throw new Error(
              "Unexpected application-family response shape.",
            );
          }
          updatePowerBrowserDiagnostic(
            "applicationFamily",
            applicationFamily ? "success" : "warning",
            applicationFamily
              ? `Loaded ${Array.isArray(applicationFamily) ? applicationFamily.length : 1} application-family entries.`
              : "No application-family data was returned.",
          );
          if (!applicationFamily) {
            updateApplicationSwitcherStatus(
              "manual-login-required",
              "No sandbox information was returned. Visit my.bettyblocks.com, then reload this page.",
            );
          }
          return applicationFamily;
        },
        force,
      );
    } catch (error) {
      updatePowerBrowserDiagnostic(
        "applicationFamily",
        "error",
        getPowerBrowserErrorMessage(
          error,
          "Unable to retrieve application-family data.",
        ),
        error,
      );
      updateApplicationSwitcherStatus(
        "manual-login-required",
        "Sandbox information could not be loaded automatically. Visit my.bettyblocks.com, then reload this page.",
      );
      console.warn(
        "[Power Browser v2] Unable to retrieve application-family data.",
        {
          identifier,
          error,
        },
      );
      return null;
    }
  }

  /**
   * Resolve the static artifact location for the current host.
   * Runtime artifacts for bettyblocks.com hosts are served from betty.app.
   * @return {string}
   */
  function resolveArtifactUrl() {
    const artifactHost = location.hostname.replace(
      /\.bettyblocks\.com$/i,
      ".betty.app",
    );
    return new URL(
      "/static/artifact.json",
      `${location.protocol}//${artifactHost}`,
    ).href;
  }

  /**
   * Retrieve and parse the current application's static artifact.
   * @param {boolean} [force]
   * @return {Promise<object|null>}
   */
  async function fetchArtifact(force = false) {
    const artifactUrl = resolveArtifactUrl();

    try {
      return await getCachedPowerBrowserData(
        artifactRequestCache,
        artifactUrl,
        async () => {
          updatePowerBrowserDiagnostic(
            "artifact",
            "loading",
            "Loading runtime artifact…",
          );
          const response = await fetch(artifactUrl, {
            // The betty.app artifact endpoint allows cross-origin requests with
            // a wildcard origin, which cannot be combined with credentials.
            credentials: "omit",
            cache: force ? "no-store" : "default",
          });

          if (!response.ok) {
            throw new Error(
              `Artifact request failed with status ${response.status}`,
            );
          }

          const artifactData = await response.json();
          if (!artifactData || typeof artifactData !== "object") {
            reportPowerBrowserHealthIssue(
              "artifact",
              "The runtime artifact response is not a JSON object.",
            );
            throw new Error("Unexpected runtime artifact response shape.");
          }
          updatePowerBrowserDiagnostic(
            "artifact",
            "success",
            "Runtime artifact loaded.",
          );
          return artifactData;
        },
        force,
      );
    } catch (error) {
      updatePowerBrowserDiagnostic(
        "artifact",
        "error",
        getPowerBrowserErrorMessage(error, "Unable to retrieve the artifact."),
        error,
      );
      console.warn("[Power Browser v2] Unable to retrieve the artifact.", {
        artifactUrl,
        error,
      });
      return null;
    }
  }

  /**
   * Refreshes the artifact when a family merge is newer than its cache entry.
   *
   * @param {object|null} artifactData
   * @param {object|object[]|null} applicationFamily
   * @returns {Promise<object|null>}
   */
  async function ensureArtifactFreshAfterFamilyMerge(
    artifactData,
    applicationFamily,
  ) {
    const applications = toApplicationFamilyList(applicationFamily);
    const latestMergeTimestamp = Math.max(
      0,
      ...applications.map((application) => {
        const timestamp = Date.parse(
          application?.lastMerge?.insertedAt || "",
        );
        return Number.isNaN(timestamp) ? 0 : timestamp;
      }),
    );
    if (!latestMergeTimestamp) {
      return artifactData;
    }

    const artifactUrl = resolveArtifactUrl();
    const cacheEntry = artifactRequestCache.get(artifactUrl);
    const artifactCachedAt = cacheEntry?.cachedAt || 0;
    if (
      artifactCachedAt &&
      latestMergeTimestamp <= artifactCachedAt
    ) {
      return artifactData;
    }

    updatePowerBrowserDiagnostic(
      "artifact",
      "loading",
      "A newer sandbox merge was detected; refreshing the artifact…",
    );
    const refreshedArtifact = await fetchArtifact(true);
    if (!refreshedArtifact) {
      return artifactData;
    }

    const refreshedCacheEntry =
      artifactRequestCache.get(artifactUrl);
    if (refreshedCacheEntry) {
      // A merge timestamp can be slightly ahead of the browser clock. Since
      // this fetch happened after observing it, treat that merge as covered.
      refreshedCacheEntry.cachedAt = Math.max(
        refreshedCacheEntry.cachedAt || 0,
        latestMergeTimestamp,
      );
    }
    updatePowerBrowserDiagnostic(
      "artifact",
      "success",
      "Artifact refreshed after a newer merge to parent.",
    );
    return refreshedArtifact;
  }

  /**
   * Detect the Betty Blocks site type using the current URL and page globals.
   * @param {object|null} artifactData
   * @return {string}
   */
  function detectSiteType(artifactData) {
    if (location.pathname.includes("/api/runtime/")) {
      return SiteType.PLAYGROUND;
    }

    if (
      location.hostname.endsWith(".bettyblocks.com") &&
      location.pathname.startsWith("/app/")
    ) {
      return SiteType.NEXTGEN;
    }

    if (location.hostname.endsWith(".bettyblocks.com")) {
      return SiteType.BETTY5;
    }

    if (pageWindow.Betty) {
      return SiteType.BETTY5;
    }

    if (pageWindow.artifact || artifactData) {
      return SiteType.RUNTIME;
    }

    return SiteType.UNKNOWN;
  }

  /**
   * Resolve the application identifier from the artifact, Betty 5, or hostname.
   * @param {object|null} artifactData
   * @return {string|null}
   */
  function resolveApplicationIdentifier(artifactData) {
    if (artifactData?.applicationIdentifier || artifactData?.appIdentifier) {
      return artifactData.applicationIdentifier || artifactData.appIdentifier;
    }

    if (pageWindow.Betty?.application_identifier) {
      return pageWindow.Betty.application_identifier;
    }

    const [subdomain] = location.hostname.split(".");
    return subdomain && subdomain !== "www" ? subdomain : null;
  }

  /**
   * Create the navigator immediately in its loading state.
   * @return {object}
   */
  function isPointNearNavigationElement(x, y, element, margin = 16) {
    const rect = element.getBoundingClientRect();
    return (
      x >= rect.left - margin &&
      x <= rect.right + margin &&
      y >= rect.top - margin &&
      y <= rect.bottom + margin
    );
  }

  /**
   * Sets the tooltip of a navigator bar control. The bar shows it on hover
   * and keyboard focus; it replaces the native title tooltip.
   *
   * @param {HTMLElement} control
   * @param {string|null} text
   * @returns {void}
   */
  function setNavigatorTooltip(control, text) {
    control.removeAttribute("title");
    if (text) {
      control.dataset.powerBrowserTooltip = text;
    } else {
      delete control.dataset.powerBrowserTooltip;
    }
  }

  function isNavigatorElementShown(element) {
    return (
      !element.hidden &&
      !element.classList.contains("power-browser-hidden-v2") &&
      !element.classList.contains("power-browser-setting-hidden-v2")
    );
  }

  /**
   * Creates a dock control with its icon and a label. The label stays the
   * accessible name when the bar shows icons only.
   */
  function createNavigatorControl(tagName, id, label, icon, showLabel) {
    const control = el(tagName, {
      id,
      className: [
        "power-browser-nav-item-v2",
        showLabel ? "power-browser-nav-labelled-v2" : "",
      ]
        .filter(Boolean)
        .join(" "),
    });
    control.innerHTML = `${icon}<span class="power-browser-nav-label-v2">${label}</span>`;
    if (tagName === "button") {
      control.type = "button";
    }
    setNavigatorTooltip(control, label);
    return control;
  }

  /**
   * Shows one tooltip below the hovered or keyboard-focused control of the
   * bar, kept inside the viewport. It hides on Escape, on click and when
   * the pointer leaves both the control and the tooltip.
   */
  function initializeNavigatorTooltip(navigatorBar, dropdown, stateSwitcher) {
    const tooltip = el("divider", {
      id: "power-browser-nav-tooltip-v2",
      className: "power-browser-nav-tooltip-v2",
      role: "tooltip",
      hidden: true,
    });
    navigatorBar.appendChild(tooltip);
    let target = null;
    let hideTimer = null;

    const clearHideTimer = () => {
      window.clearTimeout(hideTimer);
      hideTimer = null;
    };
    const hide = () => {
      clearHideTimer();
      if (target?.getAttribute("aria-describedby") === tooltip.id) {
        target.removeAttribute("aria-describedby");
      }
      target = null;
      tooltip.hidden = true;
    };
    const getText = (control) => {
      const text = control.dataset.powerBrowserTooltip || "";
      const label = control.querySelector(".power-browser-nav-label-v2");
      const labelShown = Boolean(label && label.offsetWidth > 1);
      // A tooltip that only repeats a visible label adds nothing.
      return labelShown && label.textContent.trim() === text ? "" : text;
    };
    const show = (control) => {
      clearHideTimer();
      const text = getText(control);
      if (
        !text ||
        (stateSwitcher.contains(control) &&
          (stateSwitcher.classList.contains("open") ||
            stateSwitcher.dataset.status !== "ready"))
      ) {
        hide();
        return;
      }
      if (target !== control) {
        hide();
      }
      target = control;
      tooltip.textContent = text;
      tooltip.hidden = false;
      if (!control.hasAttribute("aria-describedby")) {
        control.setAttribute("aria-describedby", tooltip.id);
      }
      const barRect = navigatorBar.getBoundingClientRect();
      const controlRect = control.getBoundingClientRect();
      const margin = 8;
      const left = Math.max(
        margin,
        Math.min(
          controlRect.left + controlRect.width / 2 - tooltip.offsetWidth / 2,
          window.innerWidth - margin - tooltip.offsetWidth,
        ),
      );
      tooltip.style.left = `${left - barRect.left}px`;
      tooltip.style.top = `${controlRect.bottom - barRect.top + 10}px`;
    };
    const scheduleHide = () => {
      clearHideTimer();
      hideTimer = window.setTimeout(hide, 120);
    };
    const findControl = (node) =>
      node instanceof Element
        ? node.closest("[data-power-browser-tooltip]")
        : null;

    dropdown.addEventListener("pointerover", (event) => {
      const control = findControl(event.target);
      if (control && dropdown.contains(control)) {
        show(control);
      }
    });
    dropdown.addEventListener("pointerout", (event) => {
      if (
        target &&
        !target.contains(event.relatedTarget) &&
        !tooltip.contains(event.relatedTarget)
      ) {
        scheduleHide();
      }
    });
    tooltip.addEventListener("pointerenter", clearHideTimer);
    tooltip.addEventListener("pointerleave", scheduleHide);
    dropdown.addEventListener("focusin", (event) => {
      const control = findControl(event.target);
      if (control?.matches(":focus-visible")) {
        show(control);
      }
    });
    dropdown.addEventListener("focusout", hide);
    dropdown.addEventListener("click", hide);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && target) {
        hide();
      }
    });
    window.addEventListener("scroll", hide, { capture: true, passive: true });
    window.addEventListener("resize", hide);

    return {
      tooltip,
      // Shows a changed tooltip, such as the bearer copy feedback, while
      // its control is still hovered or focused.
      refresh(control) {
        if (
          control === target ||
          control.matches(":hover, :focus-visible")
        ) {
          show(control);
        }
      },
    };
  }

  function initializeNavigator() {
    const navigatorBar = el("divider", {
      id: "navigatorBar",
      className: "nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b",
      "aria-busy": "true",
    });
    const dropdown = el("divider", {
      id: "dropdownMenu",
      className: "dropdown-1aaab757-b16d-413a-9499-a72197bb1732",
    });

    const autoHideHandle = el(
      "button",
      {
        type: "button",
        className: "power-browser-navigation-handle-v2",
        hidden: true,
        "aria-controls": dropdown.id,
        "aria-expanded": "false",
        "aria-label": "Reveal navigation bar",
      },
      el("span", {
        className: "power-browser-navigation-handle-tab-v2",
        innerHTML: SvgIcons.chevronDown,
      }),
    );

    let autoHideCloseTimer = null;
    const clearAutoHideCloseTimer = () => {
      if (autoHideCloseTimer !== null) {
        window.clearTimeout(autoHideCloseTimer);
        autoHideCloseTimer = null;
      }
    };
    const setAutoHideOpen = (open) => {
      clearAutoHideCloseTimer();
      const expanded =
        navigatorBar.classList.contains(
          "power-browser-navigation-auto-hide-v2",
        ) && Boolean(open);
      navigatorBar.classList.toggle(
        "power-browser-navigation-open-v2",
        expanded,
      );
      autoHideHandle.setAttribute("aria-expanded", String(expanded));
      autoHideHandle.setAttribute(
        "aria-label",
        expanded ? "Navigation bar revealed" : "Reveal navigation bar",
      );
    };

    const isPointerNearNavigation = (event) => {
      const proximityElements = navigatorBar.classList.contains(
        "power-browser-navigation-open-v2",
      )
        ? [autoHideHandle, dropdown]
        : [autoHideHandle];
      return proximityElements.some((element) =>
        isPointNearNavigationElement(
          event.clientX,
          event.clientY,
          element,
        ),
      );
    };
    const scheduleAutoHideClose = () => {
      clearAutoHideCloseTimer();
      autoHideCloseTimer = window.setTimeout(() => {
        autoHideCloseTimer = null;
        if (!navigatorBar.contains(document.activeElement)) {
          setAutoHideOpen(false);
        }
      }, 160);
    };

    navigatorBar.addEventListener("pointerenter", () => setAutoHideOpen(true));
    navigatorBar.addEventListener("pointerleave", (event) => {
      if (isPointerNearNavigation(event)) {
        clearAutoHideCloseTimer();
        return;
      }
      scheduleAutoHideClose();
    });
    document.addEventListener("pointermove", (event) => {
      if (
        !navigatorBar.classList.contains(
          "power-browser-navigation-auto-hide-v2",
        ) ||
        navigatorBar.contains(document.activeElement)
      ) {
        return;
      }

      if (isPointerNearNavigation(event)) {
        setAutoHideOpen(true);
      } else if (
        navigatorBar.classList.contains(
          "power-browser-navigation-open-v2",
        ) &&
        autoHideCloseTimer === null
      ) {
        scheduleAutoHideClose();
      }
    });
    navigatorBar.addEventListener("focusin", () => setAutoHideOpen(true));
    navigatorBar.addEventListener("focusout", (event) => {
      if (!navigatorBar.contains(event.relatedTarget)) {
        scheduleAutoHideClose();
      }
    });
    autoHideHandle.addEventListener("click", () => setAutoHideOpen(true));

    const controls = new Map();
    const groups = new Map(
      NavigatorGroups.map((group) => [
        group,
        el("divider", {
          className: "power-browser-dock-group-v2",
          dataset: { group },
        }),
      ]),
    );

    NavigatorItems.forEach((item) => {
      const control = createNavigatorControl(
        item.button ? "button" : "a",
        item.id,
        item.label,
        item.icon,
        item.showLabel ?? item.group === "destinations",
      );
      setNavigatorControlDisabled(control, true);

      if (item.dynamic) {
        control.classList.add("power-browser-hidden-v2");
      }

      groups.get(item.group).appendChild(control);
      controls.set(item.id, control);
    });

    const stateSwitcher = el("div", {
      id: "sandboxSwitcher",
      className: "power-browser-state-switcher-v2",
    });
    const stateToggle = el("button", {
      type: "button",
      className:
        "power-browser-nav-item-v2 power-browser-nav-labelled-v2 power-browser-state-toggle-v2",
      "aria-expanded": "false",
      "aria-label": "Sandbox switcher",
      innerHTML: `${SvgIcons.switch}<span class="power-browser-nav-label-v2 power-browser-state-toggle-label-v2">Sandbox switcher</span><span class="power-browser-state-toggle-chevron-v2">${SvgIcons.chevronDown}</span>`,
    });
    setNavigatorControlDisabled(stateToggle, true);
    const stateToggleLabel = stateToggle.querySelector(
      ".power-browser-state-toggle-label-v2",
    );
    const stateMenu = el("div", {
      id: "power-browser-state-menu-v2",
      className: "power-browser-state-menu-v2",
    });
    stateToggle.setAttribute("aria-controls", stateMenu.id);

    const stateStatusMessage = el("span", {
      textContent: "Loading sandbox information…",
    });
    const stateRetryButton = el("button", {
      type: "button",
      className: "power-browser-button-v2",
      textContent: "Retry",
      onClick: () => {
        void retryApplicationSwitcherAuthentication();
      },
    });
    const openMyBettyButton = el("button", {
      type: "button",
      className: "power-browser-button-v2",
      textContent: "Open My Betty",
      onClick: () => {
        const url = "https://my.bettyblocks.com";
        if (typeof globalThis.GM_openInTab === "function") {
          globalThis.GM_openInTab(url, {
            active: true,
            insert: true,
          });
        } else {
          window.open(url, "_blank", "noopener,noreferrer");
        }
      },
    });
    const stateStatusPopover = el(
      "div",
      {
        id: "power-browser-state-status-v2",
        className: "power-browser-state-status-v2",
        role: "status",
        "aria-live": "polite",
      },
      [
        el("strong", { textContent: "Sandbox switcher" }),
        stateStatusMessage,
        el("div", { className: "power-browser-state-status-actions-v2" }, [
          stateRetryButton,
          openMyBettyButton,
        ]),
      ],
    );

    stateToggle.addEventListener("click", () => {
      const isOpen = stateSwitcher.classList.toggle("open");
      stateToggle.setAttribute("aria-expanded", String(isOpen));
    });
    stateToggle.setAttribute("aria-describedby", stateStatusPopover.id);
    stateSwitcher.append(stateToggle, stateMenu, stateStatusPopover);

    const environmentBadge = el("span", {
      id: "environmentBadge",
      className: "power-browser-environment-badge-v2",
      hidden: true,
    });
    groups.get("context").append(stateSwitcher, environmentBadge);

    const settingsButton = createNavigatorControl(
      "button",
      "settingsButton",
      "Settings",
      SvgIcons.settings,
      false,
    );
    settingsButton.disabled = true;
    settingsButton.classList.add(NAV_DISABLED_CLASS);
    groups.get("tools").appendChild(settingsButton);

    dropdown.append(...groups.values());
    navigatorBar.append(dropdown, autoHideHandle);
    (document.body || document.documentElement).appendChild(navigatorBar);

    const tooltip = initializeNavigatorTooltip(
      navigatorBar,
      dropdown,
      stateSwitcher,
    );
    const updateDockGroups = () => {
      const items = [...groups].flatMap(([group, element]) =>
        [...element.children].map((child) => ({
          group,
          visible: isNavigatorElementShown(child),
        })),
      );
      const divided = new Set(getDockDividerGroups(NavigatorGroups, items));
      groups.forEach((element, group) => {
        const empty = !items.some(
          (item) => item.group === group && item.visible,
        );
        if (element.hidden !== empty) {
          element.hidden = empty;
        }
        element.classList.toggle(
          "power-browser-dock-group-divided-v2",
          divided.has(group),
        );
      });
      markWrappedDockGroups();
    };
    // On a narrow page the dock wraps; a group that starts a new line hides
    // its divider but keeps the space, so the wrapping does not change.
    const markWrappedDockGroups = () => {
      let previousTop = null;
      groups.forEach((element) => {
        if (element.hidden) {
          return;
        }
        element.classList.toggle(
          "power-browser-dock-group-wrapped-v2",
          previousTop !== null && element.offsetTop > previousTop + 4,
        );
        previousTop = element.offsetTop;
      });
    };
    new ResizeObserver(markWrappedDockGroups).observe(dropdown);
    new MutationObserver((records) => {
      updateDockGroups();
      records
        .filter(
          ({ attributeName }) =>
            attributeName === "data-power-browser-tooltip",
        )
        // After the click that changed the text has finished, because the
        // click itself hides the tooltip.
        .forEach(({ target }) =>
          window.setTimeout(() => tooltip.refresh(target), 0),
        );
    }).observe(dropdown, {
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "hidden", "data-power-browser-tooltip"],
    });
    updateDockGroups();

    document.addEventListener("click", (event) => {
      if (!stateSwitcher.contains(event.target)) {
        stateSwitcher.classList.remove("open");
        stateToggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && stateSwitcher.classList.contains("open")) {
        stateSwitcher.classList.remove("open");
        stateToggle.setAttribute("aria-expanded", "false");
        stateToggle.focus();
      }
    });

    return {
      navigatorBar,
      autoHideHandle,
      dropdown,
      controls,
      stateSwitcher,
      stateToggle,
      stateToggleLabel,
      stateMenu,
      stateStatusPopover,
      stateStatusMessage,
      stateRetryButton,
      environmentBadge,
    };
  }

  const POWER_BROWSER_NAVIGATION_HIDDEN_KEY =
    "powerBrowserNavigationHidden";

  function applyPersistentNavigatorVisibility(navigator, hidden) {
    navigator.navigatorBar.classList.toggle(
      "power-browser-setting-hidden-v2",
      Boolean(hidden),
    );
  }

  function togglePersistentNavigatorVisibility(navigator) {
    const hidden = !Boolean(
      GM_getValue(POWER_BROWSER_NAVIGATION_HIDDEN_KEY, false),
    );
    GM_setValue(POWER_BROWSER_NAVIGATION_HIDDEN_KEY, hidden);
    applyPersistentNavigatorVisibility(navigator, hidden);
  }

  function getSettingDefinition(key) {
    return SettingsDefinitions.find((setting) => setting.key === key) || null;
  }

  function getGlobalSettingValue(key) {
    const definition = getSettingDefinition(key);
    return GM_getValue(key, definition?.defaultValue);
  }

  function getApplicationProfiles() {
    const profiles = GM_getValue("powerBrowserApplicationProfiles", {});
    return profiles && typeof profiles === "object" && !Array.isArray(profiles)
      ? profiles
      : {};
  }

  function getSettingValue(key) {
    const identifier = currentPowerBrowserContext?.identifier;
    return resolveEffectiveSetting(
      getGlobalSettingValue(key),
      getApplicationProfiles(),
      identifier,
      key,
    );
  }

  function getEditableSettingValue(key) {
    const identifier = currentPowerBrowserContext?.identifier;
    const scope = GM_getValue("powerBrowserSettingsWriteScope", "global");
    return resolveEditableSetting(
      scope,
      getGlobalSettingValue(key),
      getApplicationProfiles(),
      identifier,
      key,
    );
  }

  function hasCurrentApplicationSettingOverride(key) {
    return hasApplicationOverride(
      getApplicationProfiles(),
      currentPowerBrowserContext?.identifier,
      key,
    );
  }

  function setSettingValue(key, value) {
    const identifier = currentPowerBrowserContext?.identifier;
    const scope = GM_getValue("powerBrowserSettingsWriteScope", "global");
    if (scope === "application" && identifier) {
      GM_setValue(
        "powerBrowserApplicationProfiles",
        setApplicationOverride(
          getApplicationProfiles(),
          identifier,
          key,
          value,
        ),
      );
      return;
    }
    GM_setValue(key, value);
  }

  function clearCurrentApplicationSettingOverride(key) {
    const identifier = currentPowerBrowserContext?.identifier;
    if (!identifier) {
      return false;
    }
    const profiles = getApplicationProfiles();
    if (!hasApplicationOverride(profiles, identifier, key)) {
      return false;
    }
    GM_setValue(
      "powerBrowserApplicationProfiles",
      removeApplicationOverride(profiles, identifier, key),
    );
    return true;
  }

  const POWER_BROWSER_THEMES = Object.freeze(["light", "dark", "betty"]);

  /**
   * Returns the theme, or the light theme for a value that is not one.
   *
   * @returns {"light"|"dark"|"betty"}
   */
  function normalizePowerBrowserTheme(theme) {
    return POWER_BROWSER_THEMES.includes(theme) ? theme : "light";
  }

  /**
   * Returns the selected theme and migrates the former dark-mode toggle.
   *
   * @returns {"light"|"dark"|"betty"}
   */
  function getPowerBrowserTheme(editable = false) {
    const storedTheme = GM_getValue("themeMode", null);
    if (!POWER_BROWSER_THEMES.includes(storedTheme)) {
      const legacyDarkMode = GM_getValue("themeDarkMode", null);
      if (legacyDarkMode !== null) {
        GM_setValue(
          "themeMode",
          legacyDarkMode === true ? "dark" : "light",
        );
        GM_deleteValue("themeDarkMode");
      }
    }

    return normalizePowerBrowserTheme(
      editable
        ? getEditableSettingValue("themeMode")
        : getSettingValue("themeMode"),
    );
  }

  const SETTINGS_SIZE_VALUES = Object.freeze([
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
  ]);

  function migrateLegacySeniorDeveloperMode() {
    const legacyValue = GM_getValue("seniorDeveloperMode", null);
    if (legacyValue === null) {
      return;
    }

    if (legacyValue === true) {
      if (GM_getValue("settingsDialogSize", null) === null) {
        GM_setValue("settingsDialogSize", "lg");
      }
      if (GM_getValue("settingsTextSize", null) === null) {
        GM_setValue("settingsTextSize", "lg");
      }
    }
    GM_deleteValue("seniorDeveloperMode");
  }

  function getSettingsSize(key, editable = false) {
    const value = editable
      ? getEditableSettingValue(key)
      : getSettingValue(key);
    return SETTINGS_SIZE_VALUES.includes(value) ? value : "md";
  }

  function applyNavigatorAppearanceMode(
    navigator,
    mode = getSettingValue("navigationBarStyle"),
  ) {
    const autoHide = mode === "auto-hide";
    navigator.navigatorBar.classList.toggle(
      "power-browser-navigation-auto-hide-v2",
      autoHide,
    );
    navigator.navigatorBar.classList.remove(
      "power-browser-navigation-open-v2",
    );
    navigator.autoHideHandle.hidden = !autoHide;
    navigator.autoHideHandle.setAttribute("aria-expanded", "false");
    navigator.autoHideHandle.setAttribute(
      "aria-label",
      "Reveal navigation bar",
    );
  }

  function applyPowerBrowserThemeClasses(
    element,
    theme = getPowerBrowserTheme(),
  ) {
    element.classList.toggle("power-browser-dark-v2", theme === "dark");
    element.classList.toggle(
      "power-browser-betty-theme-v2",
      theme === "betty",
    );
  }

  function applyAppearanceSettings(navigator) {
    migrateLegacySeniorDeveloperMode();
    const theme = getPowerBrowserTheme();
    const iconOnly = Boolean(getSettingValue("iconOnlyMode"));
    const dialogSize = getSettingsSize("settingsDialogSize");
    const textSize = getSettingsSize("settingsTextSize");
    const showSandboxName =
      iconOnly &&
      Boolean(
        getSettingValue(
          "sandboxSwitcherShowApplicationName",
        ),
      );
    const themedSurfaces = [
      navigator.navigatorBar,
      modelSearchState?.dialog,
      artifactExplorerState?.dialog,
      runtimeInspectorState?.root,
      commandPaletteState?.dialog,
      powerBrowserEducationState?.dialog,
      settingsState?.dialog,
    ].filter(Boolean);

    themedSurfaces.forEach((surface) =>
      applyPowerBrowserThemeClasses(surface, theme),
    );
    navigator.navigatorBar.classList.toggle(
      "power-browser-icon-only-v2",
      iconOnly,
    );
    navigator.navigatorBar.classList.toggle(
      "power-browser-show-sandbox-name-v2",
      showSandboxName,
    );
    applyNavigatorAppearanceMode(navigator);
    if (settingsState?.dialog) {
      settingsState.dialog.dataset.dialogSize = dialogSize;
      settingsState.dialog.dataset.textSize = textSize;
    }
  }

  function applyNavigatorVisibilitySettings(navigator) {
    const controlSettings = {
      buttonOrganizationHidden: "organizationButton",
      buttonHomePageHidden: "homePageButton",
      buttonBackOfficeHidden: "backOfficeButton",
      buttonB5Models: "b5Models",
      buttonB5Monitoring: "monitoringButton",
      buttonPlaygroundHidden: "playgroundButton",
      buttonRuntimeHidden: "buttonRuntime",
      buttonPagebuilderHidden: "buttonPagebuilder",
      buttonProcoderModeHidden: "buttonProcoderMode",
      buttonCopyBearerHidden: "buttonCopyBearer",
      buttonRuntimeInspectHidden: "buttonRuntimeInspect",
      buttonRuntimeModelSearchHidden: "buttonRuntimeModelSearch",
    };

    Object.entries(controlSettings).forEach(([settingKey, controlId]) => {
      navigator.controls
        .get(controlId)
        ?.classList.toggle(
          "power-browser-setting-hidden-v2",
          Boolean(getSettingValue(settingKey)),
        );
    });
    const nextgenNavigationSettings = {
      nextgenNavigationActions: "nextgenActionsButton",
      nextgenNavigationPages: "nextgenPagesButton",
      nextgenNavigationModels: "nextgenModelsButton",
      nextgenNavigationLogs: "nextgenLogsButton",
      nextgenNavigationConfigurations: "nextgenConfigurationsButton",
      nextgenNavigationRoles: "nextgenRolesButton",
      nextgenNavigationTranslations: "nextgenTranslationsButton",
      nextgenNavigationThemeBuilder: "nextgenThemeBuilderButton",
    };
    Object.entries(nextgenNavigationSettings).forEach(
      ([settingKey, controlId]) => {
        navigator.controls
          .get(controlId)
          ?.classList.toggle(
            "power-browser-setting-hidden-v2",
            !getSettingValue(settingKey),
          );
      },
    );
    navigator.stateSwitcher.classList.toggle(
      "power-browser-setting-hidden-v2",
      Boolean(getSettingValue("sandboxSwitcherHidden")),
    );
  }

  function applyFeatureFlagSettings(siteType) {
    SettingsDefinitions.filter(
      (definition) =>
        definition.flag && definition.siteTypes?.includes(siteType),
    ).forEach((definition) => {
      if (getSettingValue(definition.key)) {
        localStorage.setItem(definition.flag, "true");
      } else {
        localStorage.removeItem(definition.flag);
      }
    });
  }

  function setBooleanCookie(name, enabled) {
    if (enabled) {
      document.cookie = `${name}=true;path=/;SameSite=Lax`;
    } else {
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
    }
  }

  function updateSettingsReloadNotice() {
    if (!settingsState?.reloadAlert) {
      return;
    }

    const labels = {
      extraHotfix: "Hotfix mode",
      extraAdvancedMode: "Always advanced mode",
    };
    const changedSettings = [...pendingReloadSettings].map(
      (key) => labels[key] || key,
    );
    const hasPendingReload = changedSettings.length > 0;

    settingsState.reloadAlert.classList.toggle(
      "open",
      hasPendingReload,
    );
    settingsState.reloadText.textContent = hasPendingReload
      ? `${changedSettings.join(" and ")} changed. Reload the page when you are ready to apply the new state.`
      : "";
  }

  function applyHotfixMenuState() {
    const hotfixEnabled =
      currentPowerBrowserContext?.siteType === SiteType.BETTY5 &&
      Boolean(getSettingValue("extraHotfix"));
    ["navigatorBar", "dropdownMenu"].forEach((elementId) => {
      document
        .getElementById(elementId)
        ?.classList.toggle(
          "power-browser-hotfix-active-v2",
          hotfixEnabled,
        );
    });
  }

  function applyBetty5Setting(key, value) {
    if (currentPowerBrowserContext?.siteType !== SiteType.BETTY5) {
      return;
    }

    const cookieName =
      key === "extraHotfix"
        ? "overrideSandbox"
        : key === "extraAdvancedMode"
          ? "advancedOptions"
          : null;

    if (!cookieName) {
      return;
    }

    const currentlyEnabled = Boolean(getCookieValue(cookieName));
    const desiredValue = Boolean(value);

    if (!betty5ReloadBaselines.has(key)) {
      betty5ReloadBaselines.set(key, currentlyEnabled);
    }

    if (currentlyEnabled !== desiredValue) {
      setBooleanCookie(cookieName, desiredValue);
    }

    if (desiredValue !== betty5ReloadBaselines.get(key)) {
      pendingReloadSettings.add(key);
    } else {
      pendingReloadSettings.delete(key);
    }

    updateSettingsReloadNotice();
  }

  function refreshBetty5ActionHighlighting() {
    const stackedViews = Object.values(
      pageWindow.Betty?.trail_view?.children?._views || {},
    );

    if (!stackedViews.length) {
      clearTimeout(betty5HighlightRetry);
      betty5HighlightRetry = setTimeout(() => {
        if (getSettingValue("extraB5Highlighting")) {
          refreshBetty5ActionHighlighting();
        }
      }, 250);
      return;
    }

    const actionIds = stackedViews.map(
      (view) => view.model?.attributes?.action_id,
    );
    const selectedRecordIds = stackedViews.map(
      (view) => view.model?.attributes?.selected_record_id,
    );

    actionIds.forEach((actionId, index) => {
      if (actionId === undefined) {
        return;
      }

      const actionView = stackedViews[index];
      const nextView = stackedViews[index + 1];
      const actionElements = [
        ...(actionView?.body?.el?.getElementsByClassName("event") || []),
      ];

      if (!nextView) {
        actionElements
          .find((element) => element.classList.contains("active"))
          ?.classList.remove("active");
        return;
      }

      const selectedAction = actionElements.find(
        (element) =>
          element.dataset.id === String(selectedRecordIds[index + 1]),
      );

      if (!selectedAction) {
        return;
      }

      actionElements
        .find((element) => element.classList.contains("active"))
        ?.classList.remove("active");
      selectedAction.classList.add("active");
    });
  }

  function applyBetty5ActionHighlighting() {
    const enabled =
      currentPowerBrowserContext?.siteType === SiteType.BETTY5 &&
      !location.hash.startsWith("#pages_overview") &&
      Boolean(getSettingValue("extraB5Highlighting"));

    document.documentElement.classList.toggle(
      "power-browser-b5-highlighting-v2",
      enabled,
    );
    clearTimeout(betty5HighlightRetry);

    if (!enabled) {
      document
        .querySelectorAll("div.event.active")
        .forEach((element) => element.classList.remove("active"));
      return;
    }

    refreshBetty5ActionHighlighting();

  }

  let betty5PasswordRevealFrame = 0;

  function getCurrentBetty5ConfigurationPassword() {
    const configurations = pageWindow.Betty?.Cache?.configurations?.models;

    if (!Array.isArray(configurations)) {
      return null;
    }

    const possibleIds = [
      location.hash.split("/").filter(Boolean).at(-1),
      location.pathname.split("/").filter(Boolean).at(-1),
      document.URL.split("/").filter(Boolean).at(-1),
    ].filter(Boolean);
    const configuration = configurations.find((model) =>
      possibleIds.includes(String(model?.attributes?.id)),
    );
    const settings = configuration?.attributes?.settings;

    if (!settings || typeof settings !== "object") {
      return null;
    }

    const passwordKey = Object.keys(settings).find((key) =>
      key.toLowerCase().includes("password"),
    );
    const password = passwordKey ? settings[passwordKey] : null;
    return password == null ? null : String(password);
  }

  function revealCurrentBetty5Password() {
    const password = getCurrentBetty5ConfigurationPassword();

    if (password == null) {
      return false;
    }

    let revealed = false;
    document
      .querySelectorAll(".form-control-static.input-label")
      .forEach((element) => {
        if (element.textContent.trim() !== "***") {
          return;
        }

        element.textContent = password;
        element.classList.add("power-browser-b5-password-v2");
        element.dataset.powerBrowserPasswordRevealed = "true";
        revealed = true;
      });
    document.querySelectorAll("input.form-control").forEach((input) => {
      if (input.value !== "***") {
        return;
      }

      input.dataset.powerBrowserOriginalType = input.type;
      input.dataset.powerBrowserPasswordRevealed = "true";
      input.value = password;
      input.type = "text";
      input.classList.add("power-browser-b5-password-v2");
      revealed = true;
    });
    return revealed;
  }

  function remaskBetty5Passwords() {
    document
      .querySelectorAll('[data-power-browser-password-revealed="true"]')
      .forEach((element) => {
        if (element instanceof window.HTMLInputElement) {
          element.value = "***";
          element.type =
            element.dataset.powerBrowserOriginalType || "password";
          delete element.dataset.powerBrowserOriginalType;
        } else {
          element.textContent = "***";
        }

        element.classList.remove("power-browser-b5-password-v2");
        delete element.dataset.powerBrowserPasswordRevealed;
      });
  }

  /**
   * Coalesces page mutations into one reveal pass per animation frame. The
   * pass is skipped when the observer was disconnected in the meantime, so a
   * pending frame cannot reveal passwords again after they were remasked.
   *
   * @returns {void}
   */
  function scheduleBetty5PasswordReveal() {
    if (betty5PasswordRevealFrame) {
      return;
    }

    betty5PasswordRevealFrame = window.requestAnimationFrame(() => {
      betty5PasswordRevealFrame = 0;
      if (betty5PasswordObserver) {
        revealCurrentBetty5Password();
      }
    });
  }

  function applyBetty5PasswordRevealer() {
    const enabled =
      currentPowerBrowserContext?.siteType === SiteType.BETTY5 &&
      !location.hash.startsWith("#pages_overview") &&
      Boolean(getSettingValue("extraB5PasswordRevealer"));

    clearTimeout(betty5PasswordRetry);

    if (!enabled) {
      betty5PasswordObserver?.disconnect();
      betty5PasswordObserver = null;
      remaskBetty5Passwords();
      return;
    }

    if (!pageWindow.Betty?.Cache?.configurations?.models) {
      betty5PasswordRetry = setTimeout(
        applyBetty5PasswordRevealer,
        250,
      );
      return;
    }

    revealCurrentBetty5Password();

    if (!betty5PasswordObserver) {
      betty5PasswordObserver = new MutationObserver(
        scheduleBetty5PasswordReveal,
      );
      betty5PasswordObserver.observe(document, {
        childList: true,
        subtree: true,
      });
    }

  }

  /**
   * Adds the layout rules used by enhanced Betty 5 variable browsers.
   *
   * @returns {void}
   */
  function ensureBetty5VariableSearchStyles() {
    ensurePowerBrowserStyle(
      "power-browser-b5-variable-search-style-v2",
      `
      .power-browser-b5-variable-dialog-v2 {
        width: min(1400px, calc(100vw - 48px)) !important;
        max-width: calc(100vw - 48px) !important;
      }

      .power-browser-b5-variable-content-v2 .modal-body {
        height: min(76vh, 820px) !important;
        max-height: calc(100vh - 190px) !important;
      }

      .power-browser-b5-variable-content-v2 .variables_browser,
      .power-browser-b5-variable-content-v2 .model_browser {
        width: 100% !important;
        max-width: 100% !important;
      }

      .power-browser-b5-variable-content-v2 .variables_browser > .raumer > .variables,
      .power-browser-b5-variable-content-v2 .model_browser > .raumer > .variables,
      .power-browser-b5-variable-content-v2 .variables_browser > .raumer > .variables > ul.variables,
      .power-browser-b5-variable-content-v2 .model_browser > .raumer > .variables > ul.variables,
      .power-browser-b5-variable-content-v2 .variables_browser > .raumer > .variables > ul.variables > li,
      .power-browser-b5-variable-content-v2 .model_browser > .raumer > .variables > ul.variables > li {
        width: 282px !important;
      }

      .power-browser-b5-variable-content-v2 .variables_browser > .raumer > .path,
      .power-browser-b5-variable-content-v2 .model_browser > .raumer > .path {
        width: 100% !important;
      }

      .power-browser-b5-variable-content-v2 .variables_browser .path > ul.path,
      .power-browser-b5-variable-content-v2 .model_browser .path > ul.path {
        display: flex !important;
        left: 282px !important;
        width: calc(100% - 282px) !important;
      }

      .power-browser-b5-variable-content-v2.power-browser-b5-variable-no-arrowbox-v2 .variables_browser .path > ul.path,
      .power-browser-b5-variable-content-v2.power-browser-b5-variable-no-arrowbox-v2 .model_browser .path > ul.path {
        left: 248px !important;
        width: 100% !important;
        max-width: 1150px !important;
      }

      .power-browser-b5-variable-content-v2 .variables_browser .path > ul.path > li,
      .power-browser-b5-variable-content-v2 .model_browser .path > ul.path > li {
        flex: 1 1 0 !important;
        min-width: 300px !important;
        max-width: none !important;
      }

      [data-power-browser-b5-variable-enhanced-v2] .variables li > h4,
      [data-power-browser-b5-variable-enhanced-v2] .path li > h4 {
        position: relative !important;
        box-sizing: border-box !important;
        min-height: 82px !important;
        height: 82px !important;
        line-height: 32px !important;
        padding-right: 50px !important;
        padding-bottom: 42px !important;
      }

      [data-power-browser-b5-variable-enhanced-v2] div.properties,
      [data-power-browser-b5-variable-enhanced-v2] div.categories {
        top: 82px !important;
      }

      [data-power-browser-b5-variable-search-v2] {
        position: absolute !important;
        top: 42px !important;
        left: 10px !important;
        right: 50px !important;
        display: block !important;
        width: auto !important;
        max-width: none !important;
        min-width: 0 !important;
        height: 34px !important;
        z-index: 2 !important;
      }
    `,
    );
  }

  /**
   * Marks the containing Betty 5 modal so its browser can use more space.
   *
   * @param {Element} browser
   * @returns {void}
   */
  function markBetty5VariableBrowserModal(browser) {
    browser
      .closest(".modal-dialog")
      ?.classList.add("power-browser-b5-variable-dialog-v2");

    const modalContent = browser.closest(".modal-content");
    if (!modalContent) {
      return;
    }

    modalContent.classList.add("power-browser-b5-variable-content-v2");
    modalContent.classList.toggle(
      "power-browser-b5-variable-no-arrowbox-v2",
      !modalContent.querySelector(".arrowbox"),
    );
  }

  /**
   * Restores the display value an item had before filtering.
   *
   * @param {HTMLElement} item
   * @returns {void}
   */
  function restoreBetty5VariableItemDisplay(item) {
    if (!item.hasAttribute("data-power-browser-b5-original-display-v2")) {
      return;
    }

    item.style.display = item.getAttribute(
      "data-power-browser-b5-original-display-v2",
    );
    item.removeAttribute("data-power-browser-b5-original-display-v2");
  }

  /**
   * Applies one column's current variable-search query.
   *
   * @param {Element} column
   * @returns {void}
   */
  function filterBetty5VariableColumn(column) {
    const input = column.querySelector(
      ':scope > h4 [data-power-browser-b5-variable-search-v2]',
    );
    if (!input) {
      return;
    }

    const query = input.value.trim().toLocaleLowerCase();
    column
      .querySelectorAll(
        ".properties .list-group-item, .categories .list-group-item",
      )
      .forEach((item) => {
        if (
          !item.hasAttribute("data-power-browser-b5-original-display-v2")
        ) {
          item.setAttribute(
            "data-power-browser-b5-original-display-v2",
            item.style.display,
          );
        }

        const title = item.getAttribute("title");
        const directText = Array.from(item.childNodes)
          .filter((node) => node.nodeType === window.Node.TEXT_NODE)
          .map((node) => node.textContent)
          .join(" ")
          .trim();
        const searchableText = (
          title ||
          directText ||
          item.textContent ||
          ""
        ).toLocaleLowerCase();
        const originalDisplay = item.getAttribute(
          "data-power-browser-b5-original-display-v2",
        );
        item.style.display =
          !query || searchableText.includes(query)
            ? originalDisplay
            : "none";
      });
  }

  /**
   * Adds a search field to a Betty 5 variable-browser column.
   *
   * @param {Element} column
   * @returns {void}
   */
  function addBetty5VariableSearchInput(column) {
    const heading = column.querySelector(":scope > h4");
    if (
      !heading ||
      heading.querySelector("[data-power-browser-b5-variable-search-v2]")
    ) {
      return;
    }

    const input = document.createElement("input");
    input.type = "search";
    input.placeholder = "Search...";
    input.className = "form-control";
    input.setAttribute("data-power-browser-b5-variable-search-v2", "");
    input.setAttribute("aria-label", "Search variables");
    input.autocomplete = "off";
    input.spellcheck = false;

    const label = heading.querySelector("span");
    if (label) {
      heading.insertBefore(input, label);
    } else {
      heading.appendChild(input);
    }
  }

  /**
   * Enhances all variable and model browsers currently mounted by Betty 5.
   *
   * @returns {void}
   */
  function enhanceBetty5VariableBrowsers() {
    if (
      currentPowerBrowserContext?.siteType !== SiteType.BETTY5 ||
      !Boolean(getSettingValue("extraB5VariableSearch"))
    ) {
      return;
    }

    ensureBetty5VariableSearchStyles();
    document
      .querySelectorAll(PowerBrowserSelectors.betty5VariableBrowser)
      .forEach((browser) => {
        browser.setAttribute(
          "data-power-browser-b5-variable-enhanced-v2",
          "",
        );
        markBetty5VariableBrowserModal(browser);
        browser
          .querySelectorAll(
            ".variables ul.variables > li, .path ul.path > li",
          )
          .forEach((column) => {
            addBetty5VariableSearchInput(column);
            filterBetty5VariableColumn(column);
          });
      });
  }

  /**
   * Debounces enhancement after Betty 5 adds another variable path column.
   *
   * @returns {void}
   */
  function scheduleBetty5VariableSearchEnhancement() {
    clearTimeout(betty5VariableSearchTimer);
    betty5VariableSearchTimer = setTimeout(
      enhanceBetty5VariableBrowsers,
      80,
    );
  }

  /**
   * Handles input without allowing Betty 5's modal shortcuts to consume it.
   *
   * @param {Event} event
   * @returns {void}
   */
  function handleBetty5VariableSearchInput(event) {
    const input = event.target?.closest?.(
      "[data-power-browser-b5-variable-search-v2]",
    );
    if (!input) {
      return;
    }

    const column = input.closest(
      ".variables ul.variables > li, .path ul.path > li",
    );
    if (column) {
      filterBetty5VariableColumn(column);
    }
  }

  /**
   * Prevents Betty 5 browser click and keyboard handlers from consuming input
   * interactions.
   *
   * @param {Event} event
   * @returns {void}
   */
  function stopBetty5VariableSearchPropagation(event) {
    if (
      event.target?.closest?.(
        "[data-power-browser-b5-variable-search-v2]",
      )
    ) {
      event.stopPropagation();
    }
  }

  /**
   * Schedules enhancement when a nested browser column is opened.
   *
   * @param {Event} event
   * @returns {void}
   */
  function handleBetty5VariableBrowserClick(event) {
    const item = event.target?.closest?.(".list-group-item.has-children");
    if (
      item?.closest(PowerBrowserSelectors.betty5VariableBrowser)
    ) {
      scheduleBetty5VariableSearchEnhancement();
    }
  }

  /**
   * Removes all DOM changes made by enhanced variable search.
   *
   * @returns {void}
   */
  function cleanupBetty5VariableSearch() {
    clearTimeout(betty5VariableSearchTimer);
    betty5VariableSearchTimer = null;
    betty5VariableSearchObserver?.disconnect();
    betty5VariableSearchObserver = null;

    document
      .querySelectorAll("[data-power-browser-b5-variable-search-v2]")
      .forEach((input) => input.remove());
    document
      .querySelectorAll("[data-power-browser-b5-original-display-v2]")
      .forEach(restoreBetty5VariableItemDisplay);
    document
      .querySelectorAll("[data-power-browser-b5-variable-enhanced-v2]")
      .forEach((browser) =>
        browser.removeAttribute(
          "data-power-browser-b5-variable-enhanced-v2",
        ),
      );
    document
      .querySelectorAll(".power-browser-b5-variable-dialog-v2")
      .forEach((dialog) =>
        dialog.classList.remove("power-browser-b5-variable-dialog-v2"),
      );
    document
      .querySelectorAll(".power-browser-b5-variable-content-v2")
      .forEach((content) => {
        content.classList.remove(
          "power-browser-b5-variable-content-v2",
          "power-browser-b5-variable-no-arrowbox-v2",
        );
      });
    document
      .getElementById("power-browser-b5-variable-search-style-v2")
      ?.remove();

    if (betty5VariableSearchListenersAttached) {
      document.removeEventListener(
        "input",
        handleBetty5VariableSearchInput,
        true,
      );
      ["click", "mousedown", "keydown"].forEach((eventName) => {
        document.removeEventListener(
          eventName,
          stopBetty5VariableSearchPropagation,
          true,
        );
      });
      document.removeEventListener(
        "click",
        handleBetty5VariableBrowserClick,
        true,
      );
      betty5VariableSearchListenersAttached = false;
    }
  }

  /**
   * Applies the enhanced variable-search setting to Betty 5.
   *
   * @returns {void}
   */
  function applyBetty5VariableSearch() {
    const enabled =
      currentPowerBrowserContext?.siteType === SiteType.BETTY5 &&
      Boolean(getSettingValue("extraB5VariableSearch"));

    if (!enabled) {
      cleanupBetty5VariableSearch();
      return;
    }

    if (!betty5VariableSearchListenersAttached) {
      document.addEventListener(
        "input",
        handleBetty5VariableSearchInput,
        true,
      );
      ["click", "mousedown", "keydown"].forEach((eventName) => {
        document.addEventListener(
          eventName,
          stopBetty5VariableSearchPropagation,
          true,
        );
      });
      document.addEventListener(
        "click",
        handleBetty5VariableBrowserClick,
        true,
      );
      betty5VariableSearchListenersAttached = true;
    }

    enhanceBetty5VariableBrowsers();
    if (!betty5VariableSearchObserver) {
      betty5VariableSearchObserver = new MutationObserver((mutations) => {
        const browserSelector = PowerBrowserSelectors.betty5VariableBrowser;
        const columnSelector =
          ".variables ul.variables > li, .path ul.path > li";
        const shouldEnhance = mutations.some((mutation) =>
          Array.from(mutation.addedNodes).some(
            (node) =>
              node.nodeType === window.Node.ELEMENT_NODE &&
              (node.matches?.(browserSelector) ||
                node.matches?.(columnSelector) ||
                node.querySelector?.(
                  `${browserSelector}, ${columnSelector}`,
                )),
          ),
        );

        if (shouldEnhance) {
          scheduleBetty5VariableSearchEnhancement();
        }
      });
      betty5VariableSearchObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }
  }

  const BETTY5_MODERN_BACKOFFICE_SETTING = "extraB5ModernBackoffice";
  // Every rule is nested under this root class, so toggling it on <html>
  // switches the whole restyle while the stylesheet stays injected.
  const BETTY5_MODERN_BACKOFFICE_CLASS = "bbx";
  const BETTY5_MODERN_BACKOFFICE_STYLE_ID =
    "power-browser-b5-modern-backoffice-style-v2";

  // Constraints to keep when editing these rules:
  // - Do not change the geometry of the icon bar (64px) or the side menu
  //   (250px): Betty 5 positions .main.wrapper with an inline `left` computed
  //   in JavaScript.
  // - Use `background-color`, not the `background` shorthand, on elements that
  //   carry icons as background images or clip their background (the icon bar
  //   items): the shorthand resets both.
  // - Do not set `overflow` on .builderbar .drop_out_bottom: Betty 5 relies on
  //   its own `overflow: auto` and `max-height` there.
  // - Native CSS nesting, container queries and color-mix() require a current
  //   Chromium.
  // - The stylesheet is a template literal: no backticks or \${ in it, comments
  //   included.
  // - Dialog and filter geometry is positioned absolutely or measured by Betty 5:
  //   restyle with colours, radii and shadows rather than borders or heights.
  // - Take surface, text and border colours from the --bx tokens, so that each
  //   Power Browser theme covers them; only white on an accent fill, the red
  //   and green status fills and the dimming overlays are the same in every
  //   theme. Betty 5 paints many surfaces white itself: in the dark theme each
  //   of those needs a rule here.
  // - This stylesheet is inserted at document-start, before Betty 5's own, so
  //   Betty 5 wins ties: a rule needs a strictly higher specificity than every
  //   Betty 5 rule it overrides, including their hover, focus and !important
  //   variants. html.bbx adds (0,1,1).
  const BETTY5_MODERN_BACKOFFICE_CSS = `
    html.bbx {
      /* The light theme. The blocks below override these tokens to match the
         dark and Betty themes of Power Browser. */
      --bx-accent: #e9004c;
      --bx-accent-hover: #c90042;
      --bx-accent-soft: #fff0f5;
      --bx-accent-text: #e9004c;
      /* The accent of the current-item bars on the dark shell. */
      --bx-accent-bright: #ff2e72;
      /* The shell: the icon bar, and what shows behind the rounded corners
         of the menu, the lists and the slide-overs. --bx-bar paints it and
         may be a gradient, so it only goes in the background shorthand;
         --bx-shell is its solid colour. */
      --bx-shell: #151823;
      --bx-bar: var(--bx-shell);
      --bx-bar-icon: var(--bx-panel-muted);
      --bx-bar-hover: var(--bx-panel-hover);
      --bx-bar-active: rgba(255, 255, 255, .12);
      --bx-bar-marker: var(--bx-accent-bright);
      /* The menu next to the icon bar, graphite in every theme. */
      --bx-panel: #1c1f2b;
      /* What paints the menu: its own colour, or a wash that lets the
         shell show through. */
      --bx-panel-fill: var(--bx-panel);
      --bx-panel-text: #d7dae3;
      --bx-panel-strong: #fff;
      --bx-panel-muted: #9aa1b2;
      --bx-panel-hover: rgba(255, 255, 255, .06);
      --bx-panel-active: rgba(255, 255, 255, .1);
      --bx-panel-card: rgba(255, 255, 255, .05);
      --bx-panel-line: rgba(255, 255, 255, .08);
      --bx-panel-switch: #4a5165;
      --bx-sheet-radius: 14px;
      /* Action diagrams: start and end, conditions, connectors and the
         true and false markers of a condition. */
      --bx-flow: #8b91a1;
      --bx-flow-terminal: var(--bx-panel);
      --bx-flow-condition: #fbe3a1;
      --bx-flow-condition-text: #4d3a00;
      --bx-flow-true: #17603a;
      --bx-flow-false: #9b1c2e;
      /* The way back of a loop or group, the dots of the diagram's ground,
         and loops and groups: a tint with an outline and dark text. */
      --bx-flow-soft: #c3c7d1;
      --bx-flow-dot: var(--bx-border-strong);
      --bx-flow-loop: #eaf2fe;
      --bx-flow-loop-line: #4a90e2;
      --bx-flow-loop-text: #1d4f91;
      --bx-flow-group: #e9f7ec;
      --bx-flow-group-line: #3fae4a;
      --bx-flow-group-back: #cdebd2;
      --bx-flow-group-text: #1c5a26;
      --bx-bg: #f7f7f9;
      --bx-surface: #fff;
      --bx-subtle: #fafafb;
      --bx-field: #fff;
      --bx-hover: #f3f4f6;
      --bx-row-hover: #f8f9fb;
      --bx-border: #e2e4e9;
      --bx-divider: #eff0f3;
      --bx-border-strong: #d4d7de;
      --bx-text: #262a3a;
      --bx-muted: #656b79;
      --bx-faint: #9ca1ad;
      --bx-scrollbar: #c9ced6;
      --bx-danger: #e11d48;
      --bx-danger-soft: #fff1f2;
      --bx-warning: #9a5b00;
      --bx-warning-soft: #fef3c7;
      --bx-shadow: 17, 24, 39;
      --bx-radius: 8px;
      --bx-font: "Inter", "Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;

      &[data-bbx-theme="dark"] {
        color-scheme: dark;
        --bx-accent-hover: #ff2e72;
        --bx-accent-soft: #43283a;
        --bx-accent-text: #ff9cbd;
        /* The icon bar stays the darkest surface and the menu one step
           lighter, both below the content. */
        --bx-shell: #0f1117;
        --bx-panel: #171a24;
        /* The navy start and end pills would nearly vanish on the dark
           diagram: lighter pills keep their white labels. */
        --bx-flow-terminal: var(--bx-border-strong);
        --bx-flow-condition: #5a4816;
        --bx-flow-condition-text: #fde7a6;
        --bx-flow-true: #5fd68f;
        --bx-flow-false: #ff8197;
        --bx-flow-soft: #5b6274;
        --bx-flow-dot: var(--bx-border);
        --bx-flow-loop: #1f3350;
        --bx-flow-loop-line: #5b9cf0;
        --bx-flow-loop-text: #cfe2ff;
        --bx-flow-group: #1f3a26;
        --bx-flow-group-line: #5fd68f;
        --bx-flow-group-back: #2b5236;
        --bx-flow-group-text: #c9f2d3;
        --bx-bg: #1f2330;
        --bx-surface: #282d3b;
        --bx-subtle: #242836;
        --bx-field: #202431;
        --bx-hover: #343949;
        --bx-row-hover: #2e3342;
        --bx-border: #404657;
        --bx-divider: #343949;
        --bx-border-strong: #4a5061;
        --bx-text: #f4f5f7;
        --bx-muted: #aeb4c2;
        --bx-faint: #858b9b;
        --bx-scrollbar: #4a5061;
        --bx-danger: #ff6b81;
        --bx-danger-soft: #421f25;
        --bx-warning: #fcd34d;
        --bx-warning-soft: #3d3317;
        --bx-shadow: 0, 0, 0;

        /* Betty 5 draws the search magnifier in navy. */
        :is(.pane .header, .modal.grid .modal-header) .quicksearch ul.autocompletes {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Ccircle cx='6.9' cy='6.9' r='4.4' fill='none' stroke='%23aeb4c2' stroke-width='1.8'/%3E%3Cpath d='M10.3 10.3L14 14' stroke='%23aeb4c2' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
        }
        /* Light illustrations: below a short list, in an empty list, behind
           the changes panel, the data model and the endpoints overview. */
        .pane.grid .body,
        .pane.grid .body .no-records,
        .pane .body .info-tabs.changes,
        .pane.schema .body,
        #endpoints_overview_container { background-image: none; }
        /* The magnifier of the block search in wizards, on hover and focus. */
        .wizard-blocks-wrapper .search:is(:hover, :focus) {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Ccircle cx='6.9' cy='6.9' r='4.4' fill='none' stroke='%23f4f5f7' stroke-width='1.8'/%3E%3Cpath d='M10.3 10.3L14 14' stroke='%23f4f5f7' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
        }
        /* The colour picker's Choose button, a light gradient. */
        .sp-betty.sp-container button {
          background-color: var(--bx-hover);
          background-image: none;
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        .sp-betty.sp-container button:hover {
          background-color: var(--bx-border);
          background-image: none;
        }
        /* Betty 5 draws the batch action arrow in mid grey. */
        .grid .footer form {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpolygon fill='%23aeb4c2' points='10,7.5 13,10.5 10,13.5'/%3E%3Cpath fill='none' stroke='%23aeb4c2' stroke-linecap='round' stroke-linejoin='round' d='M11.2 10.4H7.1C5.4 10.4 4 9 4 7.3V3'/%3E%3C/svg%3E");
        }
        /* The sort arrow of the sorted column, grey and black on hover. */
        div.grid th a.sortable.sortable-active {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpolygon fill='%23aeb4c2' points='4,5 12,5 8,10'/%3E%3C/svg%3E");
          &:hover {
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpolygon fill='%23f4f5f7' points='4,5 12,5 8,10'/%3E%3C/svg%3E");
          }
          &.sortable-up {
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpolygon fill='%23aeb4c2' points='12,10 4,10 8,5'/%3E%3C/svg%3E");
          }
          &.sortable-up:hover {
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpolygon fill='%23f4f5f7' points='12,10 4,10 8,5'/%3E%3C/svg%3E");
          }
        }
        /* The select caret and the search field magnifier, drawn for a white
           field. */
        select.form-control {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 6.25L8 9.75l3.5-3.5' fill='none' stroke='%23aeb4c2' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
        }
        /* Betty 5 fills disabled fields in panes with the background
           shorthand, which drops the caret: keep it dropped. */
        .pane select.form-control[disabled],
        .pane fieldset[disabled] select.form-control { background-image: none; }
        /* Only where Betty 5 pads the field for its magnifier. */
        :is(.advanced-form, .body, .pane, fieldset) .form-control.search {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Ccircle cx='6.9' cy='6.9' r='4.4' fill='none' stroke='%23aeb4c2' stroke-width='1.8'/%3E%3Cpath d='M10.3 10.3L14 14' stroke='%23aeb4c2' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
        }
        :is(.advanced-form, .body, .pane, fieldset) .form-control.search:is(:hover, :focus) {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Ccircle cx='6.9' cy='6.9' r='4.4' fill='none' stroke='%23f4f5f7' stroke-width='1.8'/%3E%3Cpath d='M10.3 10.3L14 14' stroke='%23f4f5f7' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
        }
        /* The white arrow at the tail of a product change card. */
        .product-change::after { filter: opacity(0); }
      }

      &[data-bbx-theme="betty"] {
        --bx-accent: #395afc;
        --bx-accent-hover: #233fc4;
        --bx-accent-soft: #e8edff;
        --bx-accent-text: #2f4fe6;
        --bx-accent-bright: #8ea2ff;
        /* The icon bar and the menu share the Betty gradient. The menu lays a
           navy wash over it, which sets it apart from the bar and keeps
           white text readable down to the gradient's cyan end. On the
           gradient the menu's texts are white and its states lighten.
           --bx-panel stays a solid navy for what cannot take a wash. */
        --bx-shell: #101632;
        --bx-bar: linear-gradient(180deg, #e9004c 0%, #395afc 52%, #11abd1 100%);
        --bx-bar-icon: rgba(255, 255, 255, .82);
        --bx-bar-hover: rgba(255, 255, 255, .16);
        --bx-bar-active: rgba(255, 255, 255, .24);
        --bx-bar-marker: #fff;
        --bx-panel: #18214e;
        --bx-panel-fill: rgba(16, 22, 50, .3);
        --bx-panel-text: #fff;
        --bx-panel-muted: rgba(255, 255, 255, .86);
        --bx-panel-hover: rgba(255, 255, 255, .14);
        --bx-panel-active: rgba(255, 255, 255, .22);
        --bx-panel-card: rgba(255, 255, 255, .12);
        --bx-panel-line: rgba(255, 255, 255, .2);
        --bx-panel-switch: rgba(16, 22, 50, .45);
        --bx-bg: #f3f6ff;
        --bx-subtle: #f8f9ff;
        --bx-hover: #eef2ff;
        --bx-row-hover: #f7f9ff;
        --bx-border: #dce2ff;
        --bx-divider: #edf0ff;
        --bx-border-strong: #bec9ff;
        --bx-text: #29304a;
        --bx-muted: #5d6685;
        --bx-faint: #9499aa;
        --bx-scrollbar: #c4cdf5;
      }

      /* ---------- Base ---------- */
      body {
        background: var(--bx-bg);
        color: var(--bx-text);
        font-family: var(--bx-font);
        -webkit-font-smoothing: antialiased;
      }
      .pane, .sidebar, .builderbar,
      .fieldsets legend, .main-fieldsets legend {
        font-family: var(--bx-font);
      }
      a { color: var(--bx-accent-text); }

      ::-webkit-scrollbar { width: 12px; height: 12px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb {
        background: var(--bx-scrollbar);
        border: 3px solid transparent;
        border-radius: 8px;
        background-clip: content-box;
      }
      ::-webkit-scrollbar-thumb:hover { background-color: var(--bx-faint); }
      ::-webkit-scrollbar-corner { background: transparent; }

      /* ---------- Icon bar on the far left ---------- */
      .builderbar { background: var(--bx-bar); }
      /* Each item is a 64px square. Its padding clips the background to a
         44px chip inside it, rounded by the 22px corner less the padding,
         which also works on the Betty gradient. Betty 5's hover and active
         rules reset the clip with the background shorthand, so each state
         sets it again. */
      .builderbar .firstlvl,
      .builderbar .nolvl {
        padding: 10px;
        background-clip: content-box;
        background-color: transparent;
        border-radius: 22px;
        color: var(--bx-bar-icon);
        transition: background-color .12s ease, color .12s ease;
      }
      /* On short screens Betty 5 makes the items 44px high. */
      @media (max-height: 650px) {
        .builderbar :is(.firstlvl, .nolvl) { padding-block: 0; }
      }
      .builderbar .firstlvl:is(:hover, .hover),
      .builderbar .nolvl:hover {
        background-clip: content-box;
        background-color: var(--bx-bar-hover);
        color: var(--bx-panel-strong);
      }
      .builderbar .firstlvl:not(.no-active).active,
      .builderbar .nolvl:not(.no-active).active {
        background-clip: content-box;
        background-color: var(--bx-bar-active);
        color: var(--bx-panel-strong);
      }
      /* The current item's bar at the icon bar's left edge. Betty 5 uses
         ::before on the items with a menu, and ::after on none. */
      .builderbar :is(.firstlvl, .nolvl):not(.no-active).active::after {
        content: "";
        position: absolute;
        top: calc(50% - 10px);
        left: 0;
        width: 4px;
        height: 20px;
        border-radius: 0 4px 4px 0;
        background-color: var(--bx-bar-marker);
      }
      /* Betty 5 fills the icons white: follow each item's colour instead. */
      .builderbar :is(.firstlvl, .nolvl) > :is(svg, .svgcontainer > svg) :is(path, polygon) {
        fill: currentColor;
      }
      .builderbar .playbutton .playholder {
        background-color: var(--bx-accent);
        border-color: transparent;
      }
      .builderbar .playbutton:hover .playholder { background-color: var(--bx-accent-hover); }
      .builderbar .playbutton:hover svg { fill: #fff; }
      /* The .firstlvl step outranks Betty 5's ".firstlvl.open" border. */
      .builderbar .firstlvl :is(.drop_out_bottom, .drop_out_content) {
        background-color: var(--bx-surface);
        border: 1px solid var(--bx-border);
        border-radius: var(--bx-radius);
        box-shadow: 0 12px 32px rgba(var(--bx-shadow), .16);
        li {
          background-color: var(--bx-surface);
          color: var(--bx-text);
        }
        li :is(label, .desc) { color: var(--bx-text); }
        /* Betty 5 fills these icons with a fixed navy, or leaves them black. */
        li svg :is(path, polygon) { fill: var(--bx-muted); }
        li svg [stroke]:not([stroke="none"]) { stroke: var(--bx-muted); }
        li:hover {
          background-color: var(--bx-hover);
          border-left-color: var(--bx-accent);
        }
        li:hover svg :is(path, polygon) { fill: var(--bx-text); }
        li:hover svg [stroke]:not([stroke="none"]) { stroke: var(--bx-text); }
        li:is(.active, :active),
        li:is(.active, :active) :is(label, .desc) {
          background-color: var(--bx-accent);
          border-left-color: var(--bx-accent);
          color: #fff;
        }
        li:is(.active, :active) svg :is(path, polygon) { fill: #fff; }
        li:is(.active, :active) svg [stroke]:not([stroke="none"]) { stroke: #fff; }
      }

      /* ---------- Top bars ---------- */
      .pane > .header_raumer > .header {
        background: var(--bx-surface);
        color: var(--bx-text);
        border-bottom: 1px solid var(--bx-border);
        box-shadow: none;
      }
      .pane .header .title {
        color: var(--bx-text);
        font-size: 14px;
        font-weight: 600;
      }
      .pane .header .title a { color: var(--bx-accent-text); }
      /* Betty 5 writes these links white on its navy header. */
      .pane .header > a { color: var(--bx-muted); }
      .pane .header > a:hover { color: var(--bx-text); }
      /* Icon buttons, such as export, filter and the tabs of an action, are
         full-height squares: an inset ring in the header's colour draws a
         rounded chip inside them without changing their size. */
      .pane .header .btn-bettydarkblue {
        border-radius: 14px;
        color: var(--bx-muted);
      }
      /* Betty 5 fills their icons light grey, dimmer when a tab has nothing
         to show. Not the icons in their hover labels. */
      .pane .header .btn-bettydarkblue > svg path { fill: currentColor; }
      .pane .header .btn-bettydarkblue.missing:not(:hover) > svg path { fill: var(--bx-faint); }
      .pane .header .btn-bettydarkblue:hover,
      .pane .header .btn-bettydarkblue:focus,
      .pane .header .open > .btn-bettydarkblue {
        background: transparent;
        color: var(--bx-text);
      }
      .pane .header .btn-bettydarkblue:hover {
        background-color: var(--bx-hover);
        box-shadow: inset 0 0 0 4px var(--bx-surface);
      }
      .pane .header .spinner { color: var(--bx-muted); }
      .pane .header .btn-bettytransparent {
        background: var(--bx-surface);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .pane .header .btn-bettytransparent:hover {
        background: var(--bx-hover);
        color: var(--bx-text);
      }
      /* An action's Run button, neutral beside the accent Edit button. */
      .pane .header .btn-run {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .pane .header .btn-run:is(:hover, :focus, :active, .active) {
        background-color: var(--bx-hover);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      /* The quick search of a list, and of the dialog that picks a record. */
      :is(.pane .header, .modal.grid .modal-header) .quicksearch ul.autocompletes {
        background-color: var(--bx-hover);
        border-radius: var(--bx-radius);
        color: var(--bx-text);
      }
      :is(.pane .header, .modal.grid .modal-header) .quicksearch input { color: var(--bx-text); }
      /* The search builds tokens of a column pill and a value pill. Betty 5
         fills them teal and grey with white text, a column still being
         chosen navy, and a selected value teal. */
      :is(.pane .header, .modal.grid .modal-header) .quicksearch ul.autocompletes li.token {
        :is(label, input, span.input) { color: var(--bx-text); }
        &:is(.empty, .used) label {
          background: var(--bx-accent);
          color: #fff;
        }
        &:is(.empty, .used) input { background-color: var(--bx-border-strong); }
        &:is(.empty, .used).semi label {
          background: var(--bx-muted);
          color: var(--bx-surface);
        }
        &:is(.empty, .used).semi span.input {
          background: var(--bx-border);
          border-left-color: var(--bx-border-strong);
          color: var(--bx-muted);
        }
        &:is(.empty, .used).selected span.input {
          background: var(--bx-accent);
          color: #fff;
        }
        .remove { color: var(--bx-muted); }
        .remove:hover { color: var(--bx-text); }
        ul li { color: var(--bx-text); }
        ul li:is(.selected, :hover) {
          background: var(--bx-accent-soft);
          color: var(--bx-accent-text);
        }
      }

      /* ---------- Quick switcher (icon bar) ---------- */
      /* Betty 5 styles it with two ids, so these rules start with them too. */
      #objectswitcher #searchbox {
        background: var(--bx-surface);
        border-radius: 14px;
        box-shadow: 0 24px 64px rgba(var(--bx-shadow), .32);
        color: var(--bx-text);
        font-family: var(--bx-font);
        .search-header p { color: var(--bx-muted); }
        .close-popup { color: var(--bx-faint); }
        .close-popup:hover { color: var(--bx-text); }
        input {
          background-color: var(--bx-field);
          border-color: var(--bx-border-strong);
          border-radius: 10px;
          color: var(--bx-text);
          font-family: var(--bx-font);
          font-weight: 600;
        }
        input:focus {
          border-color: var(--bx-accent);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--bx-accent) 22%, transparent);
        }
        ul li {
          border-radius: 6px;
          color: var(--bx-text);
        }
        ul li:hover { background: var(--bx-hover); }
        ul li.active {
          background: var(--bx-accent-soft);
          color: var(--bx-accent-text);
        }
        .obj-switcher-icon path { fill: var(--bx-muted); }
        .active .obj-switcher-icon path { fill: var(--bx-accent-text); }
      }

      /* ---------- Help ---------- */
      /* The header button toggles the help popup, and Betty 5 also opens it by
         itself when a list has no records. The overview, the article and the
         white overlay behind them open from that popup. jQuery shows them with
         an inline display, which only !important outranks. */
      .pane .header .show-help,
      .popup-help-container,
      .popup-help-overview-container,
      .popup-help-article-container,
      .help-overlay {
        display: none !important;
      }

      /* ---------- Buttons ---------- */
      .btn { transition: background-color .12s ease, border-color .12s ease, color .12s ease; }
      .btn-round { border-radius: var(--bx-radius); border-width: 1px; }
      .btn-bettyblue,
      .btn-bettyblue:focus {
        background-color: var(--bx-accent);
        border-color: var(--bx-accent);
        color: #fff;
      }
      .btn-bettyblue:hover,
      .btn-bettyblue:active,
      .btn-bettyblue.active,
      .open > .btn-bettyblue.dropdown-toggle {
        background-color: var(--bx-accent-hover);
        border-color: var(--bx-accent-hover);
        color: #fff;
      }
      /* In a disabled fieldset Betty 5's teal ties or beats the rules above. */
      fieldset[disabled] .btn-bettyblue {
        background-color: var(--bx-accent);
        border-color: var(--bx-accent);
      }
      /* The filled nav button, teal in every state. */
      .btn-bettynavbettyblue,
      .btn-bettynavbettyblue:is(:focus, .focus) {
        background-color: var(--bx-accent);
        border-color: var(--bx-accent);
        color: #fff;
      }
      .btn-bettynavbettyblue:is(:hover, :active, .active),
      .open > .btn-bettynavbettyblue.dropdown-toggle {
        background-color: var(--bx-accent-hover);
        border-color: var(--bx-accent-hover);
        color: #fff;
      }
      .btn-bettynavbettyblue:is(.disabled, [disabled]),
      fieldset[disabled] .btn-bettynavbettyblue {
        background-color: var(--bx-accent);
        border-color: var(--bx-accent);
      }
      .btn-bettyred { background-color: #e11d48; border-color: #e11d48; }
      .btn-bettyred:hover { background-color: #be123c; border-color: #be123c; }
      .btn-bettydark {
        background: var(--bx-surface);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .btn-bettydark:hover { background: var(--bx-hover); color: var(--bx-text); }
      /* After the hover rule, which these tie, so a hovered pressed button
         keeps the pressed look. */
      .btn-bettydark:is(.active, :active),
      .open > .btn-bettydark.dropdown-toggle {
        background-color: var(--bx-hover);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .btn-bettydark:is(.active, :active) svg path,
      .open > .btn-bettydark.dropdown-toggle svg path { fill: var(--bx-accent-text); }
      .btn-bettydark.inverse:is(.active, :active),
      .open > .btn-bettydark.inverse.dropdown-toggle {
        background-color: var(--bx-hover);
        border-color: transparent var(--bx-border);
        color: var(--bx-text);
      }
      .btn-bettydark.inverse:is(.active, :active) svg path,
      .open > .btn-bettydark.inverse.dropdown-toggle svg path { fill: var(--bx-text); }
      .btn-secondary,
      .btn-bettynavlight {
        background-color: var(--bx-surface);
        border: 1px solid var(--bx-border);
        border-radius: var(--bx-radius);
        color: var(--bx-text);
      }
      .btn-secondary:hover,
      .btn-bettynavlight:hover { background-color: var(--bx-hover); color: var(--bx-text); }
      .btn-bettynavlight i { color: var(--bx-muted); }
      .btn-bettynavlight svg path { fill: var(--bx-muted); }
      .btn-bettynavlight:is(.active, :active),
      .open > .btn-bettynavlight.dropdown-toggle {
        background-color: var(--bx-accent-soft);
        border-color: color-mix(in srgb, var(--bx-accent) 35%, transparent);
        color: var(--bx-accent-text);
        i { color: inherit; }
        svg path { fill: currentColor; }
      }
      /* Betty 5 refills disabled buttons light grey on hover, focus and press,
         and inside a disabled fieldset. After the pressed rule, which it ties. */
      .btn-bettynavlight:is(.disabled, [disabled]),
      fieldset[disabled] .btn-bettynavlight {
        background-color: var(--bx-hover);
        border-color: var(--bx-border);
      }
      /* Betty 5's grey nav button, pressed like the light one. */
      .btn-bettynavgrey {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
        color: var(--bx-muted);
      }
      .btn-bettynavgrey i { color: var(--bx-muted); }
      .btn-bettynavgrey svg path { fill: var(--bx-muted); }
      .btn-bettynavgrey:hover {
        background-color: var(--bx-hover);
        color: var(--bx-text);
        i { color: inherit; }
        svg path { fill: currentColor; }
      }
      .btn-bettynavgrey:is(.active, :active),
      .open > .btn-bettynavgrey.dropdown-toggle {
        background-color: var(--bx-accent-soft);
        border-color: color-mix(in srgb, var(--bx-accent) 35%, transparent);
        color: var(--bx-accent-text);
        i { color: inherit; }
        svg path { fill: currentColor; }
      }
      .btn-bettynavgrey:is(.disabled, [disabled]),
      fieldset[disabled] .btn-bettynavgrey {
        background-color: var(--bx-hover);
        border-color: var(--bx-border);
      }
      /* .btn outranks Betty 5's rules for the sub view buttons. */
      .btn.btn-bettynavlight .badge {
        background-color: var(--bx-hover);
        color: var(--bx-muted);
      }
      .btn-group > .btn-bettynavlight:first-child:not(:last-child) {
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
      }
      .btn-group > .btn-bettynavlight:last-child:not(:first-child) {
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;
      }
      .btn-bettynavgreen {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
        border-radius: var(--bx-radius);
        color: var(--bx-text);
        overflow: hidden;
      }
      .btn-bettynavgreen .icon-holder { background-color: #16a34a; }
      /* Disabled, for example while it saves. */
      .btn-bettynavgreen:is(.disabled, [disabled]),
      fieldset[disabled] .btn-bettynavgreen { background-color: var(--bx-hover); }
      /* Light filled buttons: Bootstrap's default, Betty 5's light one with
         its near-black outline, and its toggle. */
      .btn-default,
      .btn-bettylight {
        background-color: var(--bx-surface);
        color: var(--bx-text);
      }
      .btn-default { border-color: var(--bx-border-strong); }
      .btn-bettylight { border-color: var(--bx-text); }
      .btn-default:is(:hover, :focus, .focus, .active, :active),
      .open > .btn-default.dropdown-toggle,
      .btn-bettylight:is(:hover, :focus, .focus, .active, :active),
      .open > .btn-bettylight.dropdown-toggle {
        background-color: var(--bx-hover);
        color: var(--bx-text);
      }
      /* Disabled buttons do not react, and Betty 5 refills them white on
         hover and focus and inside a disabled fieldset, where it ties the
         rules above. */
      .btn-default:is(.disabled, [disabled]),
      fieldset[disabled] .btn-default {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
      }
      .btn-bettylight:is(.disabled, [disabled]),
      fieldset[disabled] .btn-bettylight {
        background-color: var(--bx-surface);
        border-color: var(--bx-text);
      }
      .btn-bettytoggle {
        background-color: var(--bx-surface);
        border-color: var(--bx-surface);
        color: var(--bx-text);
      }
      .btn-bettytoggle:hover {
        border-color: var(--bx-accent);
        color: var(--bx-text);
      }
      .btn-bettytoggle.active {
        background-color: var(--bx-accent);
        border-color: var(--bx-accent);
        color: #fff;
      }
      /* Borderless buttons. Betty 5 darkens every button's text on hover, and
         clear buttons set no colour of their own. */
      .btn-clear:is(:hover, :focus, .focus) { color: var(--bx-text); }
      .btn-clear:is(.active, .focus, :active, :focus, :hover) .fa-cog { color: var(--bx-accent-text); }
      /* Also outranks Betty 5's dark blue hover. Its grey hover on disabled
         link buttons still wins. */
      .btn-link { color: var(--bx-accent-text); }
      /* The pane header styles its own. :where keeps Betty 5's unchanged
         border on disabled buttons. */
      .btn-bettytransparent:where(:not(.disabled, [disabled], fieldset[disabled] *)):is(.focus, :focus, :hover) {
        border-color: var(--bx-accent);
      }
      .btn-bettytransparent.inverse {
        border-color: var(--bx-text);
        color: var(--bx-text);
      }
      .btn-bettytransparent.inverse:is(:focus, :hover) { border-color: var(--bx-accent); }
      /* Outline icon buttons. */
      .basic-input-button-group .btn {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
        color: var(--bx-muted);
      }
      .basic-input-button-group .btn:hover {
        background-color: var(--bx-hover);
        color: var(--bx-text);
      }
      .basic-input-button-group .btn.active {
        background-color: var(--bx-border);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .basic-input-button-group .btn svg path { fill: var(--bx-muted); }
      .basic-input-button-group .btn:is(:hover, .active) svg path { fill: var(--bx-text); }
      .btn-icon-with-border {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
      }
      .btn-icon-with-border:hover { background-color: var(--bx-hover); }
      .btn-icon-with-border:active { background-color: var(--bx-border); }
      .btn-icon-with-border svg path { fill: var(--bx-muted); }
      /* Hover labels of buttons, including the pane header's. A ring and a
         shadow replace the contrast the white bubble had on Betty 5's navy
         header. :where leaves Betty 5's navy .dark labels and the icon bar's
         tool tips alone. */
      span.info-label:where(:not(.dark, .tool-tip)) {
        background-color: var(--bx-surface);
        box-shadow: 0 0 0 1px var(--bx-border), 0 8px 24px rgba(var(--bx-shadow), .18);
        color: var(--bx-text);
        .light { color: var(--bx-muted); }
      }
      /* Betty 5 gives the header's labels a light grey shadow of their own. */
      .pane .header span.info-label:where(:not(.dark, .tool-tip)) {
        box-shadow: 0 0 0 1px var(--bx-border), 0 8px 24px rgba(var(--bx-shadow), .18);
      }
      span.info-label:where(:not(.dark, .tool-tip))::after { border-top-color: var(--bx-surface); }

      /* ---------- Menu next to the icon bar ---------- */
      /* A graphite sheet with rounded left corners. The menu itself carries
         the icon bar's paint, fixed so that a gradient lines up with the
         bar's, and shows it in the corners; its header, body and footer
         carry the sheet's colour, or in the Betty theme a wash over that
         gradient. */
      .sidebar {
        background: var(--bx-bar) fixed;
        color: var(--bx-panel-text);
      }
      .sidebar > :is(.header, .body, .footer) { background-color: var(--bx-panel-fill); }
      .sidebar > .header {
        border-top-left-radius: var(--bx-sheet-radius);
        border-bottom: 1px solid var(--bx-panel-line);
        box-shadow: none;
        color: var(--bx-panel-strong);
      }
      /* The logo is a white image, on the dark strip in every theme. */
      .sidebar .header .title {
        color: var(--bx-panel-strong);
        font-size: 14px;
        font-weight: 600;
      }
      .bettyswitch .slider { background-color: var(--bx-faint); }
      /* The builder mode switch: a dark track, the accent when on. */
      .sidebar .bettyswitch-container.builder {
        .slider {
          background-color: var(--bx-panel-switch);
          border-color: transparent;
        }
        .slider::before {
          background-color: var(--bx-panel-strong);
          box-shadow: none;
        }
        .slider svg { fill: var(--bx-panel-muted); }
        .bettyswitch input:checked + .slider { background-color: var(--bx-accent); }
        .bettyswitch input:checked + .slider svg { fill: #fff; }
      }
      /* The profile is a card: a ring of its own colour widens it by 8px on
         each side without moving anything, and rounds it to about 10px. */
      .sidebar .profile {
        margin-inline: 16px;
        border-radius: 4px;
        background-color: var(--bx-panel-card);
        box-shadow: 0 0 0 8px var(--bx-panel-card);
        color: var(--bx-panel-muted);
      }
      .sidebar .profile strong { color: var(--bx-panel-strong); font-weight: 600; }
      /* The email address under the name. */
      .sidebar .profile .logged-in-user div {
        color: var(--bx-panel-muted);
        font-size: 12px;
        font-weight: 400;
      }
      .sidebar .profile .logged-in-user:hover div { color: var(--bx-panel-text); }
      /* The user settings that open from the profile. */
      .sidebar .profile input:is([type="checkbox"], [type="radio"]) + label { color: var(--bx-panel-text); }
      /* Betty 5's teal ring on a hovered avatar. Same order as Betty 5, so an
         impersonated user's own avatar keeps the solid ring. */
      .sidebar .profile:hover .avatar { border-color: var(--bx-accent); }
      .sidebar .profile-impersonate:hover .avatar {
        border-color: color-mix(in srgb, var(--bx-accent) 25%, transparent);
      }
      .sidebar .profile-impersonate:hover .avatar-impersonate { border-color: var(--bx-accent); }
      /* Betty 5 separates the sections with white lines. */
      .sidebar ul.nav li,
      .sidebar ul.nav li.active {
        background: transparent;
        border-left-color: transparent;
      }
      .sidebar ul.nav { border-bottom-color: transparent; }
      .sidebar ul.nav > li { border-top-color: transparent; }
      /* Section names, with their caret. */
      .sidebar ul.nav li a.section {
        color: var(--bx-panel-muted);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .08em;
      }
      .sidebar ul.nav li a.section:is(:hover, :focus) { color: var(--bx-panel-text); }
      /* Betty 5 shows a closed section's caret only on hover. */
      .sidebar ul.nav li a.section i { opacity: 1; }
      /* Each item keeps Betty 5's 48px row and its 4px left border, now
         transparent. A chip inside the row, 8px from the menu's sides, shows
         hover and the current item. The item's own stacking context keeps
         the chip above the menu and below the label. */
      .sidebar ul.nav li ul li {
        background: transparent;
        border-left-color: transparent;
        color: var(--bx-panel-text);
        isolation: isolate;
      }
      .sidebar ul.nav li ul li::before {
        content: "";
        position: absolute;
        inset: 2px 8px 2px 3px;
        z-index: -1;
        border-radius: 10px;
        background-color: transparent;
        transition: background-color .12s ease;
      }
      /* The .body step outranks Betty 5's hover rules, which also draw a light
         4px bar on the left. */
      .sidebar .body ul.nav li ul li:is(:hover, :focus) {
        background: transparent;
        border-left-color: transparent;
        color: var(--bx-panel-text);
      }
      .sidebar .body ul.nav li ul li:is(:hover, :focus)::before { background-color: var(--bx-panel-hover); }
      .sidebar ul.nav li ul li a { color: var(--bx-panel-text); }
      .sidebar ul.nav li ul li a i { color: var(--bx-panel-muted); }
      /* Builder mode adds Add grid, Add page and Add dashboard buttons under
         each section, on Betty 5's light grey. */
      .sidebar ul.nav button.new {
        background-color: transparent;
        border: 1px dashed color-mix(in srgb, var(--bx-panel-muted) 45%, transparent);
        border-radius: var(--bx-radius);
        color: var(--bx-panel-muted);
        i { color: inherit; }
      }
      .sidebar ul.nav button.new:is(:hover, :focus) {
        background-color: var(--bx-panel-hover);
        border-color: var(--bx-panel-muted);
        color: var(--bx-panel-strong);
      }
      /* Betty 5 colours a hovered current item with a rule that ties the
         hover rule above. */
      .sidebar .body ul.nav li ul li.active,
      .sidebar .body ul.nav li ul li.active:is(:hover, :focus) {
        background: transparent;
        border-left-color: transparent;
        color: var(--bx-panel-strong);
      }
      .sidebar .body ul.nav li ul li.active::before { background-color: var(--bx-panel-active); }
      /* The current item's bar at the chip's left edge, in place of Betty
         5's teal border. */
      .sidebar .body ul.nav li ul li.active::after {
        content: "";
        position: absolute;
        top: calc(50% - 10px);
        left: 3px;
        width: 3px;
        height: 20px;
        border-radius: 0 3px 3px 0;
        background-color: var(--bx-accent-bright);
      }
      /* Betty 5 fills a pressed item teal, with a 4px bar, in !important rules. */
      .sidebar ul.nav li ul li:active {
        background-color: transparent !important;
        border-left-color: transparent !important;
      }
      .sidebar ul.nav li ul li:active::before { background-color: var(--bx-panel-active); }
      .sidebar ul.nav li ul li:active i:not(.zmdi-settings) { color: var(--bx-panel-strong); }
      .sidebar ul.nav li ul li.active a,
      .sidebar ul.nav li ul li.active a i {
        color: var(--bx-panel-strong);
        font-weight: 600;
      }
      /* Collapsed, only the first 54px of the menu show beside the icon bar:
         the chips sit around the icons, the profile drops its card and the
         cut-off section names fade. */
      body:not(.show-sidebar) .sidebar {
        .profile {
          margin-inline: 10px;
          background-color: transparent;
          box-shadow: none;
        }
        .body ul.nav li ul li::before {
          right: auto;
          left: 1px;
          width: 44px;
        }
        .body ul.nav li ul li.active::after { left: 1px; }
        ul.nav li a.section {
          -webkit-mask-image: linear-gradient(to right, #000 26px, transparent 40px);
          mask-image: linear-gradient(to right, #000 26px, transparent 40px);
        }
      }
      .sidebar > .footer {
        border-top: 1px solid var(--bx-panel-line);
        border-bottom-left-radius: var(--bx-sheet-radius);
        box-shadow: none;
        /* Its icons are filled with a fixed navy. A fill property outranks
           the fill attribute without competing with Betty 5's link colours.
           The lists that open from it are light. */
        svg [fill]:not([fill="none"]) { fill: var(--bx-muted); }
        a:hover svg [fill]:not([fill="none"]) { fill: var(--bx-text); }
        /* Collapse, and notifications when there are any. */
        ul.list-unstyled > li > a > svg [fill]:not([fill="none"]) { fill: var(--bx-panel-muted); }
        ul.list-unstyled > li > a:hover > svg [fill]:not([fill="none"]) { fill: var(--bx-panel-strong); }

        /* Imports and downloads. Betty 5 marks a tab disabled when nothing is
           new, which dims its icon and drops the pointer, though it still
           opens its list. A focused tab looks open, as in Betty 5, also after
           a second click closed it. */
        .dl-ip-menu {
          > li,
          > li a { cursor: pointer; }
          > li a { color: var(--bx-text); }
          > li:is(.active, :focus) { background: var(--bx-surface); }
          > li > div > a > svg [fill]:not([fill="none"]) { fill: var(--bx-panel-muted); }
          > li:hover > div > a > svg [fill]:not([fill="none"]) { fill: var(--bx-panel-strong); }
          > li:is(.active, :focus) > div > a > svg [fill]:not([fill="none"]) { fill: var(--bx-accent-text); }
          > li.disabled > div > a > svg [fill]:not([fill="none"]) { opacity: .4; }
          ul {
            background-color: var(--bx-surface);
            box-shadow: 0 -8px 24px -8px rgba(var(--bx-shadow), .28);
          }
          ul li { background-color: var(--bx-surface); }
          ul li:hover { background-color: var(--bx-hover); }
          ul li a { color: var(--bx-text); }
          ul li a:not(.remove):hover { color: var(--bx-accent-text); }
          ul li a:not(.remove):hover svg path { fill: var(--bx-accent-text); }
          ul li small { color: var(--bx-muted); }
          ul li a.remove { color: var(--bx-faint); }
          ul li a.remove:hover,
          ul li a.cancel { color: var(--bx-danger); }
          ul li a.cancel:hover { color: var(--bx-text); }
        }
        .progress { background-color: var(--bx-hover); }
        ul.notification_container li {
          background-color: var(--bx-surface);
          border-color: var(--bx-border);
          box-shadow: 0 8px 24px rgba(var(--bx-shadow), .16);
          color: var(--bx-text);
        }
        ul.notification_container li p :is(b, strong) { color: var(--bx-text); }
        /* Betty 5 colours the links teal with !important. */
        ul.notification_container li p a { color: var(--bx-accent-text) !important; }
        ul.notification_container li a.close { color: var(--bx-muted); }
      }

      /* ---------- Panes ---------- */
      .pane { background: var(--bx-bg); }
      /* The pane under the slide-overs meets the menu without a shadow.
         Without the menu, as on the actions list, it meets the icon bar
         with rounded left corners on the bar's paint. */
      .main.wrapper > .pane { box-shadow: none; }
      .sidebar.hidden + .main.wrapper { background: var(--bx-bar) fixed; }
      .sidebar.hidden + .main.wrapper > .pane {
        border-radius: var(--bx-sheet-radius) 0 0 var(--bx-sheet-radius);
      }
      /* Slide-overs are sheets with rounded left corners and a deep shadow. */
      .main.wrapper > .wrapper .pane {
        border-radius: var(--bx-sheet-radius) 0 0 var(--bx-sheet-radius);
        box-shadow: -16px 0 40px rgba(var(--bx-shadow), .28);
      }
      /* The veil over a pane behind a slide-over. Betty 5 fades it in to an
         inline opacity of .15 and out to 0, which only !important outranks:
         a deeper veil takes the place of that .15, and still fades. */
      .pane > .overlay { background-color: var(--bx-shell); }
      .pane > .overlay[style*="opacity: 0.15"] { opacity: .45 !important; }
      .pane .footer {
        background: var(--bx-surface);
        border-top: 1px solid var(--bx-border);
        color: var(--bx-muted);
      }
      .pane .footer :is(a, .count) { color: var(--bx-muted); }
      .pane .footer a:hover { color: var(--bx-text); text-decoration: none; }
      .pane .footer div { color: var(--bx-muted); }
      /* Follow the link colour instead of Betty 5's teal, and black once
         clicked. */
      .pane .footer div a svg { fill: currentColor; }
      .pane .footer .sep {
        background: var(--bx-border-strong);
        border-left-color: var(--bx-border-strong);
      }
      /* The footer of a list. Betty 5 centres the count and Refresh, and
         draws the arrow before the batch actions on the form. */
      .pane.grid > .footer_raumer > .footer {
        background-color: var(--bx-subtle);
        .count {
          color: var(--bx-text);
          font-weight: 500;
        }
        /* A wider batch dropdown with more room inside and before Run. It
           narrows with the window, down to Betty 5's 150px, so that beside
           the menu the centred count stays clear of Run from 1280px up. */
        form select.form-control {
          width: clamp(150px, 50vw - 425px, 300px);
          max-width: none;
          margin-right: 8px;
          padding-left: 12px;
          padding-right: 34px;
          background-position: right 10px center;
        }
        /* Run: neutral, with a play glyph instead of Betty 5's green. */
        form .btn-bettynavgreen {
          font-weight: 600;
          .icon-holder {
            background-color: transparent;
            color: var(--bx-text);
          }
        }
        form .btn-bettynavgreen:is(:hover, :focus) { background-color: var(--bx-hover); }
      }
      /* The veil over a disabled footer. */
      .pane .footer.disabled::after { background-color: var(--bx-surface); }
      /* The Run test and Changes panels that slide down in a pane. */
      .pane .body .info-tabs {
        box-shadow: 1px 1px 3px 0 var(--bx-border);
        .run-test {
          background-color: var(--bx-bg);
          border-bottom-color: var(--bx-border);
          box-shadow: 0 0 5px 0 var(--bx-border-strong);
        }
        .run-test .form-control[disabled] { background-color: var(--bx-hover); }
      }
      .pane .body .info-tabs:not(.testing, .changes) { background-color: var(--bx-bg); }
      .pane .body .info-tabs.changes { background-color: var(--bx-surface); }

      /* ---------- Record lists ---------- */
      .pane.grid .body_raumer > .body,
      div.grid table { background-color: var(--bx-surface); }
      /* Hovered log rows inherit this colour. */
      div.grid table { color: var(--bx-text); }
      /* The scroll body of lists outside list panes, such as in a record view
         or a dialog. Betty 5 makes it transparent in list panes. */
      .fht-tbody { background-color: var(--bx-surface); }
      /* Betty 5 paints a light strip behind each list header. Past the last
         column, where no header cell covers it, it showed as a white spot. */
      div.grid .fht-table-wrapper::before { background-color: var(--bx-surface); }
      .pane :is(.filters_raumer, .no-records) + .fht-table-wrapper,
      .endpoint-groups-holder + .endpoints-container .table-holder .fht-table-wrapper {
        border-top-color: var(--bx-border);
      }
      div.grid thead { background: var(--bx-surface); }
      div.grid th {
        border-bottom: 1px solid var(--bx-border);
        border-left-color: transparent;
        border-right-color: var(--bx-divider);
        color: var(--bx-muted);
        font-size: 12px;
        font-weight: 600;
      }
      div.grid th a { color: inherit; }
      div.grid th a.sortable-active { color: var(--bx-text); }
      /* A list pane's header row is tinted up to the right edge. */
      .pane.grid > .body_raumer {
        .fht-thead thead,
        .fht-table-wrapper::before { background-color: var(--bx-subtle); }
      }
      div.grid td {
        background-color: var(--bx-surface);
        border-top-color: transparent;
        border-bottom-color: var(--bx-divider);
        color: var(--bx-text);
        font-size: 13.5px;
        font-weight: 400;
      }
      /* Betty 5 colours hovered and checked rows light grey, with selectors of
         up to eight classes, and draws a teal bar on their first cell. */
      div.grid tr:not(.active, .sum):is(:hover, .selected) td {
        background-color: var(--bx-row-hover) !important;
      }
      div.grid tr:not(.active, .sum):is(:hover, .selected) td:first-child {
        border-left-color: var(--bx-border-strong) !important;
      }
      /* Betty 5's row states, which the cell colours above would hide. */
      div.grid tr.error td {
        background-color: var(--bx-danger-soft);
        color: var(--bx-danger);
      }
      div.grid tr.warning td {
        background-color: var(--bx-warning-soft);
        color: var(--bx-warning);
      }
      div.grid tr:is(.sum, .sub-row) td {
        background-color: var(--bx-subtle);
        color: var(--bx-muted);
      }
      /* The totals row: its icons and the lines between its values. */
      div.grid tr.sum td {
        svg path { fill: currentColor; }
        span {
          border-left-color: var(--bx-border-strong);
          border-right-color: transparent;
        }
      }
      /* Child rows of a tree list, and the toggle that expands them. */
      div.grid tr.sub-row td:first-child { border-left-color: var(--bx-border-strong); }
      div.grid .expand-children:hover .fa { color: var(--bx-text); }
      /* The ring around stacked browser icons in a presence list. */
      div.grid .presence .grid-browser-img + .grid-browser-img { border-color: var(--bx-surface); }
      div.grid .scope {
        background-color: var(--bx-surface);
        box-shadow: inset 0 -1px 0 var(--bx-border);
      }
      /* An empty list. The dark theme drops its light illustration. */
      .pane.grid .body .no-records { background-color: var(--bx-surface); }
      /* Logs: the date filter label and the duration and JSON badges. */
      div.grid :is(.filters, .scope).log .raumer > div > span { color: var(--bx-muted); }
      tr.log td div.message :is(.label-duration, .label-json, .label-callback) {
        background-color: var(--bx-hover);
        border-color: var(--bx-border-strong);
      }
      tr.log td div.message .label-duration { color: var(--bx-muted); }
      tr.log td div.message :is(.label-json, .label-callback) { color: var(--bx-danger); }
      /* Logs: nested logs, time stamps, the unknown level, inline code and
         highlighted lines. */
      tr.log:hover td { border-bottom-color: var(--bx-divider) !important; }
      tr.log td {
        > .sub_logs { border-left-color: var(--bx-border-strong); }
        div.logs > .row:hover { background-color: var(--bx-border); }
        div.sub_logs .time { color: var(--bx-muted); }
        div.message .label-unknown {
          background-color: var(--bx-hover);
          color: var(--bx-muted);
        }
        div.message code {
          background-color: var(--bx-subtle);
          border-color: var(--bx-border-strong);
        }
        /* Keep these three in this order: the first two tie. */
        div.container-fluid div.row div.highlight {
          background-color: var(--bx-border);
          border-top-color: var(--bx-faint);
        }
        div.container-fluid div.background div.highlight {
          background-color: var(--bx-faint);
          border-color: var(--bx-muted);
        }
        div.container-fluid div.row:hover div.highlight {
          background-color: var(--bx-border);
          border-color: var(--bx-border);
        }
      }
      div.grid tr.active {
        background-color: var(--bx-accent-soft);
        border-top-color: transparent;
        border-bottom-color: transparent;
      }
      .pane.grid .body tr.active td,
      div.grid tbody tr.active:hover td {
        background: var(--bx-accent-soft);
        color: var(--bx-text);
      }
      .pane.grid .body tr.active td:first-child { box-shadow: inset 3px 0 0 var(--bx-accent); }
      /* Betty 5 makes link icons white in the active row, which was teal. */
      div.grid tr.active td a .fa { color: var(--bx-accent-text); }
      /* The banner above a list, such as the one on the actions list, is
         hidden. The list then starts right under the header, and the height
         Betty 5 measures for it ends at the footer, so its last row can be
         scrolled to. Other banners, as in the block store, stay. */
      .main.wrapper > .pane.grid > .body_raumer > .body > .banner { display: none; }
      .banner { background-color: var(--bx-surface); }

      /* ---------- Tables outside record lists ---------- */
      /* Static, bordered and striped tables in panes and fieldsets, and any
         Bootstrap table. :where() keeps these below the record list rules. */
      :where(.pane, fieldset) table {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
      }
      table.table-bordered,
      table.table-bordered > :is(thead, tbody, tfoot) > tr > :is(td, th) { border-color: var(--bx-border); }
      table.table-striped > tbody > tr:nth-of-type(odd) { background-color: var(--bx-subtle); }
      table.table.static-table thead {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
      }
      table.table.static-table > thead > tr > th { border-bottom-color: var(--bx-border); }
      table:where(.table) > :is(thead, tbody, tfoot) > tr > :is(td, th) { border-top-color: var(--bx-border); }
      table:where(.table) > thead > tr > th { border-bottom-color: var(--bx-border); }
      table:where(.table) > tbody + tbody { border-top-color: var(--bx-border); }
      .table-danger { background-color: var(--bx-danger-soft); }
      /* The contents table of a block. */
      .inside-block thead {
        background-color: var(--bx-subtle);
        border-top-color: var(--bx-border);
        border-bottom-color: var(--bx-border);
      }
      .inside-block thead tr th {
        border-right-color: var(--bx-border);
        border-bottom-color: var(--bx-border);
      }
      /* Statistics: charts and condensed striped tables. */
      .pane .body .stats {
        .chart { border-color: var(--bx-border); }
        .stats-subheader {
          background-color: var(--bx-subtle);
          border-color: var(--bx-border);
        }
        .metrics-missing a { color: var(--bx-text); }
        .table {
          border-color: var(--bx-border);
          > thead > tr > th { border-bottom-color: var(--bx-border); }
          > tbody > tr > td { border-top-color: var(--bx-border); }
          a { color: var(--bx-text); }
          a:hover { color: var(--bx-accent-text); }
        }
        .table-condensed > thead > tr > th {
          background-color: var(--bx-subtle);
          color: var(--bx-text);
        }
        .table-striped > tbody > tr:nth-of-type(odd) { background-color: var(--bx-surface); }
        .table-striped > tbody > tr:nth-of-type(even) { background-color: var(--bx-subtle); }
      }
      /* Key and value lists. */
      ul.data {
        background-color: var(--bx-surface);
        border-top-color: var(--bx-border-strong);
        border-left-color: var(--bx-divider);
        border-right-color: var(--bx-divider);
        box-shadow: inset 0 1px 0 0 var(--bx-divider);
        > li {
          border-top-color: var(--bx-divider);
          color: var(--bx-text);
        }
      }

      /* ---------- Record view and edit form ---------- */
      .fieldsets .well,
      .main-fieldsets .well {
        background-color: var(--bx-surface);
        border: 1px solid var(--bx-border);
        border-radius: 12px;
        box-shadow: 0 1px 2px rgba(var(--bx-shadow), .04);
      }
      .fieldsets legend,
      .main-fieldsets legend {
        border-bottom-color: var(--bx-border);
        color: var(--bx-text);
        font-size: 15px;
        font-weight: 600;
      }
      .fieldsets .control-label,
      .main-fieldsets .control-label {
        color: var(--bx-muted);
        font-size: 13px;
        word-break: normal;
        overflow-wrap: break-word;
      }
      .fieldsets .form-control-static,
      .main-fieldsets .form-control-static { color: var(--bx-text); }

      /* In a narrow pane, put each label above its value instead of squeezing it. */
      .pane form.fieldsets { container-type: inline-size; }
      @container (max-width: 620px) {
        .form-group > .control-label {
          float: none;
          width: 100%;
          padding-top: 0;
          padding-bottom: 2px;
          text-align: left;
        }
        .form-group > .component {
          float: none;
          width: 100%;
          margin-left: 0;
        }
      }

      .pane .form-control,
      .betty-modal .form-control {
        background-color: var(--bx-field);
        border-color: var(--bx-border-strong);
        border-radius: var(--bx-radius);
        color: var(--bx-text);
        transition: border-color .12s ease, box-shadow .12s ease;
      }
      .pane .form-control:focus,
      .betty-modal .form-control:focus {
        border-color: var(--bx-accent);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--bx-accent) 22%, transparent);
      }
      :is(.pane, .betty-modal) .form-control:is([disabled], [readonly]) {
        background-color: var(--bx-hover);
      }
      :is(.pane, .betty-modal) .form-control::placeholder { color: var(--bx-faint); }
      .pane .input-group-addon {
        background: var(--bx-hover);
        border-color: var(--bx-border-strong);
        color: var(--bx-muted);
      }
      .pane .input-group-addon:first-child {
        border-radius: var(--bx-radius) 0 0 var(--bx-radius);
      }
      /* Outside panes: the date, time and unit addons of forms in dialogs and
         popovers. Betty 5's tinted valid and invalid states stay; its opaque
         light red error state takes the danger colours. */
      :is(.betty-modal, .popover-content) .input-group-addon:not(.has-error *, .has-warning *, .has-success *, .valid *, .invalid *) {
        background-color: var(--bx-hover);
        border-color: var(--bx-border-strong);
        color: var(--bx-muted);
      }
      :is(.betty-modal, .popover-content) .has-error .input-group-addon:not(.valid *, .invalid *) {
        background-color: var(--bx-danger-soft);
        border-color: var(--bx-danger);
        color: var(--bx-danger);
      }
      .pane .input-group > .form-control:not(:first-child),
      .pane .input-group .twitter-typeahead .form-control {
        border-radius: 0 var(--bx-radius) var(--bx-radius) 0;
      }
      .pane .twitter-typeahead .tt-hint { border-color: transparent; }
      /* Disabled controls keep the field's border on hover and in inline
         groups. */
      :is(.pane, .betty-modal) .form-control[disabled]:hover,
      :is(.pane, .betty-modal) .form-inline .form-control[disabled] {
        border-color: var(--bx-border-strong);
      }
      :is(.pane, .betty-modal) fieldset[disabled] .form-control { background-color: var(--bx-hover); }
      .fieldsets.inline .form-control[disabled] { color: var(--bx-muted); }
      /* Labels: only Betty 5's own pane rule is outranked, and the yellow
         builder mode bar keeps its dark label. */
      :where(.pane) label:where(:not(.builder_mode *)) { color: var(--bx-text); }
      input:is([type="checkbox"], [type="radio"]) + label { color: var(--bx-muted); }
      input:is([type="checkbox"], [type="radio"])[disabled] + label { color: var(--bx-faint); }
      /* Plain text values and sub view links in values. */
      :is(.pane, .betty-modal) .form-group .component { color: var(--bx-text); }
      :is(.add, .edit, .show) fieldset .form-control-static a.subview { color: var(--bx-text); }
      /* Builder mode: the name, description and label inputs in the pane
         header. */
      .header :is(input[name="description"], input[name="name"], select[name="label_property"]) {
        color: var(--bx-text);
      }
      /* Add and edit forms draw their fields on a grey band inside the well. */
      :is(.add, .edit, .builder) fieldset .components {
        background-color: var(--bx-subtle);
        border-top-color: var(--bx-border);
        border-bottom-color: var(--bx-border);
      }
      /* Folded or folding fieldsets hide the band's lines in the well's
         colour. */
      :is(.add, .edit, .show) fieldset .components:is(.animating, :not(.is-opened)) {
        border-top-color: var(--bx-surface);
        border-bottom-color: var(--bx-surface);
      }
      /* The veil over a field while it saves, and its spinner. */
      :is(.add, .edit, .show) fieldset .component.busy::after { background-color: var(--bx-surface); }
      .form-group .spinner {
        border-color: var(--bx-border-strong);
        border-right-color: var(--bx-accent);
      }
      /* Inline editing in the record view: the hovered or edited field. */
      body:not(.builder) .form-group.editable:is(.editting, :hover) {
        background-color: var(--bx-row-hover);
        box-shadow: 0 0 0 1px var(--bx-border);
      }
      /* Builder mode: the drop zone of a new fieldset, component placeholders
         and the hover border Betty 5 pins to its own light grey. */
      :is(.pane, fieldset) .well.unsaved .components {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border-strong);
      }
      .builder .form-group .component .component-container { background-color: var(--bx-hover); }
      .builder .fieldsets .form-control:hover { border-color: var(--bx-border-strong); }
      /* A relation field with autocomplete. Its suggestions set no colour and
         inherit the page's. */
      .tt-dropdown-menu {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        box-shadow: 0 12px 32px rgba(var(--bx-shadow), .14);
        color: var(--bx-text);
      }
      .tt-suggestion.tt-cursor {
        background-color: var(--bx-hover);
        background-image: none;
        color: var(--bx-text);
      }
      .tt-suggestion.tt-cursor a { color: inherit; }
      /* Betty 5 fills these with !important. Its third selector greys inputs
         inside a disabled fieldset. */
      .fieldsets .components .form-group .form-control.tt-input:is([disabled], [readonly]),
      .fieldsets .components .form-group fieldset[disabled] .form-control.tt-input {
        background-color: var(--bx-hover) !important;
      }
      :is(.add, .edit, .show) fieldset .form-group.auto_complete .remove { color: var(--bx-muted); }
      :is(.add, .edit, .show) fieldset .form-group.auto_complete .remove:hover { color: var(--bx-text); }
      /* A relation field with several values, as chips. */
      :is(.pane, .betty-modal) .tokenfield {
        .token {
          background-color: var(--bx-hover);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        .token:hover { border-color: var(--bx-faint); }
        /* Betty 5 keeps a disabled field's chips unchanged on hover. */
        &.disabled .token:hover { border-color: var(--bx-border-strong); }
        .token.active { border-color: var(--bx-accent); }
        /* Invalid chips keep Betty 5's bare look with a dotted underline. */
        .token.invalid {
          background-color: transparent;
          border-color: transparent;
          border-bottom-color: var(--bx-danger);
        }
        .token.invalid.active {
          background-color: var(--bx-hover);
          border-color: var(--bx-hover);
        }
        .token:focus {
          background-color: var(--bx-accent);
          border-color: var(--bx-accent);
          color: #fff;
        }
        /* The remove cross is Bootstrap's black .close. */
        .token .close {
          color: var(--bx-text);
          text-shadow: none;
        }
        /* With autocomplete, the typing input takes the typeahead's grey. */
        .token-input { color: var(--bx-text); }
        &.form-control.disabled { background-color: var(--bx-hover); }
      }
      /* The white list box inside some fields. Builder mode keeps it
         transparent. */
      .form-group .container-white { border-color: var(--bx-border-strong); }
      .form-group .container-white:not(.builder *) { background-color: var(--bx-field); }
      .form-group .container-white li + li { border-top-color: var(--bx-border); }
      /* The searchable picker list under a field. Its items set no colour of
         their own. */
      .form-control-container {
        background-color: var(--bx-field);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
        .form-control-container__header input:is(:focus, :hover) + .search-close svg path { fill: var(--bx-text); }
        .form-control-container__searchcontent {
          .info-panel { color: var(--bx-text); }
          .info-panel .info-panel__img {
            background-color: var(--bx-hover);
            box-shadow: 0 0 0 2px var(--bx-faint), 0 0 0 4px var(--bx-field);
          }
          li i { background-color: var(--bx-hover); }
          li.item:hover { background-color: var(--bx-row-hover); }
          li.searchcontent-category {
            background-color: var(--bx-hover);
            color: var(--bx-muted);
          }
          li.selected,
          li.selected:hover,
          li.item.selected:hover {
            background-color: var(--bx-accent);
            color: #fff;
          }
        }
      }

      /* ---------- Dropdown menus ---------- */
      .dropdown-menu {
        background-color: var(--bx-surface);
        border: 1px solid var(--bx-border);
        border-radius: var(--bx-radius);
        box-shadow: 0 12px 32px rgba(var(--bx-shadow), .14);
        color: var(--bx-text);
      }
      .dropdown-menu > li > a { color: var(--bx-text); }
      /* Bootstrap's theme paints a hovered item with a light gradient, and an
         active one with a blue one. */
      .dropdown-menu > li > a:is(:hover, :focus) {
        background-color: var(--bx-hover);
        background-image: none;
        color: var(--bx-text);
      }
      .dropdown-menu > .active > a,
      .dropdown-menu > .active > a:is(:hover, :focus) {
        background-color: var(--bx-accent-soft);
        background-image: none;
        color: var(--bx-accent-text);
      }
      .dropdown-menu .divider { background-color: var(--bx-border); }
      .dropdown-menu.dropdown-caret::after { border-bottom-color: var(--bx-surface); }

      /* ---------- Header tools: builder, export, filter ---------- */
      .pane .header .title.description {
        color: var(--bx-muted);
        font-weight: 500;
      }
      .pane .header .btn-builder { color: var(--bx-muted); }
      .pane .header .btn-builder:hover { color: var(--bx-text); }
      /* The active one gets the hover chip (see Top bars) in the accent. */
      .pane .header .btn-filter.active,
      .pane .header .open > .btn-export {
        background: var(--bx-accent-soft);
        border-radius: 14px;
        box-shadow: inset 0 0 0 4px var(--bx-surface);
        color: var(--bx-accent-text);
      }
      /* Other active header buttons get the same chip. This ties the header's
         hover rule, so it comes after it. */
      .pane .header .btn-bettydarkblue.active {
        background-color: var(--bx-accent-soft);
        border-radius: 14px;
        box-shadow: inset 0 0 0 4px var(--bx-surface);
        color: var(--bx-accent-text);
      }
      .pane .header .btn-bettydarkblue.active svg path { fill: var(--bx-accent-text); }

      /* ---------- Export menu ---------- */
      .dropdown-export {
        width: 280px;
        padding: 6px;
      }
      .dropdown-export > li > a {
        display: flex;
        align-items: center;
        gap: 2px;
        border-radius: 6px;
        color: var(--bx-text);
        padding: 6px 6px 6px 10px;
      }
      .dropdown-export > li > a:hover,
      .dropdown-export > li > a:focus {
        background: var(--bx-hover);
        color: var(--bx-text);
      }
      .dropdown-export > li > a > span {
        flex: 1;
        order: -1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dropdown-export > li > a > i {
        flex: 0 0 24px;
        order: 1;
        height: 24px;
        border-radius: 6px;
        color: var(--bx-muted);
        line-height: 24px;
        text-align: center;
      }
      .dropdown-export > li > a > i.zmdi-delete { order: 2; }
      .dropdown-export > li > a > i:hover {
        background: var(--bx-surface);
        box-shadow: 0 0 0 1px var(--bx-border);
        color: var(--bx-accent-text);
      }
      .dropdown-export > li > a > i.zmdi-delete:hover { color: var(--bx-danger); }
      .dropdown-export > li.divider {
        background: var(--bx-border);
        margin: 6px 4px;
      }
      .dropdown-export > li.new > a {
        color: var(--bx-accent-text);
        font-weight: 600;
        padding: 8px 10px;
      }
      .dropdown-export > li.new > a::before {
        content: "+";
        margin-right: 6px;
      }

      /* ---------- Filters ---------- */
      /* Shadows instead of borders: the grid offsets its rows by this bar's height. */
      .pane .filters {
        background: var(--bx-surface);
        box-shadow: inset 0 -1px 0 var(--bx-border);
      }
      .pane .filters ul.buttons .filter {
        background: var(--bx-surface);
        border: 1px solid var(--bx-border-strong);
        border-radius: 999px;
        color: var(--bx-text);
        font-size: 12.5px;
        padding: 2px 12px;
      }
      .pane .filters ul.buttons .filter:hover { background: var(--bx-hover); }
      .pane .filters ul.buttons .filter.active {
        background: var(--bx-accent-soft);
        border-color: color-mix(in srgb, var(--bx-accent) 35%, transparent);
        color: var(--bx-accent-text);
        font-weight: 600;
      }
      .pane .filters div.filter_editor {
        background: var(--bx-subtle);
        box-shadow: inset 0 1px 0 var(--bx-border), 0 12px 24px -12px rgba(var(--bx-shadow), .18);
      }
      .pane .filters form.filter_editor { background: transparent; }
      /* Keep the scope, name and save controls on one line. */
      .filter_editor .actions .pull-right {
        display: flex;
        align-items: center;
        gap: 10px;
        white-space: nowrap;
      }
      .filter_editor .actions .pull-right label {
        margin: 0;
        color: var(--bx-muted);
      }
      .filter_editor .and_or .btn {
        background: var(--bx-surface);
        border: 1px solid var(--bx-border-strong);
        color: var(--bx-muted);
        font-weight: 600;
      }
      .filter_editor .and_or .btn:first-child { border-radius: 6px 0 0 6px; }
      .filter_editor .and_or .btn:last-child { border-radius: 0 6px 6px 0; }
      .filter_editor .and_or .btn.active {
        background: var(--bx-accent);
        border-color: var(--bx-accent);
        color: #fff;
      }
      .filter_editor .btn-minus {
        background: transparent;
        border-color: transparent;
        border-radius: 6px;
        color: var(--bx-muted);
      }
      .filter_editor .btn-minus:hover {
        background: var(--bx-danger-soft);
        color: var(--bx-danger);
      }
      .filter_editor .add_and_group .btn,
      .betty-modal .btn-bettyxs.btn-bettyblue {
        background: var(--bx-accent-soft);
        border: 1px dashed color-mix(in srgb, var(--bx-accent) 45%, transparent);
        border-radius: 6px;
        color: var(--bx-accent-text);
        font-weight: 600;
      }
      .filter_editor .add_and_group .btn:hover,
      .betty-modal .btn-bettyxs.btn-bettyblue:hover {
        background: color-mix(in srgb, var(--bx-accent) 16%, var(--bx-surface));
        color: var(--bx-accent-text);
      }
      .filter_editor .variable_criteria,
      .filter_editor .btn-toggle { border-radius: var(--bx-radius); }
      /* Betty 5 makes the path selects 100% wide, capped at 148px, but sizes
         the path to their text. A nested select with short options then fills
         its indented row and pushes its caret onto the next line. A fixed
         width keeps every level like the first. */
      .filter_editor .path > .property > select { width: 148px; }
      /* Filter texts, also in the filter sets of action inputs. */
      :is(div.filter_editor_form, form.filter_editor) {
        .actions { color: var(--bx-text); }
        .criteria a:not(.btn) { color: var(--bx-text); }
      }
      .basic_input div.filter_editor_form ul:not(:empty) { background-color: var(--bx-subtle); }

      /* ---------- Checkboxes and radios ---------- */
      /* Betty 5 draws these from teal sprite images, whose bluish greys tint
         under any filter that recolours the teal. Draw them from the tokens. */
      input[type="checkbox"] + label > span:empty,
      input[type="radio"] + label > .radiostyle {
        background-color: var(--bx-field);
        background-image: none;
        box-shadow: inset 0 0 0 1px var(--bx-border-strong);
        transition: background-color .12s ease, box-shadow .12s ease;
      }
      input[type="checkbox"] + label > span:empty { border-radius: 4px; }
      input[type="radio"] + label > .radiostyle { border-radius: 50%; }
      input:is([type="checkbox"], [type="radio"]):not([disabled]) + label:hover > :is(span:empty, .radiostyle) {
        box-shadow: inset 0 0 0 1px var(--bx-muted);
      }
      input[type="checkbox"]:checked + label > span:empty {
        background-color: var(--bx-accent);
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8.4l2.6 2.6L12 5.6' fill='none' stroke='white' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
        background-position: center;
        box-shadow: none;
      }
      input[type="radio"]:checked + label > .radiostyle {
        box-shadow: inset 0 0 0 5px var(--bx-accent);
      }
      input:is([type="checkbox"], [type="radio"])[disabled] + label > :is(span:empty, .radiostyle) {
        background-color: var(--bx-hover);
        box-shadow: inset 0 0 0 1px var(--bx-border);
      }
      input[type="checkbox"][disabled]:checked + label > span:empty {
        background-color: var(--bx-border-strong);
      }
      input[type="radio"][disabled]:checked + label > .radiostyle {
        box-shadow: inset 0 0 0 5px var(--bx-border-strong);
      }
      .betty-modal input[type="radio"] { border-color: var(--bx-border-strong); }
      .betty-modal input[type="radio"]:checked,
      .betty-modal input[type="radio"]:checked::after {
        border-color: var(--bx-accent);
      }

      /* ---------- Dialogs ---------- */
      .modal-backdrop.in {
        background-color: #111827;
        opacity: .45;
      }
      .betty-modal .modal-content {
        background-color: var(--bx-surface);
        border: 0;
        border-radius: 14px;
        box-shadow: 0 24px 64px rgba(var(--bx-shadow), .28);
        color: var(--bx-text);
        font-family: var(--bx-font);
      }
      .betty-modal .modal-header {
        background: var(--bx-surface);
        border-bottom: 1px solid var(--bx-border);
        border-radius: 14px 14px 0 0;
      }
      .betty-modal .modal-title {
        color: var(--bx-text);
        font-size: 16px;
        font-weight: 600;
      }
      .betty-modal .modal-header .close {
        color: var(--bx-muted);
        opacity: 1;
        text-shadow: none;
      }
      .betty-modal .modal-header .close:hover { color: var(--bx-text); }
      /* Betty 5 fills the header of a dangerous action red, under a white
         title. */
      .betty-modal .modal-header.danger :is(h4, .modal-title) { color: var(--bx-danger); }
      .betty-modal .modal-footer {
        background: var(--bx-subtle);
        border-top: 1px solid var(--bx-border);
        border-radius: 0 0 14px 14px;
      }
      /* Betty 5 writes white text on its dark dialog headers. */
      .betty-modal.grid .modal-header { color: var(--bx-text); }
      /* The footer of the dialog that picks a record: count, paging links,
         reload icon and separators. */
      .modal.grid .modal-footer {
        background-color: var(--bx-subtle);
        border-top-color: var(--bx-border);
        div,
        div a { color: var(--bx-muted); }
        div a:hover { color: var(--bx-text); }
        div a svg { fill: currentColor; }
        .sep {
          background-color: var(--bx-border);
          border-left-color: var(--bx-border);
        }
      }
      .modal-body .required-fields {
        background-color: var(--bx-subtle);
        border-bottom-color: var(--bx-border);
        color: var(--bx-muted);
      }
      .betty-modal .modal-body form.fieldsets {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
      }
      /* Tables in the list and details panels of a dialog. */
      :is(div.details, div.list) {
        table {
          background-color: var(--bx-surface);
          border-top-color: var(--bx-border-strong);
          border-left-color: var(--bx-divider);
          border-right-color: var(--bx-divider);
          box-shadow: inset 0 1px 0 0 var(--bx-divider);
        }
        .inner_details table td { background-color: var(--bx-surface); }
      }
      .modal-body .details .footer {
        background-color: var(--bx-surface);
        border-top-color: var(--bx-border);
      }

      /* ---------- Wizards ---------- */
      .wizard :is(.modal-body, .wizard-content) { background-color: var(--bx-subtle); }
      .wizard h5 { color: var(--bx-text); }
      .wizard .nav-tabs {
        background-color: var(--bx-surface);
        border-bottom-color: var(--bx-border);
      }
      .wizard .nav-tabs > li > a { color: var(--bx-text); }
      .wizard .nav-tabs > li.active > a {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
      }
      .wizard .more-info-side {
        background-color: var(--bx-hover);
        border-left-color: var(--bx-border);
      }
      /* The steps keep Betty 5's green for active and completed steps. */
      .wizard .wizard-steps .wizard-step {
        background-color: var(--bx-hover);
        border-color: var(--bx-border);
      }
      .wizard .wizard-steps .wizard-step:not(:last-child)::before { border-color: var(--bx-border); }
      .wizard .wizard-steps .wizard-step .text-holder { color: var(--bx-text); }
      .wizard .wizard-steps .wizard-step:is(.active, .completed),
      .wizard .wizard-steps .wizard-step:is(.active, .completed):not(:last-child)::before {
        background-color: var(--bx-surface);
        border-color: #77d413;
      }
      .wizard .wizard-steps .wizard-step.active,
      .wizard .wizard-steps .wizard-step.active:not(:last-child)::before {
        background-color: color-mix(in srgb, #77d413 16%, var(--bx-surface));
      }
      #search-public-files,
      .wizard-search { border-color: var(--bx-border-strong); }
      /* Choice cards and icon choices. */
      .wizard-select {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        box-shadow: 0 1px 0 0 var(--bx-border);
        .toolbar {
          background-color: var(--bx-subtle);
          border-top-color: var(--bx-border);
        }
        .toolbar.white { background-color: var(--bx-surface); }
        /* :where keeps this below Betty 5's white title on the selected card. */
        :where(.toolbar) h6,
        .toolbar-title { color: var(--bx-text); }
      }
      /* The rule above outranks Betty 5's lifted shadow on the selected card. */
      .wizard-select.selected { box-shadow: 0 2px 8px 0 rgba(var(--bx-shadow), .2); }
      .wizard-select:is(:hover, .selected),
      input[type="radio"]:checked + label.wizard-select.radio-inline { border-color: var(--bx-accent); }
      .wizard-select.selected .toolbar { background-color: var(--bx-accent); }
      input[type="radio"]:checked + label.wizard-select.radio-inline .toolbar {
        background-color: var(--bx-accent-soft);
      }
      .betty-select-group {
        .betty-select-icon {
          background-color: var(--bx-surface);
          border-color: var(--bx-border-strong);
        }
        .betty-select:hover .betty-select-icon { border-color: var(--bx-accent); }
        .betty-select.selected .betty-select-icon {
          background-color: var(--bx-accent-soft);
          border-color: var(--bx-accent);
        }
        .betty-select.selected .svg-one-color svg path { fill: var(--bx-accent-text); }
        .betty-select.selected .svg-two-color svg .svg-use {
          fill: var(--bx-accent-soft);
          stroke: var(--bx-accent-text);
        }
        .betty-select label { color: var(--bx-text); }
      }
      /* Block choices in a wizard. */
      .wizard-blocks-wrapper {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
      }
      .blocks .block {
        color: var(--bx-text);
        .block__wrapper:hover:not(.selected, .disabled) { background-color: var(--bx-hover); }
        .block__wrapper:active:not(.selected, .disabled) { background-color: var(--bx-border); }
        .selected {
          background-color: var(--bx-accent);
          color: #fff;
        }
      }

      /* ---------- Confirm popups ---------- */
      /* Betty 5 asks "are you sure" with SweetAlert, for removing an import or
         download and many other actions. */
      .swal2-modal {
        /* SweetAlert sets a white background inline. */
        background-color: var(--bx-surface) !important;
        border-radius: 14px;
        box-shadow: 0 24px 64px rgba(var(--bx-shadow), .28);
        font-family: var(--bx-font);
        .swal2-title {
          color: var(--bx-text);
          font-size: 20px;
        }
        .swal2-content {
          color: var(--bx-muted);
          font-size: 15px;
        }
        .swal2-close { color: var(--bx-faint); }
        .swal2-close:hover { color: var(--bx-danger); }
        :is(.swal2-input, .swal2-textarea, .swal2-file) {
          background-color: var(--bx-field);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        :is(.swal2-input, .swal2-textarea, .swal2-file):focus {
          border-color: var(--bx-accent);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--bx-accent) 22%, transparent);
        }
        :is(.swal2-input, .swal2-textarea, .swal2-file)::placeholder { color: var(--bx-faint); }
        :is(.swal2-select, .swal2-checkbox) { color: var(--bx-text); }
        .swal2-validationerror {
          background-color: var(--bx-danger-soft);
          color: var(--bx-danger);
        }
      }
      /* SweetAlert fills parts of its success icon with the popup's colour,
         white, in inline styles that only !important outranks. */
      .swal2-icon.swal2-success :is([class^="swal2-success-circular-line"], .swal2-success-fix) {
        background-color: var(--bx-surface) !important;
      }
      .sweet-content ul.messages li.error { color: var(--bx-text); }

      /* ---------- Model browser: add column, column path, compose export ---------- */
      /* Also the variables browser. The ul:is() step outranks Betty 5's own
         per-column rules, such as ".model_browser ul.path li:nth-child(2n) h4".
         The columns are positioned absolutely below a 40px heading, so the
         heading keeps its height. */
      :is(.model_browser, .variables_browser) ul:is(.variables, .path, .model-list) {
        > li { background-color: var(--bx-subtle); }
        li > h4 {
          background: var(--bx-subtle);
          border-color: transparent;
          box-shadow: inset 0 -1px 0 var(--bx-border);
          color: var(--bx-muted);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: .06em;
          line-height: 20px;
          text-transform: uppercase;
        }
        li > h4 .new-property { color: var(--bx-muted); }
        li > h4 .new-property:hover { color: var(--bx-accent-text); }
        .list-group-item {
          background-color: var(--bx-surface);
          border-color: var(--bx-divider);
          color: var(--bx-text);
          font-size: 13.5px;
          transition: background-color .12s ease;
        }
        /* Also an item highlighted with the keyboard. Betty 5's hover rules
           outrank a plain :hover here. */
        .list-group-item:is(:hover, .hover):not(.disabled, .active) {
          background: var(--bx-hover);
          border-color: var(--bx-divider);
          color: var(--bx-text);
        }
        .list-group-item label { color: var(--bx-muted); }
        .list-group-item .fa-arrow-circle-right { color: var(--bx-faint); }
        .list-group-item.active,
        .list-group-item.active:hover {
          background: var(--bx-accent-soft);
          border-color: var(--bx-divider);
          box-shadow: inset 3px 0 0 var(--bx-accent);
          color: var(--bx-accent-text);
          font-weight: 600;
        }
        .list-group-item.active label,
        .list-group-item.active .fa-arrow-circle-right {
          color: var(--bx-accent-text);
        }
        .list-group-item.disabled,
        .list-group-item.disabled:hover,
        .list-group-item.disabled:focus {
          background: var(--bx-subtle);
          color: var(--bx-faint);
        }
        .list-group-item.disabled label { color: var(--bx-faint); }
        .list-group-item i.edit { color: var(--bx-muted); }
        .list-group-item i.add {
          background: var(--bx-accent-soft);
          border-radius: 6px;
          color: var(--bx-accent-text);
          text-align: center;
        }
        .list-group-item i.add:hover {
          background: var(--bx-accent);
          color: #fff;
        }
      }
      .variables_browser .list-group button {
        background-color: var(--bx-hover);
        color: var(--bx-muted);
      }
      /* Input variables of a model: the lines around each row, the add
         button and the value. The red remove button keeps Betty 5's fill. */
      :is(.export, .model_browser, .variables_browser) ul.model-list .input-variables .input-variable-container {
        > :is(label, .input-variable) {
          border-top-color: var(--bx-border);
          border-bottom-color: var(--bx-border);
        }
        > .input-variable {
          button:not(.btn-bettyred) {
            background-color: var(--bx-accent);
            color: #fff;
          }
          button:not(.btn-bettyred):hover { background-color: var(--bx-accent-hover); }
          .form-control-static {
            background-color: var(--bx-field);
            border-color: var(--bx-border-strong);
          }
        }
      }
      .betty-modal .modal-footer .breadcrumb-container label {
        background: var(--bx-hover);
        border-radius: 999px;
        color: var(--bx-text);
      }
      .betty-modal .modal-footer .breadcrumb-container .breadcrumb a { color: var(--bx-muted); }
      .betty-modal .btn-bettyxs.btn-bettyred {
        background: var(--bx-danger-soft);
        border-color: transparent;
        border-radius: 6px;
        color: var(--bx-danger);
      }
      .betty-modal .btn-bettyxs.btn-bettyred:hover {
        background: color-mix(in srgb, var(--bx-danger) 18%, var(--bx-surface));
        color: var(--bx-danger);
      }

      /* ---------- Compose export ---------- */
      .betty-modal.export .list h4 {
        background: var(--bx-subtle);
        border-color: transparent;
        box-shadow: inset 0 -1px 0 var(--bx-border);
        color: var(--bx-muted);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .06em;
        line-height: 20px;
        text-transform: uppercase;
      }
      /* Wizards that compose a list of fields share these parts. */
      .betty-modal:is(.export, .wizard) .arrowbox { background: var(--bx-bg); }
      .betty-modal:is(.export, .wizard) :is(.list, .arrowbox) { border-left-color: var(--bx-border); }
      .betty-modal:is(.export, .wizard) .arrow-right { border-left-color: var(--bx-faint); }
      .betty-modal:is(.export, .wizard) .btn-all {
        background: var(--bx-surface);
        border: 1px dashed var(--bx-border-strong);
        border-radius: var(--bx-radius);
        color: var(--bx-accent-text);
        font-weight: 600;
      }
      .betty-modal:is(.export, .wizard) .btn-all:hover {
        background: var(--bx-accent-soft);
        border-color: var(--bx-accent);
      }
      .betty-modal .modal-body > .raumer { background-color: var(--bx-subtle); }
      .betty-modal :is(.list, .details) { background-color: var(--bx-surface); }
      /* Betty 5's black file name text outranks the dialog field colour. */
      .betty-modal:is(.export, .wizard) .modal-footer .export_filename {
        background-color: var(--bx-field);
        color: var(--bx-text);
      }
      .betty-modal:is(.export, .wizard) .definition_list { border-color: var(--bx-border); }
      .betty-modal:is(.export, .wizard) .definition_list li {
        background-color: var(--bx-surface);
        border-top-color: transparent;
        border-bottom-color: var(--bx-divider);
        cursor: grab;
      }
      .betty-modal:is(.export, .wizard) .definition_list li:hover { background: var(--bx-hover); }
      .betty-modal:is(.export, .wizard) .definition_list .label {
        color: var(--bx-text);
        font-weight: 600;
      }
      .betty-modal:is(.export, .wizard) .definition_list .path {
        color: var(--bx-muted);
        font-family: ui-monospace, "Cascadia Mono", Consolas, monospace;
        font-size: 11px;
      }
      .betty-modal:is(.export, .wizard) .settings {
        :is(label, .radiolabel) { color: var(--bx-text); }
        .form-control {
          background-color: var(--bx-field);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        input[type="radio"] {
          background-color: var(--bx-field);
          border-color: var(--bx-border-strong);
        }
        input[type="radio"]:checked { border-color: var(--bx-accent); }
        input[type="radio"]:checked::after { color: var(--bx-accent); }
      }
      .betty-modal:is(.export, .wizard) :is(.settings, .modal-footer) .form-control:is(:hover, :focus) {
        border-color: var(--bx-accent);
      }
      .betty-modal:is(.export, .wizard) .file-name label {
        color: var(--bx-muted);
        font-weight: 600;
        letter-spacing: .06em;
      }

      /* ---------- Product changes (Profile menu) ---------- */
      .product-change {
        background-color: var(--bx-surface);
        box-shadow: 0 0 0 1px var(--bx-border), 0 8px 24px -12px rgba(var(--bx-shadow), .2);
        :is(p, ul, figcaption, .publish-date) { color: var(--bx-muted); }
        .category { color: var(--bx-accent-text); }
        .square { background-color: var(--bx-surface); }
      }
      .product-change-content.collapsed p:not(.category)::after {
        background: linear-gradient(to top, var(--bx-surface), transparent);
      }
      .product-change-container .card .name { color: var(--bx-text); }
      .product-change-container .card :is(.jobtitle, .byline) { color: var(--bx-muted); }

      /* ---------- Builder mode ---------- */
      /* Betty 5's yellow bar, which took the light text of the dark theme. */
      .builder_mode {
        background: var(--bx-warning-soft);
        color: var(--bx-warning);
        font-weight: 600;
        letter-spacing: .06em;
        :is(label, .close_builder) { color: var(--bx-warning); }
      }

      /* ---------- Builder mode: column tools ---------- */
      div.grid th .edit-column {
        color: var(--bx-faint);
        margin-left: 6px;
        transition: color .12s ease;
      }
      div.grid th a:hover .edit-column { color: var(--bx-accent-text); }
      /* Betty 5 puts the add column button in a cell after the last column,
         out of view in a wide list until scrolled to the end. Keep that cell
         at the right edge of the header. */
      div.grid .fht-thead th:has(> .raumer > .add-column) {
        position: sticky;
        right: 0;
        z-index: 2;
        background-color: var(--bx-surface);
        box-shadow: -12px 0 12px -10px rgba(var(--bx-shadow), .35);
        /* The cell is 20px wide and Betty 5 gives its content a 10px margin
           on each side, so the button overflowed the edge of the header. */
        > .raumer {
          display: flex;
          justify-content: center;
          margin: 10px 1px;
        }
      }
      div.grid th .add-column {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        background: var(--bx-accent);
        border-radius: 5px;
        color: #fff;
        text-decoration: none;
      }
      div.grid th .add-column:hover {
        background: var(--bx-accent-hover);
        color: #fff;
      }

      /* ---------- Date and time pickers ---------- */
      /* Each picker is also a .dropdown-menu, which paints its frame. */
      .bootstrap-datetimepicker-widget {
        &.dropdown-menu.bottom::before { border-bottom-color: var(--bx-border); }
        &.dropdown-menu.bottom::after { border-bottom-color: var(--bx-surface); }
        &.dropdown-menu.top::before { border-top-color: var(--bx-border); }
        &.dropdown-menu.top::after { border-top-color: var(--bx-surface); }
        table thead tr:first-child th:not(.disabled):hover,
        table td:is(.day, .hour, .minute, .second):not(.disabled, .active):hover,
        table td span:not(.disabled, .active):hover { background-color: var(--bx-hover); }
        table td.active,
        table td span.active {
          background-color: var(--bx-accent);
          color: #fff;
        }
        table td.today:not(.active)::before { border-bottom-color: var(--bx-accent); }
        /* The time arrows take Betty 5's generic button hover colour. The AM
           and PM toggle is .btn-primary and keeps its white text. */
        .btn:not(.btn-primary):is(:hover, :focus) { color: var(--bx-text); }
      }
      .daterangepicker {
        &::before { border-bottom-color: var(--bx-border); }
        &::after { border-bottom-color: var(--bx-surface); }
        &.dropup::before { border-top-color: var(--bx-border); }
        &.dropup::after { border-top-color: var(--bx-surface); }
        .calendar-table {
          background-color: var(--bx-surface);
          border-color: var(--bx-surface);
        }
        :is(td, th).available:not(.active):hover { background-color: var(--bx-hover); }
        /* The start and end dates can also carry in-range: they stay filled,
           and days of other months stay plain. */
        td.in-range:not(.active, .off) {
          background-color: var(--bx-accent-soft);
          color: var(--bx-text);
        }
        td.off {
          background-color: var(--bx-surface);
          color: var(--bx-faint);
        }
        td.active,
        td.active:hover {
          background-color: var(--bx-accent);
          color: #fff;
        }
        .input-mini {
          background-color: var(--bx-field);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        .input-mini.active { border-color: var(--bx-accent); }
        /* The preset ranges beside the calendars. */
        .ranges li {
          background-color: var(--bx-hover);
          border-color: var(--bx-hover);
          color: var(--bx-accent-text);
        }
        .ranges li:is(.active, :hover) {
          background-color: var(--bx-accent);
          border-color: var(--bx-accent);
          color: #fff;
        }
      }
      .clockpicker-popover {
        .popover-title {
          background-color: var(--bx-surface);
          border-bottom-color: var(--bx-border);
          color: var(--bx-faint);
        }
        .popover-title .text-primary { color: var(--bx-accent-text); }
        .popover-content { background-color: var(--bx-subtle); }
      }
      .clockpicker-plate {
        background-color: var(--bx-field);
        border-color: var(--bx-border-strong);
      }
      .clockpicker-tick { color: var(--bx-muted); }
      .clockpicker-tick:is(.active, :hover) {
        background-color: color-mix(in srgb, var(--bx-accent) 25%, transparent);
      }
      /* The selected number sits on this disc, opaque so that it shows on
         the plate in every theme. */
      .clockpicker-canvas-bg { fill: color-mix(in srgb, var(--bx-accent) 25%, var(--bx-field)); }
      .clockpicker-canvas-bg-trans { fill: color-mix(in srgb, var(--bx-accent) 25%, transparent); }
      :is(.clockpicker-canvas-fg, .clockpicker-canvas-bearing) { fill: var(--bx-accent); }
      .clockpicker-canvas line { stroke: var(--bx-accent); }
      /* The buttons are also .btn-default. */
      .clockpicker-button {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        color: var(--bx-text);
      }
      .clockpicker-button:hover {
        background-color: var(--bx-hover);
        color: var(--bx-text);
      }
      .clockpicker-button:is(.am-button, .pm-button) { border-color: var(--bx-border-strong); }

      /* ---------- Rich text editor ---------- */
      /* Scoped to panes and dialogs, so that the UI builder's light attribute
         editor keeps its look. */
      :is(.pane, .betty-modal) {
        .redactor-box,
        :is(.redactor-editor, .redactor-in) { background-color: var(--bx-field); }
        :is(.redactor-editor, .redactor-in) {
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
          :is(h1, h2, h3, h4, h5, h6) { color: var(--bx-text); }
          :is(blockquote, cite, var, caption, tfoot td, tfoot th) { color: var(--bx-muted); }
          blockquote { border-left-color: var(--bx-border); }
          hr { border-top-color: var(--bx-border); }
          :is(pre, code) { background-color: var(--bx-hover); }
          pre { color: var(--bx-text); }
          :is(td, th) { border-color: var(--bx-border); }
        }
        /* Betty 5's variable tags. The green tint of lf stays. */
        .redactor-editor {
          :is(ld, lf) { border-color: var(--bx-border-strong); }
          ld { background-color: var(--bx-hover); }
          :is(ld, lf):hover { background-color: var(--bx-border); }
        }
        .redactor-placeholder::after { color: var(--bx-faint); }
        .redactor-toolbar {
          background-color: var(--bx-hover);
          border-color: var(--bx-border-strong);
          li a { color: var(--bx-text); }
          li a svg path:not([fill="none"]) { fill: var(--bx-text); }
          li a:hover {
            background-color: var(--bx-border);
            color: var(--bx-text);
          }
          li a:is(.redactor-act, .redactor-button-focus, :active) {
            background-color: var(--bx-border-strong);
            color: var(--bx-text);
          }
          li a.redactor-button-disabled:hover { color: var(--bx-faint); }
        }
      }
      .builder :is(.pane, .betty-modal) .redactor-in { background-color: var(--bx-hover); }
      /* Tables in the content keep the editor's surface, whatever it is. */
      .redactor-editor table { background-color: transparent; }
      .redactor-dropdown {
        background-color: var(--bx-surface);
        box-shadow: 0 0 0 1px var(--bx-border), 0 12px 32px rgba(var(--bx-shadow), .2);
        color: var(--bx-text);
        li { border-bottom-color: var(--bx-divider); }
        a { color: var(--bx-text); }
        /* Selected entries stay white on Betty 5's black fill. */
        a:is(.selected, .redactor-dropdown-link-selected) { color: #fff; }
        /* Betty 5 keeps the hovered entry's text white with !important. */
        li:not(.redactor-dropdown-link-inactive):hover { background-color: var(--bx-accent); }
        li.redactor-dropdown-link-inactive a { color: var(--bx-text) !important; }
        :is(.redactor-dropdown-variable, .redactor-dropdown-cite) span,
        .redactor-dropdown-blockquote { color: var(--bx-muted); }
        .redactor-dropdown-code span { background-color: var(--bx-hover); }
      }
      /* The link, image and file dialogs, which Redactor styles by id. The
         delete button keeps its red outline. */
      #redactor-modal {
        background-color: var(--bx-surface);
        color: var(--bx-text);
        #redactor-modal-header {
          background-color: var(--bx-subtle);
          border-bottom-color: var(--bx-border);
          color: var(--bx-text);
        }
        #redactor-modal-close { color: var(--bx-muted); }
        #redactor-modal-close:hover { color: var(--bx-text); }
        #redactor-modal-body label .desc { color: var(--bx-muted); }
        :is(input[type="text"], input[type="password"], input[type="email"], input[type="url"], select, textarea) {
          background-color: var(--bx-field);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        :is(input[type="text"], input[type="password"], input[type="email"], input[type="url"], select, textarea):focus {
          border-color: var(--bx-accent);
        }
        button {
          background-color: var(--bx-hover);
          color: var(--bx-text);
        }
        button:hover {
          background-color: var(--bx-border);
          color: var(--bx-text);
        }
        button#redactor-modal-button-action {
          background-color: var(--bx-accent);
          color: #fff;
        }
        button#redactor-modal-button-action:hover {
          background-color: var(--bx-accent-hover);
          color: #fff;
        }
      }
      #redactor-modal-tabber a {
        border-color: var(--bx-border);
        color: var(--bx-text);
      }
      #redactor-modal-tabber a:hover {
        background-color: var(--bx-accent);
        border-color: var(--bx-accent);
        color: #fff;
      }
      #redactor-modal-tabber a.active {
        background-color: var(--bx-hover);
        border-color: var(--bx-border);
        color: var(--bx-muted);
      }
      #redactor-modal-list li { border-bottom-color: var(--bx-divider); }
      #redactor-modal-list a { color: var(--bx-text); }
      #redactor-modal-list a:hover { background-color: var(--bx-hover); }
      #redactor-droparea { border-color: var(--bx-border-strong); }
      #redactor-droparea.drag-hover { background-color: var(--bx-accent-soft); }
      #redactor-droparea.drag-drop { background-color: var(--bx-warning-soft); }
      #redactor-droparea-placeholder { color: var(--bx-muted); }

      /* ---------- Code editors ---------- */
      /* Dark theme only: the light and Betty themes keep Betty 5's editor.
         The default theme's syntax colours are made for white, so they move
         to tokens too. The solarized editors keep their own accents. */
      &[data-bbx-theme="dark"] {
        /* Everywhere: expression fields, custom code and templates. */
        .CodeMirror.cm-s-default {
          background-color: var(--bx-field);
          color: var(--bx-text);
          .CodeMirror-gutters {
            background-color: var(--bx-subtle);
            border-right-color: var(--bx-border);
          }
          :is(.CodeMirror-gutter-filler, .CodeMirror-scrollbar-filler) { background-color: var(--bx-field); }
          .CodeMirror-cursor { border-left-color: var(--bx-text); }
          .CodeMirror-selected { background-color: var(--bx-border); }
          :is(.CodeMirror-line, .CodeMirror-line > span, .CodeMirror-line > span > span)::selection {
            background-color: var(--bx-border);
          }
          .CodeMirror-activeline-background { background-color: var(--bx-row-hover); }
          .CodeMirror-guttermarker { color: var(--bx-text); }
          .CodeMirror-nonmatchingbracket { color: var(--bx-danger); }
          :is(.cm-keyword, .cm-builtin, .cm-tag, .cm-header, .cm-link) { color: var(--bx-accent-text); }
          :is(.cm-string, .cm-string-2, .cm-quote) { color: var(--bx-warning); }
          :is(.cm-number, .cm-atom, .cm-error) { color: var(--bx-danger); }
          :is(.cm-def, .cm-variable-2, .cm-variable-3, .cm-type, .cm-attribute, .cm-qualifier) { color: var(--bx-text); }
          :is(.cm-comment, .cm-meta, .cm-bracket, .cm-hr) { color: var(--bx-faint); }
        }
        /* In panes and dialogs Betty 5 styles the editor further. */
        :is(.pane, .betty-modal) {
          .CodeMirror {
            background-color: var(--bx-field);
            border-color: var(--bx-border-strong);
            color: var(--bx-text);
          }
          /* The red border of an invalid attribute editor, which the rule
             above outranks. */
          .attribute-editor.has-error > .CodeMirror { border-color: var(--bx-danger); }
          .CodeMirror-gutters {
            background-color: var(--bx-subtle);
            border-right-color: var(--bx-border);
          }
          :is(.CodeMirror-gutter-filler, .CodeMirror-scrollbar-filler) { background-color: var(--bx-field); }
          .CodeMirror-linenumber { color: var(--bx-faint); }
          .CodeMirror-guttermarker { color: var(--bx-text); }
          .CodeMirror-cursor { border-left-color: var(--bx-text); }
          .CodeMirror-activeline-background { background-color: var(--bx-row-hover); }
          .CodeMirror-selected,
          .CodeMirror-line::selection,
          .CodeMirror-line > span::selection,
          .CodeMirror-line > span > span::selection { background-color: var(--bx-border); }
          .CodeMirror-focused .CodeMirror-selected {
            background-color: color-mix(in srgb, var(--bx-accent) 30%, var(--bx-field));
          }
          div.CodeMirror span.CodeMirror-nonmatchingbracket { color: var(--bx-danger); }
          .cm-s-default {
            :is(.cm-keyword, .cm-builtin, .cm-tag, .cm-header, .cm-link) { color: var(--bx-accent-text); }
            :is(.cm-string, .cm-string-2, .cm-quote) { color: var(--bx-warning); }
            :is(.cm-number, .cm-atom, .cm-error) { color: var(--bx-danger); }
            :is(.cm-def, .cm-variable-2, .cm-variable-3, .cm-type, .cm-attribute, .cm-qualifier) { color: var(--bx-text); }
            :is(.cm-comment, .cm-meta, .cm-bracket, .cm-hr) { color: var(--bx-faint); }
          }
          .cm-s-solarized.cm-s-light {
            background-color: var(--bx-field);
            color: var(--bx-muted);
            text-shadow: none;
            .CodeMirror-gutters { background-color: var(--bx-subtle); }
          }
          .CodeMirror-dialog-top { border-bottom-color: var(--bx-border); }
          .CodeMirror-dialog-bottom { border-top-color: var(--bx-border); }
          .CodeMirror-header {
            background-color: var(--bx-subtle);
            border-bottom-color: var(--bx-border);
          }
        }
      }

      /* ---------- Popovers, toasts and notifications ---------- */
      .popover {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        color: var(--bx-text);
      }
      .popover-title {
        background-color: var(--bx-subtle);
        border-bottom-color: var(--bx-border);
      }
      .popover.top > .arrow::after { border-top-color: var(--bx-surface); }
      .popover.right > .arrow::after { border-right-color: var(--bx-surface); }
      .popover.bottom > .arrow::after { border-bottom-color: var(--bx-surface); }
      .popover.left > .arrow::after { border-left-color: var(--bx-surface); }
      /* Popovers sit outside panes and dialogs, so their fields need their
         own rules. */
      .popover-content .form-control {
        background-color: var(--bx-field);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .popover-content .form-control:focus {
        border-color: var(--bx-accent);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--bx-accent) 22%, transparent);
      }
      /* Bootstrap greys read-only fields and fields in a disabled fieldset too. */
      .popover-content .form-control:is([disabled], [readonly]),
      .popover-content fieldset[disabled] .form-control { background-color: var(--bx-hover); }
      .popover-content .form-control[disabled]:hover { border-color: var(--bx-border-strong); }
      .toast--info { background-color: var(--bx-accent); }
      .notification {
        background-color: var(--bx-surface);
        box-shadow: 0 0 5px 0 rgba(var(--bx-shadow), .2);
      }
      .notification__message { color: var(--bx-text); }
      .notification--info,
      .notification--info .notification__icon { border-color: var(--bx-accent); }
      .notification--info .notification__icon { background-color: var(--bx-accent); }
      .notification--loading,
      .notification--loading .notification__icon { border-color: var(--bx-border); }
      .notification--loading .notification__icon { background-color: var(--bx-hover); }
      .notification--loading .notification__icon svg path { fill: var(--bx-text); }
      .btn--notification {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
        color: var(--bx-text);
      }
      .btn--notification:hover { background-color: var(--bx-hover); }
      .btn--notification:active { background-color: var(--bx-border); }
      /* The illustrated message dialog. */
      .notification-popup p { color: var(--bx-muted); }
      .notification-popup__img {
        background-color: var(--bx-accent-soft);
        box-shadow: 0 0 0 2px var(--bx-accent), 0 0 0 4px var(--bx-surface);
      }
      .notification-popup__img svg path { fill: var(--bx-accent-text); }
      .notification-popup__buttons .btn-bettydark:hover svg path { fill: var(--bx-text); }
      /* Notices in screens. */
      .notice {
        background-color: var(--bx-border);
        border-color: var(--bx-faint);
        .notice-addon { border-right-color: var(--bx-faint); }
        a { color: var(--bx-text); }
      }
      .notice.warning {
        background-color: var(--bx-warning-soft);
        border-color: color-mix(in srgb, var(--bx-warning) 45%, transparent);
        .notice-addon {
          background-color: transparent;
          border-right-color: color-mix(in srgb, var(--bx-warning) 45%, transparent);
          color: var(--bx-warning);
        }
      }
      .no-access-msg a { color: var(--bx-text); }

      /* ---------- App switcher ---------- */
      .appswitcher__current-app,
      .appswitcher__organization-apps-list,
      .appswitcher__all-organizations__item,
      .appswitcher__app:not(.appswitcher__app--new-app) { background-color: var(--bx-surface); }
      .appswitcher__app.appswitcher__app--active { background-color: var(--bx-accent); }
      .appswitcher__search input { background-color: var(--bx-field); }
      .appswitcher__organization__name:not(.appswitcher__organization__name--icon),
      .appswitcher__current-app__sandboxes__item a { color: var(--bx-text); }
      .appswitcher__current-app__sandboxes__item--active { color: var(--bx-accent-text); }
      .appswitcher__current-app__sandboxes__content-wrapper,
      .appswitcher__all-organizations__item-icon,
      .appswitcher__app__button {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
      }
      .appswitcher__app__button { color: var(--bx-text); }
      .appswitcher__app__button:hover { border-color: var(--bx-border-strong); }
      .appswitcher__current-app__sandboxes .tree li a:hover { background-color: var(--bx-hover); }
      .appswitcher__current-app__sandboxes__new-sandbox { background-color: var(--bx-accent); }
      .appswitcher__organization-apps-list__search input:focus { border-bottom-color: var(--bx-accent); }
      .appswitcher__organization-apps-list__all-organizations::after { border-top-color: var(--bx-border); }
      .appswitcher__organization__image { border-color: var(--bx-surface); }

      /* ---------- Builder screens: data model and actions ---------- */
      .pane.schema .body { background-color: var(--bx-surface); }
      .pane.schema .body .diagram {
        :is(._jsPlumb_overlay, .jsplumb-overlay) {
          background-color: var(--bx-surface);
          border-color: var(--bx-faint);
          color: var(--bx-text);
        }
        :is(._jsPlumb_overlay, .jsplumb-overlay) .overlay-content { color: var(--bx-text); }
        :is(._jsPlumb_overlay, .jsplumb-overlay).jsplumb-hover .overlay-content { color: var(--bx-accent-text); }
        .tooltip {
          background-color: var(--bx-border);
          border-color: var(--bx-text);
          color: var(--bx-text);
        }
        .model {
          background-color: var(--bx-surface);
          border-color: var(--bx-text);
        }
        .model:is(:hover, .highlight, .drag-active, .jsplumb-hover, .jsplumb-drag-hover, .jsplumb-source-hover, .jsplumb-target-hover) {
          background-color: var(--bx-hover);
          border-color: var(--bx-accent);
        }
        .model:is(:hover, .highlight, .drag-active, .jsplumb-hover, .jsplumb-drag-hover, .jsplumb-source-hover, .jsplumb-target-hover) h3 {
          background-color: var(--bx-accent);
          border-bottom-color: var(--bx-accent);
        }
      }
      /* The relation type picker. */
      .connection-type {
        background-color: var(--bx-surface);
        box-shadow: 0 0 5px 0 var(--bx-border-strong);
        color: var(--bx-text);
        :is(h2, .title-content, .model h3) { color: var(--bx-text); }
        .models {
          background-color: var(--bx-subtle);
          border-top-color: var(--bx-border);
          border-bottom-color: var(--bx-border);
        }
        :is(.model, .connection-text) {
          background-color: var(--bx-surface);
          border-color: var(--bx-border-strong);
        }
      }
      .data-models .autocompleter {
        background-color: var(--bx-field);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      /* An action's diagram, on a dotted ground. Betty 5's top border of the
         diagram is the divider under the card's heading, and the bottom one
         goes. jsPlumb anchors the connectors to the measured symbols, so
         their outer sizes, margins and transforms stay; the symbols are
         border-box, so a thinner border keeps their size. */
      .pane .body .action_diagram {
        background-color: var(--bx-subtle);
        background-image: radial-gradient(var(--bx-flow-dot) 1px, transparent 1.5px);
        background-size: 16px 16px;
        border-top-color: var(--bx-divider);
        border-bottom-color: transparent;
        :is(._jsPlumb_overlay, .jsplumb-overlay) { background-color: transparent; }
        /* The add buttons: a round chip behind Betty 5's plus. The icon
           draws it, out of the flow, so the drop area stays where it is. The
           plus sits 4px higher, which keeps the chip clear of the step
           below it. */
        :is(.new_after, .new_before, .new_true, .new_condition) {
          color: var(--bx-muted);
          i {
            position: relative;
            top: -4px;
            z-index: 0;
            transition: color .15s;
          }
          i::after {
            content: "";
            position: absolute;
            top: 50%;
            left: 50%;
            z-index: -1;
            box-sizing: border-box;
            width: 18px;
            height: 18px;
            margin: -9px 0 0 -9px;
            background-color: var(--bx-surface);
            border: 1px solid var(--bx-border-strong);
            border-radius: 50%;
            transition: background-color .15s, border-color .15s, transform .15s;
          }
        }
        :is(.new_after, .new_before, .new_true, .new_condition):hover {
          color: #fff;
          i::after {
            background-color: var(--bx-accent);
            border-color: var(--bx-accent);
          }
        }
        :is(.new_after, .new_before, .new_true, .new_condition).drop-hover {
          i { color: var(--bx-accent-text); }
          i::after {
            background-color: var(--bx-accent-soft);
            border-color: var(--bx-accent);
            border-style: dashed;
          }
        }
        /* While a step is dragged, its copy is in the diagram. Every drop
           area then shows as a target and is 48px wider: the padding is
           taken off the margin, so the plus stays put. jQuery UI measures
           the areas after it adds the copy, and wants the pointer inside
           one. They do not grow in height: two areas above each other would
           overlap, and a drop on both moves the step twice. Columns are
           100px or more apart. The area of an empty false flow,
           .new_condition, already starts at its column's left edge and has
           its plus 50px in, so it only grows to the right. */
        &:has(.ui-draggable-dragging) :is(.new_after, .new_before, .new_true).ui-droppable {
          margin-left: 26px;
          padding: 0 24px;
        }
        &:has(.ui-draggable-dragging) .new_condition.ui-droppable { padding-right: 24px; }
        &:has(.ui-draggable-dragging) :is(.new_after, .new_before, .new_true, .new_condition).ui-droppable {
          i { color: var(--bx-accent-text); }
          i::after {
            background-color: var(--bx-accent-soft);
            border-color: var(--bx-accent);
            transform: scale(1.2);
          }
        }
        &:has(.ui-draggable-dragging) :is(.new_after, .new_before, .new_true, .new_condition).ui-droppable.drop-hover {
          i { color: #fff; }
          i::after {
            background-color: var(--bx-accent);
            border-style: solid;
            transform: scale(1.5);
          }
        }
        /* The copy that follows the pointer: lifted, above the connectors.
           The shadow is a filter on the copy, which is not rotated as a
           condition is. */
        :is(.action, .event).ui-draggable-dragging {
          z-index: 30;
          cursor: grabbing;
          filter: drop-shadow(0 8px 12px rgba(var(--bx-shadow), .24));
          opacity: .92;
          .symbol:not(.start) { border-color: var(--bx-accent); }
        }
        .endendpoint,
        :is(.action, .event) .symbol.start {
          background-color: var(--bx-flow-terminal);
          border-color: var(--bx-flow-terminal);
          color: var(--bx-panel-strong);
          font-size: 12px;
          font-weight: 600;
        }
        /* Loops and groups, and the small markers where they end. A group is
           two cards: Betty 5 draws the front one as ::after, over the
           symbol's own background and 4px down and right of it. */
        :is(.action, .event) .symbol.loop {
          background-color: var(--bx-flow-loop);
          border-color: var(--bx-flow-loop-line);
          border-width: 1.5px;
          color: var(--bx-flow-loop-text);
        }
        :is(.action, .event) .symbol.group {
          background-color: var(--bx-flow-group-back);
          border-color: var(--bx-flow-group-back);
          color: var(--bx-flow-group-text);
        }
        :is(.action, .event) .symbol.group::after {
          background-color: var(--bx-flow-group);
          border-color: var(--bx-flow-group-line);
          border-width: 1.5px;
          border-radius: 12px;
        }
        .endpoint .symbol.loop { background-color: var(--bx-flow-loop-line); }
        .endpoint .symbol.group { background-color: var(--bx-flow-group-line); }
        /* Conditions are rotated squares. Where their branches merge, a
           small one takes the connectors' colour. */
        :is(.action, .event) .symbol.condition {
          background-color: var(--bx-flow-condition);
          border-color: var(--bx-flow-condition);
          color: var(--bx-flow-condition-text);
          font-weight: 600;
        }
        .endpoint .symbol.condition { background-color: var(--bx-flow); }
        /* jsPlumb sets the stroke, and the fill of the arrowheads and
           endpoints, as attributes, which CSS properties outrank. */
        svg.jsplumb-connector path { stroke: var(--bx-flow); }
        svg.jsplumb-connector path[fill="none"] { stroke-width: 1.5px; }
        svg.jsplumb-connector path:not([fill="none"]),
        .jsplumb-endpoint circle { fill: var(--bx-flow); }
        /* Betty 5 draws the way back of a loop or group lighter. */
        svg.jsplumb-connector path[stroke="#afb5c8" i] { stroke: var(--bx-flow-soft); }
        svg.jsplumb-connector path[fill="#afb5c8" i] {
          fill: var(--bx-flow-soft);
          stroke: var(--bx-flow-soft);
        }
        /* The true and false markers on a condition's corners, with the disc
           that shows through their check and cross. */
        :is(._jsPlumb_overlay, .jsplumb-overlay) {
          .zmdi-check-circle { color: var(--bx-flow-true); }
          .zmdi-close-circle { color: var(--bx-flow-false); }
          .zmdi::after { background-color: var(--bx-surface); }
        }
      }
      /* Steps: cards with a hairline. Betty 5's own rules for a start, a
         condition, a loop and a group outrank this one, which keeps their
         shapes. */
      .body .action_diagram :is(.action, .event) .symbol {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
        border-width: 1px;
        border-radius: 12px;
        box-shadow: 0 1px 2px rgba(var(--bx-shadow), .08);
      }
      /* A step's first line says what it does, quieter than what it does
         it to. The weight stays: a bolder name no longer fits the step. */
      .body .action_diagram :is(.action, .event) .symbol:not(.start, .condition, .loop, .group) > div::first-line {
        color: var(--bx-muted);
      }
      /* A hovered step, in place of Betty 5's glow. The shadow has no
         offset: conditions are rotated. The dragged copy is always under
         the pointer and has its own look. */
      .pane .body .action_diagram :is(.action, .event):not(.active, .ui-draggable-dragging) .symbol:not(.start):hover {
        border-color: var(--bx-accent);
        box-shadow: 0 0 14px rgba(var(--bx-shadow), .16);
      }
      /* The open step. This rule outranks Betty 5's glow, and stays below
         Power Browser's own highlight of the open step. */
      .body .action_diagram .event.active .symbol {
        border-color: var(--bx-accent);
        box-shadow: 0 0 0 4px var(--bx-accent-soft);
      }
      /* The Fullscreen link above the diagram, and the bar it sits in while
         the diagram fills the screen. */
      .pane .action_diagram .action-options a.fullscreen {
        background-color: transparent;
        border-color: transparent;
        border-radius: var(--bx-radius);
        color: var(--bx-muted);
      }
      .pane .action_diagram .action-options a.fullscreen:is(:hover, :focus) {
        background-color: var(--bx-hover);
        border-color: transparent;
        color: var(--bx-text);
      }
      .pane.action_diagram_fullscreen .action_diagram .action-options {
        background-color: var(--bx-surface);
        legend { color: var(--bx-text); }
      }
      /* The card around it. */
      .pane .action-diagram .well {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        border-radius: 12px;
        box-shadow: none;
        legend {
          color: var(--bx-text);
          font-family: var(--bx-font);
          font-size: 14px;
          font-weight: 600;
        }
      }
      /* The settings band in builder forms. */
      .advanced-form {
        background-color: var(--bx-subtle);
        border-top-color: var(--bx-border);
        .control-label:not(.has-error *, .has-warning *, .has-success *) { color: var(--bx-muted); }
      }

      /* ---------- Builder screens: pages ---------- */
      .body.dashboard,
      .builder .pane.page .body,
      .page-container { background-color: var(--bx-surface); }
      .body.dashboard .widget .fa { color: var(--bx-text); }
      .prettysidebar {
        background-color: var(--bx-subtle);
        border-left-color: var(--bx-border);
        border-right-color: var(--bx-border);
        color: var(--bx-text);
        .help-block:not(.has-error *, .has-warning *, .has-success *),
        .info-panel .info-panel__title { color: var(--bx-text); }
        .info-panel__img {
          background-color: var(--bx-surface);
          box-shadow: 0 0 0 2px var(--bx-subtle), 0 0 0 4px var(--bx-surface);
        }
        .info-panel__img svg path { fill: var(--bx-muted); }
      }
      .prettysidebar.code-mode .custom-code-container { background-color: var(--bx-subtle); }
      .prettysidebar-search .pretty-search {
        background-color: var(--bx-field);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .prettysidebar-body :where(.menu-body, .page-settings) .menu-bottom {
        background-color: var(--bx-subtle);
        box-shadow: 0 -1px 10px 5px var(--bx-subtle);
      }
      .prettysidebar-footer {
        border-bottom-color: var(--bx-border);
        box-shadow: 0 -2px 25px 0 rgba(var(--bx-shadow), .1);
        :is(.top, .bottom) {
          background-color: var(--bx-surface);
          border-top-color: var(--bx-border);
        }
        .btn-icon i { color: var(--bx-muted); }
        .btn-icon svg path { fill: var(--bx-muted); }
      }
      .prettysidebar-box .header-border__js,
      .prettysidebar-box-header--open { border-bottom-color: var(--bx-border); }
      .prettysidebar-box-container {
        background-color: var(--bx-bg);
        border-color: var(--bx-border);
      }
      .prettysidebar-box-header,
      .prettysidebar-box-header .prettysidebar-box-header__summary-content { background-color: var(--bx-surface); }
      /* Inside the sidebar Betty 5 keeps field labels navy, the sub-header
         white and pressed or hovered icons navy, and veils an inactive
         sidebar in light grey. Error labels, light button labels and the grey
         summary labels of option boxes keep Betty 5's colours. */
      :is(.prettysidebar, .prettysidebar-box-header) .form-control-label:not(.btn-bettytransparent, .has-error *, .prettysidebar-box-header__summary-content *) {
        color: var(--bx-text);
      }
      .prettysidebar-subheader .subheader-nav {
        background-color: var(--bx-surface);
        border-bottom-color: var(--bx-border);
      }
      .prettysidebar:is(.component-selector-state, .inactive)::before { background-color: var(--bx-subtle); }
      .prettysidebar .attribute-editor .btn-group label.active i.zmdi { color: var(--bx-text); }
      .prettysidebar :is(.attribute-editor .btn-group label.active, .select-area .btn:is(:hover, :active)) svg path { fill: var(--bx-text); }
      .prettysidebar-footer .btn.btn-icon:not(.disabled, .active):hover svg path { fill: var(--bx-text); }
      .prettysidebar-footer .btn.btn-icon.active:not(.inverse) svg path { fill: var(--bx-accent-text); }
      .prettysidebar-footer .btn.btn-icon.inverse.active svg path { fill: var(--bx-muted); }
      /* The tab bar, the component settings tabs, the components palette, the
         option box buttons and the CSS unit picker. The palette's component
         icons are images and keep their own colours. */
      .prettysidebar-header .header-nav {
        background-color: var(--bx-subtle);
        border-bottom-color: var(--bx-border);
        .btn-bettydarkblue:not(:first-child) { border-left-color: var(--bx-border); }
        .btn-bettydarkblue:not(:last-child) { border-right-color: var(--bx-border); }
        .btn-bettydarkblue svg path { fill: var(--bx-muted); }
        .btn-bettydarkblue:hover {
          background-color: var(--bx-hover);
          border-bottom-color: var(--bx-border);
        }
        .btn-bettydarkblue:focus { color: var(--bx-text); }
        /* After the hover rule, which it ties. */
        .btn-bettydarkblue:is(.active, :active),
        .btn-bettydarkblue.active:is(:hover, :focus) {
          background-color: var(--bx-surface);
          color: var(--bx-text);
        }
        .btn-bettydarkblue:is(.active, :active, :hover) svg path { fill: var(--bx-text); }
      }
      .prettysidebar-subheader .subheader-nav.searching .prettysidebar-search .pretty-search { border-color: var(--bx-accent); }
      .prettysidebar-search .pretty-search-close:hover svg path { fill: var(--bx-text); }
      .btn.btn-hover-show-label { background-color: var(--bx-subtle); }
      .btn.btn-hover-show-label:hover {
        background-color: var(--bx-accent-soft);
        border-color: var(--bx-accent);
      }
      .component-nav {
        border-color: var(--bx-border);
        .component-nav__item {
          background-color: var(--bx-surface);
          border-right-color: var(--bx-border);
        }
        .component-nav__item:last-child { border-right-color: transparent; }
        .component-nav__item:is(.active, :active) { background-color: var(--bx-hover); }
        .component-nav__item svg path { fill: var(--bx-muted); }
        .component-nav__item:is(.active, :active, :hover) svg path { fill: var(--bx-text); }
      }
      .component-tab .style-editors { border-bottom-color: var(--bx-border); }
      .prettysidebar-menu {
        .pretty-nav > li {
          background-color: var(--bx-subtle);
          border-top-color: var(--bx-border);
        }
        .pretty-nav > li:first-child { border-top-color: transparent; }
        .pretty-nav li:last-child { border-bottom-color: var(--bx-border); }
        .pretty-nav li .pretty-deep-nav { border-top-color: var(--bx-border); }
        .pretty-nav a,
        .pretty-nav li .section { color: var(--bx-text); }
        .pretty-nav li svg path { fill: var(--bx-muted); }
        .pretty-deep-nav { background-color: var(--bx-surface); }
        .pretty-deep-nav li {
          border-right-color: var(--bx-border);
          border-bottom-color: var(--bx-border);
          color: var(--bx-text);
        }
        .pretty-deep-nav .drag-component { background-color: var(--bx-surface); }
        .pretty-deep-nav .drag-component:hover { background-color: var(--bx-hover); }
        .pretty-deep-nav .edit-menu .btn-icon:hover svg path,
        .pretty-deep-nav li.favourite .favorite-component:hover svg polygon { fill: var(--bx-text); }
        .pretty-deep-nav li.new-comp .component-name::before { background-color: var(--bx-accent); }
      }
      .prettysidebar-menu.nav-list-view .pretty-deep-nav li.data-nav .title { color: var(--bx-text); }
      .prettysidebar-box__definition .btn-group .btn {
        background-color: var(--bx-surface);
        svg path { fill: var(--bx-muted); }
      }
      .prettysidebar-box__definition .btn-group .btn:is(.active, :hover) {
        background-color: var(--bx-hover);
        border-color: var(--bx-faint);
        svg path { fill: var(--bx-text); }
      }
      .special-input {
        border-top-color: var(--bx-border);
        .css-unit-selected {
          background-color: var(--bx-hover);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        .css-unit-selected:is(.active, :hover) { background-color: var(--bx-field); }
        .unit-selector {
          background-color: var(--bx-surface);
          border-color: var(--bx-border-strong);
        }
        .unit-selector ul li { color: var(--bx-text); }
        .unit-selector ul li:hover { background-color: var(--bx-border); }
        /* After the hover rule, which it ties. */
        .unit-selector ul li.active {
          background-color: var(--bx-accent);
          color: #fff;
        }
      }
      /* The component tree. */
      .pretty-betty-treeview-header {
        background-color: var(--bx-surface);
        border-bottom-color: var(--bx-border);
        .treeview-header { color: var(--bx-text); }
      }
      .pretty-betty-treeview ul.jqtree-tree {
        .jqtree-element {
          background-color: var(--bx-surface);
          border-bottom-color: var(--bx-border);
        }
        .jqtree-element:hover { background-color: var(--bx-hover); }
        li.jqtree-selected > .jqtree-element {
          background-color: var(--bx-border);
          border-bottom-color: var(--bx-border-strong);
          box-shadow: 0 -1px 0 0 var(--bx-border-strong);
        }
        .jqtree-toggler:hover { color: var(--bx-text); }
        li.jqtree-ghost span.jqtree-circle { background-color: var(--bx-surface); }
      }
      .pretty-betty-treeview .jqtree-tree .jqtree-title { color: var(--bx-text); }
      span.jqtree-dragging {
        background-color: var(--bx-surface);
        box-shadow: 0 0 3px 0 var(--bx-border);
        color: var(--bx-text);
      }
      /* The tree inside dialogs, dark grey and teal on hover in Betty 5.
         Hidden components keep their light grey. */
      .modal-body .pretty-betty-treeview ul.jqtree-tree {
        :is(a, li, span):not(.non-visible) { color: var(--bx-text); }
        :is(a, li, span):not(.non-visible):hover { color: var(--bx-accent-text); }
      }
      /* The preview: canvas, device frames and the unsupported browser card. */
      #resize-2 { background-color: var(--bx-bg); }
      .full_body .preview-container {
        .pretty-iframe.shell:not(.hide-shell) { background-color: var(--bx-bg); }
        .browser-support-msg {
          background-color: var(--bx-surface);
          border-color: var(--bx-border);
        }
      }
      .slidein-container {
        background-color: var(--bx-subtle);
        box-shadow: 2px 0 10px 0 rgba(var(--bx-shadow), .16);
      }
      :is(.slidein-header, .slidein-footer) {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
      }
      /* The colour picker. */
      .sp-betty.sp-container {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
      }
      .sp-betty .sp-picker-container { border-left-color: var(--bx-surface); }
      .sp-betty .sp-palette-container .sp-palette-row-selection { border-top-color: var(--bx-border); }
      :is(.sp-clear, .sp-color, .sp-hue),
      .sp-betty .sp-alpha { border-color: var(--bx-border); }
      /* Its value input, whose inset border follows its text colour. */
      .sp-betty.sp-container {
        .sp-input { color: var(--bx-text); }
        .sp-input.sp-validation-error { background-color: var(--bx-danger-soft); }
      }
      /* The template and layout picker. */
      .tiles-grid-selector {
        color: var(--bx-muted);
        p,
        .content-details ul { color: var(--bx-muted); }
        :is(h3, h4, h5),
        .content-details h2 { color: var(--bx-text); }
        :is(.white, .big-block-head, .big-block-panel-right, .nav-select-block) { background-color: var(--bx-surface); }
        .big-block-head { border-bottom-color: var(--bx-border); }
        :is(.with-sidebar, .big-block-content, .big-block-panel-left) { background-color: var(--bx-subtle); }
        .big-block-panel-left { border-right-color: var(--bx-border); }
        .big-block-panel-right i { color: var(--bx-accent-text); }
        .block-icon-small img { border-color: var(--bx-surface); }
        .block-icon-small img:hover { border-color: var(--bx-accent); }
        :where(.choice-block, .small-block) {
          border-color: var(--bx-border);
          box-shadow: 0 1px 0 0 var(--bx-border);
        }
        :where(.choice-block, .small-block) .toolbar {
          background-color: var(--bx-surface);
          border-top-color: var(--bx-border);
        }
        :where(.choice-block, .small-block) .toolbar h6 { color: var(--bx-text); }
        .side-menu {
          background-color: var(--bx-bg);
          border-right-color: var(--bx-border);
        }
        .side-menu li {
          border-bottom-color: var(--bx-border);
          color: var(--bx-muted);
        }
        .side-menu li a { color: var(--bx-text); }
        .side-menu li:is(:hover, .selected),
        .side-menu li.selected::after { background-color: var(--bx-subtle); }
        .side-menu li.selected { border-left-color: var(--bx-accent); }
        .btn.btn-bettynavlight.disabled { color: var(--bx-muted); }
        .btn.btn-bettynavlight.disabled.active { color: var(--bx-text); }
        /* The bottom bar with Back and Next, labels, and a hovered or chosen
           tile, ringed teal over a light teal toolbar in Betty 5. */
        .big-block-nav {
          background-color: var(--bx-surface);
          border-top-color: var(--bx-border);
        }
        label:not(.has-error *) { color: var(--bx-text); }
        .form-control:not(.has-error *):focus { border-color: var(--bx-accent); }
        :is(.choice-block, .small-block) .toolbar .button a { color: var(--bx-muted); }
        :is(.choice-block, .small-block):is(.checked, :not(.no-nav):is(:hover, .hover)) { border-color: var(--bx-accent); }
        :is(.choice-block, .small-block):is(.checked, :not(.no-nav):is(:hover, .hover)) .toolbar {
          background-color: var(--bx-accent-soft);
          border-top-color: transparent;
        }
      }
      /* Images: the picker's view switch and list, the selector and the
         drop area. */
      .switch-view-icon {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        /* Betty 5 leaves the inactive icon to the SVG's own fill. */
        path { fill: var(--bx-muted); }
        &.active { border-color: var(--bx-accent); }
        &.active path { fill: var(--bx-accent-text); }
      }
      #public-images-list-grid.grid th { border-top-color: var(--bx-border); }
      .file-uploader .file-drop-area { border-color: var(--bx-border-strong); }
      .file-uploader .file-drop-area.active {
        background-color: var(--bx-accent-soft);
        border-color: var(--bx-accent);
      }
      .image-selector-preview { background-color: var(--bx-subtle); }
      .image-selector-preview .on { background-color: var(--bx-surface); }
      .image-selector-preview-img-size { border-top-color: var(--bx-border); }
      .image-selector-preview-properties {
        background-color: var(--bx-bg);
        border-left-color: var(--bx-border);
      }

      /* ---------- Builder screens: endpoints ---------- */
      .endpoints-overview .toggle-menu svg path { fill: var(--bx-muted); }
      .endpoints-overview .toggle-menu:hover svg path { fill: var(--bx-accent-text); }
      /* The dragged row stays under the pointer: the tbody step outranks the
         !important colour of hovered and selected list rows. */
      .page.ui-draggable-dragging td,
      div.grid tbody tr.page.ui-draggable-dragging td { background-color: var(--bx-accent) !important; }
      #groups_sidebar {
        background-color: var(--bx-surface);
        .sidefolder-container:hover { background-color: var(--bx-hover); }
        .sidefolder-container.active {
          background-color: var(--bx-hover);
          border-left-color: var(--bx-accent);
        }
        .openSideRoot.drop-hover:not(.has-error) {
          background-color: var(--bx-accent-soft);
          border-top-color: var(--bx-accent);
          border-bottom-color: var(--bx-accent);
        }
        :is(.openSideRoot.drop-hover:not(.has-error), .sidefolder-container.active) svg .svg-group-icon {
          fill: var(--bx-accent-soft);
          stroke: var(--bx-accent-text);
        }
      }
      .groups-sidebar ul.jqtree-tree {
        div.jqtree-element:hover { background-color: var(--bx-hover); }
        div.jqtree-element.drop-hover:not(.has-error) {
          background-color: var(--bx-accent-soft);
          border-top-color: var(--bx-accent);
          border-bottom-color: var(--bx-accent);
        }
        div.jqtree-element.drop-hover.has-error { background-color: var(--bx-hover); }
        div.jqtree-element.drop-hover:not(.has-error) svg .svg-group-icon {
          fill: var(--bx-accent-soft);
          stroke: var(--bx-accent-text);
        }
        li.jqtree-ghost :is(span.jqtree-circle, span.jqtree-line) {
          background-color: var(--bx-accent);
          border-color: var(--bx-accent);
        }
        span.jqtree-border { background-color: var(--bx-accent); }
        .jqtree-toggler,
        .jqtree-title { color: var(--bx-text); }
        .jqtree-toggler:hover { color: var(--bx-accent-text); }
      }
      .groups-sidebar ul li.jqtree-selected > .jqtree-element {
        background-color: var(--bx-hover);
        border-left-color: var(--bx-accent);
        span { color: var(--bx-text); }
        svg .svg-group-icon {
          fill: var(--bx-accent-soft);
          stroke: var(--bx-accent-text);
        }
      }
      #endpoints_overview_container {
        background-color: var(--bx-surface);
        border-left-color: var(--bx-border);
      }
      .grouptrails {
        background-color: var(--bx-surface);
        border-bottom-color: var(--bx-border);
        .grouptrail {
          background-color: var(--bx-surface);
          border-color: var(--bx-border);
          color: var(--bx-muted);
        }
        .grouptrail.active {
          background-color: var(--bx-hover);
          color: var(--bx-text);
        }
        .grouptrail:not(.active)::before {
          background-color: var(--bx-surface);
          border-color: var(--bx-border);
        }
        .grouptrail:is(.hover, :hover):not(.active):not(.has-error),
        .grouptrail:is(.hover, :hover):not(.active):not(.has-error)::before { border-color: var(--bx-accent); }
        .grouptrail:is(.hover, :hover):not(.active):not(.has-error) + .grouptrail { border-left-color: var(--bx-accent); }
      }
      :where(.group-item) {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
      }
      :where(.group-item)::before,
      :where(.group-item)::after { border-color: var(--bx-border); }
      .group-item:is(:hover, :focus, .focus),
      .group-item:is(:hover, :focus, .focus)::before,
      .group-item:is(:hover, :focus, .focus)::after,
      .flex-container:is(.selected, .ui-draggable-dragging) .group-item,
      .flex-container:is(.selected, .ui-draggable-dragging) .group-item::before,
      .flex-container:is(.selected, .ui-draggable-dragging) .group-item::after { border-color: var(--bx-accent); }
      .groups-content .flex-container.drop-hover:not(.has-error) .group-item {
        background-color: var(--bx-accent-soft);
        border-color: var(--bx-accent);
      }
      .groups-content .flex-container.drop-hover:not(.has-error) .group-item::before,
      .groups-content .flex-container.drop-hover:not(.has-error) .group-item::after { border-color: var(--bx-accent); }

      /* ---------- Builder screens: blocks, learn and info ---------- */
      .block-store .blocks-placeholder {
        color: var(--bx-muted);
        .block-placeholder-logo .circle {
          background-color: var(--bx-surface);
          box-shadow: 0 2px 0 0 var(--bx-border);
        }
        .title { color: var(--bx-text); }
      }
      .block-store .list-inline .item.active { border-color: var(--bx-accent); }
      :is(.blocks-list__block, .blocks-wrapper__block) { background-color: var(--bx-surface); }
      :is(.blocks-list, .blocks-wrapper) .wrapper-left .description { color: var(--bx-muted); }
      :where(.block-wrapper) { border-color: var(--bx-border); }
      :is(.blocks-list, .blocks-wrapper) .footer {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
      }
      .block-wrapper:hover,
      .block-wrapper:hover + .footer {
        background-color: var(--bx-row-hover);
        border-color: var(--bx-faint);
      }
      .block-wrapper:active,
      .block-wrapper:active + .footer {
        background-color: var(--bx-hover);
        border-color: var(--bx-faint);
      }
      .block-wrapper.selected,
      .block-wrapper.selected + .footer {
        background-color: var(--bx-row-hover);
        border-color: var(--bx-accent);
      }
      /* The install dialog, the Install buttons on block cards, and disabled
         blocks and the search field in the add-block wizard. */
      .block-store .modal-body {
        background-color: var(--bx-subtle);
        border-top-color: var(--bx-border);
        border-bottom-color: var(--bx-border);
      }
      .modal.block-store label:not(.has-error *) { color: var(--bx-text); }
      :is(.blocks-list, .blocks-wrapper) {
        .btn--block-install {
          background-color: var(--bx-surface);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        .btn--block-install:not(:disabled):hover { background-color: var(--bx-hover); }
        .btn--block-install:not(:disabled):active {
          background-color: var(--bx-border);
          border-color: var(--bx-border-strong);
        }
        .btn--block-install:disabled:is(:hover, :active) {
          background-color: var(--bx-surface);
          border-color: var(--bx-border-strong);
        }
        .owner { color: var(--bx-muted); }
      }
      .block-store .switcher svg path { fill: var(--bx-muted); }
      .blocks .block .block__wrapper.disabled { background-color: var(--bx-surface); }
      /* The field keeps its magnifier image, so only its colour changes. */
      .wizard-blocks-wrapper .search { background-color: var(--bx-field); }
      :is(.learn-home-container, .learn-category-container, .learn-article-container) { background-color: var(--bx-surface); }
      .learn-home .header-container { background-color: var(--bx-subtle); }
      .list-categories-container .list-category-item {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
        color: var(--bx-text);
      }
      .list-categories-container .list-category-item:is(:hover, :focus) {
        border-color: var(--bx-accent);
        color: var(--bx-accent-text);
      }
      .toggle-more-categories {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
        color: var(--bx-muted);
      }
      .toggle-more-categories:is(:hover, :focus) {
        background-color: var(--bx-hover);
        color: var(--bx-text);
      }
      .article-intro {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        h3 a,
        .author .author-name { color: var(--bx-text); }
        .author { color: var(--bx-muted); }
        svg path { fill: var(--bx-accent-text); }
      }
      .article-intro:is(:hover, :focus) { border-color: var(--bx-accent); }
      .article-intro .category-tag { color: var(--bx-accent-text); }
      .article-meta {
        border-top-color: var(--bx-border);
        :is(.created, .modified, .category) { border-left-color: var(--bx-border); }
        :is(.author, .created, .modified),
        .card .name { color: var(--bx-muted); }
      }
      .card .name { color: var(--bx-text); }
      .card :is(.byline, .jobtitle) { color: var(--bx-muted); }
      .support-request {
        border-color: var(--bx-border);
        .avatar { border-color: var(--bx-surface); }
      }
      .breadcrumb a { color: var(--bx-text); }
      .breadcrumb li.active { color: var(--bx-muted); }
      .body.info .info-wrapper {
        background-color: var(--bx-surface);
        box-shadow: 0 0 5px 0 var(--bx-border-strong);
        .name,
        .left :is(h1, h2, h3, h4, h5, h6) { color: var(--bx-text); }
        .left { color: var(--bx-muted); }
      }

      /* ---------- Generic elements ---------- */
      hr { border-top-color: var(--bx-border); }
      legend {
        border-bottom-color: var(--bx-border);
        color: var(--bx-text);
      }
      blockquote { border-left-color: var(--bx-border); }
      :is(.blockquote-reverse, blockquote.pull-right) { border-right-color: var(--bx-border); }
      /* Bootstrap's close cross is black. */
      .close {
        color: var(--bx-text);
        text-shadow: none;
      }
      .modal-content--blurry .close { color: #fff; }
      .pane .navigation svg g { fill: var(--bx-text); }
      .keyboard-shortcut {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
        color: var(--bx-text);
      }
      .progress {
        background-color: var(--bx-hover);
        border-color: var(--bx-border);
      }
      /* Where a dragged item will drop. */
      .ui-state-highlight {
        background-color: var(--bx-accent-soft) !important;
        border-color: color-mix(in srgb, var(--bx-accent) 45%, transparent) !important;
      }
      /* Loading screens and spinners. */
      .spinner-container .spinner {
        border-color: var(--bx-border);
        border-right-color: var(--bx-text);
      }
      #loading.pretty-betty-loader {
        background-color: var(--bx-bg);
        .loader {
          border-color: var(--bx-border-strong);
          border-left-color: var(--bx-text);
        }
        .loading-betty { color: var(--bx-text); }
      }
    }
  `;

  function ensureBetty5ModernBackofficeStyles() {
    if (document.getElementById(BETTY5_MODERN_BACKOFFICE_STYLE_ID)) {
      return;
    }

    const style = document.createElement("style");
    style.id = BETTY5_MODERN_BACKOFFICE_STYLE_ID;
    style.textContent = BETTY5_MODERN_BACKOFFICE_CSS;
    // This runs at document-start, before <head> exists.
    (document.head || document.documentElement).appendChild(style);
  }

  /**
   * Returns whether the current page is the Betty 5 back office itself.
   *
   * The back office is a hash-routed application on the root path of the
   * builder host, `<identifier>.[environment.]bettyblocks.com`. Other paths on
   * that host and the runtime hosts serve application front-end pages, which
   * must keep their own styling.
   *
   * Decide from the URL only, so the answer at document-start and after
   * initialization is the same. On runtime hosts the site type can become
   * Betty 5 once page scripts define `Betty`, which would restyle a page
   * after it has rendered.
   *
   * @returns {boolean}
   */
  function isBetty5BackofficeRootPage() {
    const { hostname, pathname } = location;
    return (
      detectSiteType(null) === SiteType.BETTY5 &&
      hostname.endsWith(".bettyblocks.com") &&
      // My Betty Blocks also runs on environment hosts, such as
      // my.acceptance.bettyblocks.com.
      !hostname.startsWith("my.") &&
      pathname === "/"
    );
  }

  /**
   * Returns a setting the restyle depends on.
   *
   * At document-start the artifact has not been loaded, so application
   * overrides are resolved with the identifier derived from the hostname. The
   * feature start hook re-applies the restyle once the context is known.
   */
  function getBetty5ModernBackofficeSettingValue(key) {
    if (currentPowerBrowserContext) {
      return getSettingValue(key);
    }
    return resolveEffectiveSetting(
      getGlobalSettingValue(key),
      getApplicationProfiles(),
      resolveApplicationIdentifier(null),
      key,
    );
  }

  function applyBetty5ModernBackofficeSetting() {
    const enabled =
      isBetty5BackofficeRootPage() &&
      Boolean(
        getBetty5ModernBackofficeSettingValue(BETTY5_MODERN_BACKOFFICE_SETTING),
      );
    const root = document.documentElement;

    if (enabled) {
      ensureBetty5ModernBackofficeStyles();
      // Take the colours of the Power Browser theme. They are only colours,
      // so a theme change needs no re-measure.
      root.dataset.bbxTheme = normalizePowerBrowserTheme(
        getBetty5ModernBackofficeSettingValue("themeMode"),
      );
    }
    if (root.classList.contains(BETTY5_MODERN_BACKOFFICE_CLASS) === enabled) {
      return;
    }

    root.classList.toggle(BETTY5_MODERN_BACKOFFICE_CLASS, enabled);
    // Record lists keep separate header and body tables in step by measuring
    // them, and only re-measure when the window resizes.
    pageWindow.dispatchEvent(new Event("resize"));
  }
  // Firefox does not pass a click made with a modifier key from a label on to
  // its checkbox, so Betty 5's shift + click range select in a grid never runs.
  function forwardBetty5ShiftClick(event) {
    const label =
      event.shiftKey &&
      currentPowerBrowserContext?.siteType === SiteType.BETTY5 &&
      event.target instanceof Element &&
      event.target.closest("td label[for]");
    const input = label && document.getElementById(label.htmlFor);
    if (input?.type !== "checkbox") {
      return;
    }

    let forwarded = false;
    input.addEventListener(
      "click",
      () => {
        forwarded = true;
      },
      { once: true },
    );
    // A click the browser forwards itself has reached the checkbox by now.
    setTimeout(() => {
      if (!forwarded) {
        input.dispatchEvent(
          new MouseEvent("click", {
            bubbles: true,
            cancelable: true,
            shiftKey: true,
          }),
        );
      }
    });
  }

  document.addEventListener("click", forwardBetty5ShiftClick, true);
  function applyUiBuilderMaskSetting() {
    if (
      currentPowerBrowserContext?.siteType !== SiteType.BETTY5 ||
      !location.hash.startsWith("#pages_overview")
    ) {
      return;
    }

    const shouldRemove = Boolean(
      getSettingValue("extraPageUIRemoveUneditableLayer"),
    );
    let attempts = 0;
    const updateMask = () => {
      attempts += 1;
      const iframe = document.getElementById("endpoint_preview");
      const iframeDocument =
        iframe?.contentDocument || iframe?.contentWindow?.document;
      const container = iframeDocument?.getElementById("container");
      const mask = iframeDocument?.getElementById("pretty-betty-mask");

      if (shouldRemove && mask) {
        mask.remove();
        return;
      }

      if (!shouldRemove && container && !mask) {
        const replacementMask = iframeDocument.createElement("div");
        replacementMask.id = "pretty-betty-mask";
        container.appendChild(replacementMask);
        return;
      }

      if ((!iframeDocument || (shouldRemove && !mask)) && attempts < 20) {
        setTimeout(updateMask, 250);
      }
    };

    updateMask();
  }

  /**
   * Returns whether the current Next-gen route is an action editor.
   *
   * @returns {boolean}
   */
  function isNextgenActionPage() {
    return (
      location.pathname === "/app/actions" ||
      location.pathname.includes("/app/actions/")
    );
  }

  /**
   * Locates the active "Enter test values" dialog and verifies its complete
   * Playground signature. Radix reuses dialog containers, so the title, tabs,
   * selected tab, active panel and Mutation field must all match. Actions
   * without inputs do not render a Variables field.
   *
   * @returns {{dialog: Element, panel: Element}|null}
   */
  function getActiveActionPlaygroundDialog() {
    if (!isNextgenActionPage()) {
      return null;
    }

    const dialogs = Array.from(
      document.querySelectorAll(
        PowerBrowserSelectors.actionPlaygroundDialog,
      ),
    );

    for (const dialog of dialogs) {
      const title = dialog.querySelector("h2");
      if (title?.textContent.trim() !== "Enter test values") {
        continue;
      }

      const tabs = Array.from(
        dialog.querySelectorAll(PowerBrowserSelectors.actionPlaygroundTab),
      );
      const tabNames = new Set(
        tabs.map((tab) => tab.textContent.trim()),
      );
      if (
        !["Basic", "Advanced", "Playground"].every((name) =>
          tabNames.has(name),
        )
      ) {
        continue;
      }

      const playgroundTab = tabs.find(
        (tab) =>
          tab.textContent.trim() === "Playground",
      );
      const logsTab = tabs.find((tab) =>
        tab.hasAttribute(
          "data-power-browser-action-logs-tab-v350",
        ),
      );
      const playgroundOrLogsActive =
        (playgroundTab?.getAttribute("aria-selected") === "true" &&
          playgroundTab.dataset.state === "active") ||
        (logsTab?.getAttribute("aria-selected") === "true" &&
          logsTab.dataset.state === "active");
      if (!playgroundOrLogsActive) {
        continue;
      }
      const panelId = playgroundTab?.getAttribute("aria-controls");
      const panel = Array.from(
        dialog.querySelectorAll(PowerBrowserSelectors.actionPlaygroundPanel),
      ).find(
        (candidate) =>
          candidate.id === panelId &&
          (logsTab?.dataset.state === "active" ||
            (candidate.dataset.state === "active" &&
              !candidate.hidden)),
      );
      if (!panel) {
        continue;
      }

      const fieldNames = new Set(
        Array.from(panel.querySelectorAll("label")).map((label) =>
          label.textContent.trim(),
        ),
      );
      if (
        !fieldNames.has("Mutation") ||
        panel.querySelectorAll("textarea").length < 1
      ) {
        continue;
      }

      return { dialog, panel };
    }

    return null;
  }

  /**
   * Checks whether the current action is marked as public by Betty Blocks.
   *
   * @returns {boolean}
   */
  function isCurrentActionPublic() {
    return Boolean(
      document.querySelector(
        PowerBrowserSelectors.actionPlaygroundPublicIcon,
      ),
    );
  }

  /**
   * Creates the editable JSON shown in the injected Headers field.
   *
   * @returns {string}
   */
  function getActionPlaygroundHeadersJson() {
    if (isCurrentActionPublic()) {
      return JSON.stringify({}, null, 2);
    }

    const token = getBearerToken();
    const authorization = token
      ? token.toLowerCase().startsWith("bearer ")
        ? token
        : `Bearer ${token}`
      : "Bearer ";

    return JSON.stringify(
      {
        Authorization: authorization,
      },
      null,
      2,
    );
  }

  /**
   * Extracts an Authorization value from a case-insensitive headers object.
   *
   * @param {Record<string, unknown>} headers
   * @returns {string}
   */
  function getAuthorizationHeader(headers) {
    const entry = Object.entries(headers).find(
      ([key]) => key.toLowerCase() === "authorization",
    );
    return entry?.[1] == null ? "" : String(entry[1]).trim();
  }

  /**
   * Parses Playground headers, which must be a JSON object.
   *
   * @param {string} text
   * @returns {Record<string, unknown>}
   */
  function parseActionPlaygroundHeaders(text) {
    const headers = JSON.parse(text);
    if (
      !headers ||
      Array.isArray(headers) ||
      typeof headers !== "object"
    ) {
      throw new Error("Headers must be a JSON object.");
    }
    return headers;
  }

  /**
   * Accepts clipboard contents only when they are a JSON headers object with
   * a Bearer value containing a decodable JWT.
   *
   * @param {string} clipboardText
   * @returns {string|null}
   */
  function getValidClipboardHeadersJson(clipboardText) {
    try {
      const headers = parseActionPlaygroundHeaders(
        String(clipboardText || "").trim(),
      );
      const authorization = getAuthorizationHeader(headers);
      if (!/^Bearer\s+\S+$/i.test(authorization)) {
        return null;
      }
      decodeActionPlaygroundJwt(authorization);
      return JSON.stringify(headers, null, 2);
    } catch {
      return null;
    }
  }

  /**
   * Reads a valid JSON Bearer object from the clipboard into the Headers field.
   * Clipboard permission failures are intentionally silent.
   *
   * @param {Element} dialog
   * @param {Element} panel
   * @param {boolean} [force]
   * @returns {Promise<void>}
   */
  async function autoPasteActionPlaygroundHeaders(
    dialog,
    panel,
    force = false,
  ) {
    const textarea = getActionPlaygroundTextarea(panel, "Headers");
    if (
      !textarea ||
      textarea.dataset.powerBrowserHeadersUserEditedV350 === "true" ||
      (!force &&
        textarea.dataset.powerBrowserClipboardAppliedV350 ===
          "true") ||
      (!force &&
        textarea.dataset.powerBrowserClipboardCheckedV350 ===
          "true") ||
      typeof window.navigator.clipboard?.readText !== "function"
    ) {
      return;
    }

    textarea.dataset.powerBrowserClipboardCheckedV350 = "true";
    const sequence = ++nextgenActionClipboardSequence;
    try {
      const clipboardHeaders = getValidClipboardHeadersJson(
        await window.navigator.clipboard.readText(),
      );
      if (
        !clipboardHeaders ||
        sequence !== nextgenActionClipboardSequence ||
        !dialog.isConnected ||
        !panel.contains(textarea)
      ) {
        return;
      }

      textarea.value = clipboardHeaders;
      textarea.dataset.powerBrowserClipboardAppliedV350 = "true";
      delete textarea.dataset.authorizationValidatedValue;
      textarea.dispatchEvent(
        new Event("input", { bubbles: true }),
      );
    } catch {
      delete textarea.dataset.powerBrowserClipboardCheckedV350;
      // Reading the clipboard can be denied when the browser requires a
      // user gesture. The editable field remains available for manual paste.
    }
  }

  /**
   * Returns the action identifier from the current Next-gen route.
   *
   * @returns {string|null}
   */
  function getCurrentActionId() {
    return (
      location.pathname.match(/\/app\/actions\/([^/?#]+)/i)?.[1] ||
      null
    );
  }

  /**
   * Decodes a JWT payload without attempting to verify its signature.
   *
   * @param {string} authorization
   * @returns {Record<string, unknown>}
   */
  function decodeActionPlaygroundJwt(authorization) {
    const token = authorization
      .replace(/^Bearer\s+/i, "")
      .trim();
    const parts = token.split(".");
    if (parts.length !== 3) {
      throw new Error("Authorization does not contain a valid JWT.");
    }

    try {
      const base64 = parts[1]
        .replace(/-/g, "+")
        .replace(/_/g, "/")
        .padEnd(Math.ceil(parts[1].length / 4) * 4, "=");
      const binary = window.atob(base64);
      const bytes = Uint8Array.from(
        binary,
        (character) => character.charCodeAt(0),
      );
      const payload = JSON.parse(
        new window.TextDecoder().decode(bytes),
      );

      if (!payload || typeof payload !== "object") {
        throw new Error("JWT payload is not an object.");
      }

      return payload;
    } catch (error) {
      throw new Error("Unable to decode the Authorization JWT.", {
        cause: error,
      });
    }
  }

  /**
   * Finds a textarea by its field label inside the active Playground panel.
   *
   * @param {Element} panel
   * @param {string} fieldName
   * @returns {HTMLTextAreaElement|null}
   */
  function getActionPlaygroundTextarea(panel, fieldName) {
    const label = Array.from(panel.querySelectorAll("label")).find(
      (candidate) => candidate.textContent.trim() === fieldName,
    );
    return label?.parentElement?.querySelector("textarea") || null;
  }

  /**
   * Resolves the current application's runtime request context.
   *
   * @returns {Promise<{url: string, identifier: string, applicationId: string}>}
   */
  async function getActionPlaygroundRuntimeContext() {
    let artifactData =
      currentPowerBrowserContext?.artifactData || (await fetchArtifact());
    const identifier =
      currentPowerBrowserContext?.identifier ||
      resolveApplicationIdentifier(artifactData);
    let applicationFamily =
      currentPowerBrowserContext?.applicationFamily || null;
    artifactData = await ensureArtifactFreshAfterFamilyMerge(
      artifactData,
      applicationFamily,
    );
    updateCurrentPowerBrowserContext({ artifactData });
    let applicationId = getApplicationId(
      artifactData,
      applicationFamily,
      identifier,
    );

    if (!applicationId && identifier) {
      applicationFamily = await fetchApplicationFamily(identifier);
      artifactData = await ensureArtifactFreshAfterFamilyMerge(
        artifactData,
        applicationFamily,
      );
      updateCurrentPowerBrowserContext({
        applicationFamily,
        artifactData,
      });
      applicationId = getApplicationId(
        artifactData,
        applicationFamily,
        identifier,
      );
    }

    if (!identifier || !applicationId) {
      throw new Error(
        "The application identifier or runtime UUID is unavailable.",
      );
    }

    const environmentPrefix = getEnvironmentPrefix();
    return {
      url: `https://${identifier}.${environmentPrefix}betty.app/api/runtime/${applicationId}`,
      identifier,
      applicationId: String(applicationId),
    };
  }

  /**
   * Returns the applications belonging to the current application family.
   *
   * @param {string} identifier
   * @returns {Promise<object[]>}
   */
  async function getActionPlaygroundApplicationFamily(identifier) {
    let applicationFamily =
      currentPowerBrowserContext?.applicationFamily || null;

    if (!applicationFamily && identifier) {
      applicationFamily = await fetchApplicationFamily(identifier);
      updateCurrentPowerBrowserContext({ applicationFamily });
    }

    if (!applicationFamily) {
      return [];
    }

    const artifactData = await ensureArtifactFreshAfterFamilyMerge(
      currentPowerBrowserContext?.artifactData,
      applicationFamily,
    );
    updateCurrentPowerBrowserContext({ artifactData });

    return Array.isArray(applicationFamily)
      ? applicationFamily
      : [applicationFamily];
  }

  /**
   * Describes which family application a mismatched bearer belongs to.
   *
   * @param {string} bearerApplicationId
   * @param {{identifier: string, applicationId: string}} runtimeContext
   * @returns {Promise<string>}
   */
  async function getActionBearerApplicationMismatchMessage(
    bearerApplicationId,
    runtimeContext,
  ) {
    const applicationFamily =
      await getActionPlaygroundApplicationFamily(
        runtimeContext.identifier,
      );
    const bearerApplication = applicationFamily.find(
      (application) =>
        String(application?.appUuid || "") ===
        bearerApplicationId,
    );
    const currentApplication = applicationFamily.find(
      (application) =>
        String(application?.appUuid || "") ===
          runtimeContext.applicationId ||
        application?.identifier === runtimeContext.identifier,
    );
    const currentApplicationName =
      currentApplication?.name ||
      currentApplication?.identifier ||
      runtimeContext.identifier;

    if (bearerApplication) {
      const bearerApplicationName =
        bearerApplication.name ||
        bearerApplication.identifier ||
        "Unknown application";
      return `Bearer belongs to ${bearerApplicationName} (${bearerApplicationId}), but the current application is ${currentApplicationName} (${runtimeContext.applicationId}).`;
    }

    const bearerApplicationLabel =
      bearerApplicationId || "missing";
    return `Bearer app_uuid ${bearerApplicationLabel} does not match the current application ${currentApplicationName} (${runtimeContext.applicationId}).`;
  }

  /**
   * Retrieves only the action settings needed for Authorization validation.
   *
   * @param {string} identifier
   * @param {boolean} [force]
   * @returns {Promise<{public: boolean, authenticationProfile: string}>}
   */
  async function fetchActionAuthorizationSettings(
    identifier,
    force = false,
  ) {
    const actionId = getCurrentActionId();
    if (!actionId) {
      throw new Error(
        "Unable to determine the current action identifier.",
      );
    }

    const cacheKey = `${location.origin}:${identifier}:${actionId}`;
    try {
      return await getCachedPowerBrowserData(
        actionSettingsRequestCache,
        cacheKey,
        async () => {
          updatePowerBrowserDiagnostic(
            "actionSettings",
            "loading",
            "Loading action authorization settings…",
          );
          const csrfToken = getNextgenCsrfToken();
          if (!csrfToken) {
            throw new Error(
              "Unable to retrieve the action settings because no CSRF token is available.",
            );
          }

          const data = await requestNextgenMetaGraphql(
            {
              operationName: "Action",
              variables: {
                input: {
                  id: actionId,
                },
              },
              query: `query Action($input: ActionInput!) {
                  action(input: $input) {
                    public
                    options {
                      authenticationProfile
                    }
                  }
                }`,
            },
            {
              identifier,
              csrfToken,
              init: { referrer: location.href, mode: "cors" },
              fetchWith: (resource, options) => fetch(resource, options),
              statusMessage: (status) =>
                `Action-settings request failed with status ${status}.`,
            },
          );

          const action = data?.action;
          if (!action) {
            throw new Error(
              "Betty Blocks did not return the current action settings.",
            );
          }

          const settings = {
            public: Boolean(action.public),
            authenticationProfile: String(
              action.options?.authenticationProfile || "",
            ),
          };
          updatePowerBrowserDiagnostic(
            "actionSettings",
            "success",
            settings.public
              ? "Public action; Authorization is optional."
              : settings.authenticationProfile
                ? "Protected action settings loaded."
                : "Action has no authentication profile.",
          );
          return settings;
        },
        force,
      );
    } catch (error) {
      updatePowerBrowserDiagnostic(
        "actionSettings",
        "error",
        error instanceof Error
          ? error.message
          : "Unable to retrieve action settings.",
        error,
      );
      throw error;
    }
  }

  /**
   * Finds the dialog's native "Go to playground" button.
   *
   * @param {Element} dialog
   * @returns {HTMLButtonElement|undefined}
   */
  function findActionPlaygroundButton(dialog) {
    return Array.from(dialog.querySelectorAll("button")).find(
      (button) => button.textContent.trim() === "Go to playground",
    );
  }

  /**
   * Creates the non-blocking alert shown inside the action dialog.
   *
   * @param {Element} dialog
   * @returns {HTMLElement|null}
   */
  function ensureActionPlaygroundAlert(dialog) {
    const existing = dialog.querySelector(
      "[data-power-browser-action-alert-v2]",
    );
    if (existing) {
      return existing;
    }

    const footer = findActionPlaygroundButton(dialog)?.parentElement;
    if (!footer) {
      return null;
    }

    const alert = document.createElement("div");
    alert.className = "power-browser-action-alert-v2";
    alert.setAttribute("data-power-browser-action-alert-v2", "");
    alert.setAttribute("role", "alert");
    footer.before(alert);
    return alert;
  }

  /**
   * Shows or clears the action dialog's inline alert.
   *
   * @param {Element} dialog
   * @param {string} [message]
   * @returns {void}
   */
  function showActionPlaygroundAlert(dialog, message = "") {
    const alert = ensureActionPlaygroundAlert(dialog);
    if (!alert) {
      return;
    }

    alert.textContent = message;
    alert.classList.toggle("open", Boolean(message));
  }

  /**
   * Updates the Headers field and Run button for authorization validation.
   *
   * @param {Element} dialog
   * @param {Element} panel
   * @param {{state: "checking"|"valid"|"invalid", message?: string, required?: boolean}} validation
   * @returns {void}
   */
  function setActionAuthorizationValidation(
    dialog,
    panel,
    validation,
  ) {
    const headersField = panel.querySelector(
      "[data-power-browser-action-headers-v2]",
    );
    const textarea = headersField?.querySelector("textarea");
    const helper = headersField?.querySelector(
      "div[color] span, span[color]",
    );
    const runButton = dialog.querySelector(
      "[data-power-browser-action-run-request-v2]",
    );
    if (!textarea) {
      return;
    }

    const isInvalid = validation.state === "invalid";
    const isChecking = validation.state === "checking";
    textarea.dataset.authorizationValidationState = validation.state;
    textarea.dataset.error = String(isInvalid);
    textarea.setAttribute("aria-invalid", String(isInvalid));
    textarea.required = Boolean(validation.required);
    textarea.setAttribute(
      "aria-required",
      String(Boolean(validation.required)),
    );

    if (helper) {
      helper.textContent =
        validation.message ||
        "Paste JSON request headers here. Authorization is validated automatically.";
      helper.style.color = isInvalid ? "#dc2626" : "";
    }

    if (runButton && runButton.dataset.requestRunning !== "true") {
      runButton.disabled = isChecking || isInvalid;
      runButton.title = isChecking
        ? "Checking Authorization…"
        : validation.message || "";
    }
  }

  /**
   * Validates the Headers Authorization before the request can be run.
   *
   * @param {Element} dialog
   * @param {Element} panel
   * @returns {Promise<boolean>}
   */
  async function validateActionPlaygroundAuthorization(
    dialog,
    panel,
  ) {
    const sequence = ++nextgenActionValidationSequence;
    const textarea = getActionPlaygroundTextarea(
      panel,
      "Headers",
    );
    if (!textarea) {
      return false;
    }

    const headersValue = textarea.value;
    setActionAuthorizationValidation(dialog, panel, {
      state: "checking",
      message: "Checking Authorization…",
    });
    const applyResult = (state, required, message) => {
      panel.dataset.authorizationRequiredV2 = String(required);
      textarea.dataset.authorizationValidatedValue = headersValue;
      setActionAuthorizationValidation(dialog, panel, {
        state,
        required,
        message,
      });
      return state === "valid";
    };
    const publicActionMessage =
      "This is a public action; Authorization is not required.";

    try {
      const parsedHeaders = parseActionPlaygroundHeaders(
        headersValue.trim() || "{}",
      );

      if (isCurrentActionPublic()) {
        if (sequence !== nextgenActionValidationSequence) {
          return false;
        }

        return applyResult("valid", false, publicActionMessage);
      }

      const runtimeContext =
        await getActionPlaygroundRuntimeContext();
      const actionSettings =
        await fetchActionAuthorizationSettings(
          runtimeContext.identifier,
        );
      if (sequence !== nextgenActionValidationSequence) {
        return false;
      }

      if (actionSettings.public) {
        return applyResult("valid", false, publicActionMessage);
      }

      const requiredAuthenticationProfile =
        actionSettings.authenticationProfile;
      if (!requiredAuthenticationProfile) {
        return applyResult(
          "invalid",
          false,
          "This private action has no authentication profile and cannot be run. Configure an authentication profile or make the action public.",
        );
      }

      const authorization = getAuthorizationHeader(parsedHeaders);
      if (!authorization) {
        throw new Error(
          `Authorization is required for authentication profile ${requiredAuthenticationProfile}.`,
        );
      }

      const jwtPayload = decodeActionPlaygroundJwt(authorization);
      const bearerApplicationId = String(
        jwtPayload.app_uuid || "",
      );
      if (
        !bearerApplicationId ||
        bearerApplicationId !== runtimeContext.applicationId
      ) {
        throw new Error(
          await getActionBearerApplicationMismatchMessage(
            bearerApplicationId,
            runtimeContext,
          ),
        );
      }

      if (
        String(jwtPayload.auth_profile || "") !==
        requiredAuthenticationProfile
      ) {
        throw new Error(
          `Bearer auth_profile ${jwtPayload.auth_profile || "is missing"} does not match this action's authentication profile (${requiredAuthenticationProfile}).`,
        );
      }

      if (sequence !== nextgenActionValidationSequence) {
        return false;
      }

      return applyResult(
        "valid",
        true,
        `Authorization verified for authentication profile ${requiredAuthenticationProfile}.`,
      );
    } catch (error) {
      if (sequence !== nextgenActionValidationSequence) {
        return false;
      }

      const message =
        error instanceof Error
          ? error.message
          : "Unable to validate Authorization.";
      textarea.dataset.authorizationValidatedValue = headersValue;
      setActionAuthorizationValidation(dialog, panel, {
        state: "invalid",
        message,
        required:
          panel.dataset.authorizationRequiredV2 === "true",
      });
      return false;
    }
  }

  /**
   * Debounces validation while the user edits Headers.
   *
   * @param {Element} dialog
   * @param {Element} panel
   * @param {number} [delay]
   * @returns {void}
   */
  function scheduleActionAuthorizationValidation(
    dialog,
    panel,
    delay = 180,
  ) {
    clearTimeout(nextgenActionValidationTimer);
    setActionAuthorizationValidation(dialog, panel, {
      state: "checking",
      message: "Checking Authorization…",
    });
    nextgenActionValidationTimer = setTimeout(() => {
      validateActionPlaygroundAuthorization(dialog, panel);
    }, delay);
  }

  /**
   * Sends the edited Playground request through Tampermonkey so the builder
   * can reach the cross-origin runtime endpoint reliably.
   *
   * @param {string} url
   * @param {Record<string, string>} headers
   * @param {Record<string, unknown>} body
   * @returns {Promise<{status: number, payload: unknown}>}
   */
  async function sendActionPlaygroundRequest(url, headers, body) {
    const response = await sendUserscriptRequest(
      {
        method: "POST",
        url,
        headers: {
          Accept: "application/json, multipart/mixed",
          "Content-Type": "application/json",
          ...headers,
          Referer: url,
        },
        data: JSON.stringify(body),
        anonymous: false,
        timeout: 30000,
      },
      {
        networkError: "Runtime network request failed.",
        timeoutError: "Runtime request timed out.",
      },
    );
    let payload = response.responseText;
    try {
      payload = JSON.parse(response.responseText);
    } catch (_error) {
      // Multipart or empty successful responses may not be JSON.
    }

    if (response.status < 200 || response.status >= 300) {
      const message =
        payload?.errors
          ?.map((error) => error.message)
          .filter(Boolean)
          .join("; ") ||
        `Runtime request failed with status ${response.status}.`;
      throw new Error(message);
    }

    if (payload?.errors?.length) {
      throw new Error(
        payload.errors
          .map((error) => error.message)
          .join("; "),
      );
    }

    return {
      status: response.status,
      payload,
    };
  }

  /**
   * Reads the editable fields and executes their runtime GraphQL request.
   *
   * @param {Element} panel
   * @param {HTMLButtonElement} button
   * @returns {Promise<void>}
   */
  async function runActionPlaygroundRequest(panel, button) {
    const dialog = panel.closest('[role="dialog"]');
    const mutationTextarea = getActionPlaygroundTextarea(
      panel,
      "Mutation",
    );
    const variablesTextarea = getActionPlaygroundTextarea(
      panel,
      "Variables",
    );
    const headersTextarea = getActionPlaygroundTextarea(
      panel,
      "Headers",
    );

    if (
      !dialog ||
      headersTextarea?.dataset.authorizationValidationState !==
        "valid"
    ) {
      if (dialog) {
        scheduleActionAuthorizationValidation(dialog, panel, 0);
      }
      return;
    }

    button.dataset.requestRunning = "true";
    button.disabled = true;
    button.textContent = "Running…";
    button.title = "";
    showActionPlaygroundAlert(dialog);

    try {
      if (!mutationTextarea?.value.trim()) {
        throw new Error("Mutation cannot be empty.");
      }

      const variablesText = variablesTextarea?.value.trim() || "";
      const headersText = headersTextarea?.value.trim() || "{}";
      const variables = variablesText
        ? JSON.parse(variablesText)
        : undefined;
      const parsedHeaders = parseActionPlaygroundHeaders(headersText);

      const headers = Object.fromEntries(
        Object.entries(parsedHeaders).map(([key, value]) => [
          key,
          String(value),
        ]),
      );
      const runtimeContext =
        await getActionPlaygroundRuntimeContext();
      const body = {
        query: mutationTextarea.value,
        ...(variables === undefined ? {} : { variables }),
      };
      const response = await sendActionPlaygroundRequest(
        runtimeContext.url,
        headers,
        body,
      );

      button.textContent = `Success (${response.status})`;
      injectActionPlaygroundRequestLog(dialog, {
        status: response.status,
        payload: response.payload,
        request: body,
      });
      console.info("[Power Browser v2] Action request completed.", {
        url: runtimeContext.url,
        response: response.payload,
      });
    } catch (error) {
      button.textContent = "Request failed";
      const message =
        error instanceof Error
          ? error.message
          : "An unknown request error occurred.";
      button.title = message;
      showActionPlaygroundAlert(dialog, message);
      console.error(
        "[Power Browser v2] Unable to run the action request.",
        { error },
      );
    } finally {
      delete button.dataset.requestRunning;
      setTimeout(() => {
        if (button.isConnected) {
          button.disabled =
            headersTextarea?.dataset
              .authorizationValidationState !== "valid";
          button.textContent = "Run request";
        }
      }, 2500);
    }
  }

  /**
   * Adds a request button beside the dialog's existing Playground button.
   *
   * @param {Element} dialog
   * @param {Element} panel
   * @returns {void}
   */
  function ensureActionPlaygroundRunButton(dialog, panel) {
    if (
      dialog.querySelector(
        "[data-power-browser-action-run-request-v2]",
      )
    ) {
      return;
    }

    const playgroundButton = findActionPlaygroundButton(dialog);
    if (!playgroundButton) {
      return;
    }

    const runButton = playgroundButton.cloneNode(true);
    runButton.setAttribute(
      "data-power-browser-action-run-request-v2",
      "",
    );
    runButton.removeAttribute("aria-label");
    runButton.textContent = "Run request";
    runButton.style.marginLeft = "auto";
    runButton.disabled = true;
    runButton.title = "Checking Authorization…";
    runButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      runActionPlaygroundRequest(panel, runButton);
    });
    playgroundButton.before(runButton);
    ensureActionPlaygroundAlert(dialog);
  }

  const ACTION_LOGS_QUERY = `query groupedLogs($page: Int!, $perPage: Int, $filter: GroupedLogsFilter!) {
    groupedLogs(page: $page, perPage: $perPage, filter: $filter) {
      pageInfo {
        currentPage
        totalCount
        hasNextPage
        lastPage
      }
      results {
        logId
        service
        maxTimestamp
        minTimestamp
        level
        action {
          id
          name
        }
        message {
          summary
        }
      }
    }
  }`;
  /**
   * Loads one grouped-log page for the action in the current URL.
   *
   * @param {number} page
   * @returns {Promise<{pageInfo?: object, results?: object[]}>}
   */
  async function fetchActionPlaygroundLogs(page) {
    const actionId = getCurrentActionId();
    const identifier =
      currentPowerBrowserContext?.identifier ||
      location.hostname.split(".")[0];
    const csrfToken = getNextgenCsrfToken();
    if (!actionId || !identifier || !csrfToken) {
      throw new Error(
        "The action, application identifier, or CSRF token is unavailable.",
      );
    }

    const data = await requestNextgenMetaGraphql(
      {
        operationName: "groupedLogs",
        variables: {
          page,
          perPage: 50,
          filter: { actionId },
        },
        query: ACTION_LOGS_QUERY,
      },
      {
        identifier,
        csrfToken,
        url: `${location.origin}/api/meta/graphql?applicationId=${encodeURIComponent(identifier)}`,
        init: {
          referrer: `${location.origin}/app/logs?actionid=${encodeURIComponent(actionId)}`,
          mode: "cors",
        },
        fetchWith: (resource, options) => fetch(resource, options),
        statusMessage: (status) =>
          `Logs request failed with status ${status}.`,
      },
    );
    return data?.groupedLogs || { results: [] };
  }

  function formatActionLogValue(value) {
    if (typeof value === "string") return value;
    try {
      return JSON.stringify(value, null, 2);
    } catch {
      return String(value);
    }
  }

  function formatActionLogTimestamp(value) {
    if (!value) return "Unknown time";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleString();
  }

  function injectActionPlaygroundRequestLog(dialog, entry) {
    const panel = dialog.querySelector(
      "[data-power-browser-action-logs-panel-v350]",
    );
    if (!panel) return;

    const requestLogs = Array.isArray(
      panel.powerBrowserRequestLogsV350,
    )
      ? panel.powerBrowserRequestLogsV350
      : [];
    requestLogs.unshift({
      ...entry,
      createdAt: new Date().toISOString(),
    });
    panel.powerBrowserRequestLogsV350 = requestLogs.slice(0, 20);

    const localList = panel.querySelector(
      ".power-browser-action-local-logs-v350",
    );
    if (localList) {
      renderActionPlaygroundRequestLogs(panel, localList);
      const count = panel.querySelector(
        "[data-power-browser-action-log-count-v350]",
      );
      if (count) {
        const total =
          Number(panel.powerBrowserServerLogCountV350 || 0) +
          panel.powerBrowserRequestLogsV350.length;
        count.textContent = `${total} Log${total === 1 ? "" : "s"}`;
      }
    }
  }

  /**
   * Creates one log list entry: an item holding a row with chevron, level
   * badge, message, service and time.
   *
   * @param {{itemClassName: string, rowTagName: string, level: string, chevron: string, badge: string, message: string, service: string, timestamp: unknown}} entry
   * @returns {{item: HTMLDivElement, row: HTMLElement, chevron: HTMLSpanElement}}
   */
  function createActionLogEntry({
    itemClassName,
    rowTagName,
    level,
    chevron,
    badge,
    message,
    service,
    timestamp,
  }) {
    const item = document.createElement("div");
    item.className = itemClassName;
    const row = document.createElement(rowTagName);
    row.className = "power-browser-action-log-row-v350";
    row.dataset.level = level;
    const [chevronElement, ...labels] = [
      ["power-browser-action-log-chevron-v350", chevron],
      ["power-browser-action-log-level-v350", badge],
      ["power-browser-action-log-message-v350", message],
      ["power-browser-action-log-service-v350", service],
    ].map(([className, text]) => {
      const span = document.createElement("span");
      span.className = className;
      span.textContent = text;
      return span;
    });
    const time = document.createElement("time");
    time.textContent = formatActionLogTimestamp(timestamp);
    row.append(chevronElement, ...labels, time);
    item.appendChild(row);
    return { item, row, chevron: chevronElement };
  }

  function renderActionPlaygroundRequestLogs(panel, container) {
    container.replaceChildren();
    const requestLogs = Array.isArray(
      panel.powerBrowserRequestLogsV350,
    )
      ? panel.powerBrowserRequestLogsV350
      : [];
    requestLogs.forEach((log) => {
      const { item, row, chevron } = createActionLogEntry({
        itemClassName:
          "power-browser-action-log-item-v350 power-browser-action-local-log-v350",
        rowTagName: "div",
        level: log.status >= 200 && log.status < 300 ? "info" : "error",
        chevron: "›",
        badge: "request",
        message: `Playground response (${log.status})`,
        service: "Local",
        timestamp: log.createdAt,
      });
      row.setAttribute("role", "button");
      row.setAttribute("tabindex", "0");
      row.setAttribute("aria-expanded", "false");
      const details = document.createElement("div");
      details.className =
        "power-browser-action-log-details-v350 power-browser-action-response-v350";
      details.hidden = true;
      const heading = document.createElement("strong");
      heading.textContent = "Response JSON";
      const response = document.createElement("pre");
      response.textContent = formatActionLogValue(log.payload);
      details.append(heading, response);

      const toggle = () => {
        const opening = details.hidden;
        details.hidden = !opening;
        row.setAttribute("aria-expanded", String(opening));
        chevron.textContent = opening ? "⌄" : "›";
      };
      row.addEventListener("click", toggle);
      row.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        toggle();
      });
      item.append(details);
      container.appendChild(item);
    });
    container.hidden = requestLogs.length === 0;
  }

  /**
   * Renders a grouped-log response without trusting log text as HTML.
   *
   * @param {HTMLElement} panel
   * @param {{pageInfo?: object, results?: object[]}} groupedLogs
   * @returns {void}
   */
  function renderActionPlaygroundLogs(panel, groupedLogs) {
    const results = Array.isArray(groupedLogs.results)
      ? groupedLogs.results
      : [];
    const pageInfo = groupedLogs.pageInfo || {};
    const currentPage = Number(pageInfo.currentPage) || 1;
    const lastPage = Math.max(Number(pageInfo.lastPage) || 1, 1);
    const localCount = Array.isArray(
      panel.powerBrowserRequestLogsV350,
    )
      ? panel.powerBrowserRequestLogsV350.length
      : 0;
    const totalCount =
      (Number(pageInfo.totalCount) || results.length) + localCount;
    panel.powerBrowserServerLogCountV350 =
      Number(pageInfo.totalCount) || results.length;
    panel.replaceChildren();

    const toolbar = document.createElement("div");
    toolbar.className = "power-browser-action-logs-toolbar-v350";
    const count = document.createElement("span");
    count.dataset.powerBrowserActionLogCountV350 = "";
    count.textContent = `${totalCount} Log${totalCount === 1 ? "" : "s"}`;
    const controls = document.createElement("div");
    const previous = document.createElement("button");
    previous.type = "button";
    previous.textContent = "Previous";
    previous.disabled = currentPage <= 1;
    const pageLabel = document.createElement("span");
    pageLabel.textContent = `${currentPage} of ${lastPage}`;
    const next = document.createElement("button");
    next.type = "button";
    next.textContent = "Next";
    next.disabled =
      pageInfo.hasNextPage === false || currentPage >= lastPage;
    const refresh = document.createElement("button");
    refresh.type = "button";
    refresh.textContent = "Refresh";
    controls.append(previous, pageLabel, next, refresh);
    toolbar.append(count, controls);

    const list = document.createElement("div");
    list.className = "power-browser-action-logs-list-v350";
    const localList = document.createElement("div");
    localList.className =
      "power-browser-action-local-logs-v350";
    renderActionPlaygroundRequestLogs(panel, localList);
    list.appendChild(localList);
    if (!results.length && !localCount) {
      const empty = document.createElement("p");
      empty.className = "power-browser-action-logs-empty-v350";
      empty.textContent = "No logs found for this action.";
      list.append(empty);
    }
    results.forEach((log) => {
      const level = String(log.level || "unknown").toLowerCase();
      const { item, row } = createActionLogEntry({
        itemClassName: "power-browser-action-log-item-v350",
        rowTagName: "a",
        level,
        chevron: "↗",
        badge: level,
        message:
          log.message?.summary ||
          log.action?.name ||
          log.service ||
          "No summary",
        service: String(log.service || ""),
        timestamp: log.maxTimestamp || log.minTimestamp,
      });
      row.href = `/app/logs?actionid=${encodeURIComponent(log.action?.id || getCurrentActionId() || "")}`;
      row.setAttribute(
        "aria-label",
        `Open native logs for ${log.action?.name || "this action"}`,
      );
      list.append(item);
    });
    panel.append(toolbar, list);

    previous.addEventListener("click", () =>
      loadActionPlaygroundLogs(panel, currentPage - 1),
    );
    next.addEventListener("click", () =>
      loadActionPlaygroundLogs(panel, currentPage + 1),
    );
    refresh.addEventListener("click", () =>
      loadActionPlaygroundLogs(panel, currentPage),
    );
  }

  async function loadActionPlaygroundLogs(panel, page = 1) {
    panel.dataset.logsState = "loading";
    panel.textContent = "Loading action logs…";
    try {
      const groupedLogs = await fetchActionPlaygroundLogs(page);
      if (panel.isConnected) {
        panel.dataset.logsState = "ready";
        renderActionPlaygroundLogs(panel, groupedLogs);
      }
    } catch (error) {
      if (panel.isConnected) {
        panel.dataset.logsState = "error";
        panel.textContent =
          error instanceof Error
            ? error.message
            : "Unable to load action logs.";
      }
    }
  }

  /**
   * Adds a Logs tab alongside Basic, Advanced, and Playground.
   *
   * @param {Element} dialog
   * @param {Element} playgroundPanel
   * @returns {void}
   */
  function ensureActionPlaygroundLogsTab(dialog, playgroundPanel) {
    const existingLogsTab = dialog.querySelector(
      "[data-power-browser-action-logs-tab-v350]",
    );
    if (existingLogsTab) {
      if (existingLogsTab.dataset.state === "active") {
        updateActionPlaygroundTabIndicator(existingLogsTab);
      }
      return;
    }
    const playgroundTab = Array.from(
      dialog.querySelectorAll('[role="tab"]'),
    ).find((tab) => tab.textContent.trim() === "Playground");
    const tablist = playgroundTab?.closest('[role="tablist"]');
    if (!playgroundTab || !tablist) return;

    const logsTab = playgroundTab.cloneNode(false);
    const logsPanel = document.createElement("div");
    const panelId = `power-browser-action-logs-${getCurrentActionId() || "current"}`;
    logsTab.textContent = "Logs";
    logsTab.id = `${panelId}-tab`;
    logsTab.dataset.powerBrowserActionLogsTabV350 = "";
    logsTab.dataset.state = "inactive";
    logsTab.setAttribute("aria-selected", "false");
    logsTab.setAttribute("aria-controls", panelId);
    logsTab.tabIndex = -1;
    logsPanel.id = panelId;
    logsPanel.className = "power-browser-action-logs-panel-v350";
    logsPanel.dataset.powerBrowserActionLogsPanelV350 = "";
    logsPanel.setAttribute("role", "tabpanel");
    logsPanel.setAttribute("aria-labelledby", logsTab.id);
    logsPanel.hidden = true;

    const selectTab = (logsActive) => {
      [
        [playgroundTab, playgroundPanel, !logsActive],
        [logsTab, logsPanel, logsActive],
      ].forEach(([tab, tabPanel, active]) => {
        tab.setAttribute("aria-selected", String(active));
        tab.dataset.state = active ? "active" : "inactive";
        tab.tabIndex = active ? 0 : -1;
        tabPanel.hidden = !active;
        tabPanel.dataset.state = active ? "active" : "inactive";
      });
      updateActionPlaygroundTabIndicator(
        logsActive ? logsTab : playgroundTab,
      );
      if (logsActive && !logsPanel.dataset.logsState) {
        void loadActionPlaygroundLogs(logsPanel);
      }
    };
    logsTab.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      selectTab(true);
    });
    playgroundTab.addEventListener(
      "click",
      (event) => {
        if (logsTab.dataset.state !== "active") return;
        event.preventDefault();
        event.stopImmediatePropagation();
        selectTab(false);
      },
      true,
    );
    playgroundTab.after(logsTab);
    playgroundPanel.after(logsPanel);
  }

  /**
   * Positions the existing Radix indicator below an injected or native tab.
   *
   * @param {HTMLElement} activeTab
   * @returns {void}
   */
  function updateActionPlaygroundTabIndicator(activeTab) {
    const tablist = activeTab.closest('[role="tablist"]');
    const indicator = Array.from(tablist?.children || []).find(
      (child) =>
        child.getAttribute("role") !== "tab" &&
        child.classList.contains("absolute") &&
        child.classList.contains("bottom-[-1px]"),
    );
    if (!tablist || !indicator) return;

    const tabRect = activeTab.getBoundingClientRect();
    const tablistRect = tablist.getBoundingClientRect();
    indicator.style.left =
      `${tabRect.left - tablistRect.left + tablist.scrollLeft}px`;
    indicator.style.width = `${tabRect.width}px`;
  }

  /**
   * Restores enhanced textareas and removes injected fields. When a matching
   * dialog is supplied, only stale enhancements outside that dialog are reset.
   *
   * @param {Element|null} [activeDialog]
   * @returns {void}
   */
  function cleanupActionPlaygroundEnhancements(activeDialog = null) {
    if (!activeDialog) {
      clearTimeout(nextgenActionValidationTimer);
      nextgenActionValidationSequence += 1;
    }
    document
      .querySelectorAll(
        [
          "[data-power-browser-action-logs-tab-v350]",
          "[data-power-browser-action-logs-panel-v350]",
          "[data-power-browser-action-alert-v2]",
          "[data-power-browser-action-run-request-v2]",
          "[data-power-browser-action-headers-v2]",
        ].join(", "),
      )
      .forEach((element) => {
        if (!activeDialog?.contains(element)) {
          element.remove();
        }
      });
    document
      .querySelectorAll(
        ".power-browser-action-playground-dialog-v2",
      )
      .forEach((dialog) => {
        if (dialog !== activeDialog) {
          dialog.classList.remove(
            "power-browser-action-playground-dialog-v2",
          );
        }
      });
    document
      .querySelectorAll(
        "textarea[data-power-browser-action-original-readonly-v2]",
      )
      .forEach((textarea) => {
        if (activeDialog?.contains(textarea)) {
          return;
        }

        textarea.readOnly =
          textarea.dataset.powerBrowserActionOriginalReadonlyV2 ===
          "true";
        textarea.removeAttribute(
          "data-power-browser-action-original-readonly-v2",
        );
      });
    document
      .querySelectorAll(
        "textarea[data-power-browser-action-original-rows-v2]",
      )
      .forEach((textarea) => {
        if (activeDialog?.contains(textarea)) {
          return;
        }

        textarea.rows = Number.parseInt(
          textarea.dataset.powerBrowserActionOriginalRowsV2,
          10,
        );
        textarea.removeAttribute(
          "data-power-browser-action-original-rows-v2",
        );
        textarea.removeAttribute(
          "data-power-browser-action-variables-v2",
        );
      });
  }

  /**
   * Adds a Headers field by cloning one of the dialog's native fields. Actions
   * without inputs omit Variables, so Mutation is used as the fallback.
   *
   * @param {Element} panel
   * @returns {HTMLTextAreaElement|null}
   */
  function ensureActionPlaygroundHeadersField(panel) {
    const existingField = panel.querySelector(
      "[data-power-browser-action-headers-v2]",
    );
    const existingTextarea = existingField?.querySelector("textarea");
    const generatedHeaders = getActionPlaygroundHeadersJson();

    if (existingTextarea) {
      const previousGeneratedValue =
        existingTextarea.dataset.powerBrowserGeneratedHeadersV2;
      if (
        existingTextarea.dataset
          .powerBrowserClipboardAppliedV350 !== "true" &&
        (!previousGeneratedValue ||
          existingTextarea.value === previousGeneratedValue)
      ) {
        existingTextarea.value = generatedHeaders;
      }
      existingTextarea.dataset.powerBrowserGeneratedHeadersV2 =
        generatedHeaders;
      return existingTextarea;
    }

    const fieldLabels = Array.from(
      panel.querySelectorAll("label"),
    );
    const templateLabel =
      fieldLabels.find(
        (label) => label.textContent.trim() === "Variables",
      ) ||
      fieldLabels.find(
        (label) => label.textContent.trim() === "Mutation",
      );
    const templateField = templateLabel?.parentElement;
    if (!templateField) {
      return null;
    }

    const headersField = templateField.cloneNode(true);
    headersField.setAttribute(
      "data-power-browser-action-headers-v2",
      "",
    );
    const label = headersField.querySelector("label");
    const textarea = headersField.querySelector("textarea");
    if (!label || !textarea) {
      return null;
    }

    label.textContent = "Headers";
    textarea.rows = 5;
    textarea.value = generatedHeaders;
    textarea.readOnly = false;
    textarea.removeAttribute("readonly");
    textarea.dataset.powerBrowserGeneratedHeadersV2 =
      generatedHeaders;

    const helper = headersField.querySelector(
      "div[color] span, span[color]",
    );
    if (helper) {
      helper.textContent =
        "Paste these JSON headers into the playground request headers field.";
    }

    templateField.after(headersField);
    return textarea;
  }

  /**
   * Makes every Playground textarea editable and injects request headers.
   *
   * @returns {void}
   */
  function enhanceActionPlaygroundDialog() {
    const match = getActiveActionPlaygroundDialog();
    if (!match) {
      cleanupActionPlaygroundEnhancements();
      return;
    }

    cleanupActionPlaygroundEnhancements(match.dialog);
    const headersTextarea =
      ensureActionPlaygroundHeadersField(match.panel);
    const variablesTextarea = getActionPlaygroundTextarea(
      match.panel,
      "Variables",
    );
    if (variablesTextarea) {
      if (
        !variablesTextarea.hasAttribute(
          "data-power-browser-action-original-rows-v2",
        )
      ) {
        variablesTextarea.dataset.powerBrowserActionOriginalRowsV2 =
          String(variablesTextarea.rows);
      }
      variablesTextarea.rows = Math.min(
        Math.max(variablesTextarea.rows || 1, 1),
        8,
      );
      variablesTextarea.setAttribute(
        "data-power-browser-action-variables-v2",
        "",
      );
      let savedVariables =
        variablesTextarea.dataset
          .powerBrowserActionVariablesDraftV350;
      if (savedVariables === undefined) {
        try {
          const generatedVariables = JSON.parse(
            variablesTextarea.value || "{}",
          );
          savedVariables = JSON.stringify(
            emptyJsonLeafValues(generatedVariables),
            null,
            2,
          );
          variablesTextarea.dataset.powerBrowserActionVariablesDraftV350 =
            savedVariables;
        } catch {
          // Leave invalid native placeholder content available for manual edits.
        }
      }
      if (
        savedVariables !== undefined &&
        variablesTextarea.value !== savedVariables
      ) {
        variablesTextarea.value = savedVariables;
      }
      if (
        variablesTextarea.dataset
          .powerBrowserVariablesListenerAttachedV350 !== "true"
      ) {
        variablesTextarea.dataset
          .powerBrowserVariablesListenerAttachedV350 = "true";
        variablesTextarea.addEventListener("input", (event) => {
          variablesTextarea.dataset
            .powerBrowserActionVariablesDraftV350 =
            variablesTextarea.value;
          event.stopPropagation();
        });
        variablesTextarea.addEventListener(
          "change",
          (event) => event.stopPropagation(),
        );
      }
    }
    match.dialog.classList.add(
      "power-browser-action-playground-dialog-v2",
    );
    ensureActionPlaygroundRunButton(match.dialog, match.panel);
    ensureActionPlaygroundLogsTab(match.dialog, match.panel);
    if (
      headersTextarea &&
      headersTextarea.dataset.authorizationListenerAttachedV2 !==
        "true"
    ) {
      headersTextarea.dataset.authorizationListenerAttachedV2 =
        "true";
      headersTextarea.addEventListener("input", (event) => {
        if (event.isTrusted) {
          headersTextarea.dataset.powerBrowserHeadersUserEditedV350 =
            "true";
        }
        delete headersTextarea.dataset.authorizationValidatedValue;
        scheduleActionAuthorizationValidation(
          match.dialog,
          match.panel,
        );
      });
    }
    if (
      headersTextarea &&
      headersTextarea.dataset.authorizationValidatedValue !==
        headersTextarea.value &&
      headersTextarea.dataset.authorizationValidationState !==
        "checking"
    ) {
      scheduleActionAuthorizationValidation(
        match.dialog,
        match.panel,
        0,
      );
    }
    if (headersTextarea) {
      void autoPasteActionPlaygroundHeaders(
        match.dialog,
        match.panel,
      );
      if (
        match.dialog.dataset.powerBrowserClipboardRetryV350 !== "true"
      ) {
        match.dialog.dataset.powerBrowserClipboardRetryV350 = "true";
        match.dialog.addEventListener(
          "pointerdown",
          () => {
            void autoPasteActionPlaygroundHeaders(
              match.dialog,
              match.panel,
            );
          },
          { once: true },
        );
      }
    }
    match.panel.querySelectorAll("textarea").forEach((textarea) => {
      if (
        !textarea.hasAttribute(
          "data-power-browser-action-original-readonly-v2",
        )
      ) {
        textarea.dataset.powerBrowserActionOriginalReadonlyV2 = String(
          textarea.readOnly,
        );
      }
      textarea.readOnly = false;
      textarea.removeAttribute("readonly");
    });
  }

  /**
   * Debounces action-dialog work during Radix tab and dialog transitions.
   *
   * @returns {void}
   */
  function scheduleActionPlaygroundEnhancement() {
    clearTimeout(nextgenActionPlaygroundTimer);
    nextgenActionPlaygroundTimer = setTimeout(
      enhanceActionPlaygroundDialog,
      0,
    );
  }

  function refreshActionPlaygroundClipboardOnFocus() {
    if (
      !getSettingValue("nextgenEditableActionPlayground") ||
      !isNextgenActionPage()
    ) {
      return;
    }
    const match = getActiveActionPlaygroundDialog();
    if (match) {
      void autoPasteActionPlaygroundHeaders(
        match.dialog,
        match.panel,
        true,
      );
    }
  }

  /**
   * Applies the editable Action Playground setting and observes reused dialogs.
   *
   * @returns {void}
   */
  function applyNextgenActionPlaygroundSetting() {
    const enabled =
      location.hostname.endsWith(".bettyblocks.com") &&
      isNextgenActionPage() &&
      Boolean(getSettingValue("nextgenEditableActionPlayground"));

    clearTimeout(nextgenActionPlaygroundTimer);
    if (!enabled) {
      nextgenActionPlaygroundObserver?.disconnect();
      nextgenActionPlaygroundObserver = null;
      cleanupActionPlaygroundEnhancements();
      return;
    }

    enhanceActionPlaygroundDialog();
    if (!nextgenActionClipboardFocusAttached) {
      nextgenActionClipboardFocusAttached = true;
      window.addEventListener(
        "focus",
        refreshActionPlaygroundClipboardOnFocus,
      );
    }
    if (!nextgenActionPlaygroundObserver) {
      nextgenActionPlaygroundObserver = new MutationObserver(
        scheduleActionPlaygroundEnhancement,
      );
      nextgenActionPlaygroundObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: [
          "aria-selected",
          "data-state",
          "readonly",
        ],
      });
    }
  }

  const NEXTGEN_ACTION_TYPE_ICON_CLASS = "power-browser-action-type-icon";
  const NEXTGEN_ACTION_TYPE_ICON_STYLE_ID =
    "power-browser-action-type-icon-styles";
  const nextgenActionTypeIconTemplates = new Map();
  const nextgenPendingActionTypeIconNodes = new Set();

  function getFunctionTypeIconElement(type) {
    const iconMarkupByType = {
      application:
        '<svg data-testid="icon_design_tools" viewBox="0 0 14 14" functionType="APPLICATION"><path d="M13.264 3.28 3.989 12.545a1.12 1.12 0 0 1-.495.287l-2.42.7a.5.5 0 0 1-.608-.608l.696-2.424c.052-.187.151-.358.288-.494L10.723.74a1.006 1.006 0 0 1 1.425 0l1.116 1.116c.394.39.4 1.024.009 1.419l-.009.005ZM11.116 8.227c-.572 0-.978-.111-1.363-.311L7.917 9.752c.212.294.324.645.324 1.006 0 .88.16 1.588.872 2.244.596.55 1.397 1.081 2.285.984.278-.039.37-.38.178-.532l-.939-.939a.823.823 0 0 1 0-1.165l.718-.719a.826.826 0 0 1 1.167 0l.939.939c.195.197.504.067.531-.183.004-.095.008-.189.008-.282-.002-1.59-1.293-2.88-2.884-2.878ZM3.369 2.655a.824.824 0 0 0 0-1.167L2.43.543c-.2-.196-.035-.502.184-.529 1.583-.157 2.994 1.001 3.151 2.584.01.095.014.19.014.285 0 .57.11.978.316 1.363L4.245 6.087c-.33-.238-.734-.35-1.139-.319C1.518 5.892.132 4.706.008 3.12A2.902 2.902 0 0 1 .013 2.612c.02-.17.176-.292.347-.273.07.009.135.04.184.09l.938.937a.825.825 0 0 0 1.167 0l.72-.711Z"/></svg>',
      blockstore:
        '<svg data-testid="icon_blockstore" viewBox="0 0 14 14" functionType="BLOCKSTORE"><path d="M1.444.455A.7.7 0 0 1 2.1 0h9.8a.7.7 0 0 1 .631.397C12.567.47 14 3.46 14 5.6a2.8 2.8 0 0 1-2.8 2.8c-.925 0-1.59-.452-2.024-.983C8.725 7.986 8.012 8.4 7 8.4c-.975 0-1.672-.384-2.125-.92A2.8 2.8 0 0 1 0 5.6C0 4.213 1.444.455 1.444.455ZM2.8 9.8a.7.7 0 0 0-1.4 0v3.5c0 .387.313.7.7.7h9.8a.7.7 0 0 0 .7-.7V9.8a.7.7 0 0 0-1.4 0v2.45a.35.35 0 0 1-.35.35h-7.7a.35.35 0 0 1-.35-.35V9.8Z"/></svg>',
      native:
        '<svg data-testid="icon_betty_logo" viewBox="0 0 14 14" functionType="NATIVE"><path fill-rule="evenodd" d="M.66 3.929A1.05 1.05 0 0 0 0 4.904v4.178c0 .43.261.815.66.975l5.954 2.47c.25.1.53.1.78 0l5.946-2.47c.399-.16.66-.546.66-.975V4.904c0-.43-.261-.815-.66-.975L7.35 1.475a1.05 1.05 0 0 0-.78 0L.66 3.929ZM4.55 4.201h2.262c.78 0 1.376.11 1.788.334.412.224.617.589.617 1.095 0 .657-.34 1.059-1.018 1.204.369.07.67.207.902.412.233.205.349.512.349.921 0 .598-.213 1.02-.638 1.265-.425.245-1.019.368-1.783.368H4.55v-.24c0-.384.309-.696.691-.696V5.399l.921-.26h-.921c-.382 0-.691-.312-.691-.697v-.241Zm3.545 3.893c0-.517-.32-.775-.962-.775h-.577v1.519h.481c.347 0 .61-.053.789-.158.179-.105.269-.3.269-.586Zm-.441-2.816c-.15-.094-.388-.141-.714-.141h-.384v1.301h.489c.555 0 .833-.226.833-.679 0-.226-.075-.387-.224-.481Z" clip-rule="evenodd"/></svg>',
    };
    const markup = iconMarkupByType[type];
    if (!markup) return null;

    if (!nextgenActionTypeIconTemplates.has(type)) {
      const wrapper = document.createElement("div");
      wrapper.innerHTML = markup;
      nextgenActionTypeIconTemplates.set(type, wrapper.firstElementChild);
    }
    const icon = nextgenActionTypeIconTemplates.get(type)?.cloneNode(true);
    if (!icon) return null;
    icon.classList.add(NEXTGEN_ACTION_TYPE_ICON_CLASS);
    icon.dataset.powerBrowserFunctionType = type;
    icon.setAttribute("aria-label", `${type} function`);
    icon.setAttribute("role", "img");
    return icon;
  }

  function ensureNextgenActionTypeIconStyles() {
    ensurePowerBrowserStyle(
      NEXTGEN_ACTION_TYPE_ICON_STYLE_ID,
      `[data-testid="function-type-icon"].hidden{display:block!important}[data-testid="function-type-icon"] svg{fill:#374151!important}svg.${NEXTGEN_ACTION_TYPE_ICON_CLASS}{display:inline-block;flex:0 0 auto;width:1rem;height:1rem;margin-left:.25rem;fill:#374151!important}.react-flow__node-yieldsAll svg.${NEXTGEN_ACTION_TYPE_ICON_CLASS}{margin-right:.375rem}`,
    );
  }

  function clearNextgenActionTypeIcons() {
    document
      .querySelectorAll(`.${NEXTGEN_ACTION_TYPE_ICON_CLASS}`)
      .forEach((icon) => icon.remove());
  }

  function getNextgenActionTypeIconMount(node) {
    const card = node.querySelector(':scope > [draggable="true"]');
    const updatedCanvasRow = Array.from(card?.children || []).find(
      (child) =>
        child instanceof Element &&
        child.querySelector('svg[aria-label$="BACKGROUND"]') &&
        child.querySelector("p"),
    );
    return (
      updatedCanvasRow ||
      node.querySelector(
        ".p-1.flex.items-center.relative.justify-between.w-full > .flex.items-center.pr-1",
      ) ||
      node.querySelector(
        ".flex.items-center.flex-row.py-1.px-0\\.5.w-full.justify-between",
      )
    );
  }

  function renderNextgenActionTypeIcons(nodes = null) {
    nodes ||= document.querySelectorAll(
      ".react-flow__node-step[data-id], .react-flow__node-yieldsAll[data-id]",
    );
    nodes.forEach((node) => {
      const id = node.getAttribute("data-id");
      const type =
        nextgenActionTypeIconsById.get(id) ||
        (node.classList.contains("react-flow__node-yieldsAll") ? "native" : null);
      const existing = node.querySelector(`.${NEXTGEN_ACTION_TYPE_ICON_CLASS}`);
      if (!type) {
        existing?.remove();
        return;
      }
      if (existing?.dataset.powerBrowserFunctionType === type) return;
      const icon = getFunctionTypeIconElement(type);
      if (!icon) return;
      if (existing) {
        existing.replaceWith(icon);
        return;
      }
      const errorIcon = node.querySelector("svg[data-testid='icon_error_triangle']");
      const actionArea =
        errorIcon?.closest("div[data-state]")?.parentElement ||
        getNextgenActionTypeIconMount(node);
      if (!actionArea) return;
      if (errorIcon) {
        actionArea.insertBefore(icon, errorIcon.closest("div[data-state]"));
      } else {
        actionArea.appendChild(icon);
      }
    });
  }

  async function fetchNextgenActionTypeIcons(actionId) {
    const identifier = currentPowerBrowserContext?.identifier;
    const csrfToken = getNextgenCsrfToken();
    if (!identifier || !csrfToken) return new Map();
    const data = await requestNextgenMetaGraphql(
      {
        operationName: "PowerBrowserActionFunctionTypes",
        variables: { input: { id: actionId } },
        query: `query PowerBrowserActionFunctionTypes($input: ActionInput!) { action(input: $input) { actionSteps { id nativeFunction { name } applicationFunction { name } blockStoreFunction { name } } } }`,
      },
      {
        identifier,
        csrfToken,
        fetchWith: (resource, options) => fetch(resource, options),
        statusMessage: (status) => `Action request failed (${status}).`,
        errorMessage: (errors) => errors[0].message,
      },
    );
    return (data?.action?.actionSteps || []).reduce((types, step) => {
      const type = step.applicationFunction
        ? "application"
        : step.blockStoreFunction
          ? "blockstore"
          : step.nativeFunction
            ? "native"
            : null;
      if (step.id && type) types.set(step.id, type);
      return types;
    }, new Map());
  }

  function scheduleNextgenActionTypeIconRender(mutations) {
    const selector =
      ".react-flow__node-step[data-id], .react-flow__node-yieldsAll[data-id]";
    for (const mutation of mutations) {
      const targetActionNode =
        mutation.target instanceof Element
          ? mutation.target.closest(selector)
          : mutation.target.parentElement?.closest(selector);
      if (targetActionNode && mutation.removedNodes.length) {
        nextgenPendingActionTypeIconNodes.add(targetActionNode);
      }
      mutation.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        if (node.matches(selector)) nextgenPendingActionTypeIconNodes.add(node);
        node
          .querySelectorAll(selector)
          .forEach((actionNode) => nextgenPendingActionTypeIconNodes.add(actionNode));
      });
    }
    if (nextgenPendingActionTypeIconNodes.size === 0) return;
    clearTimeout(nextgenActionTypeIconsTimer);
    nextgenActionTypeIconsTimer = setTimeout(() => {
      const nodes = Array.from(nextgenPendingActionTypeIconNodes);
      nextgenPendingActionTypeIconNodes.clear();
      renderNextgenActionTypeIcons(nodes);
      const hasUnmappedStep = nodes.some(
        (node) =>
          node.classList.contains("react-flow__node-step") &&
          !nextgenActionTypeIconsById.has(node.getAttribute("data-id")),
      );
      if (hasUnmappedStep) {
        nextgenActionTypeIconsRoute = "";
        void applyNextgenActionTypeIconsSetting();
      }
    }, 50);
  }

  function cleanupNextgenActionTypeIcons() {
    clearTimeout(nextgenActionTypeIconsTimer);
    nextgenActionTypeIconsObserver?.disconnect();
    nextgenActionTypeIconsObserver = null;
    nextgenActionTypeIconsById = new Map();
    nextgenActionTypeIconsRoute = "";
    nextgenActionTypeIconsRequest += 1;
    nextgenPendingActionTypeIconNodes.clear();
    clearNextgenActionTypeIcons();
    document.getElementById(NEXTGEN_ACTION_TYPE_ICON_STYLE_ID)?.remove();
  }

  async function applyNextgenActionTypeIconsSetting() {
    const actionId = getCurrentActionId();
    if (!getSettingValue("nextgenActionTypeIcons") || !actionId) {
      cleanupNextgenActionTypeIcons();
      return;
    }
    ensureNextgenActionTypeIconStyles();
    if (!nextgenActionTypeIconsObserver) {
      nextgenActionTypeIconsObserver = new MutationObserver(
        scheduleNextgenActionTypeIconRender,
      );
      nextgenActionTypeIconsObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }
    if (!currentPowerBrowserContext?.identifier) return;
    if (nextgenActionTypeIconsRoute === actionId) {
      renderNextgenActionTypeIcons();
      return;
    }
    nextgenActionTypeIconsRoute = actionId;
    const request = ++nextgenActionTypeIconsRequest;
    try {
      const types = await fetchNextgenActionTypeIcons(actionId);
      if (request !== nextgenActionTypeIconsRequest) return;
      nextgenActionTypeIconsById = types;
      renderNextgenActionTypeIcons();
    } catch (error) {
      logger.warn("Unable to load Next-gen action function types", error);
    }
  }
  const NEXTGEN_ALWAYS_SHOW_ACTION_NAME_CLASS =
    "power-browser-always-show-action-name";
  const NEXTGEN_ALWAYS_SHOW_ACTION_NAME_STYLE_ID =
    "power-browser-always-show-action-name-styles";

  function ensureNextgenAlwaysShowActionNameStyles() {
    ensurePowerBrowserStyle(
      NEXTGEN_ALWAYS_SHOW_ACTION_NAME_STYLE_ID,
      `
      html.${NEXTGEN_ALWAYS_SHOW_ACTION_NAME_CLASS} #actionCanvas :is(.react-flow__node-step, .react-flow__node-yieldsAll) p[class~="group-hover:max-h-4"] {
        max-height: 1rem !important;
        opacity: 1 !important;
        visibility: visible !important;
      }
    `,
    );
  }

  function cleanupNextgenAlwaysShowActionName() {
    document.documentElement.classList.remove(
      NEXTGEN_ALWAYS_SHOW_ACTION_NAME_CLASS,
    );
    document
      .getElementById(NEXTGEN_ALWAYS_SHOW_ACTION_NAME_STYLE_ID)
      ?.remove();
  }

  function applyNextgenAlwaysShowActionNameSetting() {
    if (!getSettingValue("nextgenAlwaysShowActionName")) {
      cleanupNextgenAlwaysShowActionName();
      return;
    }
    ensureNextgenAlwaysShowActionNameStyles();
    document.documentElement.classList.add(
      NEXTGEN_ALWAYS_SHOW_ACTION_NAME_CLASS,
    );
  }
  let nextgenSubActionAutoNameSequence = 0;
  let nextgenSubActionAutoNameLastTrigger = null;
  let nextgenSubActionAutoNamePendingSelection = null;
  let nextgenSubActionAutoNameClickListenerInstalled = false;

  function getNextgenSubActionEditorContext() {
    const match = location.pathname.match(
      /\/app\/actions\/([^/?#]+)\/steps\/([^/?#]+)/i,
    );
    return match ? { actionId: match[1], stepId: match[2] } : null;
  }

  function getNextgenSubActionDialog() {
    return (
      Array.from(document.querySelectorAll('[role="dialog"]')).find(
        (dialog) =>
          dialog.getAttribute("aria-hidden") !== "true" &&
          dialog.querySelector('button[data-test="select-variable"]'),
      ) || null
    );
  }

  function synchronizeNextgenSubActionLabel(label, stepId) {
    const dialog = getNextgenSubActionDialog();
    const heading = dialog?.querySelector("h6");
    if (heading && heading.textContent !== label) {
      heading.textContent = label;
    }

    const canvasLabel = document.querySelector(
      `.react-flow__node-step[data-id="${CSS.escape(stepId)}"] p.truncate.text-xs`,
    );
    if (canvasLabel && canvasLabel.textContent !== label) {
      canvasLabel.textContent = label;
    }
  }

  function keepNextgenSubActionLabelSynchronized(label, stepId, sequence) {
    let observer = null;
    const synchronize = () => {
      if (
        sequence !== nextgenSubActionAutoNameSequence ||
        !getSettingValue("nextgenSubActionAutoName") ||
        getNextgenSubActionEditorContext()?.stepId !== stepId
      ) {
        observer?.disconnect();
        return;
      }
      synchronizeNextgenSubActionLabel(label, stepId);
    };
    synchronize();
    observer = new MutationObserver(synchronize);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    setTimeout(() => {
      synchronize();
      observer.disconnect();
    }, 5000);
  }

  function refreshNextgenSubActionLabelState(context, label) {
    const bridge = pageWindow[NEXTGEN_RUNTIME_BRIDGE_KEY];
    for (const client of bridge?.apolloClients || []) {
      const cache = client?.cache;
      if (!cache || typeof cache.modify !== "function") continue;
      try {
        const cacheId = cache.identify?.({
          __typename: "ActionStep",
          id: context.stepId,
        });
        if (cacheId) {
          cache.modify({ id: cacheId, fields: { label: () => label } });
          cache.broadcastWatches?.();
        }
      } catch (error) {
        console.debug(
          "[Power Browser] Unable to refresh the Sub Action label in Apollo.",
          error,
        );
      }
    }

    const store = getNextgenActionReduxStore(bridge, context.actionId);
    if (!store) return;
    const action = store.getState()?.action?.action;
    const actionSteps = action?.actionSteps;
    if (!Array.isArray(actionSteps)) return;
    store.dispatch({
      type: "action/setAction",
      payload: {
        ...action,
        actionSteps: actionSteps.map((actionStep) =>
          actionStep.id === context.stepId
            ? { ...actionStep, label }
            : actionStep,
        ),
      },
    });
  }

  function getCachedNextgenActionIdByName(name) {
    const matches = Array.from(quickSwitcherActionRequestCache.values())
      .flatMap((entry) => entry?.value || [])
      .filter(
        (entry) =>
          entry?.type === "action" &&
          entry.title?.trim() === name &&
          entry.id,
      );
    return matches.length === 1 ? matches[0].id : null;
  }

  async function resolveNextgenActionIdByName(name) {
    const cachedId = getCachedNextgenActionIdByName(name);
    if (cachedId) return cachedId;
    const data = await requestNextgenActionStepGraphql(
      "PowerBrowserResolveSubAction",
      `query PowerBrowserResolveSubAction($filter: ActionFilter, $order: [ActionOrder]) {
        actions(perPage: 50, page: 1, filter: $filter, order: $order) {
          results { id name }
        }
      }`,
      {
        filter: { field: { name: { like: name } } },
        order: [{ field: "name", direction: "ASC" }],
      },
    );
    const matches = (data.actions?.results || []).filter(
      (action) => action?.name?.trim() === name && action.id,
    );
    return matches.length === 1 ? matches[0].id : null;
  }

  async function autoNameNextgenSelectedSubAction(actionName) {
    const selectedActionId = await resolveNextgenActionIdByName(actionName);
    if (!selectedActionId) {
      throw new Error(`Unable to uniquely resolve the selected action “${actionName}”.`);
    }
    const data = await requestNextgenActionStepGraphql(
      "ActionName",
      `query ActionName($input: ActionInput!) {
        action(input: $input) {
          name
          __typename
        }
      }`,
      { input: { id: selectedActionId } },
    );
    const selectedActionName = data.action?.name?.trim();
    if (!selectedActionName) return;
    return autoNameNextgenSubAction(selectedActionId, selectedActionName);
  }

  async function autoNameNextgenSubAction(
    selectedActionId,
    selectedActionName,
  ) {
    if (!getSettingValue("nextgenSubActionAutoName")) return;
    const context = getNextgenSubActionEditorContext();
    if (!context || !selectedActionId || !selectedActionName) return;
    const trigger = `${context.stepId}:${selectedActionId}:${selectedActionName}`;
    const now = Date.now();
    if (
      nextgenSubActionAutoNameLastTrigger?.key === trigger &&
      now - nextgenSubActionAutoNameLastTrigger.time < 1000
    ) {
      return;
    }
    nextgenSubActionAutoNameLastTrigger = { key: trigger, time: now };

    const sequence = ++nextgenSubActionAutoNameSequence;
    const data = await requestNextgenActionStepGraphql(
      "PowerBrowserSubActionAutoNameStep",
      `query PowerBrowserSubActionAutoNameStep($input: ActionStepInput) {
        actionStep(input: $input) {
          id
          label
          nativeFunction { name }
        }
      }`,
      { input: { id: context.stepId } },
    );
    const step = data.actionStep;
    if (
      sequence !== nextgenSubActionAutoNameSequence ||
      !getSettingValue("nextgenSubActionAutoName") ||
      getNextgenSubActionEditorContext()?.stepId !== context.stepId ||
      step?.id !== context.stepId ||
      step.nativeFunction?.name !== "subAction"
    ) {
      return;
    }

    if (step.label !== selectedActionName) {
      await requestNextgenActionStepGraphql(
        "UpdateActionStepWithSync",
        `mutation UpdateActionStepWithSync($updateInput: UpdateActionStepInput!, $toggleSyncInput: ToggleSyncActionStepWithPageComponentInput) {
          updateActionStep(input: $updateInput) {
            __typename
            id
            actionStepPaths {
              __typename
              id
            }
          }
          toggleSyncActionStepWithPageComponent(input: $toggleSyncInput)
        }`,
        {
          updateInput: { id: context.stepId, label: selectedActionName },
          toggleSyncInput: null,
        },
      );
    }
    refreshNextgenSubActionLabelState(context, selectedActionName);
    // Keep the visible labels stable while Betty Blocks processes its own
    // asynchronous renders after the Apollo and Redux state refreshes.
    keepNextgenSubActionLabelSynchronized(
      selectedActionName,
      context.stepId,
      sequence,
    );
  }

  function commitNextgenSubActionAutoNameSelection() {
    const selection = nextgenSubActionAutoNamePendingSelection;
    nextgenSubActionAutoNamePendingSelection = null;
    const context = getNextgenSubActionEditorContext();
    if (
      !selection ||
      !context ||
      selection.stepId !== context.stepId ||
      Date.now() - selection.capturedAt > 30000
    ) {
      return;
    }
    queueMicrotask(() => {
      void autoNameNextgenSelectedSubAction(selection.name).catch((error) =>
        console.error(
          "[Power Browser] Unable to name the selected Sub Action step.",
          error,
        ),
      );
    });
  }

  function handleNextgenSubActionAutoNameClick(event) {
    if (!getSettingValue("nextgenSubActionAutoName")) return;
    const control = event.target.closest?.('button, [role="button"]');
    if (!control) return;
    if (control.querySelector('svg[aria-label="Action"]')) {
      const context = getNextgenSubActionEditorContext();
      const name = control.textContent?.trim();
      nextgenSubActionAutoNamePendingSelection =
        context && name
          ? { name, stepId: context.stepId, capturedAt: Date.now() }
          : null;
      if (event.detail >= 2) {
        commitNextgenSubActionAutoNameSelection();
      }
      return;
    }
    if (control.textContent?.trim() !== "Select") return;
    commitNextgenSubActionAutoNameSelection();
  }

  function cleanupNextgenSubActionAutoName() {
    nextgenSubActionAutoNameSequence += 1;
    nextgenSubActionAutoNameLastTrigger = null;
    nextgenSubActionAutoNamePendingSelection = null;
    if (nextgenSubActionAutoNameClickListenerInstalled) {
      document.removeEventListener(
        "click",
        handleNextgenSubActionAutoNameClick,
        true,
      );
      nextgenSubActionAutoNameClickListenerInstalled = false;
    }
  }

  function applyNextgenSubActionAutoNameSetting() {
    if (!getSettingValue("nextgenSubActionAutoName")) {
      cleanupNextgenSubActionAutoName();
      return;
    }
    if (!nextgenSubActionAutoNameClickListenerInstalled) {
      document.addEventListener(
        "click",
        handleNextgenSubActionAutoNameClick,
        true,
      );
      nextgenSubActionAutoNameClickListenerInstalled = true;
    }
  }
  const NEXTGEN_DUPLICATE_STEP_BUTTON_TEST_ID =
    "power-browser-duplicate-step";
  const NEXTGEN_UPDATE_STEP_BUTTON_TEST_ID = "power-browser-update-step";
  const NEXTGEN_UPDATE_STEP_STYLE_ID = "power-browser-update-step-styles";
  const NEXTGEN_ACTION_STEP_UPDATE_NOTICE =
    "There is a new version available for this step";
  const NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS =
    "power-browser-action-step-quick-actions";
  const NEXTGEN_ACTION_STEP_QUICK_ACTIONS_STYLE_ID =
    "power-browser-action-step-quick-actions-style";
  const NEXTGEN_ACTION_STEP_EDGE_PASTE_CLASS =
    "power-browser-action-step-edge-paste";
  const NEXTGEN_ACTION_STEP_EDGE_PASTE_ACTIVE_CLASS =
    "power-browser-action-step-edge-paste-shortcut-active";
  const NEXTGEN_ACTION_STEP_CLIPBOARD_KEY =
    "powerBrowserNextgenActionStepClipboardV1";
  const NEXTGEN_RESERVED_ACTION_STEP_IDS = new Set(["start", "finish"]);
  let nextgenActionStepClipboard = GM_getValue(
    NEXTGEN_ACTION_STEP_CLIPBOARD_KEY,
    null,
  );
  const nextgenPasteFunctionMatchCache = new Map();
  const nextgenAnimatedEdgePasteKeys = new Set();
  let nextgenEdgePasteClipboardKey = "";
  let nextgenActionStepPasteShortcutInstalled = false;
  let nextgenActionStepPasteShortcutActive = false;
  let nextgenScopeMenuDocumentListenerInstalled = false;
  let nextgenActionScopeHooksInstalled = false;
  let nextgenScopeMenuCheckSequence = 0;
  let nextgenActionScopeRevision = 0;
  const nextgenScopeActionCache = new Map();
  const nextgenScopeActionFetches = new Map();
  const nextgenPendingActionStepNodes = new Set();
  let nextgenActionStepEnhancementFrame = 0;
  let nextgenActionStepDrawerRefreshPending = false;
  let nextgenActionStepEdgeRefreshPending = false;
  let nextgenActionStepMenuCleanupPending = false;
  let nextgenActionStepDeleteDialogState = null;
  let nextgenActionStepUpdateDialogState = null;
  const nextgenActionScopeMutationHook = {
    after: invalidateNextgenActionScopeData,
  };
  const nextgenActionScopeGraphqlResponseHook = ({ payload }) => {
    const query = String(payload?.query || "");
    if (
      /\b(?:createActionStep|updateActionStep|deleteActionStep|moveActionSteps)\s*\(/.test(
        query,
      )
    ) {
      invalidateNextgenActionScopeData();
    }
  };
  GM_addValueChangeListener(
    NEXTGEN_ACTION_STEP_CLIPBOARD_KEY,
    (_key, _oldValue, newValue) => {
      nextgenActionStepClipboard = newValue || null;
      nextgenPasteFunctionMatchCache.clear();
      void installNextgenActionStepEdgePasteButtons();
    },
  );
  const NEXTGEN_ACTION_CANVAS_QUERY = `query Action($input: ActionInput!) {
    action(input: $input) {
      id name description runtime hasInheritedAuthProfile folderId
      folder { id name type authenticationProfileId }
      options { authenticationProfile isBackground isScheduled scheduleCron debugLogging switchedToWasm }
      canSwitchToJavascript public draft
      actionStepPaths { __typename id label index actionStepId isElse options }
      actionSteps {
        __typename id parentId index isSyncedWithPagesComponent label actionStepPathId functionOptions draft
        nativeFunction { __typename id label description icon { name color } category yields name options paths version runtime }
        applicationFunction { __typename id label description icon { name color } category yields name options paths version runtime }
        blockStoreFunction { __typename id label description icon { name color } category yields name options paths version releasedBlockContentId runtime }
      }
      actionReferences { referenceId referenceType }
      permissions { id permissionType roleId value }
    }
  }`;

  function getNextgenEditedActionStepContext() {
    const match = location.pathname.match(
      /\/app\/actions\/([^/?#]+)\/steps\/([^/?#]+)/i,
    );
    return match && !NEXTGEN_RESERVED_ACTION_STEP_IDS.has(match[2].toLowerCase())
      ? { actionId: match[1], stepId: match[2] }
      : null;
  }

  function createPowerBrowserUuid() {
    return crypto.randomUUID().replaceAll("-", "");
  }

  async function fetchNextgenActionCanvas(actionId) {
    const data = await requestNextgenActionStepGraphql(
      "Action",
      NEXTGEN_ACTION_CANVAS_QUERY,
      { input: { id: actionId } },
    );
    return data.action || null;
  }

  /**
   * Returns the moves that close the gap a deleted step leaves among its
   * siblings: every sibling after it goes one index down. Siblings share
   * their parent step and their path.
   *
   * @param {Array<{id: string, index: number, parentId?: string|null, actionStepPathId?: string|null}>} actionSteps
   *   the positions from before the step was deleted
   * @param {string} stepId
   * @returns {Array<{id: string, index: number, parentId: string|null, actionStepPathId: string|null}>}
   */
  function getNextgenActionStepGapMoves(actionSteps, stepId) {
    const deleted = actionSteps.find((step) => step.id === stepId);
    if (!deleted) return [];
    const parentId = deleted.parentId || null;
    const actionStepPathId = deleted.actionStepPathId || null;
    return actionSteps
      .filter(
        (step) =>
          step.id !== stepId &&
          (step.parentId || null) === parentId &&
          (step.actionStepPathId || null) === actionStepPathId &&
          Number(step.index) > Number(deleted.index),
      )
      .map((step) => ({
        id: step.id,
        index: Number(step.index) - 1,
        parentId,
        actionStepPathId,
      }));
  }

  /**
   * Deletes a step with the steps and paths under it.
   *
   * With an action id, the siblings after the step then move one index down,
   * so the indexes stay without a gap. Undo puts a step back by its index,
   * and a gap would put it one place too far. A failure to move them is only
   * logged: the step is deleted either way, and the order stays right.
   *
   * @param {string} stepId
   * @param {string|null} [actionId] omit when every sibling goes as well
   * @returns {Promise<object>}
   */
  async function deleteNextgenActionStepById(stepId, actionId = null) {
    let gapMoves = [];
    if (actionId) {
      try {
        const positions = await fetchNextgenActionStepForDuplication(
          actionId,
          null,
        );
        gapMoves = getNextgenActionStepGapMoves(
          positions.action?.actionSteps || [],
          stepId,
        );
      } catch (error) {
        console.warn(
          "[Power Browser] Unable to read the sibling indexes before deleting an action step.",
          error,
        );
      }
    }
    const result = await requestNextgenActionStepGraphql(
      "DeleteActionStep",
      `mutation DeleteActionStep($deleteActionStepInput: DeleteActionStepInput, $moveActionStepsInput: [MoveActionStepsInput]) {
          deleteActionStep(input: $deleteActionStepInput)
          moveActionSteps(input: $moveActionStepsInput)
        }`,
      {
        deleteActionStepInput: { id: stepId },
        moveActionStepsInput: [],
      },
    );
    if (gapMoves.length) {
      try {
        await requestNextgenActionStepGraphql(
          "PowerBrowserCloseActionStepGap",
          `mutation PowerBrowserCloseActionStepGap($input: [MoveActionStepsInput]) {
            moveActionSteps(input: $input)
          }`,
          { input: gapMoves },
        );
      } catch (error) {
        console.warn(
          "[Power Browser] The action step was deleted, but its sibling indexes could not be closed up.",
          error,
        );
      }
    }
    return result;
  }

  async function listNextgenActionFunctions(operationName) {
    const data = await requestNextgenActionStepGraphql(
      operationName,
      `query ${operationName}($filter: ListActionFunctionFilter) {
        listActionFunctions(filter: $filter) {
          results { id name type version }
        }
      }`,
      {},
    );
    return data.listActionFunctions?.results || [];
  }

  function getNextgenActionRuntimeBridge() {
    return pageWindow[NEXTGEN_RUNTIME_BRIDGE_KEY] || null;
  }

  function isNextgenActionReduxStore(store) {
    try {
      return (
        typeof store?.dispatch === "function" &&
        typeof store?.getState === "function" &&
        "action" in (store.getState() || {})
      );
    } catch {
      return false;
    }
  }

  /**
   * Finds the Redux store of the action canvas that is on the page now.
   *
   * The runtime bridge collects stores as React creates their provider, but
   * the canvas can mount its provider where that hook does not see it. Every
   * element React renders points at its fiber, and the provider is an
   * ancestor of the canvas, so the store is a short walk up from there.
   *
   * @returns {object|null}
   */
  function findNextgenActionCanvasReduxStore() {
    const canvas = pageWindow.document?.querySelector?.(".react-flow");
    if (!canvas) return null;
    // Firefox hides what the page put on an element behind wrappedJSObject.
    const element = canvas.wrappedJSObject || canvas;
    const fiberKey = Object.keys(element).find((key) =>
      key.startsWith("__reactFiber$"),
    );
    let fiber = fiberKey ? element[fiberKey] : null;
    for (let depth = 0; fiber && depth < 1000; depth += 1) {
      const props = fiber.memoizedProps;
      // The provider takes the store as a prop and hands it down in a
      // context value.
      const store = [props?.store, props?.value?.store].find(
        isNextgenActionReduxStore,
      );
      if (store) return store;
      fiber = fiber.return;
    }
    return null;
  }

  /**
   * Returns every action-canvas store the bridge knows, the one on the page
   * now first.
   *
   * @param {object|null} bridge
   * @returns {object[]}
   */
  function getNextgenActionReduxStores(bridge) {
    const known = bridge?.reduxStores || [];
    let live = null;
    try {
      live = findNextgenActionCanvasReduxStore();
    } catch (error) {
      console.debug(
        "[Power Browser] Unable to look up the action-canvas store on the page.",
        error,
      );
    }
    if (!live) return known;
    if (bridge && !known.includes(live)) {
      bridge.reduxStores = [...known, live];
    }
    return [live, ...known.filter((store) => store !== live)];
  }

  /**
   * Returns the store that holds the given action. The store on the page
   * goes first: one the bridge collected earlier can belong to a canvas
   * that has since been replaced.
   *
   * @param {object|null} bridge
   * @param {string} actionId
   * @returns {object|null}
   */
  function getNextgenActionReduxStore(bridge, actionId) {
    return (
      getNextgenActionReduxStores(bridge).find((store) => {
        try {
          return store.getState()?.action?.action?.id === actionId;
        } catch {
          return false;
        }
      }) || null
    );
  }

  /**
   * Returns the refreshed action as the canvas store should hold it.
   *
   * The canvas keeps fields that the Action query here does not ask for,
   * such as its triggers, and stops rendering when they go missing. So every
   * field of the current state that the refreshed action leaves out stays,
   * also one level down, as in the action's options.
   *
   * @param {object|null|undefined} previousAction the action in the store
   * @param {object} action the refreshed action
   * @returns {object}
   */
  function mergeNextgenActionCanvasState(previousAction, action) {
    const isRecord = (value) =>
      Boolean(value) && typeof value === "object" && !Array.isArray(value);
    if (!isRecord(previousAction) || previousAction.id !== action.id) {
      return action;
    }
    const merged = { ...previousAction, ...action };
    for (const [key, value] of Object.entries(action)) {
      if (isRecord(value) && isRecord(previousAction[key])) {
        merged[key] = { ...previousAction[key], ...value };
      }
    }
    return merged;
  }

  function waitForNextgenActionCanvasStep(
    stepId,
    shouldExist = true,
    timeout = 5000,
  ) {
    const matchesExpectedState = () =>
      Boolean(document.querySelector(`.react-flow__node[data-id="${stepId}"]`)) ===
      shouldExist;
    if (matchesExpectedState()) {
      return Promise.resolve(true);
    }
    return new Promise((resolve) => {
      const observer = new MutationObserver(() => {
        if (matchesExpectedState()) {
          observer.disconnect();
          clearTimeout(timer);
          resolve(true);
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
      const timer = setTimeout(() => {
        observer.disconnect();
        resolve(false);
      }, timeout);
    });
  }

  function getNextgenGraphqlSelectionFieldNames(
    document,
    selectionSet,
    visitedFragments = new Set(),
  ) {
    const fieldNames = new Set();
    for (const selection of selectionSet?.selections || []) {
      if (selection.kind === "Field") {
        fieldNames.add(selection.name?.value);
        for (const nestedName of getNextgenGraphqlSelectionFieldNames(
          document,
          selection.selectionSet,
          visitedFragments,
        )) {
          fieldNames.add(nestedName);
        }
        continue;
      }
      if (selection.kind === "InlineFragment") {
        for (const nestedName of getNextgenGraphqlSelectionFieldNames(
          document,
          selection.selectionSet,
          visitedFragments,
        )) {
          fieldNames.add(nestedName);
        }
        continue;
      }
      if (selection.kind !== "FragmentSpread") continue;
      const fragmentName = selection.name?.value;
      if (!fragmentName || visitedFragments.has(fragmentName)) continue;
      visitedFragments.add(fragmentName);
      const fragment = document?.definitions?.find(
        (definition) =>
          definition.kind === "FragmentDefinition" &&
          definition.name?.value === fragmentName,
      );
      for (const nestedName of getNextgenGraphqlSelectionFieldNames(
        document,
        fragment?.selectionSet,
        visitedFragments,
      )) {
        fieldNames.add(nestedName);
      }
    }
    return fieldNames;
  }

  function isNextgenActionCanvasObservableQuery(observableQuery, actionId) {
    const document = observableQuery?.options?.query;
    const operation = document?.definitions?.find(
      (definition) =>
        definition.kind === "OperationDefinition" &&
        definition.operation === "query" &&
        definition.name?.value === "Action",
    );
    const actionSelection = operation?.selectionSet?.selections?.find(
      (selection) =>
        selection.kind === "Field" && selection.name?.value === "action",
    );
    if (!actionSelection) return false;
    const fieldNames = getNextgenGraphqlSelectionFieldNames(
      document,
      actionSelection.selectionSet,
    );
    if (!fieldNames.has("actionSteps") || !fieldNames.has("actionStepPaths")) {
      return false;
    }
    const currentActionId = observableQuery.getCurrentResult?.()?.data?.action?.id;
    const inputActionId = observableQuery.options?.variables?.input?.id;
    return !currentActionId && !inputActionId
      ? true
      : currentActionId === actionId || inputActionId === actionId;
  }

  async function refetchNextgenActionCanvasApolloQueries(clients, actionId) {
    let refetchedCount = 0;
    for (const client of clients) {
      if (typeof client?.getObservableQueries !== "function") continue;
      let observableQueries = [];
      try {
        observableQueries = Array.from(
          client.getObservableQueries("active")?.values?.() || [],
        );
      } catch (error) {
        console.debug(
          "[Power Browser] Unable to inspect active Apollo queries for the action canvas.",
          error,
        );
        continue;
      }
      for (const observableQuery of observableQueries) {
        if (!isNextgenActionCanvasObservableQuery(observableQuery, actionId)) {
          continue;
        }
        try {
          await observableQuery.refetch();
          refetchedCount += 1;
        } catch (error) {
          console.debug(
            "[Power Browser] Action canvas Apollo query refetch skipped.",
            error,
          );
        }
      }
    }
    return refetchedCount;
  }

  /**
   * Reloads the action into the canvas after a change and checks the result.
   *
   * @param {string} actionId
   * @param {string} stepId the step that the mode is about
   * @param {"added"|"removed"|"replaced"} [mode] "added": the step is new and
   *   every step that was on the canvas is still there. "replaced": the step
   *   is there, and other steps may have gone, as after loading a saved
   *   version. Any other mode: the step is gone.
   * @param {boolean} [closeDrawer] close the step drawer through its Cancel
   * @returns {Promise<void>}
   */
  async function refreshNextgenActionCanvas(
    actionId,
    stepId,
    mode = "added",
    closeDrawer = true,
  ) {
    const expectsStep = mode === "added" || mode === "replaced";
    const bridge = getNextgenActionRuntimeBridge();
    const clients = bridge?.apolloClients || [];
    const store = getNextgenActionReduxStore(bridge, actionId);
    if (!store) {
      throw new Error("The action-canvas Redux store was not found.");
    }
    const previousAction = store.getState()?.action?.action;
    const previousActionStepIds = new Set(
      (previousAction?.actionSteps || []).map((step) => step.id),
    );
    console.info("[Power Browser] Apollo client found.", {
      found: clients.length > 0,
      clientCount: clients.length,
    });

    // Both read the action as it is after the change, so they can run side
    // by side. The store is only written once both are in.
    const [refetchedCount, action] = await Promise.all([
      refetchNextgenActionCanvasApolloQueries(clients, actionId),
      fetchNextgenActionCanvas(actionId),
    ]);
    if (action?.id !== actionId || !Array.isArray(action.actionSteps)) {
      throw new Error("The full Action query returned an invalid canvas payload.");
    }
    const containsStep = action?.actionSteps?.some((step) => step.id === stepId);
    if (expectsStep ? !containsStep : containsStep) {
      throw new Error(
        mode === "added"
          ? "The refreshed Action query did not return the duplicated step."
          : mode === "replaced"
            ? "The refreshed Action query did not return the restored step."
            : "The refreshed Action query still returned the deleted step.",
      );
    }
    if (mode === "added") {
      const refreshedActionStepIds = new Set(
        action.actionSteps.map((step) => step.id),
      );
      const missingExistingStepIds = Array.from(previousActionStepIds).filter(
        (existingStepId) => !refreshedActionStepIds.has(existingStepId),
      );
      if (missingExistingStepIds.length) {
        throw new Error(
          `The full Action query omitted ${missingExistingStepIds.length} existing canvas step${missingExistingStepIds.length === 1 ? "" : "s"}; the canvas state was not replaced.`,
        );
      }
    }
    // Read the state again: the requests above took a while, and the fields
    // to keep are the ones the canvas has now.
    const currentAction = store.getState()?.action?.action;
    if (currentAction && currentAction.id !== actionId) {
      throw new Error(
        "The canvas shows another action now; its state was not replaced.",
      );
    }
    store.dispatch({
      type: "action/setAction",
      payload: mergeNextgenActionCanvasState(currentAction, action),
    });
    console.info("[Power Browser] Action canvas query refreshed and state updated.", {
      operationName: "Action",
      apolloRefetched: refetchedCount > 0,
      apolloRefetchedQueryCount: refetchedCount,
      previousActionStepCount: previousAction?.actionSteps?.length ?? null,
      refreshedActionStepCount: action?.actionSteps?.length ?? null,
      actionStepsField: "action.actionSteps",
      actionStepPathsField: "action.actionStepPaths",
    });

    if (closeDrawer) {
      const cancel = document.querySelector(
        '[role="dialog"] button[data-test="cancel-step"]',
      );
      if (cancel) {
        cancel.click();
      } else {
        throw new Error("The native Cancel action for the step drawer was not found.");
      }
    }
    const rendered = await waitForNextgenActionCanvasStep(stepId, expectsStep);
    console.info("[Power Browser] Action canvas node state verified.", {
      stepId,
      mode,
      rendered,
    });
    if (!rendered) {
      throw new Error(
        mode === "added"
          ? "The duplicated step was updated in state but did not render in time."
          : mode === "replaced"
            ? "The restored step was updated in state but did not render in time."
            : "The deleted step was updated in state but remained rendered.",
      );
    }
  }

  async function fetchNextgenActionStepForDuplication(actionId, stepId) {
    if (!stepId) {
      return requestNextgenActionStepGraphql(
        "PowerBrowserEmptyActionStepPlacement",
        `query PowerBrowserEmptyActionStepPlacement($actionInput: ActionInput!) {
          action(input: $actionInput) {
            actionSteps { id index parentId actionStepPathId }
            actionStepPaths { id actionStepId }
          }
        }`,
        { actionInput: { id: actionId } },
      );
    }
    return requestNextgenActionStepGraphql(
      "PowerBrowserDuplicateActionStepSource",
      `query PowerBrowserDuplicateActionStepSource($actionInput: ActionInput!, $stepInput: ActionStepInput, $variablesInput: ActionStepVariablesInput) {
        action(input: $actionInput) {
          actionSteps { id index parentId actionStepPathId }
          actionStepPaths { id actionStepId }
        }
        actionStep(input: $stepInput) {
          id label functionOptions draft isSyncedWithPagesComponent
          actionStepPaths { id index isElse label options actionStepId }
          nativeFunction { id name version options }
          applicationFunction { id name version options }
          blockStoreFunction { id name version options }
        }
        actionStepVariables(input: $variablesInput) {
          results { id actionId actionStepId name scope kind options hideFromLogs }
        }
      }`,
      {
        actionInput: { id: actionId },
        stepInput: { id: stepId },
        variablesInput: { id: stepId },
      },
    );
  }

  function replaceNextgenActionStepValueIds(value, replacements) {
    if (typeof value === "string") return replacements.get(value) || value;
    if (Array.isArray(value)) {
      return value.map((item) =>
        replaceNextgenActionStepValueIds(item, replacements),
      );
    }
    if (!value || typeof value !== "object") return value;
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        replaceNextgenActionStepValueIds(item, replacements),
      ]),
    );
  }

  function hasNextgenActionStepValueId(value, ids) {
    if (typeof value === "string") return ids.has(value);
    if (Array.isArray(value)) {
      return value.some((item) => hasNextgenActionStepValueId(item, ids));
    }
    return Boolean(
      value &&
        typeof value === "object" &&
        Object.values(value).some((item) =>
          hasNextgenActionStepValueId(item, ids),
        ),
    );
  }

  function getNextgenActionStepFunctionDescriptor(step) {
    if (step?.nativeFunction) {
      return { type: "NATIVE", value: step.nativeFunction };
    }
    if (step?.applicationFunction) {
      return { type: "APPLICATION", value: step.applicationFunction };
    }
    if (step?.blockStoreFunction) {
      return { type: "BLOCKSTORE", value: step.blockStoreFunction };
    }
    return null;
  }

  const NEXTGEN_ACTION_FUNCTION_ID_KEYS = {
    NATIVE: "nativeFunctionId",
    APPLICATION: "applicationFunctionId",
    BLOCKSTORE: "blockStoreFunctionId",
  };

  function toNextgenActionStepPathInput(path, options, id = path.id) {
    return {
      id,
      index: path.index,
      isElse: Boolean(path.isElse),
      label: path.label,
      options,
    };
  }

  function clearNextgenCreateOnlyFunctionOptions(
    functionOptions,
    options,
    localVariableIds,
  ) {
    (options || [])
      .filter(
        (option) =>
          option?.meta?.output ||
          hasNextgenActionStepValueId(
            functionOptions[option.name],
            localVariableIds,
          ),
      )
      .forEach((option) => {
        functionOptions[option.name] = null;
      });
    return functionOptions;
  }

  async function createNextgenLocalActionVariable(
    operationName,
    actionId,
    actionStepId,
    variable,
    options,
  ) {
    const data = await requestNextgenActionStepGraphql(
      operationName,
      `mutation ${operationName}($input: CreateActionVariableInput) {
          createActionVariable(input: $input) { id }
        }`,
      {
        input: {
          name: variable.name,
          kind: variable.kind,
          scope: "LOCAL",
          actionId,
          hideFromLogs: Boolean(variable.hideFromLogs),
          actionStepId,
          options,
        },
      },
    );
    return data.createActionVariable?.id;
  }

  async function getNextgenSourceActionStepVariables(source) {
    const savedVariables = (source.actionStepVariables?.results || []).filter(
      (variable) => variable.actionStepId === source.actionStep.id,
    );
    const actionFunction = getNextgenActionStepFunctionDescriptor(
      source.actionStep,
    )?.value;
    const outputOptions = (actionFunction?.options || []).filter(
      (option) => option?.meta?.output,
    );
    for (const option of outputOptions) {
      const outputVariableId =
        source.actionStep.functionOptions?.[option.name]?.value;
      if (
        !outputVariableId ||
        savedVariables.some((variable) => variable.id === outputVariableId)
      ) {
        continue;
      }
      const data = await requestNextgenActionStepGraphql(
        "PowerBrowserDuplicateActionVariable",
        `query PowerBrowserDuplicateActionVariable($input: ActionVariableInput) {
          actionVariable(input: $input) {
            id actionId actionStepId name scope kind options hideFromLogs
          }
        }`,
        { input: { id: outputVariableId } },
      );
      const outputVariable = data.actionVariable;
      if (
        outputVariable?.id &&
        outputVariable.actionStepId === source.actionStep.id
      ) {
        savedVariables.push(outputVariable);
      }
    }
    return savedVariables;
  }

  async function getNextgenDuplicateVariables(
    source,
    actionId,
    newStepId,
    replacements,
  ) {
    const savedVariables = await getNextgenSourceActionStepVariables(source);
    const step = source.actionStep;
    const actionFunction = getNextgenActionStepFunctionDescriptor(step)?.value;
    const outputOptions = (actionFunction?.options || []).filter(
      (option) => option?.meta?.output,
    );
    const localVariables = savedVariables.filter(
      (variable) => variable.scope === "LOCAL",
    );
    const variables = savedVariables
      .filter((variable) => variable.scope !== "LOCAL")
      .map((variable) => {
      const id = createPowerBrowserUuid();
      replacements.set(variable.id, id);
      return {
        actionId,
        actionStepId: newStepId,
        name:
          variable.scope === "OUTPUT" || variable.scope === "YIELDED"
            ? `${variable.name}_duplicate`
            : variable.name,
        delete: false,
        id,
        kind: variable.kind,
        scope: variable.scope,
        options: serializeNextgenActionStepValue(variable.options),
        };
      });

    const outputInputs = Array.from(
      document.querySelectorAll(
        '[role="dialog"] input[data-testid="step-output"]',
      ),
    );
    const savedOutputVariables = savedVariables.filter(
      (variable) => variable.scope === "OUTPUT",
    );
    outputOptions.forEach((option, index) => {
      const oldId = step.functionOptions?.[option.name]?.value;
      if (!oldId || replacements.has(oldId)) return;
      const savedOutputId = savedOutputVariables[index]?.id;
      if (savedOutputId && replacements.has(savedOutputId)) {
        replacements.set(oldId, replacements.get(savedOutputId));
        return;
      }
      const id = createPowerBrowserUuid();
      replacements.set(oldId, id);
      const output = option.meta.output;
      const modelOption = output.model
        ? step.functionOptions?.[output.model]
        : null;
      const sourceOption = output.source
        ? step.functionOptions?.[output.source]
        : null;
      const sourceVariableId = sourceOption?.value?.find?.(
        (item) => item?.type === "Variable",
      )?.value;
      const sourceVariable = savedVariables.find(
        (variable) => variable.id === sourceVariableId,
      );
      const inheritedKind = sourceVariable?.kind === "COLLECTION"
        ? output.toSingleItem
          ? "RECORD"
          : "COLLECTION"
        : sourceVariable?.kind;
      const kindByOutputType = {
        BOOLEAN: "BOOLEAN",
        NUMBER: "INTEGER",
        TEXT: "STRING",
      };
      const outputType = String(output.type || "OBJECT").toUpperCase();
      const sourceOptions =
        typeof sourceVariable?.options === "string"
          ? JSON.parse(sourceVariable.options || "{}")
          : sourceVariable?.options || {};
      const outputVariableOptions = modelOption?.value
        ? { model: modelOption.value }
        : sourceOptions.model
          ? { model: sourceOptions.model }
          : {};
      variables.push({
        actionId,
        actionStepId: newStepId,
        name: `${outputInputs[index]?.value || option.name}_duplicate`,
        delete: false,
        id,
        kind:
          outputType === "INHERIT"
            ? inheritedKind || "OBJECT"
            : kindByOutputType[outputType] || outputType,
        scope: output.scoped ? "YIELDED" : "OUTPUT",
        options: JSON.stringify(outputVariableOptions),
      });
    });
    return { localVariables, variables };
  }

  function getNextgenDuplicatePlacement(
    actionSteps,
    sourceStepId,
    newStepId,
    placementPosition = "after",
    actionStepPaths = [],
  ) {
    const placement =
      placementPosition && typeof placementPosition === "object"
        ? placementPosition
        : { position: placementPosition };
    if (placement.position === "empty") {
      if (actionSteps.length) {
        throw new Error("The destination action is no longer empty.");
      }
      const duplicate = {
        id: newStepId,
        index: 1,
        parentId: null,
        actionStepPathId: null,
      };
      return { duplicate, moveActionStepInput: [duplicate] };
    }
    if (placement.position === "path-empty") {
      const pathOwnerId = placement.pathOwnerId || null;
      const actionStepPathId = placement.actionStepPathId || null;
      const ownsPath = actionStepPaths.some(
        (path) =>
          path.id === actionStepPathId && path.actionStepId === pathOwnerId,
      );
      if (!pathOwnerId || !actionStepPathId || !ownsPath) {
        throw new Error("The destination action path could not be resolved.");
      }
      if (
        actionSteps.some(
          (step) =>
            (step.parentId || null) === null &&
            (step.actionStepPathId || null) === actionStepPathId,
        )
      ) {
        throw new Error("The destination action path is no longer empty.");
      }
      const duplicate = {
        id: newStepId,
        index: 1,
        parentId: null,
        actionStepPathId,
      };
      return { duplicate, moveActionStepInput: [duplicate] };
    }
    if (placement.position === "scope-empty") {
      const parentId = placement.parentId || null;
      if (!parentId || !actionSteps.some((step) => step.id === parentId)) {
        throw new Error("The destination action scope could not be resolved.");
      }
      if (
        actionSteps.some(
          (step) =>
            (step.parentId || null) === parentId &&
            (step.actionStepPathId || null) === null,
        )
      ) {
        throw new Error("The destination action scope is no longer empty.");
      }
      const duplicate = {
        id: newStepId,
        index: 1,
        parentId,
        actionStepPathId: null,
      };
      return { duplicate, moveActionStepInput: [duplicate] };
    }
    const source = actionSteps.find((step) => step.id === sourceStepId);
    if (!source) throw new Error("The source step position could not be found.");
    const duplicateTemplate = {
      id: newStepId,
      parentId: source.parentId || null,
      actionStepPathId: source.actionStepPathId || null,
    };
    const orderedSiblings = actionSteps
      .filter(
        (step) =>
          (step.parentId || null) === duplicateTemplate.parentId &&
          (step.actionStepPathId || null) === duplicateTemplate.actionStepPathId,
      )
      .sort((left, right) => Number(left.index) - Number(right.index));
    const sourcePosition = orderedSiblings.findIndex(
      (step) => step.id === sourceStepId,
    );
    if (sourcePosition < 0) {
      throw new Error("The source step was not found among its siblings.");
    }
    orderedSiblings.splice(
      sourcePosition + (placement.position === "before" ? 0 : 1),
      0,
      duplicateTemplate,
    );
    const moveActionStepInput = orderedSiblings.map((step, index) => ({
      id: step.id,
      index: index + 1,
      parentId: step.parentId || null,
      actionStepPathId: step.actionStepPathId || null,
    }));
    const duplicate = moveActionStepInput.find((step) => step.id === newStepId);
    return { duplicate, moveActionStepInput };
  }

  function isValidNextgenActionStepClipboard(clipboard) {
    if (!clipboard?.sourceStepId) return false;
    if (clipboard.schemaVersion === 1) {
      return Boolean(
        clipboard.actionStep?.id &&
          clipboard.actionFunction?.type &&
          clipboard.actionFunction?.name &&
          clipboard.actionFunction?.version,
      );
    }
    return Boolean(
      clipboard.schemaVersion === 2 &&
        clipboard.kind === "scope" &&
        Array.isArray(clipboard.snapshots) &&
        clipboard.snapshots.length > 1 &&
        clipboard.snapshots.some(
          (snapshot) => snapshot?.actionStep?.id === clipboard.sourceStepId,
        ) &&
        Array.isArray(clipboard.actionFunctions) &&
        clipboard.actionFunctions.length,
    );
  }

  function getNextgenActionFunctionSignature(actionFunction) {
    return [
      actionFunction?.type,
      actionFunction?.name,
      actionFunction?.version,
    ].join(":");
  }

  function getNextgenClipboardActionFunctions(clipboard) {
    if (!isValidNextgenActionStepClipboard(clipboard)) return [];
    return clipboard.schemaVersion === 2
      ? clipboard.actionFunctions
      : [clipboard.actionFunction];
  }

  function getNextgenActionStepClipboardSignature(clipboard) {
    return isValidNextgenActionStepClipboard(clipboard)
      ? getNextgenClipboardActionFunctions(clipboard)
          .map(getNextgenActionFunctionSignature)
          .sort()
          .join("|")
      : "empty";
  }

  async function resolveNextgenPasteActionFunctions(clipboard) {
    if (!isValidNextgenActionStepClipboard(clipboard)) return null;
    const applicationIdentifier = currentPowerBrowserContext?.identifier;
    if (!applicationIdentifier) return null;
    const cacheKey = `${applicationIdentifier}:${getNextgenActionStepClipboardSignature(clipboard)}`;
    if (!nextgenPasteFunctionMatchCache.has(cacheKey)) {
      const lookup = listNextgenActionFunctions("ListActionFunctions")
        .then((available) => {
          const matches = new Map();
          for (const requested of getNextgenClipboardActionFunctions(clipboard)) {
            const match = available.find(
              (actionFunction) =>
                actionFunction.type === requested.type &&
                actionFunction.name === requested.name &&
                String(actionFunction.version) === String(requested.version),
            );
            if (!match) return null;
            matches.set(getNextgenActionFunctionSignature(requested), match);
          }
          return matches;
        })
        .catch((error) => {
          nextgenPasteFunctionMatchCache.delete(cacheKey);
          throw error;
        });
      nextgenPasteFunctionMatchCache.set(cacheKey, lookup);
    }
    return nextgenPasteFunctionMatchCache.get(cacheKey);
  }

  async function resolveNextgenPasteActionFunction(clipboard) {
    const matches = await resolveNextgenPasteActionFunctions(clipboard);
    return matches?.get(
      getNextgenActionFunctionSignature(clipboard?.actionFunction),
    );
  }

  async function updateNextgenPasteButtonAvailability(button) {
    if (!button?.isConnected) return;
    const clipboard = nextgenActionStepClipboard;
    const signature = getNextgenActionStepClipboardSignature(clipboard);
    button.dataset.clipboardSignature = signature;
    button.disabled = true;
    button.classList.add("is-unavailable");
    if (!isValidNextgenActionStepClipboard(clipboard)) {
      button.title = "Paste unavailable: copy an action step first";
      button.setAttribute("aria-label", button.title);
      return;
    }
    button.title = "Checking copied action function…";
    button.setAttribute("aria-label", button.title);
    try {
      const matches = await resolveNextgenPasteActionFunctions(clipboard);
      if (
        !button.isConnected ||
        button.dataset.clipboardSignature !== signature
      ) {
        return;
      }
      if (!matches) {
        const names = getNextgenClipboardActionFunctions(clipboard)
          .map((actionFunction) => `${actionFunction.name} ${actionFunction.version}`)
          .join(", ");
        button.title = `Paste unavailable: one or more functions are not available (${names})`;
        button.setAttribute("aria-label", button.title);
        return;
      }
      button.disabled = false;
      button.classList.remove("is-unavailable");
      button.title =
        clipboard.schemaVersion === 2
          ? `Paste ${clipboard.rootLabel || "scope"} (${clipboard.snapshots.length} steps)`
          : `Paste ${clipboard.actionFunction.name} ${clipboard.actionFunction.version}`;
      button.setAttribute("aria-label", button.title);
    } catch (error) {
      console.error(
        "[Power Browser] Unable to check action-step paste compatibility.",
        error,
      );
      if (button.isConnected) {
        button.title = "Paste unavailable: compatibility check failed";
        button.setAttribute("aria-label", button.title);
      }
    }
  }

  async function copyNextgenActionStep(button, context) {
    button.disabled = true;
    button.classList.add("is-loading");
    try {
      const source = await fetchNextgenActionStepForDuplication(
        context.actionId,
        context.stepId,
      );
      if (!source.actionStep) throw new Error("The source step was not returned.");
      const descriptor = getNextgenActionStepFunctionDescriptor(
        source.actionStep,
      );
      if (!descriptor?.value?.name || !descriptor.value.version) {
        throw new Error("The source action function and version were not returned.");
      }
      const variables = await getNextgenSourceActionStepVariables(source);
      nextgenActionStepClipboard = {
        schemaVersion: 1,
        copiedAt: Date.now(),
        sourceActionId: context.actionId,
        sourceStepId: context.stepId,
        actionFunction: {
          id: descriptor.value.id,
          type: descriptor.type,
          name: descriptor.value.name,
          version: descriptor.value.version,
        },
        actionStep: structuredClone(source.actionStep),
        actionStepVariables: { results: structuredClone(variables) },
      };
      GM_setValue(
        NEXTGEN_ACTION_STEP_CLIPBOARD_KEY,
        nextgenActionStepClipboard,
      );
      nextgenPasteFunctionMatchCache.clear();
      void installNextgenActionStepEdgePasteButtons();
      console.info("[Power Browser] Action step copied.", {
        actionId: context.actionId,
        stepId: context.stepId,
        functionType: descriptor.type,
        functionName: descriptor.value.name,
        functionVersion: descriptor.value.version,
      });
    } catch (error) {
      reportPowerBrowserActionError(
        "[Power Browser] Unable to copy action step.",
        { ...context, error },
        "Unable to copy this action step",
      );
    } finally {
      button.disabled = false;
      button.classList.remove("is-loading");
    }
  }

  function setNextgenPastedActionFunction(actionStep, match) {
    const descriptor = getNextgenActionStepFunctionDescriptor(actionStep);
    if (!descriptor || descriptor.type !== match.type) {
      throw new Error("The copied action function type no longer matches.");
    }
    descriptor.value.id = match.id;
    descriptor.value.name = match.name;
    descriptor.value.version = match.version;
  }

  function getNextgenActionScopeInfo(action, rootStepId) {
    if (!action?.actionSteps?.length) return null;
    const root = action.actionSteps.find((step) => step.id === rootStepId);
    if (!root) return null;
    const pathOwners = new Map(
      (action.actionStepPaths || []).map((path) => [path.id, path.actionStepId]),
    );
    const stepIds = new Set([rootStepId]);
    let changed = true;
    while (changed) {
      changed = false;
      for (const step of action.actionSteps) {
        const parentId =
          step.parentId || pathOwners.get(step.actionStepPathId) || null;
        if (parentId && stepIds.has(parentId) && !stepIds.has(step.id)) {
          stepIds.add(step.id);
          changed = true;
        }
      }
    }
    if (stepIds.size < 2) return null;
    const pathCount = (action.actionStepPaths || []).filter((path) =>
      stepIds.has(path.actionStepId),
    ).length;
    return {
      label: root.label || "Action step",
      stepIds,
      stepCount: stepIds.size,
      pathCount,
    };
  }

  async function fetchNextgenActionForScope(actionId) {
    const revision = nextgenActionScopeRevision;
    const cachedAction = nextgenScopeActionCache.get(actionId);
    if (cachedAction?.revision === revision) return cachedAction.action;
    const existingFetch = nextgenScopeActionFetches.get(actionId);
    if (existingFetch) return existingFetch;
    const actionFetch = fetchNextgenActionCanvas(actionId).then((action) => {
      if (revision === nextgenActionScopeRevision) {
        nextgenScopeActionCache.set(actionId, { revision, action });
      }
      return action;
    });
    nextgenScopeActionFetches.set(actionId, actionFetch);
    try {
      return await actionFetch;
    } finally {
      if (nextgenScopeActionFetches.get(actionId) === actionFetch) {
        nextgenScopeActionFetches.delete(actionId);
      }
    }
  }

  function invalidateNextgenActionScopeData() {
    nextgenActionScopeRevision += 1;
    nextgenScopeActionCache.clear();
    nextgenScopeActionFetches.clear();
  }

  function getNextgenScopeActionFunctions(snapshots) {
    const actionFunctions = new Map();
    for (const snapshot of snapshots) {
      const descriptor = getNextgenActionStepFunctionDescriptor(
        snapshot.actionStep,
      );
      if (!descriptor?.value?.name || !descriptor.value.version) {
        throw new Error("A scoped action function and version were not returned.");
      }
      const actionFunction = {
        id: descriptor.value.id,
        type: descriptor.type,
        name: descriptor.value.name,
        version: descriptor.value.version,
      };
      actionFunctions.set(
        getNextgenActionFunctionSignature(actionFunction),
        actionFunction,
      );
    }
    return [...actionFunctions.values()];
  }

  function collectNextgenActionVariableReferenceIds(value, ids = new Set()) {
    if (typeof value === "string" && /^[\[{]/.test(value.trim())) {
      try {
        return collectNextgenActionVariableReferenceIds(JSON.parse(value), ids);
      } catch {
        return ids;
      }
    }
    if (Array.isArray(value)) {
      value.forEach((item) =>
        collectNextgenActionVariableReferenceIds(item, ids),
      );
      return ids;
    }
    if (!value || typeof value !== "object") return ids;
    if (value.type === "Variable" && typeof value.value === "string") {
      ids.add(value.value);
    }
    Object.values(value).forEach((item) =>
      collectNextgenActionVariableReferenceIds(item, ids),
    );
    return ids;
  }

  function getNextgenScopeExternalVariableIds(snapshots) {
    const ownedIds = new Set();
    const referencedIds = new Set();
    for (const snapshot of snapshots) {
      for (const variable of snapshot.actionStepVariables?.results || []) {
        ownedIds.add(variable.id);
        collectNextgenActionVariableReferenceIds(variable.options, referencedIds);
      }
      collectNextgenActionVariableReferenceIds(
        snapshot.actionStep.functionOptions,
        referencedIds,
      );
      for (const path of snapshot.actionStep.actionStepPaths || []) {
        collectNextgenActionVariableReferenceIds(path.options, referencedIds);
      }
    }
    return [...referencedIds].filter((id) => !ownedIds.has(id));
  }

  async function fetchNextgenActionVariableDescriptor(variableId) {
    const data = await requestNextgenActionStepGraphql(
      "ActionVariable",
      `query ActionVariable($input: ActionVariableInput) {
        actionVariable(input: $input) {
          id actionId actionStepId name scope kind options
        }
      }`,
      { input: { id: variableId } },
    );
    return data.actionVariable || null;
  }

  async function getNextgenScopeExternalVariables(snapshots) {
    const descriptors = [];
    for (const variableId of getNextgenScopeExternalVariableIds(snapshots)) {
      try {
        const descriptor = await fetchNextgenActionVariableDescriptor(variableId);
        descriptors.push(descriptor || { id: variableId });
      } catch (error) {
        console.debug("[Power Browser] External scope variable details unavailable.", {
          variableId,
          error,
        });
        descriptors.push({ id: variableId });
      }
    }
    return descriptors;
  }

  async function fetchNextgenVisibleActionVariables(actionId, stepId) {
    const data = await requestNextgenActionStepGraphql(
      "ActionVariableBrowser",
      `query ActionVariableBrowser($browserScope: ActionVariableBrowserScope!, $filter: ActionVariableBrowserFilter) {
        actionVariableBrowser(browserScope: $browserScope, filter: $filter) {
          results {
            id name kind category
            clickThrough { type value path { kind name } }
          }
        }
      }`,
      {
        browserScope: "STEP",
        filter: {
          field: {
            actionId: { eq: actionId },
            ...(stepId ? { actionStepId: { eq: stepId } } : {}),
          },
        },
      },
    );
    return data.actionVariableBrowser?.results || [];
  }

  function matchNextgenExternalActionVariable(source, visibleVariables) {
    const exact = visibleVariables.find((variable) => variable.id === source.id);
    if (exact) return exact;
    if (!source.name || !source.kind) return null;
    const matches = visibleVariables.filter(
      (variable) =>
        variable.name === source.name && variable.kind === source.kind,
    );
    if (matches.length === 1) return matches[0];
    const scopedMatches = matches.filter(
      (variable) => variable.category === source.scope,
    );
    return scopedMatches.length === 1 ? scopedMatches[0] : null;
  }

  async function resolveNextgenScopeExternalVariableReplacements(
    clipboard,
    context,
  ) {
    const externalIds = getNextgenScopeExternalVariableIds(clipboard.snapshots);
    if (!externalIds.length) return new Map();
    const visibleVariables = await fetchNextgenVisibleActionVariables(
      context.actionId,
      context.stepId,
    );
    const storedDescriptors = new Map(
      (clipboard.externalVariables || []).map((variable) => [
        variable.id,
        variable,
      ]),
    );
    const replacements = new Map();
    const unresolved = [];
    for (const variableId of externalIds) {
      let source = storedDescriptors.get(variableId);
      if (!source?.name) {
        try {
          source = await fetchNextgenActionVariableDescriptor(variableId);
        } catch {
          source = source || { id: variableId };
        }
      }
      const match = matchNextgenExternalActionVariable(
        source || { id: variableId },
        visibleVariables,
      );
      if (!match) {
        unresolved.push(source?.name || variableId);
      } else if (match.id !== variableId) {
        replacements.set(variableId, match.id);
      }
    }
    if (unresolved.length) {
      throw new Error(
        `Paste unavailable here: ${unresolved.join(", ")} ${unresolved.length === 1 ? "is" : "are"} not available at the destination step.`,
      );
    }
    console.info("[Power Browser] External scope variables resolved.", {
      referencedCount: externalIds.length,
      remappedCount: replacements.size,
    });
    return replacements;
  }

  async function copyNextgenActionScope(button, context) {
    button.disabled = true;
    button.classList.add("is-loading");
    try {
      const snapshots = await captureNextgenActionStepTree(
        context.actionId,
        context.stepId,
      );
      if (snapshots.length < 2) {
        throw new Error("This action step no longer contains nested steps.");
      }
      const root = snapshots.find(
        (snapshot) => snapshot.actionStep.id === context.stepId,
      );
      nextgenActionStepClipboard = {
        schemaVersion: 2,
        kind: "scope",
        copiedAt: Date.now(),
        sourceActionId: context.actionId,
        sourceStepId: context.stepId,
        rootLabel: root?.actionStep?.label || "Action scope",
        snapshots: structuredClone(snapshots),
        actionFunctions: getNextgenScopeActionFunctions(snapshots),
        externalVariables: await getNextgenScopeExternalVariables(snapshots),
      };
      GM_setValue(NEXTGEN_ACTION_STEP_CLIPBOARD_KEY, nextgenActionStepClipboard);
      nextgenPasteFunctionMatchCache.clear();
      void installNextgenActionStepEdgePasteButtons();
      announcePowerBrowser(
        `${nextgenActionStepClipboard.rootLabel} scope copied (${snapshots.length} steps).`,
      );
      console.info("[Power Browser] Action scope copied.", {
        ...context,
        stepCount: snapshots.length,
      });
    } catch (error) {
      reportPowerBrowserActionError(
        "[Power Browser] Unable to copy action scope.",
        { ...context, error },
        "Unable to copy this action scope",
      );
    } finally {
      button.disabled = false;
      button.classList.remove("is-loading");
    }
  }

  function cloneNextgenActionScopeSnapshots(
    snapshots,
    actionId,
    insertionStepId,
    action,
    functionMatches = null,
    initialReplacements = new Map(),
    placementPosition = "after",
  ) {
    const clones = structuredClone(snapshots);
    const replacements = new Map(initialReplacements);
    for (const snapshot of clones) {
      replacements.set(snapshot.actionStep.id, createPowerBrowserUuid());
      for (const path of snapshot.actionStep.actionStepPaths || []) {
        replacements.set(path.id, createPowerBrowserUuid());
      }
      for (const variable of snapshot.actionStepVariables?.results || []) {
        if (variable.scope !== "LOCAL") {
          replacements.set(variable.id, createPowerBrowserUuid());
        }
      }
    }

    for (const snapshot of clones) {
      const sourceStepId = snapshot.actionStep.id;
      const newStepId = replacements.get(sourceStepId);
      snapshot.actionStep.id = newStepId;
      snapshot.position.id = newStepId;
      snapshot.position.parentId =
        replacements.get(snapshot.position.parentId) ||
        snapshot.position.parentId ||
        null;
      snapshot.position.actionStepPathId =
        replacements.get(snapshot.position.actionStepPathId) ||
        snapshot.position.actionStepPathId ||
        null;
      for (const path of snapshot.actionStep.actionStepPaths || []) {
        path.id = replacements.get(path.id) || path.id;
        if (path.actionStepId) path.actionStepId = newStepId;
      }
      for (const variable of snapshot.actionStepVariables?.results || []) {
        variable.actionId = actionId;
        variable.actionStepId = newStepId;
        if (variable.scope !== "LOCAL") {
          variable.id = replacements.get(variable.id) || variable.id;
          if (
            (variable.scope === "OUTPUT" || variable.scope === "YIELDED") &&
            !String(variable.name || "").endsWith("_duplicate")
          ) {
            variable.name = `${variable.name}_duplicate`;
          }
        }
      }
      if (functionMatches) {
        const descriptor = getNextgenActionStepFunctionDescriptor(
          snapshot.actionStep,
        );
        const match = functionMatches.get(
          getNextgenActionFunctionSignature({
            type: descriptor?.type,
            name: descriptor?.value?.name,
            version: descriptor?.value?.version,
          }),
        );
        if (!descriptor || !match) {
          throw new Error("A function required by the copied scope is unavailable.");
        }
        descriptor.value.id = match.id;
        descriptor.value.name = match.name;
        descriptor.value.version = match.version;
      }
    }

    const root = clones.find(
      (snapshot) => snapshot.position.id === replacements.get(snapshots[0].actionStep.id),
    );
    if (!root) throw new Error("The copied scope root could not be resolved.");
    const placement = getNextgenDuplicatePlacement(
      action.actionSteps || [],
      insertionStepId,
      root.actionStep.id,
      placementPosition,
      action.actionStepPaths || [],
    );
    root.position = {
      ...root.position,
      ...placement.duplicate,
    };
    return { clones, replacements, rootStepId: root.actionStep.id };
  }

  function recordNextgenScopeHistory(actionId, stepId, snapshots, operationName) {
    if (!getSettingValue("nextgenActionStepHistory")) return;
    const state = getNextgenActionHistoryState(actionId);
    state.undo.push({
      actionId,
      stepId,
      mutationType: "scope-create",
      operationName,
      before: [],
      after: structuredClone(snapshots),
      recordedAt: Date.now(),
    });
    state.undo.splice(
      0,
      Math.max(0, state.undo.length - getNextgenActionHistoryLimit()),
    );
    state.redo.length = 0;
    persistNextgenActionHistoryState(actionId, state);
    updateNextgenActionHistoryControls();
    renderNextgenActionHistoryDialog();
  }

  async function createNextgenActionScope(
    button,
    context,
    snapshots,
    functionMatches,
    operationName,
    initialReplacements = new Map(),
    placementPosition = "after",
  ) {
    button.disabled = true;
    button.classList.add("is-loading");
    const bridge = getNextgenActionRuntimeBridge();
    const historyState = getSettingValue("nextgenActionStepHistory")
      ? getNextgenActionHistoryState(context.actionId)
      : null;
    const historyCheckpoint = historyState
      ? {
          undo: structuredClone(historyState.undo),
          redo: structuredClone(historyState.redo),
        }
      : null;
    bridge.suppressActionHistory = (bridge.suppressActionHistory || 0) + 1;
    let rollbackStepId = null;
    try {
      const action = await fetchNextgenActionForScope(context.actionId);
      if (!action) throw new Error("The destination action was not returned.");
      const { clones, replacements, rootStepId } =
        cloneNextgenActionScopeSnapshots(
          snapshots,
          context.actionId,
          context.stepId,
          action,
          functionMatches,
          initialReplacements,
          placementPosition,
        );
      const snapshotsById = new Map(
        clones.map((snapshot) => [snapshot.actionStep.id, snapshot]),
      );
      const ordered = [...clones].sort(
        (left, right) =>
          getNextgenHistorySnapshotDepth(left, snapshotsById) -
            getNextgenHistorySnapshotDepth(right, snapshotsById) ||
          Number(left.position.index) - Number(right.position.index),
      );
      const actionSteps = structuredClone(action.actionSteps || []);
      for (const snapshot of ordered) {
        if (snapshot.actionStep.id === rootStepId) rollbackStepId = rootStepId;
        await createNextgenActionStepFromHistory(
          context.actionId,
          snapshot,
          actionSteps,
          replacements,
        );
      }
      const createdSnapshots = await captureNextgenActionStepTree(
        context.actionId,
        rootStepId,
      );
      recordNextgenScopeHistory(
        context.actionId,
        rootStepId,
        createdSnapshots,
        operationName,
      );
      console.info("[Power Browser] Action scope mutation completed.", {
        actionId: context.actionId,
        returnedStepId: rootStepId,
        stepCount: createdSnapshots.length,
        operationName,
      });
      await refreshNextgenActionCanvas(
        context.actionId,
        rootStepId,
        "added",
        false,
      );
      announcePowerBrowser(
        `Action scope created (${createdSnapshots.length} steps).`,
      );
      return rootStepId;
    } catch (error) {
      if (historyState && historyCheckpoint) {
        historyState.undo = historyCheckpoint.undo;
        historyState.redo = historyCheckpoint.redo;
        persistNextgenActionHistoryState(context.actionId, historyState);
        updateNextgenActionHistoryControls();
        renderNextgenActionHistoryDialog();
      }
      if (rollbackStepId) {
        try {
          await deleteNextgenActionStepById(rollbackStepId, context.actionId);
          console.info("[Power Browser] Partial action scope rolled back.", {
            actionId: context.actionId,
            rootStepId: rollbackStepId,
          });
        } catch (rollbackError) {
          console.error("[Power Browser] Unable to roll back partial action scope.", {
            actionId: context.actionId,
            rootStepId: rollbackStepId,
            error: rollbackError,
          });
        }
      }
      throw error;
    } finally {
      bridge.suppressActionHistory = Math.max(
        0,
        (bridge.suppressActionHistory || 1) - 1,
      );
      button.disabled = false;
      button.classList.remove("is-loading");
    }
  }

  async function duplicateNextgenActionScope(button, context) {
    try {
      const snapshots = await captureNextgenActionStepTree(
        context.actionId,
        context.stepId,
      );
      if (snapshots.length < 2) {
        throw new Error("This action step no longer contains nested steps.");
      }
      await createNextgenActionScope(
        button,
        context,
        snapshots,
        null,
        "PowerBrowserDuplicateActionScope",
      );
    } catch (error) {
      reportPowerBrowserActionError(
        "[Power Browser] Unable to duplicate action scope.",
        { ...context, error },
        "Unable to duplicate this action scope",
      );
      button.disabled = false;
      button.classList.remove("is-loading");
    }
  }

  async function deleteNextgenActionScope(button, context, scopeInfo) {
    if (
      !window.confirm(
        `Delete ${scopeInfo.label} and its ${scopeInfo.stepCount - 1} nested action step${scopeInfo.stepCount === 2 ? "" : "s"}?`,
      )
    ) {
      return;
    }
    button.disabled = true;
    button.classList.add("is-loading");
    try {
      await deleteNextgenActionStepById(context.stepId, context.actionId);
      console.info("[Power Browser] Delete action scope mutation completed.", {
        ...context,
        stepCount: scopeInfo.stepCount,
      });
      await refreshNextgenActionCanvas(
        context.actionId,
        context.stepId,
        "removed",
        false,
      );
      announcePowerBrowser(`Action scope deleted (${scopeInfo.stepCount} steps).`);
    } catch (error) {
      reportPowerBrowserActionError(
        "[Power Browser] Unable to delete action scope.",
        { ...context, error },
        "Unable to delete this action scope",
      );
      button.disabled = false;
      button.classList.remove("is-loading");
    }
  }

  async function pasteNextgenActionStepAtPlacement(
    button,
    context,
    placement,
  ) {
    const clipboard = nextgenActionStepClipboard;
    if (!isValidNextgenActionStepClipboard(clipboard)) {
      await updateNextgenPasteButtonAvailability(button);
      return;
    }
    button.disabled = true;
    button.classList.add("is-loading");
    const placementContext = {
      ...context,
      stepId: placement.stepId,
    };
    try {
      if (clipboard.schemaVersion === 2) {
        const matches = await resolveNextgenPasteActionFunctions(clipboard);
        if (!matches) {
          await updateNextgenPasteButtonAvailability(button);
          return;
        }
        const externalVariableReplacements =
          await resolveNextgenScopeExternalVariableReplacements(
            clipboard,
            placementContext,
          );
        const pastedStepId = await createNextgenActionScope(
          button,
          placementContext,
          clipboard.snapshots,
          matches,
          "PowerBrowserPasteActionScope",
          externalVariableReplacements,
          placement,
        );
        if (pastedStepId) {
          console.info("[Power Browser] Copied action scope pasted.", {
            destinationActionId: context.actionId,
            placementStepId: placement.stepId,
            placementPosition: placement.position,
            pastedStepId,
            stepCount: clipboard.snapshots.length,
          });
        }
        return;
      }
      const match = await resolveNextgenPasteActionFunction(clipboard);
      if (!match) {
        await updateNextgenPasteButtonAvailability(button);
        return;
      }
      const destination = await fetchNextgenActionStepForDuplication(
        context.actionId,
        placement.stepId,
      );
      if (
        !destination.action ||
        (placement.position !== "empty" && !destination.actionStep)
      ) {
        throw new Error("The destination action step was not returned.");
      }
      const pastedActionStep = structuredClone(clipboard.actionStep);
      setNextgenPastedActionFunction(pastedActionStep, match);
      const source = {
        action: destination.action,
        actionStep: pastedActionStep,
        actionStepVariables: structuredClone(
          clipboard.actionStepVariables || { results: [] },
        ),
      };
      const pastedStepId = await duplicateNextgenActionStep(
        button,
        placementContext,
        source,
        placement,
      );
      if (!pastedStepId) return;
      console.info("[Power Browser] Copied action step pasted.", {
        destinationActionId: context.actionId,
        placementStepId: placement.stepId,
        placementPosition: placement.position,
        pastedStepId,
        functionType: match.type,
        functionName: match.name,
        functionVersion: match.version,
      });
    } catch (error) {
      reportPowerBrowserActionError(
        "[Power Browser] Unable to paste action step.",
        { ...context, error },
        "Unable to paste this action step",
      );
    } finally {
      button.classList.remove("is-loading");
      await updateNextgenPasteButtonAvailability(button);
    }
  }

  async function duplicateNextgenActionStep(
    button,
    requestedContext = null,
    sourceOverride = null,
    placementPosition = "after",
    returnDetails = false,
  ) {
    const context = requestedContext || getNextgenEditedActionStepContext();
    if (!context) throw new Error("No edited action step was found.");
    const isQuickAction = button.closest(
      `.${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS}, .${NEXTGEN_ACTION_STEP_EDGE_PASTE_CLASS}`,
    );
    button.disabled = true;
    if (isQuickAction) {
      button.classList.add("is-loading");
    } else {
      button.textContent = "Duplicating…";
    }
    // A duplicate takes two mutations, which would each get a history entry:
    // undoing only the last one would leave an unnamed, half-made step. So
    // keep them out of the history and record the new step as one entry,
    // unless a larger operation is already recording for itself.
    const bridge = getNextgenActionRuntimeBridge();
    const recordsOwnHistory = Boolean(bridge) && !bridge.suppressActionHistory;
    if (recordsOwnHistory) bridge.suppressActionHistory = 1;
    let createdStepId = null;
    let historyRecorded = false;
    const recordCreatedStep = async () => {
      if (!recordsOwnHistory || !createdStepId || historyRecorded) return;
      historyRecorded = true;
      try {
        await recordNextgenActionStepCreation(
          context.actionId,
          createdStepId,
          "PowerBrowserCreateDuplicateActionStep",
        );
      } catch (historyError) {
        console.warn(
          "[Power Browser] The duplicated step could not be added to the action-step history.",
          historyError,
        );
      }
    };

    try {
      const source =
        sourceOverride ||
        (await fetchNextgenActionStepForDuplication(
          context.actionId,
          context.stepId,
        ));
      if (!source.actionStep) throw new Error("The source step was not returned.");
      const newStepId = createPowerBrowserUuid();
      const replacements = new Map();
      const variableCopies = await getNextgenDuplicateVariables(
        source,
        context.actionId,
        newStepId,
        replacements,
      );
      const pathTemplates = (source.actionStep.actionStepPaths || []).map((path) =>
        toNextgenActionStepPathInput(path, path.options, createPowerBrowserUuid()),
      );
      const placement = getNextgenDuplicatePlacement(
        source.action.actionSteps || [],
        context.stepId,
        newStepId,
        placementPosition,
        source.action.actionStepPaths || [],
      );
      const descriptor = getNextgenActionStepFunctionDescriptor(
        source.actionStep,
      );
      const actionFunction = descriptor?.value;
      if (!actionFunction) {
        throw new Error("The source action function was not returned.");
      }
      const createFunctionOptions = clearNextgenCreateOnlyFunctionOptions(
        structuredClone(source.actionStep.functionOptions),
        actionFunction.options,
        new Set(variableCopies.localVariables.map((variable) => variable.id)),
      );
      const createPaths = pathTemplates.map((path) => ({
        ...path,
        options: serializeNextgenActionStepValue(path.options),
      }));

      await requestNextgenActionStepGraphql(
        "PowerBrowserCreateDuplicateActionStep",
        `mutation PowerBrowserCreateDuplicateActionStep($createInput: CreateActionStepInput, $moveInput: [MoveActionStepsInput]) {
          createActionStep(input: $createInput) { id }
          moveActionSteps(input: $moveInput)
        }`,
        {
          createInput: {
            actionStepPaths: createPaths,
            parentId: placement.duplicate.parentId,
            actionStepPathId: placement.duplicate.actionStepPathId,
            actionId: context.actionId,
            index: placement.duplicate.index,
            id: newStepId,
            functionOptions: JSON.stringify(createFunctionOptions),
            [NEXTGEN_ACTION_FUNCTION_ID_KEYS[descriptor.type]]: actionFunction.id,
          },
          moveInput: placement.moveActionStepInput,
        },
      );
      createdStepId = newStepId;
      for (const variable of variableCopies.localVariables) {
        const newVariableId = await createNextgenLocalActionVariable(
          "PowerBrowserCreateDuplicateLocalVariable",
          context.actionId,
          newStepId,
          variable,
          serializeNextgenActionStepValue(variable.options),
        );
        if (!newVariableId) {
          throw new Error(`Local variable ${variable.name} was not created.`);
        }
        replacements.set(variable.id, newVariableId);
      }
      const functionOptions = replaceNextgenActionStepValueIds(
        source.actionStep.functionOptions,
        replacements,
      );
      const paths = pathTemplates.map((path) => ({
        ...path,
        options: serializeNextgenActionStepValue(
          replaceNextgenActionStepValueIds(path.options, replacements),
        ),
      }));
      await requestNextgenActionStepGraphql(
        "PowerBrowserConfigureDuplicateActionStep",
        `mutation PowerBrowserConfigureDuplicateActionStep($updateInput: UpdateActionStepInput!, $toggleSyncInput: ToggleSyncActionStepWithPageComponentInput) {
          updateActionStep(input: $updateInput) { id }
          toggleSyncActionStepWithPageComponent(input: $toggleSyncInput)
        }`,
        {
          updateInput: {
            id: newStepId,
            label: source.actionStep.label,
            variables: variableCopies.variables,
            functionOptions: JSON.stringify(functionOptions),
            actionStepPaths: paths,
          },
          toggleSyncInput: null,
        },
      );
      console.info("[Power Browser] Duplicate mutation completed.", {
        actionId: context.actionId,
        returnedStepId: newStepId,
      });
      await recordCreatedStep();
      await refreshNextgenActionCanvas(
        context.actionId,
        newStepId,
        "added",
        !requestedContext,
      );
      return returnDetails ? { stepId: newStepId, replacements } : newStepId;
    } catch (error) {
      // A step that was created and then failed stays in the action: record
      // it, so that undo can remove it.
      await recordCreatedStep();
      if (!isQuickAction) {
        button.textContent = "Duplicate";
      }
      console.error("[Power Browser] Unable to duplicate action step.", {
        actionId: context.actionId,
        stepId: context.stepId,
        error,
      });
      console.error(
        `[Power Browser] Duplicate action step GraphQL error:\n${
          error instanceof Error ? error.stack || error.message : String(error)
        }`,
      );
      window.alert(
        `Unable to duplicate this action step: ${getPowerBrowserErrorMessage(error)}`,
      );
      return null;
    } finally {
      if (recordsOwnHistory) {
        bridge.suppressActionHistory = Math.max(
          0,
          (bridge.suppressActionHistory || 1) - 1,
        );
      }
      button.disabled = false;
      button.classList.remove("is-loading");
    }
  }

  /**
   * Builds a Betty Blocks style confirmation dialog for an action step.
   *
   * Every class name starts with `classPrefix` and the dialog's data-test
   * value is its class name; the heading and description ids start with
   * `idPrefix`. `content` is placed between the description and the buttons.
   */
  function createNextgenActionStepConfirmDialog({
    classPrefix,
    idPrefix,
    title,
    description,
    content = [],
    confirmLabel,
    confirmTestId,
    onClose,
    onConfirm,
  }) {
    const button = (name, props) =>
      el("button", { type: "button", className: `${classPrefix}-${name}`, ...props });
    const cancel = button("cancel", { textContent: "Cancel", onClick: onClose });
    const confirm = button("confirm", {
      dataset: { test: confirmTestId },
      textContent: confirmLabel,
      onClick: () => void onConfirm(),
    });
    const close = button("close", {
      "aria-label": "Close dialog",
      innerHTML:
        '<svg aria-hidden="true" viewBox="0 0 14 14"><path d="M2.006 3.244a.875.875 0 0 1 1.238-1.238L7 5.763l3.756-3.757a.875.875 0 0 1 1.238 1.238L8.237 7l3.757 3.756a.875.875 0 0 1-1.238 1.238L7 8.237l-3.756 3.757a.875.875 0 0 1-1.238-1.238L5.763 7 2.006 3.244Z"></path></svg>',
      onClick: onClose,
    });
    const dialog = el(
      "section",
      {
        className: `${classPrefix}-dialog`,
        dataset: { test: `${classPrefix}-dialog` },
        role: "dialog",
        "aria-modal": "true",
        "aria-hidden": "true",
        "aria-labelledby": `${idPrefix}-title`,
        "aria-describedby": `${idPrefix}-description`,
        onKeydown: (event) => {
          if (event.key !== "Enter" || event.repeat || event.isComposing) return;
          event.preventDefault();
          event.stopPropagation();
          void onConfirm();
        },
      },
      [
        el("h2", { id: `${idPrefix}-title`, textContent: title }),
        el("p", { id: `${idPrefix}-description`, textContent: description }),
        content,
        el("div", { className: `${classPrefix}-actions` }, [cancel, confirm]),
        close,
      ],
    );
    const overlay = el("div", { className: `${classPrefix}-overlay`, "aria-hidden": "true" }, dialog);
    overlay.addEventListener("pointerdown", (event) => {
      if (event.target === overlay) onClose();
    });
    document.body.appendChild(overlay);
    return { overlay, dialog, cancel, confirm, close };
  }

  function openNextgenActionStepConfirmDialog(state, close, announcement) {
    openPowerBrowserModal({
      dialog: state.dialog,
      overlay: state.overlay,
      close,
      initialFocus: () => state.confirm,
      announcement,
    });
    state.confirm.focus();
  }

  function closeNextgenActionStepDeleteDialog() {
    const state = nextgenActionStepDeleteDialogState;
    if (!state || state.busy) return;
    state.context = null;
    state.sourceButton = null;
    closePowerBrowserModal(state.dialog);
  }

  function ensureNextgenActionStepDeleteDialog() {
    if (nextgenActionStepDeleteDialogState?.dialog.isConnected) {
      return nextgenActionStepDeleteDialogState;
    }
    nextgenActionStepDeleteDialogState = {
      ...createNextgenActionStepConfirmDialog({
        classPrefix: "power-browser-quick-delete",
        idPrefix: "power-browser-quick-delete",
        title: "You are about to delete this step",
        description: "Are you sure you want to delete this step?",
        confirmLabel: "Delete",
        confirmTestId: "power-browser-confirm-delete-step",
        onClose: closeNextgenActionStepDeleteDialog,
        onConfirm: confirmNextgenActionStepDeletion,
      }),
      context: null,
      sourceButton: null,
      busy: false,
    };
    return nextgenActionStepDeleteDialogState;
  }

  function openNextgenActionStepDeleteDialog(button, context) {
    const state = ensureNextgenActionStepDeleteDialog();
    state.context = { ...context };
    state.sourceButton = button;
    // With the action-step history on, the deletion is recorded and undo
    // restores the step.
    const description = state.dialog.querySelector(
      "#power-browser-quick-delete-description",
    );
    if (description) {
      description.textContent = getSettingValue("nextgenActionStepHistory")
        ? "Are you sure you want to delete this step? Undo brings it back."
        : "Are you sure you want to delete this step? This can't be undone.";
    }
    openNextgenActionStepConfirmDialog(
      state,
      closeNextgenActionStepDeleteDialog,
      "Delete action step confirmation opened.",
    );
  }

  async function confirmNextgenActionStepDeletion() {
    const state = nextgenActionStepDeleteDialogState;
    const context = state?.context;
    if (!state || !context || state.busy) return;
    state.busy = true;
    state.cancel.disabled = true;
    state.confirm.disabled = true;
    state.close.disabled = true;
    if (state.sourceButton?.isConnected) state.sourceButton.disabled = true;
    try {
      await deleteNextgenActionStepById(context.stepId, context.actionId);
      console.info("[Power Browser] Delete action step mutation completed.", context);
      await refreshNextgenActionCanvas(
        context.actionId,
        context.stepId,
        "removed",
        false,
      );
      state.busy = false;
      closeNextgenActionStepDeleteDialog();
    } catch (error) {
      reportPowerBrowserActionError(
        "[Power Browser] Unable to delete action step.",
        { ...context, error },
        "Unable to delete this action step",
      );
    } finally {
      state.busy = false;
      state.cancel.disabled = false;
      state.confirm.disabled = false;
      state.close.disabled = false;
      if (state.sourceButton?.isConnected) state.sourceButton.disabled = false;
    }
  }

  function ensureNextgenActionStepQuickActionStyles() {
    ensurePowerBrowserStyle(
      NEXTGEN_ACTION_STEP_QUICK_ACTIONS_STYLE_ID,
      `
      .react-flow__node-step,.react-flow__node-yieldsAll{overflow:visible!important}
      .${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS}{position:absolute;left:0;bottom:calc(100% + 3px);z-index:20;display:flex;align-items:center;gap:2px;padding:3px;border:1px solid #e5e7eb;border-radius:6px;background:#fff;box-shadow:0 2px 8px rgba(15,23,42,.14);opacity:0;visibility:hidden;pointer-events:none;transform:translateY(2px);transition:opacity .12s,transform .12s,visibility 0s linear .12s}
      .${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS}::after{content:"";position:absolute;left:0;right:0;bottom:-4px;height:4px}
      .react-flow__node-step:hover>.${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS},.react-flow__node-yieldsAll:hover>.${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS},.${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS}:hover,.${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS}:focus-within{opacity:1;visibility:visible;pointer-events:auto;transform:translateY(0);transition-delay:0s}
      .${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS} button{display:flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:4px;background:transparent;opacity:.75;cursor:pointer;transition:opacity .2s,background .2s}
      .${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS} button:hover,.${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS} button:focus-visible{opacity:1;background:#f3f4f6;outline:none}
      .${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS} button[data-test="power-browser-quick-delete-step"]:hover{background:#fef2f2}
      .${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS} button:disabled{cursor:wait;opacity:.4}
      .${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS} button.is-loading{background:#f3f4f6;opacity:1}
      .${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS} button.is-loading svg{fill:#9ca3af}
      .${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS} svg{display:inline-block;flex:0 0 auto;width:.75rem;height:.75rem;fill:#374151}
      .${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS} button[data-test="power-browser-quick-delete-step"]:hover svg{fill:#ef4444}
      .power-browser-quick-delete-overlay{position:fixed;inset:0;z-index:2147483004;display:flex;align-items:flex-start;justify-content:center;padding:112px 24px 24px;background:rgba(17,24,39,.45);box-sizing:border-box}
      .power-browser-quick-delete-overlay[aria-hidden="true"]{display:none}
      .power-browser-quick-delete-dialog{position:relative;display:grid;width:min(600px,calc(100vw - 48px));min-height:190px;gap:16px;padding:32px;border-radius:4px;background:#fff;box-shadow:0 20px 50px rgba(15,23,42,.24);color:#111827;box-sizing:border-box}
      .power-browser-quick-delete-dialog[aria-hidden="true"]{display:none}
      .power-browser-quick-delete-dialog h2{width:calc(100% - 40px);margin:0;font-size:20px;font-weight:700;line-height:1.25}
      .power-browser-quick-delete-dialog p{margin:0;color:#4b5563;font-size:14px;line-height:1.5}
      .power-browser-quick-delete-actions{display:flex;align-items:center;justify-content:space-between;gap:8px}
      .power-browser-quick-delete-actions button{display:inline-flex;align-items:center;justify-content:center;height:40px;padding:0 16px;border:1px solid;border-radius:4px;font-family:inherit;font-size:14px;font-weight:400;cursor:pointer}
      .power-browser-quick-delete-cancel{border-color:#f3f4f6!important;background:#f9fafb;color:#111827}
      .power-browser-quick-delete-cancel:hover{border-color:#e5e7eb!important;background:#f3f4f6}
      .power-browser-quick-delete-confirm{border-color:#ef4444!important;background:#ef4444;color:#fff}
      .power-browser-quick-delete-confirm:hover{border-color:#b91c1c!important;background:#b91c1c}
      .power-browser-quick-delete-close{position:absolute;top:32px;right:32px;display:flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:0;border-radius:4px;background:transparent;cursor:pointer}
      .power-browser-quick-delete-close:hover{background:#f9fafb}
      .power-browser-quick-delete-close svg{width:12px;height:12px;fill:#374151}
      .power-browser-quick-delete-dialog button:disabled{cursor:wait;opacity:.5}
      .${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS} .power-browser-action-scope-trigger{margin-left:2px;border-left:1px solid #e5e7eb;border-radius:0 4px 4px 0}
      .power-browser-action-scope-menu{position:fixed;z-index:2147483646;display:flex;flex-direction:column;width:230px;padding:6px;border:1px solid #e5e7eb;border-radius:7px;background:#fff;box-shadow:0 8px 24px rgba(15,23,42,.18);color:#111827;font-family:inherit;box-sizing:border-box}
      .power-browser-action-scope-menu[hidden]{display:none!important}
      .power-browser-action-scope-menu header{display:flex;flex-direction:column;gap:2px;padding:6px 8px 8px;border-bottom:1px solid #f3f4f6}
      .power-browser-action-scope-menu header strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:600}
      .power-browser-action-scope-menu header span{color:#6b7280;font-size:11px}
      .power-browser-action-scope-menu button{display:flex;align-items:center;justify-content:flex-start;width:100%;height:32px;margin-top:2px;padding:0 8px;gap:8px;border:0;border-radius:4px;background:transparent;color:#374151;font-family:inherit;font-size:12px;font-weight:500;opacity:1;white-space:nowrap;cursor:pointer}
      .power-browser-action-scope-menu button:hover,.power-browser-action-scope-menu button:focus-visible{background:#f3f4f6;outline:none}
      .power-browser-action-scope-menu button:disabled{cursor:wait;opacity:.4}
      .power-browser-action-scope-menu button svg{display:inline-block;flex:0 0 auto;width:13px;height:13px;fill:#374151}
      .power-browser-action-scope-menu button.is-loading svg{fill:#9ca3af}
      .power-browser-action-scope-menu button[data-test="power-browser-delete-action-scope"]{color:#dc2626}
      .power-browser-action-scope-menu button[data-test="power-browser-delete-action-scope"] svg{fill:#dc2626}
      .power-browser-action-scope-menu button[data-test="power-browser-delete-action-scope"]:hover{background:#fef2f2}
    `,
    );
  }

  function cleanupNextgenActionStepEdgePasteButtons() {
    document
      .querySelectorAll(`.${NEXTGEN_ACTION_STEP_EDGE_PASTE_CLASS}`)
      .forEach((control) => control.remove());
  }

  function setNextgenActionStepPasteShortcutActive(active) {
    nextgenActionStepPasteShortcutActive = Boolean(active);
    document.documentElement.classList.toggle(
      NEXTGEN_ACTION_STEP_EDGE_PASTE_ACTIVE_CLASS,
      nextgenActionStepPasteShortcutActive,
    );
    if (nextgenActionStepPasteShortcutActive) {
      void installNextgenActionStepEdgePasteButtons();
    } else {
      cleanupNextgenActionStepEdgePasteButtons();
    }
  }

  function getNextgenActionStepPasteShortcutParts() {
    return String(
      getSettingValue("nextgenActionStepPasteShortcut") || "",
    )
      .split("+")
      .map((part) => part.trim().toLowerCase())
      .filter(Boolean);
  }

  function nextgenActionStepPasteShortcutIncludesReleasedKey(event) {
    const shortcutParts = getNextgenActionStepPasteShortcutParts();
    const releasedKeyAliases = {
      control: ["control", "ctrl"],
      meta: ["meta", "cmd", "command"],
      alt: ["alt", "option"],
      shift: ["shift"],
    };
    const releasedKey = event.key.toLowerCase();
    const aliases = releasedKeyAliases[releasedKey] || [releasedKey];
    if (aliases.some((key) => shortcutParts.includes(key))) return true;

    const isMac = window.navigator.platform.toLowerCase().includes("mac");
    const expectsCtrl =
      shortcutParts.includes("ctrl") || shortcutParts.includes("control");
    const expectsMeta = ["meta", "cmd", "command"].some((key) =>
      shortcutParts.includes(key),
    );
    return isMac && releasedKey === "meta" && expectsCtrl && !expectsMeta;
  }

  function handleNextgenActionStepPasteShortcutKeydown(event) {
    if (
      !nextgenActionStepPasteShortcutActive &&
      shortcutMatchesEvent(
        String(getSettingValue("nextgenActionStepPasteShortcut") || ""),
        event,
      )
    ) {
      setNextgenActionStepPasteShortcutActive(true);
    }
  }

  function handleNextgenActionStepPasteShortcutKeyup(event) {
    if (
      nextgenActionStepPasteShortcutActive &&
      nextgenActionStepPasteShortcutIncludesReleasedKey(event)
    ) {
      setNextgenActionStepPasteShortcutActive(false);
    }
  }

  function installNextgenActionStepPasteShortcut() {
    if (nextgenActionStepPasteShortcutInstalled) return;
    document.addEventListener(
      "keydown",
      handleNextgenActionStepPasteShortcutKeydown,
    );
    document.addEventListener(
      "keyup",
      handleNextgenActionStepPasteShortcutKeyup,
    );
    window.addEventListener("blur", resetNextgenActionStepPasteShortcut);
    nextgenActionStepPasteShortcutInstalled = true;
  }

  function resetNextgenActionStepPasteShortcut() {
    setNextgenActionStepPasteShortcutActive(false);
  }

  function cleanupNextgenActionStepPasteShortcut() {
    if (nextgenActionStepPasteShortcutInstalled) {
      document.removeEventListener(
        "keydown",
        handleNextgenActionStepPasteShortcutKeydown,
      );
      document.removeEventListener(
        "keyup",
        handleNextgenActionStepPasteShortcutKeyup,
      );
      window.removeEventListener("blur", resetNextgenActionStepPasteShortcut);
      nextgenActionStepPasteShortcutInstalled = false;
    }
    resetNextgenActionStepPasteShortcut();
  }
  function getNextgenActionStepEdgePlacement(
    edge,
    actionStepIds,
    yieldsAllStepIds,
    actionStepPathOwners,
    edgeEndpoints,
  ) {
    const label = edge.getAttribute("aria-label") || "";
    const endpoints = label.match(/^Edge from (.+?) to (.+)$/);
    if (!endpoints) return null;
    const [, sourceId, targetId] = endpoints;
    if (
      actionStepIds.size === 0 &&
      sourceId === "start" &&
      targetId === "finish"
    ) {
      return { stepId: null, position: "empty" };
    }
    if (yieldsAllStepIds.has(sourceId) && targetId.startsWith("phantom-")) {
      return {
        stepId: sourceId,
        position: "scope-empty",
        parentId: sourceId,
        actionStepPathId: null,
      };
    }
    if (actionStepIds.has(targetId)) {
      return { stepId: targetId, position: "before" };
    }
    if (actionStepIds.has(sourceId)) {
      return { stepId: sourceId, position: "after" };
    }
    const pathOwnerId = actionStepPathOwners.get(sourceId);
    if (pathOwnerId && targetId.startsWith("junction-")) {
      return {
        stepId: pathOwnerId,
        position: "path-empty",
        pathOwnerId,
        parentId: null,
        actionStepPathId: sourceId,
      };
    }
    if (targetId === "finish" && sourceId.startsWith("junction-")) {
      const ownerIds = new Set(
        edgeEndpoints
          .filter(
            (candidate) =>
              candidate.targetId === sourceId &&
              actionStepPathOwners.has(candidate.sourceId),
          )
          .map((candidate) => actionStepPathOwners.get(candidate.sourceId)),
      );
      if (ownerIds.size === 1) {
        return { stepId: ownerIds.values().next().value, position: "after" };
      }
    }
    return null;
  }

  async function installNextgenActionStepEdgePasteButtons() {
    if (
      !nextgenActionStepPasteShortcutActive ||
      !getSettingValue("nextgenActionStepCopyPaste") ||
      !isValidNextgenActionStepClipboard(nextgenActionStepClipboard)
    ) {
      cleanupNextgenActionStepEdgePasteButtons();
      return;
    }
    const actionId = getCurrentActionId();
    if (!actionId) {
      cleanupNextgenActionStepEdgePasteButtons();
      return;
    }
    const clipboard = nextgenActionStepClipboard;
    const signature = getNextgenActionStepClipboardSignature(clipboard);
    const clipboardAnimationKey = [
      actionId,
      clipboard.schemaVersion,
      clipboard.sourceActionId,
      clipboard.sourceStepId,
      clipboard.copiedAt,
      signature,
    ].join(":");
    if (clipboardAnimationKey !== nextgenEdgePasteClipboardKey) {
      nextgenEdgePasteClipboardKey = clipboardAnimationKey;
      nextgenAnimatedEdgePasteKeys.clear();
    }
    let compatible = false;
    try {
      compatible = Boolean(
        await resolveNextgenPasteActionFunctions(clipboard),
      );
    } catch (error) {
      console.error(
        "[Power Browser] Unable to check edge-paste compatibility.",
        error,
      );
    }
    if (
      !compatible ||
      signature !==
        getNextgenActionStepClipboardSignature(nextgenActionStepClipboard)
    ) {
      cleanupNextgenActionStepEdgePasteButtons();
      return;
    }
    const actionStepIds = new Set(
      Array.from(
        document.querySelectorAll(
          ".react-flow__node-step[data-id], .react-flow__node-yieldsAll[data-id]",
        ),
        (node) => node.getAttribute("data-id"),
      ).filter(
        (stepId) =>
          stepId && !NEXTGEN_RESERVED_ACTION_STEP_IDS.has(stepId.toLowerCase()),
      ),
    );
    const yieldsAllStepIds = new Set(
      Array.from(
        document.querySelectorAll(".react-flow__node-yieldsAll[data-id]"),
        (node) => node.getAttribute("data-id"),
      ).filter(Boolean),
    );
    const edges = Array.from(document.querySelectorAll(".react-flow__edge"));
    const edgeEndpoints = edges
      .map((edge) => {
        const label = edge.getAttribute("aria-label") || "";
        const match = label.match(/^Edge from (.+?) to (.+)$/);
        return match
          ? { edge, sourceId: match[1], targetId: match[2] }
          : null;
      })
      .filter(Boolean);
    const actionStepPathIds = new Set(
      Array.from(
        document.querySelectorAll(".react-flow__node-path[data-id]"),
        (node) => node.getAttribute("data-id"),
      ).filter(Boolean),
    );
    const actionStepPathOwners = new Map();
    edgeEndpoints.forEach(({ sourceId, targetId }) => {
      if (actionStepIds.has(sourceId) && actionStepPathIds.has(targetId)) {
        actionStepPathOwners.set(targetId, sourceId);
      }
    });
    edges.forEach((edge) => {
      if (edge.querySelector(`:scope > .${NEXTGEN_ACTION_STEP_EDGE_PASTE_CLASS}`)) {
        return;
      }
      const placement = getNextgenActionStepEdgePlacement(
        edge,
        actionStepIds,
        yieldsAllStepIds,
        actionStepPathOwners,
        edgeEndpoints,
      );
      const midpoint = Array.from(edge.children).find(
        (child) =>
          child.localName === "g" && child.hasAttribute("transform"),
      );
      if (!placement || !midpoint) return;
      const foreignObject = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "foreignObject",
      );
      foreignObject.classList.add(NEXTGEN_ACTION_STEP_EDGE_PASTE_CLASS);
      foreignObject.setAttribute("x", "-16");
      foreignObject.setAttribute("y", "-16");
      foreignObject.setAttribute("width", "32");
      foreignObject.setAttribute("height", "32");
      foreignObject.setAttribute("transform", midpoint.getAttribute("transform"));
      const wrapper = document.createElementNS(
        "http://www.w3.org/1999/xhtml",
        "div",
      );
      const edgeAnimationKey = [
        actionId,
        placement.stepId,
        placement.position,
        placement.actionStepPathId,
      ].join(":");
      if (!nextgenAnimatedEdgePasteKeys.has(edgeAnimationKey)) {
        wrapper.classList.add("is-new");
        nextgenAnimatedEdgePasteKeys.add(edgeAnimationKey);
      }
      const button = document.createElement("button");
      button.type = "button";
      button.title = "Paste action step here";
      button.dataset.test = "power-browser-edge-paste-step";
      button.setAttribute("aria-label", "Paste action step here");
      button.innerHTML =
        '<svg data-testid="icon_paste" aria-hidden="true" focusable="false" viewBox="0 0 14 14"><path d="M5.25 0A1.75 1.75 0 0 0 3.5 1.75H2.625A1.75 1.75 0 0 0 .875 3.5v8.75A1.75 1.75 0 0 0 2.625 14h5.25v-1.75h-5.25V3.5H3.5v.875h7V3.5h.875v3.063h1.75V3.5a1.75 1.75 0 0 0-1.75-1.75H10.5A1.75 1.75 0 0 0 8.75 0h-3.5Zm0 1.75h3.5v.875h-3.5V1.75Z"></path><path d="M10.5 7v2.625H7.875v1.75H10.5V14h1.75v-2.625h2.625v-1.75H12.25V7H10.5Z"></path></svg>';
      button.addEventListener("pointerdown", (event) => event.stopPropagation());
      button.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        void pasteNextgenActionStepAtPlacement(
          button,
          { actionId, stepId: placement.stepId },
          placement,
        );
      });
      wrapper.appendChild(button);
      foreignObject.appendChild(wrapper);
      edge.appendChild(foreignObject);
    });
  }

  function createNextgenActionStepQuickAction(title, testId, iconMarkup) {
    const button = document.createElement("button");
    button.type = "button";
    button.title = title;
    button.dataset.test = testId;
    button.setAttribute("aria-label", title);
    button.innerHTML = iconMarkup;
    return button;
  }

  function closeNextgenActionScopeMenus(exceptMenu = null) {
    document
      .querySelectorAll(".power-browser-action-scope-menu:not([hidden])")
      .forEach((menu) => {
        if (menu === exceptMenu) return;
        menu.hidden = true;
        menu.powerBrowserScopeTrigger?.setAttribute("aria-expanded", "false");
      });
  }

  function positionNextgenActionScopeMenu(menu) {
    const trigger = menu.powerBrowserScopeTrigger;
    if (!trigger?.isConnected) {
      menu.remove();
      return;
    }
    const triggerRect = trigger.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    const margin = 8;
    const gap = 7;
    let top = triggerRect.top - menuRect.height - gap;
    if (top < margin) top = triggerRect.bottom + gap;
    top = Math.min(
      Math.max(margin, top),
      Math.max(margin, window.innerHeight - menuRect.height - margin),
    );
    const left = Math.min(
      Math.max(margin, triggerRect.left),
      Math.max(margin, window.innerWidth - menuRect.width - margin),
    );
    menu.style.top = `${Math.round(top)}px`;
    menu.style.left = `${Math.round(left)}px`;
  }

  function removeNextgenActionScopeMenuForToolbar(toolbar) {
    const menuId = toolbar?.dataset.scopeMenuId;
    if (menuId) document.getElementById(menuId)?.remove();
    toolbar
      ?.querySelector('[data-test="power-browser-quick-scope-step"]')
      ?.remove();
    if (toolbar) {
      delete toolbar.dataset.scopeMenuId;
      delete toolbar.dataset.scopeSignature;
    }
  }

  function createNextgenActionScopeMenu(toolbar, context, scopeInfo) {
    if (
      !toolbar.isConnected ||
      toolbar.querySelector('[data-test="power-browser-quick-scope-step"]')
    ) {
      return;
    }
    const trigger = createNextgenActionStepQuickAction(
      "Scope actions",
      "power-browser-quick-scope-step",
      '<svg data-testid="icon_scope" aria-hidden="true" focusable="false" viewBox="0 0 14 14"><path d="M1 1h4v4H1V1Zm1.4 1.4v1.2h1.2V2.4H2.4ZM9 1h4v4H9V1Zm1.4 1.4v1.2h1.2V2.4h-1.2ZM9 9h4v4H9V9Zm1.4 1.4v1.2h1.2v-1.2h-1.2ZM3.7 5.8h1.4v1.5h4.2V5.8h1.4v2.9H7.8V10H6.4V8.7H3.7V5.8ZM1 9h4v4H1V9Zm1.4 1.4v1.2h1.2v-1.2H2.4Z"></path></svg>',
    );
    trigger.classList.add("power-browser-action-scope-trigger");
    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-expanded", "false");

    const menu = document.createElement("div");
    menu.id = `power-browser-action-scope-menu-${createPowerBrowserUuid()}`;
    menu.className = "power-browser-action-scope-menu";
    menu.setAttribute("role", "menu");
    menu.hidden = true;
    menu.powerBrowserScopeTrigger = trigger;
    trigger.setAttribute("aria-controls", menu.id);
    toolbar.dataset.scopeMenuId = menu.id;
    const header = document.createElement("header");
    const title = document.createElement("strong");
    title.textContent = scopeInfo.label;
    const meta = document.createElement("span");
    meta.textContent = `${scopeInfo.stepCount} steps · ${scopeInfo.pathCount} path${scopeInfo.pathCount === 1 ? "" : "s"}`;
    header.append(title, meta);

    const copyScope = createNextgenActionStepQuickAction(
      "Copy entire scope",
      "power-browser-copy-action-scope",
      '<svg aria-hidden="true" viewBox="0 0 14 14"><path d="M4.4 0A1.8 1.8 0 0 0 2.6 1.8v.8h1.8v-.8h7.8v7.8h-.8v1.8h.8A1.8 1.8 0 0 0 14 9.6V1.8A1.8 1.8 0 0 0 12.2 0H4.4Z"></path><path d="M1.8 3.5A1.8 1.8 0 0 0 0 5.3v7A1.8 1.8 0 0 0 1.8 14h7a1.8 1.8 0 0 0 1.7-1.8v-7a1.8 1.8 0 0 0-1.7-1.7h-7Zm0 1.8h7v7h-7v-7Z"></path></svg>',
    );
    copyScope.append("Copy entire scope");
    const duplicateScope = createNextgenActionStepQuickAction(
      "Duplicate entire scope",
      "power-browser-duplicate-action-scope",
      '<svg aria-hidden="true" viewBox="0 0 14 14"><path d="M5.4 1.6A1.6 1.6 0 0 1 7 0v3.1H5.4V1.6ZM12.4 8.6A1.6 1.6 0 0 0 14 7h-3.1v1.6h1.5ZM1.6 4.7A1.6 1.6 0 0 0 0 6.2v6.2A1.6 1.6 0 0 0 1.6 14h6.2a1.6 1.6 0 0 0 1.5-1.6V6.2a1.6 1.6 0 0 0-1.5-1.5H1.6Zm0 1.5h6.2v6.2H1.6V6.2ZM8.9 0h1.6v1.6H8.9V0Zm3.5 3.5H14v1.6h-1.6V3.5ZM12.4 0A1.6 1.6 0 0 1 14 1.6h-1.6V0Z"></path></svg>',
    );
    duplicateScope.append("Duplicate entire scope");
    const deleteScope = createNextgenActionStepQuickAction(
      "Delete entire scope",
      "power-browser-delete-action-scope",
      '<svg aria-hidden="true" viewBox="0 0 14 14"><path d="M3.5.9v.9H.9a.9.9 0 0 0 0 1.7h12.2a.9.9 0 0 0 0-1.7h-2.6V.9a.9.9 0 0 0-.9-.9H4.4a.9.9 0 0 0-.9.9ZM12.3 5.3H1.8l.7 7.1A1.8 1.8 0 0 0 4.2 14h5.6a1.8 1.8 0 0 0 1.7-1.6l.8-7.1Z"></path></svg>',
    );
    deleteScope.append("Delete entire scope");

    const menuButtons = getSettingValue("nextgenActionStepCopyPaste")
      ? [copyScope, duplicateScope, deleteScope]
      : [duplicateScope, deleteScope];
    menuButtons.forEach((button) => {
      button.setAttribute("role", "menuitem");
      button.addEventListener("pointerdown", (event) => event.stopPropagation());
      button.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        // The choice is made: the menu would only cover the canvas while
        // the scope is copied, duplicated or deleted.
        closeNextgenActionScopeMenus();
      });
    });
    copyScope.addEventListener("click", () =>
      void copyNextgenActionScope(copyScope, context),
    );
    duplicateScope.addEventListener("click", () =>
      void duplicateNextgenActionScope(duplicateScope, context),
    );
    deleteScope.addEventListener("click", () =>
      void deleteNextgenActionScope(deleteScope, context, scopeInfo),
    );
    trigger.addEventListener("pointerdown", (event) => event.stopPropagation());
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const willOpen = menu.hidden;
      closeNextgenActionScopeMenus(willOpen ? menu : null);
      menu.hidden = !willOpen;
      trigger.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) positionNextgenActionScopeMenu(menu);
    });
    menu.append(header, ...menuButtons);
    toolbar.appendChild(trigger);
    document.body.appendChild(menu);

    if (!nextgenScopeMenuDocumentListenerInstalled) {
      nextgenScopeMenuDocumentListenerInstalled = true;
      document.addEventListener(
        "pointerdown",
        handleNextgenActionScopeMenuPointerDown,
      );
      document.addEventListener(
        "keydown",
        handleNextgenActionScopeMenuKeydown,
        true,
      );
      window.addEventListener("resize", repositionOpenNextgenActionScopeMenus);
      document.addEventListener(
        "scroll",
        handleNextgenActionScopeMenuScroll,
        true,
      );
    }
  }

  function handleNextgenActionScopeMenuPointerDown(event) {
    if (!event.target.closest?.(".power-browser-action-scope-menu")) {
      closeNextgenActionScopeMenus();
    }
  }

  /**
   * Closes an open scope menu on Escape and gives the focus back to the
   * button that opened it. The key stops there, so it does not also close
   * what is behind the menu, such as the step drawer.
   */
  function handleNextgenActionScopeMenuKeydown(event) {
    if (event.key !== "Escape") return;
    const menu = document.querySelector(
      ".power-browser-action-scope-menu:not([hidden])",
    );
    if (!menu) return;
    event.preventDefault();
    event.stopPropagation();
    const trigger = menu.powerBrowserScopeTrigger;
    closeNextgenActionScopeMenus();
    if (trigger?.isConnected) trigger.focus();
  }

  function repositionOpenNextgenActionScopeMenus() {
    document
      .querySelectorAll(".power-browser-action-scope-menu:not([hidden])")
      .forEach(positionNextgenActionScopeMenu);
  }

  function handleNextgenActionScopeMenuScroll(event) {
    if (event.target.closest?.(".power-browser-action-scope-menu")) return;
    repositionOpenNextgenActionScopeMenus();
  }

  function removeNextgenActionScopeMenuListeners() {
    if (!nextgenScopeMenuDocumentListenerInstalled) return;
    nextgenScopeMenuDocumentListenerInstalled = false;
    document.removeEventListener(
      "pointerdown",
      handleNextgenActionScopeMenuPointerDown,
    );
    document.removeEventListener(
      "keydown",
      handleNextgenActionScopeMenuKeydown,
      true,
    );
    window.removeEventListener("resize", repositionOpenNextgenActionScopeMenus);
    document.removeEventListener(
      "scroll",
      handleNextgenActionScopeMenuScroll,
      true,
    );
  }

  async function installNextgenActionScopeMenu(toolbar, context) {
    const revision = String(nextgenActionScopeRevision);
    if (
      toolbar.dataset.scopeRevision === revision ||
      toolbar.dataset.scopeCheckRevision === revision
    ) {
      return;
    }
    const checkSequence = String(++nextgenScopeMenuCheckSequence);
    toolbar.dataset.scopeCheckSequence = checkSequence;
    toolbar.dataset.scopeCheckRevision = revision;
    try {
      const action = await fetchNextgenActionForScope(context.actionId);
      if (
        !toolbar.isConnected ||
        toolbar.dataset.scopeCheckSequence !== checkSequence ||
        revision !== String(nextgenActionScopeRevision)
      ) {
        return;
      }
      const scopeInfo = getNextgenActionScopeInfo(action, context.stepId);
      if (!scopeInfo) {
        removeNextgenActionScopeMenuForToolbar(toolbar);
        toolbar.dataset.scopeRevision = revision;
        delete toolbar.dataset.scopeCheckRevision;
        return;
      }
      const scopeSignature = [
        scopeInfo.label,
        scopeInfo.pathCount,
        ...Array.from(scopeInfo.stepIds).sort(),
      ].join(":");
      const existingTrigger = toolbar.querySelector(
        '[data-test="power-browser-quick-scope-step"]',
      );
      const existingMenu = toolbar.dataset.scopeMenuId
        ? document.getElementById(toolbar.dataset.scopeMenuId)
        : null;
      if (
        toolbar.dataset.scopeSignature === scopeSignature &&
        existingTrigger &&
        existingMenu
      ) {
        toolbar.dataset.scopeRevision = revision;
        delete toolbar.dataset.scopeCheckRevision;
        return;
      }
      removeNextgenActionScopeMenuForToolbar(toolbar);
      createNextgenActionScopeMenu(toolbar, context, scopeInfo);
      toolbar.dataset.scopeSignature = scopeSignature;
      toolbar.dataset.scopeRevision = revision;
      delete toolbar.dataset.scopeCheckRevision;
    } catch (error) {
      if (toolbar.dataset.scopeCheckRevision === revision) {
        delete toolbar.dataset.scopeCheckRevision;
      }
      console.debug("[Power Browser] Scope quick action unavailable.", {
        ...context,
        error,
      });
    }
  }

  function getNextgenActionStepNodes(roots = null) {
    const selector =
      ".react-flow__node-step[data-id], .react-flow__node-yieldsAll[data-id]";
    if (!roots) return Array.from(document.querySelectorAll(selector));
    const nodes = new Set();
    roots.forEach((root) => {
      if (!(root instanceof Element)) return;
      if (root.matches(selector)) nodes.add(root);
      root.querySelectorAll(selector).forEach((node) => nodes.add(node));
    });
    return Array.from(nodes);
  }

  function cleanupDetachedNextgenActionScopeMenus() {
    document.querySelectorAll(".power-browser-action-scope-menu").forEach((menu) => {
      if (!menu.powerBrowserScopeTrigger?.isConnected) menu.remove();
    });
  }

  function installNextgenActionStepQuickActions(roots = null) {
    if (!getSettingValue("nextgenActionStepQuickActions")) return;
    const copyPasteEnabled = Boolean(
      getSettingValue("nextgenActionStepCopyPaste"),
    );
    const actionId = getCurrentActionId();
    if (!actionId) return;
    ensureNextgenActionStepQuickActionStyles();
    if (!roots) cleanupDetachedNextgenActionScopeMenus();
    getNextgenActionStepNodes(roots).forEach((node) => {
        const existingToolbar = node.querySelector(
          `:scope > .${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS}`,
        );
        const stepId = node.getAttribute("data-id");
        if (
          !stepId ||
          NEXTGEN_RESERVED_ACTION_STEP_IDS.has(stepId.toLowerCase())
        ) {
          removeNextgenActionScopeMenuForToolbar(existingToolbar);
          existingToolbar?.remove();
          return;
        }
        const context = { actionId, stepId };
        if (existingToolbar) {
          void installNextgenActionScopeMenu(existingToolbar, context);
          return;
        }
        const toolbar = document.createElement("div");
        toolbar.className = NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS;
        const duplicate = createNextgenActionStepQuickAction(
          "Duplicate action step",
          "power-browser-quick-duplicate-step",
          '<svg data-testid="icon_duplicate" aria-hidden="true" focusable="false" viewBox="0 0 14 14" stroke-width="0"><path fill-rule="evenodd" clip-rule="evenodd" d="M5.44444 1.55556C5.44444 0.69645 6.14089 0 6.99999 0V3.11111H5.44444V1.55556ZM12.44443 8.55556C13.30359 8.55556 14 7.85911 14 7H10.88885V8.55556H12.44443ZM8.94443 0H10.5V1.55556H8.94443V0ZM12.44443 3.5H14V5.05556H12.44443V3.5ZM12.44443 0C13.30359 0 14 0.69645 14 1.55556H12.44443V0ZM1.55556 4.66664C0.69645 4.66664 0 5.36308 0 6.2222V12.44443C0 13.3035 0.69645 14 1.55556 14H7.77778C8.63689 14 9.33336 13.3035 9.33336 12.44443V6.2222C9.33336 5.36308 8.63689 4.66664 7.77778 4.66664H1.55556ZM1.55556 6.2222H7.77778V12.44443H1.55556V6.2222Z"></path></svg>',
        );
        const copy = createNextgenActionStepQuickAction(
          "Copy action step",
          "power-browser-quick-copy-step",
          '<svg data-testid="icon_copy" aria-hidden="true" focusable="false" viewBox="0 0 14 14" stroke-width="0"><path d="M4.375 0A1.75 1.75 0 0 0 2.625 1.75v.875h1.75V1.75h7.875v7.875h-.875v1.75h.875A1.75 1.75 0 0 0 14 9.625V1.75A1.75 1.75 0 0 0 12.25 0H4.375Z"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M1.75 3.5A1.75 1.75 0 0 0 0 5.25v7A1.75 1.75 0 0 0 1.75 14h7a1.75 1.75 0 0 0 1.75-1.75v-7A1.75 1.75 0 0 0 8.75 3.5h-7Zm0 1.75h7v7h-7v-7Z"></path></svg>',
        );
        const remove = createNextgenActionStepQuickAction(
          "Delete action step",
          "power-browser-quick-delete-step",
          '<svg data-testid="icon_trash" aria-hidden="true" focusable="false" viewBox="0 0 14 14" stroke-width="0"><path d="M3.5 0.875V1.75H0.875C0.39175 1.75 0 2.14175 0 2.625C0 3.10825 0.39175 3.5 0.875 3.5H13.125C13.60826 3.5 14 3.10825 14 2.625C14 2.14175 13.60826 1.75 13.125 1.75H10.5V0.875C10.5 0.39175 10.10826 0 9.625 0H4.375C3.89175 0 3.5 0.39175 3.5 0.875Z"></path><path d="M12.25 5.25H1.75L2.48031 12.40846C2.56225 13.3098 3.31802 14 4.22313 14H9.7769C10.682 14 11.43774 13.3098 11.51972 12.40846L12.25 5.25Z"></path></svg>',
        );
        const actionButtons = copyPasteEnabled
          ? [copy, duplicate, remove]
          : [duplicate, remove];
        actionButtons.forEach((button) => {
          button.addEventListener("pointerdown", (event) => event.stopPropagation());
          button.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
          });
        });
        duplicate.addEventListener("click", () =>
          void duplicateNextgenActionStep(duplicate, context),
        );
        if (copyPasteEnabled) {
          copy.addEventListener("click", () =>
            void copyNextgenActionStep(copy, context),
          );
        }
        remove.addEventListener("click", () =>
          openNextgenActionStepDeleteDialog(remove, context),
        );
        toolbar.append(...actionButtons);
        node.appendChild(toolbar);
        void installNextgenActionScopeMenu(toolbar, context);
    });
  }

  function nodeContainsNextgenActionElement(node, selector) {
    return (
      node instanceof Element &&
      (node.matches(selector) || Boolean(node.querySelector(selector)))
    );
  }

  function scheduleNextgenActionStepEnhancements(mutations) {
    const actionNodeSelector =
      ".react-flow__node-step[data-id], .react-flow__node-yieldsAll[data-id]";
    const drawerSelector =
      '[role="dialog"] button[data-test="cancel-step"], [role="dialog"] button[data-test="save-step"]';
    for (const mutation of mutations) {
      const targetActionNode =
        mutation.target instanceof Element
          ? mutation.target.closest(actionNodeSelector)
          : mutation.target.parentElement?.closest(actionNodeSelector);
      if (targetActionNode && mutation.removedNodes.length) {
        nextgenPendingActionStepNodes.add(targetActionNode);
      }
      mutation.addedNodes.forEach((node) => {
        if (nodeContainsNextgenActionElement(node, actionNodeSelector)) {
          if (node instanceof Element && node.matches(actionNodeSelector)) {
            nextgenPendingActionStepNodes.add(node);
          } else if (node instanceof Element) {
            node
              .querySelectorAll(actionNodeSelector)
              .forEach((actionNode) => nextgenPendingActionStepNodes.add(actionNode));
          }
        }
        if (nodeContainsNextgenActionElement(node, drawerSelector)) {
          nextgenActionStepDrawerRefreshPending = true;
        }
        if (
          String(node?.textContent || "").includes(
            NEXTGEN_ACTION_STEP_UPDATE_NOTICE,
          )
        ) {
          nextgenActionStepDrawerRefreshPending = true;
        }
        if (
          nextgenActionStepPasteShortcutActive &&
          nodeContainsNextgenActionElement(node, ".react-flow__edge")
        ) {
          nextgenActionStepEdgeRefreshPending = true;
        }
      });
      mutation.removedNodes.forEach((node) => {
        if (nodeContainsNextgenActionElement(node, actionNodeSelector)) {
          nextgenActionStepMenuCleanupPending = true;
        }
      });
    }
    if (
      nextgenPendingActionStepNodes.size === 0 &&
      !nextgenActionStepDrawerRefreshPending &&
      !nextgenActionStepEdgeRefreshPending &&
      !nextgenActionStepMenuCleanupPending
    ) {
      return;
    }
    if (nextgenActionStepEnhancementFrame) return;
    nextgenActionStepEnhancementFrame = window.requestAnimationFrame(() => {
      nextgenActionStepEnhancementFrame = 0;
      const actionNodes = Array.from(nextgenPendingActionStepNodes);
      nextgenPendingActionStepNodes.clear();
      if (nextgenActionStepMenuCleanupPending) {
        nextgenActionStepMenuCleanupPending = false;
        cleanupDetachedNextgenActionScopeMenus();
      }
      if (nextgenActionStepDrawerRefreshPending) {
        nextgenActionStepDrawerRefreshPending = false;
        installNextgenDuplicateActionStepButton();
      }
      if (actionNodes.length) installNextgenActionStepQuickActions(actionNodes);
      if (nextgenActionStepEdgeRefreshPending) {
        nextgenActionStepEdgeRefreshPending = false;
        void installNextgenActionStepEdgePasteButtons();
      }
    });
  }

  function installNextgenActionStepEnhancements() {
    if (getSettingValue("nextgenDuplicateActionStep")) {
      installNextgenDuplicateActionStepButton();
    } else {
      document
        .querySelectorAll(`[data-test="${NEXTGEN_DUPLICATE_STEP_BUTTON_TEST_ID}"]`)
        .forEach((button) => button.remove());
    }
    if (getSettingValue("nextgenActionStepQuickActions")) {
      const copyPasteEnabled = Boolean(
        getSettingValue("nextgenActionStepCopyPaste"),
      );
      document
        .querySelectorAll(`.${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS}`)
        .forEach((toolbar) => {
          const hasCopyPaste = Boolean(
            toolbar.querySelector(
              'button[data-test="power-browser-quick-copy-step"]',
            ),
          );
          if (hasCopyPaste !== copyPasteEnabled) {
            removeNextgenActionScopeMenuForToolbar(toolbar);
            toolbar.remove();
          }
        });
      installNextgenActionStepQuickActions();
    } else {
      document
        .querySelectorAll(`.${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS}`)
        .forEach((toolbar) => {
          removeNextgenActionScopeMenuForToolbar(toolbar);
          toolbar.remove();
        });
      document
        .getElementById(NEXTGEN_ACTION_STEP_QUICK_ACTIONS_STYLE_ID)
        ?.remove();
    }
    if (getSettingValue("nextgenActionStepCopyPaste")) {
      installNextgenActionStepPasteShortcut();
      if (nextgenActionStepPasteShortcutActive) {
        void installNextgenActionStepEdgePasteButtons();
      }
    } else {
      cleanupNextgenActionStepPasteShortcut();
      cleanupNextgenActionStepEdgePasteButtons();
    }
  }

  function compareNextgenActionFunctionVersions(left, right) {
    return String(left || "").localeCompare(String(right || ""), undefined, {
      numeric: true,
      sensitivity: "base",
    });
  }

  function ensureNextgenActionStepUpdateStyles() {
    ensurePowerBrowserStyle(
      NEXTGEN_UPDATE_STEP_STYLE_ID,
      `
      .power-browser-action-step-update-button{border-color:#2563eb!important;background:#eff6ff!important;color:#1d4ed8!important;font-weight:600!important}
      .power-browser-action-step-update-button:hover:not(:disabled){border-color:#1d4ed8!important;background:#dbeafe!important;color:#1e40af!important}
      .power-browser-action-step-update-overlay{position:fixed;inset:0;z-index:2147483004;display:flex;align-items:flex-start;justify-content:center;padding:112px 24px 24px;background:rgba(17,24,39,.45);box-sizing:border-box}
      .power-browser-action-step-update-overlay[aria-hidden="true"]{display:none}
      .power-browser-action-step-update-dialog{position:relative;display:grid;width:min(600px,calc(100vw - 48px));min-height:210px;gap:16px;padding:32px;border-radius:4px;background:#fff;box-shadow:0 20px 50px rgba(15,23,42,.24);color:#111827;box-sizing:border-box}
      .power-browser-action-step-update-dialog[aria-hidden="true"]{display:none}
      .power-browser-action-step-update-dialog h2{width:calc(100% - 40px);margin:0;font-size:20px;font-weight:700;line-height:1.25}
      .power-browser-action-step-update-dialog p{margin:0;color:#4b5563;font-size:14px;line-height:1.5}
      .power-browser-action-step-update-error{padding:10px 12px;border:1px solid #fecaca;border-radius:4px;background:#fef2f2;color:#b91c1c!important}
      .power-browser-action-step-update-error[hidden]{display:none}
      .power-browser-action-step-update-actions{display:flex;align-items:center;justify-content:space-between;gap:8px}
      .power-browser-action-step-update-actions button{display:inline-flex;align-items:center;justify-content:center;height:40px;padding:0 16px;border:1px solid;border-radius:4px;font-family:inherit;font-size:14px;font-weight:400;cursor:pointer}
      .power-browser-action-step-update-cancel{border-color:#f3f4f6!important;background:#f9fafb;color:#111827}
      .power-browser-action-step-update-cancel:hover{border-color:#e5e7eb!important;background:#f3f4f6}
      .power-browser-action-step-update-confirm{border-color:#2563eb!important;background:#2563eb;color:#fff}
      .power-browser-action-step-update-confirm:hover:not(:disabled){border-color:#1d4ed8!important;background:#1d4ed8}
      .power-browser-action-step-update-close{position:absolute;top:32px;right:32px;display:flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:0;border-radius:4px;background:transparent;cursor:pointer}
      .power-browser-action-step-update-close:hover{background:#f9fafb}
      .power-browser-action-step-update-close svg{width:12px;height:12px;fill:#374151}
      .power-browser-action-step-update-dialog button:disabled{cursor:wait;opacity:.5}
    `,
    );
  }

  function closeNextgenActionStepUpdateDialog() {
    const state = nextgenActionStepUpdateDialogState;
    if (!state || state.busy) return;
    state.sourceButton = null;
    state.error.hidden = true;
    state.error.textContent = "";
    closePowerBrowserModal(state.dialog);
  }

  function showNextgenActionStepUpdateError(message) {
    const state = nextgenActionStepUpdateDialogState;
    if (!state) return;
    state.error.textContent = message;
    state.error.hidden = false;
  }

  async function confirmNextgenActionStepUpdate() {
    const state = nextgenActionStepUpdateDialogState;
    if (!state?.sourceButton || state.busy) return;
    state.busy = true;
    state.cancel.disabled = true;
    state.confirm.disabled = true;
    state.close.disabled = true;
    state.error.hidden = true;
    state.confirm.textContent = "Updating...";
    const updated = await updateNextgenActionStepVersion(state.sourceButton);
    state.busy = false;
    state.cancel.disabled = false;
    state.confirm.disabled = false;
    state.close.disabled = false;
    state.confirm.textContent = "Update";
    if (updated) closeNextgenActionStepUpdateDialog();
  }

  function ensureNextgenActionStepUpdateDialog() {
    if (nextgenActionStepUpdateDialogState?.dialog.isConnected) {
      return nextgenActionStepUpdateDialogState;
    }
    ensureNextgenActionStepUpdateStyles();
    const error = el("p", {
      className: "power-browser-action-step-update-error",
      role: "alert",
      hidden: true,
    });
    nextgenActionStepUpdateDialogState = {
      ...createNextgenActionStepConfirmDialog({
        classPrefix: "power-browser-action-step-update",
        idPrefix: "power-browser-update-step",
        title: "Update this action step (BETA)",
        description:
          "Power Browser will replace this step with the newest version while preserving its label, compatible options, variables and references. Review the step afterward if the new version introduces additional options.",
        content: error,
        confirmLabel: "Update",
        confirmTestId: "power-browser-confirm-update-step",
        onClose: closeNextgenActionStepUpdateDialog,
        onConfirm: confirmNextgenActionStepUpdate,
      }),
      error,
      sourceButton: null,
      busy: false,
    };
    return nextgenActionStepUpdateDialogState;
  }

  function openNextgenActionStepUpdateDialog(button) {
    const state = ensureNextgenActionStepUpdateDialog();
    state.sourceButton = button;
    state.error.hidden = true;
    state.error.textContent = "";
    openNextgenActionStepConfirmDialog(
      state,
      closeNextgenActionStepUpdateDialog,
      "Update action step confirmation opened.",
    );
  }

  async function resolveNextgenActionStepUpdate(actionStep) {
    const current = getNextgenActionStepFunctionDescriptor(actionStep);
    if (!current?.value?.name || !current.value.version) {
      throw new Error("The current action function and version were not returned.");
    }
    const latest = (
      await listNextgenActionFunctions("PowerBrowserResolveActionStepUpdate")
    )
      .filter(
        (candidate) =>
          candidate.type === current.type &&
          candidate.name === current.value.name &&
          compareNextgenActionFunctionVersions(
            candidate.version,
            current.value.version,
          ) > 0,
      )
      .sort((left, right) =>
        compareNextgenActionFunctionVersions(right.version, left.version),
      )[0];
    if (!latest) {
      throw new Error("A newer compatible action function was not found.");
    }
    return { current, latest };
  }

  function parseNextgenActionStepSerializedValue(value) {
    if (typeof value !== "string") return structuredClone(value || {});
    const trimmed = value.trim();
    if (!trimmed || !/^[\[{]/.test(trimmed)) return value;
    try {
      return JSON.parse(trimmed);
    } catch {
      return value;
    }
  }

  function serializeNextgenActionStepValue(value) {
    return typeof value === "string" ? value : JSON.stringify(value || {});
  }

  function createNextgenActionStepReferenceMigrations(
    action,
    sourceStepId,
    replacements,
  ) {
    const replacedVariableIds = new Set(replacements.keys());
    const pathsByOwner = new Map();
    for (const path of action.actionStepPaths || []) {
      if (!pathsByOwner.has(path.actionStepId)) {
        pathsByOwner.set(path.actionStepId, []);
      }
      pathsByOwner.get(path.actionStepId).push(path);
    }
    const migrations = [];
    for (const step of action.actionSteps || []) {
      if (step.id === sourceStepId) continue;
      const originalFunctionOptions = parseNextgenActionStepSerializedValue(
        step.functionOptions,
      );
      const nextFunctionOptions = replaceNextgenActionStepValueIds(
        structuredClone(originalFunctionOptions),
        replacements,
      );
      const functionOptionsChanged =
        JSON.stringify(nextFunctionOptions) !==
        JSON.stringify(originalFunctionOptions);
      const originalPaths = pathsByOwner.get(step.id) || [];
      const nextPaths = originalPaths.map((path) =>
        toNextgenActionStepPathInput(
          path,
          serializeNextgenActionStepValue(
            replaceNextgenActionStepValueIds(
              parseNextgenActionStepSerializedValue(path.options),
              replacements,
            ),
          ),
        ),
      );
      const pathsChanged = originalPaths.some((path) =>
        hasNextgenActionStepValueId(
          parseNextgenActionStepSerializedValue(path.options),
          replacedVariableIds,
        ),
      );
      if (!functionOptionsChanged && !pathsChanged) continue;
      const forward = { id: step.id };
      const rollback = { id: step.id };
      if (functionOptionsChanged) {
        forward.functionOptions = JSON.stringify(nextFunctionOptions || {});
        rollback.functionOptions = serializeNextgenActionStepValue(
          originalFunctionOptions,
        );
      }
      if (pathsChanged) {
        forward.actionStepPaths = nextPaths;
        rollback.actionStepPaths = originalPaths.map((path) =>
          toNextgenActionStepPathInput(
            path,
            serializeNextgenActionStepValue(path.options),
          ),
        );
      }
      migrations.push({ forward, rollback });
    }
    return migrations;
  }

  async function applyNextgenActionStepReferenceInput(input) {
    await requestNextgenActionStepGraphql(
      "PowerBrowserMigrateUpdatedActionStepReferences",
      `mutation PowerBrowserMigrateUpdatedActionStepReferences($input: UpdateActionStepInput!) {
        updateActionStep(input: $input) { id }
      }`,
      { input },
    );
  }

  async function updateNextgenActionStepVersion(button) {
    const context = getNextgenEditedActionStepContext();
    if (!context || button.disabled) return false;
    const originalText = button.textContent;
    const appliedMigrations = [];
    let replacementStepId = null;
    let sourceDeleted = false;
    button.disabled = true;
    button.textContent = "Updating...";
    try {
      const source = await fetchNextgenActionStepForDuplication(
        context.actionId,
        context.stepId,
      );
      if (!source.actionStep || !source.action) {
        throw new Error("The current action step was not returned.");
      }
      const action = await fetchNextgenActionCanvas(context.actionId);
      if (!action) throw new Error("The current action was not returned.");
      if (
        source.actionStep.actionStepPaths?.length ||
        action.actionSteps.some((step) => step.parentId === context.stepId) ||
        action.actionStepPaths.some(
          (path) => path.actionStepId === context.stepId,
        )
      ) {
        throw new Error(
          "Scoped action steps cannot be updated automatically yet.",
        );
      }
      const { current, latest } = await resolveNextgenActionStepUpdate(
        source.actionStep,
      );
      const replacementSource = structuredClone(source);
      const replacementFunction = getNextgenActionStepFunctionDescriptor(
        replacementSource.actionStep,
      );
      replacementFunction.value.id = latest.id;
      replacementFunction.value.version = latest.version;
      const sourceVariables = await getNextgenSourceActionStepVariables(source);
      const workerButton = document.createElement("button");
      const replacement = await duplicateNextgenActionStep(
        workerButton,
        context,
        replacementSource,
        "after",
        true,
      );
      if (!replacement?.stepId) {
        throw new Error("The updated replacement step was not created.");
      }
      replacementStepId = replacement.stepId;
      const migrations = createNextgenActionStepReferenceMigrations(
        action,
        context.stepId,
        replacement.replacements,
      );
      for (const migration of migrations) {
        await applyNextgenActionStepReferenceInput(migration.forward);
        appliedMigrations.push(migration);
      }
      await requestNextgenActionStepGraphql(
        "PowerBrowserReplaceOutdatedActionStep",
        `mutation PowerBrowserReplaceOutdatedActionStep($deleteInput: DeleteActionStepInput) {
          deleteActionStep(input: $deleteInput)
        }`,
        {
          deleteInput: { id: context.stepId },
        },
      );
      sourceDeleted = true;
      const sourcePosition = action.actionSteps.find(
        (step) => step.id === context.stepId,
      );
      const siblingMoveInput = action.actionSteps
        .filter(
          (step) =>
            (step.parentId || null) === (sourcePosition?.parentId || null) &&
            (step.actionStepPathId || null) ===
              (sourcePosition?.actionStepPathId || null),
        )
        .sort((left, right) => Number(left.index) - Number(right.index))
        .map((step, index) => ({
          id: step.id === context.stepId ? replacementStepId : step.id,
          index: index + 1,
          parentId: step.parentId || null,
          actionStepPathId: step.actionStepPathId || null,
        }));
      try {
        await requestNextgenActionStepGraphql(
          "PowerBrowserReorderUpdatedActionStep",
          `mutation PowerBrowserReorderUpdatedActionStep($input: [MoveActionStepsInput]) {
            moveActionSteps(input: $input)
          }`,
          { input: siblingMoveInput },
        );
      } catch (reorderError) {
        console.warn(
          "[Power Browser] The updated step was created, but its sibling indexes could not be normalized.",
          reorderError,
        );
      }
      const renamedVariables = sourceVariables
        .map((variable) => {
          const replacementId = replacement.replacements.get(variable.id);
          return replacementId
            ? {
                actionId: context.actionId,
                actionStepId: replacementStepId,
                name: variable.name,
                delete: false,
                id: replacementId,
                kind: variable.kind,
                scope: variable.scope,
                options: serializeNextgenActionStepValue(variable.options),
              }
            : null;
        })
        .filter(Boolean);
      if (renamedVariables.length) {
        await requestNextgenActionStepGraphql(
          "PowerBrowserRestoreUpdatedActionStepVariableNames",
          `mutation PowerBrowserRestoreUpdatedActionStepVariableNames($input: UpdateActionStepInput!) {
            updateActionStep(input: $input) { id }
          }`,
          {
            input: {
              id: replacementStepId,
              variables: renamedVariables,
            },
          },
        );
      }
      await refreshNextgenActionCanvas(
        context.actionId,
        context.stepId,
        "removed",
        true,
      );
      announcePowerBrowser(
        `${current.value.name} updated from ${current.value.version} to ${latest.version}.`,
      );
      return true;
    } catch (error) {
      if (!sourceDeleted && replacementStepId) {
        try {
          const currentAction = await fetchNextgenActionCanvas(
            context.actionId,
          );
          sourceDeleted = !currentAction?.actionSteps?.some(
            (step) => step.id === context.stepId,
          );
        } catch (verificationError) {
          console.error(
            "[Power Browser] Unable to verify the original step before rollback.",
            verificationError,
          );
        }
      }
      if (!sourceDeleted) {
        for (const migration of appliedMigrations.reverse()) {
          try {
            await applyNextgenActionStepReferenceInput(migration.rollback);
          } catch (rollbackError) {
            console.error(
              "[Power Browser] Unable to roll back an updated step reference.",
              rollbackError,
            );
          }
        }
        if (replacementStepId) {
          try {
            await requestNextgenActionStepGraphql(
              "PowerBrowserRollbackActionStepUpdate",
              `mutation PowerBrowserRollbackActionStepUpdate($input: DeleteActionStepInput) {
                deleteActionStep(input: $input)
              }`,
              { input: { id: replacementStepId } },
            );
            await refreshNextgenActionCanvas(
              context.actionId,
              replacementStepId,
              "removed",
              false,
            );
          } catch (rollbackError) {
            console.error(
              "[Power Browser] Unable to remove a failed replacement step.",
              rollbackError,
            );
          }
        }
      }
      console.error("[Power Browser] Unable to update action step.", {
        ...context,
        error,
      });
      showNextgenActionStepUpdateError(
        sourceDeleted
          ? "The step was updated, but the canvas could not refresh. Reload the page to see the result."
          : `Unable to update this action step: ${getPowerBrowserErrorMessage(error)}`,
      );
      return false;
    } finally {
      if (button.isConnected) {
        button.disabled = false;
        button.textContent = originalText;
      }
    }
  }

  function hasNextgenActionStepUpdateNotice(dialog) {
    return String(dialog?.textContent || "").includes(
      NEXTGEN_ACTION_STEP_UPDATE_NOTICE,
    );
  }

  function installNextgenDuplicateActionStepButton() {
    if (!getNextgenEditedActionStepContext()) {
      document
        .querySelectorAll(
          `[data-test="${NEXTGEN_DUPLICATE_STEP_BUTTON_TEST_ID}"], [data-test="${NEXTGEN_UPDATE_STEP_BUTTON_TEST_ID}"]`,
        )
        .forEach((button) => button.remove());
      return;
    }
    const cancel = document.querySelector(
      '[role="dialog"] button[data-test="cancel-step"]',
    );
    const save = document.querySelector(
      '[role="dialog"] button[data-test="save-step"]',
    );
    if (!cancel || !save) return;
    if (
      !document.querySelector(
        `[data-test="${NEXTGEN_DUPLICATE_STEP_BUTTON_TEST_ID}"]`,
      )
    ) {
      const button = cancel.cloneNode(true);
      button.dataset.test = NEXTGEN_DUPLICATE_STEP_BUTTON_TEST_ID;
      button.textContent = "Duplicate";
      button.addEventListener("click", () =>
        void duplicateNextgenActionStep(button),
      );
      cancel.parentElement.insertBefore(button, cancel);
    }
    const dialog = save.closest('[role="dialog"]');
    const existingUpdate = document.querySelector(
      `[data-test="${NEXTGEN_UPDATE_STEP_BUTTON_TEST_ID}"]`,
    );
    if (!hasNextgenActionStepUpdateNotice(dialog)) {
      existingUpdate?.remove();
      return;
    }
    if (!existingUpdate) {
      ensureNextgenActionStepUpdateStyles();
      const update = cancel.cloneNode(true);
      update.dataset.test = NEXTGEN_UPDATE_STEP_BUTTON_TEST_ID;
      update.classList.add("power-browser-action-step-update-button");
      update.textContent = "Update";
      update.addEventListener("click", () =>
        openNextgenActionStepUpdateDialog(update),
      );
      save.parentElement.insertBefore(update, save.nextSibling);
    }
  }

  function cleanupNextgenDuplicateActionStep() {
    nextgenDuplicateActionStepObserver?.disconnect();
    nextgenDuplicateActionStepObserver = null;
    if (nextgenActionStepEnhancementFrame) {
      window.cancelAnimationFrame(nextgenActionStepEnhancementFrame);
      nextgenActionStepEnhancementFrame = 0;
    }
    nextgenPendingActionStepNodes.clear();
    nextgenActionStepDrawerRefreshPending = false;
    nextgenActionStepEdgeRefreshPending = false;
    nextgenActionStepMenuCleanupPending = false;
    document
      .querySelectorAll(
        `[data-test="${NEXTGEN_DUPLICATE_STEP_BUTTON_TEST_ID}"], [data-test="${NEXTGEN_UPDATE_STEP_BUTTON_TEST_ID}"]`,
      )
      .forEach((button) => button.remove());
    document
      .querySelectorAll(`.${NEXTGEN_ACTION_STEP_QUICK_ACTIONS_CLASS}`)
      .forEach((toolbar) => {
        removeNextgenActionScopeMenuForToolbar(toolbar);
        toolbar.remove();
      });
    document
      .querySelectorAll(".power-browser-action-scope-menu")
      .forEach((menu) => menu.remove());
    removeNextgenActionScopeMenuListeners();
    if (nextgenActionStepDeleteDialogState) {
      nextgenActionStepDeleteDialogState.busy = false;
      closeNextgenActionStepDeleteDialog();
      nextgenActionStepDeleteDialogState.overlay.remove();
      nextgenActionStepDeleteDialogState = null;
    }
    if (nextgenActionStepUpdateDialogState) {
      nextgenActionStepUpdateDialogState.busy = false;
      closeNextgenActionStepUpdateDialog();
      nextgenActionStepUpdateDialogState.overlay.remove();
      nextgenActionStepUpdateDialogState = null;
    }
    document.getElementById(NEXTGEN_ACTION_STEP_QUICK_ACTIONS_STYLE_ID)?.remove();
    document.getElementById(NEXTGEN_UPDATE_STEP_STYLE_ID)?.remove();
    cleanupNextgenActionStepPasteShortcut();
    cleanupNextgenActionStepEdgePasteButtons();
    removeNextgenActionScopeHooks();
  }

  function removeNextgenActionScopeHooks() {
    if (!nextgenActionScopeHooksInstalled) return;
    nextgenActionScopeHooksInstalled = false;
    const bridge = getNextgenActionRuntimeBridge();
    if (bridge) {
      // Replace rather than splice: an in-flight fetch keeps its own hook list.
      bridge.actionMutationHooks = bridge.actionMutationHooks.filter(
        (hook) => hook !== nextgenActionScopeMutationHook,
      );
      bridge.graphqlResponseHooks = bridge.graphqlResponseHooks.filter(
        (hook) => hook !== nextgenActionScopeGraphqlResponseHook,
      );
    }
    // Nothing invalidates the scope cache while the hooks are removed.
    invalidateNextgenActionScopeData();
  }

  function applyNextgenDuplicateActionStepSetting() {
    const bridge = getNextgenActionRuntimeBridge();
    if (
      bridge &&
      getSettingValue("nextgenActionStepQuickActions") &&
      !nextgenActionScopeHooksInstalled
    ) {
      if (!bridge.actionMutationHooks.includes(nextgenActionScopeMutationHook)) {
        bridge.actionMutationHooks.push(nextgenActionScopeMutationHook);
      }
      if (
        !bridge.graphqlResponseHooks.includes(
          nextgenActionScopeGraphqlResponseHook,
        )
      ) {
        bridge.graphqlResponseHooks.push(nextgenActionScopeGraphqlResponseHook);
      }
      nextgenActionScopeHooksInstalled = true;
    }
    if (
      !getSettingValue("nextgenDuplicateActionStep") &&
      !getSettingValue("nextgenActionStepQuickActions") &&
      !getSettingValue("nextgenActionStepCopyPaste")
    ) {
      cleanupNextgenDuplicateActionStep();
      return;
    }
    installNextgenActionStepEnhancements();
    if (!nextgenDuplicateActionStepObserver) {
      nextgenDuplicateActionStepObserver = new MutationObserver(
        scheduleNextgenActionStepEnhancements,
      );
      nextgenDuplicateActionStepObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }
  }
  const NEXTGEN_ACTION_HISTORY_CONTROLS_CLASS =
    "power-browser-action-history-controls";
  const NEXTGEN_ACTION_HISTORY_MINIMAP_CLASS =
    "power-browser-action-history-minimap";
  const NEXTGEN_ACTION_VERSIONS_KEY =
    "powerBrowserNextgenActionVersionsV1";
  const NEXTGEN_ACTION_HISTORY_STORAGE_KEY =
    "powerBrowserNextgenActionHistoryV1";
  const nextgenActionHistoryByAction = new Map();
  const nextgenNestedActionCanvasRefreshTimers = new Map();
  const nextgenActionHistoryHook = {
    before: captureNextgenActionHistoryBeforeMutation,
    after: captureNextgenActionHistoryAfterMutation,
  };
  let nextgenActionHistoryHookInstalled = false;
  let nextgenActionHistoryDialogState = null;
  let nextgenActionVersionDialogState = null;
  let nextgenActionHistoryInstallFrame = 0;
  GM_addValueChangeListener(
    NEXTGEN_ACTION_HISTORY_STORAGE_KEY,
    (_key, _oldValue, _newValue, remote) => {
      if (!remote) return;
      nextgenActionHistoryByAction.clear();
      updateNextgenActionHistoryControls();
      renderNextgenActionHistoryDialog();
    },
  );
  GM_addValueChangeListener(
    NEXTGEN_ACTION_VERSIONS_KEY,
    (_key, _oldValue, _newValue, remote) => {
      if (remote) renderNextgenActionVersionDialog();
    },
  );

  function getNextgenActionHistoryLimit() {
    const value = Math.floor(
      Number(getSettingValue("nextgenActionStepHistoryLength")),
    );
    return Number.isFinite(value) ? Math.min(50, Math.max(1, value)) : 20;
  }

  function getNextgenActionStorageScopeKey(actionId) {
    return `${location.hostname.toLowerCase()}:${actionId}`;
  }

  function getNextgenLegacyActionStorageScopeKeys(actionId) {
    const identifier = currentPowerBrowserContext?.identifier;
    return identifier
      ? [`${identifier}:${actionId}`].filter(
          (key) => key !== getNextgenActionStorageScopeKey(actionId),
        )
      : [];
  }

  function readNextgenActionHistoryState(actionId) {
    const stored = GM_getValue(NEXTGEN_ACTION_HISTORY_STORAGE_KEY, {});
    const scopeKey = getNextgenActionStorageScopeKey(actionId);
    const saved = stored?.[scopeKey];
    if (!saved || saved.schemaVersion !== 1) {
      return { actionId, undo: [], redo: [], busy: false };
    }
    const limit = getNextgenActionHistoryLimit();
    const undo = Array.isArray(saved.undo)
      ? structuredClone(saved.undo).slice(-limit)
      : [];
    const redo = Array.isArray(saved.redo)
      ? structuredClone(saved.redo).slice(-limit)
      : [];
    if (undo.length || redo.length) {
      console.info("[Power Browser] Restored persisted action-step history.", {
        actionId,
        undoDepth: undo.length,
        redoDepth: redo.length,
      });
    }
    return {
      actionId,
      undo,
      redo,
      busy: false,
    };
  }

  function persistNextgenActionHistoryState(actionId, state) {
    const stored = GM_getValue(NEXTGEN_ACTION_HISTORY_STORAGE_KEY, {});
    const scopeKey = getNextgenActionStorageScopeKey(actionId);
    try {
      GM_setValue(NEXTGEN_ACTION_HISTORY_STORAGE_KEY, {
        ...(stored && typeof stored === "object" ? stored : {}),
        [scopeKey]: {
          schemaVersion: 1,
          updatedAt: new Date().toISOString(),
          undo: state.undo,
          redo: state.redo,
        },
      });
    } catch (error) {
      console.error("[Power Browser] Unable to persist action-step history.", {
        actionId,
        error,
      });
    }
  }

  function getNextgenActionHistoryState(actionId) {
    const scopeKey = getNextgenActionStorageScopeKey(actionId);
    if (!nextgenActionHistoryByAction.has(scopeKey)) {
      nextgenActionHistoryByAction.set(
        scopeKey,
        readNextgenActionHistoryState(actionId),
      );
    }
    return nextgenActionHistoryByAction.get(scopeKey);
  }

  function getNextgenActionMutationInput(details) {
    const variables = details.variables || {};
    if (details.mutationType === "create") {
      return variables.createActionStepInput || variables.createInput || null;
    }
    if (details.mutationType === "update") {
      return variables.updateInput || null;
    }
    return variables.deleteActionStepInput || variables.deleteInput || null;
  }

  function scheduleNextgenNestedActionCanvasRefresh(actionId, stepId) {
    clearTimeout(nextgenNestedActionCanvasRefreshTimers.get(actionId));
    const timer = setTimeout(async () => {
      nextgenNestedActionCanvasRefreshTimers.delete(actionId);
      try {
        await refreshNextgenActionCanvas(actionId, stepId, "added", false);
        console.info(
          "[Power Browser] Nested action step found in the refreshed canvas.",
          { actionId, stepId },
        );
      } catch (error) {
        console.error(
          "[Power Browser] Unable to refresh the canvas after creating a nested action step.",
          { actionId, stepId, error },
        );
      }
    }, 0);
    nextgenNestedActionCanvasRefreshTimers.set(actionId, timer);
  }

  function resolveNextgenActionHistoryActionId(stepId, explicitActionId) {
    if (explicitActionId) return explicitActionId;
    const routeActionId = getCurrentActionId();
    if (routeActionId) return routeActionId;
    const bridge = getNextgenActionRuntimeBridge();
    for (const store of getNextgenActionReduxStores(bridge)) {
      try {
        const action = store.getState()?.action?.action;
        if (action?.actionSteps?.some((step) => step.id === stepId)) {
          return action.id;
        }
      } catch {
        // Ignore stores that are being replaced during route transitions.
      }
    }
    return null;
  }

  function createNextgenActionStepSnapshot(source, stepId) {
    const position = source.action?.actionSteps?.find(
      (step) => step.id === stepId,
    );
    if (!source.actionStep || !position) return null;
    return {
      actionStep: structuredClone(source.actionStep),
      actionStepVariables: {
        results: structuredClone(source.actionStepVariables?.results || []),
      },
      position: structuredClone(position),
    };
  }

  async function captureNextgenActionStepSnapshot(actionId, stepId) {
    const source = await fetchNextgenActionStepForDuplication(actionId, stepId);
    if (!source.actionStep) return null;
    source.actionStepVariables = {
      results: await getNextgenSourceActionStepVariables(source),
    };
    return createNextgenActionStepSnapshot(source, stepId);
  }

  async function captureNextgenActionStepTree(actionId, rootStepId) {
    const rootSource = await fetchNextgenActionStepForDuplication(
      actionId,
      rootStepId,
    );
    if (!rootSource.actionStep) return [];
    rootSource.actionStepVariables = {
      results: await getNextgenSourceActionStepVariables(rootSource),
    };
    const actionSteps = rootSource.action?.actionSteps || [];
    const pathOwners = new Map(
      (rootSource.action?.actionStepPaths || []).map((path) => [
        path.id,
        path.actionStepId,
      ]),
    );
    const stepIds = new Set([rootStepId]);
    let added = true;
    while (added) {
      added = false;
      actionSteps.forEach((step) => {
        const ownerStepId =
          step.parentId || pathOwners.get(step.actionStepPathId) || null;
        if (ownerStepId && stepIds.has(ownerStepId) && !stepIds.has(step.id)) {
          stepIds.add(step.id);
          added = true;
        }
      });
    }
    const snapshots = [];
    const rootSnapshot = createNextgenActionStepSnapshot(
      rootSource,
      rootStepId,
    );
    if (rootSnapshot) snapshots.push(rootSnapshot);
    for (const stepId of stepIds) {
      if (stepId === rootStepId) continue;
      const snapshot = await captureNextgenActionStepSnapshot(actionId, stepId);
      if (snapshot) snapshots.push(snapshot);
    }
    return snapshots;
  }

  async function captureNextgenActionGraphSnapshot(actionId) {
    const action = await fetchNextgenActionCanvas(actionId);
    if (!action) throw new Error("The action was not returned.");
    const snapshots = [];
    for (const position of action.actionSteps || []) {
      const snapshot = await captureNextgenActionStepSnapshot(
        actionId,
        position.id,
      );
      if (snapshot) snapshots.push(snapshot);
    }
    return {
      action: {
        id: action.id,
        name: action.name,
      },
      snapshots,
    };
  }

  function getStoredNextgenActionVersions(actionId) {
    const stored = GM_getValue(NEXTGEN_ACTION_VERSIONS_KEY, {});
    const scopeKey = getNextgenActionStorageScopeKey(actionId);
    let versions = stored?.[scopeKey];
    if (!Array.isArray(versions)) {
      const legacyKeys = new Set([
        ...getNextgenLegacyActionStorageScopeKeys(actionId),
        ...Object.keys(stored || {}).filter(
          (key) => key !== scopeKey && key.endsWith(`:${actionId}`),
        ),
      ]);
      const migrated = [...legacyKeys]
        .flatMap((legacyKey) =>
          Array.isArray(stored?.[legacyKey]) ? stored[legacyKey] : [],
        )
        .filter(
          (version, index, all) =>
            version?.id &&
            all.findIndex((candidate) => candidate?.id === version.id) === index,
        );
      if (migrated.length) {
        versions = migrated;
        GM_setValue(NEXTGEN_ACTION_VERSIONS_KEY, {
          ...(stored && typeof stored === "object" ? stored : {}),
          [scopeKey]: versions,
        });
        console.info("[Power Browser] Migrated saved action versions.", {
          actionId,
          legacyKeys: [...legacyKeys],
          to: scopeKey,
          versionCount: versions.length,
        });
      }
    }
    return Array.isArray(versions)
      ? versions.filter(
          (version) =>
            version?.schemaVersion === 1 &&
            version.id &&
            Array.isArray(version.snapshots),
        )
      : [];
  }

  function setStoredNextgenActionVersions(actionId, versions) {
    const stored = GM_getValue(NEXTGEN_ACTION_VERSIONS_KEY, {});
    GM_setValue(NEXTGEN_ACTION_VERSIONS_KEY, {
      ...(stored && typeof stored === "object" ? stored : {}),
      [getNextgenActionStorageScopeKey(actionId)]: versions,
    });
  }

  async function captureNextgenActionHistoryBeforeMutation(details) {
    const recordHistory = Boolean(
      getSettingValue("nextgenActionStepHistory"),
    );
    if (!recordHistory && details.mutationType !== "create") return null;
    const input = getNextgenActionMutationInput(details);
    const stepId = input?.id;
    if (!stepId) return null;
    const actionId = resolveNextgenActionHistoryActionId(
      stepId,
      input.actionId,
    );
    if (
      !actionId ||
      (recordHistory && getNextgenActionHistoryState(actionId).busy)
    ) {
      return null;
    }
    const before = recordHistory
      ? details.mutationType === "create"
        ? []
        : details.mutationType === "delete"
          ? await captureNextgenActionStepTree(actionId, stepId)
          : [await captureNextgenActionStepSnapshot(actionId, stepId)].filter(
              Boolean,
            )
      : [];
    return {
      actionId,
      stepId,
      mutationType: details.mutationType,
      operationName: details.operationName,
      before,
      recordHistory,
      isNestedCreate:
        details.mutationType === "create" &&
        Boolean(input.parentId || input.actionStepPathId),
    };
  }

  async function captureNextgenActionHistoryAfterMutation(details, capture) {
    if (!capture) return;
    try {
      if (
        !capture.recordHistory ||
        !getSettingValue("nextgenActionStepHistory")
      ) {
        return;
      }
      const after =
        details.mutationType === "delete"
          ? []
          : [
              await captureNextgenActionStepSnapshot(
                capture.actionId,
                capture.stepId,
              ),
            ].filter(Boolean);
      if (JSON.stringify(capture.before) === JSON.stringify(after)) return;
      const state = getNextgenActionHistoryState(capture.actionId);
      const {
        recordHistory: _recordHistory,
        isNestedCreate: _isNestedCreate,
        ...historyCapture
      } = capture;
      state.undo.push({
        ...historyCapture,
        after,
        recordedAt: Date.now(),
      });
      state.undo.splice(
        0,
        Math.max(0, state.undo.length - getNextgenActionHistoryLimit()),
      );
      state.redo.length = 0;
      persistNextgenActionHistoryState(capture.actionId, state);
      console.info("[Power Browser] Action-step history entry recorded.", {
        actionId: capture.actionId,
        stepId: capture.stepId,
        mutationType: capture.mutationType,
        operationName: capture.operationName,
        undoDepth: state.undo.length,
      });
      updateNextgenActionHistoryControls();
      renderNextgenActionHistoryDialog();
    } finally {
      if (capture.isNestedCreate) {
        scheduleNextgenNestedActionCanvasRefresh(
          capture.actionId,
          capture.stepId,
        );
      }
    }
  }

  /**
   * Records one history entry for a step that Power Browser made in several
   * mutations, such as a duplicate. Undo then removes the whole step and
   * redo puts it back as it is now.
   *
   * @param {string} actionId
   * @param {string} stepId
   * @param {string} operationName
   * @returns {Promise<void>}
   */
  async function recordNextgenActionStepCreation(
    actionId,
    stepId,
    operationName,
  ) {
    if (!getSettingValue("nextgenActionStepHistory")) return;
    const state = getNextgenActionHistoryState(actionId);
    if (state.busy) return;
    const snapshot = await captureNextgenActionStepSnapshot(actionId, stepId);
    if (!snapshot) return;
    state.undo.push({
      actionId,
      stepId,
      mutationType: "create",
      operationName,
      before: [],
      after: [snapshot],
      recordedAt: Date.now(),
    });
    state.undo.splice(
      0,
      Math.max(0, state.undo.length - getNextgenActionHistoryLimit()),
    );
    state.redo.length = 0;
    persistNextgenActionHistoryState(actionId, state);
    console.info("[Power Browser] Action-step history entry recorded.", {
      actionId,
      stepId,
      mutationType: "create",
      operationName,
      undoDepth: state.undo.length,
    });
    updateNextgenActionHistoryControls();
    renderNextgenActionHistoryDialog();
  }

  function getNextgenHistorySnapshotParentId(snapshot, snapshotsById) {
    if (snapshot.position.parentId) return snapshot.position.parentId;
    const pathId = snapshot.position.actionStepPathId;
    if (!pathId) return null;
    for (const candidate of snapshotsById.values()) {
      if (
        candidate.actionStep.actionStepPaths?.some((path) => path.id === pathId)
      ) {
        return candidate.actionStep.id;
      }
    }
    return null;
  }

  function getNextgenHistorySnapshotDepth(snapshot, snapshotsById) {
    let depth = 0;
    let parentId = getNextgenHistorySnapshotParentId(snapshot, snapshotsById);
    const seen = new Set();
    while (parentId && snapshotsById.has(parentId) && !seen.has(parentId)) {
      seen.add(parentId);
      depth += 1;
      parentId = getNextgenHistorySnapshotParentId(
        snapshotsById.get(parentId),
        snapshotsById,
      );
    }
    return depth;
  }

  function getNextgenHistoryRestorePlacement(actionSteps, position) {
    const siblings = actionSteps
      .filter(
        (step) =>
          step.id !== position.id &&
          (step.parentId || null) === (position.parentId || null) &&
          (step.actionStepPathId || null) ===
            (position.actionStepPathId || null),
      )
      .sort((left, right) => Number(left.index) - Number(right.index));
    // The step goes back in front of the first sibling at or past its index.
    // Counting places from the start instead would put it one too far for
    // every gap in the indexes before it.
    const restoredIndex = Number(position.index || 1);
    const nextSibling = siblings.findIndex(
      (step) => Number(step.index) >= restoredIndex,
    );
    const insertionIndex = nextSibling < 0 ? siblings.length : nextSibling;
    siblings.splice(insertionIndex, 0, {
      id: position.id,
      parentId: position.parentId || null,
      actionStepPathId: position.actionStepPathId || null,
    });
    return siblings.map((step, index) => ({
      id: step.id,
      index: index + 1,
      parentId: step.parentId || null,
      actionStepPathId: step.actionStepPathId || null,
    }));
  }

  function replaceNextgenHistorySerializedValue(value, replacements) {
    if (typeof value !== "string")
      return JSON.stringify(
        replaceNextgenActionStepValueIds(value || {}, replacements),
      );
    try {
      return JSON.stringify(
        replaceNextgenActionStepValueIds(JSON.parse(value), replacements),
      );
    } catch {
      return replacements.get(value) || value;
    }
  }

  async function ensureNextgenHistoryLocalVariables(
    actionId,
    stepId,
    desiredVariables,
    currentVariables,
    replacements,
  ) {
    const currentIds = new Set(
      currentVariables
        .filter((variable) => variable.scope === "LOCAL")
        .map((variable) => variable.id),
    );
    for (const variable of desiredVariables.filter(
      (item) => item.scope === "LOCAL",
    )) {
      if (currentIds.has(variable.id)) continue;
      const newId = await createNextgenLocalActionVariable(
        "PowerBrowserRestoreActionHistoryLocalVariable",
        actionId,
        stepId,
        variable,
        replaceNextgenHistorySerializedValue(
          variable.options || "{}",
          replacements,
        ),
      );
      if (!newId) throw new Error(`Local variable ${variable.name} was not restored.`);
      replacements.set(variable.id, newId);
    }
  }

  function getNextgenHistoryUpdateVariables(
    actionId,
    stepId,
    desiredVariables,
    currentVariables,
    replacements,
  ) {
    const desired = desiredVariables.filter(
      (variable) => variable.scope !== "LOCAL",
    );
    const desiredIds = new Set(desired.map((variable) => variable.id));
    const variables = desired.map((variable) => ({
      actionId,
      actionStepId: stepId,
      name: variable.name,
      delete: false,
      id: variable.id,
      kind: variable.kind,
      scope: variable.scope,
      options: replaceNextgenHistorySerializedValue(
        variable.options || "{}",
        replacements,
      ),
    }));
    currentVariables
      .filter(
        (variable) =>
          variable.scope !== "LOCAL" && !desiredIds.has(variable.id),
      )
      .forEach((variable) => {
        variables.push({
          actionId,
          actionStepId: stepId,
          name: variable.name,
          delete: true,
          id: variable.id,
          kind: variable.kind,
          scope: variable.scope,
          options: serializeNextgenActionStepValue(variable.options),
        });
      });
    return variables;
  }

  function getNextgenHistoryPathInputs(paths, replacements) {
    return (paths || []).map((path) =>
      toNextgenActionStepPathInput(
        path,
        replaceNextgenHistorySerializedValue(path.options || {}, replacements),
      ),
    );
  }

  async function configureNextgenActionStepFromHistory(
    actionId,
    snapshot,
    replacements = new Map(),
  ) {
    const stepId = snapshot.actionStep.id;
    const current = await fetchNextgenActionStepForDuplication(actionId, stepId);
    const currentVariables = await getNextgenSourceActionStepVariables(current);
    const desiredVariables = snapshot.actionStepVariables?.results || [];
    await ensureNextgenHistoryLocalVariables(
      actionId,
      stepId,
      desiredVariables,
      currentVariables,
      replacements,
    );
    const functionOptions = replaceNextgenActionStepValueIds(
      snapshot.actionStep.functionOptions,
      replacements,
    );
    const paths = getNextgenHistoryPathInputs(
      snapshot.actionStep.actionStepPaths,
      replacements,
    );
    await requestNextgenActionStepGraphql(
      "PowerBrowserRestoreActionHistoryStep",
      `mutation PowerBrowserRestoreActionHistoryStep($updateInput: UpdateActionStepInput!, $toggleSyncInput: ToggleSyncActionStepWithPageComponentInput) {
        updateActionStep(input: $updateInput) { id }
        toggleSyncActionStepWithPageComponent(input: $toggleSyncInput)
      }`,
      {
        updateInput: {
          id: stepId,
          label: snapshot.actionStep.label,
          variables: getNextgenHistoryUpdateVariables(
            actionId,
            stepId,
            desiredVariables,
            currentVariables,
            replacements,
          ),
          functionOptions: JSON.stringify(functionOptions || {}),
          actionStepPaths: paths,
        },
        toggleSyncInput: null,
      },
    );
  }

  async function createNextgenActionStepFromHistory(
    actionId,
    snapshot,
    actionSteps,
    replacements,
  ) {
    const step = snapshot.actionStep;
    const descriptor = getNextgenActionStepFunctionDescriptor(step);
    if (!descriptor?.value?.id) {
      throw new Error("The historical action function is unavailable.");
    }
    const desiredVariables = snapshot.actionStepVariables?.results || [];
    const localIds = new Set(
      desiredVariables
        .filter((variable) => variable.scope === "LOCAL")
        .map((variable) => variable.id),
    );
    const createFunctionOptions = clearNextgenCreateOnlyFunctionOptions(
      replaceNextgenActionStepValueIds(
        structuredClone(step.functionOptions || {}),
        replacements,
      ),
      descriptor.value.options,
      localIds,
    );
    const moveInput = getNextgenHistoryRestorePlacement(
      actionSteps,
      snapshot.position,
    );
    await requestNextgenActionStepGraphql(
      "PowerBrowserRecreateActionHistoryStep",
      `mutation PowerBrowserRecreateActionHistoryStep($createInput: CreateActionStepInput, $moveInput: [MoveActionStepsInput]) {
        createActionStep(input: $createInput) { id }
        moveActionSteps(input: $moveInput)
      }`,
      {
        createInput: {
          actionStepPaths: getNextgenHistoryPathInputs(
            step.actionStepPaths,
            replacements,
          ),
          parentId: snapshot.position.parentId || null,
          actionStepPathId: snapshot.position.actionStepPathId || null,
          actionId,
          index:
            moveInput.find((item) => item.id === step.id)?.index ||
            snapshot.position.index,
          id: step.id,
          functionOptions: JSON.stringify(createFunctionOptions),
          [NEXTGEN_ACTION_FUNCTION_ID_KEYS[descriptor.type]]: descriptor.value.id,
        },
        moveInput,
      },
    );
    moveInput.forEach((moved) => {
      const current = actionSteps.find((item) => item.id === moved.id);
      if (current) Object.assign(current, moved);
    });
    actionSteps.push({
      id: step.id,
      index: moveInput.find((item) => item.id === step.id)?.index || 1,
      parentId: snapshot.position.parentId || null,
      actionStepPathId: snapshot.position.actionStepPathId || null,
    });
    await configureNextgenActionStepFromHistory(
      actionId,
      snapshot,
      replacements,
    );
  }

  /**
   * Deletes the given steps; deleting a root takes the steps under it along.
   *
   * @param {string} actionId
   * @param {object[]} snapshots
   * @param {boolean} [closeGaps] move the siblings after each deleted root
   *   one index down. Pass false when every step of the action goes.
   * @returns {Promise<void>}
   */
  async function deleteNextgenActionHistorySteps(
    actionId,
    snapshots,
    closeGaps = true,
  ) {
    const snapshotsById = new Map(
      snapshots.map((snapshot) => [snapshot.actionStep.id, snapshot]),
    );
    const roots = snapshots.filter(
      (snapshot) =>
        !snapshotsById.has(
          getNextgenHistorySnapshotParentId(snapshot, snapshotsById),
        ),
    );
    for (const snapshot of roots) {
      await deleteNextgenActionStepById(
        snapshot.actionStep.id,
        closeGaps ? actionId : null,
      );
    }
  }

  async function replaceNextgenActionGraphFromHistory(
    actionId,
    targetSnapshots,
    currentSnapshots = null,
  ) {
    const current =
      currentSnapshots ||
      (await captureNextgenActionGraphSnapshot(actionId)).snapshots;
    if (current.length) {
      await deleteNextgenActionHistorySteps(actionId, current, false);
    }
    const snapshotsById = new Map(
      targetSnapshots.map((snapshot) => [snapshot.actionStep.id, snapshot]),
    );
    const ordered = [...targetSnapshots].sort(
      (left, right) =>
        getNextgenHistorySnapshotDepth(left, snapshotsById) -
          getNextgenHistorySnapshotDepth(right, snapshotsById) ||
        Number(left.position.index) - Number(right.position.index),
    );
    const actionSteps = [];
    const replacements = new Map();
    for (const snapshot of ordered) {
      await createNextgenActionStepFromHistory(
        actionId,
        snapshot,
        actionSteps,
        replacements,
      );
    }
    const verificationStepId =
      ordered[0]?.actionStep.id ||
      current[0]?.actionStep.id ||
      "__power_browser_empty_action__";
    await refreshNextgenActionCanvas(
      actionId,
      verificationStepId,
      // Steps that are on the canvas and not in the target go, so this is
      // not "added", which takes a step that went missing for an error.
      ordered.length ? "replaced" : "removed",
      false,
    );
  }

  async function applyNextgenActionHistoryEntry(entry, direction) {
    const source = direction === "undo" ? entry.after : entry.before;
    const target = direction === "undo" ? entry.before : entry.after;
    if (entry.mutationType === "snapshot") {
      await replaceNextgenActionGraphFromHistory(
        entry.actionId,
        target,
        source,
      );
      return;
    }
    const sourceIds = new Set(source.map((snapshot) => snapshot.actionStep.id));
    const targetIds = new Set(target.map((snapshot) => snapshot.actionStep.id));
    const removed = source.filter(
      (snapshot) => !targetIds.has(snapshot.actionStep.id),
    );
    if (removed.length) {
      await deleteNextgenActionHistorySteps(entry.actionId, removed);
    }
    if (target.length) {
      const action = await fetchNextgenActionCanvas(entry.actionId);
      const actionSteps = structuredClone(action?.actionSteps || []);
      const snapshotsById = new Map(
        target.map((snapshot) => [snapshot.actionStep.id, snapshot]),
      );
      const ordered = [...target].sort(
        (left, right) =>
          getNextgenHistorySnapshotDepth(left, snapshotsById) -
            getNextgenHistorySnapshotDepth(right, snapshotsById) ||
          Number(left.position.index) - Number(right.position.index),
      );
      const replacements = new Map();
      for (const snapshot of ordered) {
        if (sourceIds.has(snapshot.actionStep.id)) {
          await configureNextgenActionStepFromHistory(
            entry.actionId,
            snapshot,
            replacements,
          );
        } else {
          await createNextgenActionStepFromHistory(
            entry.actionId,
            snapshot,
            actionSteps,
            replacements,
          );
        }
      }
    }
    await refreshNextgenActionCanvas(
      entry.actionId,
      entry.stepId,
      targetIds.has(entry.stepId) ? "added" : "removed",
      false,
    );
  }

  async function replayNextgenActionHistory(direction) {
    const actionId = getCurrentActionId();
    if (!actionId || !getSettingValue("nextgenActionStepHistory")) return;
    const state = getNextgenActionHistoryState(actionId);
    const sourceStack = direction === "undo" ? state.undo : state.redo;
    const targetStack = direction === "undo" ? state.redo : state.undo;
    const entry = sourceStack.at(-1);
    if (!entry || state.busy) return;
    state.busy = true;
    updateNextgenActionHistoryControls();
    const bridge = getNextgenActionRuntimeBridge();
    bridge.suppressActionHistory = (bridge.suppressActionHistory || 0) + 1;
    try {
      await applyNextgenActionHistoryEntry(entry, direction);
      sourceStack.pop();
      targetStack.push(entry);
      targetStack.splice(
        0,
        Math.max(0, targetStack.length - getNextgenActionHistoryLimit()),
      );
      persistNextgenActionHistoryState(actionId, state);
      console.info(`[Power Browser] Action-step ${direction} completed.`, {
        actionId,
        stepId: entry.stepId,
        mutationType: entry.mutationType,
        undoDepth: state.undo.length,
        redoDepth: state.redo.length,
      });
    } catch (error) {
      reportPowerBrowserActionError(
        `[Power Browser] Unable to ${direction} action-step change.`,
        { actionId, entry, error },
        `Unable to ${direction} this action-step change`,
      );
    } finally {
      bridge.suppressActionHistory = Math.max(
        0,
        (bridge.suppressActionHistory || 1) - 1,
      );
      state.busy = false;
      updateNextgenActionHistoryControls();
      renderNextgenActionHistoryDialog();
    }
  }
  function updateNextgenActionHistoryControls() {
    const actionId = getCurrentActionId();
    const state = actionId ? getNextgenActionHistoryState(actionId) : null;
    document
      .querySelectorAll(`.${NEXTGEN_ACTION_HISTORY_CONTROLS_CLASS}`)
      .forEach((controls) => {
        const undo = controls.querySelector('[data-test="power-browser-undo-step"]');
        const redo = controls.querySelector('[data-test="power-browser-redo-step"]');
        const history = controls.querySelector(
          '[data-test="power-browser-selective-history"]',
        );
        const versions = controls.querySelector(
          '[data-test="power-browser-action-versions"]',
        );
        undo.disabled = !state?.undo.length || state.busy;
        redo.disabled = !state?.redo.length || state.busy;
        history.disabled = !state?.undo.length || state.busy;
        versions.disabled = Boolean(state?.busy);
        undo.title = state?.undo.length
          ? `Undo action-step change (${state.undo.length})`
          : "Nothing to undo";
        redo.title = state?.redo.length
          ? `Redo action-step change (${state.redo.length})`
          : "Nothing to redo";
        history.title = state?.undo.length
          ? `Choose a change to revert (${state.undo.length})`
          : "No action-step history";
        versions.title = "Save or load an action version";
        undo.setAttribute("aria-label", undo.title);
        redo.setAttribute("aria-label", redo.title);
        history.setAttribute("aria-label", history.title);
        versions.setAttribute("aria-label", versions.title);
      });
  }

  function getNextgenActionHistoryEntryStepIds(entry) {
    return new Set(
      [...entry.before, ...entry.after].map(
        (snapshot) => snapshot.actionStep.id,
      ),
    );
  }

  function hasNextgenActionHistoryConflict(entries, index) {
    const selected = entries[index];
    const newer = entries.slice(index + 1);
    if (
      selected.mutationType === "snapshot" ||
      newer.some((entry) => entry.mutationType === "snapshot")
    ) {
      return newer.length > 0;
    }
    const selectedIds = getNextgenActionHistoryEntryStepIds(selected);
    return newer.some((entry) =>
      [...getNextgenActionHistoryEntryStepIds(entry)].some((stepId) =>
        selectedIds.has(stepId),
      ),
    );
  }

  function getNextgenActionHistoryEntryLabel(entry) {
    if (entry.mutationType === "snapshot") {
      return entry.snapshotName || "Action version";
    }
    const snapshot = entry.after[0] || entry.before[0];
    const step = snapshot?.actionStep;
    const actionFunction = getNextgenActionStepFunctionDescriptor(step)?.value;
    return step?.label || actionFunction?.label || actionFunction?.name || "Action step";
  }

  function closeNextgenActionHistoryDialog() {
    closePowerBrowserModal(nextgenActionHistoryDialogState?.dialog);
  }

  async function revertSelectedNextgenActionHistoryEntry(index) {
    const actionId = getCurrentActionId();
    if (!actionId) return;
    const state = getNextgenActionHistoryState(actionId);
    const entry = state.undo[index];
    if (!entry || state.busy || hasNextgenActionHistoryConflict(state.undo, index)) {
      return;
    }
    state.busy = true;
    updateNextgenActionHistoryControls();
    renderNextgenActionHistoryDialog();
    const bridge = getNextgenActionRuntimeBridge();
    bridge.suppressActionHistory = (bridge.suppressActionHistory || 0) + 1;
    try {
      await applyNextgenActionHistoryEntry(entry, "undo");
      state.undo.splice(index, 1);
      state.redo.push(entry);
      state.redo.splice(
        0,
        Math.max(0, state.redo.length - getNextgenActionHistoryLimit()),
      );
      persistNextgenActionHistoryState(actionId, state);
      console.info("[Power Browser] Selected action-step history entry reverted.", {
        actionId,
        stepId: entry.stepId,
        mutationType: entry.mutationType,
        remainingUndoDepth: state.undo.length,
      });
    } catch (error) {
      reportPowerBrowserActionError(
        "[Power Browser] Unable to revert selected history entry.",
        { actionId, entry, error },
        "Unable to revert this action-step change",
      );
    } finally {
      bridge.suppressActionHistory = Math.max(
        0,
        (bridge.suppressActionHistory || 1) - 1,
      );
      state.busy = false;
      updateNextgenActionHistoryControls();
      renderNextgenActionHistoryDialog();
    }
  }

  function renderNextgenActionHistoryDialog() {
    if (!nextgenActionHistoryDialogState) return;
    const { list } = nextgenActionHistoryDialogState;
    const actionId = getCurrentActionId();
    const state = actionId ? getNextgenActionHistoryState(actionId) : null;
    list.replaceChildren();
    if (!state?.undo.length) {
      const empty = document.createElement("p");
      empty.className = "power-browser-action-history-empty";
      empty.textContent = "No recorded action-step changes.";
      list.appendChild(empty);
      return;
    }
    [...state.undo]
      .map((entry, index) => ({ entry, index }))
      .reverse()
      .forEach(({ entry, index }) => {
        const row = document.createElement("div");
        row.className = "power-browser-action-history-row";
        const copy = document.createElement("div");
        copy.className = "power-browser-action-history-copy";
        const title = document.createElement("strong");
        const verb = {
          create: "Created",
          "scope-create": "Created scope",
          update: "Updated",
          delete: "Deleted",
          snapshot: "Loaded version",
        }[entry.mutationType];
        title.textContent = `${verb || "Changed"} ${getNextgenActionHistoryEntryLabel(entry)}`;
        const meta = document.createElement("span");
        const changesAgo = state.undo.length - index;
        meta.textContent = `${changesAgo} change${changesAgo === 1 ? "" : "s"} ago · ${new Date(entry.recordedAt).toLocaleTimeString()}`;
        copy.append(title, meta);
        const revert = document.createElement("button");
        revert.type = "button";
        revert.textContent = "Revert";
        const conflict = hasNextgenActionHistoryConflict(state.undo, index);
        revert.disabled = state.busy || conflict;
        revert.title = conflict
          ? "A newer history entry changes the same step. Revert that newer change first."
          : `Revert only: ${title.textContent}`;
        revert.addEventListener("click", () =>
          void revertSelectedNextgenActionHistoryEntry(index),
        );
        row.append(copy, revert);
        list.appendChild(row);
      });
  }

  /**
   * Builds the shared shell of the history and saved-version dialogs: a
   * titled header with a close button, a description, optional content and
   * an empty list.
   */
  function createNextgenActionHistoryDialog({
    overlayClassName = "power-browser-action-history-overlay",
    dialogClassName = "power-browser-action-history-dialog",
    title,
    closeLabel,
    description,
    content = [],
    onClose,
  }) {
    const close = el("button", { type: "button", "aria-label": closeLabel, textContent: "×" });
    close.addEventListener("click", onClose);
    const list = el("div", { className: "power-browser-action-history-list" });
    const dialog = el(
      "section",
      {
        className: dialogClassName,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": title,
        "aria-hidden": "true",
      },
      [
        el("header", {}, [el("h2", { textContent: title }), close]),
        el("p", { textContent: description }),
        content,
        list,
      ],
    );
    const overlay = el("div", { className: overlayClassName, "aria-hidden": "true" }, dialog);
    overlay.addEventListener("pointerdown", (event) => {
      if (event.target === overlay) onClose();
    });
    document.body.appendChild(overlay);
    return { overlay, dialog, list, close };
  }

  function ensureNextgenActionHistoryDialog() {
    if (nextgenActionHistoryDialogState?.dialog.isConnected) {
      return nextgenActionHistoryDialogState;
    }
    nextgenActionHistoryDialogState = createNextgenActionHistoryDialog({
      title: "Action-step history",
      closeLabel: "Close action-step history",
      description:
        "Revert one independent change without undoing the newer entries above it.",
      onClose: closeNextgenActionHistoryDialog,
    });
    return nextgenActionHistoryDialogState;
  }

  function openNextgenActionHistoryDialog() {
    const state = ensureNextgenActionHistoryDialog();
    renderNextgenActionHistoryDialog();
    openPowerBrowserModal({
      dialog: state.dialog,
      overlay: state.overlay,
      close: closeNextgenActionHistoryDialog,
      initialFocus: () => state.close,
      announcement: "Action-step history opened.",
    });
  }

  function closeNextgenActionVersionDialog() {
    closePowerBrowserModal(nextgenActionVersionDialogState?.dialog);
  }

  async function saveNextgenActionVersion() {
    const actionId = getCurrentActionId();
    const state = nextgenActionVersionDialogState;
    if (!actionId || !state) return;
    const name = state.nameInput.value.trim();
    if (!name) {
      state.nameInput.setCustomValidity("Enter a version name.");
      state.nameInput.reportValidity();
      return;
    }
    state.nameInput.setCustomValidity("");
    state.saveButton.disabled = true;
    state.saveButton.textContent = "Saving…";
    try {
      const captured = await captureNextgenActionGraphSnapshot(actionId);
      const versions = getStoredNextgenActionVersions(actionId);
      versions.unshift({
        schemaVersion: 1,
        id: createPowerBrowserUuid(),
        name: name.slice(0, 100),
        createdAt: new Date().toISOString(),
        actionId,
        actionName: captured.action.name,
        snapshots: captured.snapshots,
      });
      setStoredNextgenActionVersions(actionId, versions);
      state.nameInput.value = "";
      console.info("[Power Browser] Action version saved.", {
        actionId,
        name,
        stepCount: captured.snapshots.length,
      });
      renderNextgenActionVersionDialog();
      announcePowerBrowser(`Action version ${name} saved.`);
    } catch (error) {
      reportPowerBrowserActionError(
        "[Power Browser] Unable to save action version.",
        { actionId, error },
        "Unable to save this action version",
      );
    } finally {
      state.saveButton.disabled = false;
      state.saveButton.textContent = "Save version";
    }
  }

  async function loadNextgenActionVersion(version) {
    const actionId = getCurrentActionId();
    if (
      !actionId ||
      !window.confirm(
        `Load “${version.name}”? The current action canvas will be replaced with this saved version.`,
      )
    ) {
      return;
    }
    const state = getNextgenActionHistoryState(actionId);
    if (state.busy) return;
    state.busy = true;
    updateNextgenActionHistoryControls();
    renderNextgenActionVersionDialog();
    const bridge = getNextgenActionRuntimeBridge();
    bridge.suppressActionHistory = (bridge.suppressActionHistory || 0) + 1;
    let currentSnapshots = null;
    let replacementStarted = false;
    try {
      const current = await captureNextgenActionGraphSnapshot(actionId);
      currentSnapshots = current.snapshots;
      const targetSnapshots = structuredClone(version.snapshots);
      if (JSON.stringify(current.snapshots) === JSON.stringify(targetSnapshots)) {
        announcePowerBrowser(`The action already matches ${version.name}.`);
        return;
      }
      replacementStarted = true;
      await replaceNextgenActionGraphFromHistory(
        actionId,
        targetSnapshots,
        currentSnapshots,
      );
      const entry = {
        actionId,
        stepId:
          targetSnapshots[0]?.actionStep.id ||
          currentSnapshots[0]?.actionStep.id ||
          "__power_browser_empty_action__",
        mutationType: "snapshot",
        operationName: "PowerBrowserLoadActionVersion",
        snapshotName: version.name,
        before: currentSnapshots,
        after: targetSnapshots,
        recordedAt: Date.now(),
      };
      state.undo.push(entry);
      state.undo.splice(
        0,
        Math.max(0, state.undo.length - getNextgenActionHistoryLimit()),
      );
      state.redo.length = 0;
      persistNextgenActionHistoryState(actionId, state);
      console.info("[Power Browser] Action version loaded.", {
        actionId,
        versionId: version.id,
        name: version.name,
        stepCount: targetSnapshots.length,
      });
      announcePowerBrowser(`Action version ${version.name} loaded.`);
    } catch (error) {
      console.error("[Power Browser] Unable to load action version.", {
        actionId,
        version,
        error,
      });
      if (replacementStarted && currentSnapshots) {
        try {
          await replaceNextgenActionGraphFromHistory(
            actionId,
            currentSnapshots,
          );
          console.info(
            "[Power Browser] Restored the action state from before the failed version load.",
            { actionId },
          );
        } catch (rollbackError) {
          console.error(
            "[Power Browser] Unable to roll back the failed action-version load.",
            { actionId, rollbackError },
          );
        }
      }
      window.alert(
        `Unable to load this action version: ${getPowerBrowserErrorMessage(error)}`,
      );
    } finally {
      bridge.suppressActionHistory = Math.max(
        0,
        (bridge.suppressActionHistory || 1) - 1,
      );
      state.busy = false;
      updateNextgenActionHistoryControls();
      renderNextgenActionHistoryDialog();
      renderNextgenActionVersionDialog();
    }
  }

  function deleteNextgenActionVersion(version) {
    const actionId = getCurrentActionId();
    if (
      !actionId ||
      !window.confirm(`Delete saved action version “${version.name}”?`)
    ) {
      return;
    }
    setStoredNextgenActionVersions(
      actionId,
      getStoredNextgenActionVersions(actionId).filter(
        (candidate) => candidate.id !== version.id,
      ),
    );
    renderNextgenActionVersionDialog();
    announcePowerBrowser(`Action version ${version.name} deleted.`);
  }

  function renderNextgenActionVersionDialog() {
    if (!nextgenActionVersionDialogState) return;
    const { list } = nextgenActionVersionDialogState;
    const actionId = getCurrentActionId();
    const historyState = actionId
      ? getNextgenActionHistoryState(actionId)
      : null;
    const versions = actionId ? getStoredNextgenActionVersions(actionId) : [];
    nextgenActionVersionDialogState.nameInput.disabled = Boolean(
      historyState?.busy,
    );
    nextgenActionVersionDialogState.saveButton.disabled = Boolean(
      historyState?.busy,
    );
    list.replaceChildren();
    if (!versions.length) {
      const empty = document.createElement("p");
      empty.className = "power-browser-action-history-empty";
      empty.textContent = "No saved action versions.";
      list.appendChild(empty);
      return;
    }
    versions.forEach((version) => {
      const row = document.createElement("div");
      row.className = "power-browser-action-history-row";
      const copy = document.createElement("div");
      copy.className = "power-browser-action-history-copy";
      const title = document.createElement("strong");
      title.textContent = version.name;
      const meta = document.createElement("span");
      const stepCount = version.snapshots.length;
      meta.textContent = `${stepCount} step${stepCount === 1 ? "" : "s"} · ${new Date(version.createdAt).toLocaleString()}`;
      copy.append(title, meta);
      const actions = document.createElement("div");
      actions.className = "power-browser-action-version-actions";
      const load = document.createElement("button");
      load.type = "button";
      load.textContent = "Load";
      load.disabled = Boolean(historyState?.busy);
      load.addEventListener("click", () =>
        void loadNextgenActionVersion(version),
      );
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Delete";
      remove.disabled = Boolean(historyState?.busy);
      remove.addEventListener("click", () =>
        deleteNextgenActionVersion(version),
      );
      actions.append(load, remove);
      row.append(copy, actions);
      list.appendChild(row);
    });
  }

  function ensureNextgenActionVersionDialog() {
    if (nextgenActionVersionDialogState?.dialog.isConnected) {
      return nextgenActionVersionDialogState;
    }
    const nameInput = el("input", {
      type: "text",
      maxLength: 100,
      placeholder: "Version name",
      "aria-label": "Action version name",
    });
    const saveButton = el("button", { type: "submit", textContent: "Save version" });
    const saveRow = el("form", { className: "power-browser-action-version-save" }, [
      nameInput,
      saveButton,
    ]);
    saveRow.addEventListener("submit", (event) => {
      event.preventDefault();
      void saveNextgenActionVersion();
    });
    nextgenActionVersionDialogState = {
      ...createNextgenActionHistoryDialog({
        overlayClassName:
          "power-browser-action-history-overlay power-browser-action-version-overlay",
        dialogClassName:
          "power-browser-action-history-dialog power-browser-action-version-dialog",
        title: "Saved action versions",
        closeLabel: "Close saved action versions",
        description:
          "Save the complete action canvas, then load it again later.",
        content: saveRow,
        onClose: closeNextgenActionVersionDialog,
      }),
      nameInput,
      saveButton,
    };
    return nextgenActionVersionDialogState;
  }

  function openNextgenActionVersionDialog() {
    const state = ensureNextgenActionVersionDialog();
    renderNextgenActionVersionDialog();
    openPowerBrowserModal({
      dialog: state.dialog,
      overlay: state.overlay,
      close: closeNextgenActionVersionDialog,
      initialFocus: () => state.nameInput,
      announcement: "Saved action versions opened.",
    });
  }

  function installNextgenActionHistoryControls() {
    if (!getSettingValue("nextgenActionStepHistory")) return;
    const actionId = getCurrentActionId();
    const canvas = document.querySelector(".react-flow");
    const minimap = canvas?.querySelector('[data-testid="rf__minimap"]');
    if (!actionId || !canvas || !minimap) return;
    minimap.classList.add(NEXTGEN_ACTION_HISTORY_MINIMAP_CLASS);
    const existingControls = canvas.querySelector(
      `.${NEXTGEN_ACTION_HISTORY_CONTROLS_CLASS}`,
    );
    if (existingControls) {
      if (existingControls.parentElement !== minimap) {
        minimap.appendChild(existingControls);
      }
      updateNextgenActionHistoryControls();
      return;
    }
    const controls = document.createElement("div");
    controls.className = NEXTGEN_ACTION_HISTORY_CONTROLS_CLASS;
    const createButton = (title, testId, path) => {
      const button = document.createElement("button");
      button.type = "button";
      button.title = title;
      button.dataset.test = testId;
      button.setAttribute("aria-label", title);
      button.innerHTML = `<svg aria-hidden="true" viewBox="0 0 14 14"><path d="${path}"></path></svg>`;
      button.addEventListener("pointerdown", (event) => event.stopPropagation());
      return button;
    };
    const undo = createButton(
      "Nothing to undo",
      "power-browser-undo-step",
      "M5.25 2.1 0 6.3l5.25 4.2V7.35h2.1c2.32 0 4.2 1.88 4.2 4.2V14H14v-2.45A6.65 6.65 0 0 0 7.35 4.9h-2.1V2.1Z",
    );
    const redo = createButton(
      "Nothing to redo",
      "power-browser-redo-step",
      "M8.75 2.1 14 6.3l-5.25 4.2V7.35h-2.1a4.2 4.2 0 0 0-4.2 4.2V14H0v-2.45A6.65 6.65 0 0 1 6.65 4.9h2.1V2.1Z",
    );
    const history = createButton(
      "No action-step history",
      "power-browser-selective-history",
      "M1.75 0h10.5C13.22 0 14 .78 14 1.75v10.5c0 .97-.78 1.75-1.75 1.75H1.75C.78 14 0 13.22 0 12.25V1.75C0 .78.78 0 1.75 0Zm1.4 3.15V4.9h7.7V3.15h-7.7Zm0 3.5V8.4h7.7V6.65h-7.7Zm0 3.5v1.75h4.9v-1.75h-4.9Z",
    );
    const versions = createButton(
      "Save or load an action version",
      "power-browser-action-versions",
      "M1.75 0h9.63L14 2.63v9.62c0 .97-.78 1.75-1.75 1.75H1.75C.78 14 0 13.22 0 12.25V1.75C0 .78.78 0 1.75 0Zm1.4 1.75v3.5h7.7v-3.5h-1.4V4.2H4.55V1.75h-1.4Zm1.4 6.3v4.2h4.9v-4.2h-4.9Z",
    );
    undo.addEventListener("click", () => void replayNextgenActionHistory("undo"));
    redo.addEventListener("click", () => void replayNextgenActionHistory("redo"));
    history.addEventListener("click", openNextgenActionHistoryDialog);
    versions.addEventListener("click", openNextgenActionVersionDialog);
    controls.append(undo, redo, history, versions);
    minimap.appendChild(controls);
    updateNextgenActionHistoryControls();
  }

  function scheduleNextgenActionHistoryControls(mutations) {
    const containsHistoryMount = (node) =>
      node instanceof Element &&
      (node.matches(
        `.react-flow, [data-testid="rf__minimap"], .${NEXTGEN_ACTION_HISTORY_CONTROLS_CLASS}`,
      ) ||
        Boolean(
          node.querySelector(
            `.react-flow, [data-testid="rf__minimap"], .${NEXTGEN_ACTION_HISTORY_CONTROLS_CLASS}`,
          ),
        ));
    const canvasChanged = mutations.some(
      (mutation) =>
        Array.from(mutation.addedNodes).some(containsHistoryMount) ||
        Array.from(mutation.removedNodes).some(containsHistoryMount),
    );
    if (!canvasChanged || nextgenActionHistoryInstallFrame) return;
    nextgenActionHistoryInstallFrame = window.requestAnimationFrame(() => {
      nextgenActionHistoryInstallFrame = 0;
      installNextgenActionHistoryControls();
    });
  }

  function handleNextgenActionHistoryShortcut(event) {
    if (!getSettingValue("nextgenActionStepHistory")) return;
    const target = event.target;
    if (
      target instanceof HTMLElement &&
      (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
    ) {
      return;
    }
    const undoShortcut = String(
      getSettingValue("nextgenActionStepUndoShortcut") || "",
    );
    const redoShortcut = String(
      getSettingValue("nextgenActionStepRedoShortcut") || "",
    );
    const direction = shortcutMatchesEvent(undoShortcut, event)
      ? "undo"
      : shortcutMatchesEvent(redoShortcut, event)
        ? "redo"
        : null;
    if (!direction) return;
    event.preventDefault();
    void replayNextgenActionHistory(direction);
  }

  function trimNextgenActionHistory() {
    const limit = getNextgenActionHistoryLimit();
    nextgenActionHistoryByAction.forEach((state) => {
      const trimmed =
        state.undo.splice(0, Math.max(0, state.undo.length - limit)).length +
        state.redo.splice(0, Math.max(0, state.redo.length - limit)).length;
      if (trimmed) {
        persistNextgenActionHistoryState(state.actionId, state);
      }
    });
    updateNextgenActionHistoryControls();
    renderNextgenActionHistoryDialog();
  }

  function cleanupNextgenActionStepHistory() {
    nextgenActionHistoryObserver?.disconnect();
    nextgenActionHistoryObserver = null;
    if (nextgenActionHistoryInstallFrame) {
      window.cancelAnimationFrame(nextgenActionHistoryInstallFrame);
      nextgenActionHistoryInstallFrame = 0;
    }
    document.removeEventListener("keydown", handleNextgenActionHistoryShortcut, true);
    document
      .querySelectorAll(`.${NEXTGEN_ACTION_HISTORY_CONTROLS_CLASS}`)
      .forEach((controls) => controls.remove());
    document
      .querySelectorAll(`.${NEXTGEN_ACTION_HISTORY_MINIMAP_CLASS}`)
      .forEach((minimap) =>
        minimap.classList.remove(NEXTGEN_ACTION_HISTORY_MINIMAP_CLASS),
      );
    if (nextgenActionHistoryDialogState) {
      closeNextgenActionHistoryDialog();
      nextgenActionHistoryDialogState.overlay.remove();
      nextgenActionHistoryDialogState = null;
    }
    if (nextgenActionVersionDialogState) {
      closeNextgenActionVersionDialog();
      nextgenActionVersionDialogState.overlay.remove();
      nextgenActionVersionDialogState = null;
    }
  }

  function applyNextgenActionStepHistorySetting() {
    const bridge = getNextgenActionRuntimeBridge();
    if (
      bridge &&
      !nextgenActionHistoryHookInstalled &&
      !bridge.actionMutationHooks.includes(nextgenActionHistoryHook)
    ) {
      bridge.actionMutationHooks.push(nextgenActionHistoryHook);
      nextgenActionHistoryHookInstalled = true;
    }
    trimNextgenActionHistory();
    if (!getSettingValue("nextgenActionStepHistory")) {
      nextgenActionHistoryByAction.clear();
      cleanupNextgenActionStepHistory();
      return;
    }
    installNextgenActionHistoryControls();
    document.removeEventListener("keydown", handleNextgenActionHistoryShortcut, true);
    document.addEventListener("keydown", handleNextgenActionHistoryShortcut, true);
    if (!nextgenActionHistoryObserver) {
      nextgenActionHistoryObserver = new MutationObserver(
        scheduleNextgenActionHistoryControls,
      );
      nextgenActionHistoryObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }
  }
  /**
   * Returns whether the current page is the Next-gen grouped-logs screen.
   *
   * @returns {boolean}
   */
  function isNextgenLogsPage() {
    return (
      location.hostname.endsWith(".bettyblocks.com") &&
      /^\/app\/logs(?:\/|$)/.test(location.pathname)
    );
  }

  /**
   * Stores authentication headers and the active grouped-logs filter from a
   * page-level GraphQL request.
   *
   * @param {Request|string|URL} input
   * @param {RequestInit|undefined} init
   * @returns {void}
   */
  function rememberNextgenLogGraphqlRequest(input, init) {
    const url =
      typeof input === "string" || input instanceof URL
        ? String(input)
        : input?.url;

    if (!url?.includes("/api/meta/graphql")) {
      return;
    }

    copyNextgenLogHeaders(input?.headers);
    copyNextgenLogHeaders(init?.headers);

    const body = init?.body;
    if (typeof body !== "string") {
      return;
    }

    try {
      const payload = JSON.parse(body);
      if (payload.operationName === "groupedLogs") {
        capturedGroupedLogsFilter = payload.variables?.filter || {};
      }
    } catch (_error) {
      // Other GraphQL payloads do not affect the log downloader.
    }
  }

  /**
   * Copies the request headers needed to repeat the grouped-logs query.
   *
   * @param {Headers|Array<Array<string>>|Record<string, string>|undefined} headers
   * @returns {void}
   */
  function copyNextgenLogHeaders(headers) {
    if (!headers) {
      return;
    }

    const rememberHeader = (value, key) => {
      const normalizedKey = String(key).toLowerCase();
      if (
        normalizedKey === "x-csrf-token" ||
        normalizedKey === "application-identifier"
      ) {
        capturedGroupedLogsHeaders[normalizedKey] = String(value);
      }
    };

    if (typeof headers.forEach === "function") {
      headers.forEach(rememberHeader);
      return;
    }

    if (Array.isArray(headers)) {
      headers.forEach(([key, value]) => rememberHeader(value, key));
      return;
    }

    Object.entries(headers).forEach(([key, value]) =>
      rememberHeader(value, key),
    );
  }

  /**
   * Hooks the page's fetch implementation so filters selected in the log UI
   * can be reused by the CSV request. A wrapper that is still chained from an
   * earlier capture is reactivated instead of wrapped again.
   *
   * @returns {void}
   */
  function captureNextgenLogGraphqlRequests() {
    if (nextgenLogDownloaderPatchedFetch) {
      nextgenLogDownloaderCaptureActive = true;
      return;
    }

    if (typeof pageWindow.fetch !== "function") {
      return;
    }

    const originalFetch = pageWindow.fetch;
    const patchedFetch = function patchedFetch(input, init) {
      if (nextgenLogDownloaderCaptureActive) {
        rememberNextgenLogGraphqlRequest(input, init);
      }
      return originalFetch.apply(this, arguments);
    };
    nextgenLogDownloaderOriginalFetch = originalFetch;
    nextgenLogDownloaderPatchedFetch = patchedFetch;
    nextgenLogDownloaderCaptureActive = true;
    pageWindow.fetch = patchedFetch;
  }

  /**
   * Restores the page's fetch implementation if Power Browser still owns it.
   * When other code has wrapped fetch since, the wrapper stays chained as an
   * inactive pass-through and is reused by the next capture.
   *
   * @returns {void}
   */
  function releaseNextgenLogGraphqlCapture() {
    nextgenLogDownloaderCaptureActive = false;

    if (
      !nextgenLogDownloaderPatchedFetch ||
      pageWindow.fetch !== nextgenLogDownloaderPatchedFetch
    ) {
      return;
    }

    pageWindow.fetch = nextgenLogDownloaderOriginalFetch;
    nextgenLogDownloaderOriginalFetch = null;
    nextgenLogDownloaderPatchedFetch = null;
  }

  /**
   * Finds a CSRF token exposed by the current Next-gen application.
   *
   * @returns {string}
   */
  function getNextgenLogCsrfToken() {
    const capturedToken = capturedGroupedLogsHeaders["x-csrf-token"];
    if (capturedToken) {
      return capturedToken;
    }

    const metaToken = document.querySelector(
      'meta[name="csrf-token"]',
    )?.content;
    if (metaToken) {
      return metaToken;
    }

    const tokenPattern = /^[A-Za-z0-9_\-+/=]{20,}$/;
    for (const storage of [
      pageWindow.localStorage,
      pageWindow.sessionStorage,
    ]) {
      try {
        for (let index = 0; index < storage.length; index += 1) {
          const key = storage.key(index);
          const value = key ? storage.getItem(key) : "";
          if (/csrf/i.test(key || "") && value && tokenPattern.test(value)) {
            return value;
          }
        }
      } catch (_error) {
        // Storage access may be blocked in embedded or private contexts.
      }
    }

    return "";
  }

  /**
   * Combines the captured GraphQL filter with filters represented in the URL.
   *
   * @returns {Record<string, unknown>}
   */
  function getCurrentNextgenLogFilter() {
    const params = new URLSearchParams(location.search);
    const urlFilter = {};

    if (params.has("status")) {
      urlFilter.logLevel = params.get("status");
    }
    if (params.has("type")) {
      urlFilter.service = params.get("type");
    }

    return {
      ...(capturedGroupedLogsFilter || {}),
      ...urlFilter,
    };
  }

  /**
   * Requests all grouped logs for the active filter.
   *
   * @param {Record<string, unknown>} filter
   * @returns {Promise<{results?: Array<Record<string, unknown>>}>}
   */
  async function fetchNextgenGroupedLogs(filter) {
    const csrfToken = getNextgenLogCsrfToken();
    const identifier =
      capturedGroupedLogsHeaders["application-identifier"] ||
      currentPowerBrowserContext?.identifier ||
      location.hostname.split(".")[0];
    const apiUrl = new URL("/api/meta/graphql", location.origin);
    apiUrl.searchParams.set("applicationId", identifier);
    const fetchImplementation =
      nextgenLogDownloaderOriginalFetch || pageWindow.fetch;
    const data = await requestNextgenMetaGraphql(
      {
        ...(csrfToken ? { _csrf_token: csrfToken } : {}),
        operationName: "groupedLogs",
        variables: {
          page: 1,
          perPage: 1000000,
          filter,
        },
        query: ACTION_LOGS_QUERY,
      },
      {
        identifier,
        csrfToken,
        url: apiUrl.href,
        init: { referrer: location.href, mode: "cors" },
        fetchWith: (resource, options) =>
          fetchImplementation.call(pageWindow, resource, options),
        statusMessage: (status) =>
          `Grouped-logs request failed with HTTP ${status}.`,
      },
    );

    return data?.groupedLogs || { results: [] };
  }

  /**
   * Creates a descriptive filename for the current log filter.
   *
   * @param {Record<string, unknown>} filter
   * @returns {string}
   */
  function createNextgenLogFilename(filter) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const suffix = Object.entries(filter)
      .filter(([, value]) => value != null && value !== "")
      .map(([key, value]) => `${key}-${value}`)
      .join("_")
      .replace(/[^a-z0-9_-]+/gi, "-");

    return suffix
      ? `betty-blocks-logs_${suffix}_${timestamp}.csv`
      : `betty-blocks-logs_${timestamp}.csv`;
  }

  /**
   * Downloads grouped logs as an Excel-friendly UTF-8 CSV file.
   *
   * @param {Array<Record<string, any>>} logs
   * @param {Record<string, unknown>} filter
   * @returns {void}
   */
  function downloadNextgenLogsCsv(logs, filter) {
    const rows = [
      [
        "logId",
        "service",
        "maxTimestamp",
        "minTimestamp",
        "level",
        "actionId",
        "actionName",
        "summary",
      ],
      ...logs.map((log) => [
        log.logId,
        log.service,
        log.maxTimestamp,
        log.minTimestamp,
        log.level,
        log.action?.id || "",
        log.action?.name || "",
        log.message?.summary || "",
      ]),
    ];
    const csv = rows
      .map((row) => row.map((cell) => powerBrowserCsvCell(cell)).join(";"))
      .join("\r\n");
    downloadPowerBrowserTextFile(
      createNextgenLogFilename(filter),
      `\uFEFF${csv}`,
      "text/csv;charset=utf-8",
    );
  }

  /**
   * Adds the downloader's small, page-native visual treatment once.
   *
   * @returns {void}
   */
  function ensureNextgenLogDownloaderStyle() {
    ensurePowerBrowserStyle(
      "power-browser-log-downloader-style-v2",
      `
      .power-browser-log-downloader-v2 {
        align-items: center;
        display: inline-flex;
        gap: 6px;
      }

      .power-browser-log-downloader-button-v2 {
        align-items: center;
        background: #fff;
        border: 0.666667px solid rgb(204, 208, 221);
        border-radius: 4px;
        color: rgb(38, 42, 58);
        cursor: pointer;
        display: inline-flex;
        font-family: Fustat, sans-serif;
        font-size: 14px;
        height: 40px;
        padding: 8px 12px;
        white-space: nowrap;
      }

      .power-browser-log-downloader-button-v2:hover {
        background: rgb(247, 247, 249);
      }

      .power-browser-log-downloader-button-v2:disabled {
        cursor: default;
        opacity: 0.65;
      }

      .power-browser-log-downloader-status-v2 {
        color: #475569;
        font-family: Fustat, sans-serif;
        font-size: 12px;
        white-space: nowrap;
      }

      .power-browser-log-downloader-status-v2[data-status="success"] {
        color: #167346;
      }

      .power-browser-log-downloader-status-v2[data-status="error"] {
        color: #c52a3a;
      }
    `,
    );
  }

  /**
   * Creates the grouped-log CSV control.
   *
   * @returns {HTMLDivElement}
   */
  function createNextgenLogDownloader() {
    const root = document.createElement("div");
    root.id = "power-browser-log-downloader-v2";
    root.className = "power-browser-log-downloader-v2";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "power-browser-log-downloader-button-v2";
    button.textContent = "Download CSV";

    const status = document.createElement("span");
    status.className = "power-browser-log-downloader-status-v2";

    button.addEventListener("click", async () => {
      button.disabled = true;
      status.dataset.status = "loading";
      status.textContent = "Preparing…";

      try {
        const filter = getCurrentNextgenLogFilter();
        const groupedLogs = await fetchNextgenGroupedLogs(filter);
        const logs = groupedLogs.results || [];
        downloadNextgenLogsCsv(logs, filter);
        status.dataset.status = "success";
        status.textContent = `${logs.length} rows`;
        setTimeout(() => {
          status.textContent = "";
          delete status.dataset.status;
        }, 2500);
      } catch (error) {
        status.dataset.status = "error";
        status.textContent = "Download failed";
        console.error("[Power Browser v2] Unable to download logs.", {
          error,
        });
      } finally {
        button.disabled = false;
      }
    });

    root.append(button, status);
    return root;
  }

  /**
   * Inserts the downloader into the grouped-logs toolbar when it is available.
   *
   * @returns {void}
   */
  function installNextgenLogDownloader() {
    const existing = document.getElementById(
      "power-browser-log-downloader-v2",
    );

    if (!isNextgenLogsPage()) {
      existing?.remove();
      return;
    }

    if (existing) {
      return;
    }

    const target = document.evaluate(
      "/html/body/div[2]/div/div[3]/div/div/div/div[2]/div[2]/div[1]/div[1]",
      document,
      null,
      window.XPathResult.FIRST_ORDERED_NODE_TYPE,
      null,
    ).singleNodeValue;

    if (!target) {
      return;
    }

    ensureNextgenLogDownloaderStyle();
    target.appendChild(createNextgenLogDownloader());
  }

  /**
   * Enables or disables the Next-gen grouped-log downloader.
   *
   * @returns {void}
   */
  function syncNextgenLogDownloader() {
    const shouldEnable =
      Boolean(getSettingValue("nextgenLogDumpDownloader")) &&
      isNextgenLogsPage();

    if (!shouldEnable) {
      nextgenLogDownloaderObserver?.disconnect();
      nextgenLogDownloaderObserver = null;
      document.getElementById("power-browser-log-downloader-v2")?.remove();
      releaseNextgenLogGraphqlCapture();
      return;
    }

    captureNextgenLogGraphqlRequests();

    const startInstaller = () => {
      if (
        !Boolean(getSettingValue("nextgenLogDumpDownloader")) ||
        !isNextgenLogsPage() ||
        !document.body
      ) {
        return;
      }

      installNextgenLogDownloader();
      if (!nextgenLogDownloaderObserver) {
        nextgenLogDownloaderObserver = new MutationObserver(
          installNextgenLogDownloader,
        );
        nextgenLogDownloaderObserver.observe(document.body, {
          childList: true,
          subtree: true,
        });
      }
    };

    if (document.body) {
      startInstaller();
    } else {
      document.addEventListener("DOMContentLoaded", startInstaller, {
        once: true,
      });
    }
  }

  /**
   * Starts early capture and keeps the downloader aligned with SPA navigation.
   *
   * @returns {void}
   */
  function initializeNextgenLogDownloader() {
    syncNextgenLogDownloader();
  }

  // The page builder's component sidebar opens on the section named in this
  // key, and on Widgets without it. Set at document start, before the builder
  // reads it, so each page load opens on Components.
  if (
    location.hostname.endsWith(".bettyblocks.com") &&
    location.pathname.startsWith("/app/")
  ) {
    try {
      localStorage.setItem("OPENED_SUBTAB", "component");
    } catch {
      // Storage can be blocked. The builder then keeps its own default.
    }
  }
  /**
   * Effects that bring the page in line with the stored settings. Each effect
   * reads the current settings itself, except the per-setting effects that
   * receive the changed value.
   */
  const settingChangeEffects = {
    appearance: (navigator) => applyAppearanceSettings(navigator),
    navigatorVisibility: (navigator) =>
      applyNavigatorVisibilitySettings(navigator),
    environmentBadge: (navigator, value) => {
      const showEnvironmentBadge = Boolean(value);
      navigator.environmentBadge.hidden = !showEnvironmentBadge;
      if (showEnvironmentBadge) {
        navigator.navigatorBar.dataset.environment =
          navigator.navigatorBar.dataset.currentEnvironment || "unknown";
      } else {
        delete navigator.navigatorBar.dataset.environment;
      }
    },
    featureFlags: () => {
      if (currentPowerBrowserContext?.siteType) {
        applyFeatureFlagSettings(currentPowerBrowserContext.siteType);
      }
    },
    hotfixCookie: (_navigator, value) =>
      applyBetty5Setting("extraHotfix", value),
    advancedModeCookie: (_navigator, value) =>
      applyBetty5Setting("extraAdvancedMode", value),
    hotfixMenu: () => applyHotfixMenuState(),
    actionHighlighting: () => applyBetty5ActionHighlighting(),
    passwordRevealer: () => applyBetty5PasswordRevealer(),
    variableSearch: () => applyBetty5VariableSearch(),
    modernBackoffice: () => applyBetty5ModernBackofficeSetting(),
    uiBuilderMask: () => applyUiBuilderMaskSetting(),
    logDownloader: () => syncNextgenLogDownloader(),
    actionPlayground: () => applyNextgenActionPlaygroundSetting(),
    actionTypeIcons: () => applyNextgenActionTypeIconsSetting(),
    alwaysShowActionName: () => applyNextgenAlwaysShowActionNameSetting(),
    subActionAutoName: () => applyNextgenSubActionAutoNameSetting(),
    actionStepTools: () => applyNextgenDuplicateActionStepSetting(),
    pasteShortcut: () => resetNextgenActionStepPasteShortcut(),
    actionStepHistory: () => applyNextgenActionStepHistorySetting(),
    quickSwitcherResults: () => {
      if (modelSearchState?.dialog.classList.contains("open")) {
        renderModelSearchResults();
      }
    },
    quickSwitcherShortcut: (navigator, value) => {
      if (modelSearchState) {
        modelSearchState.shortcut.textContent = String(value || "");
      }
      const searchButton = navigator.controls.get(
        "buttonRuntimeModelSearch",
      );
      if (searchButton) {
        setNavigatorTooltip(
          searchButton,
          `Quick switcher+ (${value || "No shortcut"})`,
        );
      }
    },
  };

  /**
   * Setting keys and the effects, in order, that apply them. Keys ending in
   * "Hidden" or starting with "nextgenNavigation" also update the navigator
   * visibility, and settings with a feature flag update the flags.
   */
  const settingChangeEffectsByKey = {
    themeMode: ["appearance", "modernBackoffice"],
    iconOnlyMode: ["appearance"],
    navigationBarStyle: ["appearance"],
    settingsDialogSize: ["appearance"],
    settingsTextSize: ["appearance"],
    sandboxSwitcherShowApplicationName: ["appearance"],
    buttonB5Models: ["navigatorVisibility"],
    buttonB5Monitoring: ["navigatorVisibility"],
    environmentSafetyBadge: ["environmentBadge"],
    extraHotfix: ["hotfixCookie", "hotfixMenu"],
    extraAdvancedMode: ["advancedModeCookie"],
    extraB5Highlighting: ["actionHighlighting"],
    extraB5PasswordRevealer: ["passwordRevealer"],
    extraB5VariableSearch: ["variableSearch"],
    extraB5ModernBackoffice: ["modernBackoffice"],
    extraPageUIRemoveUneditableLayer: ["uiBuilderMask"],
    nextgenLogDumpDownloader: ["logDownloader"],
    nextgenEditableActionPlayground: ["actionPlayground"],
    nextgenActionTypeIcons: ["actionTypeIcons"],
    nextgenAlwaysShowActionName: ["alwaysShowActionName"],
    nextgenSubActionAutoName: ["subActionAutoName"],
    nextgenDuplicateActionStep: ["actionStepTools"],
    nextgenActionStepQuickActions: ["actionStepTools"],
    nextgenActionStepCopyPaste: ["actionStepTools"],
    nextgenActionStepPasteShortcut: ["pasteShortcut"],
    nextgenActionStepHistory: ["actionStepHistory"],
    nextgenActionStepHistoryLength: ["actionStepHistory"],
    runtimeSearchResultTypes: ["quickSwitcherResults"],
    extraModelSearchShortcut: ["quickSwitcherShortcut"],
  };

  function getSettingChangeEffects(definition) {
    const effects = [...(settingChangeEffectsByKey[definition.key] || [])];
    if (
      definition.key.endsWith("Hidden") ||
      definition.key.startsWith("nextgenNavigation")
    ) {
      effects.push("navigatorVisibility");
    }
    if (definition.flag) {
      effects.push("featureFlags");
    }
    return [...new Set(effects)];
  }

  function applySettingChange(navigator, definition, value) {
    getSettingChangeEffects(definition).forEach((effect) =>
      settingChangeEffects[effect](navigator, value),
    );
  }

  /**
   * Applies several settings, running each distinct effect once, at the
   * position of the first setting that needs it.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {object[]} definitions
   * @returns {void}
   */
  function applySettingChanges(navigator, definitions) {
    const applied = new Set();
    definitions.forEach((definition) => {
      const value = getSettingValue(definition.key);
      getSettingChangeEffects(definition).forEach((effect) => {
        if (!applied.has(effect)) {
          applied.add(effect);
          settingChangeEffects[effect](navigator, value);
        }
      });
    });
  }

  function applyEffectiveSettings(navigator) {
    applySettingChanges(navigator, SettingsDefinitions);
  }

  function formatShortcutEvent(event) {
    if (["Control", "Shift", "Alt", "Meta"].includes(event.key)) {
      return null;
    }

    const parts = [];
    if (event.ctrlKey) parts.push("Ctrl");
    if (event.metaKey) parts.push("Meta");
    if (event.altKey) parts.push("Alt");
    if (event.shiftKey) parts.push("Shift");
    parts.push(event.key.length === 1 ? event.key.toUpperCase() : event.key);
    return parts.join("+");
  }

  /**
   * Adds a section heading that participates in settings navigation.
   *
   * @param {HTMLElement} container
   * @param {string} tabId
   * @param {string} sectionName
   * @param {number} index
   * @returns {void}
   */
  function appendSettingsSectionHeading(
    container,
    tabId,
    sectionName,
    index,
  ) {
    const section = document.createElement("h3");
    section.className = "power-browser-settings-section-v2";
    section.textContent = sectionName;
    section.dataset.settingsSection = sectionName;
    section.id =
      `power-browser-settings-section-${tabId}-${index}`;
    container.appendChild(section);
  }

  function createSettingsButton(label, className = null, onClick = null) {
    return el("button", {
      type: "button",
      className: ["power-browser-button-v2", className].filter(Boolean).join(" "),
      textContent: label,
      onClick,
    });
  }

  const SETTINGS_DIAGNOSTIC_STATUSES = Object.freeze({
    idle: { label: "Not checked", tone: "neutral" },
    loading: { label: "Loading", tone: "info" },
    success: { label: "OK", tone: "success" },
    warning: { label: "Warning", tone: "warn" },
    error: { label: "Error", tone: "danger" },
  });

  function appendSettingsInfoEmpty(message) {
    settingsState.list.appendChild(
      el("div", { className: "power-browser-settings-info-empty-v2", textContent: message }),
    );
  }

  /**
   * @param {object} application An application-family member.
   * @returns {"Production"|"Sandbox"|"Branch"}
   */
  function getApplicationEnvironmentLabel(application) {
    if (!application.parentId && !application.parent) {
      return "Production";
    }
    return application.isBranch ? "Branch" : "Sandbox";
  }

  /**
   * Creates a read-only information card.
   *
   * @param {string} title
   * @param {Array<[string, unknown]>} entries
   * @param {string} [status]
   * @param {boolean} [copyable]
   * @returns {HTMLElement}
   */
  function createSettingsInfoCard(
    title,
    entries,
    status = "",
    copyable = true,
  ) {
    const heading = el("div", { className: "power-browser-settings-info-title-v2" }, [
      el("span", { textContent: title }),
    ]);
    if (status) {
      heading.appendChild(
        el("span", {
          className: "power-browser-chip-v2",
          dataset: { tone: "success" },
          textContent: status,
        }),
      );
    }

    const grid = el("dl", { className: "power-browser-settings-info-grid-v2" });
    entries.forEach(([label, rawValue]) => {
      const hasValue =
        rawValue !== null &&
        rawValue !== undefined &&
        rawValue !== "";
      const displayValue = hasValue
        ? String(rawValue)
        : "Unavailable";
      const valueRow = el("div", { className: "power-browser-settings-info-value-v2" }, [
        el("dd", { textContent: displayValue }),
      ]);
      if (hasValue && copyable) {
        const copyButton = createSettingsButton(
          "Copy",
          "power-browser-settings-copy-value-v2",
        );
        copyButton.setAttribute(
          "aria-label",
          `Copy ${label}`,
        );
        copyButton.addEventListener("click", () => {
          GM_setClipboard(String(rawValue));
          copyButton.textContent = "Copied";
          setTimeout(() => {
            if (copyButton.isConnected) {
              copyButton.textContent = "Copy";
            }
          }, 1400);
        });
        valueRow.appendChild(copyButton);
      }
      grid.appendChild(
        el("div", { className: "power-browser-settings-info-item-v2" }, [
          el("dt", { textContent: label }),
          valueRow,
        ]),
      );
    });
    const card = el("div", {
      className:
        "power-browser-settings-card-v2 power-browser-settings-info-card-v2",
    });
    card.append(heading, grid);
    return card;
  }

  /**
   * Formats a timestamp without failing on incomplete family data.
   *
   * @param {string|null|undefined} value
   * @returns {string}
   */
  function formatSettingsInfoDate(value) {
    if (!value) {
      return "Never";
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleString();
  }

  /**
   * Returns bearer availability, expiry and application-match diagnostics.
   *
   * @returns {{status: string, message: string, details: object}}
   */
  function getBearerDiagnostic() {
    const token = getBearerToken();
    if (!token) {
      return {
        status: "warning",
        message: "No runtime bearer is available.",
        details: {
          available: false,
        },
      };
    }

    try {
      const payload = decodeActionPlaygroundJwt(token);
      const expiresAt = payload.exp
        ? new Date(Number(payload.exp) * 1000)
        : null;
      const expired =
        expiresAt && expiresAt.getTime() <= Date.now();
      const currentApplicationId = String(
        getApplicationId(
          currentPowerBrowserContext?.artifactData,
          currentPowerBrowserContext?.applicationFamily,
          currentPowerBrowserContext?.identifier,
        ) || "",
      );
      const applicationMatches =
        !currentApplicationId ||
        String(payload.app_uuid || "") === currentApplicationId;
      const status =
        expired || !applicationMatches ? "error" : "success";
      const parts = [
        expired
          ? `Expired ${expiresAt.toLocaleString()}`
          : expiresAt
            ? `Expires ${expiresAt.toLocaleString()}`
            : "No expiry claim",
        applicationMatches
          ? "application UUID matches"
          : "application UUID does not match",
      ];
      return {
        status,
        message: parts.join("; "),
        details: {
          available: true,
          expiresAt: expiresAt?.toISOString() || null,
          expired: Boolean(expired),
          appUuid: payload.app_uuid || null,
          currentApplicationId: currentApplicationId || null,
          applicationMatches,
        },
      };
    } catch (error) {
      return {
        status: "error",
        message: getPowerBrowserErrorMessage(
          error,
          "Unable to inspect the runtime bearer.",
        ),
        details: {
          available: true,
          validJwt: false,
        },
      };
    }
  }

  /**
   * Creates a compact diagnostic status card.
   *
   * @param {string} title
   * @param {{status?: string, message?: string, updatedAt?: string|null}} diagnostic
   * @returns {HTMLElement}
   */
  function createSettingsDiagnosticCard(title, diagnostic) {
    const status = diagnostic.status || "idle";
    const card = el("div", {
      className: "power-browser-settings-diagnostic-v2",
      dataset: { status },
    });
    card.append(
      el("div", { className: "power-browser-settings-diagnostic-title-v2" }, [
        el("strong", { textContent: title }),
        el("span", {
          className: "power-browser-chip-v2",
          dataset: {
            tone: SETTINGS_DIAGNOSTIC_STATUSES[status]?.tone || "neutral",
          },
          textContent: SETTINGS_DIAGNOSTIC_STATUSES[status]?.label || status,
        }),
      ]),
      el("span", { textContent: diagnostic.message || "No status available." }),
    );
    if (diagnostic.updatedAt) {
      card.appendChild(
        el("span", { textContent: `Updated ${formatSettingsInfoDate(diagnostic.updatedAt)}` }),
      );
    }
    return card;
  }

  /**
   * Builds a token-free diagnostic snapshot suitable for support requests.
   *
   * @returns {object}
   */
  function buildPowerBrowserDiagnosticSummary() {
    const context = currentPowerBrowserContext;
    const bearer = getBearerDiagnostic();
    const applicationFamily = toApplicationFamilyList(
      context?.applicationFamily,
    );

    return {
      generatedAt: new Date().toISOString(),
      scriptVersion:
        globalThis.GM_info?.script?.version || null,
      page: {
        origin: location.origin,
        pathname: location.pathname,
        siteType: context?.siteType || SiteType.UNKNOWN,
      },
      application: {
        identifier: context?.identifier || null,
        applicationId:
          getApplicationId(
            context?.artifactData,
            context?.applicationFamily,
            context?.identifier,
          ) || null,
        familySize: applicationFamily.length,
      },
      dataSources: redactDiagnosticValue(powerBrowserDiagnostics),
      healthIssues: redactDiagnosticValue(powerBrowserHealthIssues),
      authentication: redactDiagnosticValue(applicationAuthState.current),
      timeline: diagnosticTimeline.entries(),
      csrfAvailable: Boolean(getNextgenCsrfToken()),
      bearer: bearer.details,
    };
  }

  /**
   * Bypasses caches and reloads artifact and application-family data.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {Promise<void>}
   */
  async function refreshPowerBrowserData(navigator) {
    actionSettingsRequestCache.clear();
    let artifactData = await fetchArtifact(true);
    const identifier = resolveApplicationIdentifier(artifactData);
    const siteType = detectSiteType(artifactData);
    const applicationFamily =
      await fetchApplicationFamily(identifier, true);
    artifactData = await ensureArtifactFreshAfterFamilyMerge(
      artifactData,
      applicationFamily,
    );

    updateCurrentPowerBrowserContext({
      artifactData,
      siteType,
      identifier,
      applicationFamily,
    });
    configurePowerBrowserFromContext(navigator, [
      "navigator",
      "applicationSwitcher",
      "modelSearch",
    ]);
    if (
      powerBrowserDiagnostics.artifact.status === "error" ||
      powerBrowserDiagnostics.applicationFamily.status === "error"
    ) {
      throw new Error(
        "Refresh completed, but one or more data sources failed.",
      );
    }
  }

  /**
   * Renders health checks and data-management actions on Info.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function renderSettingsDiagnostics(navigator) {
    appendSettingsSectionHeading(
      settingsState.list,
      "info",
      "Diagnostics",
      3,
    );
    const diagnostics = el("div", { className: "power-browser-settings-diagnostics-v2" });
    const csrfAvailable = Boolean(getNextgenCsrfToken());
    [
      ["Artifact", powerBrowserDiagnostics.artifact],
      ["Extension health", powerBrowserDiagnostics.health],
      [
        "Application family",
        powerBrowserDiagnostics.applicationFamily,
      ],
      ["GraphQL", powerBrowserDiagnostics.graphql],
      [
        "Action settings",
        powerBrowserDiagnostics.actionSettings,
      ],
      [
        "CSRF token",
        {
          status: csrfAvailable ? "success" : "warning",
          message: csrfAvailable
            ? "A CSRF token is available."
            : "No CSRF token is currently available.",
        },
      ],
      ["Runtime bearer", getBearerDiagnostic()],
    ].forEach(([title, diagnostic]) => {
      diagnostics.appendChild(
        createSettingsDiagnosticCard(title, diagnostic),
      );
    });
    if (powerBrowserDiagnostics.lastError) {
      diagnostics.appendChild(
        createSettingsDiagnosticCard("Last request error", {
          status: "error",
          message: `${powerBrowserDiagnostics.lastError.source}: ${powerBrowserDiagnostics.lastError.message}`,
          updatedAt: powerBrowserDiagnostics.lastError.updatedAt,
        }),
      );
    }
    settingsState.list.appendChild(diagnostics);

    const [refreshButton, copyButton, artifactButton] = [
      "Refresh data",
      "Copy diagnostics",
      "Artifact Explorer",
    ].map((label) =>
      createSettingsButton(label),
    );
    artifactButton.disabled = !currentPowerBrowserContext?.artifactData;
    artifactButton.addEventListener("click", () => {
      closeSettings();
      openArtifactExplorer(navigator);
    });
    const status = el("span", {
      className: "power-browser-settings-operation-status-v2",
      role: "status",
      "aria-live": "polite",
    });
    if (settingsState.infoOperationStatus) {
      status.dataset.status =
        settingsState.infoOperationStatus.status;
      status.textContent =
        settingsState.infoOperationStatus.message;
    }
    refreshButton.disabled =
      settingsState.infoOperationStatus?.status === "loading";
    refreshButton.addEventListener("click", async () => {
      settingsState.infoOperationStatus = {
        status: "loading",
        message: "Refreshing data…",
      };
      refreshButton.disabled = true;
      status.dataset.status = "loading";
      status.textContent = "Refreshing data…";
      try {
        await refreshPowerBrowserData(navigator);
        settingsState.infoOperationStatus = {
          status: "success",
          message: "Data refreshed.",
        };
        announcePowerBrowser("Power Browser data refreshed.");
        status.dataset.status = "success";
        status.textContent = "Data refreshed.";
        renderSettingsTab(navigator);
      } catch (error) {
        settingsState.infoOperationStatus = {
          status: "error",
          message: getPowerBrowserErrorMessage(
            error,
            "Unable to refresh data.",
          ),
        };
        status.dataset.status = "error";
        status.textContent =
          settingsState.infoOperationStatus.message;
        refreshButton.disabled = false;
        announcePowerBrowser(
          settingsState.infoOperationStatus.message,
          "assertive",
        );
      }
    });
    copyButton.addEventListener("click", () => {
      GM_setClipboard(
        JSON.stringify(
          buildPowerBrowserDiagnosticSummary(),
          null,
          2,
        ),
      );
      settingsState.infoOperationStatus = {
        status: "success",
        message: "Diagnostics copied.",
      };
      status.dataset.status = "success";
      status.textContent = "Diagnostics copied.";
      announcePowerBrowser(
        "Redacted Power Browser diagnostics copied.",
      );
    });
    settingsState.list.appendChild(
      el("div", { className: "power-browser-settings-actions-v2" }, [
        refreshButton,
        copyButton,
        artifactButton,
        status,
      ]),
    );

    appendSettingsSectionHeading(
      settingsState.list,
      "info",
      "Privacy & security",
      4,
    );
    settingsState.list.appendChild(
      createSettingsInfoCard(
        "Local-first operation",
        [
          [
            "Network",
            "Betty Blocks hosts provide application data; GitHub Releases provides update metadata.",
          ],
          [
            "Local storage",
            "Preferences, application overrides, update metadata, diagnostics, and artifact snapshots stay in the userscript manager.",
          ],
          [
            "Credentials",
            "Existing session credentials are used only for requested Betty Blocks features and are not sent to a Power Browser service.",
          ],
          [
            "Diagnostics",
            "Common authorization, cookie, CSRF, password, secret, and token fields are redacted before copying.",
          ],
          [
            "Analytics",
            "No analytics, advertising, or Power Browser telemetry is included.",
          ],
        ],
        "",
        false,
      ),
    );

    appendSettingsSectionHeading(
      settingsState.list,
      "info",
      "Event timeline",
      5,
    );
    const timeline = el("ol", { className: "power-browser-settings-timeline-v2" });
    const entries = diagnosticTimeline.entries().slice(-50).reverse();
    if (!entries.length) {
      timeline.appendChild(
        el("li", { textContent: "No diagnostic events recorded yet." }),
      );
    } else {
      entries.forEach((entry) => {
        timeline.appendChild(
          el("li", { dataset: { status: entry.status } }, [
            el("span", {
              textContent: [
                formatSettingsInfoDate(entry.timestamp),
                entry.source,
                entry.status,
              ]
                .filter(Boolean)
                .join(" · "),
            }),
            el("strong", { textContent: entry.message }),
          ]),
        );
      });
    }
    settingsState.list.appendChild(timeline);
  }

  /**
   * Renders application-family and artifact information.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function renderSettingsInfoTab(navigator) {
    const context = currentPowerBrowserContext;
    const artifactData = context?.artifactData || null;
    const identifier =
      context?.identifier ||
      resolveApplicationIdentifier(artifactData);
    const applications = sortApplicationFamily(
      context?.applicationFamily,
    );
    const currentApplication =
      applications.find(
        ({ application }) =>
          application.identifier === identifier,
      )?.application || null;

    appendSettingsSectionHeading(
      settingsState.list,
      "info",
      "Current application",
      0,
    );
    settingsState.list.appendChild(
      createSettingsInfoCard(
        currentApplication?.name || identifier || "Current application",
        [
          ["Identifier", identifier],
          [
            "Application UUID",
            getApplicationId(
              artifactData,
              context?.applicationFamily,
              identifier,
            ),
          ],
          ["Application ID", currentApplication?.id],
          ["Site type", context?.siteType || SiteType.UNKNOWN],
          [
            "Environment",
            currentApplication
              ? getApplicationEnvironmentLabel(currentApplication)
              : "Unavailable",
          ],
          [
            "Organization",
            currentApplication?.organization
              ? `${currentApplication.organization.name} (${currentApplication.organization.id})`
              : null,
          ],
          [
            "Application zone",
            currentApplication?.applicationZone
              ? `${currentApplication.applicationZone.label} (${currentApplication.applicationZone.name})`
              : null,
          ],
          ["Application URL", currentApplication?.url || location.origin],
        ],
        "Current",
      ),
    );

    appendSettingsSectionHeading(
      settingsState.list,
      "info",
      "Sandboxes",
      1,
    );
    if (!applications.length) {
      appendSettingsInfoEmpty(
        "Application-family information is unavailable. Sign in to My Betty Blocks and reload the page.",
      );
    } else {
      applications.forEach(({ application, depth }) => {
        const permissions = application.permissions || {};
        const access = permissions.isBuilder
          ? "Builder"
          : permissions.isMember
            ? "Member"
            : "No access";
        settingsState.list.appendChild(
          createSettingsInfoCard(
            `${depth ? `${"↳ ".repeat(depth)}` : ""}${application.name || application.identifier}`,
            [
              ["Identifier", application.identifier],
              ["Application UUID", application.appUuid],
              ["Environment", getApplicationEnvironmentLabel(application)],
              ["Parent", application.parent?.name || "None"],
              [
                "Application zone",
                application.applicationZone
                  ? `${application.applicationZone.label} (${application.applicationZone.name})`
                  : null,
              ],
              ["Access", access],
              [
                "Last merge to parent",
                formatSettingsInfoDate(
                  application.lastMerge?.insertedAt,
                ),
              ],
              ["Application URL", application.url],
            ],
            application.identifier === identifier ? "Current" : "",
          ),
        );
      });
    }

    appendSettingsSectionHeading(
      settingsState.list,
      "info",
      "Artifact",
      2,
    );
    if (!artifactData) {
      appendSettingsInfoEmpty("No artifact was retrieved for this application.");
    } else {
      const currentEndpoint = getCurrentEndpoint(artifactData);
      settingsState.list.appendChild(
        createSettingsInfoCard("Runtime artifact", [
          ["Artifact URL", resolveArtifactUrl()],
          [
            "Application identifier",
            artifactData.applicationIdentifier ||
              artifactData.appIdentifier ||
              identifier,
          ],
          [
            "Application UUID",
            artifactData.applicationId || artifactData.appId,
          ],
          [
            "Models",
            normalizeArtifactCollection(artifactData.models).length,
          ],
          [
            "Properties",
            normalizeArtifactCollection(artifactData.properties).length,
          ],
          ["Endpoints", normalizeEndpoints(artifactData.endpoints).length],
          [
            "Current endpoint",
            currentEndpoint?.name ||
              currentEndpoint?.label ||
              currentEndpoint?.url ||
              "None",
          ],
        ]),
      );
    }

    renderSettingsDiagnostics(navigator);
  }

  /**
   * Deletes every stored setting override and reapplies current defaults.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function resetAllPowerBrowserSettings(navigator) {
    if (
      !window.confirm(
        "Reset all Power Browser settings to their defaults?",
      )
    ) {
      return;
    }

    SettingsDefinitions.forEach((definition) => {
      GM_deleteValue(definition.key);
    });
    GM_deleteValue("powerBrowserApplicationProfiles");
    GM_deleteValue("powerBrowserApplicationProfileNames");
    GM_deleteValue(POWER_BROWSER_NAVIGATION_HIDDEN_KEY);
    applyEffectiveSettings(navigator);
    applyPersistentNavigatorVisibility(navigator, false);
    renderSettingsTab(navigator);
  }

  /**
   * Returns a portable snapshot of every Power Browser setting.
   *
   * @returns {object}
   */
  function createPowerBrowserSettingsExport() {
    return {
      format: "power-browser-settings",
      formatVersion: 1,
      exportedAt: new Date().toISOString(),
      scriptVersion:
        globalThis.GM_info?.script?.version || null,
      settings: Object.fromEntries(
        SettingsDefinitions.map((definition) => [
          definition.key,
          getGlobalSettingValue(definition.key),
        ]),
      ),
      applicationProfiles: GM_getValue(
        "powerBrowserApplicationProfiles",
        {},
      ),
      applicationProfileNames: GM_getValue(
        "powerBrowserApplicationProfileNames",
        {},
      ),
    };
  }

  /**
   * Downloads text using a temporary object URL.
   *
   * @param {string} filename
   * @param {string} text
   * @param {string} mimeType
   * @returns {void}
   */
  function downloadPowerBrowserTextFile(
    filename,
    text,
    mimeType,
  ) {
    const blob = new Blob([text], { type: mimeType });
    const objectUrl = URL.createObjectURL(blob);
    const link = el("a", { href: objectUrl, download: filename });
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
  }

  function isValidImportedSettingValue(definition, value) {
    return (
      (definition.type === "toggle" &&
        typeof value === "boolean") ||
      (definition.type === "shortcut" &&
        typeof value === "string") ||
      (definition.type === "theme" &&
        ["light", "dark", "betty"].includes(value)) ||
      (definition.type === "size" &&
        SETTINGS_SIZE_VALUES.includes(value)) ||
      (definition.type === "choice" &&
        definition.options.some((option) => option.value === value)) ||
      (definition.type === "number" &&
        typeof value === "number" &&
        Number.isFinite(value) &&
        Number.isInteger(value) &&
        value >= Number(definition.min) &&
        value <= Number(definition.max)) ||
      (definition.type === "sortable-list" &&
        isQuickSwitcherResultPreferences(value))
    );
  }

  /**
   * Keeps the known settings of an imported object and counts unknown keys.
   * Throws on the first known setting with an invalid value.
   *
   * @param {object} settings
   * @returns {{entries: Array<[string, unknown]>, ignored: number}}
   */
  function validateImportedSettings(settings) {
    let ignored = 0;
    const entries = Object.entries(settings).filter(([key, value]) => {
      const definition = getSettingDefinition(key);
      if (!definition) {
        ignored += 1;
        return false;
      }
      if (!isValidImportedSettingValue(definition, value)) {
        throw new Error(
          `Setting “${definition.label}” has an invalid value.`,
        );
      }
      return true;
    });
    return { entries, ignored };
  }

  /**
   * Stores the display name of an application profile, or removes it when
   * the name is empty.
   *
   * @param {string} identifier
   * @param {string} name
   * @returns {void}
   */
  function setApplicationProfileName(identifier, name) {
    const names = {
      ...GM_getValue("powerBrowserApplicationProfileNames", {}),
    };
    if (name) {
      names[identifier] = name;
    } else {
      delete names[identifier];
    }
    GM_setValue("powerBrowserApplicationProfileNames", names);
  }

  /**
   * Validates and applies an imported settings document.
   *
   * @param {unknown} payload
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {{applied: number, ignored: number}}
   */
  function importPowerBrowserSettings(payload, navigator) {
    if (!payload || typeof payload !== "object") {
      throw new Error("The imported file must contain a JSON object.");
    }

    if (payload.format === "power-browser-application-profile") {
      if (
        typeof payload.identifier !== "string" ||
        !payload.identifier ||
        !payload.settings ||
        typeof payload.settings !== "object" ||
        Array.isArray(payload.settings)
      ) {
        throw new Error("This application profile is invalid.");
      }
      const { entries, ignored } = validateImportedSettings(
        payload.settings,
      );
      if (!entries.length) {
        throw new Error(
          "The application profile contains no recognized settings.",
        );
      }
      GM_setValue("powerBrowserApplicationProfiles", {
        ...getApplicationProfiles(),
        [payload.identifier]: Object.fromEntries(entries),
      });
      if (typeof payload.name === "string" && payload.name.trim()) {
        setApplicationProfileName(payload.identifier, payload.name.trim());
      }
      applyEffectiveSettings(navigator);
      return {
        applied: entries.length,
        ignored,
      };
    }

    if (payload.format && payload.format !== "power-browser-settings") {
      throw new Error("This is not a Power Browser settings export.");
    }

    const importedSettings =
      payload.settings &&
      typeof payload.settings === "object" &&
      !Array.isArray(payload.settings)
        ? payload.settings
        : payload;
    const validated = validateImportedSettings(importedSettings);
    const validatedSettings = validated.entries;
    let { ignored } = validated;

    if (!validatedSettings.length) {
      throw new Error(
        "The imported file contains no recognized settings.",
      );
    }

    let validatedProfiles;
    if (Object.hasOwn(payload, "applicationProfiles")) {
      const profiles = payload.applicationProfiles;
      if (!profiles || typeof profiles !== "object" || Array.isArray(profiles)) {
        throw new Error("The application profiles must contain a JSON object.");
      }
      validatedProfiles = Object.fromEntries(
        Object.entries(profiles).map(([identifier, settings]) => {
          if (!identifier || !settings || typeof settings !== "object" || Array.isArray(settings)) {
            throw new Error("This application profile is invalid.");
          }
          const profile = validateImportedSettings(settings);
          ignored += profile.ignored;
          return [identifier, Object.fromEntries(profile.entries)];
        }),
      );
    }

    // A full backup contains global values, regardless of the editor's scope.
    // Validate every profile before writing or applying any imported settings.
    validatedSettings.forEach(([key, value]) => {
      GM_setValue(key, value);
    });
    if (validatedProfiles !== undefined) {
      GM_setValue(
        "powerBrowserApplicationProfiles",
        validatedProfiles,
      );
    }
    if (
      payload.applicationProfileNames &&
      typeof payload.applicationProfileNames === "object" &&
      !Array.isArray(payload.applicationProfileNames)
    ) {
      GM_setValue(
        "powerBrowserApplicationProfileNames",
        payload.applicationProfileNames,
      );
    }
    applyEffectiveSettings(navigator);

    return {
      applied: validatedSettings.length,
      ignored,
    };
  }

  /**
   * Renders settings backup and restore actions.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function renderSettingsDataControls(navigator) {
    appendSettingsSectionHeading(
      settingsState.list,
      "settings",
      "Data",
      2,
    );
    const [exportButton, copyButton, importButton] = [
      "Export file",
      "Copy JSON",
      "Import file",
    ].map((label) =>
      createSettingsButton(label),
    );
    const fileInput = el("input", {
      type: "file",
      accept: "application/json,.json",
      className: "power-browser-settings-file-input-v2",
      hidden: true,
      "aria-hidden": "true",
    });
    const status = el("span", {
      className: "power-browser-settings-operation-status-v2",
    });
    if (settingsState.operationStatus) {
      status.dataset.status =
        settingsState.operationStatus.status;
      status.textContent =
        settingsState.operationStatus.message;
    }

    const getJson = () =>
      JSON.stringify(createPowerBrowserSettingsExport(), null, 2);
    exportButton.addEventListener("click", () => {
      const timestamp = new Date()
        .toISOString()
        .replace(/[:.]/g, "-");
      downloadPowerBrowserTextFile(
        `power-browser-settings_${timestamp}.json`,
        getJson(),
        "application/json;charset=utf-8",
      );
      status.dataset.status = "success";
      status.textContent = "Settings exported.";
    });
    copyButton.addEventListener("click", () => {
      GM_setClipboard(getJson());
      status.dataset.status = "success";
      status.textContent = "Settings JSON copied.";
    });
    importButton.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", async () => {
      const file = fileInput.files?.[0];
      if (!file) {
        return;
      }

      importButton.disabled = true;
      status.dataset.status = "loading";
      status.textContent = "Validating settings…";
      try {
        const payload = JSON.parse(await file.text());
        const result = importPowerBrowserSettings(
          payload,
          navigator,
        );
        settingsState.operationStatus = {
          status: "success",
          message:
            `Imported ${result.applied} setting${result.applied === 1 ? "" : "s"}` +
            (result.ignored
              ? `; ignored ${result.ignored} unknown key${result.ignored === 1 ? "" : "s"}.`
              : "."),
        };
        renderSettingsTab(navigator);
      } catch (error) {
        status.dataset.status = "error";
        status.textContent = getPowerBrowserErrorMessage(
          error,
          "Unable to import settings.",
        );
        importButton.disabled = false;
        fileInput.value = "";
      }
    });

    const card = el("div", {
      className:
        "power-browser-settings-card-v2 power-browser-settings-info-card-v2 power-browser-settings-data-v2",
    });
    card.append(
      el("div", {
        className: "power-browser-settings-info-title-v2",
        textContent: "Backup and restore",
      }),
      el("span", {
        className: "power-browser-settings-description-v2",
        textContent:
          "Export your preferences as JSON or restore a validated Power Browser settings file.",
      }),
      el("div", { className: "power-browser-settings-actions-v2" }, [
        exportButton,
        copyButton,
        importButton,
        fileInput,
        status,
      ]),
    );
    settingsState.list.appendChild(card);
  }

  function renderPowerBrowserUpdateControls(navigator) {
    appendSettingsSectionHeading(
      settingsState.list,
      "settings",
      "Updates",
      1,
    );
    const title = el("strong");
    const currentVersion = String(
      globalThis.GM_info?.script?.version || "unknown",
    );
    title.textContent = powerBrowserUpdateState?.available
      ? `Version ${powerBrowserUpdateState.version} is available`
      : powerBrowserUpdateState?.development
        ? `Development version ${currentVersion}`
      : `Power Browser ${currentVersion}`;
    const description = el("span", {
      className: "power-browser-settings-description-v2",
    });
    description.textContent = powerBrowserUpdateState?.checking
      ? "Checking GitHub Releases…"
      : powerBrowserUpdateState?.error
        ? powerBrowserUpdateState.error
        : powerBrowserUpdateState?.available
          ? "Published through GitHub Releases. Install it through your userscript manager."
          : powerBrowserUpdateState?.development
            ? `This build is newer than the latest public release (${powerBrowserUpdateState.version}).`
          : "You are using the latest published release.";
    const actions = el("div", {
      className: "power-browser-settings-profile-actions-v2",
    });
    if (powerBrowserUpdateState?.available) {
      actions.appendChild(
        createSettingsButton(
          "Install update",
          "power-browser-button-primary-v2",
          () => openPowerBrowserTab(powerBrowserUpdateState.downloadUrl),
        ),
      );
    }
    if (powerBrowserUpdateState?.development) {
      actions.append(
        createSettingsButton("See latest release", null, () =>
          openPowerBrowserTab(powerBrowserUpdateState.releaseUrl),
        ),
        createSettingsButton("Show what’s new", null, () =>
          openPowerBrowserEducation(navigator, "updated"),
        ),
        createSettingsButton("Show welcome", null, () =>
          openPowerBrowserEducation(navigator, "welcome"),
        ),
      );
    }
    const check = createSettingsButton("Check now", null, () => {
      void checkPowerBrowserReleaseUpdate(navigator, {
        force: true,
      });
    });
    check.disabled = Boolean(powerBrowserUpdateState?.checking);
    actions.appendChild(check);
    const card = el("div", {
      className:
        "power-browser-settings-card-v2 power-browser-settings-update-v2",
    });
    card.append(
      el("div", { className: "power-browser-settings-copy-v2" }, [title, description]),
      actions,
    );
    settingsState.list.appendChild(card);
  }

  function renderApplicationProfileManagement(navigator) {
    appendSettingsSectionHeading(
      settingsState.list,
      "settings",
      "Application profiles",
      3,
    );
    const profiles = getApplicationProfiles();
    const identifiers = Object.keys(profiles).filter(
      (identifier) =>
        profiles[identifier] &&
        Object.keys(profiles[identifier]).length > 0,
    );
    if (!identifiers.length) {
      appendSettingsInfoEmpty(
        "No application-specific overrides have been saved yet.",
      );
      return;
    }

    const knownApplications = GM_getValue(
      "powerBrowserKnownApplications",
      {},
    );
    const profileNames = GM_getValue(
      "powerBrowserApplicationProfileNames",
      {},
    );
    identifiers
      .sort((left, right) =>
        String(
          profileNames[left] ||
            knownApplications[left]?.name ||
            left,
        ).localeCompare(
          String(
            profileNames[right] ||
              knownApplications[right]?.name ||
              right,
          ),
        ),
      )
      .forEach((identifier) => {
        const name = el("input", {
          type: "text",
          className: "power-browser-settings-profile-name-v2",
          value:
            profileNames[identifier] ||
            knownApplications[identifier]?.name ||
            identifier,
          "aria-label": `Profile name for ${identifier}`,
        });
        const description = el("span", {
          className: "power-browser-settings-description-v2",
        });
        const overrideCount = Object.keys(
          profiles[identifier],
        ).length;
        description.textContent =
          `${identifier} · ${overrideCount} override${overrideCount === 1 ? "" : "s"}` +
          (identifier === currentPowerBrowserContext?.identifier
            ? " · Current application"
            : "");
        name.addEventListener("change", () => {
          const value = name.value.trim();
          if (!value) {
            name.value =
              knownApplications[identifier]?.name || identifier;
          }
          setApplicationProfileName(identifier, value);
        });

        const exportButton = createSettingsButton("Export", null, () => {
          downloadPowerBrowserTextFile(
            `power-browser-profile_${identifier}.json`,
            JSON.stringify(
              {
                format: "power-browser-application-profile",
                formatVersion: 1,
                identifier,
                name: name.value.trim() || identifier,
                settings: profiles[identifier],
              },
              null,
              2,
            ),
            "application/json;charset=utf-8",
          );
        });
        const clearButton = createSettingsButton(
          "Clear overrides",
          "power-browser-settings-profile-clear-v2",
        );
        clearButton.addEventListener("click", () => {
          if (
            !window.confirm(
              `Clear all overrides for ${name.value || identifier}?`,
            )
          ) {
            return;
          }
          GM_setValue(
            "powerBrowserApplicationProfiles",
            removeApplicationProfile(
              getApplicationProfiles(),
              identifier,
            ),
          );
          setApplicationProfileName(identifier, "");
          if (
            identifier === currentPowerBrowserContext?.identifier
          ) {
            applyEffectiveSettings(navigator);
          }
          renderSettingsTab(navigator);
        });
        const card = el("div", {
          className:
            "power-browser-settings-card-v2 power-browser-settings-profile-v2",
        });
        card.append(
          el("div", { className: "power-browser-settings-copy-v2" }, [name, description]),
          el("div", { className: "power-browser-settings-profile-actions-v2" }, [
            exportButton,
            clearButton,
          ]),
        );
        settingsState.list.appendChild(card);
      });
  }

  /**
   * Renders the destructive reset control at the end of Settings.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function renderSettingsDangerZone(navigator) {
    appendSettingsSectionHeading(
      settingsState.list,
      "settings",
      "Danger zone",
      4,
    );
    const danger = el("div", { className: "power-browser-settings-danger-v2" }, [
      el("div", {}, [
        el("strong", { textContent: "Reset all settings" }),
        el("span", {
          textContent:
            "Delete every saved Power Browser preference and restore the current defaults.",
        }),
      ]),
      createSettingsButton(
        "Reset all settings",
        "power-browser-button-danger-v2",
        () => resetAllPowerBrowserSettings(navigator),
      ),
    ]);
    settingsState.list.appendChild(danger);
  }

  /**
   * Returns the unique section names in their displayed order.
   *
   * @param {string} tabId
   * @returns {string[]}
   */
  function getSettingsTabSections(tabId) {
    if (tabId === "info") {
      return [
        "Current application",
        "Sandboxes",
        "Artifact",
        "Diagnostics",
        "Privacy & security",
        "Event timeline",
      ];
    }

    if (tabId === "settings") {
      return [
        "Appearance",
        "Updates",
        "Data",
        "Application profiles",
        "Danger zone",
      ];
    }

    return [
      ...new Set(
        SettingsDefinitions.filter(
          (definition) => definition.tab === tabId,
        )
          .map((definition) => definition.section)
          .filter(Boolean),
      ),
    ];
  }

  /**
   * Marks the section strip link of the section in view.
   *
   * @returns {void}
   */
  function updateSettingsSectionLinkState() {
    if (!settingsState) {
      return;
    }

    settingsState.sectionStrip
      .querySelectorAll(".power-browser-settings-section-link-v2")
      .forEach((button) => {
        if (button.dataset.section === settingsState.activeSection) {
          button.setAttribute("aria-current", "true");
        } else {
          button.removeAttribute("aria-current");
        }
      });
  }

  /**
   * Updates the highlighted subsection to match the content scroll position.
   *
   * @returns {void}
   */
  function updateVisibleSettingsSection() {
    if (!settingsState) {
      return;
    }

    const headings = Array.from(
      settingsState.list.querySelectorAll("[data-settings-section]"),
    );
    if (!headings.length) {
      settingsState.activeSection = "";
      updateSettingsSectionLinkState();
      return;
    }

    const contentTop =
      settingsState.content.getBoundingClientRect().top + 20;
    let visibleHeading = headings[0];
    headings.forEach((heading) => {
      if (heading.getBoundingClientRect().top <= contentTop) {
        visibleHeading = heading;
      }
    });

    const atBottom =
      settingsState.content.scrollHeight -
        settingsState.content.scrollTop -
        settingsState.content.clientHeight <
      4;
    if (atBottom) {
      visibleHeading = headings.at(-1);
    }

    settingsState.activeSection =
      visibleHeading.dataset.settingsSection || "";
    updateSettingsSectionLinkState();
  }

  /**
   * Shows a settings tab and remembers the choice.
   *
   * @param {string} tabId
   * @param {string} activeSection
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function activateSettingsTab(tabId, activeSection, navigator) {
    settingsState.activeTab = tabId;
    settingsState.activeSection = activeSection;
    GM_setValue("powerBrowserSettingsActiveTab", tabId);
    renderSettingsTab(navigator);
  }

  /**
   * Switches tabs when needed and scrolls to a settings subsection.
   *
   * @param {string} tabId
   * @param {string} sectionName
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function navigateToSettingsSection(tabId, sectionName, navigator) {
    if (!settingsState) {
      return;
    }

    if (settingsState.activeTab !== tabId) {
      activateSettingsTab(tabId, sectionName, navigator);
    }

    settingsState.activeSection = sectionName;
    updateSettingsSectionLinkState();
    window.requestAnimationFrame(() => {
      Array.from(
        settingsState.list.querySelectorAll("[data-settings-section]"),
      )
        .find(
          (heading) =>
            heading.dataset.settingsSection === sectionName,
        )
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    });
  }

  /**
   * Renders the section strip of the active tab. The strip is hidden while
   * searching and for tabs with fewer than two sections.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function renderSettingsSectionNavigation(navigator) {
    if (!settingsState) {
      return;
    }

    const tabId = settingsState.activeTab;
    const sections = settingsState.searchQuery.trim()
      ? []
      : getSettingsTabSections(tabId);
    const tab = SettingsTabs.find(({ id }) => id === tabId);
    settingsState.sectionStrip.hidden = sections.length < 2;
    settingsState.sectionStrip.setAttribute(
      "aria-label",
      `${tab?.label || "Settings"} sections`,
    );
    settingsState.sectionStrip.replaceChildren(
      ...sections.map((sectionName) =>
        el("button", {
          type: "button",
          className: "power-browser-settings-section-link-v2",
          dataset: { section: sectionName },
          textContent: sectionName,
          onClick: () =>
            navigateToSettingsSection(tabId, sectionName, navigator),
        }),
      ),
    );

    updateSettingsSectionLinkState();
  }

  /**
   * Scrolls to and briefly highlights a setting selected through search.
   *
   * @param {string} settingKey
   * @returns {void}
   */
  function flashSettingsDefinition(settingKey) {
    window.requestAnimationFrame(() => {
      const card = Array.from(
        settingsState.list.querySelectorAll("[data-setting-key]"),
      ).find(
        (candidate) =>
          candidate.dataset.settingKey === settingKey,
      );
      if (!card) {
        return;
      }

      card.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      setTimeout(() => {
        if (!card.isConnected) {
          return;
        }

        card.classList.remove("setting-flash");
        void card.offsetWidth;
        card.classList.add("setting-flash");
        setTimeout(() => {
          card.classList.remove("setting-flash");
        }, 1700);
      }, 140);
    });
  }

  /**
   * Clears the search, opens the tab of a setting and highlights it.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {object} definition
   * @returns {void}
   */
  function showSettingsDefinition(navigator, definition) {
    settingsState.searchQuery = "";
    settingsState.searchInput.value = "";
    activateSettingsTab(definition.tab, definition.section || "", navigator);
    updateSettingsSectionLinkState();
    flashSettingsDefinition(definition.key);
  }

  /**
   * Opens the settings dialog on one setting, also before the dialog has
   * ever been opened.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {string} settingKey
   * @returns {void}
   */
  function openSettingsAtDefinition(navigator, settingKey) {
    const definition = getSettingDefinition(settingKey);
    openSettings(navigator);
    if (definition) {
      showSettingsDefinition(navigator, definition);
    }
  }

  /**
   * Renders matching settings from every tab.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {string} query
   * @returns {void}
   */
  function renderSettingsSearchResults(navigator, query) {
    const normalizedQuery = query.trim().toLowerCase();
    const matches = SettingsDefinitions.filter((definition) => {
      const tabLabel =
        SettingsTabs.find(({ id }) => id === definition.tab)
          ?.label || definition.tab;
      return [
        definition.label,
        definition.description,
        definition.section,
        definition.badge,
        tabLabel,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(normalizedQuery),
        );
    });

    settingsState.heading.textContent = "Search settings";
    settingsState.description.textContent =
      `${matches.length} result${matches.length === 1 ? "" : "s"} across all settings tabs.`;
    settingsState.reset.hidden = true;

    if (!matches.length) {
      appendSettingsInfoEmpty(`No settings match “${query.trim()}”.`);
      return;
    }

    const results = el("div", { className: "power-browser-settings-group-v2" });
    matches.forEach((definition) => {
      const tab =
        SettingsTabs.find(({ id }) => id === definition.tab);
      const result = el(
        "button",
        {
          type: "button",
          className:
            "power-browser-settings-row-v2 power-browser-settings-search-result-v2",
          onClick: () => showSettingsDefinition(navigator, definition),
        },
        el("span", { className: "power-browser-settings-copy-v2" }, [
          el("span", { className: "power-browser-settings-label-row-v2" }, [
            el("strong", { textContent: definition.label }),
            el("span", {
              className: "power-browser-chip-v2",
              textContent: [tab?.label || definition.tab, definition.section]
                .filter(Boolean)
                .join(" · "),
            }),
          ]),
          el("span", {
            className: "power-browser-settings-description-v2",
            textContent: definition.description,
          }),
        ]),
      );
      results.appendChild(result);
    });
    settingsState.list.appendChild(results);
  }

  /**
   * Shows the edit scope on the segmented control. "This application" is
   * unavailable while the current application is unknown, and the global
   * scope then applies.
   *
   * @returns {void}
   */
  function renderSettingsScopeControl() {
    const identifier = currentPowerBrowserContext?.identifier;
    const currentApplication =
      sortApplicationFamily(
        currentPowerBrowserContext?.applicationFamily,
      ).find(({ application }) => application.identifier === identifier)
        ?.application || null;
    const editingApplication =
      Boolean(identifier) &&
      GM_getValue("powerBrowserSettingsWriteScope", "global") ===
        "application";
    const { global, application } = settingsState.scopeButtons;
    application.disabled = !identifier;
    application.setAttribute(
      "aria-label",
      identifier
        ? `This application: ${currentApplication?.name || identifier}`
        : "This application (unavailable: the current application is unknown)",
    );
    global.setAttribute("aria-pressed", String(!editingApplication));
    application.setAttribute("aria-pressed", String(editingApplication));
  }

  /**
   * Returns the chips and the "Use global" link that show where a setting's
   * value comes from.
   */
  function createSettingsScopeLabels(navigator, definition, editingApplication) {
    if (hasCurrentApplicationSettingOverride(definition.key)) {
      return [
        el("span", {
          className: "power-browser-chip-v2",
          dataset: { tone: "warn" },
          textContent: editingApplication
            ? "Overridden here"
            : "Overridden for this application",
        }),
        el("button", {
          type: "button",
          className: "power-browser-link-v2 power-browser-settings-use-global-v2",
          textContent: "Use global",
          title: "Delete this application override and inherit the global value.",
          onClick: () => {
            if (clearCurrentApplicationSettingOverride(definition.key)) {
              reapplySettingFromDialog(navigator, definition);
            }
          },
        }),
      ];
    }
    return editingApplication
      ? [
          el("span", { className: "power-browser-chip-v2" }, [
            "Global",
            el("span", {
              className: "power-browser-visually-hidden-v2",
              textContent: ", inherited",
            }),
          ]),
        ]
      : [];
  }

  function renderSettingsTab(navigator) {
    if (!settingsState) {
      return;
    }

    const tab =
      SettingsTabs.find(({ id }) => id === settingsState.activeTab) ||
      SettingsTabs[0];
    settingsState.heading.textContent = tab.label;
    settingsState.description.textContent = tab.description;
    renderSettingsScopeControl();
    const editingApplication =
      settingsState.scopeButtons.application.getAttribute("aria-pressed") ===
      "true";
    settingsState.tabs
      .querySelectorAll(".power-browser-settings-tab-v2")
      .forEach((button) => {
        const isActive = button.dataset.tab === tab.id;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-selected", String(isActive));
        button.tabIndex = isActive ? 0 : -1;
      });
    settingsState.content.setAttribute(
      "aria-labelledby",
      `power-browser-settings-tab-${tab.id}-v2`,
    );
    settingsState.list.replaceChildren();
    const searchQuery = settingsState.searchQuery || "";
    if (searchQuery.trim()) {
      renderSettingsSearchResults(navigator, searchQuery);
      renderSettingsSectionNavigation(navigator);
      return;
    }
    settingsState.reset.hidden = !SettingsDefinitions.some(
      (definition) => definition.tab === tab.id,
    );
    const sections = getSettingsTabSections(tab.id);
    if (!sections.includes(settingsState.activeSection)) {
      settingsState.activeSection = sections[0] || "";
    }

    if (tab.id === "info") {
      renderSettingsInfoTab(navigator);
      renderSettingsSectionNavigation(navigator);
      return;
    }

    let currentSection = null;
    let sectionIndex = 0;
    let group = null;
    SettingsDefinitions.filter(
      (definition) => definition.tab === tab.id,
    ).forEach((definition) => {
      const section = definition.section || "";
      if (!group || section !== currentSection) {
        currentSection = section;
        if (section) {
          appendSettingsSectionHeading(
            settingsState.list,
            tab.id,
            section,
            sectionIndex,
          );
          sectionIndex += 1;
        }
        group = el("div", { className: "power-browser-settings-group-v2" });
        settingsState.list.appendChild(group);
      }

      const settingDisabled = Boolean(
        definition.enabledWhenIconOnly &&
          !getSettingValue("iconOnlyMode"),
      );
      const descriptionId = `power-browser-setting-${definition.key}-description-v2`;
      const row = el(
        "div",
        {
          className: [
            "power-browser-settings-row-v2",
            definition.type === "sortable-list"
              ? "power-browser-settings-row-list-v2"
              : "",
            settingDisabled ? "setting-disabled" : "",
          ]
            .filter(Boolean)
            .join(" "),
          dataset: { settingKey: definition.key },
        },
        [
          el("div", { className: "power-browser-settings-copy-v2" }, [
            el("div", { className: "power-browser-settings-label-row-v2" }, [
              el("strong", { textContent: definition.label }),
              definition.badge &&
                el("span", {
                  className: "power-browser-chip-v2",
                  dataset: { tone: "flag" },
                  textContent: definition.badge,
                }),
              ...createSettingsScopeLabels(
                navigator,
                definition,
                editingApplication,
              ),
            ]),
            el("span", {
              id: descriptionId,
              className: "power-browser-settings-description-v2",
              textContent: definition.description,
            }),
          ]),
          createSettingsControl(navigator, definition, settingDisabled),
        ],
      );
      const control = row.lastElementChild;
      (control.matches("label")
        ? control.querySelector("input")
        : control
      ).setAttribute("aria-describedby", descriptionId);
      group.appendChild(row);
    });
    if (tab.id === "settings") {
      renderPowerBrowserUpdateControls(navigator);
      renderSettingsDataControls(navigator);
      renderApplicationProfileManagement(navigator);
      renderSettingsDangerZone(navigator);
    }
    renderSettingsSectionNavigation(navigator);
  }

  /**
   * Creates the control of one setting row.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {object} definition
   * @param {boolean} settingDisabled
   * @returns {HTMLElement}
   */
  function createSettingsControl(navigator, definition, settingDisabled) {
    if (["theme", "choice", "size"].includes(definition.type)) {
      return createSettingsRadioPicker(navigator, definition);
    }
    if (definition.type === "number") {
      const input = el("input", {
        type: "number",
        className: "power-browser-settings-shortcut-v2 power-browser-settings-number-v2",
        min: String(definition.min),
        max: String(definition.max),
        step: "1",
        value: String(getEditableSettingValue(definition.key)),
        "aria-label": definition.label,
      });
      input.addEventListener("change", () => {
        const value = Math.min(
          Number(definition.max),
          Math.max(
            Number(definition.min),
            Math.floor(Number(input.value)),
          ),
        );
        input.value = String(value);
        saveSettingFromDialog(navigator, definition, value);
      });
      return input;
    }
    if (definition.type === "sortable-list") {
      return createSettingsSortableList(navigator, definition);
    }
    if (definition.type === "toggle") {
      const storedValue = Boolean(
        getEditableSettingValue(definition.key),
      );
      const input = el("input", {
        type: "checkbox",
        checked: definition.invertedValue ? !storedValue : storedValue,
        disabled: settingDisabled,
        "aria-label": definition.label,
      });
      input.addEventListener("change", () => {
        saveSettingFromDialog(
          navigator,
          definition,
          definition.invertedValue
            ? !input.checked
            : input.checked,
        );
      });
      return createSettingsToggleSwitch(
        input,
        settingDisabled ? "Enable Icons only to use this setting." : null,
      );
    }

    const input = el("input", {
      type: "text",
      readOnly: true,
      className: "power-browser-settings-shortcut-v2",
      value: String(getEditableSettingValue(definition.key) || ""),
      placeholder: "Click and press a shortcut",
      "aria-label": definition.label,
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Tab") {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      if (event.key === "Backspace" || event.key === "Delete") {
        input.value = "";
        saveSettingFromDialog(navigator, definition, "");
        return;
      }

      const shortcut = formatShortcutEvent(event);
      if (!shortcut) {
        return;
      }

      input.value = shortcut;
      saveSettingFromDialog(navigator, definition, shortcut);
    });
    return input;
  }

  /**
   * Creates the Quick switcher+ result-type list: drag an item or use the
   * arrow keys to change its priority, and switch types on or off.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {object} definition
   * @returns {HTMLElement}
   */
  function createSettingsSortableList(navigator, definition) {
    const sortableList = el("div", {
      className: "power-browser-settings-sortable-list-v2",
      role: "list",
      "aria-label": definition.label,
    });
    sortableList.addEventListener(
      "dragstart",
      (event) => event.preventDefault(),
      true,
    );
    const preferences = normalizeQuickSwitcherResultPreferences(
      getEditableSettingValue(definition.key),
    );
    const labels = new Map(
      (definition.items || []).map((item) => [item.id, item.label]),
    );
    const persistPreferences = (nextPreferences) =>
      saveSettingFromDialog(navigator, definition, nextPreferences);
    const readCurrentOrder = () => {
      const byId = new Map(
        preferences.map((preference) => [preference.id, preference]),
      );
      return Array.from(sortableList.children).map(({ dataset }) => ({
        ...byId.get(dataset.resultType),
      }));
    };
    preferences.forEach((preference, index) => {
      const itemName = labels.get(preference.id) || preference.id;
      const item = el("div", {
        className: "power-browser-settings-sortable-item-v2",
        dataset: { resultType: preference.id },
        tabIndex: 0,
        role: "listitem",
        "aria-label": `${itemName}, priority ${index + 1}`,
      });
      const input = el("input", {
        type: "checkbox",
        checked: preference.enabled,
        "aria-label": `Show ${itemName} results`,
      });
      input.addEventListener("change", () => {
        persistPreferences(
          preferences.map((itemPreference) =>
            itemPreference.id === preference.id
              ? { ...itemPreference, enabled: input.checked }
              : itemPreference,
          ),
        );
      });
      item.append(
        el("span", {
          className: "power-browser-settings-drag-handle-v2",
          innerHTML: SvgIcons.dragVertical,
          title: "Drag to change priority",
          "aria-hidden": "true",
        }),
        el("span", {
          className: "power-browser-settings-priority-v2",
          textContent: String(index + 1),
        }),
        el("strong", { textContent: itemName }),
        createSettingsToggleSwitch(input),
      );

      const updateDisplayedPriorities = () => {
        Array.from(sortableList.children).forEach(
          (orderedItem, priorityIndex) => {
            orderedItem.querySelector(
              ".power-browser-settings-priority-v2",
            ).textContent = String(priorityIndex + 1);
          },
        );
      };
      let activePointerId = null;
      const movePointerDrag = (event) => {
        if (activePointerId !== event.pointerId) {
          return;
        }
        event.preventDefault();
        const beforeItem = Array.from(sortableList.children)
          .filter((candidate) => candidate !== item)
          .find(
            (candidate) =>
              event.clientY <
              candidate.getBoundingClientRect().top +
                candidate.offsetHeight / 2,
          );
        sortableList.insertBefore(item, beforeItem || null);
        updateDisplayedPriorities();
      };
      const finishPointerDrag = (event, canceled = false) => {
        if (activePointerId !== event.pointerId) {
          return;
        }
        activePointerId = null;
        window.removeEventListener("pointermove", movePointerDrag, true);
        window.removeEventListener("pointerup", finishPointerDrag, true);
        window.removeEventListener("pointercancel", cancelPointerDrag, true);
        window.removeEventListener("blur", cancelPointerDrag, true);
        item.classList.remove("dragging");
        sortableList.classList.remove("dragging");
        document.documentElement.classList.remove(
          "power-browser-settings-sorting-v2",
        );
        if (canceled) {
          renderSettingsTab(navigator);
          return;
        }
        const nextPreferences = readCurrentOrder();
        if (
          nextPreferences.some(
            ({ id }, preferenceIndex) =>
              id !== preferences[preferenceIndex]?.id,
          )
        ) {
          persistPreferences(nextPreferences);
        }
      };
      const cancelPointerDrag = () => {
        if (activePointerId !== null) {
          finishPointerDrag({ pointerId: activePointerId }, true);
        }
      };
      item.addEventListener("pointerdown", (event) => {
        if (
          event.button !== 0 ||
          event.target.closest(".power-browser-settings-toggle-v2")
        ) {
          return;
        }
        event.preventDefault();
        activePointerId = event.pointerId;
        item.classList.add("dragging");
        sortableList.classList.add("dragging");
        document.documentElement.classList.add(
          "power-browser-settings-sorting-v2",
        );
        window.addEventListener("pointermove", movePointerDrag, true);
        window.addEventListener("pointerup", finishPointerDrag, true);
        window.addEventListener("pointercancel", cancelPointerDrag, true);
        window.addEventListener("blur", cancelPointerDrag, true);
      });
      item.addEventListener("keydown", (event) => {
        if (
          event.target !== item ||
          !["ArrowUp", "ArrowDown"].includes(event.key)
        ) {
          return;
        }
        event.preventDefault();
        const sibling =
          event.key === "ArrowUp"
            ? item.previousElementSibling
            : item.nextElementSibling;
        if (!sibling) return;
        sortableList.insertBefore(
          item,
          event.key === "ArrowUp" ? sibling : sibling.nextSibling,
        );
        persistPreferences(readCurrentOrder());
      });

      sortableList.appendChild(item);
    });
    return sortableList;
  }

  /**
   * Re-applies a setting after the dialog changed it and re-renders the tab.
   */
  function reapplySettingFromDialog(navigator, definition) {
    applySettingChange(
      navigator,
      definition,
      getSettingValue(definition.key),
    );
    renderSettingsTab(navigator);
  }

  function saveSettingFromDialog(navigator, definition, value) {
    setSettingValue(definition.key, value);
    reapplySettingFromDialog(navigator, definition);
  }

  function createSettingsToggleSwitch(input, title = null) {
    return el("label", { className: "power-browser-settings-toggle-v2", title }, [
      input,
      el("span", { className: "power-browser-settings-toggle-track-v2" }),
    ]);
  }

  /**
   * Renders a theme, size or choice setting as a radio group of buttons. Each
   * kind keeps its own class names, data attributes and option content.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {object} definition
   * @returns {HTMLElement}
   */
  function createSettingsRadioPicker(navigator, definition) {
    const createPicker = (className, selectedValue, options) =>
      el(
        "div",
        { className, role: "radiogroup", "aria-label": definition.label },
        options.map(([value, props, children]) => {
          const option = el("button", { type: "button", ...props }, children);
          option.classList.toggle("active", value === selectedValue);
          option.setAttribute("role", "radio");
          option.setAttribute("aria-checked", String(value === selectedValue));
          option.addEventListener("click", () =>
            saveSettingFromDialog(navigator, definition, value),
          );
          return option;
        }),
      );
    const createPreviewOption = (previewClassName, label) => [
      el("span", { className: previewClassName, "aria-hidden": "true" }),
      el("span", { textContent: label }),
    ];

    if (definition.type === "theme") {
      return createPicker(
        "power-browser-settings-theme-picker-v2",
        getPowerBrowserTheme(true),
        [
          ["light", "Light"],
          ["dark", "Dark"],
          ["betty", "Betty Blocks"],
        ].map(([theme, label]) => [
          theme,
          {
            className: "power-browser-settings-theme-option-v2",
            dataset: { theme },
          },
          createPreviewOption("power-browser-settings-theme-preview-v2", label),
        ]),
      );
    }

    if (definition.type === "size") {
      const sizeNames =
        definition.sizeKind === "dialog"
          ? [
              ["xs", "Compact"],
              ["sm", "Small"],
              ["md", "Default"],
              ["lg", "Large"],
              ["xl", "Maximum"],
            ]
          : [
              ["xs", "Smallest"],
              ["sm", "Small"],
              ["md", "Default"],
              ["lg", "Large"],
              ["xl", "Largest"],
            ];
      const sizeLabels = { xs: "XS", sm: "S", md: "M", lg: "L", xl: "XL" };
      return createPicker(
        "power-browser-settings-size-picker-v2",
        getSettingsSize(definition.key, true),
        sizeNames.map(([size, sizeName]) => [
          size,
          {
            className: "power-browser-settings-size-option-v2",
            dataset: { size, sizeKind: definition.sizeKind },
            title: sizeName,
            "aria-label": `${definition.label}: ${sizeName}`,
          },
          createPreviewOption(
            "power-browser-settings-size-preview-v2",
            sizeLabels[size],
          ),
        ]),
      );
    }

    return createPicker(
      "power-browser-settings-choice-picker-v2",
      getEditableSettingValue(definition.key),
      definition.options.map(({ value, label }) => [
        value,
        {
          className: "power-browser-settings-choice-option-v2",
          dataset: { value },
          textContent: label,
        },
      ]),
    );
  }

  function ensureSettingsDialog(navigator) {
    if (settingsState) {
      return settingsState;
    }

    const overlay = el("div", {
      className: "power-browser-settings-overlay-v2",
      "aria-hidden": "true",
    });

    const dialog = el("section", {
      className: "power-browser-settings-dialog-v2",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Power Browser settings",
      "aria-hidden": "true",
    });

    const scriptVersion = globalThis.GM_info?.script?.version;
    const brand = el("div", { className: "power-browser-settings-brand-v2" }, [
      el("span", {
        className: "power-browser-settings-brand-mark-v2",
        innerHTML: SvgIcons.bolt,
        "aria-hidden": "true",
      }),
      el("span", { className: "power-browser-settings-brand-name-v2" }, [
        el("strong", { textContent: "Power Browser" }),
        el("span", {
          className: "power-browser-settings-version-v2",
          textContent: scriptVersion ? `Version ${scriptVersion}` : "",
        }),
      ]),
    ]);

    const searchInput = el("input", {
      id: "power-browser-settings-search-input-v2",
      type: "search",
      placeholder: "Search settings",
      "aria-label": "Search all Power Browser settings",
    });
    const searchBar = el(
      "div",
      { className: "power-browser-settings-search-v2", role: "search" },
      [
        el("span", {
          className: "power-browser-settings-search-icon-v2",
          innerHTML: SvgIcons.search,
          "aria-hidden": "true",
        }),
        searchInput,
      ],
    );

    const tabs = el("div", {
      className: "power-browser-settings-tabs-v2",
      role: "tablist",
      "aria-label": "Settings tabs",
      "aria-orientation": "vertical",
    });

    SettingsTabs.forEach((tab) => {
      const button = el("button", {
        type: "button",
        id: `power-browser-settings-tab-${tab.id}-v2`,
        className: "power-browser-settings-tab-v2",
        dataset: { tab: tab.id },
        role: "tab",
        "aria-controls": "power-browser-settings-content-v2",
        innerHTML: `${tab.icon}<span></span>`,
      });
      button.lastElementChild.textContent = tab.label;
      button.addEventListener("keydown", (event) => {
        // Up and down move through the sidebar; left and right do the same
        // when a narrow dialog lays the tabs out in a row.
        if (
          ![
            "ArrowUp",
            "ArrowDown",
            "ArrowLeft",
            "ArrowRight",
            "Home",
            "End",
          ].includes(event.key)
        ) {
          return;
        }
        event.preventDefault();
        const buttons = [
          ...tabs.querySelectorAll(
            ".power-browser-settings-tab-v2",
          ),
        ];
        const currentIndex = buttons.indexOf(button);
        const nextIndex =
          event.key === "Home"
            ? 0
            : event.key === "End"
              ? buttons.length - 1
              : (currentIndex +
                    (["ArrowDown", "ArrowRight"].includes(event.key)
                      ? 1
                      : -1) +
                    buttons.length) %
                buttons.length;
        buttons[nextIndex].click();
        buttons[nextIndex].focus();
      });
      button.addEventListener("click", () => {
        settingsState.searchQuery = "";
        settingsState.searchInput.value = "";
        settingsState.content.scrollTop = 0;
        activateSettingsTab(
          tab.id,
          getSettingsTabSections(tab.id)[0] || "",
          navigator,
        );
      });
      tabs.appendChild(button);
    });

    const feedbackButton = el("button", {
      type: "button",
      className: "power-browser-settings-feedback-v2",
      innerHTML: `<span>Send feedback</span>${SvgIcons.external}`,
      "aria-label": "Send feedback (opens GitHub issues in a new tab)",
    });
    feedbackButton.addEventListener("click", () =>
      openPowerBrowserTab(
        "https://github.com/ebosdnl/powerbrowser-navigator/issues",
      ),
    );
    const sidebar = el("aside", { className: "power-browser-settings-sidebar-v2" }, [
      brand,
      searchBar,
      tabs,
      feedbackButton,
    ]);

    const heading = el("h2");
    const description = el("p");
    const closeButton = el("button", {
      type: "button",
      className: "power-browser-settings-close-v2",
      innerHTML: SvgIcons.close,
      "aria-label": "Close settings",
    });
    const scopeButtons = {
      global: el("button", { type: "button", textContent: "Global" }),
      application: el("button", {
        type: "button",
        textContent: "This application",
      }),
    };
    Object.entries(scopeButtons).forEach(([scope, button]) => {
      button.dataset.scope = scope;
      button.addEventListener("click", () => {
        GM_setValue("powerBrowserSettingsWriteScope", scope);
        renderSettingsTab(navigator);
      });
    });
    const scopeControl = el(
      "div",
      {
        className: "power-browser-settings-scope-v2",
        role: "group",
        "aria-label": "Settings edit scope",
      },
      [scopeButtons.global, scopeButtons.application],
    );
    const header = el("header", { className: "power-browser-settings-header-v2" }, [
      el("div", { className: "power-browser-settings-heading-v2" }, [heading, description]),
      scopeControl,
      closeButton,
    ]);
    const sectionStrip = el("nav", {
      className: "power-browser-settings-sections-v2",
      hidden: true,
    });

    const reloadText = el("span");
    const reloadButton = el("button", {
      type: "button",
      className: "power-browser-button-v2 power-browser-settings-reload-v2",
      textContent: "Reload page",
      onClick: () => location.reload(),
    });
    const reloadCopy = el("div", {}, [
      el("strong", { textContent: "Reload required" }),
      reloadText,
    ]);
    const reloadAlert = el(
      "div",
      { className: "power-browser-settings-alert-v2", role: "status" },
      [reloadCopy, reloadButton],
    );

    const list = el("div", { className: "power-browser-settings-list-v2" });
    const content = el(
      "div",
      {
        id: "power-browser-settings-content-v2",
        className: "power-browser-settings-content-v2",
        role: "tabpanel",
      },
      [list],
    );

    const reset = el("button", {
      type: "button",
      className: "power-browser-button-v2 power-browser-settings-reset-v2",
      textContent: "Reset this tab",
    });
    reset.addEventListener("click", () => {
      const tabDefinitions = SettingsDefinitions.filter(
        (definition) => definition.tab === settingsState.activeTab,
      );
      const editScope = GM_getValue(
        "powerBrowserSettingsWriteScope",
        "global",
      );
      tabDefinitions.forEach((definition) => {
        if (editScope === "application") {
          clearCurrentApplicationSettingOverride(definition.key);
        } else {
          setSettingValue(
            definition.key,
            definition.defaultValue,
          );
        }
      });
      applySettingChanges(navigator, tabDefinitions);
      renderSettingsTab(navigator);
    });
    const footer = el("footer", { className: "power-browser-settings-footer-v2" }, [
      el("span", { textContent: "Changes are applied on all tabs" }),
      reset,
    ]);
    const main = el("main", { className: "power-browser-settings-main-v2" }, [
      header,
      sectionStrip,
      reloadAlert,
      content,
      footer,
    ]);
    dialog.append(sidebar, main);
    document.body.append(overlay, dialog);

    const storedTab = GM_getValue(
      "powerBrowserSettingsActiveTab",
      "general",
    );
    const normalizedStoredTab =
      storedTab === "appearance" ? "settings" : storedTab;
    settingsState = {
      navigator,
      overlay,
      dialog,
      tabs,
      heading,
      description,
      scopeButtons,
      sectionStrip,
      searchInput,
      searchQuery: "",
      operationStatus: null,
      infoOperationStatus: null,
      content,
      list,
      reset,
      reloadAlert,
      reloadText,
      activeTab: SettingsTabs.some(
        ({ id }) => id === normalizedStoredTab,
      )
        ? normalizedStoredTab
        : "general",
      activeSection: "",
    };

    const closeSettingsFromClick = (event) =>
      closeSettings({ restoreFocus: event.detail === 0 });
    overlay.addEventListener("click", closeSettingsFromClick);
    closeButton.addEventListener("click", closeSettingsFromClick);
    searchInput.addEventListener("input", () => {
      settingsState.searchQuery = searchInput.value;
      settingsState.content.scrollTop = 0;
      renderSettingsTab(navigator);
    });
    content.addEventListener("scroll", () => {
      if (settingsSectionScrollFrame !== null) {
        return;
      }

      settingsSectionScrollFrame = window.requestAnimationFrame(() => {
        settingsSectionScrollFrame = null;
        updateVisibleSettingsSection();
      });
    });
    applyAppearanceSettings(navigator);
    updateSettingsReloadNotice();
    renderSettingsTab(navigator);
    return settingsState;
  }

  function openSettings(navigator) {
    closeModelSearch();
    const state = ensureSettingsDialog(navigator);
    renderSettingsTab(navigator);
    openPowerBrowserModal({
      dialog: state.dialog,
      overlay: state.overlay,
      toggleOpenClass: true,
      close: closeSettings,
      initialFocus: () => state.tabs.querySelector(".active"),
      announcement: "Power Browser settings opened.",
    });
  }

  function toggleSettings(navigator) {
    if (settingsState?.dialog.classList.contains("open")) {
      closeSettings();
      return;
    }
    openSettings(navigator);
  }

  function closeSettings({ restoreFocus = true } = {}) {
    if (!settingsState?.dialog.classList.contains("open")) {
      return;
    }

    closePowerBrowserModal(settingsState.dialog, { restoreFocus });
    if (
      !restoreFocus &&
      settingsState.dialog.contains(document.activeElement)
    ) {
      document.activeElement.blur?.();
    }
  }

  function handleSettingsGlobalShortcut(event, navigator) {
    const settingsOpen = settingsState?.dialog.classList.contains("open");
    const modelSearchOpen =
      modelSearchState?.dialog.classList.contains("open");
    const closeShortcut = String(
      getSettingValue("extraDialogCloseShortcut") || "",
    );

    if (
      (settingsOpen || modelSearchOpen) &&
      shortcutMatchesEvent(closeShortcut, event)
    ) {
      event.preventDefault();
      closeSettings();
      closeModelSearch();
      return;
    }

    const tagName = event.target?.tagName;
    if (
      ["INPUT", "TEXTAREA", "SELECT"].includes(tagName) ||
      event.target?.isContentEditable
    ) {
      return;
    }

    if (
      shortcutMatchesEvent(
        String(getSettingValue("extraMenuToggleShortcut") || ""),
        event,
      )
    ) {
      event.preventDefault();
      togglePersistentNavigatorVisibility(navigator);
    }
  }

  /**
   * Applies settings changed by another Power Browser tab to this page.
   *
   * Local changes are already applied by the settings controls and are ignored
   * here to prevent duplicate work.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function initializeSettingSynchronization(navigator) {
    if (typeof globalThis.GM_addValueChangeListener !== "function") {
      return;
    }

    SettingsDefinitions.forEach((definition) => {
      globalThis.GM_addValueChangeListener(
        definition.key,
        (_key, _oldValue, _newValue, remote) => {
          if (!remote) {
            return;
          }

          const value = getSettingValue(definition.key);
          applySettingChange(navigator, definition, value);

          if (
            settingsState?.dialog.classList.contains("open")
          ) {
            renderSettingsTab(navigator);
          }
        },
      );
    });
    globalThis.GM_addValueChangeListener(
      "powerBrowserApplicationProfiles",
      (_key, _oldValue, _newValue, remote) => {
        if (!remote) {
          return;
        }
        applyEffectiveSettings(navigator);
        if (settingsState?.dialog.classList.contains("open")) {
          renderSettingsTab(navigator);
        }
      },
    );
    globalThis.GM_addValueChangeListener(
      "powerBrowserSettingsWriteScope",
      (_key, _oldValue, _newValue, remote) => {
        if (!remote || !settingsState) {
          return;
        }
        if (settingsState.dialog.classList.contains("open")) {
          renderSettingsTab(navigator);
        } else {
          renderSettingsScopeControl();
        }
      },
    );
    globalThis.GM_addValueChangeListener(
      POWER_BROWSER_NAVIGATION_HIDDEN_KEY,
      (_key, _oldValue, newValue, remote) => {
        if (remote) {
          applyPersistentNavigatorVisibility(navigator, newValue);
        }
      },
    );
  }

  function initializeSettings(navigator) {
    const button = document.getElementById("settingsButton");

    if (!button) {
      return;
    }

    button.disabled = false;
    button.classList.remove(NAV_DISABLED_CLASS);
    button.setAttribute("aria-disabled", "false");
    setNavigatorTooltip(button, "Power Browser settings");
    button.addEventListener("click", () => toggleSettings(navigator));

    if (typeof GM_registerMenuCommand === "function") {
      GM_registerMenuCommand("Open Power Browser settings", () =>
        openSettings(navigator),
      );
    }

    document.addEventListener("keydown", (event) =>
      handleSettingsGlobalShortcut(event, navigator),
    );
    initializeSettingSynchronization(navigator);
    applyAppearanceSettings(navigator);
    applyNavigatorVisibilitySettings(navigator);
    applyPersistentNavigatorVisibility(
      navigator,
      GM_getValue(POWER_BROWSER_NAVIGATION_HIDDEN_KEY, false),
    );
  }

  function initializeHoldToHideMenu(navigator) {
    let hideActive = false;

    const showMenu = () => {
      navigator.navigatorBar.classList.remove(
        "power-browser-shift-hidden-v2",
      );
      hideActive = false;
    };

    document.addEventListener("keydown", (event) => {
      const shortcut = String(
        getSettingValue("extraMenuHideModifier") || "",
      );

      if (
        !hideActive &&
        shortcutMatchesEvent(shortcut, event)
      ) {
        navigator.navigatorBar.classList.add(
          "power-browser-shift-hidden-v2",
        );
        hideActive = true;
      }
    });

    document.addEventListener("keyup", (event) => {
      if (!hideActive) {
        return;
      }

      const shortcutParts = String(
        getSettingValue("extraMenuHideModifier") || "",
      )
        .split("+")
        .map((part) => part.trim().toLowerCase())
        .filter(Boolean);
      const releasedKeyAliases = {
        control: ["control", "ctrl"],
        meta: ["meta", "cmd", "command"],
        alt: ["alt", "option"],
        shift: ["shift"],
      };
      const releasedKey = event.key.toLowerCase();
      const aliases = releasedKeyAliases[releasedKey] || [releasedKey];

      if (aliases.some((key) => shortcutParts.includes(key))) {
        showMenu();
      }
    });
    window.addEventListener("blur", showMenu);
  }

  /**
   * Enable a navigator link after its destination is known.
   * @param {object} navigator
   * @param {string} id
   * @param {string|null} href
   * @param {boolean} [visible]
   */
  function updateNavigatorLink(navigator, id, href, visible = true) {
    const control = navigator.controls.get(id);

    if (!control) {
      return;
    }

    control.classList.toggle("power-browser-hidden-v2", !visible);

    if (!href) {
      control.removeAttribute("href");
      setNavigatorControlDisabled(control, true);
      return;
    }

    control.href = href;
    setNavigatorControlDisabled(control, false);
  }

  function getEnvironmentPrefix() {
    const environment = ["edge", "acceptance", "bench"].find((name) =>
      location.hostname.includes(`.${name}.`),
    );
    return environment ? `${environment}.` : "";
  }

  function getBettyBuilderOrigin(identifier) {
    return `https://${identifier}.${getEnvironmentPrefix()}bettyblocks.com`;
  }

  function getCurrentEndpoint(artifactData) {
    const endpoints = normalizeEndpoints(artifactData?.endpoints);
    const pathname = location.pathname;

    return (
      endpoints.find((endpoint) => {
        if (!endpoint?.url) {
          return false;
        }

        const pattern = endpoint.url
          .split("/")
          .map((part) => (part.startsWith(":") ? "[^/]+" : part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")))
          .join("/");

        return new RegExp(`^${pattern}/?$`).test(pathname);
      }) || null
    );
  }

  function getBuilderPageId() {
    return (
      location.pathname.match(
        /\/(?:page-builder|pro-coder-mode)\/([a-f0-9-]+)/i,
      )?.[1] || null
    );
  }

  function getApplicationId(artifactData, applicationFamily, identifier) {
    const applications = toApplicationFamilyList(applicationFamily);
    const currentApplication = applications.find(
      (application) => application.identifier === identifier,
    );

    return (
      artifactData?.applicationId ||
      artifactData?.appId ||
      pageWindow.Betty?.application_id ||
      currentApplication?.appUuid ||
      null
    );
  }

  function getBearerToken() {
    const token = localStorage.getItem("TOKEN");
    return typeof token === "string" && token.trim() ? token.trim() : null;
  }

  function updateBearerButtonState(button) {
    const tokenAvailable = Boolean(getBearerToken());

    setNavigatorControlDisabled(button, !tokenAvailable);
    setNavigatorTooltip(
      button,
      tokenAvailable
        ? "Copy the runtime bearer token"
        : "Bearer token unavailable. Are you logged in? Betty Auth is not supported.",
    );
  }

  function showBearerFeedback(button, succeeded) {
    const label = button.querySelector("span");
    const message = succeeded ? "Copied" : "Copy failed";

    clearTimeout(bearerFeedbackTimeout);
    button.classList.remove(
      "power-browser-bearer-copied-v2",
      "power-browser-bearer-error-v2",
    );
    button.classList.add(
      succeeded
        ? "power-browser-bearer-copied-v2"
        : "power-browser-bearer-error-v2",
    );

    if (label) {
      label.textContent = message;
    }
    setNavigatorTooltip(button, message);
    announcePowerBrowser(
      succeeded ? "Bearer token copied." : "The bearer token could not be copied.",
    );

    bearerFeedbackTimeout = setTimeout(() => {
      button.classList.remove(
        "power-browser-bearer-copied-v2",
        "power-browser-bearer-error-v2",
      );

      if (label) {
        label.textContent = "Bearer";
      }
      updateBearerButtonState(button);
    }, 1200);
  }

  async function copyBearerToken(button) {
    const token = getBearerToken();

    if (!token) {
      updateBearerButtonState(button);
      showBearerFeedback(button, false);
      return;
    }

    const payload = `{\n    "Authorization": "Bearer ${token}"\n}`;

    try {
      if (typeof GM_setClipboard === "function") {
        GM_setClipboard(payload, "text");
      } else {
        await window.navigator.clipboard.writeText(payload);
      }

      showBearerFeedback(button, true);
    } catch (error) {
      console.warn("[Power Browser v2] Unable to copy the bearer token.", error);
      showBearerFeedback(button, false);
    }
  }

  function configureBearerButton(navigator, visible) {
    const button = navigator.controls.get("buttonCopyBearer");

    if (!button) {
      return;
    }

    button.classList.toggle("power-browser-hidden-v2", !visible);

    if (!visible) {
      clearInterval(bearerTokenWatchInterval);
      bearerTokenWatchInterval = null;
      return;
    }

    if (!button.dataset.powerBrowserListener) {
      button.dataset.powerBrowserListener = "true";
      button.addEventListener("click", () => {
        void copyBearerToken(button);
      });
    }

    updateBearerButtonState(button);

    if (!bearerTokenWatchInterval) {
      let previousToken = getBearerToken();
      bearerTokenWatchInterval = setInterval(() => {
        const currentToken = getBearerToken();

        if (currentToken !== previousToken) {
          previousToken = currentToken;
          updateBearerButtonState(button);
        }
      }, 500);
    }
  }

  function normalizeArtifactCollection(collection) {
    if (Array.isArray(collection)) {
      return collection.filter(Boolean);
    }

    return collection && typeof collection === "object"
      ? Object.values(collection).filter(Boolean)
      : [];
  }

  function getSearchDisplayName(item, fallback) {
    return item?.label || item?.name || item?.id || fallback;
  }

  const QUICK_SWITCHER_NAVIGATION_ITEMS = Object.freeze([
    { testId: "builderbar-dashboard", title: "Dashboard", path: "/app" },
    { testId: "builderbar-modules", title: "Modules", path: "/app/modules" },
    {
      testId: "builderbar-appblueprint",
      title: "App Blueprint",
      path: "/app/app-blueprint",
    },
    { testId: "builderbar-pages", title: "Pages", path: "/app/pages" },
    { testId: "builderbar-models", title: "Models", path: "/app/models" },
    { testId: "builderbar-actions", title: "Actions", path: "/app/actions" },
    {
      testId: "builderbar-blockstore",
      title: "Block Store",
      externalDestination: "block-store",
    },
    { testId: "builderbar-logs", title: "Logs", path: "/app/logs" },
    {
      testId: "builderbar-themebuilder",
      title: "Theme Builder",
      path: "/app/theme-builder",
    },
    {
      testId: "builderbar-rolesand permissions",
      title: "Roles and permissions",
      path: "/app/roles",
    },
    {
      testId: "builderbar-configurations",
      title: "Configurations",
      path: "/app/configurations",
    },
    {
      testId: "builderbar-publicfiles",
      title: "Public files",
      path: "/app/files",
    },
    {
      testId: "builderbar-authenticationprofiles",
      title: "Authentication profiles",
      path: "/app/authentication-profiles",
    },
    {
      testId: "builderbar-translations",
      title: "Translations",
      path: "/app/translations",
    },
    {
      testId: "builderbar-applicationsettings",
      title: "Application settings",
      path: "/app/settings",
    },
  ]);

  const QUICK_SWITCHER_ACTIONS_QUERY = `query Actions($perPage: Int, $page: Int, $filter: ActionFilter, $order: [ActionOrder], $visibility: ActionVisibility) {
    actions(perPage: $perPage, page: $page, filter: $filter, order: $order, visibility: $visibility) {
      results {
        id name description
        folder { id name }
      }
      pageInfo { currentPage hasNextPage lastPage totalCount }
    }
  }`;

  const QUICK_SWITCHER_VIEW_BRIDGE_REQUEST =
    "power-browser:betty5-references:request";
  const QUICK_SWITCHER_VIEW_BRIDGE_RESPONSE =
    "power-browser:betty5-references:response";
  const QUICK_SWITCHER_VIEW_STORAGE_KEY = "powerBrowserQuickSwitcherViews";
  const QUICK_SWITCHER_VISITS_STORAGE_KEY =
    "powerBrowserQuickSwitcherVisits";
  const QUICK_SWITCHER_VISIT_LIMIT = 100;
  const QUICK_SWITCHER_FREQUENT_RESULT_LIMIT = 10;
  const QUICK_SWITCHER_TYPE_LABELS = Object.freeze({
    navigation: "Navigation",
    page: "Page",
    action: "Action",
    view: "View",
    relation: "Relation",
    property: "Property",
    model: "Model",
  });
  const QUICK_SWITCHER_VIEW_CACHE_VERSION = 2;
  const QUICK_SWITCHER_DEVELOPMENT_CACHE_TTL = 5 * 60 * 1000;
  let quickSwitcherViewBridgeInstalled = false;

  function buildQuickSwitcherNavigationEntries() {
    const renderedNavigation = new Map(
      Array.from(
        document.querySelectorAll('nav [data-testid^="builderbar-"]'),
      ).map((element) => [element.getAttribute("data-testid"), element]),
    );
    return QUICK_SWITCHER_NAVIGATION_ITEMS.map((item, order) => {
        const element = renderedNavigation.get(item.testId);
        const href = element?.getAttribute("href") || item.path || "";
        return {
          type: "navigation",
          id: item.testId,
          navigationTestId: item.testId,
          navigationPath: item.path || null,
          externalDestination: item.externalDestination || null,
          title: item.title,
          meta: element ? "Current navigation" : "Navigation",
          order,
          searchText: ["navigation", "nav", item.title, item.testId, href]
            .filter(Boolean)
            .join(" ")
            .toLowerCase(),
        };
      });
  }

  function buildActionSearchEntries(actions) {
    return actions
      .filter((action) => action?.id)
      .map((action) => {
        const title = getSearchDisplayName(action, "Unnamed action");
        const folderName = action.folder?.name || "No folder";
        return {
          type: "action",
          id: String(action.id),
          title,
          meta: `${folderName} · ${action.id}`,
          searchText: [
            "action",
            action.id,
            action.name,
            action.description,
            folderName,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase(),
        };
      })
      .sort(compareQuickSwitcherTitles);
  }

  async function fetchQuickSwitcherActions(identifier) {
    const actions = [];
    let page = 1;
    let hasNextPage = true;

    while (hasNextPage && page <= 100) {
      const data = await requestNextgenActionStepGraphql(
        "Actions",
        QUICK_SWITCHER_ACTIONS_QUERY,
        {
          perPage: 50,
          page,
          filter: { field: { name: { like: "" } } },
          order: [{ field: "name", direction: "ASC" }],
          visibility: "all",
        },
      );
      const connection = data?.actions;
      actions.push(...(connection?.results || []));
      hasNextPage = Boolean(connection?.pageInfo?.hasNextPage);
      page += 1;
    }

    console.info("[Power Browser] Quick switcher+ actions loaded.", {
      identifier,
      count: actions.length,
      operationName: "Actions",
    });
    return buildActionSearchEntries(actions);
  }

  function sanitizeBetty5Reference(reference) {
    if (!reference || typeof reference !== "object") {
      return null;
    }

    return {
      id: reference.id || null,
      name: reference.name || null,
      label: reference.label || null,
      form_id: Object.hasOwn(reference, "form_id")
        ? reference.form_id
        : reference.formId,
      model_id: reference.model_id || reference.modelId || null,
      section: reference.section || null,
    };
  }

  function getDirectBetty5CachedReferences() {
    const betty = pageWindow.Betty;
    const references = betty?.Cache?.references;
    if (betty?.loaded !== true || !Array.isArray(references?.models)) {
      return null;
    }

    return references.models
      .map((reference) =>
        sanitizeBetty5Reference(reference?.attributes || reference),
      )
      .filter(Boolean);
  }

  function installQuickSwitcherViewBridge() {
    if (quickSwitcherViewBridgeInstalled) {
      return;
    }
    quickSwitcherViewBridgeInstalled = true;

    const script = document.createElement("script");
    script.dataset.powerBrowserBetty5ReferenceBridge = "true";
    script.textContent = `(() => {
      if (window.__powerBrowserBetty5ReferenceBridge) return;
      window.__powerBrowserBetty5ReferenceBridge = true;
      document.addEventListener(${JSON.stringify(QUICK_SWITCHER_VIEW_BRIDGE_REQUEST)}, (event) => {
        const requestId = typeof event.detail === "string" ? event.detail : "";
        const collection = window.Betty?.Cache?.references;
        const models = window.Betty?.loaded === true && Array.isArray(collection?.models)
          ? collection.models
          : null;
        const references = models?.map((model) => {
          const reference = model?.attributes || model || {};
          return {
            id: reference.id || null,
            name: reference.name || null,
            label: reference.label || null,
            form_id: Object.prototype.hasOwnProperty.call(reference, "form_id")
              ? reference.form_id
              : reference.formId,
            model_id: reference.model_id || reference.modelId || null,
            section: reference.section || null,
          };
        }).filter((reference) => reference.id) || null;
        document.dispatchEvent(new CustomEvent(
          ${JSON.stringify(QUICK_SWITCHER_VIEW_BRIDGE_RESPONSE)},
          { detail: JSON.stringify({ requestId, references }) },
        ));
      });
    })();`;
    (document.head || document.documentElement).appendChild(script);
    script.remove();
  }

  function requestBetty5CachedReferencesFromPage() {
    installQuickSwitcherViewBridge();
    const requestId = `${Date.now()}:${Math.random().toString(36).slice(2)}`;

    return new Promise((resolve) => {
      let settled = false;
      const finish = (references) => {
        if (settled) {
          return;
        }
        settled = true;
        window.clearTimeout(timeout);
        document.removeEventListener(
          QUICK_SWITCHER_VIEW_BRIDGE_RESPONSE,
          handleResponse,
        );
        resolve(references);
      };
      const handleResponse = (event) => {
        try {
          const payload = JSON.parse(event.detail || "{}");
          if (payload.requestId !== requestId) {
            return;
          }
          finish(
            Array.isArray(payload.references)
              ? payload.references
                  .map(sanitizeBetty5Reference)
                  .filter(Boolean)
              : null,
          );
        } catch (_error) {
          finish(null);
        }
      };
      const timeout = window.setTimeout(() => finish(null), 1000);
      document.addEventListener(
        QUICK_SWITCHER_VIEW_BRIDGE_RESPONSE,
        handleResponse,
      );
      document.dispatchEvent(
        new CustomEvent(QUICK_SWITCHER_VIEW_BRIDGE_REQUEST, {
          detail: requestId,
        }),
      );
    });
  }

  function getStoredQuickSwitcherViews(identifier, applicationFamily) {
    const stored = GM_getValue(QUICK_SWITCHER_VIEW_STORAGE_KEY, {});
    const entry = stored?.[identifier];
    if (!entry || !Array.isArray(entry.references)) {
      return null;
    }
    const policy = getQuickSwitcherViewCachePolicy(
      identifier,
      applicationFamily,
    );
    const cacheVersionMatches =
      entry.cacheVersion === QUICK_SWITCHER_VIEW_CACHE_VERSION;
    const isFresh =
      cacheVersionMatches &&
      isQuickSwitcherViewCacheFresh(
        entry,
        policy,
        Date.now(),
        QUICK_SWITCHER_DEVELOPMENT_CACHE_TTL,
      );

    return {
      references: entry.references
        .map(sanitizeBetty5Reference)
        .filter(Boolean),
      isFresh,
      policy,
    };
  }

  function storeQuickSwitcherViews(
    identifier,
    references,
    applicationFamily,
  ) {
    if (!identifier || !Array.isArray(references)) {
      return;
    }
    const policy = getQuickSwitcherViewCachePolicy(
      identifier,
      applicationFamily,
    );
    const stored = GM_getValue(QUICK_SWITCHER_VIEW_STORAGE_KEY, {});
    GM_setValue(QUICK_SWITCHER_VIEW_STORAGE_KEY, {
      ...(stored && typeof stored === "object" ? stored : {}),
      [identifier]: {
        cacheVersion: QUICK_SWITCHER_VIEW_CACHE_VERSION,
        savedAt: Date.now(),
        environmentKind: policy.kind,
        lowerMergeVersions: policy.lowerMergeVersions,
        references: references
          .map(sanitizeBetty5Reference)
          .filter(Boolean),
      },
    });
  }

  async function getBetty5CachedReferences(identifier, applicationFamily) {
    const directReferences = getDirectBetty5CachedReferences();
    const references =
      directReferences || (await requestBetty5CachedReferencesFromPage());
    if (references) {
      storeQuickSwitcherViews(identifier, references, applicationFamily);
      return {
        references,
        source: directReferences
          ? "Betty.Cache.references"
          : "Betty page-context bridge",
        needsRefresh: false,
      };
    }

    const storedCache = getStoredQuickSwitcherViews(
      identifier,
      applicationFamily,
    );
    return storedCache
      ? {
          references: storedCache.references,
          source: "application view cache",
          needsRefresh: !storedCache.isFresh,
          policy: storedCache.policy,
        }
      : null;
  }

  function mergeQuickSwitcherViewReferences(
    identifier,
    references,
    applicationFamily,
  ) {
    const storedCache = getStoredQuickSwitcherViews(
      identifier,
      applicationFamily,
    );
    const merged = new Map(
      (storedCache?.isFresh ? storedCache.references : []).map(
        (reference) => [String(reference.id), reference],
      ),
    );
    references.forEach((reference) => {
      const normalized = sanitizeBetty5Reference(reference);
      if (normalized?.id) {
        merged.set(String(normalized.id), normalized);
      }
    });
    const result = [...merged.values()];
    storeQuickSwitcherViews(identifier, result, applicationFamily);
    return result;
  }

  async function syncNativeBetty5ViewResults(state, query) {
    const normalizedQuery = query.trim().replace(/^view\s+/i, "");
    if (
      !normalizedQuery ||
      !state?.identifier ||
      !state.dialog.classList.contains("open") ||
      !document.querySelector('[data-nav="search"]')
    ) {
      return;
    }

    const sequence = (state.nativeViewSearchSequence || 0) + 1;
    state.nativeViewSearchSequence = sequence;
    document.documentElement.dataset.powerBrowserNativeSearchProxy = "true";
    let searchbox = document.querySelector("#searchbox");
    if (!searchbox) {
      state.nativeSearchOpenedByQuickSwitcher = true;
      document.querySelector('[data-nav="search"]')?.click();
      await new Promise((resolve) => window.requestAnimationFrame(resolve));
      searchbox = document.querySelector("#searchbox");
    }
    if (!searchbox || sequence !== state.nativeViewSearchSequence) {
      return;
    }

    searchbox.dataset.powerBrowserQuickSwitcherProxy = "true";
    searchbox.setAttribute("aria-hidden", "true");
    const nativeInput = searchbox.querySelector("input");
    if (!nativeInput) {
      return;
    }

    nativeInput.value = normalizedQuery;
    nativeInput.dispatchEvent(new Event("input", { bubbles: true }));
    await new Promise((resolve) => window.requestAnimationFrame(resolve));
    if (
      sequence !== state.nativeViewSearchSequence ||
      state.input.value.trim() !== query.trim()
    ) {
      return;
    }

    const references = Array.from(
      searchbox.querySelectorAll('li[data-kind="reference"][data-id]'),
    ).map((row) => ({
      id: row.dataset.id,
      name: row.textContent.trim(),
      form_id: null,
      model_id: null,
      section: "Betty 5",
    }));
    if (references.length) {
      const mergedReferences = mergeQuickSwitcherViewReferences(
        state.identifier,
        references,
        state.applicationFamily,
      );
      state.viewEntries = buildBetty5ViewSearchEntries(
        mergedReferences,
        state.artifactData,
      );
      state.viewsLoaded = true;
      refreshQuickSwitcherEntries();
      renderModelSearchResults();
      console.info(
        "[Power Browser] Quick switcher+ model views loaded from Betty's native search.",
        {
          identifier: state.identifier,
          query: normalizedQuery,
          count: references.length,
        },
      );
    }
    state.input.focus({ preventScroll: true });
  }

  function closeNativeBetty5SearchProxy(state) {
    if (!state) {
      return;
    }
    document.documentElement.removeAttribute(
      "data-power-browser-native-search-proxy",
    );
    state.nativeViewSearchSequence =
      (state.nativeViewSearchSequence || 0) + 1;
    const searchbox = document.querySelector(
      '#searchbox[data-power-browser-quick-switcher-proxy="true"]',
    );
    if (!searchbox) {
      state.nativeSearchOpenedByQuickSwitcher = false;
      return;
    }

    if (state.nativeSearchOpenedByQuickSwitcher) {
      searchbox.querySelector(".close-popup")?.click();
    } else {
      searchbox.removeAttribute("data-power-browser-quick-switcher-proxy");
      searchbox.removeAttribute("aria-hidden");
    }
    state.nativeSearchOpenedByQuickSwitcher = false;
  }

  async function requestBetty5ReferencesWithUserscript(url, headers) {
    if (typeof globalThis.GM_xmlhttpRequest !== "function") {
      throw new Error("No authenticated request method is available.");
    }

    const response = await sendUserscriptRequest(
      {
        method: "GET",
        url,
        headers,
        timeout: 10000,
        anonymous: false,
      },
      {
        networkError: "The Betty 5 reference request failed.",
        timeoutError: "The Betty 5 reference request timed out.",
      },
    );
    if (response.status < 200 || response.status >= 300) {
      throw new Error(`Betty 5 returned status ${response.status}.`);
    }
    try {
      return JSON.parse(response.responseText);
    } catch (_error) {
      throw new Error("Betty 5 returned invalid reference data.");
    }
  }

  async function requestBetty5References(identifier) {
    const editorOrigin = getBettyBuilderOrigin(identifier);
    const url = `${editorOrigin}/api/v2/bootstrap/references`;
    const csrfToken = pageWindow.Betty?.CSRF || getNextgenCsrfToken();
    const headers = {
      Accept: "application/json",
      "application-identifier": identifier,
      ...(csrfToken ? { "x-csrf-token": csrfToken } : {}),
      ...(getBearerToken()
        ? { Authorization: `Bearer ${getBearerToken()}` }
        : {}),
    };

    if (
      location.origin === editorOrigin &&
      typeof pageWindow.fetch === "function"
    ) {
      try {
        const response = await pageWindow.fetch(url, {
          method: "GET",
          credentials: "include",
          headers,
        });
        if (!response.ok) {
          throw new Error(`Betty 5 returned status ${response.status}.`);
        }
        return response.json();
      } catch (error) {
        if (typeof globalThis.GM_xmlhttpRequest !== "function") {
          throw error;
        }
        console.debug(
          "[Power Browser] Betty 5 page request failed; retrying through the userscript request API.",
          error,
        );
      }
    }

    return requestBetty5ReferencesWithUserscript(url, headers);
  }

  function normalizeBetty5References(payload) {
    return (
      [
        payload,
        payload?.references,
        payload?.data?.references,
        payload?.data,
      ].find(Array.isArray) || []
    );
  }

  function buildBetty5ViewSearchEntries(references, artifactData) {
    const models = normalizeArtifactCollection(artifactData?.models);
    const modelsById = new Map(
      models
        .filter((model) => model?.id)
        .map((model) => [String(model.id), model]),
    );

    return references
      .filter((reference) => {
        const formId = Object.hasOwn(reference || {}, "form_id")
          ? reference.form_id
          : reference?.formId;
        return (
          reference?.id &&
          formId === null &&
          (reference.name || reference.label)
        );
      })
      .map((reference) => {
        const id = String(reference.id);
        const modelId = reference.model_id
          ? String(reference.model_id)
          : null;
        const model = modelId ? modelsById.get(modelId) : null;
        const modelName = getSearchDisplayName(model, modelId || "");
        const title = getSearchDisplayName(
          reference,
          "Unnamed model view",
        );
        const section = reference.section || "Back office";
        return {
          type: "view",
          id,
          modelId,
          title,
          meta: [section, modelName, id].filter(Boolean).join(" · "),
          searchText: [
            "view",
            "model view",
            "back office",
            id,
            title,
            section,
            modelId,
            modelName,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase(),
        };
      })
      .sort(compareQuickSwitcherTitles);
  }

  async function fetchQuickSwitcherViews(
    identifier,
    artifactData,
    applicationFamily,
  ) {
    const cachedResult = await getBetty5CachedReferences(
      identifier,
      applicationFamily,
    );
    const nativeSearchAvailable = Boolean(
      document.querySelector('[data-nav="search"]'),
    );
    let payload = cachedResult?.references || null;
    let source = cachedResult?.source || null;

    if (!cachedResult || cachedResult.needsRefresh) {
      if (!nativeSearchAvailable && getBearerToken()) {
        try {
          payload = await requestBetty5References(identifier);
          source = "/api/v2/bootstrap/references";
        } catch (error) {
          if (!cachedResult) {
            throw error;
          }
          console.warn(
            "[Power Browser] Quick switcher+ could not refresh its stale model-view cache; retaining cached views.",
            { identifier, error },
          );
        }
      } else {
        console.info(
          nativeSearchAvailable
            ? "[Power Browser] Quick switcher+ will refresh model views through Betty's native search."
            : "[Power Browser] Quick switcher+ is retaining cached model views until an authenticated refresh is available.",
          {
            identifier,
            cachePolicy:
              cachedResult?.policy?.kind ||
              getQuickSwitcherViewCachePolicy(identifier, applicationFamily)
                .kind,
          },
        );
      }
    }

    if (!payload) {
      return [];
    }
    const references = normalizeBetty5References(payload);
    if (source === "/api/v2/bootstrap/references") {
      storeQuickSwitcherViews(identifier, references, applicationFamily);
    }
    const entries = buildBetty5ViewSearchEntries(
      references,
      artifactData,
    );
    console.info("[Power Browser] Quick switcher+ model views loaded.", {
      identifier,
      count: entries.length,
      source,
      cachePolicy: getQuickSwitcherViewCachePolicy(
        identifier,
        applicationFamily,
      ).kind,
    });
    return entries;
  }

  function buildModelSearchEntries(artifactData) {
    const models = normalizeArtifactCollection(artifactData?.models);
    const properties = normalizeArtifactCollection(artifactData?.properties);
    const pages = normalizeArtifactCollection(artifactData?.pages);
    const modelsById = new Map(
      models
        .filter((model) => model?.id)
        .map((model) => [String(model.id), model]),
    );
    const entries = [];

    pages.forEach((page) => {
      if (!page?.id || !page?.endpointId) {
        return;
      }

      const title = page.title || getSearchDisplayName(page, "Unnamed page");
      const pageName = page.name && page.name !== title ? page.name : null;
      entries.push({
        type: "page",
        id: String(page.id),
        endpointId: String(page.endpointId),
        title,
        meta: [pageName, page.endpointId].filter(Boolean).join(" · "),
        searchText: [
          "page",
          page.id,
          page.endpointId,
          page.name,
          page.title,
          page.description,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase(),
      });
    });

    models.forEach((model) => {
      if (!model?.id) {
        return;
      }

      const title = getSearchDisplayName(model, "Unnamed model");
      entries.push({
        type: "model",
        id: String(model.id),
        modelId: String(model.id),
        title,
        meta: String(model.id),
        searchText: [model.id, model.name, model.label]
          .filter(Boolean)
          .join(" ")
          .toLowerCase(),
      });
    });

    properties.forEach((property) => {
      if (!property?.id) {
        return;
      }

      const modelId =
        property.modelId || property.model?.id || property.model_id || null;
      const model = modelId ? modelsById.get(String(modelId)) : null;
      const modelName = getSearchDisplayName(model, modelId || "Unknown model");
      const title = getSearchDisplayName(property, "Unnamed property");
      const kind = String(property.kind || "Unknown type").replaceAll("_", " ");
      const normalizedKind = String(property.kind || "").toLowerCase();
      const isRelation = [
        "belongs_to",
        "has_many",
        "has_and_belongs_to_many",
      ].includes(normalizedKind);

      entries.push({
        type: isRelation ? "relation" : "property",
        id: String(property.id),
        modelId: modelId ? String(modelId) : null,
        title,
        meta: `${modelName} · ${kind} · ${property.id}`,
        searchText: [
          property.id,
          property.name,
          property.label,
          property.kind,
          modelId,
          modelName,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase(),
      });
    });

    return entries.sort(compareQuickSwitcherTitles);
  }

  function compareQuickSwitcherTitles(left, right) {
    return left.title.localeCompare(right.title, undefined, {
      sensitivity: "base",
    });
  }

  function getEnabledQuickSwitcherTypes(resultPreferences) {
    return new Set(
      resultPreferences
        .filter((preference) => preference.enabled)
        .map((preference) => preference.id),
    );
  }

  function searchModelEntries(entries, query, limit = 75) {
    const normalizedQuery = query.trim().toLowerCase();
    const resultPreferences = normalizeQuickSwitcherResultPreferences(
      getSettingValue("runtimeSearchResultTypes"),
    );
    const enabledTypes = getEnabledQuickSwitcherTypes(resultPreferences);
    const typePriorities = new Map(
      resultPreferences.map((preference, index) => [preference.id, index]),
    );
    const getTypePriority = (entry) =>
      typePriorities.get(entry.type) ?? Number.MAX_SAFE_INTEGER;
    const availableEntries = entries.filter((entry) =>
      enabledTypes.has(entry.type),
    );

    if (!normalizedQuery) {
      const visits = getQuickSwitcherVisits();
      return availableEntries
        .filter((entry) => entry.type !== "navigation")
        .map((entry) => ({
          entry,
          visit: getQuickSwitcherVisit(entry, visits),
        }))
        .filter(({ visit }) => visit)
        .sort(
          (left, right) =>
            right.visit.count - left.visit.count ||
            right.visit.lastVisited - left.visit.lastVisited ||
            getTypePriority(left.entry) - getTypePriority(right.entry) ||
            compareQuickSwitcherTitles(left.entry, right.entry),
        )
        .slice(0, Math.min(limit, QUICK_SWITCHER_FREQUENT_RESULT_LIMIT))
        .map(({ entry, visit }) => ({
          ...entry,
          quickSwitcherFrequent: true,
          quickSwitcherVisitCount: visit.count,
        }));
    }

    const terms = normalizedQuery.split(/\s+/).filter(Boolean);

    return availableEntries
      .filter((entry) =>
        terms.every((term) => entry.searchText.includes(term)),
      )
      .map((entry) => {
        const normalizedTitle = entry.title.toLowerCase();
        let score = 4;

        if (entry.id.toLowerCase() === normalizedQuery) {
          score = 0;
        } else if (normalizedTitle === normalizedQuery) {
          score = 1;
        } else if (normalizedTitle.startsWith(normalizedQuery)) {
          score = 2;
        } else if (normalizedTitle.includes(normalizedQuery)) {
          score = 3;
        }

        return { entry, score };
      })
      .sort(
        (left, right) =>
          getTypePriority(left.entry) - getTypePriority(right.entry) ||
          left.score - right.score ||
          compareQuickSwitcherTitles(left.entry, right.entry),
      )
      .slice(0, limit)
      .map(({ entry }) => entry);
  }

  function getModelSearchShortcut() {
    const shortcut = getSettingValue("extraModelSearchShortcut");
    return typeof shortcut === "string" ? shortcut.trim() : "";
  }

  function shortcutMatchesEvent(shortcutValue, event) {
    if (!shortcutValue) {
      return false;
    }

    const parts = shortcutValue
      .split("+")
      .map((part) => part.trim().toLowerCase())
      .filter(Boolean);
    const key = parts.find(
      (part) =>
        !["ctrl", "control", "shift", "alt", "option", "meta", "cmd", "command"].includes(
          part,
        ),
    );
    const isMac = window.navigator.platform.toLowerCase().includes("mac");
    const expectsCtrl = parts.includes("ctrl") || parts.includes("control");
    const expectsMeta =
      parts.includes("meta") ||
      parts.includes("cmd") ||
      parts.includes("command");
    const ctrlActive =
      event.ctrlKey || (isMac && expectsCtrl && event.metaKey && !expectsMeta);
    const metaActive =
      event.metaKey && !(isMac && expectsCtrl && !expectsMeta);

    return (
      (!key || event.key.toLowerCase() === key) &&
      (expectsCtrl ? ctrlActive : !ctrlActive) &&
      (parts.includes("shift") ? event.shiftKey : !event.shiftKey) &&
      (parts.includes("alt") || parts.includes("option")
        ? event.altKey
        : !event.altKey) &&
      (expectsMeta ? metaActive : !metaActive)
    );
  }

  function ensureModelSearchDialog() {
    if (modelSearchState) {
      return modelSearchState;
    }

    const overlay = el("div", {
      className: "power-browser-model-search-overlay-v2",
      "aria-hidden": "true",
    });
    const dialog = el("section", {
      className: "power-browser-model-search-dialog-v2",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Quick switcher+",
      "aria-hidden": "true",
    });
    const input = el("input", {
      type: "search",
      className: "power-browser-model-search-input-v2",
      placeholder:
        "Search navigation, pages, actions, views, models, properties or IDs…",
      autocomplete: "off",
      spellcheck: false,
    });
    const shortcut = el("span", {
      className: "power-browser-model-search-shortcut-v2",
      textContent: getModelSearchShortcut(),
    });
    const results = el("div", {
      className: "power-browser-model-search-results-v2",
      role: "listbox",
    });
    const footer = el("div", {
      className: "power-browser-model-search-footer-v2",
      innerHTML:
        "<span>↑↓ Navigate · Enter Open · Esc Close</span><span class=\"power-browser-model-search-count-v2\">0 results</span>",
    });
    const count = footer.querySelector(
      ".power-browser-model-search-count-v2",
    );
    const header = el(
      "div",
      { className: "power-browser-model-search-header-v2", innerHTML: SvgIcons.search },
      [input, shortcut],
    );
    dialog.append(header, results, footer);
    document.body.append(overlay, dialog);

    modelSearchState = {
      overlay,
      dialog,
      input,
      results,
      count,
      shortcut,
      entries: [],
      baseEntries: [],
      actionEntries: [],
      actionsLoaded: false,
      viewEntries: [],
      viewsLoaded: false,
      artifactData: null,
      applicationFamily: null,
      nativeViewSearchSequence: 0,
      nativeSearchOpenedByQuickSwitcher: false,
      filteredEntries: [],
      activeIndex: -1,
      identifier: null,
      observedVisitUrl: null,
      currentVisitRecorded: false,
    };
    subscribePowerBrowserNavigation(() =>
      recordCurrentQuickSwitcherVisit(),
    );
    applyPowerBrowserThemeClasses(modelSearchState.dialog);

    overlay.addEventListener("click", closeModelSearch);
    input.addEventListener("input", () => {
      clearTimeout(modelSearchDebounce);
      modelSearchDebounce = setTimeout(() => {
        renderModelSearchResults();
        void syncNativeBetty5ViewResults(
          modelSearchState,
          modelSearchState.input.value,
        );
      }, 80);
    });

    return modelSearchState;
  }

  function getQuickSwitcherDestinationUrl(entry) {
    if (!modelSearchState?.identifier || !entry) {
      return null;
    }

    const editorOrigin = getBettyBuilderOrigin(modelSearchState.identifier);
    if (entry.type === "navigation") {
      if (entry.externalDestination === "block-store") {
        return `https://my.bettyblocks.com/block-store?appId=${encodeURIComponent(modelSearchState.identifier)}`;
      }
      return entry.navigationPath
        ? `${editorOrigin}${entry.navigationPath}`
        : null;
    }
    if (entry.type === "page" && entry.endpointId) {
      return `${editorOrigin}/app/page-builder/${entry.endpointId}`;
    }
    if (entry.type === "action" && entry.id) {
      return `${editorOrigin}/app/actions/${entry.id}`;
    }
    if (entry.type === "view" && entry.id) {
      return `${editorOrigin}/#${entry.id}`;
    }
    if (!entry.modelId) {
      return null;
    }
    const propertyPath =
      entry.type === "property" || entry.type === "relation"
        ? `/properties/${entry.id}`
        : "";
    return `${editorOrigin}/app/models/${entry.modelId}${propertyPath}`;
  }

  function readQuickSwitcherVisitStore() {
    const stored = GM_getValue(QUICK_SWITCHER_VISITS_STORAGE_KEY, {});
    const visits = stored?.[modelSearchState.identifier];
    return {
      stored,
      visits: visits && typeof visits === "object" ? visits : {},
    };
  }

  function getQuickSwitcherVisits() {
    if (!modelSearchState?.identifier) {
      return {};
    }

    return readQuickSwitcherVisitStore().visits;
  }

  function getQuickSwitcherVisit(entry, visits = getQuickSwitcherVisits()) {
    const url = normalizeUrlWithoutQuery(
      getQuickSwitcherDestinationUrl(entry),
    );
    if (!url) {
      return null;
    }

    const visit = visits[url];
    return visit &&
      Number.isFinite(visit.count) &&
      Number.isFinite(visit.lastVisited)
      ? visit
      : null;
  }

  function recordQuickSwitcherVisit(entry) {
    if (!modelSearchState?.identifier) {
      return;
    }

    const url = normalizeUrlWithoutQuery(
      getQuickSwitcherDestinationUrl(entry),
    );
    if (!url) {
      return;
    }

    const { stored, visits: currentVisits } = readQuickSwitcherVisitStore();
    const currentVisit = currentVisits[url];
    const nextVisits = {
      ...currentVisits,
      [url]: {
        count:
          (Number.isFinite(currentVisit?.count) ? currentVisit.count : 0) + 1,
        lastVisited: Date.now(),
      },
    };
    const limitedVisits = Object.fromEntries(
      Object.entries(nextVisits)
        .sort(
          ([, left], [, right]) =>
            right.lastVisited - left.lastVisited,
        )
        .slice(0, QUICK_SWITCHER_VISIT_LIMIT),
    );

    GM_setValue(QUICK_SWITCHER_VISITS_STORAGE_KEY, {
      ...(stored && typeof stored === "object" ? stored : {}),
      [modelSearchState.identifier]: limitedVisits,
    });
  }

  function recordCurrentQuickSwitcherVisit() {
    if (!modelSearchState?.identifier) {
      return;
    }

    const currentUrl = normalizeUrlWithoutQuery(location.href);
    if (modelSearchState.observedVisitUrl !== currentUrl) {
      modelSearchState.observedVisitUrl = currentUrl;
      modelSearchState.currentVisitRecorded = false;
    }
    if (modelSearchState.currentVisitRecorded) {
      return;
    }

    const enabledTypes = getEnabledQuickSwitcherTypes(
      normalizeQuickSwitcherResultPreferences(
        getSettingValue("runtimeSearchResultTypes"),
      ),
    );
    const matchingEntry = modelSearchState.entries.find(
      (entry) =>
        entry.type !== "navigation" &&
        enabledTypes.has(entry.type) &&
        normalizeUrlWithoutQuery(getQuickSwitcherDestinationUrl(entry)) ===
          currentUrl,
    );
    if (!matchingEntry) {
      return;
    }

    recordQuickSwitcherVisit(matchingEntry);
    modelSearchState.currentVisitRecorded = true;
  }

  function getModelBackofficeUrl(entry) {
    if (
      !modelSearchState?.identifier ||
      !entry?.modelId ||
      entry.type === "view"
    ) {
      return null;
    }

    const propertyPath =
      entry.type === "property" || entry.type === "relation"
        ? `/properties/show/${entry.id}`
        : "";
    return `${getBettyBuilderOrigin(modelSearchState.identifier)}/#models/show/${entry.modelId}${propertyPath}`;
  }

  /**
   * Opens a Power Browser destination in a related tab.
   *
   * @param {string} url
   * @param {boolean} active
   * @returns {unknown}
   */
  function openPowerBrowserTab(url, active = true) {
    if (typeof globalThis.GM_openInTab === "function") {
      return globalThis.GM_openInTab(url, {
        active,
        insert: true,
        setParent: true,
      });
    }

    return window.open(url, "_blank", "noopener");
  }

  function openModelSearchEntry(
    entry,
    { newTab = false, active = true } = {},
  ) {
    const url = getQuickSwitcherDestinationUrl(entry);
    if (!url) {
      return;
    }

    closeModelSearch();
    if (newTab) {
      openPowerBrowserTab(url, active);
      return;
    }

    if (
      entry?.type === "view" &&
      new URL(url).origin === location.origin &&
      typeof pageWindow.Backbone?.history?.navigate === "function"
    ) {
      pageWindow.Backbone.history.navigate(entry.id, true);
      return;
    }

    if (entry?.type === "navigation" && entry.navigationTestId) {
      window.requestAnimationFrame(() => {
        const target = Array.from(
          document.querySelectorAll('nav [data-testid^="builderbar-"]'),
        ).find(
          (element) =>
            element.getAttribute("data-testid") === entry.navigationTestId,
        );
        if (target) {
          target.click();
          return;
        }
        location.assign(url);
      });
      return;
    }
    location.assign(url);
  }

  function refreshQuickSwitcherEntries() {
    if (!modelSearchState) {
      return;
    }
    modelSearchState.entries = [
      ...buildQuickSwitcherNavigationEntries(),
      ...modelSearchState.baseEntries,
      ...modelSearchState.actionEntries,
      ...modelSearchState.viewEntries,
    ];
    recordCurrentQuickSwitcherVisit();
  }

  async function loadQuickSwitcherViews(
    state,
    identifier,
    artifactData,
  ) {
    const cachePolicy = getQuickSwitcherViewCachePolicy(
      identifier,
      state.applicationFamily,
    );
    const storedCache = getStoredQuickSwitcherViews(
      identifier,
      state.applicationFamily,
    );
    const forceRefresh = storedCache?.isFresh === false;
    const requestKey = `${location.origin}:${identifier}:${cachePolicy.cacheKey}`;
    state.viewRequestKey = requestKey;

    try {
      const entries = await getCachedPowerBrowserData(
        quickSwitcherViewRequestCache,
        requestKey,
        () =>
          fetchQuickSwitcherViews(
            identifier,
            artifactData,
            state.applicationFamily,
          ),
        forceRefresh,
      );
      if (modelSearchState !== state || state.viewRequestKey !== requestKey) {
        return;
      }
      state.viewEntries = entries;
      state.viewsLoaded = true;
      refreshQuickSwitcherEntries();
      if (state.dialog.classList.contains("open")) {
        renderModelSearchResults();
      }
    } catch (error) {
      state.viewsLoaded = false;
      console.warn(
        `[Power Browser] Quick switcher+ could not load model views: ${getPowerBrowserErrorMessage(error)}`,
        { identifier, error },
      );
    }
  }

  async function loadQuickSwitcherActions(state, identifier) {
    if (currentPowerBrowserContext?.siteType !== SiteType.NEXTGEN) {
      return;
    }
    const requestKey = `${location.origin}:${identifier}`;
    state.actionRequestKey = requestKey;

    try {
      const entries = await getCachedPowerBrowserData(
        quickSwitcherActionRequestCache,
        requestKey,
        () => fetchQuickSwitcherActions(identifier),
      );
      if (modelSearchState !== state || state.actionRequestKey !== requestKey) {
        return;
      }
      state.actionEntries = entries;
      state.actionsLoaded = true;
      refreshQuickSwitcherEntries();
      if (state.dialog.classList.contains("open")) {
        renderModelSearchResults();
      }
    } catch (error) {
      state.actionsLoaded = false;
      console.warn(
        `[Power Browser] Quick switcher+ could not load actions: ${getPowerBrowserErrorMessage(error)}`,
        {
        identifier,
        operationName: "Actions",
        error,
        },
      );
    }
  }

  function setActiveModelSearchResult(index) {
    if (!modelSearchState?.filteredEntries.length) {
      return;
    }

    const resultCount = modelSearchState.filteredEntries.length;
    modelSearchState.activeIndex =
      ((index % resultCount) + resultCount) % resultCount;

    modelSearchState.results
      .querySelectorAll(".power-browser-model-search-result-v2")
      .forEach((button, buttonIndex) => {
        const isActive = buttonIndex === modelSearchState.activeIndex;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-selected", String(isActive));

        if (isActive) {
          button.scrollIntoView({ block: "nearest" });
        }
      });
  }

  function renderModelSearchResults() {
    if (!modelSearchState) {
      return;
    }

    const matches = searchModelEntries(
      modelSearchState.entries,
      modelSearchState.input.value,
    );
    modelSearchState.filteredEntries = matches;
    modelSearchState.activeIndex = matches.length ? 0 : -1;
    modelSearchState.results.replaceChildren();
    modelSearchState.count.textContent = `${matches.length} result${matches.length === 1 ? "" : "s"}`;

    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "power-browser-model-search-empty-v2";
      const query = modelSearchState.input.value.trim();
      empty.textContent = query
        ? `No Quick switcher+ results found for “${query}”.`
        : "No frequently opened destinations yet.";
      modelSearchState.results.appendChild(empty);
      return;
    }

    matches.forEach((entry, index) => {
      const row = el("div", {
        className: "power-browser-model-search-result-row-v2",
      });

      const open = el("button", {
        type: "button",
        className: "power-browser-model-search-open-v2",
        textContent:
          entry.type === "navigation"
            ? "Open"
            : entry.type === "view"
              ? "Open view"
              : "Open IDE",
        "aria-label": `Open ${entry.title} in a new foreground tab`,
      });
      const result = el(
        "div",
        {
          className: `power-browser-model-search-result-v2${index === 0 ? " active" : ""}`,
          role: "option",
          tabIndex: -1,
          "aria-selected": String(index === 0),
        },
        [
          el("span", {
            className: `power-browser-model-search-chip-v2 ${entry.type}`,
            textContent: QUICK_SWITCHER_TYPE_LABELS[entry.type] || "Item",
          }),
          el("span", { className: "power-browser-model-search-copy-v2" }, [
            el("span", {
              className: "power-browser-model-search-title-v2",
              textContent: entry.title,
            }),
            el("span", {
              className: "power-browser-model-search-meta-v2",
              textContent: entry.quickSwitcherFrequent
                ? `Frequently visited ${entry.quickSwitcherVisitCount} ${entry.quickSwitcherVisitCount === 1 ? "time" : "times"} · ${entry.meta}`
                : entry.meta,
            }),
          ]),
          open,
        ],
      );
      row.addEventListener("mouseenter", () => {
        setActiveModelSearchResult(index);
      });
      result.addEventListener("click", (event) =>
        openModelSearchEntry(
          entry,
          event.ctrlKey || event.metaKey
            ? { newTab: true, active: false }
            : { newTab: false },
        ),
      );
      open.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        openModelSearchEntry(entry, { newTab: true, active: true });
      });

      const backofficeUrl = getModelBackofficeUrl(entry);
      row.appendChild(result);
      if (backofficeUrl) {
        row.appendChild(
          el("button", {
            type: "button",
            className: "power-browser-model-search-backoffice-v2",
            innerHTML: SvgIcons.backoffice,
            title: "Open in Betty 5 back office",
            "aria-label": `Open ${entry.title} in Betty 5 back office`,
            onClick: (event) => {
              event.preventDefault();
              event.stopPropagation();
              openPowerBrowserTab(backofficeUrl);
            },
          }),
        );
      }
      modelSearchState.results.appendChild(row);
    });
  }

  function openModelSearch() {
    if (!modelSearchState) {
      return;
    }

    closeSettings();
    refreshQuickSwitcherEntries();
    if (!modelSearchState.entries.length) {
      return;
    }
    modelSearchState.input.value = "";
    if (!modelSearchState.actionsLoaded && modelSearchState.identifier) {
      void loadQuickSwitcherActions(
        modelSearchState,
        modelSearchState.identifier,
      );
    }
    const storedViewCache = modelSearchState.identifier
      ? getStoredQuickSwitcherViews(
          modelSearchState.identifier,
          modelSearchState.applicationFamily,
        )
      : null;
    if (
      modelSearchState.identifier &&
      (!modelSearchState.viewsLoaded || storedViewCache?.isFresh === false)
    ) {
      void loadQuickSwitcherViews(
        modelSearchState,
        modelSearchState.identifier,
        modelSearchState.artifactData,
      );
    }
    modelSearchState.shortcut.textContent = getModelSearchShortcut();
    renderModelSearchResults();
    openPowerBrowserModal({
      dialog: modelSearchState.dialog,
      overlay: modelSearchState.overlay,
      toggleOpenClass: true,
      close: closeModelSearch,
      initialFocus: modelSearchState.input,
      announcement: "Quick switcher+ opened.",
    });
  }

  function closeModelSearch() {
    if (!modelSearchState?.dialog.classList.contains("open")) {
      return;
    }

    closeNativeBetty5SearchProxy(modelSearchState);
    closePowerBrowserModal(modelSearchState.dialog);
  }

  function toggleModelSearch() {
    if (modelSearchState?.dialog.classList.contains("open")) {
      closeModelSearch();
    } else {
      openModelSearch();
    }
  }

  function handleModelSearchKeydown(event) {
    const isOpen = modelSearchState?.dialog.classList.contains("open");
    const target = event.target;
    const targetIsEditable =
      ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName) ||
      target?.isContentEditable;

    if (shortcutMatchesEvent(getModelSearchShortcut(), event)) {
      if (!isOpen && targetIsEditable) {
        return;
      }

      event.preventDefault();
      isOpen ? closeModelSearch() : openModelSearch();
      return;
    }

    if (!isOpen) {
      return;
    }

    if (
      shortcutMatchesEvent(
        String(getSettingValue("extraDialogCloseShortcut") || ""),
        event,
      )
    ) {
      event.preventDefault();
      closeModelSearch();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveModelSearchResult(modelSearchState.activeIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveModelSearchResult(modelSearchState.activeIndex - 1);
    } else if (event.key === "Enter" && modelSearchState.activeIndex >= 0) {
      event.preventDefault();
      openModelSearchEntry(
        modelSearchState.filteredEntries[modelSearchState.activeIndex],
      );
    }
  }

  function configureModelSearch(
    navigator,
    artifactData,
    identifier,
    applicationFamily = null,
  ) {
    const button = navigator.controls.get("buttonRuntimeModelSearch");
    const entries = buildModelSearchEntries(artifactData);

    if (!button || !identifier) {
      button?.classList.add("power-browser-hidden-v2");
      return;
    }

    const state = ensureModelSearchDialog();
    if (state.identifier !== identifier) {
      state.actionEntries = [];
      state.actionsLoaded = false;
      state.viewEntries = [];
      state.viewsLoaded = false;
      state.observedVisitUrl = null;
      state.currentVisitRecorded = false;
    }
    state.baseEntries = entries;
    state.artifactData = artifactData;
    state.applicationFamily = applicationFamily;
    state.identifier = identifier;
    refreshQuickSwitcherEntries();
    button.classList.remove("power-browser-hidden-v2");
    setNavigatorControlDisabled(button, false);
    setNavigatorTooltip(
      button,
      `Quick switcher+ (${getModelSearchShortcut()})`,
    );
    void loadQuickSwitcherActions(state, identifier);
    void loadQuickSwitcherViews(state, identifier, artifactData);

    if (!button.dataset.powerBrowserListener) {
      button.dataset.powerBrowserListener = "true";
      button.addEventListener("click", toggleModelSearch);
    }

    if (!document.documentElement.dataset.powerBrowserModelSearchShortcut) {
      document.documentElement.dataset.powerBrowserModelSearchShortcut = "true";
      document.addEventListener("keydown", handleModelSearchKeydown);
    }
  }

  /**
   * Populate the standard shortcuts while retaining the original bar order.
   */
  let powerBrowserArtifactIndexSource = null;
  let powerBrowserArtifactIndex = [];

  function getCurrentArtifact() {
    return currentPowerBrowserContext?.artifactData || null;
  }

  function getArtifactExplorerEntries() {
    const artifact = getCurrentArtifact();
    if (!artifact) {
      powerBrowserArtifactIndexSource = null;
      powerBrowserArtifactIndex = [];
      return powerBrowserArtifactIndex;
    }
    if (artifact !== powerBrowserArtifactIndexSource) {
      powerBrowserArtifactIndexSource = artifact;
      powerBrowserArtifactIndex = buildArtifactSearchEntries(artifact);
      diagnosticTimeline.add({
        source: "artifact-index",
        status: "success",
        message: `Indexed ${powerBrowserArtifactIndex.length} artifact entries on demand.`,
      });
    }
    return powerBrowserArtifactIndex;
  }

  function createArtifactExplorerButton(label, className = "", onClick = null) {
    return el("button", { type: "button", className, textContent: label, onClick });
  }

  function createArtifactEntryButton(entry, onClick) {
    const button = createArtifactExplorerButton(
      "",
      "power-browser-artifact-entry-v2",
      () => onClick(entry),
    );
    button.append(
      el("span", { className: "power-browser-artifact-kind-v2", textContent: entry.kind }),
      el("span", {}, [
        el("strong", { textContent: entry.label }),
        el("small", { textContent: `${entry.meta} · ${entry.id}` }),
      ]),
    );
    return button;
  }

  function appendArtifactEmpty(container, message) {
    container.appendChild(
      el("div", { className: "power-browser-artifact-empty-v2", textContent: message }),
    );
  }

  function showArtifactExplorerTab(activeTab, selectedEntry = null) {
    if (selectedEntry) {
      artifactExplorerState.selectedEntry = selectedEntry;
    }
    artifactExplorerState.activeTab = activeTab;
    renderArtifactExplorer();
  }

  function createArtifactRelationshipsButton(entry) {
    return createArtifactExplorerButton(
      "Relationships",
      "power-browser-artifact-action-v2",
      () => showArtifactExplorerTab("relationships", entry),
    );
  }

  /**
   * Appends a detail heading with action buttons, followed by code blocks.
   *
   * @param {HTMLElement} container
   * @param {string} title
   * @param {string} meta
   * @param {HTMLElement[]} buttons
   * @param {Array<[string, string]>} codeBlocks Class name and text pairs.
   * @returns {void}
   */
  function appendArtifactDetails(container, title, meta, buttons, codeBlocks) {
    container.append(
      el("div", { className: "power-browser-artifact-detail-heading-v2" }, [
        el("div", {}, [
          el("h3", { textContent: title }),
          el("span", { textContent: meta }),
        ]),
        el("div", {}, buttons),
      ]),
      ...codeBlocks.map(([className, text]) =>
        el("pre", { className, textContent: text }),
      ),
    );
  }

  function renderArtifactRecordDetails(container, entry) {
    const copyJson = createArtifactExplorerButton(
      "Copy JSON",
      "power-browser-artifact-action-v2",
      () => {
        GM_setClipboard(JSON.stringify(entry.record, null, 2));
        announcePowerBrowser(`${entry.label} JSON copied.`);
      },
    );
    appendArtifactDetails(
      container,
      entry.label,
      `${entry.kind} · ${entry.id}`,
      [createArtifactRelationshipsButton(entry), copyJson],
      [
        [
          "power-browser-artifact-code-v2",
          JSON.stringify(entry.record, null, 2),
        ],
      ],
    );
  }

  /**
   * Renders a searchable entry list beside a details panel.
   *
   * Selecting an entry either re-renders the whole explorer or only refreshes
   * the list and the details, which keeps the search input in place.
   *
   * @param {object} options
   * @returns {void}
   */
  function renderArtifactEntryBrowser({
    placeholder,
    queryKey,
    selectedKey,
    entries,
    emptyMessage,
    rerenderOnSelect = false,
    renderDetails,
  }) {
    const input = el("input", {
      type: "search",
      className: "power-browser-artifact-search-v2",
      placeholder,
      value: artifactExplorerState[queryKey],
    });
    const results = el("div", { className: "power-browser-artifact-results-v2" });
    const details = el("div", { className: "power-browser-artifact-details-v2" });
    const renderSelectedDetails = () => {
      details.replaceChildren();
      renderDetails(details, artifactExplorerState[selectedKey]);
    };
    const renderResults = () => {
      artifactExplorerState[queryKey] = input.value;
      const matches = searchArtifactEntries(entries, input.value, 150);
      results.replaceChildren();
      if (!matches.length) {
        appendArtifactEmpty(results, emptyMessage);
        return;
      }
      matches.forEach((entry) => {
        const button = createArtifactEntryButton(entry, (selected) => {
          artifactExplorerState[selectedKey] = selected;
          if (rerenderOnSelect) {
            renderArtifactExplorer();
            return;
          }
          renderResults();
          renderSelectedDetails();
        });
        button.classList.toggle(
          "active",
          artifactExplorerState[selectedKey]?.collection ===
            entry.collection &&
            artifactExplorerState[selectedKey]?.id === entry.id,
        );
        results.appendChild(button);
      });
    };
    input.addEventListener("input", renderResults);
    artifactExplorerState.body.appendChild(
      el("div", { className: "power-browser-artifact-split-v2" }, [
        el("div", { className: "power-browser-artifact-browser-v2" }, [input, results]),
        details,
      ]),
    );
    renderResults();
    renderSelectedDetails();
    setTimeout(() => input.focus(), 0);
  }

  function renderArtifactSearch() {
    renderArtifactEntryBrowser({
      placeholder:
        "Search pages, endpoints, actions, models, properties, forms, variables…",
      queryKey: "searchQuery",
      selectedKey: "selectedEntry",
      entries: artifactExplorerState.entries,
      emptyMessage: "No matching artifact entries.",
      rerenderOnSelect: true,
      renderDetails(details, selected) {
        if (selected) {
          renderArtifactRecordDetails(details, selected);
        } else {
          appendArtifactEmpty(
            details,
            "Select an artifact entry to inspect its complete data.",
          );
        }
      },
    });
  }

  function renderArtifactRelationships() {
    const selected = artifactExplorerState.selectedEntry;
    if (!selected) {
      appendArtifactEmpty(
        artifactExplorerState.body,
        "Select an entry in Search to inspect its relationships.",
      );
      artifactExplorerState.body.appendChild(
        createArtifactExplorerButton(
          "Choose an artifact entry",
          "power-browser-artifact-primary-v2",
          () => showArtifactExplorerTab("search"),
        ),
      );
      return;
    }
    const title = el("div", { innerHTML: `<strong></strong><span></span>` });
    title.querySelector("strong").textContent = selected.label;
    title.querySelector("span").textContent =
      `${selected.kind} · ${selected.id}`;
    const inspect = createArtifactExplorerButton(
      "Inspect JSON",
      "power-browser-artifact-action-v2",
      () => showArtifactExplorerTab("search"),
    );
    artifactExplorerState.body.appendChild(
      el("div", { className: "power-browser-artifact-section-header-v2" }, [
        title,
        inspect,
      ]),
    );

    const relationships = getArtifactRelationships(
      artifactExplorerState.entries,
      selected,
    );
    if (!relationships.length) {
      appendArtifactEmpty(
        artifactExplorerState.body,
        "No ID-based relationships were found for this entry.",
      );
      return;
    }
    const list = el("div", {
      className: "power-browser-artifact-relationship-list-v2",
    });
    relationships.forEach((relationship) => {
      const row = createArtifactEntryButton(relationship.entry, (entry) =>
        showArtifactExplorerTab("relationships", entry),
      );
      row.prepend(
        el("span", {
          className: "power-browser-artifact-relationship-direction-v2",
          textContent:
            relationship.direction === "incoming"
              ? `Referenced by · ${relationship.field}`
              : `References · ${relationship.field}`,
        }),
      );
      list.appendChild(row);
    });
    artifactExplorerState.body.appendChild(list);
  }

  function renderArtifactHealth() {
    const issues = auditArtifact(getCurrentArtifact());
    const summary = el("div", {
      className: "power-browser-artifact-health-summary-v2",
    });
    ["error", "warning", "info"].forEach((severity) => {
      const count = issues.filter(
        (issue) => issue.severity === severity,
      ).length;
      summary.appendChild(
        el("span", {
          dataset: { severity },
          textContent: `${count} ${severity}${count === 1 ? "" : "s"}`,
        }),
      );
    });
    artifactExplorerState.body.appendChild(summary);
    if (!issues.length) {
      appendArtifactEmpty(
        artifactExplorerState.body,
        "No structural artifact issues were detected.",
      );
      return;
    }
    const list = el("div", { className: "power-browser-artifact-health-list-v2" });
    issues.forEach((issue) => {
      const entry = artifactExplorerState.entries.find(
        (candidate) =>
          candidate.collection === issue.collection &&
          candidate.id === issue.id,
      );
      const meta =
        `${issue.severity} · ${issue.collection}` +
        (issue.id ? ` · ${issue.id}` : "");
      const item = el(
        "button",
        {
          type: "button",
          className: "power-browser-artifact-health-item-v2",
          dataset: { severity: issue.severity },
          disabled: !entry,
          onClick: entry
            ? () => showArtifactExplorerTab("relationships", entry)
            : null,
        },
        [
          el("span", { textContent: meta }),
          el("strong", { textContent: issue.message }),
        ],
      );
      list.appendChild(item);
    });
    artifactExplorerState.body.appendChild(list);
  }

  function renderArtifactActions() {
    renderArtifactEntryBrowser({
      placeholder: "Search actions, IDs, API versions or mutations…",
      queryKey: "actionQuery",
      selectedKey: "selectedAction",
      entries: artifactExplorerState.entries.filter(
        (entry) => entry.collection === "actions",
      ),
      emptyMessage: "No matching actions.",
      renderDetails(details, selected) {
        if (selected?.collection !== "actions") {
          appendArtifactEmpty(
            details,
            "Select an action to inspect its mutation and metadata.",
          );
          return;
        }
        const copyMutation = el("button", {
          type: "button",
          className: "power-browser-artifact-action-v2",
          textContent: "Copy mutation",
          disabled: !selected.record.mutation,
          onClick: () => {
            GM_setClipboard(String(selected.record.mutation || ""));
            announcePowerBrowser(`${selected.label} mutation copied.`);
          },
        });
        appendArtifactDetails(
          details,
          selected.label,
          `ID: ${selected.id} · API: ${selected.record.apiVersion || "unknown"}`,
          [copyMutation, createArtifactRelationshipsButton(selected)],
          [
            [
              "power-browser-artifact-code-v2",
              String(selected.record.mutation || "No mutation available."),
            ],
            [
              "power-browser-artifact-code-v2 power-browser-artifact-code-secondary-v2",
              JSON.stringify(selected.record, null, 2),
            ],
          ],
        );
      },
    });
  }

  function getStoredArtifactSnapshots() {
    const snapshots = GM_getValue("powerBrowserArtifactSnapshots", []);
    return Array.isArray(snapshots) ? snapshots : [];
  }

  function setStoredArtifactSnapshots(snapshots) {
    GM_setValue(
      "powerBrowserArtifactSnapshots",
      snapshots.slice(0, 5),
    );
  }

  function renderArtifactSnapshotDiff(container) {
    const diff = artifactExplorerState.snapshotDiff;
    if (!diff) {
      return;
    }
    container.appendChild(
      el("h3", { textContent: "Changes compared with current artifact" }),
    );
    if (!diff.length) {
      appendArtifactEmpty(container, "No artifact changes detected.");
      return;
    }
    diff.forEach((collection) => {
      const title = el("strong", {
        textContent:
          `${collection.collection}: +${collection.added.length} ` +
          `−${collection.removed.length} ~${collection.changed.length}`,
      });
      const list = el("ul");
      [
        ["+", collection.added],
        ["−", collection.removed],
        ["~", collection.changed],
      ].forEach(([symbol, items]) => {
        items.forEach((item) => {
          list.appendChild(
            el("li", {
              dataset: { change: symbol },
              textContent: `${symbol} ${item.label} (${item.id})`,
            }),
          );
        });
      });
      container.appendChild(
        el("div", { className: "power-browser-artifact-diff-group-v2" }, [title, list]),
      );
    });
  }

  function renderArtifactSnapshots() {
    const artifact = getCurrentArtifact();
    const currentSnapshot = createArtifactSnapshot(artifact);
    if (!currentSnapshot.applicationIdentifier) {
      currentSnapshot.applicationIdentifier =
        currentPowerBrowserContext?.identifier || "unknown";
    }
    const copy = el("div", {
      innerHTML:
        "<strong>Local artifact snapshots</strong><span>Store compact fingerprints and compare them with the current artifact.</span>",
    });
    const save = createArtifactExplorerButton(
      "Save current snapshot",
      "power-browser-artifact-primary-v2",
      () => {
        setStoredArtifactSnapshots([
          currentSnapshot,
          ...getStoredArtifactSnapshots(),
        ]);
        artifactExplorerState.snapshotDiff = null;
        renderArtifactExplorer();
      },
    );
    artifactExplorerState.body.appendChild(
      el("div", { className: "power-browser-artifact-section-header-v2" }, [copy, save]),
    );

    const snapshots = getStoredArtifactSnapshots().filter(
      (snapshot) =>
        snapshot?.applicationIdentifier ===
        currentSnapshot.applicationIdentifier,
    );
    if (!snapshots.length) {
      appendArtifactEmpty(
        artifactExplorerState.body,
        "No snapshots exist for this application.",
      );
      return;
    }
    const list = el("div", { className: "power-browser-artifact-snapshot-list-v2" });
    snapshots.forEach((snapshot) => {
      const count = Object.values(snapshot.collections || {}).reduce(
        (total, items) => total + items.length,
        0,
      );
      const compare = createArtifactExplorerButton(
        "Compare",
        "power-browser-artifact-action-v2",
        () => {
          artifactExplorerState.snapshotDiff =
            diffArtifactSnapshots(snapshot, currentSnapshot);
          renderArtifactExplorer();
        },
      );
      const remove = createArtifactExplorerButton(
        "Delete",
        "power-browser-artifact-action-v2 danger",
        () => {
          setStoredArtifactSnapshots(
            getStoredArtifactSnapshots().filter(
              (candidate) =>
                !(
                  candidate.applicationIdentifier ===
                    snapshot.applicationIdentifier &&
                  candidate.capturedAt === snapshot.capturedAt
                ),
            ),
          );
          artifactExplorerState.snapshotDiff = null;
          renderArtifactExplorer();
        },
      );
      list.appendChild(
        el("div", { className: "power-browser-artifact-snapshot-v2" }, [
          el("div", {}, [
            el("strong", {
              textContent: new Date(snapshot.capturedAt).toLocaleString(),
            }),
            el("span", { textContent: `${count} indexed entries` }),
          ]),
          el("div", {}, [compare, remove]),
        ]),
      );
    });
    const diff = el("div", { className: "power-browser-artifact-snapshot-diff-v2" });
    renderArtifactSnapshotDiff(diff);
    artifactExplorerState.body.appendChild(
      el("div", { className: "power-browser-artifact-snapshot-layout-v2" }, [list, diff]),
    );
  }

  function renderArtifactExplorer() {
    if (!artifactExplorerState) {
      return;
    }
    artifactExplorerState.entries = getArtifactExplorerEntries();
    artifactExplorerState.tabs
      .querySelectorAll("button")
      .forEach((button) => {
        const active =
          button.dataset.tab === artifactExplorerState.activeTab;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
        button.tabIndex = active ? 0 : -1;
      });
    artifactExplorerState.body.replaceChildren();
    if (!getCurrentArtifact()) {
      appendArtifactEmpty(
        artifactExplorerState.body,
        "Artifact data is unavailable on this page.",
      );
      return;
    }
    const renderTab =
      {
        search: renderArtifactSearch,
        relationships: renderArtifactRelationships,
        health: renderArtifactHealth,
        actions: renderArtifactActions,
      }[artifactExplorerState.activeTab] || renderArtifactSnapshots;
    renderTab();
  }

  function ensureArtifactExplorer() {
    if (artifactExplorerState) {
      return artifactExplorerState;
    }
    const overlay = el("div", {
      className: "power-browser-artifact-overlay-v2",
      "aria-hidden": "true",
      onClick: closeArtifactExplorer,
    });
    const dialog = el("section", {
      className: "power-browser-artifact-dialog-v2",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Power Browser Artifact Explorer",
      "aria-hidden": "true",
    });
    const title = el("div", {
      innerHTML:
        "<strong>Artifact Explorer</strong><span>Search, inspect, audit and compare runtime artifacts</span>",
    });
    const close = el("button", {
      type: "button",
      className: "power-browser-artifact-close-v2",
      textContent: "×",
      "aria-label": "Close Artifact Explorer",
      onClick: closeArtifactExplorer,
    });
    const header = el("header", { className: "power-browser-artifact-header-v2" }, [
      title,
      close,
    ]);
    const tabs = el("div", {
      className: "power-browser-artifact-tabs-v2",
      role: "tablist",
    });
    [
      ["search", "Search"],
      ["relationships", "Relationships"],
      ["health", "Health"],
      ["actions", "Actions"],
      ["snapshots", "Snapshots"],
    ].forEach(([id, label]) => {
      const button = createArtifactExplorerButton(label, "", () =>
        showArtifactExplorerTab(id),
      );
      button.dataset.tab = id;
      button.setAttribute("role", "tab");
      button.addEventListener("keydown", (event) => {
        if (
          !["ArrowLeft", "ArrowRight", "Home", "End"].includes(
            event.key,
          )
        ) {
          return;
        }
        event.preventDefault();
        const buttons = [...tabs.querySelectorAll('[role="tab"]')];
        const currentIndex = buttons.indexOf(button);
        const nextIndex =
          event.key === "Home"
            ? 0
            : event.key === "End"
              ? buttons.length - 1
              : (currentIndex +
                    (event.key === "ArrowRight" ? 1 : -1) +
                    buttons.length) %
                buttons.length;
        buttons[nextIndex].click();
        buttons[nextIndex].focus();
      });
      tabs.appendChild(button);
    });
    const body = el("div", { className: "power-browser-artifact-body-v2" });
    dialog.append(header, tabs, body);
    document.body.append(overlay, dialog);
    artifactExplorerState = {
      overlay,
      dialog,
      tabs,
      body,
      entries: [],
      activeTab: "search",
      searchQuery: "",
      actionQuery: "",
      selectedEntry: null,
      selectedAction: null,
      snapshotDiff: null,
    };
    applyPowerBrowserThemeClasses(dialog);
    return artifactExplorerState;
  }

  function openArtifactExplorer(navigator, entry = null) {
    const state = ensureArtifactExplorer();
    closeSettings();
    closeModelSearch();
    if (entry) {
      state.selectedEntry = entry;
      if (entry.collection === "actions") {
        state.selectedAction = entry;
        state.activeTab = "actions";
      } else {
        state.activeTab = "relationships";
      }
    }
    renderArtifactExplorer();
    openPowerBrowserModal({
      dialog: state.dialog,
      overlay: state.overlay,
      toggleOpenClass: true,
      close: closeArtifactExplorer,
      initialFocus: () =>
        state.body.querySelector("input, button") ||
        state.tabs.querySelector(".active"),
      announcement: "Artifact Explorer opened.",
    });
  }

  function closeArtifactExplorer() {
    closePowerBrowserModal(artifactExplorerState?.dialog);
  }

  function initializeArtifactExplorer(navigator) {
    document.addEventListener("keydown", (event) => {
      if (
        artifactExplorerState?.dialog.classList.contains("open") &&
        shortcutMatchesEvent(
          String(
            getSettingValue("extraDialogCloseShortcut") ||
              "Escape",
          ),
          event,
        )
      ) {
        event.preventDefault();
        closeArtifactExplorer();
      }
    });
    if (typeof GM_registerMenuCommand === "function") {
      GM_registerMenuCommand("Open Artifact Explorer", () =>
        openArtifactExplorer(navigator),
      );
    }
  }
  const POWER_BROWSER_RELEASE_API =
    "https://api.github.com/repos/ebosdnl/powerbrowser-navigator/releases/latest";
  const POWER_BROWSER_RELEASE_CACHE_TTL = 6 * 60 * 60 * 1000;

  async function requestLatestPowerBrowserRelease() {
    if (typeof GM_xmlhttpRequest !== "function") {
      throw new Error("Release checks are unavailable.");
    }
    const response = await sendUserscriptRequest(
      {
        method: "GET",
        url: POWER_BROWSER_RELEASE_API,
        headers: {
          Accept: "application/vnd.github+json",
        },
        timeout: 10000,
      },
      {
        networkError: "Unable to reach GitHub Releases.",
        timeoutError: "The GitHub release check timed out.",
      },
    );
    if (response.status < 200 || response.status >= 300) {
      throw new Error(
        `GitHub release check failed with status ${response.status}.`,
      );
    }
    try {
      return JSON.parse(response.responseText);
    } catch {
      throw new Error("GitHub returned invalid release data.");
    }
  }

  function normalizePowerBrowserRelease(release) {
    const version = String(release?.tag_name || "").replace(/^v/i, "");
    if (!version || release?.draft || release?.prerelease) {
      return null;
    }
    const asset = Array.isArray(release.assets)
      ? release.assets.find(
          (candidate) =>
            candidate.name === "bb-powerbrowser.user.js",
        )
      : null;
    return {
      version,
      releaseUrl:
        release.html_url ||
        "https://github.com/ebosdnl/powerbrowser-navigator/releases/latest",
      downloadUrl:
        asset?.browser_download_url ||
        "https://github.com/ebosdnl/powerbrowser-navigator/releases/latest/download/bb-powerbrowser.user.js",
      publishedAt: release.published_at || null,
    };
  }

  function updatePowerBrowserReleaseIndicator() {
    const button = document.getElementById("settingsButton");
    if (!button) {
      return;
    }
    const available = Boolean(powerBrowserUpdateState?.available);
    button.classList.toggle(
      "power-browser-update-available-v2",
      available,
    );
    setNavigatorTooltip(
      button,
      available
        ? `Power Browser ${powerBrowserUpdateState.version} is available`
        : powerBrowserUpdateState?.development
          ? `Development version ${powerBrowserUpdateState.currentVersion}; latest public release ${powerBrowserUpdateState.version}`
          : "Power Browser settings",
    );
    if (available) {
      button.setAttribute(
        "aria-label",
        `Settings. Power Browser ${powerBrowserUpdateState.version} is available.`,
      );
    } else {
      button.removeAttribute("aria-label");
    }
  }

  function notifyPowerBrowserRelease(release) {
    const notificationKey = "powerBrowserLastNotifiedRelease";
    if (
      GM_getValue(notificationKey, "") === release.version ||
      typeof globalThis.GM_notification !== "function"
    ) {
      return;
    }
    GM_setValue(notificationKey, release.version);
    globalThis.GM_notification({
      title: "Power Browser update available",
      text: `Version ${release.version} was published through GitHub Releases.`,
      onclick: () => openPowerBrowserTab(release.downloadUrl),
    });
  }

  async function checkPowerBrowserReleaseUpdate(
    navigator,
    { force = false } = {},
  ) {
    powerBrowserUpdateState = {
      ...powerBrowserUpdateState,
      checking: true,
      error: null,
    };
    if (settingsState?.activeTab === "settings") {
      renderSettingsTab(navigator);
    }
    try {
      const cached = GM_getValue("powerBrowserLatestRelease", null);
      const useCachedRelease = Boolean(
        !force &&
          cached?.fetchedAt &&
          Date.now() - cached.fetchedAt <
            POWER_BROWSER_RELEASE_CACHE_TTL,
      );
      const release = useCachedRelease
        ? cached.release
        : normalizePowerBrowserRelease(
            await requestLatestPowerBrowserRelease(),
          );
      if (!release) {
        throw new Error("No stable Power Browser release was found.");
      }
      if (!useCachedRelease) {
        GM_setValue("powerBrowserLatestRelease", {
          fetchedAt: Date.now(),
          release,
        });
      }
      const currentVersion = String(
        globalThis.GM_info?.script?.version || "0.0.0",
      );
      const available = isVersionNewer(
        release.version,
        currentVersion,
      );
      powerBrowserUpdateState = {
        ...release,
        currentVersion,
        checking: false,
        available,
        development:
          !available &&
          isVersionNewer(currentVersion, release.version),
        error: null,
      };
      updatePowerBrowserReleaseIndicator();
      if (powerBrowserUpdateState.available) {
        notifyPowerBrowserRelease(powerBrowserUpdateState);
      }
    } catch (error) {
      powerBrowserUpdateState = {
        checking: false,
        available: false,
        development: false,
        currentVersion: String(
          globalThis.GM_info?.script?.version || "0.0.0",
        ),
        error: getPowerBrowserErrorMessage(
          error,
          "Unable to check for updates.",
        ),
      };
      diagnosticTimeline.add({
        source: "release-update",
        status: "warn",
        message: powerBrowserUpdateState.error,
      });
    }
    if (settingsState?.activeTab === "settings") {
      renderSettingsTab(navigator);
    }
    return powerBrowserUpdateState;
  }
  const POWER_BROWSER_SEEN_VERSION_KEY =
    "powerBrowserLastSeenVersion";
  let powerBrowserEducationState = null;

  const POWER_BROWSER_EDUCATION_TAG_TONES = Object.freeze({
    New: "info",
    Beta: "warn",
    Improved: "success",
  });

  /**
   * The welcome cards. The command palette description reads the
   * configured shortcut, so the list is built when the dialog opens.
   *
   * @returns {Array<{icon: string, title: string, description: string}>}
   */
  function getPowerBrowserWelcomeFeatures() {
    return [
      {
        icon: "keyboard",
        title: "Command palette",
        description: `Press ${getCommandPaletteShortcut()} to find destinations and common actions.`,
      },
      {
        icon: "switch",
        title: "Sandbox switching",
        description:
          "Move between applications in the same family; Power Browser will explain when sign-in is required.",
      },
      {
        icon: "sliders",
        title: "Global and application settings",
        description:
          "Keep global defaults and override only the settings that differ for one application.",
      },
      {
        icon: "code",
        title: "Artifact Explorer",
        description:
          "Search runtime entities, inspect relationships, audit structure, and compare local snapshots.",
      },
    ];
  }

  /**
   * Creates one feature card: an icon tile, the title with an optional tag
   * and the description, plus a link to the setting when the feature has one.
   */
  function createPowerBrowserEducationCard(feature, index, navigator) {
    const titleId = `power-browser-education-feature-${index}-v2`;
    return el("article", { className: "power-browser-education-feature-v2" }, [
      el("span", {
        className: "power-browser-education-icon-v2",
        innerHTML: SvgIcons[feature.icon] || "",
        "aria-hidden": "true",
      }),
      el("div", { className: "power-browser-education-feature-copy-v2" }, [
        el("div", { className: "power-browser-education-feature-title-v2" }, [
          el("h3", { id: titleId, textContent: feature.title }),
          feature.tag &&
            el("span", {
              className: "power-browser-chip-v2",
              dataset: {
                tone: POWER_BROWSER_EDUCATION_TAG_TONES[feature.tag] || "neutral",
              },
              textContent: feature.tag,
            }),
        ]),
        el("p", { textContent: feature.description }),
        feature.settingKey &&
          el("button", {
            type: "button",
            className: "power-browser-link-v2",
            textContent: "View in settings",
            "aria-describedby": titleId,
            onClick: () => {
              closePowerBrowserEducation();
              openSettingsAtDefinition(navigator, feature.settingKey);
            },
          }),
      ]),
    ]);
  }

  function ensurePowerBrowserEducation(navigator) {
    if (powerBrowserEducationState) {
      powerBrowserEducationState.navigator = navigator;
      return powerBrowserEducationState;
    }
    const overlay = el("div", {
      className: "power-browser-education-overlay-v2",
      "aria-hidden": "true",
      onClick: closePowerBrowserEducation,
    });
    const dialog = el("section", {
      className: "power-browser-education-dialog-v2",
      role: "dialog",
      "aria-modal": "true",
      "aria-hidden": "true",
      "aria-labelledby": "power-browser-education-title-v2",
      "aria-describedby": "power-browser-education-description-v2",
    });
    const eyebrow = el("span", { className: "power-browser-education-eyebrow-v2" });
    const title = el("h2", { id: "power-browser-education-title-v2" });
    const description = el("p", { id: "power-browser-education-description-v2" });
    const close = el("button", {
      type: "button",
      className: "power-browser-education-close-v2",
      innerHTML: SvgIcons.close,
      "aria-label": "Close",
      onClick: closePowerBrowserEducation,
    });
    const body = el("div", { className: "power-browser-education-body-v2" });
    const footer = el("footer", { className: "power-browser-education-footer-v2" });
    dialog.append(
      el("header", { className: "power-browser-education-header-v2" }, [
        el("div", { className: "power-browser-education-header-row-v2" }, [
          eyebrow,
          close,
        ]),
        title,
        description,
      ]),
      body,
      footer,
    );
    document.body.append(overlay, dialog);
    powerBrowserEducationState = {
      navigator,
      overlay,
      dialog,
      eyebrow,
      title,
      description,
      body,
      footer,
      close,
    };
    return powerBrowserEducationState;
  }

  function renderPowerBrowserEducation(mode) {
    const state = powerBrowserEducationState;
    const welcome = mode === "welcome";
    const version = String(globalThis.GM_info?.script?.version || "");
    const features = welcome
      ? getPowerBrowserWelcomeFeatures()
      : RELEASE_NOTES.features;
    const changes = welcome ? [] : RELEASE_NOTES.alsoInRelease;

    state.eyebrow.textContent = welcome
      ? "Welcome"
      : version
        ? `Updated to ${version}`
        : "Updated";
    state.title.textContent = welcome ? "Meet Power Browser" : "What’s new";
    state.description.textContent = welcome
      ? "Your navigation and inspection workspace for Betty Blocks applications."
      : RELEASE_NOTES.summary;
    state.body.replaceChildren(
      ...features.map((feature, index) =>
        createPowerBrowserEducationCard(feature, index, state.navigator),
      ),
    );
    if (changes.length) {
      state.body.appendChild(
        el("section", { className: "power-browser-education-changes-v2" }, [
          el("h3", { textContent: "Also in this release" }),
          el(
            "ul",
            {},
            changes.map((change) => el("li", { textContent: change })),
          ),
        ]),
      );
    }

    const secondary = el("button", {
      type: "button",
      className: "power-browser-link-v2 power-browser-education-secondary-v2",
      textContent: welcome ? "Open settings" : "Open info",
      onClick: () => {
        closePowerBrowserEducation();
        if (!welcome) {
          GM_setValue("powerBrowserSettingsActiveTab", "info");
          if (settingsState) {
            settingsState.activeTab = "info";
          }
        }
        openSettings(state.navigator);
      },
    });
    const primary = el("button", {
      type: "button",
      className: "power-browser-button-primary-v2 power-browser-education-primary-v2",
      textContent: "Got it",
      onClick: closePowerBrowserEducation,
    });
    state.footer.replaceChildren(secondary, primary);
  }

  function openPowerBrowserEducation(navigator, mode = "welcome") {
    const state = ensurePowerBrowserEducation(navigator);
    closeSettings();
    closeModelSearch();
    closeArtifactExplorer();
    closeCommandPalette();
    renderPowerBrowserEducation(mode);
    applyPowerBrowserThemeClasses(state.dialog);
    openPowerBrowserModal({
      dialog: state.dialog,
      overlay: state.overlay,
      toggleOpenClass: true,
      close: closePowerBrowserEducation,
      initialFocus: () =>
        state.footer.querySelector(
          ".power-browser-education-primary-v2",
        ),
      announcement:
        mode === "welcome"
          ? "Welcome to Power Browser."
          : "Power Browser has been updated.",
    });
  }

  function closePowerBrowserEducation() {
    closePowerBrowserModal(powerBrowserEducationState?.dialog);
  }

  function initializePowerBrowserEducation(navigator) {
    const currentVersion = String(
      globalThis.GM_info?.script?.version || "unknown",
    );
    const seenVersion = String(
      GM_getValue(POWER_BROWSER_SEEN_VERSION_KEY, ""),
    );
    if (typeof GM_registerMenuCommand === "function") {
      GM_registerMenuCommand("Show Power Browser welcome", () =>
        openPowerBrowserEducation(navigator, "welcome"),
      );
    }
    if (seenVersion === currentVersion) {
      return;
    }
    GM_setValue(POWER_BROWSER_SEEN_VERSION_KEY, currentVersion);
    window.setTimeout(
      () =>
        openPowerBrowserEducation(
          navigator,
          seenVersion ? "updated" : "welcome",
        ),
      350,
    );
  }
  function getCommandPaletteShortcut() {
    return String(
      getSettingValue("extraCommandPaletteShortcut") ||
        "Ctrl+Shift+U",
    );
  }

  function buildPowerBrowserCommands(navigator) {
    const commands = [
      {
        label: "Open Power Browser settings",
        keywords: "preferences configuration",
        action: () => openSettings(navigator),
      },
      {
        label: "Open sandbox switcher",
        keywords: "application environment branch production",
        available: !navigator.stateToggle.disabled,
        action: () => {
          setTimeout(() => {
            navigator.stateSwitcher.classList.add("open");
            navigator.stateToggle.setAttribute(
              "aria-expanded",
              "true",
            );
            navigator.stateMenu
              .querySelector(
                ".power-browser-state-option-v2:not(:disabled)",
              )
              ?.focus();
          }, 0);
        },
      },
      {
        label: "Open Quick switcher+",
        keywords: "navigation page action model relation property field switcher",
        available: Boolean(modelSearchState?.entries.length),
        action: openModelSearch,
      },
      {
        label: "Open Artifact Explorer",
        keywords:
          "artifact pages endpoints actions models properties relationships health snapshots",
        available: Boolean(getCurrentArtifact()),
        action: () => openArtifactExplorer(navigator),
      },
      {
        label: "Refresh Power Browser data",
        keywords: "reload artifact application family",
        action: () => void refreshPowerBrowserData(navigator),
      },
      {
        label: "Toggle navigation bar",
        keywords: "show hide menu",
        action: () => togglePersistentNavigatorVisibility(navigator),
      },
    ];

    navigator.controls.forEach((control, id) => {
      if (
        [
          "buttonRuntimeModelSearch",
          "buttonCopyBearer",
          "buttonRuntimeInspect",
        ].includes(id) ||
        control.disabled ||
        control.classList.contains(NAV_DISABLED_CLASS) ||
        control.classList.contains("power-browser-hidden-v2") ||
        control.classList.contains(
          "power-browser-setting-hidden-v2",
        )
      ) {
        return;
      }
      const label =
        control.querySelector("span")?.textContent?.trim() || id;
      commands.push({
        label: `Navigate to ${label}`,
        keywords: `${id} link destination`,
        action: () => control.click(),
      });
    });

    const bearer = navigator.controls.get("buttonCopyBearer");
    if (bearer && !bearer.disabled) {
      commands.push({
        label: "Copy bearer token",
        keywords: "authentication clipboard runtime",
        action: () => bearer.click(),
      });
    }

    const inspect = navigator.controls.get("buttonRuntimeInspect");
    if (inspect && !inspect.disabled) {
      commands.push({
        label: "Inspect page components",
        keywords: "runtime inspector component page builder options data query",
        action: () => inspect.click(),
      });
    }

    navigator.stateMenu
      .querySelectorAll(".power-browser-state-option-v2")
      .forEach((option) => {
        if (option.disabled || option.classList.contains("current")) {
          return;
        }
        const label =
          option.querySelector("span")?.textContent?.trim() ||
          option.textContent.trim();
        commands.push({
          label: `Switch to ${label}`,
          keywords: "sandbox application environment",
          action: () => option.click(),
        });
      });

    if (powerBrowserUpdateState?.available) {
      commands.push({
        label: `Install Power Browser ${powerBrowserUpdateState.version}`,
        keywords: "update release github latest",
        action: () =>
          openPowerBrowserTab(powerBrowserUpdateState.downloadUrl),
      });
    } else if (powerBrowserUpdateState?.development) {
      commands.push({
        label: `See latest public release (${powerBrowserUpdateState.version})`,
        keywords: "development version release github stable",
        action: () =>
          openPowerBrowserTab(powerBrowserUpdateState.releaseUrl),
      });
    }

    if (getCurrentArtifact()) {
      getArtifactExplorerEntries()
        .filter(
          (entry) =>
            !["models", "properties", "pages"].includes(
              entry.collection,
            ) &&
            !(
              ["endpoints", "fileAssets"].includes(
                entry.collection,
              ) &&
              !entry.record.url
            ),
        )
        .forEach((entry) => {
          commands.push({
            label: `${entry.kind}: ${entry.label}`,
            keywords: `artifact ${entry.searchText}`,
            action:
              ["endpoints", "fileAssets"].includes(
                entry.collection,
              )
                ? () =>
                    openPowerBrowserTab(
                      new URL(
                        String(entry.record.url),
                        location.origin,
                      ).href,
                    )
                : () => openArtifactExplorer(navigator, entry),
          });
        });
    }

    return commands.filter(
      (command) => command.available !== false,
    );
  }

  function renderCommandPaletteResults() {
    if (!commandPaletteState) {
      return;
    }
    const query = commandPaletteState.input.value
      .trim()
      .toLowerCase();
    commandPaletteState.filtered = commandPaletteState.commands
      .filter((command) =>
        `${command.label} ${command.keywords || ""}`
          .toLowerCase()
          .includes(query),
      )
      .slice(0, 30);
    commandPaletteState.activeIndex = Math.min(
      Math.max(commandPaletteState.activeIndex, 0),
      Math.max(commandPaletteState.filtered.length - 1, 0),
    );
    commandPaletteState.results.replaceChildren();
    if (!commandPaletteState.filtered.length) {
      commandPaletteState.input.removeAttribute(
        "aria-activedescendant",
      );
      const empty = document.createElement("div");
      empty.className = "power-browser-command-empty-v2";
      empty.textContent = "No matching commands.";
      commandPaletteState.results.appendChild(empty);
      return;
    }
    commandPaletteState.filtered.forEach((command, index) => {
      const active = index === commandPaletteState.activeIndex;
      const button = el("button", {
        type: "button",
        className: `power-browser-command-result-v2${active ? " active" : ""}`,
        id: `power-browser-command-result-${index}-v2`,
        role: "option",
        "aria-selected": String(active),
        textContent: command.label,
      });
      button.addEventListener("mouseenter", () => {
        if (commandPaletteState.activeIndex === index) {
          return;
        }
        commandPaletteState.activeIndex = index;
        renderCommandPaletteResults();
      });
      button.addEventListener("click", () =>
        executeCommandPaletteCommand(command),
      );
      commandPaletteState.results.appendChild(button);
    });
    commandPaletteState.input.setAttribute(
      "aria-activedescendant",
      `power-browser-command-result-${commandPaletteState.activeIndex}-v2`,
    );
  }

  function executeCommandPaletteCommand(command) {
    closeCommandPalette();
    command.action();
  }

  function ensureCommandPalette() {
    if (commandPaletteState) {
      return commandPaletteState;
    }
    const overlay = document.createElement("div");
    overlay.className = "power-browser-command-overlay-v2";
    const dialog = document.createElement("section");
    dialog.className = "power-browser-command-dialog-v2";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-label", "Power Browser command palette");
    dialog.setAttribute("aria-hidden", "true");
    overlay.setAttribute("aria-hidden", "true");
    const input = document.createElement("input");
    input.type = "search";
    input.className = "power-browser-command-input-v2";
    input.placeholder = "Type a command or destination…";
    input.setAttribute("aria-label", "Search commands");
    input.setAttribute(
      "aria-controls",
      "power-browser-command-results-v2",
    );
    const results = document.createElement("div");
    results.className = "power-browser-command-results-v2";
    results.id = "power-browser-command-results-v2";
    results.setAttribute("role", "listbox");
    results.setAttribute("aria-label", "Available commands");
    dialog.append(input, results);
    document.body.append(overlay, dialog);
    commandPaletteState = {
      overlay,
      dialog,
      input,
      results,
      commands: [],
      filtered: [],
      activeIndex: 0,
    };
    overlay.addEventListener("click", closeCommandPalette);
    input.addEventListener("input", () => {
      commandPaletteState.activeIndex = 0;
      renderCommandPaletteResults();
    });
    return commandPaletteState;
  }

  function openCommandPalette(navigator) {
    const state = ensureCommandPalette();
    closeSettings();
    closeModelSearch();
    closeArtifactExplorer();
    applyPowerBrowserThemeClasses(state.dialog);
    state.commands = buildPowerBrowserCommands(navigator);
    state.input.value = "";
    state.activeIndex = 0;
    renderCommandPaletteResults();
    openPowerBrowserModal({
      dialog: state.dialog,
      overlay: state.overlay,
      toggleOpenClass: true,
      close: closeCommandPalette,
      initialFocus: state.input,
      announcement: "Command palette opened.",
    });
  }

  function closeCommandPalette() {
    closePowerBrowserModal(commandPaletteState?.dialog);
  }

  function handleCommandPaletteKeydown(event, navigator) {
    const isOpen =
      commandPaletteState?.dialog.classList.contains("open");
    if (
      shortcutMatchesEvent(getCommandPaletteShortcut(), event)
    ) {
      event.preventDefault();
      isOpen
        ? closeCommandPalette()
        : openCommandPalette(navigator);
      return;
    }
    if (!isOpen) {
      return;
    }
    // Escape is handled by the capture-phase listener of openPowerBrowserModal.
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!commandPaletteState.filtered.length) {
        return;
      }
      commandPaletteState.activeIndex =
        (commandPaletteState.activeIndex + 1) %
        commandPaletteState.filtered.length;
      renderCommandPaletteResults();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!commandPaletteState.filtered.length) {
        return;
      }
      commandPaletteState.activeIndex =
        (commandPaletteState.activeIndex -
          1 +
          commandPaletteState.filtered.length) %
        commandPaletteState.filtered.length;
      renderCommandPaletteResults();
    } else if (
      event.key === "Enter" &&
      commandPaletteState.filtered.length
    ) {
      event.preventDefault();
      executeCommandPaletteCommand(
        commandPaletteState.filtered[
          commandPaletteState.activeIndex
        ],
      );
    }
  }

  function initializeCommandPalette(navigator) {
    document.addEventListener("keydown", (event) =>
      handleCommandPaletteKeydown(event, navigator),
    );
    if (typeof GM_registerMenuCommand === "function") {
      GM_registerMenuCommand(
        "Open Power Browser command palette",
        () => openCommandPalette(navigator),
      );
    }
  }
  /*
    Runtime inspector. On a runtime page, hold Alt and hover to see which page
    builder component drew an element, with its parents, its options and the
    queries in the page's data cache. Alt + click opens the component in the
    page builder. Everything is read from the page itself: nothing is stored
    or sent.
  */
  const RUNTIME_INSPECTOR_PANEL_WIDTH = 380;
  // How close to the panel the pointer gets before the panel changes sides.
  const RUNTIME_INSPECTOR_PANEL_REACH = RUNTIME_INSPECTOR_PANEL_WIDTH + 40;
  const RUNTIME_INSPECTOR_PARENT_LIMIT = 6;
  const RUNTIME_INSPECTOR_RECORD_LIMIT = 5;

  /**
   * Returns the React fiber of an element the page rendered.
   *
   * @param {Element} element
   * @returns {object|null}
   */
  function getRuntimeInspectorFiber(element) {
    // Firefox hides what the page put on an element behind wrappedJSObject.
    const target = element.wrappedJSObject || element;
    const fiberKey = Object.keys(target).find((key) =>
      key.startsWith("__reactFiber$"),
    );
    return fiberKey ? target[fiberKey] : null;
  }

  /**
   * Reads a component from the element that carries its name. The runtime
   * gives each component its page builder id and options as props, a few
   * fibers above that element.
   *
   * @param {Element} element
   * @returns {{element: Element, name: string, uuid: string|null, options: object}}
   */
  function readRuntimeComponent(element) {
    let fiber = getRuntimeInspectorFiber(element);
    let props = null;
    for (let depth = 0; fiber && depth < 5 && !props; depth += 1) {
      const candidate = fiber.memoizedProps;
      if (
        typeof candidate?.uuid === "string" &&
        candidate.options &&
        typeof candidate.options === "object"
      ) {
        props = candidate;
      }
      fiber = fiber.return;
    }
    return {
      element,
      name: element.getAttribute("data-component") || "Component",
      uuid: props?.uuid || null,
      options: props?.options || {},
      // An interaction is compiled into a function prop named after its event.
      handlers: Object.fromEntries(
        Object.entries(props || {})
          .filter(
            ([key, value]) => key !== "children" && typeof value === "function",
          )
          .map(([key, value]) => [key, Function.prototype.toString.call(value)]),
      ),
    };
  }

  /**
   * Reads the page's own scripts, which hold the targets of its interactions,
   * and renders the Component tab again once new ones have arrived.
   */
  function loadRuntimeInspectorScripts() {
    const state = runtimeInspectorState;
    const urls = [...document.scripts]
      .map((script) => script.src)
      .filter(
        (url) =>
          url.startsWith(`${location.origin}/`) && !state.scripts.has(url),
      );
    if (!urls.length) {
      return;
    }
    urls.forEach((url) => state.scripts.set(url, ""));
    Promise.all(
      urls.map((url) =>
        fetch(url)
          .then((response) => (response.ok ? response.text() : ""))
          .catch(() => "")
          .then((text) => state.scripts.set(url, text)),
      ),
    ).then(() => {
      if (runtimeInspectorState === state && state.tab === "component") {
        renderRuntimeInspectorBody();
      }
    });
  }

  /**
   * @returns {HTMLElement[]} A button for each function the picked component's
   * events call. It picks the target, or opens a target that is not on screen,
   * such as a closed dialog, in the page builder.
   */
  function renderRuntimeInspectorInteractions() {
    const { current, scripts } = runtimeInspectorState;
    if (!Object.keys(current.handlers).length) {
      return [];
    }
    loadRuntimeInspectorScripts();
    const interactions = listRuntimeInteractions(
      current.handlers,
      current.uuid,
      [...scripts.values()].find((text) =>
        text.includes(`uuid:"${current.uuid}"`),
      ) || null,
    );
    const shown = new Map();
    document.querySelectorAll("[data-component]").forEach((element) => {
      const { uuid } = readRuntimeComponent(element);
      if (uuid && !shown.has(uuid)) {
        shown.set(uuid, element);
      }
    });
    const button = (textContent, onClick) =>
      el("button", {
        type: "button",
        className: "power-browser-inspector-parent-v2",
        disabled: !onClick,
        textContent,
        onClick,
      });
    return interactions.flatMap(({ event, calls }) =>
      calls.length
        ? calls.map(({ name, target }) => {
            const element = shown.get(target);
            if (element) {
              return button(
                `${event}: ${name} on ${element.getAttribute("data-component")}`,
                () => selectRuntimeComponent(element),
              );
            }
            const url = getRuntimeInspectorBuilderUrl(target);
            return button(
              `${event}: ${name}${url ? " on a hidden component \u2197" : ""}`,
              url && (() => openPowerBrowserTab(url)),
            );
          })
        : [button(`${event}: custom code`, null)],
    );
  }

  /**
   * @param {Element} element
   * @returns {Element[]} The component's ancestors and itself, outermost first.
   */
  function getRuntimeComponentPath(element) {
    const path = [];
    for (
      let node = element;
      node;
      node = node.parentElement?.closest("[data-component]")
    ) {
      path.unshift(node);
    }
    return path;
  }

  /**
   * @param {EventTarget|null} target
   * @returns {Element|null} The component under a page element, or null on
   *   Power Browser's own surfaces.
   */
  function findRuntimeComponentElement(target) {
    if (
      !(target instanceof Element) ||
      runtimeInspectorState.root.contains(target) ||
      runtimeInspectorState.navigator.navigatorBar.contains(target)
    ) {
      return null;
    }
    return target.closest("[data-component]");
  }

  /**
   * @param {string|null|undefined} uuid
   * @returns {string|null} The page builder address that selects a component.
   */
  function getRuntimeInspectorBuilderUrl(uuid) {
    const { identifier, artifactData } = currentPowerBrowserContext || {};
    const endpoint = getCurrentEndpoint(artifactData);
    const pageId = endpoint?.id || endpoint?.pageId;
    if (!uuid || !identifier || !pageId) {
      return null;
    }
    return `${getBettyBuilderOrigin(identifier)}/app/page-builder/${pageId}?selected=${encodeURIComponent(uuid)}`;
  }

  /**
   * Returns the page's Apollo cache as plain data. The runtime exposes its
   * client on the window; a build that does not still hands it to a provider
   * above every component.
   *
   * @returns {object|null}
   */
  function readRuntimeInspectorCache() {
    const hasCache = (client) => typeof client?.cache?.extract === "function";
    let client = pageWindow.__APOLLO_CLIENT__;
    const component = document.querySelector("[data-component]");
    let fiber =
      hasCache(client) || !component
        ? null
        : getRuntimeInspectorFiber(component);
    for (let depth = 0; fiber && depth < 1000; depth += 1) {
      const props = fiber.memoizedProps;
      client = [props?.client, props?.value?.client].find(hasCache);
      if (client) break;
      fiber = fiber.return;
    }
    try {
      return hasCache(client) ? client.cache.extract() : null;
    } catch (error) {
      logger.warn("The runtime inspector could not read the data cache.", error);
      return null;
    }
  }

  function copyRuntimeInspectorText(button, text) {
    GM_setClipboard(text, "text");
    announcePowerBrowser("Copied.");
    const label = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = label;
    }, 1200);
  }

  function openRuntimeInspectorComponent() {
    const url = getRuntimeInspectorBuilderUrl(
      runtimeInspectorState?.current?.uuid,
    );
    if (url) {
      openPowerBrowserTab(url);
    } else {
      announcePowerBrowser("This element has no page builder component.");
    }
  }

  /**
   * @param {Element} element
   * @returns {DOMRect}
   */
  function getRuntimeInspectorRect(element) {
    let node = element;
    let rect = node.getBoundingClientRect();
    // A component with "display: contents" has no box of its own.
    for (
      let depth = 0;
      depth < 5 && !rect.width && !rect.height && node.firstElementChild;
      depth += 1
    ) {
      node = node.firstElementChild;
      rect = node.getBoundingClientRect();
    }
    return rect;
  }

  function clearRuntimeComponent() {
    const state = runtimeInspectorState;
    state.current = null;
    state.outline.hidden = true;
    state.card.hidden = true;
    renderRuntimeInspectorHeader();
    renderRuntimeInspectorBody();
  }

  function positionRuntimeInspectorOutline() {
    const state = runtimeInspectorState;
    if (!state?.current) {
      return;
    }
    if (!state.current.element.isConnected) {
      clearRuntimeComponent();
      return;
    }
    const rect = getRuntimeInspectorRect(state.current.element);
    Object.assign(state.outline.style, {
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
    });
    // No room above a component at the top of the page.
    state.tag.classList.toggle("inside", rect.top < 24);
    state.outline.hidden = false;
  }

  function positionRuntimeInspectorCard() {
    const { card, pointer, left } = runtimeInspectorState;
    if (!pointer) {
      return;
    }
    card.hidden = false;
    const minLeft = 8 + (left ? RUNTIME_INSPECTOR_PANEL_WIDTH : 0);
    const maxLeft =
      window.innerWidth -
      (left ? 0 : RUNTIME_INSPECTOR_PANEL_WIDTH) -
      card.offsetWidth -
      8;
    const below = pointer.y + 18;
    card.style.left = `${Math.max(minLeft, Math.min(pointer.x + 14, maxLeft))}px`;
    card.style.top = `${
      below + card.offsetHeight > window.innerHeight - 8
        ? Math.max(8, pointer.y - card.offsetHeight - 12)
        : below
    }px`;
  }

  function renderRuntimeInspectorCard() {
    const { card, current } = runtimeInspectorState;
    const property = findRuntimeBoundProperty(
      current.options,
      createRuntimeNameLookup(currentPowerBrowserContext?.artifactData),
    );
    const path = getRuntimeComponentPath(current.element)
      .slice(-5)
      .map((element) => element.getAttribute("data-component"));
    // "el" drops the parts that do not apply.
    const content = el("div", {}, [
      el("div", { className: "power-browser-inspector-card-title-v2" }, [
        el("strong", { textContent: current.name }),
        getRuntimeInspectorBuilderUrl(current.uuid) &&
          el("span", {
            className: "power-browser-inspector-card-chip-v2",
            textContent: "Alt + click to open",
          }),
      ]),
      property &&
        el("div", { className: "power-browser-inspector-card-line-v2" }, [
          "Shows ",
          el("code", { textContent: property }),
        ]),
      el("div", {
        className: "power-browser-inspector-card-line-v2",
        textContent: path.join(" › "),
      }),
    ]);
    card.replaceChildren(...content.childNodes);
  }

  /**
   * Makes a component the inspected one: outlines it and shows it in the panel.
   *
   * @param {Element} element
   * @returns {void}
   */
  function selectRuntimeComponent(element) {
    const state = runtimeInspectorState;
    state.current = readRuntimeComponent(element);
    state.tag.textContent = state.current.name;
    positionRuntimeInspectorOutline();
    renderRuntimeInspectorCard();
    renderRuntimeInspectorHeader();
    if (state.tab === "component") {
      renderRuntimeInspectorBody();
    }
  }

  // Moves the panel to the other side when the pointer comes near it, so the
  // components under it can be picked.
  function dodgeRuntimeInspectorPanel() {
    const state = runtimeInspectorState;
    const { x } = state.pointer;
    const near = state.left
      ? x <= RUNTIME_INSPECTOR_PANEL_REACH
      : x >= window.innerWidth - RUNTIME_INSPECTOR_PANEL_REACH;
    // In a narrow window the panel would land under the pointer again.
    if (near && window.innerWidth >= RUNTIME_INSPECTOR_PANEL_REACH * 2) {
      state.left = !state.left;
      state.panel.classList.toggle("left", state.left);
    }
  }

  // Picks the component under the pointer while Alt is held.
  function hoverRuntimeInspectorAtPointer() {
    const { x, y } = runtimeInspectorState.pointer;
    dodgeRuntimeInspectorPanel();
    hoverRuntimeInspectorAt(document.elementFromPoint(x, y));
  }

  function hoverRuntimeInspectorAt(target) {
    const state = runtimeInspectorState;
    const element = findRuntimeComponentElement(target);
    if (!element) {
      state.card.hidden = true;
      return;
    }
    if (element !== state.current?.element) {
      selectRuntimeComponent(element);
    }
    positionRuntimeInspectorCard();
  }

  function renderRuntimeInspectorHeader() {
    const { current, header } = runtimeInspectorState;
    header.replaceChildren(
      el("div", { className: "power-browser-inspector-eyebrow-v2" }, [
        el("span", { textContent: "Runtime inspector" }),
        el("button", {
          type: "button",
          className: "power-browser-inspector-close-v2",
          "aria-label": "Close inspector",
          innerHTML: SvgIcons.close,
          onClick: closeRuntimeInspector,
        }),
      ]),
      el("h2", {
        className: "power-browser-inspector-title-v2",
        textContent: current?.name || "No component",
      }),
      el("code", {
        className: "power-browser-inspector-id-v2",
        textContent: current
          ? current.uuid || "No page builder id"
          : "Hold Alt and hover the page",
      }),
      el("div", { className: "power-browser-inspector-actions-v2" }, [
        el("button", {
          type: "button",
          className:
            "power-browser-inspector-button-v2 power-browser-inspector-primary-v2",
          disabled: !getRuntimeInspectorBuilderUrl(current?.uuid),
          innerHTML: `${SvgIcons.external}<span>Open in page builder</span>`,
          onClick: openRuntimeInspectorComponent,
        }),
        el("button", {
          type: "button",
          className: "power-browser-inspector-button-v2",
          disabled: !current?.uuid,
          textContent: "Copy id",
          onClick: (event) =>
            copyRuntimeInspectorText(event.currentTarget, current.uuid),
        }),
      ]),
    );
  }

  function createRuntimeInspectorSection(title, content) {
    return el("section", {}, [
      el("h3", {
        className: "power-browser-inspector-label-v2",
        textContent: title,
      }),
      content,
    ]);
  }

  function createRuntimeInspectorNote(text) {
    return el("p", {
      className: "power-browser-inspector-note-v2",
      textContent: text,
    });
  }

  /**
   * @param {Array<[string, string]>} rows
   * @returns {HTMLElement} A list of names with their values.
   */
  function createRuntimeInspectorList(rows) {
    return el(
      "dl",
      { className: "power-browser-inspector-list-v2" },
      rows.map(([key, value]) =>
        el("div", {}, [
          el("dt", { textContent: key }),
          el("dd", { textContent: value || "–", title: value }),
        ]),
      ),
    );
  }

  function renderRuntimeInspectorComponentTab() {
    const { current } = runtimeInspectorState;
    if (!current) {
      return [
        createRuntimeInspectorNote(
          "Hold Alt and hover the page to pick a component.",
        ),
      ];
    }
    const lookup = createRuntimeNameLookup(
      currentPowerBrowserContext?.artifactData,
    );
    const path = getRuntimeComponentPath(current.element);
    const shown = path.slice(-RUNTIME_INSPECTOR_PARENT_LIMIT);
    const options = Object.entries(current.options);
    const interactions = renderRuntimeInspectorInteractions();
    return [
      createRuntimeInspectorSection(
        "Parents",
        el("div", { className: "power-browser-inspector-parents-v2" }, [
          path.length > shown.length &&
            createRuntimeInspectorNote(
              `${path.length - shown.length} more above`,
            ),
          shown.map((element, depth) =>
            el("button", {
              type: "button",
              className: "power-browser-inspector-parent-v2",
              "aria-current": element === current.element ? "true" : null,
              style: `padding-left: ${10 + depth * 12}px`,
              textContent: element.getAttribute("data-component"),
              onClick: () => selectRuntimeComponent(element),
            }),
          ),
        ]),
      ),
      // An empty list adds nothing: the body flattens what this returns.
      interactions.length
        ? createRuntimeInspectorSection(
            "Interactions",
            el(
              "div",
              { className: "power-browser-inspector-parents-v2" },
              interactions,
            ),
          )
        : [],
      createRuntimeInspectorSection(
        "Options",
        options.length
          ? createRuntimeInspectorList(
              options.map(([key, value]) => [
                key,
                describeRuntimeOptionValue(value, lookup),
              ]),
            )
          : createRuntimeInspectorNote("This component has no options."),
      ),
    ];
  }

  function renderRuntimeInspectorDataTab() {
    const state = runtimeInspectorState;
    const cache = readRuntimeInspectorCache();
    const queries = listRuntimeQueries(cache);
    if (!queries.length) {
      return [
        createRuntimeInspectorNote("This page has no queries in its cache."),
      ];
    }
    const selected =
      queries.find((query) => query.key === state.queryKey) || queries[0];
    const records = readRuntimeRecords(
      cache,
      selected.refs,
      RUNTIME_INSPECTOR_RECORD_LIMIT,
    );
    const first = records[0] || {};
    const columns = [
      ...("id" in first ? ["id"] : []),
      ...Object.keys(first)
        .filter(
          (key) =>
            key !== "id" && (first[key] === null || typeof first[key] !== "object"),
        )
        .slice(0, 2),
    ];
    const args =
      selected.args && typeof selected.args === "object"
        ? Object.entries(selected.args)
        : [];
    const asText = (value) =>
      value !== null && typeof value === "object"
        ? JSON.stringify(value)
        : String(value ?? "");
    const copyButton = (label, getText) =>
      el("button", {
        type: "button",
        className: "power-browser-inspector-button-v2",
        textContent: label,
        onClick: (event) =>
          copyRuntimeInspectorText(event.currentTarget, getText()),
      });

    return [
      createRuntimeInspectorSection(
        "Queries on this page",
        el(
          "div",
          { className: "power-browser-inspector-queries-v2" },
          queries.map((query) =>
            el(
              "button",
              {
                type: "button",
                className: "power-browser-inspector-query-v2",
                "aria-pressed": String(query === selected),
                onClick: () => {
                  state.queryKey = query.key;
                  renderRuntimeInspectorBody();
                },
              },
              [
                el("code", { textContent: query.name }),
                el("span", {
                  textContent: `${query.refs.length} in cache${
                    query.totalCount === null
                      ? ""
                      : ` of ${query.totalCount}`
                  }`,
                }),
              ],
            ),
          ),
        ),
      ),
      createRuntimeInspectorSection(
        "Arguments",
        args.length
          ? createRuntimeInspectorList(
              args.map(([key, value]) => [key, asText(value)]),
            )
          : createRuntimeInspectorNote("This query has no arguments."),
      ),
      createRuntimeInspectorSection(
        records.length < selected.refs.length
          ? `Records in cache, first ${records.length} of ${selected.refs.length}`
          : "Records in cache",
        columns.length
          ? el("table", { className: "power-browser-inspector-table-v2" }, [
              el("thead", {}, [
                el(
                  "tr",
                  {},
                  columns.map((column) =>
                    el("th", { scope: "col", textContent: column }),
                  ),
                ),
              ]),
              el(
                "tbody",
                {},
                records.map((record) =>
                  el(
                    "tr",
                    {},
                    columns.map((column) =>
                      el("td", {
                        textContent: asText(record[column]),
                        title: asText(record[column]),
                      }),
                    ),
                  ),
                ),
              ),
            ])
          : createRuntimeInspectorNote("No records in the cache for this query."),
      ),
      el("div", { className: "power-browser-inspector-actions-v2" }, [
        copyButton("Copy query", () =>
          JSON.stringify(
            { query: selected.name, arguments: selected.args },
            null,
            2,
          ),
        ),
        copyButton("Copy records", () =>
          JSON.stringify(readRuntimeRecords(cache, selected.refs), null, 2),
        ),
      ]),
      createRuntimeInspectorNote(
        "Read from the page's own cache. Nothing is stored or sent.",
      ),
    ];
  }

  function renderRuntimeInspectorBody() {
    const state = runtimeInspectorState;
    state.tabs.forEach((tab) =>
      tab.setAttribute("aria-selected", String(tab.dataset.tab === state.tab)),
    );
    state.body.replaceChildren(
      ...(state.tab === "data"
        ? renderRuntimeInspectorDataTab()
        : renderRuntimeInspectorComponentTab()
      ).flat(),
    );
  }

  /**
   * True for a pointer event that picks a component: Alt is held over the
   * page. The page must not see it, or the pick would also press a button or
   * follow a link.
   */
  function isRuntimeInspectorPick(event) {
    return event.altKey && Boolean(findRuntimeComponentElement(event.target));
  }

  function handleRuntimeInspectorPointerMove(event) {
    runtimeInspectorState.pointer = { x: event.clientX, y: event.clientY };
    if (event.altKey) {
      hoverRuntimeInspectorAtPointer();
    } else {
      runtimeInspectorState.card.hidden = true;
    }
  }

  function handleRuntimeInspectorKey(event) {
    const { pointer, card } = runtimeInspectorState;
    if (event.key === "Alt") {
      if (event.type === "keyup") {
        card.hidden = true;
        // Keeps a lone Alt from moving the focus to the browser's menu.
        event.preventDefault();
      } else if (pointer && !event.repeat) {
        hoverRuntimeInspectorAtPointer();
      }
    } else if (
      event.type === "keydown" &&
      !powerBrowserActiveModals.size &&
      shortcutMatchesEvent(
        getSettingValue("extraDialogCloseShortcut") || "Escape",
        event,
      )
    ) {
      closeRuntimeInspector();
    }
  }

  function handleRuntimeInspectorPress(event) {
    if (!isRuntimeInspectorPick(event)) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (event.type === "click") {
      selectRuntimeComponent(findRuntimeComponentElement(event.target));
      openRuntimeInspectorComponent();
    }
  }

  function openRuntimeInspector(navigator) {
    if (runtimeInspectorState) {
      return;
    }
    const tag = el("span", { className: "power-browser-inspector-tag-v2" });
    const outline = el(
      "div",
      { className: "power-browser-inspector-outline-v2", hidden: true },
      [tag],
    );
    const card = el("div", {
      className: "power-browser-inspector-card-v2",
      hidden: true,
    });
    const header = el("header", {
      className: "power-browser-inspector-header-v2",
    });
    const body = el("div", {
      className: "power-browser-inspector-body-v2",
      role: "tabpanel",
    });
    const tabs = [
      ["component", "Component"],
      ["data", "Data"],
    ].map(([id, label]) =>
      el("button", {
        type: "button",
        role: "tab",
        className: "power-browser-inspector-tab-v2",
        dataset: { tab: id },
        textContent: label,
        onClick: () => {
          runtimeInspectorState.tab = id;
          renderRuntimeInspectorBody();
        },
      }),
    );
    const panel = el(
      "aside",
      {
        className: "power-browser-inspector-panel-v2",
        "aria-label": "Runtime inspector",
      },
      [
        header,
        el(
          "div",
          { className: "power-browser-inspector-tabs-v2", role: "tablist" },
          tabs,
        ),
        body,
        el("p", {
          className: "power-browser-inspector-hint-v2",
          textContent:
            "Alt + hover picks a component. Alt + click opens it in the page builder.",
        }),
      ],
    );
    const root = el("div", { className: "power-browser-inspector-v2" }, [
      outline,
      card,
      panel,
    ]);
    applyPowerBrowserThemeClasses(root);
    const listeners = new AbortController();
    runtimeInspectorState = {
      navigator,
      root,
      outline,
      tag,
      card,
      panel,
      header,
      body,
      tabs,
      listeners,
      current: null,
      pointer: null,
      left: false,
      tab: "component",
      queryKey: null,
      scripts: new Map(),
    };
    // In the capture phase, so that a pick stops before the page handles it
    // and scrolling inside any container moves the outline.
    const listen = (types, handler) =>
      types.forEach((type) =>
        window.addEventListener(type, handler, {
          capture: true,
          signal: listeners.signal,
        }),
      );
    listen(["pointermove"], handleRuntimeInspectorPointerMove);
    listen(["keydown", "keyup"], handleRuntimeInspectorKey);
    listen(
      ["pointerdown", "mousedown", "pointerup", "mouseup", "click"],
      handleRuntimeInspectorPress,
    );
    listen(["scroll", "resize"], positionRuntimeInspectorOutline);
    document.body.appendChild(root);
    navigator.controls
      .get("buttonRuntimeInspect")
      ?.setAttribute("aria-pressed", "true");
    renderRuntimeInspectorHeader();
    renderRuntimeInspectorBody();
  }

  function closeRuntimeInspector() {
    const state = runtimeInspectorState;
    if (!state) {
      return;
    }
    state.listeners.abort();
    state.root.remove();
    state.navigator.controls
      .get("buttonRuntimeInspect")
      ?.setAttribute("aria-pressed", "false");
    runtimeInspectorState = null;
  }

  function toggleRuntimeInspector(navigator) {
    if (runtimeInspectorState) {
      closeRuntimeInspector();
    } else {
      openRuntimeInspector(navigator);
    }
  }

  /** Follows the page after a route change: the component may be gone. */
  function syncRuntimeInspector() {
    if (!runtimeInspectorState) {
      return;
    }
    positionRuntimeInspectorOutline();
    renderRuntimeInspectorHeader();
    renderRuntimeInspectorBody();
  }

  function configureRuntimeInspectorButton(navigator, visible) {
    const button = navigator.controls.get("buttonRuntimeInspect");
    if (!button) {
      return;
    }
    button.classList.toggle("power-browser-hidden-v2", !visible);
    setNavigatorControlDisabled(button, !visible);
    if (!visible) {
      closeRuntimeInspector();
      return;
    }
    if (!button.dataset.powerBrowserListener) {
      button.dataset.powerBrowserListener = "true";
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () =>
        toggleRuntimeInspector(navigator),
      );
    }
  }
  function configureNavigator(
    navigator,
    { artifactData, siteType, identifier, applicationFamily = null },
  ) {
    if (!identifier) {
      reportPowerBrowserHealthIssue(
        "navigator",
        "The current application identifier is unavailable; navigation links cannot be configured.",
      );
      return;
    }

    const environmentPrefix = getEnvironmentPrefix();
    const builderOrigin = getBettyBuilderOrigin(identifier);
    const runtimeHost = `${identifier}.${environmentPrefix}betty.app`;
    const applicationId = getApplicationId(
      artifactData,
      applicationFamily,
      identifier,
    );

    updateNavigatorLink(
      navigator,
      "organizationButton",
      `https://my.${environmentPrefix}bettyblocks.com/applications/${identifier}`,
    );
    updateNavigatorLink(
      navigator,
      "homePageButton",
      `https://${runtimeHost}/`,
    );
    updateNavigatorLink(
      navigator,
      "backOfficeButton",
      `${builderOrigin}/`,
    );
    updateNavigatorLink(
      navigator,
      "b5Models",
      `${builderOrigin}/#models`,
    );
    updateNavigatorLink(
      navigator,
      "monitoringButton",
      `${builderOrigin}/monitoring`,
    );
    updateNavigatorLink(
      navigator,
      "playgroundButton",
      applicationId
        ? `https://${runtimeHost}/api/runtime/${applicationId}`
        : null,
    );

    ["buttonRuntime", "buttonPagebuilder", "buttonProcoderMode"].forEach(
      (id) => updateNavigatorLink(navigator, id, null, false),
    );
    const builderNavigationDestinations = {
      nextgenActionsButton: "/app/actions",
      nextgenPagesButton: "/app/pages",
      nextgenModelsButton: "/app/models",
      nextgenLogsButton: "/app/logs",
      nextgenConfigurationsButton: "/app/configurations",
      nextgenRolesButton: "/app/roles",
      nextgenTranslationsButton: "/app/translations",
      nextgenThemeBuilderButton: "/app/theme-builder",
    };
    Object.entries(builderNavigationDestinations).forEach(
      ([controlId, path]) =>
        updateNavigatorLink(
          navigator,
          controlId,
          `${builderOrigin}${path}`,
          true,
        ),
    );

    const builderPageId = getBuilderPageId();

    if (siteType === SiteType.NEXTGEN && builderPageId) {
      const endpoint = normalizeEndpoints(artifactData?.endpoints).find(
        (candidate) =>
          candidate?.id === builderPageId ||
          candidate?.pageId === builderPageId,
      );
      const runtimeHref = endpoint?.url
        ? `https://${runtimeHost}${endpoint.url}`
        : null;

      updateNavigatorLink(
        navigator,
        "buttonRuntime",
        runtimeHref,
        true,
      );

      if (location.pathname.includes("/page-builder/")) {
        updateNavigatorLink(
          navigator,
          "buttonProcoderMode",
          location.href.replace("/page-builder/", "/pro-coder-mode/"),
          true,
        );
      } else {
        updateNavigatorLink(
          navigator,
          "buttonPagebuilder",
          location.href.replace("/pro-coder-mode/", "/page-builder/"),
          true,
        );
      }
    }

    if (siteType === SiteType.RUNTIME) {
      const endpoint = getCurrentEndpoint(artifactData);
      const pageBuilderId = endpoint?.id || endpoint?.pageId;
      updateNavigatorLink(
        navigator,
        "buttonPagebuilder",
        pageBuilderId
          ? `${builderOrigin}/app/page-builder/${pageBuilderId}`
          : null,
        true,
      );
      configureBearerButton(navigator, true);
    } else {
      configureBearerButton(navigator, false);
    }
    configureRuntimeInspectorButton(navigator, siteType === SiteType.RUNTIME);

    markCurrentNavigatorDestination(navigator, location.href);
    navigator.navigatorBar.setAttribute("aria-busy", "false");
  }

  /**
   * Marks the visible destination that the current page belongs to with
   * aria-current, or no destination when none matches.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {string} currentHref
   * @returns {void}
   */
  function markCurrentNavigatorDestination(navigator, currentHref) {
    const candidates = [];
    navigator.controls.forEach((control, id) => {
      control.removeAttribute("aria-current");
      if (
        control.tagName === "A" &&
        control.hasAttribute("href") &&
        !control.classList.contains("power-browser-hidden-v2") &&
        !control.classList.contains(NAV_DISABLED_CLASS)
      ) {
        candidates.push({ id, href: control.href });
      }
    });
    const currentId = findCurrentNavigatorDestination(
      candidates,
      currentHref,
    );
    navigator.controls
      .get(currentId)
      ?.setAttribute("aria-current", "page");
  }

  function sortApplicationFamily(applicationFamily) {
    const applications = toApplicationFamilyList(applicationFamily).filter(
      (application) => application?.id && application?.identifier,
    );
    const applicationsById = new Map(
      applications.map((application) => [String(application.id), application]),
    );
    const childrenByParentId = new Map();
    const roots = [];
    const compareApplications = (left, right) =>
      String(left.insertedAt || "").localeCompare(
        String(right.insertedAt || ""),
      ) || String(left.name || left.identifier).localeCompare(
        String(right.name || right.identifier),
      );

    applications.forEach((application) => {
      const parentId = application.parentId ?? application.parent?.id;
      const parentKey = parentId == null ? null : String(parentId);

      if (!parentKey || !applicationsById.has(parentKey)) {
        roots.push(application);
        return;
      }

      const children = childrenByParentId.get(parentKey) || [];
      children.push(application);
      childrenByParentId.set(parentKey, children);
    });

    roots.sort(compareApplications);
    childrenByParentId.forEach((children) =>
      children.sort(compareApplications),
    );

    const ordered = [];
    const visited = new Set();
    const visit = (application, depth) => {
      const key = String(application.id);

      if (visited.has(key)) {
        return;
      }

      visited.add(key);
      ordered.push({ application, depth });
      (childrenByParentId.get(key) || []).forEach((child) =>
        visit(child, depth + 1),
      );
    };

    roots.forEach((root) => visit(root, 0));
    applications
      .filter((application) => !visited.has(String(application.id)))
      .sort(compareApplications)
      .forEach((application) => visit(application, 0));

    return ordered;
  }

  /**
   * Decision D1: a branch is listed at the level of the application it was
   * made from, after that application's nested sandboxes, with "Branch of"
   * its parent on the right. Return false to nest branches one level below
   * their parent like every other sandbox.
   *
   * @param {object} application An application-family member.
   * @returns {boolean}
   */
  function isSandboxListedAtParentLevel(application) {
    return Boolean(application.isBranch);
  }

  function switchApplication(
    currentIdentifier,
    selectedApplication,
    siteType,
  ) {
    const selectedIdentifier = selectedApplication?.identifier;

    if (
      !currentIdentifier ||
      !selectedIdentifier ||
      currentIdentifier === selectedIdentifier
    ) {
      return;
    }

    const targetUrl = new URL(location.href);
    const currentPrefix = `${currentIdentifier}.`;

    if (!targetUrl.hostname.startsWith(currentPrefix)) {
      console.warn(
        "[Power Browser v2] The current application identifier was not found at the start of the hostname.",
        { currentIdentifier, hostname: targetUrl.hostname },
      );
      return;
    }

    targetUrl.hostname =
      selectedIdentifier + targetUrl.hostname.slice(currentIdentifier.length);

    if (siteType === SiteType.PLAYGROUND) {
      if (!selectedApplication.appUuid) {
        console.warn(
          "[Power Browser v2] The selected sandbox has no application UUID.",
          selectedApplication,
        );
        return;
      }

      const runtimePathPattern = /(\/api\/runtime\/)[^/]+/;

      if (!runtimePathPattern.test(targetUrl.pathname)) {
        console.warn(
          "[Power Browser v2] The Playground runtime UUID was not found in the URL.",
          { pathname: targetUrl.pathname },
        );
        return;
      }

      targetUrl.pathname = targetUrl.pathname.replace(
        runtimePathPattern,
        `$1${selectedApplication.appUuid}`,
      );
    }

    location.assign(targetUrl.href);
  }

  function configureApplicationSwitcher(
    navigator,
    applicationFamily,
    currentIdentifier,
    siteType,
  ) {
    const orderedApplications = sortApplicationFamily(applicationFamily);

    if (!orderedApplications.length) {
      updateApplicationSwitcherStatus(
        "manual-login-required",
        "Sandbox data is unavailable. Visit my.bettyblocks.com, then reload this page.",
      );
      return;
    }

    const currentApplication =
      orderedApplications.find(
        ({ application }) =>
          application.identifier === currentIdentifier,
      )?.application || null;

    const currentSandboxName =
      currentApplication?.name || currentIdentifier || "Unknown";
    const environmentKind = currentApplication
      ? !currentApplication.parentId && !currentApplication.parent
        ? "production"
        : currentApplication.isBranch
          ? "branch"
          : "sandbox"
      : "unknown";
    navigator.navigatorBar.dataset.currentEnvironment = environmentKind;
    const showEnvironmentBadge = Boolean(
      getSettingValue("environmentSafetyBadge"),
    );
    navigator.environmentBadge.hidden = !showEnvironmentBadge;
    if (showEnvironmentBadge) {
      navigator.navigatorBar.dataset.environment = environmentKind;
    } else {
      delete navigator.navigatorBar.dataset.environment;
    }
    navigator.environmentBadge.textContent =
      environmentKind === "production"
        ? "PROD"
        : environmentKind === "branch"
          ? "BRANCH"
          : environmentKind === "sandbox"
            ? "SANDBOX"
            : "UNKNOWN";

    const knownApplications = GM_getValue(
      "powerBrowserKnownApplications",
      {},
    );
    orderedApplications.forEach(({ application }) => {
      knownApplications[application.identifier] = {
        identifier: application.identifier,
        name: application.name || application.identifier,
        url: application.url || "",
        lastSeenAt: new Date().toISOString(),
      };
    });
    GM_setValue("powerBrowserKnownApplications", knownApplications);
    const recentApplications = GM_getValue(
      "powerBrowserRecentApplications",
      [],
    ).filter((value) => value !== currentIdentifier);
    GM_setValue("powerBrowserRecentApplications", [
      currentIdentifier,
      ...recentApplications,
    ].slice(0, 12));
    navigator.stateToggleLabel.textContent = currentSandboxName;
    navigator.stateToggle.setAttribute(
      "aria-label",
      `Sandbox switcher. Current sandbox: ${currentSandboxName}`,
    );
    setNavigatorTooltip(
      navigator.stateToggle,
      `Switch sandbox. Current: ${currentSandboxName}`,
    );
    navigator.stateMenu.replaceChildren(
      el("div", { className: "power-browser-state-menu-header-v2" }, [
        el("strong", { textContent: "Switch sandbox" }),
        el("span", { textContent: "Applications in this family" }),
      ]),
    );

    layoutSandboxMenu(
      orderedApplications,
      isSandboxListedAtParentLevel,
    ).forEach(
      ({ application, depth, parent, liftedToParentLevel, connectorSpan }) => {
        const isCurrent = application.identifier === currentIdentifier;
        const hasNoAccess =
          application.permissions?.isBuilder === false &&
          application.permissions?.isMember === false;
        const parentName =
          application.parent?.name ||
          application.parent?.identifier ||
          parent?.name ||
          parent?.identifier ||
          "";
        const option = el("button", { type: "button" }, [
          el("span", {
            textContent: application.name || application.identifier,
          }),
          isCurrent &&
            el("span", {
              className: "power-browser-state-current-v2",
              role: "img",
              "aria-label": "Current sandbox",
              innerHTML: SvgIcons.check,
            }),
          el("small", {
            textContent: hasNoAccess
              ? "No access"
              : liftedToParentLevel
                ? `Branch of ${parentName}`
                : depth === 0
                  ? "Production"
                  : parentName,
          }),
        ]);
        option.className = [
          "power-browser-state-option-v2",
          depth === 0 && !liftedToParentLevel
            ? "power-browser-state-option-root-v2"
            : "",
          connectorSpan ? "power-browser-state-option-nested-v2" : "",
          isCurrent ? "current" : "",
          hasNoAccess ? "no-access" : "",
        ]
          .filter(Boolean)
          .join(" ");
        option.style.setProperty("--power-browser-depth", depth);
        option.style.setProperty(
          "--power-browser-tree-span",
          connectorSpan,
        );
        option.disabled = isCurrent || hasNoAccess;
        option.setAttribute("aria-disabled", String(isCurrent || hasNoAccess));

        if (hasNoAccess) {
          option.title = "You are not a builder or member of this application.";
        }

        if (!isCurrent && !hasNoAccess) {
          option.addEventListener("click", () =>
            switchApplication(currentIdentifier, application, siteType),
          );
        }

        navigator.stateMenu.appendChild(option);
      },
    );

    const familyIdentifiers = new Set(
      orderedApplications.map(({ application }) => application.identifier),
    );
    const externalIdentifiers = recentApplications
      .filter(
        (identifier, index, values) =>
          identifier &&
          !familyIdentifiers.has(identifier) &&
          values.indexOf(identifier) === index &&
          knownApplications[identifier],
      )
      .slice(0, 8);
    if (externalIdentifiers.length && siteType !== SiteType.PLAYGROUND) {
      const heading = document.createElement("small");
      heading.className = "power-browser-state-group-v2";
      heading.textContent = "Recent applications";
      navigator.stateMenu.appendChild(heading);
      externalIdentifiers.forEach((identifier) => {
        const known = knownApplications[identifier];
        const option = document.createElement("button");
        option.type = "button";
        option.className = "power-browser-state-option-v2";
        const label = document.createElement("span");
        label.textContent = known.name || identifier;
        const meta = document.createElement("small");
        meta.textContent = "Recent";
        option.append(label, meta);
        option.addEventListener("click", () => {
          const target = new URL(location.href);
          if (target.hostname.startsWith(`${currentIdentifier}.`)) {
            target.hostname =
              identifier +
              target.hostname.slice(currentIdentifier.length);
            location.assign(target.href);
          } else if (known.url) {
            location.assign(known.url);
          }
        });
        navigator.stateMenu.appendChild(option);
      });
    }

    updateApplicationSwitcherStatus(
      "ready",
      `Loaded ${orderedApplications.length} sandbox environments.`,
    );
  }

  function renderApplicationSwitcherStatus(navigator, snapshot) {
    const { status, message } = snapshot;
    navigator.stateSwitcher.dataset.status = status;
    navigator.stateStatusMessage.textContent = message;
    navigator.stateStatusPopover.hidden = status === "ready";
    navigator.stateRetryButton.disabled =
      status === "loading" || status === "reauthenticating";

    if (status === "ready") {
      navigator.stateSwitcher.removeAttribute("tabindex");
      setNavigatorControlDisabled(navigator.stateToggle, false);
      return;
    }

    navigator.stateSwitcher.tabIndex = 0;
    setNavigatorControlDisabled(navigator.stateToggle, true);
    navigator.stateToggle.setAttribute(
      "aria-label",
      `Sandbox switcher unavailable. ${message}`,
    );
    navigator.stateSwitcher.classList.remove("open");
    navigator.stateToggle.setAttribute("aria-expanded", "false");
  }

  /**
   * Keeps every route-sensitive feature aligned with SPA navigation.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  const applicationContext = createApplicationContext();
  const featureRegistry = createFeatureRegistry(logger.child("features"));

  function updateCurrentPowerBrowserContext(patch) {
    currentPowerBrowserContext = applicationContext.update(patch);
    return currentPowerBrowserContext;
  }

  // Configures "navigator" links, "modelSearch" and "applicationSwitcher"
  // from the current context, in the order given.
  function configurePowerBrowserFromContext(navigator, parts) {
    const { artifactData, siteType, identifier, applicationFamily } =
      currentPowerBrowserContext;
    const configure = {
      navigator: () =>
        configureNavigator(navigator, {
          artifactData,
          siteType,
          identifier,
          applicationFamily,
        }),
      modelSearch: () =>
        configureModelSearch(
          navigator,
          artifactData,
          identifier,
          applicationFamily,
        ),
      applicationSwitcher: () =>
        configureApplicationSwitcher(
          navigator,
          applicationFamily,
          identifier,
          siteType || SiteType.UNKNOWN,
        ),
    };
    parts.forEach((part) => configure[part]());
  }

  async function retryApplicationSwitcherAuthentication() {
    const identifier = currentPowerBrowserContext?.identifier;
    if (!identifier) {
      updateApplicationSwitcherStatus(
        "manual-login-required",
        "The current application could not be identified. Visit my.bettyblocks.com, then reload this page.",
      );
      return;
    }

    updateApplicationSwitcherStatus(
      "loading",
      "Retrying sandbox authentication…",
    );
    const applicationFamily = await fetchApplicationFamily(identifier, true);
    const artifactData = await ensureArtifactFreshAfterFamilyMerge(
      currentPowerBrowserContext?.artifactData,
      applicationFamily,
    );
    updateCurrentPowerBrowserContext({
      artifactData,
      applicationFamily,
    });
    configurePowerBrowserFromContext(activePowerBrowserNavigator, [
      "applicationSwitcher",
      "modelSearch",
    ]);
  }

  // Registers a feature whose start and route sync both run `apply`.
  function registerFeature(name, apply, stop) {
    featureRegistry.register({
      name,
      start: apply,
      sync: apply,
      ...(stop ? { stop } : {}),
    });
  }

  featureRegistry.register({
    name: "betty5-action-highlighting",
    start: applyBetty5ActionHighlighting,
    sync() {
      clearTimeout(betty5HighlightRetry);
      betty5HighlightRetry = setTimeout(applyBetty5ActionHighlighting, 200);
    },
    stop() {
      clearTimeout(betty5HighlightRetry);
    },
  });
  featureRegistry.register({
    name: "betty5-password-revealer",
    start: applyBetty5PasswordRevealer,
    sync() {
      remaskBetty5Passwords();
      clearTimeout(betty5PasswordRetry);
      betty5PasswordRetry = setTimeout(applyBetty5PasswordRevealer, 200);
    },
    stop() {
      clearTimeout(betty5PasswordRetry);
      betty5PasswordObserver?.disconnect();
      betty5PasswordObserver = null;
      remaskBetty5Passwords();
    },
  });
  registerFeature(
    "betty5-variable-search",
    applyBetty5VariableSearch,
    cleanupBetty5VariableSearch,
  );
  registerFeature(
    "betty5-modern-backoffice",
    applyBetty5ModernBackofficeSetting,
  );
  registerFeature("ui-builder-mask", applyUiBuilderMaskSetting);
  registerFeature(
    "nextgen-action-playground",
    applyNextgenActionPlaygroundSetting,
    () => {
      clearTimeout(nextgenActionPlaygroundTimer);
      clearTimeout(nextgenActionValidationTimer);
      nextgenActionPlaygroundObserver?.disconnect();
      nextgenActionPlaygroundObserver = null;
      cleanupActionPlaygroundEnhancements();
    },
  );
  featureRegistry.register({
    name: "nextgen-log-downloader",
    start: initializeNextgenLogDownloader,
    sync: syncNextgenLogDownloader,
    stop() {
      nextgenLogDownloaderObserver?.disconnect();
      nextgenLogDownloaderObserver = null;
      document.getElementById("power-browser-log-downloader-v2")?.remove();
      releaseNextgenLogGraphqlCapture();
    },
  });
  registerFeature(
    "nextgen-action-type-icons",
    applyNextgenActionTypeIconsSetting,
    cleanupNextgenActionTypeIcons,
  );
  registerFeature(
    "nextgen-always-show-action-name",
    applyNextgenAlwaysShowActionNameSetting,
    cleanupNextgenAlwaysShowActionName,
  );
  registerFeature(
    "nextgen-sub-action-auto-name",
    applyNextgenSubActionAutoNameSetting,
    cleanupNextgenSubActionAutoName,
  );
  registerFeature(
    "nextgen-duplicate-action-step",
    applyNextgenDuplicateActionStepSetting,
    cleanupNextgenDuplicateActionStep,
  );
  registerFeature(
    "nextgen-action-step-history",
    applyNextgenActionStepHistorySetting,
    cleanupNextgenActionStepHistory,
  );

  featureRegistry.register({
    name: "runtime-inspector",
    sync: syncRuntimeInspector,
    stop: closeRuntimeInspector,
  });

  function synchronizePowerBrowserRoute(navigator) {
    if (!currentPowerBrowserContext) {
      return;
    }

    const artifactData = currentPowerBrowserContext.artifactData;
    const identifier =
      resolveApplicationIdentifier(artifactData) ||
      currentPowerBrowserContext.identifier;
    const siteType = detectSiteType(artifactData);
    updateCurrentPowerBrowserContext({
      identifier,
      siteType,
    });

    applyFeatureFlagSettings(siteType);
    void featureRegistry.sync(currentPowerBrowserContext);
    configurePowerBrowserFromContext(navigator, [
      "navigator",
      "applicationSwitcher",
    ]);
    renderOpenSettingsInfoTab();
  }

  // The back office measures its record lists while the page loads, so the
  // restyle must be in place at document-start, before the first await.
  applyBetty5ModernBackofficeSetting();

  if (!document.body) {
    await new Promise((resolve) => {
      document.addEventListener("DOMContentLoaded", resolve, { once: true });
    });
  }

  // This dialog can open before artifact and application-family requests have
  // finished, so its observer must start independently of main initialization.
  applyNextgenActionPlaygroundSetting();
  applyNextgenActionTypeIconsSetting();
  applyNextgenAlwaysShowActionNameSetting();
  applyNextgenSubActionAutoNameSetting();
  applyNextgenDuplicateActionStepSetting();

  const navigator = initializeNavigator();
  activePowerBrowserNavigator = navigator;
  updateApplicationSwitcherStatus(
    "loading",
    "Loading sandbox information…",
  );
  initializeSettings(navigator);
  initializeHoldToHideMenu(navigator);
  initializeArtifactExplorer(navigator);
  initializeCommandPalette(navigator);
  void checkPowerBrowserReleaseUpdate(navigator);
  let artifactData = await fetchArtifact();
  const siteType = detectSiteType(artifactData);
  const applicationIdentifier = resolveApplicationIdentifier(artifactData);
  updateCurrentPowerBrowserContext({
    artifactData,
    siteType,
    identifier: applicationIdentifier,
  });
  applyFeatureFlagSettings(siteType);
  applyBetty5Setting(
    "extraHotfix",
    getSettingValue("extraHotfix"),
  );
  applyBetty5Setting(
    "extraAdvancedMode",
    getSettingValue("extraAdvancedMode"),
  );
  applyHotfixMenuState();
  await featureRegistry.start(currentPowerBrowserContext);
  window.addEventListener(
    "pagehide",
    () => {
      void featureRegistry.stop(currentPowerBrowserContext);
    },
    { once: true },
  );
  configurePowerBrowserFromContext(navigator, ["navigator", "modelSearch"]);

  const applicationFamily = await fetchApplicationFamily(applicationIdentifier);
  artifactData = await ensureArtifactFreshAfterFamilyMerge(
    artifactData,
    applicationFamily,
  );
  updateCurrentPowerBrowserContext({
    artifactData,
    applicationFamily,
  });
  renderOpenSettingsInfoTab();
  configurePowerBrowserFromContext(navigator, [
    "modelSearch",
    "navigator",
    "applicationSwitcher",
  ]);
  subscribePowerBrowserNavigation(() =>
    synchronizePowerBrowserRoute(navigator),
  );
  initializePowerBrowserEducation(navigator);

  // Keep this result easy to inspect and reuse while v2 is being developed.
  const powerBrowser = Object.freeze({
    context: applicationContext,
    features: featureRegistry.names(),
    get artifact() {
      return currentPowerBrowserContext?.artifactData || null;
    },
    get siteType() {
      return currentPowerBrowserContext?.siteType || SiteType.UNKNOWN;
    },
    get applicationFamily() {
      return currentPowerBrowserContext?.applicationFamily || null;
    },
    requestGraphQL,
    refreshData: () => refreshPowerBrowserData(navigator),
  });

  window.powerBrowserV2 = powerBrowser;
  window.setTimeout(() => {
    if (!navigator.navigatorBar.isConnected) {
      reportPowerBrowserHealthIssue(
        "navigator",
        "The navigation bar was removed from the page DOM.",
      );
    }
    if (!document.getElementById("settingsButton")) {
      reportPowerBrowserHealthIssue(
        "settings",
        "The settings control could not be found.",
      );
    }
  }, 1500);
  logger.info("Initialized.", powerBrowser);
})();
