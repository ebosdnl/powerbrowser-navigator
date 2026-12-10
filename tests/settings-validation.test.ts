import { describe, expect, it } from "vitest";
import { validateSettingsDefinitions } from "../src/core/settings-validation.js";
import type { SettingDefinition, SettingsTab } from "../src/core/types.js";

const tab = (id: string, label: string): SettingsTab => ({
  id,
  label,
  icon: "<svg></svg>",
  description: `${label} settings.`,
});

describe("settings validation", () => {
  it("accepts a valid setting and rejects schema mistakes", () => {
    const tabs = [tab("general", "General")];
    const valid: SettingDefinition[] = [
      {
        key: "enabled",
        tab: "general",
        label: "Enabled",
        description: "Enable the feature.",
        type: "toggle",
        defaultValue: false,
      },
    ];
    expect(validateSettingsDefinitions(tabs, valid)).toEqual([]);
    expect(
      validateSettingsDefinitions(tabs, [
        ...valid,
        { ...valid[0], tab: "missing", defaultValue: "yes" },
      ]),
    ).toEqual(
      expect.arrayContaining([
        'Duplicate setting key "enabled".',
        'Setting "enabled" references unknown tab "missing".',
        'Toggle "enabled" must have a boolean default.',
      ]),
    );
  });

  it("validates bounded integer settings", () => {
    const tabs = [tab("nextgen", "Next-gen")];
    const numberSetting: SettingDefinition = {
      key: "historyLength",
      tab: "nextgen",
      label: "History length",
      description: "Maximum retained entries.",
      type: "number",
      defaultValue: 20,
      min: 1,
      max: 50,
    };
    expect(validateSettingsDefinitions(tabs, [numberSetting])).toEqual([]);
    expect(
      validateSettingsDefinitions(tabs, [
        { ...numberSetting, defaultValue: 50.5 },
      ]),
    ).toContain(
      'Number setting "historyLength" needs a default between its min and max.',
    );
  });

  it("validates choices and their defaults", () => {
    const tabs = [tab("settings", "Settings")];
    const choice: SettingDefinition = {
      key: "navigationStyle",
      tab: "settings",
      label: "Navigation style",
      description: "Choose a navigation style.",
      type: "choice",
      options: [
        { value: "default", label: "Default" },
        { value: "auto-hide", label: "Auto-hide" },
      ],
      defaultValue: "default",
    };
    expect(validateSettingsDefinitions(tabs, [choice])).toEqual([]);
    expect(
      validateSettingsDefinitions(tabs, [
        { ...choice, defaultValue: "missing" },
      ]),
    ).toContain(
      'Choice "navigationStyle" needs labelled options containing its default.',
    );
  });

  it("requires an icon and a description on every tab", () => {
    expect(
      validateSettingsDefinitions([{ id: "general", label: "General" }], []),
    ).toEqual(['Settings tab "general" needs an icon and a description.']);
  });
});
