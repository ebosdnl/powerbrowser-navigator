  const POWER_BROWSER_SEEN_VERSION_KEY =
    "powerBrowserLastSeenVersion";
  let powerBrowserEducationState = null;

  const POWER_BROWSER_EDUCATION_TAG_TONES = Object.freeze({
    New: "info",
    Beta: "warn",
    Improved: "success",
  });

  /**
   * The welcome cards. The command palette description reads the
   * configured shortcut, so the list is built when the dialog opens.
   *
   * @returns {Array<{icon: string, title: string, description: string}>}
   */
  function getPowerBrowserWelcomeFeatures() {
    return [
      {
        icon: "keyboard",
        title: "Command palette",
        description: `Press ${getCommandPaletteShortcut()} to find destinations and common actions.`,
      },
      {
        icon: "switch",
        title: "Sandbox switching",
        description:
          "Move between applications in the same family; Power Browser will explain when sign-in is required.",
      },
      {
        icon: "sliders",
        title: "Global and application settings",
        description:
          "Keep global defaults and override only the settings that differ for one application.",
      },
      {
        icon: "code",
        title: "Artifact Explorer",
        description:
          "Search runtime entities, inspect relationships, audit structure, and compare local snapshots.",
      },
    ];
  }

  /**
   * Creates one feature card: an icon tile, the title with an optional tag
   * and the description, plus a link to the setting when the feature has one.
   */
  function createPowerBrowserEducationCard(feature, index, navigator) {
    const titleId = `power-browser-education-feature-${index}-v2`;
    return el("article", { className: "power-browser-education-feature-v2" }, [
      el("span", {
        className: "power-browser-education-icon-v2",
        innerHTML: SvgIcons[feature.icon] || "",
        "aria-hidden": "true",
      }),
      el("div", { className: "power-browser-education-feature-copy-v2" }, [
        el("div", { className: "power-browser-education-feature-title-v2" }, [
          el("h3", { id: titleId, textContent: feature.title }),
          feature.tag &&
            el("span", {
              className: "power-browser-chip-v2",
              dataset: {
                tone: POWER_BROWSER_EDUCATION_TAG_TONES[feature.tag] || "neutral",
              },
              textContent: feature.tag,
            }),
        ]),
        el("p", { textContent: feature.description }),
        feature.settingKey &&
          el("button", {
            type: "button",
            className: "power-browser-link-v2",
            textContent: "View in settings",
            "aria-describedby": titleId,
            onClick: () => {
              closePowerBrowserEducation();
              openSettingsAtDefinition(navigator, feature.settingKey);
            },
          }),
      ]),
    ]);
  }

  function ensurePowerBrowserEducation(navigator) {
    if (powerBrowserEducationState) {
      powerBrowserEducationState.navigator = navigator;
      return powerBrowserEducationState;
    }
    const overlay = el("div", {
      className: "power-browser-education-overlay-v2",
      "aria-hidden": "true",
      onClick: closePowerBrowserEducation,
    });
    const dialog = el("section", {
      className: "power-browser-education-dialog-v2",
      role: "dialog",
      "aria-modal": "true",
      "aria-hidden": "true",
      "aria-labelledby": "power-browser-education-title-v2",
      "aria-describedby": "power-browser-education-description-v2",
    });
    const eyebrow = el("span", { className: "power-browser-education-eyebrow-v2" });
    const title = el("h2", { id: "power-browser-education-title-v2" });
    const description = el("p", { id: "power-browser-education-description-v2" });
    const close = el("button", {
      type: "button",
      className: "power-browser-education-close-v2",
      innerHTML: SvgIcons.close,
      "aria-label": "Close",
      onClick: closePowerBrowserEducation,
    });
    const body = el("div", { className: "power-browser-education-body-v2" });
    const footer = el("footer", { className: "power-browser-education-footer-v2" });
    dialog.append(
      el("header", { className: "power-browser-education-header-v2" }, [
        el("div", { className: "power-browser-education-header-row-v2" }, [
          eyebrow,
          close,
        ]),
        title,
        description,
      ]),
      body,
      footer,
    );
    document.body.append(overlay, dialog);
    powerBrowserEducationState = {
      navigator,
      overlay,
      dialog,
      eyebrow,
      title,
      description,
      body,
      footer,
      close,
    };
    return powerBrowserEducationState;
  }

  function renderPowerBrowserEducation(mode) {
    const state = powerBrowserEducationState;
    const welcome = mode === "welcome";
    const version = String(globalThis.GM_info?.script?.version || "");
    const features = welcome
      ? getPowerBrowserWelcomeFeatures()
      : RELEASE_NOTES.features;
    const changes = welcome ? [] : RELEASE_NOTES.alsoInRelease;

    state.eyebrow.textContent = welcome
      ? "Welcome"
      : version
        ? `Updated to ${version}`
        : "Updated";
    state.title.textContent = welcome ? "Meet Power Browser" : "What’s new";
    state.description.textContent = welcome
      ? "Your navigation and inspection workspace for Betty Blocks applications."
      : RELEASE_NOTES.summary;
    state.body.replaceChildren(
      ...features.map((feature, index) =>
        createPowerBrowserEducationCard(feature, index, state.navigator),
      ),
    );
    if (changes.length) {
      state.body.appendChild(
        el("section", { className: "power-browser-education-changes-v2" }, [
          el("h3", { textContent: "Also in this release" }),
          el(
            "ul",
            {},
            changes.map((change) => el("li", { textContent: change })),
          ),
        ]),
      );
    }

    const secondary = el("button", {
      type: "button",
      className: "power-browser-link-v2 power-browser-education-secondary-v2",
      textContent: welcome ? "Open settings" : "Open info",
      onClick: () => {
        closePowerBrowserEducation();
        if (!welcome) {
          GM_setValue("powerBrowserSettingsActiveTab", "info");
          if (settingsState) {
            settingsState.activeTab = "info";
          }
        }
        openSettings(state.navigator);
      },
    });
    const primary = el("button", {
      type: "button",
      className: "power-browser-button-primary-v2 power-browser-education-primary-v2",
      textContent: "Got it",
      onClick: closePowerBrowserEducation,
    });
    state.footer.replaceChildren(secondary, primary);
  }

  function openPowerBrowserEducation(navigator, mode = "welcome") {
    const state = ensurePowerBrowserEducation(navigator);
    closeSettings();
    closeModelSearch();
    closeArtifactExplorer();
    closeCommandPalette();
    renderPowerBrowserEducation(mode);
    applyPowerBrowserThemeClasses(state.dialog);
    openPowerBrowserModal({
      dialog: state.dialog,
      overlay: state.overlay,
      toggleOpenClass: true,
      close: closePowerBrowserEducation,
      initialFocus: () =>
        state.footer.querySelector(
          ".power-browser-education-primary-v2",
        ),
      announcement:
        mode === "welcome"
          ? "Welcome to Power Browser."
          : "Power Browser has been updated.",
    });
  }

  function closePowerBrowserEducation() {
    closePowerBrowserModal(powerBrowserEducationState?.dialog);
  }

  function initializePowerBrowserEducation(navigator) {
    const currentVersion = String(
      globalThis.GM_info?.script?.version || "unknown",
    );
    const seenVersion = String(
      GM_getValue(POWER_BROWSER_SEEN_VERSION_KEY, ""),
    );
    if (typeof GM_registerMenuCommand === "function") {
      GM_registerMenuCommand("Show Power Browser welcome", () =>
        openPowerBrowserEducation(navigator, "welcome"),
      );
    }
    if (seenVersion === currentVersion) {
      return;
    }
    GM_setValue(POWER_BROWSER_SEEN_VERSION_KEY, currentVersion);
    window.setTimeout(
      () =>
        openPowerBrowserEducation(
          navigator,
          seenVersion ? "updated" : "welcome",
        ),
      350,
    );
  }
