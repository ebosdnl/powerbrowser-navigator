import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

type FetchLike = (...args: unknown[]) => unknown;

async function setup() {
  const source = await readFile(
    "src/features/nextgen/log-downloader.js",
    "utf8",
  );
  const calls: unknown[][] = [];
  const nativeFetch: FetchLike = (...args) => {
    calls.push(args);
    return "response";
  };
  const pageWindow: { fetch: FetchLike } = { fetch: nativeFetch };
  const context = vm.createContext({ pageWindow });
  vm.runInContext(
    `let nextgenLogDownloaderOriginalFetch = null;
    let nextgenLogDownloaderPatchedFetch = null;
    let nextgenLogDownloaderCaptureActive = false;
    let capturedGroupedLogsFilter = null;
    const capturedGroupedLogsHeaders = {};
    ${source}
    globalThis.capture = captureNextgenLogGraphqlRequests;
    globalThis.release = releaseNextgenLogGraphqlCapture;
    globalThis.getFilter = () => capturedGroupedLogsFilter;`,
    context,
  );
  const groupedLogs = (filter: unknown) => [
    "https://app.bettyblocks.com/api/meta/graphql",
    {
      body: JSON.stringify({
        operationName: "groupedLogs",
        variables: { filter },
      }),
    },
  ];
  return { context, pageWindow, nativeFetch, calls, groupedLogs };
}

describe("log downloader fetch capture", () => {
  it("restores fetch when it still owns it", async () => {
    const { context, pageWindow, nativeFetch, groupedLogs } = await setup();
    context.capture();
    expect(pageWindow.fetch).not.toBe(nativeFetch);
    pageWindow.fetch(...groupedLogs({ level: "error" }));
    expect(context.getFilter()).toEqual({ level: "error" });
    context.release();
    expect(pageWindow.fetch).toBe(nativeFetch);
  });

  it("keeps a wrapped capture as a pass-through and never double-wraps", async () => {
    const { context, pageWindow, calls, groupedLogs } = await setup();
    context.capture();
    const inner = pageWindow.fetch;
    const outer: FetchLike = (...args) => inner(...args);
    pageWindow.fetch = outer;

    context.release();
    expect(pageWindow.fetch).toBe(outer);
    expect(pageWindow.fetch(...groupedLogs({ level: "info" }))).toBe(
      "response",
    );
    expect(calls).toHaveLength(1);
    expect(context.getFilter()).toBeNull();

    context.capture();
    expect(pageWindow.fetch).toBe(outer);
    pageWindow.fetch(...groupedLogs({ level: "warn" }));
    expect(calls).toHaveLength(2);
    expect(context.getFilter()).toEqual({ level: "warn" });
  });
});
