  /**
   * Adds a section heading that participates in settings navigation.
   *
   * @param {HTMLElement} container
   * @param {string} tabId
   * @param {string} sectionName
   * @param {number} index
   * @returns {void}
   */
  function appendSettingsSectionHeading(
    container,
    tabId,
    sectionName,
    index,
  ) {
    const section = document.createElement("h3");
    section.className = "power-browser-settings-section-v2";
    section.textContent = sectionName;
    section.dataset.settingsSection = sectionName;
    section.id =
      `power-browser-settings-section-${tabId}-${index}`;
    container.appendChild(section);
  }

  function createSettingsButton(label, className = null, onClick = null) {
    return el("button", {
      type: "button",
      className: ["power-browser-button-v2", className].filter(Boolean).join(" "),
      textContent: label,
      onClick,
    });
  }

  const SETTINGS_DIAGNOSTIC_STATUSES = Object.freeze({
    idle: { label: "Not checked", tone: "neutral" },
    loading: { label: "Loading", tone: "info" },
    success: { label: "OK", tone: "success" },
    warning: { label: "Warning", tone: "warn" },
    error: { label: "Error", tone: "danger" },
  });

  function appendSettingsInfoEmpty(message) {
    settingsState.list.appendChild(
      el("div", { className: "power-browser-settings-info-empty-v2", textContent: message }),
    );
  }

  /**
   * @param {object} application An application-family member.
   * @returns {"Production"|"Sandbox"|"Branch"}
   */
  function getApplicationEnvironmentLabel(application) {
    if (!application.parentId && !application.parent) {
      return "Production";
    }
    return application.isBranch ? "Branch" : "Sandbox";
  }

  /**
   * Creates a read-only information card.
   *
   * @param {string} title
   * @param {Array<[string, unknown]>} entries
   * @param {string} [status]
   * @param {boolean} [copyable]
   * @returns {HTMLElement}
   */
  function createSettingsInfoCard(
    title,
    entries,
    status = "",
    copyable = true,
  ) {
    const heading = el("div", { className: "power-browser-settings-info-title-v2" }, [
      el("span", { textContent: title }),
    ]);
    if (status) {
      heading.appendChild(
        el("span", {
          className: "power-browser-chip-v2",
          dataset: { tone: "success" },
          textContent: status,
        }),
      );
    }

    const grid = el("dl", { className: "power-browser-settings-info-grid-v2" });
    entries.forEach(([label, rawValue]) => {
      const hasValue =
        rawValue !== null &&
        rawValue !== undefined &&
        rawValue !== "";
      const displayValue = hasValue
        ? String(rawValue)
        : "Unavailable";
      const valueRow = el("div", { className: "power-browser-settings-info-value-v2" }, [
        el("dd", { textContent: displayValue }),
      ]);
      if (hasValue && copyable) {
        const copyButton = createSettingsButton(
          "Copy",
          "power-browser-settings-copy-value-v2",
        );
        copyButton.setAttribute(
          "aria-label",
          `Copy ${label}`,
        );
        copyButton.addEventListener("click", () => {
          GM_setClipboard(String(rawValue));
          copyButton.textContent = "Copied";
          setTimeout(() => {
            if (copyButton.isConnected) {
              copyButton.textContent = "Copy";
            }
          }, 1400);
        });
        valueRow.appendChild(copyButton);
      }
      grid.appendChild(
        el("div", { className: "power-browser-settings-info-item-v2" }, [
          el("dt", { textContent: label }),
          valueRow,
        ]),
      );
    });
    const card = el("div", {
      className:
        "power-browser-settings-card-v2 power-browser-settings-info-card-v2",
    });
    card.append(heading, grid);
    return card;
  }

  /**
   * Formats a timestamp without failing on incomplete family data.
   *
   * @param {string|null|undefined} value
   * @returns {string}
   */
  function formatSettingsInfoDate(value) {
    if (!value) {
      return "Never";
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleString();
  }

  /**
   * Returns bearer availability, expiry and application-match diagnostics.
   *
   * @returns {{status: string, message: string, details: object}}
   */
  function getBearerDiagnostic() {
    const token = getBearerToken();
    if (!token) {
      return {
        status: "warning",
        message: "No runtime bearer is available.",
        details: {
          available: false,
        },
      };
    }

    try {
      const payload = decodeActionPlaygroundJwt(token);
      const expiresAt = payload.exp
        ? new Date(Number(payload.exp) * 1000)
        : null;
      const expired =
        expiresAt && expiresAt.getTime() <= Date.now();
      const currentApplicationId = String(
        getApplicationId(
          currentPowerBrowserContext?.artifactData,
          currentPowerBrowserContext?.applicationFamily,
          currentPowerBrowserContext?.identifier,
        ) || "",
      );
      const applicationMatches =
        !currentApplicationId ||
        String(payload.app_uuid || "") === currentApplicationId;
      const status =
        expired || !applicationMatches ? "error" : "success";
      const parts = [
        expired
          ? `Expired ${expiresAt.toLocaleString()}`
          : expiresAt
            ? `Expires ${expiresAt.toLocaleString()}`
            : "No expiry claim",
        applicationMatches
          ? "application UUID matches"
          : "application UUID does not match",
      ];
      return {
        status,
        message: parts.join("; "),
        details: {
          available: true,
          expiresAt: expiresAt?.toISOString() || null,
          expired: Boolean(expired),
          appUuid: payload.app_uuid || null,
          currentApplicationId: currentApplicationId || null,
          applicationMatches,
        },
      };
    } catch (error) {
      return {
        status: "error",
        message: getPowerBrowserErrorMessage(
          error,
          "Unable to inspect the runtime bearer.",
        ),
        details: {
          available: true,
          validJwt: false,
        },
      };
    }
  }

  /**
   * Creates a compact diagnostic status card.
   *
   * @param {string} title
   * @param {{status?: string, message?: string, updatedAt?: string|null}} diagnostic
   * @returns {HTMLElement}
   */
  function createSettingsDiagnosticCard(title, diagnostic) {
    const status = diagnostic.status || "idle";
    const card = el("div", {
      className: "power-browser-settings-diagnostic-v2",
      dataset: { status },
    });
    card.append(
      el("div", { className: "power-browser-settings-diagnostic-title-v2" }, [
        el("strong", { textContent: title }),
        el("span", {
          className: "power-browser-chip-v2",
          dataset: {
            tone: SETTINGS_DIAGNOSTIC_STATUSES[status]?.tone || "neutral",
          },
          textContent: SETTINGS_DIAGNOSTIC_STATUSES[status]?.label || status,
        }),
      ]),
      el("span", { textContent: diagnostic.message || "No status available." }),
    );
    if (diagnostic.updatedAt) {
      card.appendChild(
        el("span", { textContent: `Updated ${formatSettingsInfoDate(diagnostic.updatedAt)}` }),
      );
    }
    return card;
  }

  /**
   * Builds a token-free diagnostic snapshot suitable for support requests.
   *
   * @returns {object}
   */
  function buildPowerBrowserDiagnosticSummary() {
    const context = currentPowerBrowserContext;
    const bearer = getBearerDiagnostic();
    const applicationFamily = toApplicationFamilyList(
      context?.applicationFamily,
    );

    return {
      generatedAt: new Date().toISOString(),
      scriptVersion:
        globalThis.GM_info?.script?.version || null,
      page: {
        origin: location.origin,
        pathname: location.pathname,
        siteType: context?.siteType || SiteType.UNKNOWN,
      },
      application: {
        identifier: context?.identifier || null,
        applicationId:
          getApplicationId(
            context?.artifactData,
            context?.applicationFamily,
            context?.identifier,
          ) || null,
        familySize: applicationFamily.length,
      },
      dataSources: redactDiagnosticValue(powerBrowserDiagnostics),
      healthIssues: redactDiagnosticValue(powerBrowserHealthIssues),
      authentication: redactDiagnosticValue(applicationAuthState.current),
      timeline: diagnosticTimeline.entries(),
      csrfAvailable: Boolean(getNextgenCsrfToken()),
      bearer: bearer.details,
    };
  }

  /**
   * Bypasses caches and reloads artifact and application-family data.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {Promise<void>}
   */
  async function refreshPowerBrowserData(navigator) {
    actionSettingsRequestCache.clear();
    let artifactData = await fetchArtifact(true);
    const identifier = resolveApplicationIdentifier(artifactData);
    const siteType = detectSiteType(artifactData);
    const applicationFamily =
      await fetchApplicationFamily(identifier, true);
    artifactData = await ensureArtifactFreshAfterFamilyMerge(
      artifactData,
      applicationFamily,
    );

    updateCurrentPowerBrowserContext({
      artifactData,
      siteType,
      identifier,
      applicationFamily,
    });
    configurePowerBrowserFromContext(navigator, [
      "navigator",
      "applicationSwitcher",
      "modelSearch",
    ]);
    if (
      powerBrowserDiagnostics.artifact.status === "error" ||
      powerBrowserDiagnostics.applicationFamily.status === "error"
    ) {
      throw new Error(
        "Refresh completed, but one or more data sources failed.",
      );
    }
  }

  /**
   * Renders health checks and data-management actions on Info.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function renderSettingsDiagnostics(navigator) {
    appendSettingsSectionHeading(
      settingsState.list,
      "info",
      "Diagnostics",
      3,
    );
    const diagnostics = el("div", { className: "power-browser-settings-diagnostics-v2" });
    const csrfAvailable = Boolean(getNextgenCsrfToken());
    [
      ["Artifact", powerBrowserDiagnostics.artifact],
      ["Extension health", powerBrowserDiagnostics.health],
      [
        "Application family",
        powerBrowserDiagnostics.applicationFamily,
      ],
      ["GraphQL", powerBrowserDiagnostics.graphql],
      [
        "Action settings",
        powerBrowserDiagnostics.actionSettings,
      ],
      [
        "CSRF token",
        {
          status: csrfAvailable ? "success" : "warning",
          message: csrfAvailable
            ? "A CSRF token is available."
            : "No CSRF token is currently available.",
        },
      ],
      ["Runtime bearer", getBearerDiagnostic()],
    ].forEach(([title, diagnostic]) => {
      diagnostics.appendChild(
        createSettingsDiagnosticCard(title, diagnostic),
      );
    });
    if (powerBrowserDiagnostics.lastError) {
      diagnostics.appendChild(
        createSettingsDiagnosticCard("Last request error", {
          status: "error",
          message: `${powerBrowserDiagnostics.lastError.source}: ${powerBrowserDiagnostics.lastError.message}`,
          updatedAt: powerBrowserDiagnostics.lastError.updatedAt,
        }),
      );
    }
    settingsState.list.appendChild(diagnostics);

    const [refreshButton, copyButton, artifactButton] = [
      "Refresh data",
      "Copy diagnostics",
      "Artifact Explorer",
    ].map((label) =>
      createSettingsButton(label),
    );
    artifactButton.disabled = !currentPowerBrowserContext?.artifactData;
    artifactButton.addEventListener("click", () => {
      closeSettings();
      openArtifactExplorer(navigator);
    });
    const status = el("span", {
      className: "power-browser-settings-operation-status-v2",
      role: "status",
      "aria-live": "polite",
    });
    if (settingsState.infoOperationStatus) {
      status.dataset.status =
        settingsState.infoOperationStatus.status;
      status.textContent =
        settingsState.infoOperationStatus.message;
    }
    refreshButton.disabled =
      settingsState.infoOperationStatus?.status === "loading";
    refreshButton.addEventListener("click", async () => {
      settingsState.infoOperationStatus = {
        status: "loading",
        message: "Refreshing data…",
      };
      refreshButton.disabled = true;
      status.dataset.status = "loading";
      status.textContent = "Refreshing data…";
      try {
        await refreshPowerBrowserData(navigator);
        settingsState.infoOperationStatus = {
          status: "success",
          message: "Data refreshed.",
        };
        announcePowerBrowser("Power Browser data refreshed.");
        status.dataset.status = "success";
        status.textContent = "Data refreshed.";
        renderSettingsTab(navigator);
      } catch (error) {
        settingsState.infoOperationStatus = {
          status: "error",
          message: getPowerBrowserErrorMessage(
            error,
            "Unable to refresh data.",
          ),
        };
        status.dataset.status = "error";
        status.textContent =
          settingsState.infoOperationStatus.message;
        refreshButton.disabled = false;
        announcePowerBrowser(
          settingsState.infoOperationStatus.message,
          "assertive",
        );
      }
    });
    copyButton.addEventListener("click", () => {
      GM_setClipboard(
        JSON.stringify(
          buildPowerBrowserDiagnosticSummary(),
          null,
          2,
        ),
      );
      settingsState.infoOperationStatus = {
        status: "success",
        message: "Diagnostics copied.",
      };
      status.dataset.status = "success";
      status.textContent = "Diagnostics copied.";
      announcePowerBrowser(
        "Redacted Power Browser diagnostics copied.",
      );
    });
    settingsState.list.appendChild(
      el("div", { className: "power-browser-settings-actions-v2" }, [
        refreshButton,
        copyButton,
        artifactButton,
        status,
      ]),
    );

    appendSettingsSectionHeading(
      settingsState.list,
      "info",
      "Privacy & security",
      4,
    );
    settingsState.list.appendChild(
      createSettingsInfoCard(
        "Local-first operation",
        [
          [
            "Network",
            "Betty Blocks hosts provide application data; GitHub Releases provides update metadata.",
          ],
          [
            "Local storage",
            "Preferences, application overrides, update metadata, diagnostics, and artifact snapshots stay in the userscript manager.",
          ],
          [
            "Credentials",
            "Existing session credentials are used only for requested Betty Blocks features and are not sent to a Power Browser service.",
          ],
          [
            "Diagnostics",
            "Common authorization, cookie, CSRF, password, secret, and token fields are redacted before copying.",
          ],
          [
            "Analytics",
            "No analytics, advertising, or Power Browser telemetry is included.",
          ],
        ],
        "",
        false,
      ),
    );

    appendSettingsSectionHeading(
      settingsState.list,
      "info",
      "Event timeline",
      5,
    );
    const timeline = el("ol", { className: "power-browser-settings-timeline-v2" });
    const entries = diagnosticTimeline.entries().slice(-50).reverse();
    if (!entries.length) {
      timeline.appendChild(
        el("li", { textContent: "No diagnostic events recorded yet." }),
      );
    } else {
      entries.forEach((entry) => {
        timeline.appendChild(
          el("li", { dataset: { status: entry.status } }, [
            el("span", {
              textContent: [
                formatSettingsInfoDate(entry.timestamp),
                entry.source,
                entry.status,
              ]
                .filter(Boolean)
                .join(" · "),
            }),
            el("strong", { textContent: entry.message }),
          ]),
        );
      });
    }
    settingsState.list.appendChild(timeline);
  }

  /**
   * Renders application-family and artifact information.
   *
   * @param {ReturnType<typeof initializeNavigator>} navigator
   * @returns {void}
   */
  function renderSettingsInfoTab(navigator) {
    const context = currentPowerBrowserContext;
    const artifactData = context?.artifactData || null;
    const identifier =
      context?.identifier ||
      resolveApplicationIdentifier(artifactData);
    const applications = sortApplicationFamily(
      context?.applicationFamily,
    );
    const currentApplication =
      applications.find(
        ({ application }) =>
          application.identifier === identifier,
      )?.application || null;

    appendSettingsSectionHeading(
      settingsState.list,
      "info",
      "Current application",
      0,
    );
    settingsState.list.appendChild(
      createSettingsInfoCard(
        currentApplication?.name || identifier || "Current application",
        [
          ["Identifier", identifier],
          [
            "Application UUID",
            getApplicationId(
              artifactData,
              context?.applicationFamily,
              identifier,
            ),
          ],
          ["Application ID", currentApplication?.id],
          ["Site type", context?.siteType || SiteType.UNKNOWN],
          [
            "Environment",
            currentApplication
              ? getApplicationEnvironmentLabel(currentApplication)
              : "Unavailable",
          ],
          [
            "Organization",
            currentApplication?.organization
              ? `${currentApplication.organization.name} (${currentApplication.organization.id})`
              : null,
          ],
          [
            "Application zone",
            currentApplication?.applicationZone
              ? `${currentApplication.applicationZone.label} (${currentApplication.applicationZone.name})`
              : null,
          ],
          ["Application URL", currentApplication?.url || location.origin],
        ],
        "Current",
      ),
    );

    appendSettingsSectionHeading(
      settingsState.list,
      "info",
      "Sandboxes",
      1,
    );
    if (!applications.length) {
      appendSettingsInfoEmpty(
        "Application-family information is unavailable. Sign in to My Betty Blocks and reload the page.",
      );
    } else {
      applications.forEach(({ application, depth }) => {
        const permissions = application.permissions || {};
        const access = permissions.isBuilder
          ? "Builder"
          : permissions.isMember
            ? "Member"
            : "No access";
        settingsState.list.appendChild(
          createSettingsInfoCard(
            `${depth ? `${"↳ ".repeat(depth)}` : ""}${application.name || application.identifier}`,
            [
              ["Identifier", application.identifier],
              ["Application UUID", application.appUuid],
              ["Environment", getApplicationEnvironmentLabel(application)],
              ["Parent", application.parent?.name || "None"],
              [
                "Application zone",
                application.applicationZone
                  ? `${application.applicationZone.label} (${application.applicationZone.name})`
                  : null,
              ],
              ["Access", access],
              [
                "Last merge to parent",
                formatSettingsInfoDate(
                  application.lastMerge?.insertedAt,
                ),
              ],
              ["Application URL", application.url],
            ],
            application.identifier === identifier ? "Current" : "",
          ),
        );
      });
    }

    appendSettingsSectionHeading(
      settingsState.list,
      "info",
      "Artifact",
      2,
    );
    if (!artifactData) {
      appendSettingsInfoEmpty("No artifact was retrieved for this application.");
    } else {
      const currentEndpoint = getCurrentEndpoint(artifactData);
      settingsState.list.appendChild(
        createSettingsInfoCard("Runtime artifact", [
          ["Artifact URL", resolveArtifactUrl()],
          [
            "Application identifier",
            artifactData.applicationIdentifier ||
              artifactData.appIdentifier ||
              identifier,
          ],
          [
            "Application UUID",
            artifactData.applicationId || artifactData.appId,
          ],
          [
            "Models",
            normalizeArtifactCollection(artifactData.models).length,
          ],
          [
            "Properties",
            normalizeArtifactCollection(artifactData.properties).length,
          ],
          ["Endpoints", normalizeEndpoints(artifactData.endpoints).length],
          [
            "Current endpoint",
            currentEndpoint?.name ||
              currentEndpoint?.label ||
              currentEndpoint?.url ||
              "None",
          ],
        ]),
      );
    }

    renderSettingsDiagnostics(navigator);
  }

