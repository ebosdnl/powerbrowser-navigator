/** Returns a model's name, or a property's as "Model.property". */
export type RuntimeNameLookup = (id: string) => string | null;

export interface RuntimeQuery {
  /** The field's name in the cache, with its arguments. */
  readonly key: string;
  readonly name: string;
  readonly args: unknown;
  /** Cache keys of the records the query returned. */
  readonly refs: string[];
  readonly totalCount: number | null;
}

type JsonRecord = Record<string, unknown>;

const ID_PATTERN = /[0-9a-f]{32}/g;

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function toList(collection: unknown): JsonRecord[] {
  const items = Array.isArray(collection)
    ? collection
    : isRecord(collection)
      ? Object.values(collection)
      : [];
  return items.filter(isRecord);
}

/** A property path as the page builder stores it: one id per relation step. */
function isPropertyPath(value: unknown): value is { id: string[] } {
  return (
    isRecord(value) &&
    Array.isArray(value.id) &&
    value.id.length > 0 &&
    value.id.every((id) => typeof id === "string")
  );
}

export function createRuntimeNameLookup(artifact: unknown): RuntimeNameLookup {
  const source = isRecord(artifact) ? artifact : {};
  const models = new Map<string, string>();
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
    const model =
      typeof property.modelId === "string"
        ? models.get(property.modelId)
        : undefined;
    names.set(property.id, model ? `${model}.${property.name}` : property.name);
  }
  return (id) => names.get(id) ?? null;
}

function describePropertyPath(
  path: { id: string[]; name?: unknown },
  lookup: RuntimeNameLookup,
): string {
  const names = path.id.map(lookup);
  if (names.some((name) => name === null)) {
    return typeof path.name === "string" && path.name
      ? path.name
      : path.id.join(".");
  }
  // Only the first step names its model: "Order.customer.name".
  return names
    .map((name, index) => (index === 0 ? name : String(name).split(".").pop()))
    .join(".");
}

/** Shows a component option on one line, with ids as model and property names. */
export function describeRuntimeOptionValue(
  value: unknown,
  lookup: RuntimeNameLookup,
): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return lookup(value) ?? value;
  if (typeof value !== "object") return String(value);
  if (Array.isArray(value)) {
    // Text with variables is a list of strings and property paths.
    const text = value.some(
      (item) => item !== null && typeof item === "object",
    );
    return value
      .map((item) =>
        isPropertyPath(item)
          ? `{{${describePropertyPath(item, lookup)}}}`
          : describeRuntimeOptionValue(item, lookup),
      )
      .join(text ? "" : ", ");
  }
  if (isPropertyPath(value)) return describePropertyPath(value, lookup);
  return JSON.stringify(value).replace(ID_PATTERN, (id) => lookup(id) ?? id);
}

/** The property a component shows: its "property" option, else its first path. */
export function findRuntimeBoundProperty(
  options: unknown,
  lookup: RuntimeNameLookup,
): string | null {
  if (!isRecord(options)) return null;
  const path = [options.property, ...Object.values(options)].find(
    isPropertyPath,
  );
  return path ? describePropertyPath(path, lookup) : null;
}

/** Lists the queries in an extracted Apollo cache. */
export function listRuntimeQueries(cache: unknown): RuntimeQuery[] {
  const root =
    isRecord(cache) && isRecord(cache.ROOT_QUERY) ? cache.ROOT_QUERY : {};
  return Object.keys(root)
    .filter((key) => key !== "__typename")
    .map((key) => {
      const open = key.indexOf("(");
      const hasArgs = open !== -1 && key.endsWith(")");
      let args: unknown = null;
      if (hasArgs) {
        const text = key.slice(open + 1, -1);
        try {
          args = JSON.parse(text);
        } catch {
          args = text;
        }
      }
      const value = root[key];
      const items =
        isRecord(value) && Array.isArray(value.results)
          ? value.results
          : Array.isArray(value)
            ? value
            : [value];
      return {
        key,
        name: hasArgs ? key.slice(0, open) : key,
        args,
        refs: items.flatMap((item) =>
          isRecord(item) && typeof item.__ref === "string" ? [item.__ref] : [],
        ),
        totalCount:
          isRecord(value) && typeof value.totalCount === "number"
            ? value.totalCount
            : null,
      };
    });
}

function simplifyCacheValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(simplifyCacheValue);
  if (isRecord(value) && typeof value.__ref === "string") return value.__ref;
  return value;
}

/** Reads records from an extracted Apollo cache, with references as their keys. */
export function readRuntimeRecords(
  cache: unknown,
  refs: string[],
  limit = Infinity,
): JsonRecord[] {
  if (!isRecord(cache)) return [];
  return refs
    .slice(0, limit)
    .map((ref) => cache[ref])
    .filter(isRecord)
    .map((record) =>
      Object.fromEntries(
        Object.entries(record)
          .filter(([key]) => key !== "__typename")
          .map(([key, value]) => [key, simplifyCacheValue(value)]),
      ),
    );
}

export interface RuntimeInteraction {
  event: string;
  /** The functions the event calls, each with the id of its target component. */
  calls: { name: string; target: string | null }[];
}

// A call in a compiled handler: null==(r=F.current)||null==(t=r.Show)||t.call(r,e)
const INTERACTION_CALL_PATTERN =
  /=([\w$]+)\.current\)\|\|null==\([\w$]+=[\w$]+(?:\.([\w$]+)|\["([^"]+)"\])\)/g;

/**
 * Finds the component that holds a ref. The page's compiled script declares
 * each ref with useRef and gives it to its target as {uuid:"…",ref:F,…}.
 */
function findRuntimeInteractionTarget(
  script: string,
  from: number,
  ref: string,
): string | null {
  const name = ref.replace(/\$/g, "\\$");
  // A ref name is reused by other pages in the script, so the search stays
  // between the declaration before the handler and the one after it.
  let start = 0;
  let end = script.length;
  const declarations = new RegExp(
    `(?<![\\w$])${name}=\\(0,[\\w$]+\\.useRef\\)\\(`,
    "g",
  );
  for (const declaration of script.matchAll(declarations)) {
    if (declaration.index > from) {
      end = declaration.index;
      break;
    }
    start = declaration.index;
  }
  const target = new RegExp(`uuid:"([^"]+)",ref:${name}[,}]`).exec(
    script.slice(start, end),
  );
  return target ? target[1] : null;
}

/**
 * Lists a component's interactions from its event handlers' source.
 * @param handlers Event name to handler source, as the page compiled it.
 * @param script The page's compiled script, or null to leave the targets out.
 */
export function listRuntimeInteractions(
  handlers: Record<string, string>,
  uuid: string | null,
  script: string | null,
): RuntimeInteraction[] {
  const text = script ?? "";
  const component = uuid ? text.indexOf(`uuid:"${uuid}"`) : -1;
  return Object.entries(handlers).map(([event, source]) => {
    const from = component === -1 ? -1 : text.indexOf(source, component);
    return {
      event,
      calls: [...source.matchAll(INTERACTION_CALL_PATTERN)].map((call) => ({
        name: call[2] ?? call[3],
        target:
          from === -1
            ? null
            : findRuntimeInteractionTarget(text, from, call[1]),
      })),
    };
  });
}
