export interface NavigatorDestination {
  readonly id: string;
  readonly href: string;
}

export interface DockItem {
  readonly group: string;
  readonly visible: boolean;
}

export interface FamilyEntry<T> {
  readonly application: T;
  readonly depth: number;
}

export interface SandboxMenuRow<T> {
  readonly application: T;
  readonly depth: number;
  /** The application this row belongs to in the family, or null for a root. */
  readonly parent: T | null;
  /** True when the row is listed at the level of its parent instead of below it. */
  readonly liftedToParentLevel: boolean;
  /**
   * How many rows above this one its tree connector reaches: the row of the
   * application it is drawn under. 0 when the row has no connector.
   */
  readonly connectorSpan: number;
}

function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, "") || "/";
}

function continues(value: string, prefix: string): boolean {
  return value === prefix || value.startsWith(`${prefix}/`);
}

/**
 * Returns the destination that the current page belongs to, or null.
 *
 * A destination matches when its origin equals the page's and the page path
 * equals its path or continues it after a "/". The root path matches only
 * the root. A destination with a hash also needs the page hash to equal or
 * continue that hash. The most specific match wins; ties keep the order of
 * the candidates. Query strings are ignored.
 */
export function findCurrentNavigatorDestination(
  candidates: readonly NavigatorDestination[],
  currentHref: string,
): string | null {
  let page: URL;
  try {
    page = new URL(currentHref);
  } catch {
    return null;
  }
  const pagePath = normalizePath(page.pathname);
  let best: { id: string; score: number } | null = null;

  for (const candidate of candidates) {
    let target: URL;
    try {
      target = new URL(candidate.href);
    } catch {
      continue;
    }
    if (target.origin !== page.origin) continue;
    const targetPath = normalizePath(target.pathname);
    const pathMatches =
      targetPath === "/" ? pagePath === "/" : continues(pagePath, targetPath);
    const hashMatches = !target.hash || continues(page.hash, target.hash);
    if (!pathMatches || !hashMatches) continue;
    const score = targetPath.length + target.hash.length;
    if (!best || score > best.score) best = { id: candidate.id, score };
  }

  return best?.id ?? null;
}

/**
 * Returns the groups that start with a divider: every group with a visible
 * item, except the first such group. A divider therefore never sits next to
 * an empty group or at either edge of the dock.
 */
export function getDockDividerGroups(
  groupOrder: readonly string[],
  items: readonly DockItem[],
): string[] {
  return groupOrder
    .filter((group) =>
      items.some((item) => item.group === group && item.visible),
    )
    .slice(1);
}

interface FamilyNode<T> {
  application: T;
  parent: FamilyNode<T> | null;
  children: FamilyNode<T>[];
}

/**
 * Lays out the sandbox menu from an application family in display order,
 * where each entry's depth is one more than its parent's (the order that
 * sortApplicationFamily produces).
 *
 * Applications for which `liftToParentLevel` returns true are listed at the
 * level of the application they belong to, after that application's other
 * nested applications, and connect to the same row as it does.
 */
export function layoutSandboxMenu<T>(
  entries: readonly FamilyEntry<T>[],
  liftToParentLevel: (application: T) => boolean,
): SandboxMenuRow<T>[] {
  const roots: FamilyNode<T>[] = [];
  const lastAtDepth: FamilyNode<T>[] = [];

  for (const { application, depth } of entries) {
    const parent = depth > 0 ? (lastAtDepth[depth - 1] ?? null) : null;
    const node: FamilyNode<T> = { application, parent, children: [] };
    if (parent) parent.children.push(node);
    else roots.push(node);
    lastAtDepth[parent ? depth : 0] = node;
    lastAtDepth.length = (parent ? depth : 0) + 1;
  }

  const rows: SandboxMenuRow<T>[] = [];
  const emit = (
    node: FamilyNode<T>,
    depth: number,
    connectsTo: number,
    liftedToParentLevel: boolean,
  ): void => {
    const index = rows.length;
    rows.push({
      application: node.application,
      depth,
      parent: node.parent?.application ?? null,
      liftedToParentLevel,
      connectorSpan: connectsTo < 0 ? 0 : index - connectsTo,
    });
    const lifted = node.children.filter((child) =>
      liftToParentLevel(child.application),
    );
    for (const child of node.children) {
      if (!lifted.includes(child)) emit(child, depth + 1, index, false);
    }
    for (const child of lifted) emit(child, depth, connectsTo, true);
  };
  for (const root of roots) emit(root, 0, -1, false);

  return rows;
}
