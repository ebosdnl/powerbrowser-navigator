export const RELEASE_NOTE_TAGS = ["New", "Beta", "Improved"] as const;

export type ReleaseNoteTag = (typeof RELEASE_NOTE_TAGS)[number];

export interface ReleaseNoteFeature {
  readonly title: string;
  readonly description: string;
  readonly tag: ReleaseNoteTag;
  /** A key of SvgIcons in src/config/definitions.js. */
  readonly icon: string;
  /** A setting key; the card then links to that setting. */
  readonly settingKey?: string;
}

export interface ReleaseNotes {
  /** One line under the What's new title. */
  readonly summary: string;
  readonly features: readonly ReleaseNoteFeature[];
  /** Smaller changes, listed under the feature cards. */
  readonly alsoInRelease: readonly string[];
}

/** The release notes that the What's new dialog shows after an update. */
export const RELEASE_NOTES: ReleaseNotes = {
  summary:
    "A runtime inspector, a redesigned Betty 5 back office and a repaired Next-gen action canvas.",
  features: [
    {
      title: "Runtime inspector",
      description:
        "On a runtime page, hold Alt and hover a component to see its options, parents and interactions, and the data on the page. Alt + click opens it in the page builder.",
      tag: "New",
      icon: "inspect",
      settingKey: "buttonRuntimeInspectHidden",
    },
    {
      title: "Betty 5 back office redesign",
      description:
        "The classic back office gets a modern look in the colours of your theme: a graphite menu, rounded sheets, and restyled lists and action diagrams.",
      tag: "New",
      icon: "backoffice",
      settingKey: "extraB5ModernBackoffice",
    },
    {
      title: "Duplicate and paste work again",
      description:
        "Duplicate and Paste no longer fail with a missing store on the Next-gen action canvas, and the canvas stays filled after a refresh.",
      tag: "Improved",
      icon: "copy",
      settingKey: "nextgenActionStepCopyPaste",
    },
    {
      title: "More exact undo",
      description:
        "Undo puts a deleted step back in its exact position, and a duplicate takes one undo instead of two.",
      tag: "Improved",
      icon: "arrowUp",
      settingKey: "nextgenActionStepHistory",
    },
  ],
  alsoInRelease: [
    "The navigator bar is more compact.",
    "The page builder's component sidebar opens on Components instead of Widgets.",
    "Shift + click selects a range of rows in Betty 5 grids in Firefox.",
    "Loading a saved version of an action can remove steps from the canvas instead of failing.",
    "The Betty theme shows the Betty Blocks gradient on the navigator bar and the side menus.",
    "The scope menu closes when you choose an option or press Escape.",
    "The delete message says that undo brings the step back when history is on.",
  ],
};

/**
 * Checks the shape of release notes and that their icons and settings exist.
 *
 * @returns One message per problem; empty when the notes are valid.
 */
export function validateReleaseNotes(
  notes: ReleaseNotes,
  known: { settingKeys: readonly string[]; iconNames: readonly string[] },
): string[] {
  const errors: string[] = [];
  if (!notes.summary.trim()) errors.push("Release notes need a summary.");
  if (!notes.features.length && !notes.alsoInRelease.length) {
    errors.push("Release notes need at least one feature or change.");
  }
  notes.features.forEach((feature, index) => {
    const name = feature.title || `Feature ${index + 1}`;
    if (!feature.title.trim() || !feature.description.trim()) {
      errors.push(`${name} needs a title and a description.`);
    }
    if (!(RELEASE_NOTE_TAGS as readonly string[]).includes(feature.tag)) {
      errors.push(`${name} has an unknown tag "${feature.tag}".`);
    }
    if (!known.iconNames.includes(feature.icon)) {
      errors.push(`${name} uses an unknown icon "${feature.icon}".`);
    }
    if (
      feature.settingKey !== undefined &&
      !known.settingKeys.includes(feature.settingKey)
    ) {
      errors.push(
        `${name} links to an unknown setting "${feature.settingKey}".`,
      );
    }
  });
  notes.alsoInRelease.forEach((change, index) => {
    if (!change.trim()) errors.push(`Change ${index + 1} is empty.`);
  });
  return errors;
}
