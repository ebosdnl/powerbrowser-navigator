import { describe, expect, it } from "vitest";
import {
  findCurrentNavigatorDestination,
  getDockDividerGroups,
  layoutSandboxMenu,
} from "../src/core/navigator-layout.js";

describe("current navigator destination", () => {
  const builder = "https://demo.bettyblocks.com";
  const candidates = [
    {
      id: "organizationButton",
      href: "https://my.bettyblocks.com/applications/demo",
    },
    { id: "homePageButton", href: "https://demo.betty.app/" },
    { id: "backOfficeButton", href: `${builder}/` },
    { id: "b5Models", href: `${builder}/#models` },
    { id: "monitoringButton", href: `${builder}/monitoring` },
    { id: "nextgenActionsButton", href: `${builder}/app/actions` },
    { id: "nextgenPagesButton", href: `${builder}/app/pages` },
    { id: "playgroundButton", href: "https://demo.betty.app/api/runtime/abc" },
  ];

  it("matches a destination and the pages below it", () => {
    expect(
      findCurrentNavigatorDestination(candidates, `${builder}/app/actions`),
    ).toBe("nextgenActionsButton");
    expect(
      findCurrentNavigatorDestination(
        candidates,
        `${builder}/app/actions/42?tab=steps`,
      ),
    ).toBe("nextgenActionsButton");
    expect(
      findCurrentNavigatorDestination(candidates, `${builder}/app/actions-old`),
    ).toBeNull();
  });

  it("prefers the most specific match and requires a destination hash", () => {
    expect(
      findCurrentNavigatorDestination(candidates, `${builder}/#models/12`),
    ).toBe("b5Models");
    expect(
      findCurrentNavigatorDestination(candidates, `${builder}/#actions`),
    ).toBe("backOfficeButton");
    expect(
      findCurrentNavigatorDestination(candidates, `${builder}/monitoring/`),
    ).toBe("monitoringButton");
  });

  it("matches a root destination only on the root page", () => {
    expect(
      findCurrentNavigatorDestination(candidates, "https://demo.betty.app/"),
    ).toBe("homePageButton");
    expect(
      findCurrentNavigatorDestination(
        candidates,
        "https://demo.betty.app/orders",
      ),
    ).toBeNull();
    expect(
      findCurrentNavigatorDestination(
        candidates,
        "https://demo.betty.app/api/runtime/abc",
      ),
    ).toBe("playgroundButton");
  });

  it("marks nothing for other origins and invalid URLs", () => {
    expect(
      findCurrentNavigatorDestination(
        candidates,
        "https://other.bettyblocks.com/app/actions",
      ),
    ).toBeNull();
    expect(findCurrentNavigatorDestination(candidates, "not a url")).toBeNull();
    expect(
      findCurrentNavigatorDestination(
        [{ id: "broken", href: "::" }],
        `${builder}/`,
      ),
    ).toBeNull();
  });
});

describe("dock dividers", () => {
  const order = ["context", "destinations", "tools"];
  const item = (group: string, visible = true) => ({ group, visible });

  it("separates every pair of neighbouring visible groups", () => {
    expect(
      getDockDividerGroups(order, [
        item("context"),
        item("destinations"),
        item("tools"),
      ]),
    ).toEqual(["destinations", "tools"]);
  });

  it("never places a divider next to an empty group or at an edge", () => {
    expect(
      getDockDividerGroups(order, [
        item("context"),
        item("destinations", false),
        item("tools"),
      ]),
    ).toEqual(["tools"]);
    expect(
      getDockDividerGroups(order, [
        item("context", false),
        item("destinations"),
        item("tools"),
      ]),
    ).toEqual(["tools"]);
    expect(
      getDockDividerGroups(order, [item("context"), item("tools", false)]),
    ).toEqual([]);
    expect(getDockDividerGroups(order, [])).toEqual([]);
  });
});

describe("sandbox menu layout", () => {
  interface App {
    name: string;
    isBranch?: boolean;
  }
  const app = (name: string, isBranch = false): App => ({ name, isBranch });
  const production = app("prod");
  const acceptance = app("acc");
  const test = app("test");
  const dev = app("dev");
  const branch = app("feature", true);
  const training = app("training");
  const family = [
    { application: production, depth: 0 },
    { application: acceptance, depth: 1 },
    { application: test, depth: 2 },
    { application: branch, depth: 3 },
    { application: dev, depth: 3 },
    { application: training, depth: 1 },
  ];
  const summarize = (rows: ReturnType<typeof layoutSandboxMenu<App>>) =>
    rows.map((row) => [
      row.application.name,
      row.depth,
      row.parent?.name ?? null,
      row.liftedToParentLevel,
      row.connectorSpan,
    ]);

  it("nests a four-deep chain and connects each row to its parent row", () => {
    expect(summarize(layoutSandboxMenu(family, () => false))).toEqual([
      ["prod", 0, null, false, 0],
      ["acc", 1, "prod", false, 1],
      ["test", 2, "acc", false, 1],
      ["feature", 3, "test", false, 1],
      ["dev", 3, "test", false, 2],
      ["training", 1, "prod", false, 5],
    ]);
  });

  it("lifts branches to their parent's level after its nested sandboxes", () => {
    const devBranch = app("login", true);
    const rows = layoutSandboxMenu(
      [
        ...family.slice(0, 3),
        { application: dev, depth: 3 },
        { application: devBranch, depth: 4 },
        { application: app("dev-child"), depth: 4 },
        { application: training, depth: 1 },
      ],
      (application) => Boolean(application.isBranch),
    );
    expect(summarize(rows)).toEqual([
      ["prod", 0, null, false, 0],
      ["acc", 1, "prod", false, 1],
      ["test", 2, "acc", false, 1],
      ["dev", 3, "test", false, 1],
      ["dev-child", 4, "dev", false, 1],
      ["login", 3, "dev", true, 3],
      ["training", 1, "prod", false, 6],
    ]);
  });

  it("keeps a lifted branch of a root at the root level without a connector", () => {
    const rows = layoutSandboxMenu(
      [
        { application: production, depth: 0 },
        { application: branch, depth: 1 },
        { application: acceptance, depth: 1 },
      ],
      (application) => Boolean(application.isBranch),
    );
    expect(summarize(rows)).toEqual([
      ["prod", 0, null, false, 0],
      ["acc", 1, "prod", false, 1],
      ["feature", 0, "prod", true, 0],
    ]);
  });

  it("keeps several roots and their subtrees in order", () => {
    const rows = layoutSandboxMenu(
      [
        { application: production, depth: 0 },
        { application: acceptance, depth: 1 },
        { application: training, depth: 0 },
        { application: test, depth: 1 },
      ],
      () => false,
    );
    expect(summarize(rows)).toEqual([
      ["prod", 0, null, false, 0],
      ["acc", 1, "prod", false, 1],
      ["training", 0, null, false, 0],
      ["test", 1, "training", false, 1],
    ]);
  });
});
