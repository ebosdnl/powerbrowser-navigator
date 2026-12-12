import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { describe, expect, it, vi } from "vitest";

const BRIDGE_KEY = "__TEST_RUNTIME_BRIDGE__";
const ACTION_ID = "action-1";

type Position = {
  id: string;
  index: number;
  parentId?: string | null;
  actionStepPathId?: string | null;
};

type Request = (
  operationName: string,
  query?: string,
  variables?: unknown,
) => Promise<unknown>;

type Store = {
  getState: () => { action: { action: Record<string, unknown> | null } };
  dispatch: ReturnType<typeof vi.fn>;
};

function createStore(action: Record<string, unknown> | null): Store {
  let state = { action: { action } };
  return {
    getState: () => state,
    dispatch: vi.fn((message: { payload: Record<string, unknown> }) => {
      state = { action: { action: message.payload } };
    }),
  };
}

/** A canvas element as React leaves it: its fiber leads up to the provider. */
function createCanvasElement(store: Store | null) {
  const provider = { memoizedProps: { store }, return: null };
  const context = { memoizedProps: { value: { store } }, return: provider };
  const inner = { memoizedProps: { className: "react-flow" }, return: context };
  return { __reactFiber$test: inner, __reactProps$test: {} };
}

async function setup({
  liveStore = null as Store | null,
  bridgeStores = [] as Store[],
  renderedStepIds = [] as string[],
  request = vi.fn<Request>(async () => ({})),
  settings = { nextgenActionStepHistory: true } as Record<string, unknown>,
} = {}) {
  const [routeSource, toolsSource, historySource] = await Promise.all([
    readFile("src/features/nextgen/action-playground/context.js", "utf8"),
    readFile("src/features/nextgen/duplicate-action-step.js", "utf8"),
    readFile("src/features/nextgen/action-step-history.js", "utf8"),
  ]);
  const bridge = {
    apolloClients: [],
    reduxStores: bridgeStores,
    actionMutationHooks: [],
    graphqlResponseHooks: [],
    suppressActionHistory: 0,
  };
  const values = new Map<string, unknown>();
  const canvas = liveStore ? createCanvasElement(liveStore) : null;
  const context = vm.createContext({
    console: { info() {}, warn() {}, error() {}, debug() {} },
    structuredClone,
    location: {
      hostname: "app.bettyblocks.com",
      pathname: `/app/actions/${ACTION_ID}`,
    },
    document: {
      querySelectorAll: () => [],
      querySelector: (selector: string) =>
        renderedStepIds.some((id) => selector.includes(`data-id="${id}"`))
          ? {}
          : null,
    },
    pageWindow: {
      [BRIDGE_KEY]: bridge,
      document: {
        querySelector: (selector: string) =>
          selector === ".react-flow" ? canvas : null,
      },
    },
    NEXTGEN_RUNTIME_BRIDGE_KEY: BRIDGE_KEY,
    MutationObserver: class {
      observe() {}
      disconnect() {}
    },
    setTimeout: (callback: () => void) => {
      callback();
      return 0;
    },
    clearTimeout() {},
    GM_addValueChangeListener() {},
    GM_getValue: (key: string, fallback: unknown) =>
      values.has(key) ? values.get(key) : fallback,
    GM_setValue: (key: string, value: unknown) => values.set(key, value),
    getSettingValue: (key: string) => settings[key],
    requestNextgenActionStepGraphql: request,
  });
  vm.runInContext(
    `${routeSource}
    ${toolsSource}
    ${historySource}
    globalThis.tools = {
      getStore: getNextgenActionReduxStore,
      merge: mergeNextgenActionCanvasState,
      refresh: refreshNextgenActionCanvas,
      gapMoves: getNextgenActionStepGapMoves,
      deleteStep: deleteNextgenActionStepById,
      restorePlacement: getNextgenHistoryRestorePlacement,
      recordCreation: recordNextgenActionStepCreation,
      historyState: getNextgenActionHistoryState,
    };`,
    context,
  );
  // The history's buttons and dialog are outside these tests.
  context.updateNextgenActionHistoryControls = () => {};
  context.renderNextgenActionHistoryDialog = () => {};
  return { context, tools: context.tools, bridge, request };
}

const step = (id: string, index: number, extra: Partial<Position> = {}) => ({
  id,
  index,
  parentId: null,
  actionStepPathId: null,
  ...extra,
});

