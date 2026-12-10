  /**
   * Effects that bring the page in line with the stored settings. Each effect
   * reads the current settings itself, except the per-setting effects that
   * receive the changed value.
   */
  const settingChangeEffects = {
    appearance: (navigator) => applyAppearanceSettings(navigator),
    navigatorVisibility: (navigator) =>
      applyNavigatorVisibilitySettings(navigator),
    environmentBadge: (navigator, value) => {
      const showEnvironmentBadge = Boolean(value);
      navigator.environmentBadge.hidden = !showEnvironmentBadge;
      if (showEnvironmentBadge) {
        navigator.navigatorBar.dataset.environment =
          navigator.navigatorBar.dataset.currentEnvironment || "unknown";
      } else {
        delete navigator.navigatorBar.dataset.environment;
      }
    },
    featureFlags: () => {
      if (currentPowerBrowserContext?.siteType) {
        applyFeatureFlagSettings(currentPowerBrowserContext.siteType);
      }
    },
    hotfixCookie: (_navigator, value) =>
      applyBetty5Setting("extraHotfix", value),
    advancedModeCookie: (_navigator, value) =>
      applyBetty5Setting("extraAdvancedMode", value),
    hotfixMenu: () => applyHotfixMenuState(),
    actionHighlighting: () => applyBetty5ActionHighlighting(),
    passwordRevealer: () => applyBetty5PasswordRevealer(),
    variableSearch: () => applyBetty5VariableSearch(),
    modernBackoffice: () => applyBetty5ModernBackofficeSetting(),
    uiBuilderMask: () => applyUiBuilderMaskSetting(),
    logDownloader: () => syncNextgenLogDownloader(),
    actionPlayground: () => applyNextgenActionPlaygroundSetting(),
    actionTypeIcons: () => applyNextgenActionTypeIconsSetting(),
    alwaysShowActionName: () => applyNextgenAlwaysShowActionNameSetting(),
    subActionAutoName: () => applyNextgenSubActionAutoNameSetting(),
    actionStepTools: () => applyNextgenDuplicateActionStepSetting(),
    pasteShortcut: () => resetNextgenActionStepPasteShortcut(),
    actionStepHistory: () => applyNextgenActionStepHistorySetting(),
    quickSwitcherResults: () => {
      if (modelSearchState?.dialog.classList.contains("open")) {
        renderModelSearchResults();
      }
    },
    quickSwitcherShortcut: (navigator, value) => {
      if (modelSearchState) {
        modelSearchState.shortcut.textContent = String(value || "");
      }
      const searchButton = navigator.controls.get(
        "buttonRuntimeModelSearch",
      );
      if (searchButton) {
        setNavigatorTooltip(
          searchButton,
          `Quick switcher+ (${value || "No shortcut"})`,
        );
      }
    },
  };

  /**
   * Setting keys and the effects, in order, that apply them. Keys ending in
   * "Hidden" or starting with "nextgenNavigation" also update the navigator
   * visibility, and settings with a feature flag update the flags.
   */
  const settingChangeEffectsByKey = {
    themeMode: ["appearance", "modernBackoffice"],
    iconOnlyMode: ["appearance"],
    navigationBarStyle: ["appearance"],
    settingsDialogSize: ["appearance"],
    settingsTextSize: ["appearance"],
    sandboxSwitcherShowApplicationName: ["appearance"],
    buttonB5Models: ["navigatorVisibility"],
    buttonB5Monitoring: ["navigatorVisibility"],
    environmentSafetyBadge: ["environmentBadge"],
    extraHotfix: ["hotfixCookie", "hotfixMenu"],
    extraAdvancedMode: ["advancedModeCookie"],
    extraB5Highlighting: ["actionHighlighting"],
    extraB5PasswordRevealer: ["passwordRevealer"],
    extraB5VariableSearch: ["variableSearch"],
    extraB5ModernBackoffice: ["modernBackoffice"],
    extraPageUIRemoveUneditableLayer: ["uiBuilderMask"],
    nextgenLogDumpDownloader: ["logDownloader"],
    nextgenEditableActionPlayground: ["actionPlayground"],
    nextgenActionTypeIcons: ["actionTypeIcons"],
    nextgenAlwaysShowActionName: ["alwaysShowActionName"],
    nextgenSubActionAutoName: ["subActionAutoName"],
    nextgenDuplicateActionStep: ["actionStepTools"],
    nextgenActionStepQuickActions: ["actionStepTools"],
    nextgenActionStepCopyPaste: ["actionStepTools"],
    nextgenActionStepPasteShortcut: ["pasteShortcut"],
    nextgenActionStepHistory: ["actionStepHistory"],
    nextgenActionStepHistoryLength: ["actionStepHistory"],
    runtimeSearchResultTypes: ["quickSwitcherResults"],
    extraModelSearchShortcut: ["quickSwitcherShortcut"],
  };

  function getSettingChangeEffects(definition) {
    const effects = [...(settingChangeEffectsByKey[definition.key] || [])];
    if (
      definition.key.endsWith("Hidden") ||
      definition.key.startsWith("nextgenNavigation")
    ) {
      effects.push("navigatorVisibility");
    }
    if (definition.flag) {
      effects.push("featureFlags");
    }
    return [...new Set(effects)];
  }

  function applySettingChange(navigator, definition, value) {
    getSettingChangeEffects(definition).forEach((effect) =>
      settingChangeEffects[effect](navigator, value),
    );
  }

  /**
   * Applies several settings, running each distinct effect once, at the
   * position of the first setting that needs it.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {object[]} definitions
   * @returns {void}
   */
  function applySettingChanges(navigator, definitions) {
    const applied = new Set();
    definitions.forEach((definition) => {
      const value = getSettingValue(definition.key);
      getSettingChangeEffects(definition).forEach((effect) => {
        if (!applied.has(effect)) {
          applied.add(effect);
          settingChangeEffects[effect](navigator, value);
        }
      });
    });
  }

  function applyEffectiveSettings(navigator) {
    applySettingChanges(navigator, SettingsDefinitions);
  }

  function formatShortcutEvent(event) {
    if (["Control", "Shift", "Alt", "Meta"].includes(event.key)) {
      return null;
    }

    const parts = [];
    if (event.ctrlKey) parts.push("Ctrl");
    if (event.metaKey) parts.push("Meta");
    if (event.altKey) parts.push("Alt");
    if (event.shiftKey) parts.push("Shift");
    parts.push(event.key.length === 1 ? event.key.toUpperCase() : event.key);
    return parts.join("+");
  }

