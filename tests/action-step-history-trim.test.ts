import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { describe, expect, it, vi } from "vitest";

const HISTORY_KEY = "powerBrowserNextgenActionHistoryV1";

async function setup(undoDepth: number) {
  const source = await readFile(
    "src/features/nextgen/action-step-history.js",
    "utf8",
  );
  // The history reads its route through the playground's getCurrentActionId.
  const routeSource = await readFile(
    "src/features/nextgen/action-playground/context.js",
    "utf8",
  );
  const settings: Record<string, unknown> = {
    nextgenActionStepHistoryLength: 20,
  };
  const values = new Map<string, unknown>([
    [
      HISTORY_KEY,
      {
        "app.bettyblocks.com:action-1": {
          schemaVersion: 1,
          undo: Array.from({ length: undoDepth }, (_, index) => ({ index })),
          redo: [],
        },
      },
    ],
  ]);
  const setValue = vi.fn((key: string, value: unknown) =>
    values.set(key, value),
  );
  const context = vm.createContext({
    console: { info() {}, error() {} },
    structuredClone,
    location: {
      hostname: "app.bettyblocks.com",
      pathname: "/app/actions/action-1",
    },
    document: { querySelectorAll: () => [] },
    GM_addValueChangeListener() {},
    GM_getValue: (key: string, fallback: unknown) =>
      values.has(key) ? values.get(key) : fallback,
    GM_setValue: setValue,
    getSettingValue: (key: string) => settings[key],
  });
  vm.runInContext(
    `${routeSource}
    ${source}
    globalThis.trim = trimNextgenActionHistory;
    globalThis.getState = getNextgenActionHistoryState;`,
    context,
  );
  context.getState("action-1");
  return { context, settings, values, setValue };
}

describe("action-step history trimming", () => {
  it("does not rewrite storage when nothing exceeds the limit", async () => {
    const { context, setValue } = await setup(3);
    context.trim();
    context.trim();
    expect(setValue).not.toHaveBeenCalled();
  });

  it("persists the trimmed history when the limit is lowered", async () => {
    const { context, settings, values, setValue } = await setup(3);
    settings.nextgenActionStepHistoryLength = 2;
    context.trim();
    expect(setValue).toHaveBeenCalledTimes(1);
    const stored = values.get(HISTORY_KEY) as Record<
      string,
      { undo: Array<{ index: number }> }
    >;
    expect(stored["app.bettyblocks.com:action-1"].undo).toEqual([
      { index: 1 },
      { index: 2 },
    ]);
    context.trim();
    expect(setValue).toHaveBeenCalledTimes(1);
  });
});
