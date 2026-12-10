import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

async function setup() {
  const source = await readFile(
    "src/features/betty5/password-revealer.js",
    "utf8",
  );
  const frames: Array<() => void> = [];
  const observers: Array<() => void> = [];
  let queries = 0;
  class FakeMutationObserver {
    constructor(callback: () => void) {
      observers.push(callback);
    }
    observe() {}
    disconnect() {}
  }
  const context = vm.createContext({
    pageWindow: {
      Betty: {
        Cache: {
          configurations: {
            models: [{ attributes: { id: "1", settings: { password: "s" } } }],
          },
        },
      },
    },
    location: { hash: "", pathname: "/configurations/1" },
    document: {
      URL: "https://demo.betty.app/configurations/1",
      querySelectorAll: () => {
        queries += 1;
        return [];
      },
    },
    window: {
      requestAnimationFrame: (callback: () => void) => frames.push(callback),
    },
    MutationObserver: FakeMutationObserver,
    SiteType: { BETTY5: "betty5" },
    currentPowerBrowserContext: { siteType: "betty5" },
    getSettingValue: () => true,
    setTimeout,
    clearTimeout,
  });
  vm.runInContext(
    `let betty5PasswordObserver = null;
    let betty5PasswordRetry = null;
    ${source}
    globalThis.apply = applyBetty5PasswordRevealer;
    globalThis.stop = () => {
      betty5PasswordObserver?.disconnect();
      betty5PasswordObserver = null;
    };`,
    context,
  );
  return {
    context,
    frames,
    observers,
    queries: () => queries,
  };
}

describe("Betty 5 password revealer", () => {
  it("runs one reveal pass per animation frame for many mutations", async () => {
    const { context, frames, observers, queries } = await setup();
    context.apply();
    const afterInitialPass = queries();
    observers[0]();
    observers[0]();
    observers[0]();
    expect(queries()).toBe(afterInitialPass);
    expect(frames).toHaveLength(1);
    frames.shift()?.();
    expect(queries()).toBe(afterInitialPass + 2);
    observers[0]();
    expect(frames).toHaveLength(1);
  });

  it("skips a pending pass once the observer has been stopped", async () => {
    const { context, frames, observers, queries } = await setup();
    context.apply();
    observers[0]();
    context.stop();
    const beforeFrame = queries();
    frames.shift()?.();
    expect(queries()).toBe(beforeFrame);
  });
});
