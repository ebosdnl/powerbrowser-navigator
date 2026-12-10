import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { describe, expect, it } from "vitest";
import { QUICK_SWITCHER_RESULT_TYPES } from "../src/core/quick-switcher-preferences.js";
import {
  RELEASE_NOTES,
  type ReleaseNotes,
  validateReleaseNotes,
} from "../src/core/release-notes.js";

async function loadDefinitions() {
  const source = (await readFile("src/config/definitions.js", "utf8")).replace(
    /\binitializeNextgenLogDownloader\(\);\s*$/,
    "",
  );
  const context = vm.createContext({
    QUICK_SWITCHER_RESULT_TYPES,
    SiteType: { NEXTGEN: "nextgen", RUNTIME: "runtime" },
  });
  vm.runInContext(source, context);
  const [definitions, icons] = vm.runInContext(
    "[SettingsDefinitions, SvgIcons]",
    context,
  ) as [{ key: string }[], Record<string, string>];
  return {
    settingKeys: Array.from(definitions, ({ key }) => key),
    iconNames: Object.keys(icons),
  };
}

describe("release notes", () => {
  it("links the current notes to existing settings and icons", async () => {
    expect(
      validateReleaseNotes(RELEASE_NOTES, await loadDefinitions()),
    ).toEqual([]);
  });

  it("reports unknown tags, icons and settings and empty text", () => {
    const notes = {
      summary: " ",
      features: [
        {
          title: "Broken",
          description: "",
          tag: "Soon",
          icon: "missing",
          settingKey: "missingSetting",
        },
      ],
      alsoInRelease: [""],
    } as unknown as ReleaseNotes;

    expect(
      validateReleaseNotes(notes, {
        settingKeys: ["known"],
        iconNames: ["eye"],
      }),
    ).toEqual([
      "Release notes need a summary.",
      "Broken needs a title and a description.",
      'Broken has an unknown tag "Soon".',
      'Broken uses an unknown icon "missing".',
      'Broken links to an unknown setting "missingSetting".',
      "Change 1 is empty.",
    ]);
  });

  it("needs at least one feature or change", () => {
    expect(
      validateReleaseNotes(
        { summary: "Fixes.", features: [], alsoInRelease: [] },
        { settingKeys: [], iconNames: [] },
      ),
    ).toEqual(["Release notes need at least one feature or change."]);
    expect(
      validateReleaseNotes(
        { summary: "Fixes.", features: [], alsoInRelease: ["Faster search"] },
        { settingKeys: [], iconNames: [] },
      ),
    ).toEqual([]);
  });
});
