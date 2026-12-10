  /**
   * Creates an element, applies its properties in order and appends children.
   *
   * `dataset` is merged into the data attributes, `role` and hyphenated keys
   * such as `aria-label` become attributes, `on<Event>` functions become
   * listeners and every other key is assigned as a property. Null and
   * undefined values are skipped, as are null, undefined and false children.
   *
   * @param {string} tag
   * @param {Record<string, unknown>} [props]
   * @param {Node|string|false|null|undefined|Array<Node|string|false|null|undefined>} [children]
   * @returns {HTMLElement}
   */
  function el(tag, props = {}, children = []) {
    const element = document.createElement(tag);
    Object.entries(props).forEach(([key, value]) => {
      if (value === null || value === undefined) {
        return;
      }
      if (key === "dataset") {
        Object.assign(element.dataset, value);
      } else if (key === "role" || key.includes("-")) {
        element.setAttribute(key, value);
      } else if (/^on[A-Z]/.test(key)) {
        element.addEventListener(key.slice(2).toLowerCase(), value);
      } else {
        element[key] = value;
      }
    });
    element.append(
      ...[children]
        .flat(Infinity)
        .filter((child) => child !== null && child !== undefined && child !== false),
    );
    return element;
  }

  const powerBrowserModalStates = new WeakMap();
  const powerBrowserActiveModals = new Set();
  const powerBrowserBackgroundStates = new Map();
  let powerBrowserLiveRegion = null;
  let powerBrowserDocumentScrollState = null;
  const POWER_BROWSER_SCROLL_LOCK_STYLES = [
    ["documentElement", "overflow", "hidden"],
    ["documentElement", "overscroll-behavior", "none"],
    ["body", "overflow", "hidden"],
    ["body", "overscroll-behavior", "none"],
  ];

  function capturePowerBrowserStyle(element, property) {
    return {
      value: element.style.getPropertyValue(property),
      priority: element.style.getPropertyPriority(property),
    };
  }

  function restorePowerBrowserStyle(element, property, state) {
    if (state.value) {
      element.style.setProperty(
        property,
        state.value,
        state.priority,
      );
      return;
    }
    element.style.removeProperty(property);
  }

  function lockPowerBrowserDocumentScroll() {
    if (powerBrowserDocumentScrollState) {
      return;
    }
    powerBrowserDocumentScrollState = POWER_BROWSER_SCROLL_LOCK_STYLES.map(
      ([element, property]) =>
        capturePowerBrowserStyle(document[element], property),
    );
    POWER_BROWSER_SCROLL_LOCK_STYLES.forEach(([element, property, value]) =>
      document[element].style.setProperty(property, value, "important"),
    );
  }

  function unlockPowerBrowserDocumentScroll() {
    if (!powerBrowserDocumentScrollState) {
      return;
    }
    POWER_BROWSER_SCROLL_LOCK_STYLES.forEach(([element, property], index) =>
      restorePowerBrowserStyle(
        document[element],
        property,
        powerBrowserDocumentScrollState[index],
      ),
    );
    powerBrowserDocumentScrollState = null;
  }

  function restorePowerBrowserBackground() {
    powerBrowserBackgroundStates.forEach((wasInert, element) => {
      if (element.isConnected) {
        element.inert = wasInert;
      }
    });
    powerBrowserBackgroundStates.clear();
  }

  function updatePowerBrowserModalIsolation() {
    restorePowerBrowserBackground();
    if (!powerBrowserActiveModals.size) {
      unlockPowerBrowserDocumentScroll();
      return;
    }

    lockPowerBrowserDocumentScroll();
    const modalElements = [];
    powerBrowserActiveModals.forEach((dialog) => {
      const state = powerBrowserModalStates.get(dialog);
      modalElements.push(dialog);
      if (state?.overlay) {
        modalElements.push(state.overlay);
      }
    });

    [...document.body.children].forEach((element) => {
      const containsModal = modalElements.some(
        (modalElement) =>
          modalElement === element || element.contains(modalElement),
      );
      if (containsModal || element === powerBrowserLiveRegion) {
        return;
      }
      powerBrowserBackgroundStates.set(element, element.inert);
      element.inert = true;
    });
  }

  function getPowerBrowserFocusableElements(dialog) {
    return [...dialog.querySelectorAll(
      'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
    )].filter(
      (element) =>
        element instanceof window.HTMLElement &&
        !element.hidden &&
        element.getClientRects().length > 0,
    );
  }

  function ensurePowerBrowserLiveRegion() {
    if (powerBrowserLiveRegion?.isConnected) {
      return powerBrowserLiveRegion;
    }
    powerBrowserLiveRegion = document.createElement("div");
    powerBrowserLiveRegion.className = "power-browser-sr-only-v2";
    powerBrowserLiveRegion.setAttribute("role", "status");
    powerBrowserLiveRegion.setAttribute("aria-live", "polite");
    powerBrowserLiveRegion.setAttribute("aria-atomic", "true");
    document.body.appendChild(powerBrowserLiveRegion);
    return powerBrowserLiveRegion;
  }

  function announcePowerBrowser(message, priority = "polite") {
    const region = ensurePowerBrowserLiveRegion();
    region.setAttribute("aria-live", priority);
    region.textContent = "";
    window.setTimeout(() => {
      region.textContent = String(message || "");
    }, 0);
  }

  /**
   * Opens a dialog as a modal: traps focus, isolates the page and closes on
   * Escape. With `toggleOpenClass`, the dialog and overlay also carry the
   * `open` class while the modal is open.
   */
  function openPowerBrowserModal({
    dialog,
    overlay = null,
    close,
    initialFocus = null,
    announcement = "",
    toggleOpenClass = false,
  }) {
    closePowerBrowserModal(dialog, { restoreFocus: false });
    if (toggleOpenClass) {
      overlay?.classList.add("open");
      dialog.classList.add("open");
    }
    const previouslyFocused =
      document.activeElement instanceof window.HTMLElement
        ? document.activeElement
        : null;
    const focusInitialTarget = () => {
      const target =
        (typeof initialFocus === "function"
          ? initialFocus()
          : initialFocus) ||
        getPowerBrowserFocusableElements(dialog)[0] ||
        dialog;
      target.focus?.();
    };
    const handleKeydown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close();
        return;
      }
      if (event.key !== "Tab") {
        return;
      }
      const focusable = getPowerBrowserFocusableElements(dialog);
      if (!focusable.length) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    };
    const handleFocusIn = (event) => {
      if (!dialog.contains(event.target)) {
        focusInitialTarget();
      }
    };
    dialog.tabIndex = -1;
    dialog.setAttribute("aria-hidden", "false");
    overlay?.setAttribute("aria-hidden", "false");
    document.addEventListener("keydown", handleKeydown, true);
    document.addEventListener("focusin", handleFocusIn, true);
    powerBrowserModalStates.set(dialog, {
      previouslyFocused,
      overlay,
      toggleOpenClass,
      handleKeydown,
      handleFocusIn,
    });
    powerBrowserActiveModals.add(dialog);
    updatePowerBrowserModalIsolation();
    window.setTimeout(focusInitialTarget, 0);
    if (announcement) {
      announcePowerBrowser(announcement);
    }
  }

  function closePowerBrowserModal(
    dialog,
    { restoreFocus = true } = {},
  ) {
    const state = dialog
      ? powerBrowserModalStates.get(dialog)
      : null;
    if (!dialog || !state) {
      return;
    }
    if (state.toggleOpenClass) {
      state.overlay?.classList.remove("open");
      dialog.classList.remove("open");
    }
    document.removeEventListener(
      "keydown",
      state.handleKeydown,
      true,
    );
    document.removeEventListener(
      "focusin",
      state.handleFocusIn,
      true,
    );
    dialog.setAttribute("aria-hidden", "true");
    state.overlay?.setAttribute("aria-hidden", "true");
    powerBrowserModalStates.delete(dialog);
    powerBrowserActiveModals.delete(dialog);
    updatePowerBrowserModalIsolation();
    if (restoreFocus && state.previouslyFocused?.isConnected) {
      state.previouslyFocused.focus();
    }
  }
