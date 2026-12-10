import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { type AnyNode, type BlockStatement, parse } from "acorn";
import { describe, expect, it } from "vitest";
import * as core from "../src/core/index.js";

const SETTING = "extraB5ModernBackoffice";
const PROFILES = "powerBrowserApplicationProfiles";
const STYLE_ID = "power-browser-b5-modern-backoffice-style-v2";
// The feature with the real settings, site detection and setting change
// effects, in bundle order.
const SOURCES = [
  "src/config/definitions.js",
  "src/api/platform.js",
  "src/features/betty5/settings.js",
  "src/features/betty5/modern-backoffice.js",
  "src/ui/settings/changes.js",
];

interface PageOptions {
  url?: string;
  hasHead?: boolean;
  stored?: Record<string, unknown>;
}

/**
 * Loads the feature into a stub page. Calling `apply()` before `initialize()`
 * is the document-start call in main.js; after it, the feature start and
 * route synchronization calls.
 */
async function createPage({
  url = "https://my-app.bettyblocks.com/",
  hasHead = true,
  stored = {},
}: PageOptions = {}) {
  const values = new Map(Object.entries(stored));
  const classes = new Set<string>();
  const dataset: Record<string, string> = {};
  const styles = new Map<string, { id: string; textContent: string }>();
  const resizeEvents: string[] = [];
  const appendTargets: string[] = [];
  const appendTo = (target: string) => ({
    appendChild(style: { id: string; textContent: string }) {
      appendTargets.push(target);
      styles.set(style.id, style);
    },
  });
  const { hostname, pathname } = new URL(url);
  const pageWindow: Record<string, unknown> = {
    dispatchEvent: (event: { type: string }) => resizeEvents.push(event.type),
  };
  const context = vm.createContext({
    ...core,
    SiteType: Object.freeze({
      RUNTIME: "runtime",
      NEXTGEN: "nextgen",
      BETTY5: "betty5",
      PLAYGROUND: "playground",
      UNKNOWN: "unknown",
    }),
    initializeNextgenLogDownloader: () => {},
    currentPowerBrowserContext: null,
    GM_getValue: (key: string, fallback: unknown) =>
      values.has(key) ? values.get(key) : fallback,
    Event: class {
      type: string;
      constructor(type: string) {
        this.type = type;
      }
    },
    location: { hostname, pathname },
    pageWindow,
    document: {
      documentElement: {
        ...appendTo("html"),
        dataset,
        classList: {
          contains: (name: string) => classes.has(name),
          toggle: (name: string, enabled: boolean) =>
            enabled ? classes.add(name) : classes.delete(name),
        },
      },
      head: hasHead ? appendTo("head") : null,
      createElement: () => ({ id: "", textContent: "" }),
      getElementById: (id: string) => styles.get(id) ?? null,
    },
  });
  for (const file of SOURCES) {
    vm.runInContext(await readFile(file, "utf8"), context, { filename: file });
  }
  return {
    appendTargets,
    context,
    resizeEvents,
    styles,
    values,
    apply: () => context.applyBetty5ModernBackofficeSetting(),
    isStyled: () => classes.has("bbx"),
    theme: () => dataset.bbxTheme,
    /** Page scripts have run and main.js has created the context. */
    initialize(pageGlobals: Record<string, unknown> = {}) {
      Object.assign(pageWindow, pageGlobals);
      context.currentPowerBrowserContext = {
        identifier: context.resolveApplicationIdentifier(null),
        siteType: context.detectSiteType(null),
      };
    },
  };
}

const backOfficeGlobals = (identifier: string) => ({
  Betty: { application_identifier: identifier },
});

