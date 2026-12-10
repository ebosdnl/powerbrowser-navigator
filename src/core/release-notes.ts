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
  summary: "Two additions for Next-gen actions.",
  features: [
    {
      title: "Action-step updates",
      description:
        "Update outdated Next-gen action steps from the step drawer while preserving compatible options, variables and references.",
      tag: "Beta",
      icon: "arrowUp",
      settingKey: "nextgenDuplicateActionStep",
    },
    {
      title: "Always-visible function names",
      description:
        "Keep each step's underlying function name visible on the canvas without hovering.",
      tag: "New",
      icon: "eye",
      settingKey: "nextgenAlwaysShowActionName",
    },
  ],
  alsoInRelease: [],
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
