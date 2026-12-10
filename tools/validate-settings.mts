import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { QUICK_SWITCHER_RESULT_TYPES } from "../src/core/quick-switcher-preferences.js";
import {
  RELEASE_NOTES,
  validateReleaseNotes,
} from "../src/core/release-notes.js";
import { validateSettingsDefinitions } from "../src/core/settings-validation.js";
import type { SettingDefinition, SettingsTab } from "../src/core/types.js";

const source = (await readFile("src/config/definitions.js", "utf8")).replace(
  /\binitializeNextgenLogDownloader\(\);\s*$/,
  "",
);
const context = vm.createContext({
  QUICK_SWITCHER_RESULT_TYPES,
  SiteType: Object.freeze({
    RUNTIME: "runtime",
    NEXTGEN: "nextgen",
    BETTY5: "betty5",
    PLAYGROUND: "playground",
    UNKNOWN: "unknown",
  }),
});
vm.runInContext(source, context, {
  filename: "src/config/definitions.js",
});
const [tabs, definitions, icons] = vm.runInContext(
  "[SettingsTabs, SettingsDefinitions, SvgIcons]",
  context,
) as [SettingsTab[], SettingDefinition[], Record<string, string>];
const errors = [
  ...validateSettingsDefinitions(
    Array.from(tabs, (tab) => ({ ...tab })),
    Array.from(definitions, (definition) => ({ ...definition })),
  ),
  ...validateReleaseNotes(RELEASE_NOTES, {
    settingKeys: Array.from(definitions, ({ key }) => key),
    iconNames: Object.keys(icons),
  }).map((error) => `Release notes: ${error}`),
];

if (errors.length) {
  throw new Error(`Invalid settings configuration:\n- ${errors.join("\n- ")}`);
}

console.log(
  `Validated ${definitions.length} settings across ${tabs.length} tabs.`,
);
