  function isPointNearNavigationElement(x, y, element, margin = 16) {
    const rect = element.getBoundingClientRect();
    return (
      x >= rect.left - margin &&
      x <= rect.right + margin &&
      y >= rect.top - margin &&
      y <= rect.bottom + margin
    );
  }

  /**
   * Sets the tooltip of a navigator bar control. The bar shows it on hover
   * and keyboard focus; it replaces the native title tooltip.
   *
   * @param {HTMLElement} control
   * @param {string|null} text
   * @returns {void}
   */
  function setNavigatorTooltip(control, text) {
    control.removeAttribute("title");
    if (text) {
      control.dataset.powerBrowserTooltip = text;
    } else {
      delete control.dataset.powerBrowserTooltip;
    }
  }

  function isNavigatorElementShown(element) {
    return (
      !element.hidden &&
      !element.classList.contains("power-browser-hidden-v2") &&
      !element.classList.contains("power-browser-setting-hidden-v2")
    );
  }

  /**
   * Creates a dock control with its icon and a label. The label stays the
   * accessible name when the bar shows icons only.
   */
  function createNavigatorControl(tagName, id, label, icon, showLabel) {
    const control = el(tagName, {
      id,
      className: [
        "power-browser-nav-item-v2",
        showLabel ? "power-browser-nav-labelled-v2" : "",
      ]
        .filter(Boolean)
        .join(" "),
    });
    control.innerHTML = `${icon}<span class="power-browser-nav-label-v2">${label}</span>`;
    if (tagName === "button") {
      control.type = "button";
    }
    setNavigatorTooltip(control, label);
    return control;
  }

  /**
   * Shows one tooltip below the hovered or keyboard-focused control of the
   * bar, kept inside the viewport. It hides on Escape, on click and when
   * the pointer leaves both the control and the tooltip.
   */
  function initializeNavigatorTooltip(navigatorBar, dropdown, stateSwitcher) {
    const tooltip = el("divider", {
      id: "power-browser-nav-tooltip-v2",
      className: "power-browser-nav-tooltip-v2",
      role: "tooltip",
      hidden: true,
    });
    navigatorBar.appendChild(tooltip);
    let target = null;
    let hideTimer = null;

    const clearHideTimer = () => {
      window.clearTimeout(hideTimer);
      hideTimer = null;
    };
    const hide = () => {
      clearHideTimer();
      if (target?.getAttribute("aria-describedby") === tooltip.id) {
        target.removeAttribute("aria-describedby");
      }
      target = null;
      tooltip.hidden = true;
    };
    const getText = (control) => {
      const text = control.dataset.powerBrowserTooltip || "";
      const label = control.querySelector(".power-browser-nav-label-v2");
      const labelShown = Boolean(label && label.offsetWidth > 1);
      // A tooltip that only repeats a visible label adds nothing.
      return labelShown && label.textContent.trim() === text ? "" : text;
    };
    const show = (control) => {
      clearHideTimer();
      const text = getText(control);
      if (
        !text ||
        (stateSwitcher.contains(control) &&
          (stateSwitcher.classList.contains("open") ||
            stateSwitcher.dataset.status !== "ready"))
      ) {
        hide();
        return;
      }
      if (target !== control) {
        hide();
      }
      target = control;
      tooltip.textContent = text;
      tooltip.hidden = false;
      if (!control.hasAttribute("aria-describedby")) {
        control.setAttribute("aria-describedby", tooltip.id);
      }
      const barRect = navigatorBar.getBoundingClientRect();
      const controlRect = control.getBoundingClientRect();
      const margin = 8;
      const left = Math.max(
        margin,
        Math.min(
          controlRect.left + controlRect.width / 2 - tooltip.offsetWidth / 2,
          window.innerWidth - margin - tooltip.offsetWidth,
        ),
      );
      tooltip.style.left = `${left - barRect.left}px`;
      tooltip.style.top = `${controlRect.bottom - barRect.top + 10}px`;
    };
    const scheduleHide = () => {
      clearHideTimer();
      hideTimer = window.setTimeout(hide, 120);
    };
    const findControl = (node) =>
      node instanceof Element
        ? node.closest("[data-power-browser-tooltip]")
        : null;

    dropdown.addEventListener("pointerover", (event) => {
      const control = findControl(event.target);
      if (control && dropdown.contains(control)) {
        show(control);
      }
    });
    dropdown.addEventListener("pointerout", (event) => {
      if (
        target &&
        !target.contains(event.relatedTarget) &&
        !tooltip.contains(event.relatedTarget)
      ) {
        scheduleHide();
      }
    });
    tooltip.addEventListener("pointerenter", clearHideTimer);
    tooltip.addEventListener("pointerleave", scheduleHide);
    dropdown.addEventListener("focusin", (event) => {
      const control = findControl(event.target);
      if (control?.matches(":focus-visible")) {
        show(control);
      }
    });
    dropdown.addEventListener("focusout", hide);
    dropdown.addEventListener("click", hide);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && target) {
        hide();
      }
    });
    window.addEventListener("scroll", hide, { capture: true, passive: true });
    window.addEventListener("resize", hide);

    return {
      tooltip,
      // Shows a changed tooltip, such as the bearer copy feedback, while
      // its control is still hovered or focused.
      refresh(control) {
        if (
          control === target ||
          control.matches(":hover, :focus-visible")
        ) {
          show(control);
        }
      },
    };
  }

  function initializeNavigator() {
    const navigatorBar = el("divider", {
      id: "navigatorBar",
      className: "nav-container-1c7b2759-c793-4d17-b89b-1da6c5c5cf5b",
      "aria-busy": "true",
    });
    const dropdown = el("divider", {
      id: "dropdownMenu",
      className: "dropdown-1aaab757-b16d-413a-9499-a72197bb1732",
    });

    const autoHideHandle = el(
      "button",
      {
        type: "button",
        className: "power-browser-navigation-handle-v2",
        hidden: true,
        "aria-controls": dropdown.id,
        "aria-expanded": "false",
        "aria-label": "Reveal navigation bar",
      },
      el("span", {
        className: "power-browser-navigation-handle-tab-v2",
        innerHTML: SvgIcons.chevronDown,
      }),
    );

    let autoHideCloseTimer = null;
    const clearAutoHideCloseTimer = () => {
      if (autoHideCloseTimer !== null) {
        window.clearTimeout(autoHideCloseTimer);
        autoHideCloseTimer = null;
      }
    };
    const setAutoHideOpen = (open) => {
      clearAutoHideCloseTimer();
      const expanded =
        navigatorBar.classList.contains(
          "power-browser-navigation-auto-hide-v2",
        ) && Boolean(open);
      navigatorBar.classList.toggle(
        "power-browser-navigation-open-v2",
        expanded,
      );
      autoHideHandle.setAttribute("aria-expanded", String(expanded));
      autoHideHandle.setAttribute(
        "aria-label",
        expanded ? "Navigation bar revealed" : "Reveal navigation bar",
      );
    };

    const isPointerNearNavigation = (event) => {
      const proximityElements = navigatorBar.classList.contains(
        "power-browser-navigation-open-v2",
      )
        ? [autoHideHandle, dropdown]
        : [autoHideHandle];
      return proximityElements.some((element) =>
        isPointNearNavigationElement(
          event.clientX,
          event.clientY,
          element,
        ),
      );
    };
    const scheduleAutoHideClose = () => {
      clearAutoHideCloseTimer();
      autoHideCloseTimer = window.setTimeout(() => {
        autoHideCloseTimer = null;
        if (!navigatorBar.contains(document.activeElement)) {
          setAutoHideOpen(false);
        }
      }, 160);
    };

    navigatorBar.addEventListener("pointerenter", () => setAutoHideOpen(true));
    navigatorBar.addEventListener("pointerleave", (event) => {
      if (isPointerNearNavigation(event)) {
        clearAutoHideCloseTimer();
        return;
      }
      scheduleAutoHideClose();
    });
    document.addEventListener("pointermove", (event) => {
      if (
        !navigatorBar.classList.contains(
          "power-browser-navigation-auto-hide-v2",
        ) ||
        navigatorBar.contains(document.activeElement)
      ) {
        return;
      }

      if (isPointerNearNavigation(event)) {
        setAutoHideOpen(true);
      } else if (
        navigatorBar.classList.contains(
          "power-browser-navigation-open-v2",
        ) &&
        autoHideCloseTimer === null
      ) {
        scheduleAutoHideClose();
      }
    });
    navigatorBar.addEventListener("focusin", () => setAutoHideOpen(true));
    navigatorBar.addEventListener("focusout", (event) => {
      if (!navigatorBar.contains(event.relatedTarget)) {
        scheduleAutoHideClose();
      }
    });
    autoHideHandle.addEventListener("click", () => setAutoHideOpen(true));

    const controls = new Map();
    const groups = new Map(
      NavigatorGroups.map((group) => [
        group,
        el("divider", {
          className: "power-browser-dock-group-v2",
          dataset: { group },
        }),
      ]),
    );

    NavigatorItems.forEach((item) => {
      const control = createNavigatorControl(
        item.button ? "button" : "a",
        item.id,
        item.label,
        item.icon,
        item.showLabel ?? item.group === "destinations",
      );
      setNavigatorControlDisabled(control, true);

      if (item.dynamic) {
        control.classList.add("power-browser-hidden-v2");
      }

      groups.get(item.group).appendChild(control);
      controls.set(item.id, control);
    });

    const stateSwitcher = el("div", {
      id: "sandboxSwitcher",
      className: "power-browser-state-switcher-v2",
    });
    const stateToggle = el("button", {
      type: "button",
      className:
        "power-browser-nav-item-v2 power-browser-nav-labelled-v2 power-browser-state-toggle-v2",
      "aria-expanded": "false",
      "aria-label": "Sandbox switcher",
      innerHTML: `${SvgIcons.switch}<span class="power-browser-nav-label-v2 power-browser-state-toggle-label-v2">Sandbox switcher</span><span class="power-browser-state-toggle-chevron-v2">${SvgIcons.chevronDown}</span>`,
    });
    setNavigatorControlDisabled(stateToggle, true);
    const stateToggleLabel = stateToggle.querySelector(
      ".power-browser-state-toggle-label-v2",
    );
    const stateMenu = el("div", {
      id: "power-browser-state-menu-v2",
      className: "power-browser-state-menu-v2",
    });
    stateToggle.setAttribute("aria-controls", stateMenu.id);

    const stateStatusMessage = el("span", {
      textContent: "Loading sandbox information…",
    });
    const stateRetryButton = el("button", {
      type: "button",
      className: "power-browser-button-v2",
      textContent: "Retry",
      onClick: () => {
        void retryApplicationSwitcherAuthentication();
      },
    });
    const openMyBettyButton = el("button", {
      type: "button",
      className: "power-browser-button-v2",
      textContent: "Open My Betty",
      onClick: () => {
        const url = "https://my.bettyblocks.com";
        if (typeof globalThis.GM_openInTab === "function") {
          globalThis.GM_openInTab(url, {
            active: true,
            insert: true,
          });
        } else {
          window.open(url, "_blank", "noopener,noreferrer");
        }
      },
    });
    const stateStatusPopover = el(
      "div",
      {
        id: "power-browser-state-status-v2",
        className: "power-browser-state-status-v2",
        role: "status",
        "aria-live": "polite",
      },
      [
        el("strong", { textContent: "Sandbox switcher" }),
        stateStatusMessage,
        el("div", { className: "power-browser-state-status-actions-v2" }, [
          stateRetryButton,
          openMyBettyButton,
        ]),
      ],
    );

    stateToggle.addEventListener("click", () => {
      const isOpen = stateSwitcher.classList.toggle("open");
      stateToggle.setAttribute("aria-expanded", String(isOpen));
    });
    stateToggle.setAttribute("aria-describedby", stateStatusPopover.id);
    stateSwitcher.append(stateToggle, stateMenu, stateStatusPopover);

    const environmentBadge = el("span", {
      id: "environmentBadge",
      className: "power-browser-environment-badge-v2",
      hidden: true,
    });
    groups.get("context").append(stateSwitcher, environmentBadge);

    const settingsButton = createNavigatorControl(
      "button",
      "settingsButton",
      "Settings",
      SvgIcons.settings,
      false,
    );
    settingsButton.disabled = true;
    settingsButton.classList.add(NAV_DISABLED_CLASS);
    groups.get("tools").appendChild(settingsButton);

    dropdown.append(...groups.values());
    navigatorBar.append(dropdown, autoHideHandle);
    (document.body || document.documentElement).appendChild(navigatorBar);

    const tooltip = initializeNavigatorTooltip(
      navigatorBar,
      dropdown,
      stateSwitcher,
    );
    const updateDockGroups = () => {
      const items = [...groups].flatMap(([group, element]) =>
        [...element.children].map((child) => ({
          group,
          visible: isNavigatorElementShown(child),
        })),
      );
      const divided = new Set(getDockDividerGroups(NavigatorGroups, items));
      groups.forEach((element, group) => {
        const empty = !items.some(
          (item) => item.group === group && item.visible,
        );
        if (element.hidden !== empty) {
          element.hidden = empty;
        }
        element.classList.toggle(
          "power-browser-dock-group-divided-v2",
          divided.has(group),
        );
      });
      markWrappedDockGroups();
    };
    // On a narrow page the dock wraps; a group that starts a new line hides
    // its divider but keeps the space, so the wrapping does not change.
    const markWrappedDockGroups = () => {
      let previousTop = null;
      groups.forEach((element) => {
        if (element.hidden) {
          return;
        }
        element.classList.toggle(
          "power-browser-dock-group-wrapped-v2",
          previousTop !== null && element.offsetTop > previousTop + 4,
        );
        previousTop = element.offsetTop;
      });
    };
    new ResizeObserver(markWrappedDockGroups).observe(dropdown);
    new MutationObserver((records) => {
      updateDockGroups();
      records
        .filter(
          ({ attributeName }) =>
            attributeName === "data-power-browser-tooltip",
        )
        // After the click that changed the text has finished, because the
        // click itself hides the tooltip.
        .forEach(({ target }) =>
          window.setTimeout(() => tooltip.refresh(target), 0),
        );
    }).observe(dropdown, {
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "hidden", "data-power-browser-tooltip"],
    });
    updateDockGroups();

    document.addEventListener("click", (event) => {
      if (!stateSwitcher.contains(event.target)) {
        stateSwitcher.classList.remove("open");
        stateToggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && stateSwitcher.classList.contains("open")) {
        stateSwitcher.classList.remove("open");
        stateToggle.setAttribute("aria-expanded", "false");
        stateToggle.focus();
      }
    });

    return {
      navigatorBar,
      autoHideHandle,
      dropdown,
      controls,
      stateSwitcher,
      stateToggle,
      stateToggleLabel,
      stateMenu,
      stateStatusPopover,
      stateStatusMessage,
      stateRetryButton,
      environmentBadge,
    };
  }

