  /**
   * Returns the unique section names in their displayed order.
   *
   * @param {string} tabId
   * @returns {string[]}
   */
  function getSettingsTabSections(tabId) {
    if (tabId === "info") {
      return [
        "Current application",
        "Sandboxes",
        "Artifact",
        "Diagnostics",
        "Privacy & security",
        "Event timeline",
      ];
    }

    if (tabId === "settings") {
      return [
        "Appearance",
        "Updates",
        "Data",
        "Application profiles",
        "Danger zone",
      ];
    }

    return [
      ...new Set(
        SettingsDefinitions.filter(
          (definition) => definition.tab === tabId,
        )
          .map((definition) => definition.section)
          .filter(Boolean),
      ),
    ];
  }

  /**
   * Marks the section strip link of the section in view.
   *
   * @returns {void}
   */
  function updateSettingsSectionLinkState() {
    if (!settingsState) {
      return;
    }

    settingsState.sectionStrip
      .querySelectorAll(".power-browser-settings-section-link-v2")
      .forEach((button) => {
        if (button.dataset.section === settingsState.activeSection) {
          button.setAttribute("aria-current", "true");
        } else {
          button.removeAttribute("aria-current");
        }
      });
  }

  /**
   * Updates the highlighted subsection to match the content scroll position.
   *
   * @returns {void}
   */
  function updateVisibleSettingsSection() {
    if (!settingsState) {
      return;
    }

    const headings = Array.from(
      settingsState.list.querySelectorAll("[data-settings-section]"),
    );
    if (!headings.length) {
      settingsState.activeSection = "";
      updateSettingsSectionLinkState();
      return;
    }

    const contentTop =
      settingsState.content.getBoundingClientRect().top + 20;
    let visibleHeading = headings[0];
    headings.forEach((heading) => {
      if (heading.getBoundingClientRect().top <= contentTop) {
        visibleHeading = heading;
      }
    });

    const atBottom =
      settingsState.content.scrollHeight -
        settingsState.content.scrollTop -
        settingsState.content.clientHeight <
      4;
    if (atBottom) {
      visibleHeading = headings.at(-1);
    }

    settingsState.activeSection =
      visibleHeading.dataset.settingsSection || "";
    updateSettingsSectionLinkState();
  }

  /**
   * Shows a settings tab and remembers the choice.
   *
   * @param {string} tabId
   * @param {string} activeSection
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function activateSettingsTab(tabId, activeSection, navigator) {
    settingsState.activeTab = tabId;
    settingsState.activeSection = activeSection;
    GM_setValue("powerBrowserSettingsActiveTab", tabId);
    renderSettingsTab(navigator);
  }

  /**
   * Switches tabs when needed and scrolls to a settings subsection.
   *
   * @param {string} tabId
   * @param {string} sectionName
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function navigateToSettingsSection(tabId, sectionName, navigator) {
    if (!settingsState) {
      return;
    }

    if (settingsState.activeTab !== tabId) {
      activateSettingsTab(tabId, sectionName, navigator);
    }

    settingsState.activeSection = sectionName;
    updateSettingsSectionLinkState();
    window.requestAnimationFrame(() => {
      Array.from(
        settingsState.list.querySelectorAll("[data-settings-section]"),
      )
        .find(
          (heading) =>
            heading.dataset.settingsSection === sectionName,
        )
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    });
  }

  /**
   * Renders the section strip of the active tab. The strip is hidden while
   * searching and for tabs with fewer than two sections.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function renderSettingsSectionNavigation(navigator) {
    if (!settingsState) {
      return;
    }

    const tabId = settingsState.activeTab;
    const sections = settingsState.searchQuery.trim()
      ? []
      : getSettingsTabSections(tabId);
    const tab = SettingsTabs.find(({ id }) => id === tabId);
    settingsState.sectionStrip.hidden = sections.length < 2;
    settingsState.sectionStrip.setAttribute(
      "aria-label",
      `${tab?.label || "Settings"} sections`,
    );
    settingsState.sectionStrip.replaceChildren(
      ...sections.map((sectionName) =>
        el("button", {
          type: "button",
          className: "power-browser-settings-section-link-v2",
          dataset: { section: sectionName },
          textContent: sectionName,
          onClick: () =>
            navigateToSettingsSection(tabId, sectionName, navigator),
        }),
      ),
    );

    updateSettingsSectionLinkState();
  }

  /**
   * Scrolls to and briefly highlights a setting selected through search.
   *
   * @param {string} settingKey
   * @returns {void}
   */
  function flashSettingsDefinition(settingKey) {
    window.requestAnimationFrame(() => {
      const card = Array.from(
        settingsState.list.querySelectorAll("[data-setting-key]"),
      ).find(
        (candidate) =>
          candidate.dataset.settingKey === settingKey,
      );
      if (!card) {
        return;
      }

      card.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      setTimeout(() => {
        if (!card.isConnected) {
          return;
        }

        card.classList.remove("setting-flash");
        void card.offsetWidth;
        card.classList.add("setting-flash");
        setTimeout(() => {
          card.classList.remove("setting-flash");
        }, 1700);
      }, 140);
    });
  }

  /**
   * Clears the search, opens the tab of a setting and highlights it.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {object} definition
   * @returns {void}
   */
  function showSettingsDefinition(navigator, definition) {
    settingsState.searchQuery = "";
    settingsState.searchInput.value = "";
    activateSettingsTab(definition.tab, definition.section || "", navigator);
    updateSettingsSectionLinkState();
    flashSettingsDefinition(definition.key);
  }

  /**
   * Opens the settings dialog on one setting, also before the dialog has
   * ever been opened.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {string} settingKey
   * @returns {void}
   */
  function openSettingsAtDefinition(navigator, settingKey) {
    const definition = getSettingDefinition(settingKey);
    openSettings(navigator);
    if (definition) {
      showSettingsDefinition(navigator, definition);
    }
  }

  /**
   * Renders matching settings from every tab.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {string} query
   * @returns {void}
   */
  function renderSettingsSearchResults(navigator, query) {
    const normalizedQuery = query.trim().toLowerCase();
    const matches = SettingsDefinitions.filter((definition) => {
      const tabLabel =
        SettingsTabs.find(({ id }) => id === definition.tab)
          ?.label || definition.tab;
      return [
        definition.label,
        definition.description,
        definition.section,
        definition.badge,
        tabLabel,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(normalizedQuery),
        );
    });

    settingsState.heading.textContent = "Search settings";
    settingsState.description.textContent =
      `${matches.length} result${matches.length === 1 ? "" : "s"} across all settings tabs.`;
    settingsState.reset.hidden = true;

    if (!matches.length) {
      appendSettingsInfoEmpty(`No settings match “${query.trim()}”.`);
      return;
    }

    const results = el("div", { className: "power-browser-settings-group-v2" });
    matches.forEach((definition) => {
      const tab =
        SettingsTabs.find(({ id }) => id === definition.tab);
      const result = el(
        "button",
        {
          type: "button",
          className:
            "power-browser-settings-row-v2 power-browser-settings-search-result-v2",
          onClick: () => showSettingsDefinition(navigator, definition),
        },
        el("span", { className: "power-browser-settings-copy-v2" }, [
          el("span", { className: "power-browser-settings-label-row-v2" }, [
            el("strong", { textContent: definition.label }),
            el("span", {
              className: "power-browser-chip-v2",
              textContent: [tab?.label || definition.tab, definition.section]
                .filter(Boolean)
                .join(" · "),
            }),
          ]),
          el("span", {
            className: "power-browser-settings-description-v2",
            textContent: definition.description,
          }),
        ]),
      );
      results.appendChild(result);
    });
    settingsState.list.appendChild(results);
  }

