  function configureNavigator(
    navigator,
    { artifactData, siteType, identifier, applicationFamily = null },
  ) {
    if (!identifier) {
      reportPowerBrowserHealthIssue(
        "navigator",
        "The current application identifier is unavailable; navigation links cannot be configured.",
      );
      return;
    }

    const environmentPrefix = getEnvironmentPrefix();
    const builderOrigin = getBettyBuilderOrigin(identifier);
    const runtimeHost = `${identifier}.${environmentPrefix}betty.app`;
    const applicationId = getApplicationId(
      artifactData,
      applicationFamily,
      identifier,
    );

    updateNavigatorLink(
      navigator,
      "organizationButton",
      `https://my.${environmentPrefix}bettyblocks.com/applications/${identifier}`,
    );
    updateNavigatorLink(
      navigator,
      "homePageButton",
      `https://${runtimeHost}/`,
    );
    updateNavigatorLink(
      navigator,
      "backOfficeButton",
      `${builderOrigin}/`,
    );
    updateNavigatorLink(
      navigator,
      "b5Models",
      `${builderOrigin}/#models`,
    );
    updateNavigatorLink(
      navigator,
      "monitoringButton",
      `${builderOrigin}/monitoring`,
    );
    updateNavigatorLink(
      navigator,
      "playgroundButton",
      applicationId
        ? `https://${runtimeHost}/api/runtime/${applicationId}`
        : null,
    );

    ["buttonRuntime", "buttonPagebuilder", "buttonProcoderMode"].forEach(
      (id) => updateNavigatorLink(navigator, id, null, false),
    );
    const builderNavigationDestinations = {
      nextgenActionsButton: "/app/actions",
      nextgenPagesButton: "/app/pages",
      nextgenModelsButton: "/app/models",
      nextgenLogsButton: "/app/logs",
      nextgenConfigurationsButton: "/app/configurations",
      nextgenRolesButton: "/app/roles",
      nextgenTranslationsButton: "/app/translations",
      nextgenThemeBuilderButton: "/app/theme-builder",
    };
    Object.entries(builderNavigationDestinations).forEach(
      ([controlId, path]) =>
        updateNavigatorLink(
          navigator,
          controlId,
          `${builderOrigin}${path}`,
          true,
        ),
    );

    const builderPageId = getBuilderPageId();

    if (siteType === SiteType.NEXTGEN && builderPageId) {
      const endpoint = normalizeEndpoints(artifactData?.endpoints).find(
        (candidate) =>
          candidate?.id === builderPageId ||
          candidate?.pageId === builderPageId,
      );
      const runtimeHref = endpoint?.url
        ? `https://${runtimeHost}${endpoint.url}`
        : null;

      updateNavigatorLink(
        navigator,
        "buttonRuntime",
        runtimeHref,
        true,
      );

      if (location.pathname.includes("/page-builder/")) {
        updateNavigatorLink(
          navigator,
          "buttonProcoderMode",
          location.href.replace("/page-builder/", "/pro-coder-mode/"),
          true,
        );
      } else {
        updateNavigatorLink(
          navigator,
          "buttonPagebuilder",
          location.href.replace("/pro-coder-mode/", "/page-builder/"),
          true,
        );
      }
    }

    if (siteType === SiteType.RUNTIME) {
      const endpoint = getCurrentEndpoint(artifactData);
      const pageBuilderId = endpoint?.id || endpoint?.pageId;
      updateNavigatorLink(
        navigator,
        "buttonPagebuilder",
        pageBuilderId
          ? `${builderOrigin}/app/page-builder/${pageBuilderId}`
          : null,
        true,
      );
      configureBearerButton(navigator, true);
    } else {
      configureBearerButton(navigator, false);
    }
    configureRuntimeInspectorButton(navigator, siteType === SiteType.RUNTIME);

    markCurrentNavigatorDestination(navigator, location.href);
    navigator.navigatorBar.setAttribute("aria-busy", "false");
  }

  /**
   * Marks the visible destination that the current page belongs to with
   * aria-current, or no destination when none matches.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @param {string} currentHref
   * @returns {void}
   */
  function markCurrentNavigatorDestination(navigator, currentHref) {
    const candidates = [];
    navigator.controls.forEach((control, id) => {
      control.removeAttribute("aria-current");
      if (
        control.tagName === "A" &&
        control.hasAttribute("href") &&
        !control.classList.contains("power-browser-hidden-v2") &&
        !control.classList.contains(NAV_DISABLED_CLASS)
      ) {
        candidates.push({ id, href: control.href });
      }
    });
    const currentId = findCurrentNavigatorDestination(
      candidates,
      currentHref,
    );
    navigator.controls
      .get(currentId)
      ?.setAttribute("aria-current", "page");
  }

  function sortApplicationFamily(applicationFamily) {
    const applications = toApplicationFamilyList(applicationFamily).filter(
      (application) => application?.id && application?.identifier,
    );
    const applicationsById = new Map(
      applications.map((application) => [String(application.id), application]),
    );
    const childrenByParentId = new Map();
    const roots = [];
    const compareApplications = (left, right) =>
      String(left.insertedAt || "").localeCompare(
        String(right.insertedAt || ""),
      ) || String(left.name || left.identifier).localeCompare(
        String(right.name || right.identifier),
      );

    applications.forEach((application) => {
      const parentId = application.parentId ?? application.parent?.id;
      const parentKey = parentId == null ? null : String(parentId);

      if (!parentKey || !applicationsById.has(parentKey)) {
        roots.push(application);
        return;
      }

      const children = childrenByParentId.get(parentKey) || [];
      children.push(application);
      childrenByParentId.set(parentKey, children);
    });

    roots.sort(compareApplications);
    childrenByParentId.forEach((children) =>
      children.sort(compareApplications),
    );

    const ordered = [];
    const visited = new Set();
    const visit = (application, depth) => {
      const key = String(application.id);

      if (visited.has(key)) {
        return;
      }

      visited.add(key);
      ordered.push({ application, depth });
      (childrenByParentId.get(key) || []).forEach((child) =>
        visit(child, depth + 1),
      );
    };

    roots.forEach((root) => visit(root, 0));
    applications
      .filter((application) => !visited.has(String(application.id)))
      .sort(compareApplications)
      .forEach((application) => visit(application, 0));

    return ordered;
  }

  /**
   * Decision D1: a branch is listed at the level of the application it was
   * made from, after that application's nested sandboxes, with "Branch of"
   * its parent on the right. Return false to nest branches one level below
   * their parent like every other sandbox.
   *
   * @param {object} application An application-family member.
   * @returns {boolean}
   */
  function isSandboxListedAtParentLevel(application) {
    return Boolean(application.isBranch);
  }

  function switchApplication(
    currentIdentifier,
    selectedApplication,
    siteType,
  ) {
    const selectedIdentifier = selectedApplication?.identifier;

    if (
      !currentIdentifier ||
      !selectedIdentifier ||
      currentIdentifier === selectedIdentifier
    ) {
      return;
    }

    const targetUrl = new URL(location.href);
    const currentPrefix = `${currentIdentifier}.`;

    if (!targetUrl.hostname.startsWith(currentPrefix)) {
      console.warn(
        "[Power Browser v2] The current application identifier was not found at the start of the hostname.",
        { currentIdentifier, hostname: targetUrl.hostname },
      );
      return;
    }

    targetUrl.hostname =
      selectedIdentifier + targetUrl.hostname.slice(currentIdentifier.length);

    if (siteType === SiteType.PLAYGROUND) {
      if (!selectedApplication.appUuid) {
        console.warn(
          "[Power Browser v2] The selected sandbox has no application UUID.",
          selectedApplication,
        );
        return;
      }

      const runtimePathPattern = /(\/api\/runtime\/)[^/]+/;

      if (!runtimePathPattern.test(targetUrl.pathname)) {
        console.warn(
          "[Power Browser v2] The Playground runtime UUID was not found in the URL.",
          { pathname: targetUrl.pathname },
        );
        return;
      }

      targetUrl.pathname = targetUrl.pathname.replace(
        runtimePathPattern,
        `$1${selectedApplication.appUuid}`,
      );
    }

    location.assign(targetUrl.href);
  }

  function configureApplicationSwitcher(
    navigator,
    applicationFamily,
    currentIdentifier,
    siteType,
  ) {
    const orderedApplications = sortApplicationFamily(applicationFamily);

    if (!orderedApplications.length) {
      updateApplicationSwitcherStatus(
        "manual-login-required",
        "Sandbox data is unavailable. Visit my.bettyblocks.com, then reload this page.",
      );
      return;
    }

    const currentApplication =
      orderedApplications.find(
        ({ application }) =>
          application.identifier === currentIdentifier,
      )?.application || null;

    const currentSandboxName =
      currentApplication?.name || currentIdentifier || "Unknown";
    const environmentKind = currentApplication
      ? !currentApplication.parentId && !currentApplication.parent
        ? "production"
        : currentApplication.isBranch
          ? "branch"
          : "sandbox"
      : "unknown";
    navigator.navigatorBar.dataset.currentEnvironment = environmentKind;
    const showEnvironmentBadge = Boolean(
      getSettingValue("environmentSafetyBadge"),
    );
    navigator.environmentBadge.hidden = !showEnvironmentBadge;
    if (showEnvironmentBadge) {
      navigator.navigatorBar.dataset.environment = environmentKind;
    } else {
      delete navigator.navigatorBar.dataset.environment;
    }
    navigator.environmentBadge.textContent =
      environmentKind === "production"
        ? "PROD"
        : environmentKind === "branch"
          ? "BRANCH"
          : environmentKind === "sandbox"
            ? "SANDBOX"
            : "UNKNOWN";

    const knownApplications = GM_getValue(
      "powerBrowserKnownApplications",
      {},
    );
    orderedApplications.forEach(({ application }) => {
      knownApplications[application.identifier] = {
        identifier: application.identifier,
        name: application.name || application.identifier,
        url: application.url || "",
        lastSeenAt: new Date().toISOString(),
      };
    });
    GM_setValue("powerBrowserKnownApplications", knownApplications);
    const recentApplications = GM_getValue(
      "powerBrowserRecentApplications",
      [],
    ).filter((value) => value !== currentIdentifier);
    GM_setValue("powerBrowserRecentApplications", [
      currentIdentifier,
      ...recentApplications,
    ].slice(0, 12));
    navigator.stateToggleLabel.textContent = currentSandboxName;
    navigator.stateToggle.setAttribute(
      "aria-label",
      `Sandbox switcher. Current sandbox: ${currentSandboxName}`,
    );
    setNavigatorTooltip(
      navigator.stateToggle,
      `Switch sandbox. Current: ${currentSandboxName}`,
    );
    navigator.stateMenu.replaceChildren(
      el("div", { className: "power-browser-state-menu-header-v2" }, [
        el("strong", { textContent: "Switch sandbox" }),
        el("span", { textContent: "Applications in this family" }),
      ]),
    );

    layoutSandboxMenu(
      orderedApplications,
      isSandboxListedAtParentLevel,
    ).forEach(
      ({ application, depth, parent, liftedToParentLevel, connectorSpan }) => {
        const isCurrent = application.identifier === currentIdentifier;
        const hasNoAccess =
          application.permissions?.isBuilder === false &&
          application.permissions?.isMember === false;
        const parentName =
          application.parent?.name ||
          application.parent?.identifier ||
          parent?.name ||
          parent?.identifier ||
          "";
        const option = el("button", { type: "button" }, [
          el("span", {
            textContent: application.name || application.identifier,
          }),
          isCurrent &&
            el("span", {
              className: "power-browser-state-current-v2",
              role: "img",
              "aria-label": "Current sandbox",
              innerHTML: SvgIcons.check,
            }),
          el("small", {
            textContent: hasNoAccess
              ? "No access"
              : liftedToParentLevel
                ? `Branch of ${parentName}`
                : depth === 0
                  ? "Production"
                  : parentName,
          }),
        ]);
        option.className = [
          "power-browser-state-option-v2",
          depth === 0 && !liftedToParentLevel
            ? "power-browser-state-option-root-v2"
            : "",
          connectorSpan ? "power-browser-state-option-nested-v2" : "",
          isCurrent ? "current" : "",
          hasNoAccess ? "no-access" : "",
        ]
          .filter(Boolean)
          .join(" ");
        option.style.setProperty("--power-browser-depth", depth);
        option.style.setProperty(
          "--power-browser-tree-span",
          connectorSpan,
        );
        option.disabled = isCurrent || hasNoAccess;
        option.setAttribute("aria-disabled", String(isCurrent || hasNoAccess));

        if (hasNoAccess) {
          option.title = "You are not a builder or member of this application.";
        }

        if (!isCurrent && !hasNoAccess) {
          option.addEventListener("click", () =>
            switchApplication(currentIdentifier, application, siteType),
          );
        }

        navigator.stateMenu.appendChild(option);
      },
    );

    const familyIdentifiers = new Set(
      orderedApplications.map(({ application }) => application.identifier),
    );
    const externalIdentifiers = recentApplications
      .filter(
        (identifier, index, values) =>
          identifier &&
          !familyIdentifiers.has(identifier) &&
          values.indexOf(identifier) === index &&
          knownApplications[identifier],
      )
      .slice(0, 8);
    if (externalIdentifiers.length && siteType !== SiteType.PLAYGROUND) {
      const heading = document.createElement("small");
      heading.className = "power-browser-state-group-v2";
      heading.textContent = "Recent applications";
      navigator.stateMenu.appendChild(heading);
      externalIdentifiers.forEach((identifier) => {
        const known = knownApplications[identifier];
        const option = document.createElement("button");
        option.type = "button";
        option.className = "power-browser-state-option-v2";
        const label = document.createElement("span");
        label.textContent = known.name || identifier;
        const meta = document.createElement("small");
        meta.textContent = "Recent";
        option.append(label, meta);
        option.addEventListener("click", () => {
          const target = new URL(location.href);
          if (target.hostname.startsWith(`${currentIdentifier}.`)) {
            target.hostname =
              identifier +
              target.hostname.slice(currentIdentifier.length);
            location.assign(target.href);
          } else if (known.url) {
            location.assign(known.url);
          }
        });
        navigator.stateMenu.appendChild(option);
      });
    }

    updateApplicationSwitcherStatus(
      "ready",
      `Loaded ${orderedApplications.length} sandbox environments.`,
    );
  }

  function renderApplicationSwitcherStatus(navigator, snapshot) {
    const { status, message } = snapshot;
    navigator.stateSwitcher.dataset.status = status;
    navigator.stateStatusMessage.textContent = message;
    navigator.stateStatusPopover.hidden = status === "ready";
    navigator.stateRetryButton.disabled =
      status === "loading" || status === "reauthenticating";

    if (status === "ready") {
      navigator.stateSwitcher.removeAttribute("tabindex");
      setNavigatorControlDisabled(navigator.stateToggle, false);
      return;
    }

    navigator.stateSwitcher.tabIndex = 0;
    setNavigatorControlDisabled(navigator.stateToggle, true);
    navigator.stateToggle.setAttribute(
      "aria-label",
      `Sandbox switcher unavailable. ${message}`,
    );
    navigator.stateSwitcher.classList.remove("open");
    navigator.stateToggle.setAttribute("aria-expanded", "false");
  }

  /**
   * Keeps every route-sensitive feature aligned with SPA navigation.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
