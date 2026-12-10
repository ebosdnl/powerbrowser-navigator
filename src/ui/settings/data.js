  /**
   * Deletes every stored setting override and reapplies current defaults.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function resetAllPowerBrowserSettings(navigator) {
    if (
      !window.confirm(
        "Reset all Power Browser settings to their defaults?",
      )
    ) {
      return;
    }

    SettingsDefinitions.forEach((definition) => {
      GM_deleteValue(definition.key);
    });
    GM_deleteValue("powerBrowserApplicationProfiles");
    GM_deleteValue("powerBrowserApplicationProfileNames");
    GM_deleteValue(POWER_BROWSER_NAVIGATION_HIDDEN_KEY);
    applyEffectiveSettings(navigator);
    applyPersistentNavigatorVisibility(navigator, false);
    renderSettingsTab(navigator);
  }

  /**
   * Returns a portable snapshot of every Power Browser setting.
   *
   * @returns {object}
   */
  function createPowerBrowserSettingsExport() {
    return {
      format: "power-browser-settings",
      formatVersion: 1,
      exportedAt: new Date().toISOString(),
      scriptVersion:
        globalThis.GM_info?.script?.version || null,
      settings: Object.fromEntries(
        SettingsDefinitions.map((definition) => [
          definition.key,
          getGlobalSettingValue(definition.key),
        ]),
      ),
      applicationProfiles: GM_getValue(
        "powerBrowserApplicationProfiles",
        {},
      ),
      applicationProfileNames: GM_getValue(
        "powerBrowserApplicationProfileNames",
        {},
      ),
    };
  }

  /**
   * Downloads text using a temporary object URL.
   *
   * @param {string} filename
   * @param {string} text
   * @param {string} mimeType
   * @returns {void}
   */
  function downloadPowerBrowserTextFile(
    filename,
    text,
    mimeType,
  ) {
    const blob = new Blob([text], { type: mimeType });
    const objectUrl = URL.createObjectURL(blob);
    const link = el("a", { href: objectUrl, download: filename });
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
  }

  function isValidImportedSettingValue(definition, value) {
    return (
      (definition.type === "toggle" &&
        typeof value === "boolean") ||
      (definition.type === "shortcut" &&
        typeof value === "string") ||
      (definition.type === "theme" &&
        ["light", "dark", "betty"].includes(value)) ||
      (definition.type === "size" &&
        SETTINGS_SIZE_VALUES.includes(value)) ||
      (definition.type === "choice" &&
        definition.options.some((option) => option.value === value)) ||
      (definition.type === "number" &&
        typeof value === "number" &&
        Number.isFinite(value) &&
        Number.isInteger(value) &&
        value >= Number(definition.min) &&
        value <= Number(definition.max)) ||
      (definition.type === "sortable-list" &&
        isQuickSwitcherResultPreferences(value))
    );
  }

  /**
   * Keeps the known settings of an imported object and counts unknown keys.
   * Throws on the first known setting with an invalid value.
   *
   * @param {object} settings
   * @returns {{entries: Array<[string, unknown]>, ignored: number}}
   */
  function validateImportedSettings(settings) {
    let ignored = 0;
    const entries = Object.entries(settings).filter(([key, value]) => {
      const definition = getSettingDefinition(key);
      if (!definition) {
        ignored += 1;
        return false;
      }
      if (!isValidImportedSettingValue(definition, value)) {
        throw new Error(
          `Setting “${definition.label}” has an invalid value.`,
        );
      }
      return true;
    });
    return { entries, ignored };
  }

  /**
   * Stores the display name of an application profile, or removes it when
   * the name is empty.
   *
   * @param {string} identifier
   * @param {string} name
   * @returns {void}
   */
  function setApplicationProfileName(identifier, name) {
    const names = {
      ...GM_getValue("powerBrowserApplicationProfileNames", {}),
    };
    if (name) {
      names[identifier] = name;
    } else {
      delete names[identifier];
    }
    GM_setValue("powerBrowserApplicationProfileNames", names);
  }

  /**
   * Validates and applies an imported settings document.
   *
   * @param {unknown} payload
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {{applied: number, ignored: number}}
   */
  function importPowerBrowserSettings(payload, navigator) {
    if (!payload || typeof payload !== "object") {
      throw new Error("The imported file must contain a JSON object.");
    }

    if (payload.format === "power-browser-application-profile") {
      if (
        typeof payload.identifier !== "string" ||
        !payload.identifier ||
        !payload.settings ||
        typeof payload.settings !== "object" ||
        Array.isArray(payload.settings)
      ) {
        throw new Error("This application profile is invalid.");
      }
      const { entries, ignored } = validateImportedSettings(
        payload.settings,
      );
      if (!entries.length) {
        throw new Error(
          "The application profile contains no recognized settings.",
        );
      }
      GM_setValue("powerBrowserApplicationProfiles", {
        ...getApplicationProfiles(),
        [payload.identifier]: Object.fromEntries(entries),
      });
      if (typeof payload.name === "string" && payload.name.trim()) {
        setApplicationProfileName(payload.identifier, payload.name.trim());
      }
      applyEffectiveSettings(navigator);
      return {
        applied: entries.length,
        ignored,
      };
    }

    if (payload.format && payload.format !== "power-browser-settings") {
      throw new Error("This is not a Power Browser settings export.");
    }

    const importedSettings =
      payload.settings &&
      typeof payload.settings === "object" &&
      !Array.isArray(payload.settings)
        ? payload.settings
        : payload;
    const validated = validateImportedSettings(importedSettings);
    const validatedSettings = validated.entries;
    let { ignored } = validated;

    if (!validatedSettings.length) {
      throw new Error(
        "The imported file contains no recognized settings.",
      );
    }

    let validatedProfiles;
    if (Object.hasOwn(payload, "applicationProfiles")) {
      const profiles = payload.applicationProfiles;
      if (!profiles || typeof profiles !== "object" || Array.isArray(profiles)) {
        throw new Error("The application profiles must contain a JSON object.");
      }
      validatedProfiles = Object.fromEntries(
        Object.entries(profiles).map(([identifier, settings]) => {
          if (!identifier || !settings || typeof settings !== "object" || Array.isArray(settings)) {
            throw new Error("This application profile is invalid.");
          }
          const profile = validateImportedSettings(settings);
          ignored += profile.ignored;
          return [identifier, Object.fromEntries(profile.entries)];
        }),
      );
    }

    // A full backup contains global values, regardless of the editor's scope.
    // Validate every profile before writing or applying any imported settings.
    validatedSettings.forEach(([key, value]) => {
      GM_setValue(key, value);
    });
    if (validatedProfiles !== undefined) {
      GM_setValue(
        "powerBrowserApplicationProfiles",
        validatedProfiles,
      );
    }
    if (
      payload.applicationProfileNames &&
      typeof payload.applicationProfileNames === "object" &&
      !Array.isArray(payload.applicationProfileNames)
    ) {
      GM_setValue(
        "powerBrowserApplicationProfileNames",
        payload.applicationProfileNames,
      );
    }
    applyEffectiveSettings(navigator);

    return {
      applied: validatedSettings.length,
      ignored,
    };
  }

  /**
   * Renders settings backup and restore actions.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function renderSettingsDataControls(navigator) {
    appendSettingsSectionHeading(
      settingsState.list,
      "settings",
      "Data",
      2,
    );
    const [exportButton, copyButton, importButton] = [
      "Export file",
      "Copy JSON",
      "Import file",
    ].map((label) =>
      createSettingsButton(label),
    );
    const fileInput = el("input", {
      type: "file",
      accept: "application/json,.json",
      className: "power-browser-settings-file-input-v2",
      hidden: true,
      "aria-hidden": "true",
    });
    const status = el("span", {
      className: "power-browser-settings-operation-status-v2",
    });
    if (settingsState.operationStatus) {
      status.dataset.status =
        settingsState.operationStatus.status;
      status.textContent =
        settingsState.operationStatus.message;
    }

    const getJson = () =>
      JSON.stringify(createPowerBrowserSettingsExport(), null, 2);
    exportButton.addEventListener("click", () => {
      const timestamp = new Date()
        .toISOString()
        .replace(/[:.]/g, "-");
      downloadPowerBrowserTextFile(
        `power-browser-settings_${timestamp}.json`,
        getJson(),
        "application/json;charset=utf-8",
      );
      status.dataset.status = "success";
      status.textContent = "Settings exported.";
    });
    copyButton.addEventListener("click", () => {
      GM_setClipboard(getJson());
      status.dataset.status = "success";
      status.textContent = "Settings JSON copied.";
    });
    importButton.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", async () => {
      const file = fileInput.files?.[0];
      if (!file) {
        return;
      }

      importButton.disabled = true;
      status.dataset.status = "loading";
      status.textContent = "Validating settings…";
      try {
        const payload = JSON.parse(await file.text());
        const result = importPowerBrowserSettings(
          payload,
          navigator,
        );
        settingsState.operationStatus = {
          status: "success",
          message:
            `Imported ${result.applied} setting${result.applied === 1 ? "" : "s"}` +
            (result.ignored
              ? `; ignored ${result.ignored} unknown key${result.ignored === 1 ? "" : "s"}.`
              : "."),
        };
        renderSettingsTab(navigator);
      } catch (error) {
        status.dataset.status = "error";
        status.textContent = getPowerBrowserErrorMessage(
          error,
          "Unable to import settings.",
        );
        importButton.disabled = false;
        fileInput.value = "";
      }
    });

    const card = el("div", {
      className:
        "power-browser-settings-card-v2 power-browser-settings-info-card-v2 power-browser-settings-data-v2",
    });
    card.append(
      el("div", {
        className: "power-browser-settings-info-title-v2",
        textContent: "Backup and restore",
      }),
      el("span", {
        className: "power-browser-settings-description-v2",
        textContent:
          "Export your preferences as JSON or restore a validated Power Browser settings file.",
      }),
      el("div", { className: "power-browser-settings-actions-v2" }, [
        exportButton,
        copyButton,
        importButton,
        fileInput,
        status,
      ]),
    );
    settingsState.list.appendChild(card);
  }

  function renderPowerBrowserUpdateControls(navigator) {
    appendSettingsSectionHeading(
      settingsState.list,
      "settings",
      "Updates",
      1,
    );
    const title = el("strong");
    const currentVersion = String(
      globalThis.GM_info?.script?.version || "unknown",
    );
    title.textContent = powerBrowserUpdateState?.available
      ? `Version ${powerBrowserUpdateState.version} is available`
      : powerBrowserUpdateState?.development
        ? `Development version ${currentVersion}`
      : `Power Browser ${currentVersion}`;
    const description = el("span", {
      className: "power-browser-settings-description-v2",
    });
    description.textContent = powerBrowserUpdateState?.checking
      ? "Checking GitHub Releases…"
      : powerBrowserUpdateState?.error
        ? powerBrowserUpdateState.error
        : powerBrowserUpdateState?.available
          ? "Published through GitHub Releases. Install it through your userscript manager."
          : powerBrowserUpdateState?.development
            ? `This build is newer than the latest public release (${powerBrowserUpdateState.version}).`
          : "You are using the latest published release.";
    const actions = el("div", {
      className: "power-browser-settings-profile-actions-v2",
    });
    if (powerBrowserUpdateState?.available) {
      actions.appendChild(
        createSettingsButton(
          "Install update",
          "power-browser-button-primary-v2",
          () => openPowerBrowserTab(powerBrowserUpdateState.downloadUrl),
        ),
      );
    }
    if (powerBrowserUpdateState?.development) {
      actions.append(
        createSettingsButton("See latest release", null, () =>
          openPowerBrowserTab(powerBrowserUpdateState.releaseUrl),
        ),
        createSettingsButton("Show what’s new", null, () =>
          openPowerBrowserEducation(navigator, "updated"),
        ),
        createSettingsButton("Show welcome", null, () =>
          openPowerBrowserEducation(navigator, "welcome"),
        ),
      );
    }
    const check = createSettingsButton("Check now", null, () => {
      void checkPowerBrowserReleaseUpdate(navigator, {
        force: true,
      });
    });
    check.disabled = Boolean(powerBrowserUpdateState?.checking);
    actions.appendChild(check);
    const card = el("div", {
      className:
        "power-browser-settings-card-v2 power-browser-settings-update-v2",
    });
    card.append(
      el("div", { className: "power-browser-settings-copy-v2" }, [title, description]),
      actions,
    );
    settingsState.list.appendChild(card);
  }

  function renderApplicationProfileManagement(navigator) {
    appendSettingsSectionHeading(
      settingsState.list,
      "settings",
      "Application profiles",
      3,
    );
    const profiles = getApplicationProfiles();
    const identifiers = Object.keys(profiles).filter(
      (identifier) =>
        profiles[identifier] &&
        Object.keys(profiles[identifier]).length > 0,
    );
    if (!identifiers.length) {
      appendSettingsInfoEmpty(
        "No application-specific overrides have been saved yet.",
      );
      return;
    }

    const knownApplications = GM_getValue(
      "powerBrowserKnownApplications",
      {},
    );
    const profileNames = GM_getValue(
      "powerBrowserApplicationProfileNames",
      {},
    );
    identifiers
      .sort((left, right) =>
        String(
          profileNames[left] ||
            knownApplications[left]?.name ||
            left,
        ).localeCompare(
          String(
            profileNames[right] ||
              knownApplications[right]?.name ||
              right,
          ),
        ),
      )
      .forEach((identifier) => {
        const name = el("input", {
          type: "text",
          className: "power-browser-settings-profile-name-v2",
          value:
            profileNames[identifier] ||
            knownApplications[identifier]?.name ||
            identifier,
          "aria-label": `Profile name for ${identifier}`,
        });
        const description = el("span", {
          className: "power-browser-settings-description-v2",
        });
        const overrideCount = Object.keys(
          profiles[identifier],
        ).length;
        description.textContent =
          `${identifier} · ${overrideCount} override${overrideCount === 1 ? "" : "s"}` +
          (identifier === currentPowerBrowserContext?.identifier
            ? " · Current application"
            : "");
        name.addEventListener("change", () => {
          const value = name.value.trim();
          if (!value) {
            name.value =
              knownApplications[identifier]?.name || identifier;
          }
          setApplicationProfileName(identifier, value);
        });

        const exportButton = createSettingsButton("Export", null, () => {
          downloadPowerBrowserTextFile(
            `power-browser-profile_${identifier}.json`,
            JSON.stringify(
              {
                format: "power-browser-application-profile",
                formatVersion: 1,
                identifier,
                name: name.value.trim() || identifier,
                settings: profiles[identifier],
              },
              null,
              2,
            ),
            "application/json;charset=utf-8",
          );
        });
        const clearButton = createSettingsButton(
          "Clear overrides",
          "power-browser-settings-profile-clear-v2",
        );
        clearButton.addEventListener("click", () => {
          if (
            !window.confirm(
              `Clear all overrides for ${name.value || identifier}?`,
            )
          ) {
            return;
          }
          GM_setValue(
            "powerBrowserApplicationProfiles",
            removeApplicationProfile(
              getApplicationProfiles(),
              identifier,
            ),
          );
          setApplicationProfileName(identifier, "");
          if (
            identifier === currentPowerBrowserContext?.identifier
          ) {
            applyEffectiveSettings(navigator);
          }
          renderSettingsTab(navigator);
        });
        const card = el("div", {
          className:
            "power-browser-settings-card-v2 power-browser-settings-profile-v2",
        });
        card.append(
          el("div", { className: "power-browser-settings-copy-v2" }, [name, description]),
          el("div", { className: "power-browser-settings-profile-actions-v2" }, [
            exportButton,
            clearButton,
          ]),
        );
        settingsState.list.appendChild(card);
      });
  }

  /**
   * Renders the destructive reset control at the end of Settings.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function renderSettingsDangerZone(navigator) {
    appendSettingsSectionHeading(
      settingsState.list,
      "settings",
      "Danger zone",
      4,
    );
    const danger = el("div", { className: "power-browser-settings-danger-v2" }, [
      el("div", {}, [
        el("strong", { textContent: "Reset all settings" }),
        el("span", {
          textContent:
            "Delete every saved Power Browser preference and restore the current defaults.",
        }),
      ]),
      createSettingsButton(
        "Reset all settings",
        "power-browser-button-danger-v2",
        () => resetAllPowerBrowserSettings(navigator),
      ),
    ]);
    settingsState.list.appendChild(danger);
  }

