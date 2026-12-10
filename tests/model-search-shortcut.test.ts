import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { describe, expect, it } from "vitest";
import * as core from "../src/core/index.js";

async function setup(values: Map<string, unknown>) {
  const context = vm.createContext({
    ...core,
    SiteType: {},
    initializeNextgenLogDownloader: () => {},
    currentPowerBrowserContext: { identifier: "demo" },
    GM_getValue: (key: string, fallback: unknown) =>
      values.has(key) ? values.get(key) : fallback,
    GM_setValue: (key: string, value: unknown) => values.set(key, value),
  });
  for (const file of [
    "src/config/definitions.js",
    "src/features/betty5/settings.js",
    "src/features/navigation-tools.js",
  ]) {
    vm.runInContext(await readFile(file, "utf8"), context);
  }
  return context;
}

describe("Quick switcher+ shortcut", () => {
  it("uses the default when nothing is stored", async () => {
    const context = await setup(new Map());
    expect(context.getModelSearchShortcut()).toBe("Ctrl+Shift+K");
  });

  it("honours an application override over the global value", async () => {
    const context = await setup(
      new Map<string, unknown>([
        ["extraModelSearchShortcut", "Ctrl+Shift+L"],
        [
          "powerBrowserApplicationProfiles",
          { demo: { extraModelSearchShortcut: " Alt+K " } },
        ],
      ]),
    );
    expect(context.getModelSearchShortcut()).toBe("Alt+K");
  });
});
