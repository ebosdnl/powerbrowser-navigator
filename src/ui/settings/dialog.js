  /**
   * Shows the edit scope on the segmented control. "This application" is
   * unavailable while the current application is unknown, and the global
   * scope then applies.
   *
   * @returns {void}
   */
  function renderSettingsScopeControl() {
    const identifier = currentPowerBrowserContext?.identifier;
    const currentApplication =
      sortApplicationFamily(
        currentPowerBrowserContext?.applicationFamily,
      ).find(({ application }) => application.identifier === identifier)
        ?.application || null;
    const editingApplication =
      Boolean(identifier) &&
      GM_getValue("powerBrowserSettingsWriteScope", "global") ===
        "application";
    const { global, application } = settingsState.scopeButtons;
    application.disabled = !identifier;
    application.setAttribute(
      "aria-label",
      identifier
        ? `This application: ${currentApplication?.name || identifier}`
        : "This application (unavailable: the current application is unknown)",
    );
    global.setAttribute("aria-pressed", String(!editingApplication));
    application.setAttribute("aria-pressed", String(editingApplication));
  }

  /**
   * Returns the chips and the "Use global" link that show where a setting's
   * value comes from.
   */
  function createSettingsScopeLabels(navigator, definition, editingApplication) {
    if (hasCurrentApplicationSettingOverride(definition.key)) {
      return [
        el("span", {
          className: "power-browser-chip-v2",
          dataset: { tone: "warn" },
          textContent: editingApplication
            ? "Overridden here"
            : "Overridden for this application",
        }),
        el("button", {
          type: "button",
          className: "power-browser-link-v2 power-browser-settings-use-global-v2",
          textContent: "Use global",
          title: "Delete this application override and inherit the global value.",
          onClick: () => {
            if (clearCurrentApplicationSettingOverride(definition.key)) {
              reapplySettingFromDialog(navigator, definition);
            }
          },
        }),
      ];
    }
    return editingApplication
      ? [
          el("span", { className: "power-browser-chip-v2" }, [
            "Global",
            el("span", {
              className: "power-browser-visually-hidden-v2",
              textContent: ", inherited",
            }),
          ]),
        ]
      : [];
  }

  function renderSettingsTab(navigator) {
    if (!settingsState) {
      return;
    }

    const tab =
      SettingsTabs.find(({ id }) => id === settingsState.activeTab) ||
      SettingsTabs[0];
    settingsState.heading.textContent = tab.label;
    settingsState.description.textContent = tab.description;
    renderSettingsScopeControl();
    const editingApplication =
      settingsState.scopeButtons.application.getAttribute("aria-pressed") ===
      "true";
    settingsState.tabs
      .querySelectorAll(".power-browser-settings-tab-v2")
      .forEach((button) => {
        const isActive = button.dataset.tab === tab.id;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-selected", String(isActive));
        button.tabIndex = isActive ? 0 : -1;
      });
    settingsState.content.setAttribute(
      "aria-labelledby",
      `power-browser-settings-tab-${tab.id}-v2`,
    );
    settingsState.list.replaceChildren();
    const searchQuery = settingsState.searchQuery || "";
    if (searchQuery.trim()) {
      renderSettingsSearchResults(navigator, searchQuery);
      renderSettingsSectionNavigation(navigator);
      return;
    }
    settingsState.reset.hidden = !SettingsDefinitions.some(
      (definition) => definition.tab === tab.id,
    );
    const sections = getSettingsTabSections(tab.id);
    if (!sections.includes(settingsState.activeSection)) {
      settingsState.activeSection = sections[0] || "";
    }

    if (tab.id === "info") {
      renderSettingsInfoTab(navigator);
      renderSettingsSectionNavigation(navigator);
      return;
    }

    let currentSection = null;
    let sectionIndex = 0;
    let group = null;
    SettingsDefinitions.filter(
      (definition) => definition.tab === tab.id,
    ).forEach((definition) => {
      const section = definition.section || "";
      if (!group || section !== currentSection) {
        currentSection = section;
        if (section) {
          appendSettingsSectionHeading(
            settingsState.list,
            tab.id,
            section,
            sectionIndex,
          );
          sectionIndex += 1;
        }
        group = el("div", { className: "power-browser-settings-group-v2" });
        settingsState.list.appendChild(group);
      }

      const settingDisabled = Boolean(
        definition.enabledWhenIconOnly &&
          !getSettingValue("iconOnlyMode"),
      );
      const descriptionId = `power-browser-setting-${definition.key}-description-v2`;
      const row = el(
        "div",
        {
          className: [
            "power-browser-settings-row-v2",
            definition.type === "sortable-list"
              ? "power-browser-settings-row-list-v2"
              : "",
            settingDisabled ? "setting-disabled" : "",
          ]
            .filter(Boolean)
            .join(" "),
          dataset: { settingKey: definition.key },
        },
        [
          el("div", { className: "power-browser-settings-copy-v2" }, [
            el("div", { className: "power-browser-settings-label-row-v2" }, [
              el("strong", { textContent: definition.label }),
              definition.badge &&
                el("span", {
                  className: "power-browser-chip-v2",
                  dataset: { tone: "flag" },
                  textContent: definition.badge,
                }),
              ...createSettingsScopeLabels(
                navigator,
                definition,
                editingApplication,
              ),
            ]),
            el("span", {
              id: descriptionId,
              className: "power-browser-settings-description-v2",
              textContent: definition.description,
            }),
          ]),
          createSettingsControl(navigator, definition, settingDisabled),
        ],
      );
      const control = row.lastElementChild;
      (control.matches("label")
        ? control.querySelector("input")
        : control
      ).setAttribute("aria-describedby", descriptionId);
      group.appendChild(row);
    });
    if (tab.id === "settings") {
      renderPowerBrowserUpdateControls(navigator);
      renderSettingsDataControls(navigator);
      renderApplicationProfileManagement(navigator);
      renderSettingsDangerZone(navigator);
    }
    renderSettingsSectionNavigation(navigator);
  }

  /**
   * Creates the control of one setting row.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {object} definition
   * @param {boolean} settingDisabled
   * @returns {HTMLElement}
   */
  function createSettingsControl(navigator, definition, settingDisabled) {
    if (["theme", "choice", "size"].includes(definition.type)) {
      return createSettingsRadioPicker(navigator, definition);
    }
    if (definition.type === "number") {
      const input = el("input", {
        type: "number",
        className: "power-browser-settings-shortcut-v2 power-browser-settings-number-v2",
        min: String(definition.min),
        max: String(definition.max),
        step: "1",
        value: String(getEditableSettingValue(definition.key)),
        "aria-label": definition.label,
      });
      input.addEventListener("change", () => {
        const value = Math.min(
          Number(definition.max),
          Math.max(
            Number(definition.min),
            Math.floor(Number(input.value)),
          ),
        );
        input.value = String(value);
        saveSettingFromDialog(navigator, definition, value);
      });
      return input;
    }
    if (definition.type === "sortable-list") {
      return createSettingsSortableList(navigator, definition);
    }
    if (definition.type === "toggle") {
      const storedValue = Boolean(
        getEditableSettingValue(definition.key),
      );
      const input = el("input", {
        type: "checkbox",
        checked: definition.invertedValue ? !storedValue : storedValue,
        disabled: settingDisabled,
        "aria-label": definition.label,
      });
      input.addEventListener("change", () => {
        saveSettingFromDialog(
          navigator,
          definition,
          definition.invertedValue
            ? !input.checked
            : input.checked,
        );
      });
      return createSettingsToggleSwitch(
        input,
        settingDisabled ? "Enable Icons only to use this setting." : null,
      );
    }

    const input = el("input", {
      type: "text",
      readOnly: true,
      className: "power-browser-settings-shortcut-v2",
      value: String(getEditableSettingValue(definition.key) || ""),
      placeholder: "Click and press a shortcut",
      "aria-label": definition.label,
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Tab") {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      if (event.key === "Backspace" || event.key === "Delete") {
        input.value = "";
        saveSettingFromDialog(navigator, definition, "");
        return;
      }

      const shortcut = formatShortcutEvent(event);
      if (!shortcut) {
        return;
      }

      input.value = shortcut;
      saveSettingFromDialog(navigator, definition, shortcut);
    });
    return input;
  }

  /**
   * Creates the Quick switcher+ result-type list: drag an item or use the
   * arrow keys to change its priority, and switch types on or off.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {object} definition
   * @returns {HTMLElement}
   */
  function createSettingsSortableList(navigator, definition) {
    const sortableList = el("div", {
      className: "power-browser-settings-sortable-list-v2",
      role: "list",
      "aria-label": definition.label,
    });
    sortableList.addEventListener(
      "dragstart",
      (event) => event.preventDefault(),
      true,
    );
    const preferences = normalizeQuickSwitcherResultPreferences(
      getEditableSettingValue(definition.key),
    );
    const labels = new Map(
      (definition.items || []).map((item) => [item.id, item.label]),
    );
    const persistPreferences = (nextPreferences) =>
      saveSettingFromDialog(navigator, definition, nextPreferences);
    const readCurrentOrder = () => {
      const byId = new Map(
        preferences.map((preference) => [preference.id, preference]),
      );
      return Array.from(sortableList.children).map(({ dataset }) => ({
        ...byId.get(dataset.resultType),
      }));
    };
    preferences.forEach((preference, index) => {
      const itemName = labels.get(preference.id) || preference.id;
      const item = el("div", {
        className: "power-browser-settings-sortable-item-v2",
        dataset: { resultType: preference.id },
        tabIndex: 0,
        role: "listitem",
        "aria-label": `${itemName}, priority ${index + 1}`,
      });
      const input = el("input", {
        type: "checkbox",
        checked: preference.enabled,
        "aria-label": `Show ${itemName} results`,
      });
      input.addEventListener("change", () => {
        persistPreferences(
          preferences.map((itemPreference) =>
            itemPreference.id === preference.id
              ? { ...itemPreference, enabled: input.checked }
              : itemPreference,
          ),
        );
      });
      item.append(
        el("span", {
          className: "power-browser-settings-drag-handle-v2",
          innerHTML: SvgIcons.dragVertical,
          title: "Drag to change priority",
          "aria-hidden": "true",
        }),
        el("span", {
          className: "power-browser-settings-priority-v2",
          textContent: String(index + 1),
        }),
        el("strong", { textContent: itemName }),
        createSettingsToggleSwitch(input),
      );

      const updateDisplayedPriorities = () => {
        Array.from(sortableList.children).forEach(
          (orderedItem, priorityIndex) => {
            orderedItem.querySelector(
              ".power-browser-settings-priority-v2",
            ).textContent = String(priorityIndex + 1);
          },
        );
      };
      let activePointerId = null;
      const movePointerDrag = (event) => {
        if (activePointerId !== event.pointerId) {
          return;
        }
        event.preventDefault();
        const beforeItem = Array.from(sortableList.children)
          .filter((candidate) => candidate !== item)
          .find(
            (candidate) =>
              event.clientY <
              candidate.getBoundingClientRect().top +
                candidate.offsetHeight / 2,
          );
        sortableList.insertBefore(item, beforeItem || null);
        updateDisplayedPriorities();
      };
      const finishPointerDrag = (event, canceled = false) => {
        if (activePointerId !== event.pointerId) {
          return;
        }
        activePointerId = null;
        window.removeEventListener("pointermove", movePointerDrag, true);
        window.removeEventListener("pointerup", finishPointerDrag, true);
        window.removeEventListener("pointercancel", cancelPointerDrag, true);
        window.removeEventListener("blur", cancelPointerDrag, true);
        item.classList.remove("dragging");
        sortableList.classList.remove("dragging");
        document.documentElement.classList.remove(
          "power-browser-settings-sorting-v2",
        );
        if (canceled) {
          renderSettingsTab(navigator);
          return;
        }
        const nextPreferences = readCurrentOrder();
        if (
          nextPreferences.some(
            ({ id }, preferenceIndex) =>
              id !== preferences[preferenceIndex]?.id,
          )
        ) {
          persistPreferences(nextPreferences);
        }
      };
      const cancelPointerDrag = () => {
        if (activePointerId !== null) {
          finishPointerDrag({ pointerId: activePointerId }, true);
        }
      };
      item.addEventListener("pointerdown", (event) => {
        if (
          event.button !== 0 ||
          event.target.closest(".power-browser-settings-toggle-v2")
        ) {
          return;
        }
        event.preventDefault();
        activePointerId = event.pointerId;
        item.classList.add("dragging");
        sortableList.classList.add("dragging");
        document.documentElement.classList.add(
          "power-browser-settings-sorting-v2",
        );
        window.addEventListener("pointermove", movePointerDrag, true);
        window.addEventListener("pointerup", finishPointerDrag, true);
        window.addEventListener("pointercancel", cancelPointerDrag, true);
        window.addEventListener("blur", cancelPointerDrag, true);
      });
      item.addEventListener("keydown", (event) => {
        if (
          event.target !== item ||
          !["ArrowUp", "ArrowDown"].includes(event.key)
        ) {
          return;
        }
        event.preventDefault();
        const sibling =
          event.key === "ArrowUp"
            ? item.previousElementSibling
            : item.nextElementSibling;
        if (!sibling) return;
        sortableList.insertBefore(
          item,
          event.key === "ArrowUp" ? sibling : sibling.nextSibling,
        );
        persistPreferences(readCurrentOrder());
      });

      sortableList.appendChild(item);
    });
    return sortableList;
  }

  /**
   * Re-applies a setting after the dialog changed it and re-renders the tab.
   */
  function reapplySettingFromDialog(navigator, definition) {
    applySettingChange(
      navigator,
      definition,
      getSettingValue(definition.key),
    );
    renderSettingsTab(navigator);
  }

  function saveSettingFromDialog(navigator, definition, value) {
    setSettingValue(definition.key, value);
    reapplySettingFromDialog(navigator, definition);
  }

  function createSettingsToggleSwitch(input, title = null) {
    return el("label", { className: "power-browser-settings-toggle-v2", title }, [
      input,
      el("span", { className: "power-browser-settings-toggle-track-v2" }),
    ]);
  }

  /**
   * Renders a theme, size or choice setting as a radio group of buttons. Each
   * kind keeps its own class names, data attributes and option content.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {object} definition
   * @returns {HTMLElement}
   */
  function createSettingsRadioPicker(navigator, definition) {
    const createPicker = (className, selectedValue, options) =>
      el(
        "div",
        { className, role: "radiogroup", "aria-label": definition.label },
        options.map(([value, props, children]) => {
          const option = el("button", { type: "button", ...props }, children);
          option.classList.toggle("active", value === selectedValue);
          option.setAttribute("role", "radio");
          option.setAttribute("aria-checked", String(value === selectedValue));
          option.addEventListener("click", () =>
            saveSettingFromDialog(navigator, definition, value),
          );
          return option;
        }),
      );
    const createPreviewOption = (previewClassName, label) => [
      el("span", { className: previewClassName, "aria-hidden": "true" }),
      el("span", { textContent: label }),
    ];

    if (definition.type === "theme") {
      return createPicker(
        "power-browser-settings-theme-picker-v2",
        getPowerBrowserTheme(true),
        [
          ["light", "Light"],
          ["dark", "Dark"],
          ["betty", "Betty Blocks"],
        ].map(([theme, label]) => [
          theme,
          {
            className: "power-browser-settings-theme-option-v2",
            dataset: { theme },
          },
          createPreviewOption("power-browser-settings-theme-preview-v2", label),
        ]),
      );
    }

    if (definition.type === "size") {
      const sizeNames =
        definition.sizeKind === "dialog"
          ? [
              ["xs", "Compact"],
              ["sm", "Small"],
              ["md", "Default"],
              ["lg", "Large"],
              ["xl", "Maximum"],
            ]
          : [
              ["xs", "Smallest"],
              ["sm", "Small"],
              ["md", "Default"],
              ["lg", "Large"],
              ["xl", "Largest"],
            ];
      const sizeLabels = { xs: "XS", sm: "S", md: "M", lg: "L", xl: "XL" };
      return createPicker(
        "power-browser-settings-size-picker-v2",
        getSettingsSize(definition.key, true),
        sizeNames.map(([size, sizeName]) => [
          size,
          {
            className: "power-browser-settings-size-option-v2",
            dataset: { size, sizeKind: definition.sizeKind },
            title: sizeName,
            "aria-label": `${definition.label}: ${sizeName}`,
          },
          createPreviewOption(
            "power-browser-settings-size-preview-v2",
            sizeLabels[size],
          ),
        ]),
      );
    }

    return createPicker(
      "power-browser-settings-choice-picker-v2",
      getEditableSettingValue(definition.key),
      definition.options.map(({ value, label }) => [
        value,
        {
          className: "power-browser-settings-choice-option-v2",
          dataset: { value },
          textContent: label,
        },
      ]),
    );
  }

  function ensureSettingsDialog(navigator) {
    if (settingsState) {
      return settingsState;
    }

    const overlay = el("div", {
      className: "power-browser-settings-overlay-v2",
      "aria-hidden": "true",
    });

    const dialog = el("section", {
      className: "power-browser-settings-dialog-v2",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Power Browser settings",
      "aria-hidden": "true",
    });

    const scriptVersion = globalThis.GM_info?.script?.version;
    const brand = el("div", { className: "power-browser-settings-brand-v2" }, [
      el("span", {
        className: "power-browser-settings-brand-mark-v2",
        innerHTML: SvgIcons.bolt,
        "aria-hidden": "true",
      }),
      el("span", { className: "power-browser-settings-brand-name-v2" }, [
        el("strong", { textContent: "Power Browser" }),
        el("span", {
          className: "power-browser-settings-version-v2",
          textContent: scriptVersion ? `Version ${scriptVersion}` : "",
        }),
      ]),
    ]);

    const searchInput = el("input", {
      id: "power-browser-settings-search-input-v2",
      type: "search",
      placeholder: "Search settings",
      "aria-label": "Search all Power Browser settings",
    });
    const searchBar = el(
      "div",
      { className: "power-browser-settings-search-v2", role: "search" },
      [
        el("span", {
          className: "power-browser-settings-search-icon-v2",
          innerHTML: SvgIcons.search,
          "aria-hidden": "true",
        }),
        searchInput,
      ],
    );

    const tabs = el("div", {
      className: "power-browser-settings-tabs-v2",
      role: "tablist",
      "aria-label": "Settings tabs",
      "aria-orientation": "vertical",
    });

    SettingsTabs.forEach((tab) => {
      const button = el("button", {
        type: "button",
        id: `power-browser-settings-tab-${tab.id}-v2`,
        className: "power-browser-settings-tab-v2",
        dataset: { tab: tab.id },
        role: "tab",
        "aria-controls": "power-browser-settings-content-v2",
        innerHTML: `${tab.icon}<span></span>`,
      });
      button.lastElementChild.textContent = tab.label;
      button.addEventListener("keydown", (event) => {
        // Up and down move through the sidebar; left and right do the same
        // when a narrow dialog lays the tabs out in a row.
        if (
          ![
            "ArrowUp",
            "ArrowDown",
            "ArrowLeft",
            "ArrowRight",
            "Home",
            "End",
          ].includes(event.key)
        ) {
          return;
        }
        event.preventDefault();
        const buttons = [
          ...tabs.querySelectorAll(
            ".power-browser-settings-tab-v2",
          ),
        ];
        const currentIndex = buttons.indexOf(button);
        const nextIndex =
          event.key === "Home"
            ? 0
            : event.key === "End"
              ? buttons.length - 1
              : (currentIndex +
                    (["ArrowDown", "ArrowRight"].includes(event.key)
                      ? 1
                      : -1) +
                    buttons.length) %
                buttons.length;
        buttons[nextIndex].click();
        buttons[nextIndex].focus();
      });
      button.addEventListener("click", () => {
        settingsState.searchQuery = "";
        settingsState.searchInput.value = "";
        settingsState.content.scrollTop = 0;
        activateSettingsTab(
          tab.id,
          getSettingsTabSections(tab.id)[0] || "",
          navigator,
        );
      });
      tabs.appendChild(button);
    });

    const feedbackButton = el("button", {
      type: "button",
      className: "power-browser-settings-feedback-v2",
      innerHTML: `<span>Send feedback</span>${SvgIcons.external}`,
      "aria-label": "Send feedback (opens GitHub issues in a new tab)",
    });
    feedbackButton.addEventListener("click", () =>
      openPowerBrowserTab(
        "https://github.com/ebosdnl/powerbrowser-navigator/issues",
      ),
    );
    const sidebar = el("aside", { className: "power-browser-settings-sidebar-v2" }, [
      brand,
      searchBar,
      tabs,
      feedbackButton,
    ]);

    const heading = el("h2");
    const description = el("p");
    const closeButton = el("button", {
      type: "button",
      className: "power-browser-settings-close-v2",
      innerHTML: SvgIcons.close,
      "aria-label": "Close settings",
    });
    const scopeButtons = {
      global: el("button", { type: "button", textContent: "Global" }),
      application: el("button", {
        type: "button",
        textContent: "This application",
      }),
    };
    Object.entries(scopeButtons).forEach(([scope, button]) => {
      button.dataset.scope = scope;
      button.addEventListener("click", () => {
        GM_setValue("powerBrowserSettingsWriteScope", scope);
        renderSettingsTab(navigator);
      });
    });
    const scopeControl = el(
      "div",
      {
        className: "power-browser-settings-scope-v2",
        role: "group",
        "aria-label": "Settings edit scope",
      },
      [scopeButtons.global, scopeButtons.application],
    );
    const header = el("header", { className: "power-browser-settings-header-v2" }, [
      el("div", { className: "power-browser-settings-heading-v2" }, [heading, description]),
      scopeControl,
      closeButton,
    ]);
    const sectionStrip = el("nav", {
      className: "power-browser-settings-sections-v2",
      hidden: true,
    });

    const reloadText = el("span");
    const reloadButton = el("button", {
      type: "button",
      className: "power-browser-button-v2 power-browser-settings-reload-v2",
      textContent: "Reload page",
      onClick: () => location.reload(),
    });
    const reloadCopy = el("div", {}, [
      el("strong", { textContent: "Reload required" }),
      reloadText,
    ]);
    const reloadAlert = el(
      "div",
      { className: "power-browser-settings-alert-v2", role: "status" },
      [reloadCopy, reloadButton],
    );

    const list = el("div", { className: "power-browser-settings-list-v2" });
    const content = el(
      "div",
      {
        id: "power-browser-settings-content-v2",
        className: "power-browser-settings-content-v2",
        role: "tabpanel",
      },
      [list],
    );

    const reset = el("button", {
      type: "button",
      className: "power-browser-button-v2 power-browser-settings-reset-v2",
      textContent: "Reset this tab",
    });
    reset.addEventListener("click", () => {
      const tabDefinitions = SettingsDefinitions.filter(
        (definition) => definition.tab === settingsState.activeTab,
      );
      const editScope = GM_getValue(
        "powerBrowserSettingsWriteScope",
        "global",
      );
      tabDefinitions.forEach((definition) => {
        if (editScope === "application") {
          clearCurrentApplicationSettingOverride(definition.key);
        } else {
          setSettingValue(
            definition.key,
            definition.defaultValue,
          );
        }
      });
      applySettingChanges(navigator, tabDefinitions);
      renderSettingsTab(navigator);
    });
    const footer = el("footer", { className: "power-browser-settings-footer-v2" }, [
      el("span", { textContent: "Changes are applied on all tabs" }),
      reset,
    ]);
    const main = el("main", { className: "power-browser-settings-main-v2" }, [
      header,
      sectionStrip,
      reloadAlert,
      content,
      footer,
    ]);
    dialog.append(sidebar, main);
    document.body.append(overlay, dialog);

    const storedTab = GM_getValue(
      "powerBrowserSettingsActiveTab",
      "general",
    );
    const normalizedStoredTab =
      storedTab === "appearance" ? "settings" : storedTab;
    settingsState = {
      navigator,
      overlay,
      dialog,
      tabs,
      heading,
      description,
      scopeButtons,
      sectionStrip,
      searchInput,
      searchQuery: "",
      operationStatus: null,
      infoOperationStatus: null,
      content,
      list,
      reset,
      reloadAlert,
      reloadText,
      activeTab: SettingsTabs.some(
        ({ id }) => id === normalizedStoredTab,
      )
        ? normalizedStoredTab
        : "general",
      activeSection: "",
    };

    const closeSettingsFromClick = (event) =>
      closeSettings({ restoreFocus: event.detail === 0 });
    overlay.addEventListener("click", closeSettingsFromClick);
    closeButton.addEventListener("click", closeSettingsFromClick);
    searchInput.addEventListener("input", () => {
      settingsState.searchQuery = searchInput.value;
      settingsState.content.scrollTop = 0;
      renderSettingsTab(navigator);
    });
    content.addEventListener("scroll", () => {
      if (settingsSectionScrollFrame !== null) {
        return;
      }

      settingsSectionScrollFrame = window.requestAnimationFrame(() => {
        settingsSectionScrollFrame = null;
        updateVisibleSettingsSection();
      });
    });
    applyAppearanceSettings(navigator);
    updateSettingsReloadNotice();
    renderSettingsTab(navigator);
    return settingsState;
  }

  function openSettings(navigator) {
    closeModelSearch();
    const state = ensureSettingsDialog(navigator);
    renderSettingsTab(navigator);
    openPowerBrowserModal({
      dialog: state.dialog,
      overlay: state.overlay,
      toggleOpenClass: true,
      close: closeSettings,
      initialFocus: () => state.tabs.querySelector(".active"),
      announcement: "Power Browser settings opened.",
    });
  }

  function toggleSettings(navigator) {
    if (settingsState?.dialog.classList.contains("open")) {
      closeSettings();
      return;
    }
    openSettings(navigator);
  }

  function closeSettings({ restoreFocus = true } = {}) {
    if (!settingsState?.dialog.classList.contains("open")) {
      return;
    }

    closePowerBrowserModal(settingsState.dialog, { restoreFocus });
    if (
      !restoreFocus &&
      settingsState.dialog.contains(document.activeElement)
    ) {
      document.activeElement.blur?.();
    }
  }

  function handleSettingsGlobalShortcut(event, navigator) {
    const settingsOpen = settingsState?.dialog.classList.contains("open");
    const modelSearchOpen =
      modelSearchState?.dialog.classList.contains("open");
    const closeShortcut = String(
      getSettingValue("extraDialogCloseShortcut") || "",
    );

    if (
      (settingsOpen || modelSearchOpen) &&
      shortcutMatchesEvent(closeShortcut, event)
    ) {
      event.preventDefault();
      closeSettings();
      closeModelSearch();
      return;
    }

    const tagName = event.target?.tagName;
    if (
      ["INPUT", "TEXTAREA", "SELECT"].includes(tagName) ||
      event.target?.isContentEditable
    ) {
      return;
    }

    if (
      shortcutMatchesEvent(
        String(getSettingValue("extraMenuToggleShortcut") || ""),
        event,
      )
    ) {
      event.preventDefault();
      togglePersistentNavigatorVisibility(navigator);
    }
  }

  /**
   * Applies settings changed by another Power Browser tab to this page.
   *
   * Local changes are already applied by the settings controls and are ignored
   * here to prevent duplicate work.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function initializeSettingSynchronization(navigator) {
    if (typeof globalThis.GM_addValueChangeListener !== "function") {
      return;
    }

    SettingsDefinitions.forEach((definition) => {
      globalThis.GM_addValueChangeListener(
        definition.key,
        (_key, _oldValue, _newValue, remote) => {
          if (!remote) {
            return;
          }

          const value = getSettingValue(definition.key);
          applySettingChange(navigator, definition, value);

          if (
            settingsState?.dialog.classList.contains("open")
          ) {
            renderSettingsTab(navigator);
          }
        },
      );
    });
    globalThis.GM_addValueChangeListener(
      "powerBrowserApplicationProfiles",
      (_key, _oldValue, _newValue, remote) => {
        if (!remote) {
          return;
        }
        applyEffectiveSettings(navigator);
        if (settingsState?.dialog.classList.contains("open")) {
          renderSettingsTab(navigator);
        }
      },
    );
    globalThis.GM_addValueChangeListener(
      "powerBrowserSettingsWriteScope",
      (_key, _oldValue, _newValue, remote) => {
        if (!remote || !settingsState) {
          return;
        }
        if (settingsState.dialog.classList.contains("open")) {
          renderSettingsTab(navigator);
        } else {
          renderSettingsScopeControl();
        }
      },
    );
    globalThis.GM_addValueChangeListener(
      POWER_BROWSER_NAVIGATION_HIDDEN_KEY,
      (_key, _oldValue, newValue, remote) => {
        if (remote) {
          applyPersistentNavigatorVisibility(navigator, newValue);
        }
      },
    );
  }

  function initializeSettings(navigator) {
    const button = document.getElementById("settingsButton");

    if (!button) {
      return;
    }

    button.disabled = false;
    button.classList.remove(NAV_DISABLED_CLASS);
    button.setAttribute("aria-disabled", "false");
    setNavigatorTooltip(button, "Power Browser settings");
    button.addEventListener("click", () => toggleSettings(navigator));

    if (typeof GM_registerMenuCommand === "function") {
      GM_registerMenuCommand("Open Power Browser settings", () =>
        openSettings(navigator),
      );
    }

    document.addEventListener("keydown", (event) =>
      handleSettingsGlobalShortcut(event, navigator),
    );
    initializeSettingSynchronization(navigator);
    applyAppearanceSettings(navigator);
    applyNavigatorVisibilitySettings(navigator);
    applyPersistentNavigatorVisibility(
      navigator,
      GM_getValue(POWER_BROWSER_NAVIGATION_HIDDEN_KEY, false),
    );
  }

  function initializeHoldToHideMenu(navigator) {
    let hideActive = false;

    const showMenu = () => {
      navigator.navigatorBar.classList.remove(
        "power-browser-shift-hidden-v2",
      );
      hideActive = false;
    };

    document.addEventListener("keydown", (event) => {
      const shortcut = String(
        getSettingValue("extraMenuHideModifier") || "",
      );

      if (
        !hideActive &&
        shortcutMatchesEvent(shortcut, event)
      ) {
        navigator.navigatorBar.classList.add(
          "power-browser-shift-hidden-v2",
        );
        hideActive = true;
      }
    });

    document.addEventListener("keyup", (event) => {
      if (!hideActive) {
        return;
      }

      const shortcutParts = String(
        getSettingValue("extraMenuHideModifier") || "",
      )
        .split("+")
        .map((part) => part.trim().toLowerCase())
        .filter(Boolean);
      const releasedKeyAliases = {
        control: ["control", "ctrl"],
        meta: ["meta", "cmd", "command"],
        alt: ["alt", "option"],
        shift: ["shift"],
      };
      const releasedKey = event.key.toLowerCase();
      const aliases = releasedKeyAliases[releasedKey] || [releasedKey];

      if (aliases.some((key) => shortcutParts.includes(key))) {
        showMenu();
      }
    });
    window.addEventListener("blur", showMenu);
  }

  /**
   * Enable a navigator link after its destination is known.
   * @param {object} navigator
   * @param {string} id
   * @param {string|null} href
   * @param {boolean} [visible]
   */