describe("Betty 5 modern back office style", () => {
  it("is a Betty 5 toggle that is on by default", async () => {
    const { context } = await createPage();
    const definition = context.getSettingDefinition(SETTING);

    expect(definition.tab).toBe("betty5");
    expect(definition.type).toBe("toggle");
    expect(definition.defaultValue).toBe(true);
  });

  it("styles the back office at document-start when nothing is stored", async () => {
    const page = await createPage({ hasHead: false });

    page.apply();
    expect(page.isStyled()).toBe(true);
    expect(page.appendTargets).toEqual(["html"]);
    expect(page.styles.get(STYLE_ID)?.textContent).toContain("html.bbx {");

    page.initialize(backOfficeGlobals("my-app"));
    page.apply();
    expect(page.isStyled()).toBe(true);
    // Nothing changes once the context exists, so nothing is re-measured.
    expect(page.resizeEvents).toEqual(["resize"]);
  });

  it("keeps the original style when switched off globally", async () => {
    const page = await createPage({ stored: { [SETTING]: false } });

    page.apply();
    page.initialize(backOfficeGlobals("my-app"));
    page.apply();

    expect(page.isStyled()).toBe(false);
    expect(page.styles.size).toBe(0);
    expect(page.resizeEvents).toEqual([]);
  });

  it("keeps the original style only on an application that switches it off", async () => {
    const stored = { [PROFILES]: { "my-app": { [SETTING]: false } } };
    const overridden = await createPage({ stored });
    const other = await createPage({
      stored,
      url: "https://other-app.bettyblocks.com/",
    });

    overridden.apply();
    other.apply();
    expect(overridden.isStyled()).toBe(false);
    expect(other.isStyled()).toBe(true);

    overridden.initialize(backOfficeGlobals("my-app"));
    other.initialize(backOfficeGlobals("other-app"));
    overridden.apply();
    other.apply();
    expect(overridden.isStyled()).toBe(false);
    expect(other.isStyled()).toBe(true);
    expect(overridden.resizeEvents).toEqual([]);
    expect(other.resizeEvents).toEqual(["resize"]);
  });

  it("lets an application switch it on while it is off globally", async () => {
    const page = await createPage({
      stored: {
        [SETTING]: false,
        [PROFILES]: { "my-app": { [SETTING]: true } },
      },
    });

    page.apply();
    expect(page.isStyled()).toBe(true);

    page.initialize(backOfficeGlobals("my-app"));
    page.apply();
    expect(page.isStyled()).toBe(true);
    expect(page.resizeEvents).toEqual(["resize"]);
  });

  it("switches live and re-measures record lists once per change", async () => {
    const page = await createPage();

    page.apply();
    page.initialize(backOfficeGlobals("my-app"));
    page.apply();
    page.apply();
    expect(page.resizeEvents).toEqual(["resize"]);
    expect(page.appendTargets).toEqual(["head"]);

    page.values.set(SETTING, false);
    page.apply();
    page.apply();
    expect(page.isStyled()).toBe(false);
    expect(page.resizeEvents).toEqual(["resize", "resize"]);
    // Every rule is scoped to the class, so the stylesheet can stay.
    expect(page.styles.has(STYLE_ID)).toBe(true);

    page.values.set(SETTING, true);
    page.apply();
    expect(page.isStyled()).toBe(true);
    expect(page.appendTargets).toEqual(["head"]);
    expect(page.resizeEvents).toEqual(["resize", "resize", "resize"]);
  });

  it("takes the colours of the Power Browser theme", async () => {
    const unset = await createPage();
    const dark = await createPage({ stored: { themeMode: "dark" } });
    const unknown = await createPage({ stored: { themeMode: "neon" } });

    for (const page of [unset, dark, unknown]) {
      page.apply();
      page.initialize(backOfficeGlobals("my-app"));
      page.apply();
    }

    expect(unset.theme()).toBe("light");
    expect(dark.theme()).toBe("dark");
    expect(unknown.theme()).toBe("light");
  });

  it("takes an application's own theme at document-start", async () => {
    const stored = {
      themeMode: "dark",
      [PROFILES]: { "my-app": { themeMode: "betty" } },
    };
    const overridden = await createPage({ stored });
    const other = await createPage({
      stored,
      url: "https://other-app.bettyblocks.com/",
    });

    overridden.apply();
    other.apply();

    expect(overridden.theme()).toBe("betty");
    expect(other.theme()).toBe("dark");
  });

  it("changes theme live without re-measuring record lists", async () => {
    const page = await createPage();

    page.apply();
    page.initialize(backOfficeGlobals("my-app"));
    page.values.set("themeMode", "betty");
    page.apply();

    expect(page.theme()).toBe("betty");
    expect(page.resizeEvents).toEqual(["resize"]);
    // Picking a theme in the settings dialog runs this feature again.
    expect(
      page.context.getSettingChangeEffects({ key: "themeMode" }),
    ).toContain("modernBackoffice");
  });

  it("sets no theme while the original style is kept", async () => {
    const page = await createPage({
      stored: { [SETTING]: false, themeMode: "dark" },
    });

    page.apply();

    expect(page.theme()).toBeUndefined();
  });

  it("styles the back office on environment builder hosts", async () => {
    const page = await createPage({
      url: "https://my-app.acceptance.bettyblocks.com/",
    });

    page.apply();

    expect(page.isStyled()).toBe(true);
  });

  it.each([
    ["the Next-gen IDE", "https://my-app.bettyblocks.com/app/actions/42"],
    ["other builder host pages", "https://my-app.bettyblocks.com/login"],
    ["the action playground", "https://my-app.betty.app/api/runtime/my-app"],
    ["runtime pages", "https://my-app.betty.app/"],
    ["My Betty Blocks", "https://my.acceptance.bettyblocks.com/"],
  ])("leaves %s alone", async (_name, url) => {
    const page = await createPage({ url });

    page.apply();
    // Runtime pages can define the Betty 5 page global too.
    page.initialize(backOfficeGlobals("my-app"));
    page.apply();

    expect(page.isStyled()).toBe(false);
    expect(page.styles.size).toBe(0);
    expect(page.resizeEvents).toEqual([]);
  });

  it("is applied in main.js before its first await", async () => {
    // main.js is the end of the userscript's async closure.
    const source = `(async function () {\n${await readFile("src/main.js", "utf8")}`;
    const program = parse(source, { ecmaVersion: "latest" });
    const children = (node: AnyNode): AnyNode[] =>
      Object.values(node)
        .flat()
        .filter((value): value is AnyNode => typeof value?.type === "string");
    const functions = new Set([
      "ArrowFunctionExpression",
      "FunctionDeclaration",
      "FunctionExpression",
    ]);
    let closure: BlockStatement | undefined;
    const findClosure = (node: AnyNode): void => {
      if (node.type === "FunctionExpression") closure ??= node.body;
      else for (const child of children(node)) findClosure(child);
    };
    findClosure(program);
    const awaits = (node: AnyNode): boolean =>
      node.type === "AwaitExpression" ||
      (!functions.has(node.type) && children(node).some(awaits));
    const statements = closure?.body ?? [];
    const restyle = statements.findIndex(
      (statement) =>
        source.slice(statement.start, statement.end) ===
        "applyBetty5ModernBackofficeSetting();",
    );

    expect(restyle).toBeGreaterThan(-1);
    expect(statements.findIndex(awaits)).toBeGreaterThan(restyle);
  });
});