describe("finding the action-canvas store", () => {
  it("finds the store on the page when the bridge collected none", async () => {
    const live = createStore({ id: ACTION_ID, actionSteps: [] });
    const { tools, bridge } = await setup({ liveStore: live });

    expect(tools.getStore(bridge, ACTION_ID)).toBe(live);
    expect(bridge.reduxStores).toContain(live);
  });

  it("prefers the store on the page to one the bridge collected earlier", async () => {
    const stale = createStore({ id: ACTION_ID, actionSteps: [] });
    const live = createStore({ id: ACTION_ID, actionSteps: [] });
    const { tools, bridge } = await setup({
      liveStore: live,
      bridgeStores: [stale],
    });

    expect(tools.getStore(bridge, ACTION_ID)).toBe(live);
  });

  it("falls back to the bridge when the canvas is not on the page", async () => {
    const collected = createStore({ id: ACTION_ID, actionSteps: [] });
    const { tools, bridge } = await setup({ bridgeStores: [collected] });

    expect(tools.getStore(bridge, ACTION_ID)).toBe(collected);
    expect(tools.getStore(bridge, "another-action")).toBeNull();
  });

  it("returns no store for an action that the canvas does not show", async () => {
    const live = createStore({ id: "another-action", actionSteps: [] });
    const { tools, bridge } = await setup({ liveStore: live });

    expect(tools.getStore(bridge, ACTION_ID)).toBeNull();
  });
});

describe("refreshing the action canvas", () => {
  it("keeps the fields of the canvas state that the Action query leaves out", async () => {
    const { tools } = await setup();
    const previous = {
      id: ACTION_ID,
      __typename: "Action",
      agent: false,
      triggers: [{ id: "trigger-1" }],
      options: {
        __typename: "ActionOptions",
        status: null,
        debugLogging: false,
      },
      folder: null,
      actionSteps: [step("a", 1)],
    };
    const refreshed = {
      id: ACTION_ID,
      options: { debugLogging: true },
      folder: null,
      actionSteps: [step("a", 1), step("b", 2)],
    };

    expect(tools.merge(previous, refreshed)).toEqual({
      id: ACTION_ID,
      __typename: "Action",
      agent: false,
      triggers: [{ id: "trigger-1" }],
      options: {
        __typename: "ActionOptions",
        status: null,
        debugLogging: true,
      },
      folder: null,
      actionSteps: [step("a", 1), step("b", 2)],
    });
  });

  it("does not mix in the state of another action", async () => {
    const { tools } = await setup();
    const refreshed = { id: ACTION_ID, actionSteps: [] };

    expect(tools.merge({ id: "other", triggers: [] }, refreshed)).toBe(
      refreshed,
    );
    expect(tools.merge(null, refreshed)).toBe(refreshed);
  });

  it("writes the merged action to the store after a step was added", async () => {
    const live = createStore({
      id: ACTION_ID,
      triggers: [{ id: "trigger-1" }],
      actionSteps: [step("a", 1)],
    });
    const request = vi.fn<Request>(async () => ({
      action: { id: ACTION_ID, actionSteps: [step("a", 1), step("b", 2)] },
    }));
    const { tools } = await setup({
      liveStore: live,
      renderedStepIds: ["b"],
      request,
    });

    await tools.refresh(ACTION_ID, "b", "added", false);

    expect(live.dispatch).toHaveBeenCalledTimes(1);
    expect(live.dispatch.mock.calls[0][0]).toEqual({
      type: "action/setAction",
      payload: {
        id: ACTION_ID,
        triggers: [{ id: "trigger-1" }],
        actionSteps: [step("a", 1), step("b", 2)],
      },
    });
  });

  it("still refuses an added step when a step of the canvas went missing", async () => {
    const live = createStore({
      id: ACTION_ID,
      actionSteps: [step("a", 1), step("gone", 2)],
    });
    const request = vi.fn<Request>(async () => ({
      action: { id: ACTION_ID, actionSteps: [step("a", 1), step("b", 2)] },
    }));
    const { tools } = await setup({
      liveStore: live,
      renderedStepIds: ["b"],
      request,
    });

    await expect(tools.refresh(ACTION_ID, "b", "added", false)).rejects.toThrow(
      "omitted 1 existing canvas step",
    );
    expect(live.dispatch).not.toHaveBeenCalled();
  });

  it("leaves the canvas alone when it moved to another action meanwhile", async () => {
    let action: Record<string, unknown> = {
      id: ACTION_ID,
      actionSteps: [step("a", 1)],
    };
    const live: Store = {
      getState: () => ({ action: { action } }),
      dispatch: vi.fn(),
    };
    const request = vi.fn<Request>(async () => {
      action = { id: "another-action", actionSteps: [] };
      return {
        action: { id: ACTION_ID, actionSteps: [step("a", 1), step("b", 2)] },
      };
    });
    const { tools } = await setup({
      liveStore: live,
      renderedStepIds: ["b"],
      request,
    });

    await expect(tools.refresh(ACTION_ID, "b", "added", false)).rejects.toThrow(
      "another action",
    );
    expect(live.dispatch).not.toHaveBeenCalled();
  });

  it("accepts steps that went when the canvas was replaced", async () => {
    const live = createStore({
      id: ACTION_ID,
      actionSteps: [step("a", 1), step("gone", 2)],
    });
    const request = vi.fn<Request>(async () => ({
      action: { id: ACTION_ID, actionSteps: [step("a", 1)] },
    }));
    const { tools } = await setup({
      liveStore: live,
      renderedStepIds: ["a"],
      request,
    });

    await tools.refresh(ACTION_ID, "a", "replaced", false);

    expect(live.dispatch.mock.calls[0][0].payload.actionSteps).toEqual([
      step("a", 1),
    ]);
  });

  it("refuses a replaced canvas that lacks the step it should hold", async () => {
    const live = createStore({ id: ACTION_ID, actionSteps: [step("a", 1)] });
    const request = vi.fn<Request>(async () => ({
      action: { id: ACTION_ID, actionSteps: [step("other", 1)] },
    }));
    const { tools } = await setup({ liveStore: live, request });

    await expect(
      tools.refresh(ACTION_ID, "a", "replaced", false),
    ).rejects.toThrow("did not return the restored step");
  });
});

describe("deleting an action step", () => {
  it("moves only the siblings after the deleted step one index down", async () => {
    const { tools } = await setup();
    const positions = [
      step("a", 1),
      step("b", 2),
      step("c", 3),
      step("d", 5),
      step("child", 3, { parentId: "b" }),
      step("in-path", 4, { actionStepPathId: "path-1" }),
    ];

    expect(tools.gapMoves(positions, "b")).toEqual([
      step("c", 2),
      step("d", 4),
    ]);
    expect(tools.gapMoves(positions, "d")).toEqual([]);
    expect(tools.gapMoves(positions, "unknown")).toEqual([]);
  });

  it("keeps to the path of a step that sits in one", async () => {
    const { tools } = await setup();
    const inPath = { actionStepPathId: "path-1" };
    const positions = [
      step("root", 2),
      step("first", 1, inPath),
      step("second", 2, inPath),
      step("elsewhere", 2, { actionStepPathId: "path-2" }),
    ];

    expect(tools.gapMoves(positions, "first")).toEqual([
      step("second", 1, inPath),
    ]);
  });

  it("deletes the step and then closes the gap among its siblings", async () => {
    const request = vi.fn<Request>(async (operationName) =>
      operationName === "PowerBrowserEmptyActionStepPlacement"
        ? {
            action: { actionSteps: [step("a", 1), step("b", 2), step("c", 3)] },
          }
        : {},
    );
    const { tools } = await setup({ request });

    await tools.deleteStep("b", ACTION_ID);

    expect(request.mock.calls.map((call) => call[0])).toEqual([
      "PowerBrowserEmptyActionStepPlacement",
      "DeleteActionStep",
      "PowerBrowserCloseActionStepGap",
    ]);
    expect(request.mock.calls[1][2]).toEqual({
      deleteActionStepInput: { id: "b" },
      moveActionStepsInput: [],
    });
    expect(request.mock.calls[2][2]).toEqual({ input: [step("c", 2)] });
  });

  it("only deletes when no action is given or no sibling follows", async () => {
    const request = vi.fn<Request>(async (operationName) =>
      operationName === "PowerBrowserEmptyActionStepPlacement"
        ? { action: { actionSteps: [step("a", 1), step("b", 2)] } }
        : {},
    );
    const { tools } = await setup({ request });

    await tools.deleteStep("a");
    expect(request.mock.calls.map((call) => call[0])).toEqual([
      "DeleteActionStep",
    ]);

    request.mockClear();
    await tools.deleteStep("b", ACTION_ID);
    expect(request.mock.calls.map((call) => call[0])).toEqual([
      "PowerBrowserEmptyActionStepPlacement",
      "DeleteActionStep",
    ]);
  });

  it("still deletes when the indexes cannot be read or closed up", async () => {
    const request = vi.fn<Request>(async (operationName) => {
      if (operationName === "DeleteActionStep") return { deleted: true };
      if (operationName === "PowerBrowserEmptyActionStepPlacement") {
        return { action: { actionSteps: [step("a", 1), step("b", 2)] } };
      }
      throw new Error("moveActionSteps failed");
    });
    const { tools } = await setup({ request });

    await expect(tools.deleteStep("a", ACTION_ID)).resolves.toEqual({
      deleted: true,
    });

    const failingRead = vi.fn<Request>(async (operationName) => {
      if (operationName === "DeleteActionStep") return { deleted: true };
      throw new Error("query failed");
    });
    const second = await setup({ request: failingRead });
    await expect(second.tools.deleteStep("a", ACTION_ID)).resolves.toEqual({
      deleted: true,
    });
    expect(failingRead.mock.calls.map((call) => call[0])).toEqual([
      "PowerBrowserEmptyActionStepPlacement",
      "DeleteActionStep",
    ]);
  });

  it("does not let a failed delete pass", async () => {
    const request = vi.fn<Request>(async (operationName) => {
      if (operationName === "DeleteActionStep") throw new Error("denied");
      return { action: { actionSteps: [step("a", 1), step("b", 2)] } };
    });
    const { tools } = await setup({ request });

    await expect(tools.deleteStep("a", ACTION_ID)).rejects.toThrow("denied");
    expect(request.mock.calls.map((call) => call[0])).toEqual([
      "PowerBrowserEmptyActionStepPlacement",
      "DeleteActionStep",
    ]);
  });
});

describe("putting a step back from the history", () => {
  const ids = (moves: Position[]) => moves.map((move) => move.id);

  it("puts the step back where it was after the gap was closed", async () => {
    const { tools } = await setup();
    // "b" had index 2; deleting it moved "c" and "d" one index down.
    const siblings = [step("a", 1), step("c", 2), step("d", 3)];

    const moves = tools.restorePlacement(siblings, step("b", 2));

    expect(ids(moves)).toEqual(["a", "b", "c", "d"]);
    expect(moves.map((move: Position) => move.index)).toEqual([1, 2, 3, 4]);
  });

  it("puts the step back in order when the indexes have a gap", async () => {
    const { tools } = await setup();
    // An earlier delete left a gap at 2, then "d" (index 4) was deleted
    // without closing up.
    const siblings = [step("a", 1), step("c", 3), step("e", 5)];

    expect(ids(tools.restorePlacement(siblings, step("d", 4)))).toEqual([
      "a",
      "c",
      "d",
      "e",
    ]);
  });

  it("appends a step whose index is past every sibling", async () => {
    const { tools } = await setup();
    const siblings = [step("a", 1), step("b", 2)];

    expect(ids(tools.restorePlacement(siblings, step("z", 12)))).toEqual([
      "a",
      "b",
      "z",
    ]);
    expect(ids(tools.restorePlacement([], step("only", 3)))).toEqual(["only"]);
  });

  it("leaves steps of another parent or path alone", async () => {
    const { tools } = await setup();
    const siblings = [
      step("a", 1),
      step("child", 1, { parentId: "a" }),
      step("in-path", 1, { actionStepPathId: "path-1" }),
    ];

    expect(ids(tools.restorePlacement(siblings, step("b", 1)))).toEqual([
      "b",
      "a",
    ]);
  });
});

describe("recording a step that took several mutations", () => {
  it("adds one create entry that holds the finished step", async () => {
    const { context, tools } = await setup();
    const snapshot = {
      actionStep: { id: "copy", label: "Copy" },
      position: step("copy", 2),
    };
    context.captureNextgenActionStepSnapshot = vi.fn(async () => snapshot);
    const state = tools.historyState(ACTION_ID);
    state.redo.push({ stepId: "older" });

    await tools.recordCreation(
      ACTION_ID,
      "copy",
      "PowerBrowserCreateDuplicateActionStep",
    );

    expect(state.undo).toHaveLength(1);
    expect(state.undo[0]).toMatchObject({
      actionId: ACTION_ID,
      stepId: "copy",
      mutationType: "create",
      operationName: "PowerBrowserCreateDuplicateActionStep",
      before: [],
      after: [snapshot],
    });
    expect(state.redo).toEqual([]);
  });

  it("records nothing when the history is off or busy, or the step is gone", async () => {
    const off = await setup({ settings: { nextgenActionStepHistory: false } });
    off.context.captureNextgenActionStepSnapshot = vi.fn(async () => ({}));
    await off.tools.recordCreation(ACTION_ID, "copy", "Operation");
    expect(off.context.captureNextgenActionStepSnapshot).not.toHaveBeenCalled();

    const busy = await setup();
    busy.context.captureNextgenActionStepSnapshot = vi.fn(async () => ({}));
    busy.tools.historyState(ACTION_ID).busy = true;
    await busy.tools.recordCreation(ACTION_ID, "copy", "Operation");
    expect(busy.tools.historyState(ACTION_ID).undo).toEqual([]);

    const gone = await setup();
    gone.context.captureNextgenActionStepSnapshot = vi.fn(async () => null);
    await gone.tools.recordCreation(ACTION_ID, "copy", "Operation");
    expect(gone.tools.historyState(ACTION_ID).undo).toEqual([]);
  });
});
