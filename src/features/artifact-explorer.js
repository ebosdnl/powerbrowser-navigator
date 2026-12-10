  let powerBrowserArtifactIndexSource = null;
  let powerBrowserArtifactIndex = [];

  function getCurrentArtifact() {
    return currentPowerBrowserContext?.artifactData || null;
  }

  function getArtifactExplorerEntries() {
    const artifact = getCurrentArtifact();
    if (!artifact) {
      powerBrowserArtifactIndexSource = null;
      powerBrowserArtifactIndex = [];
      return powerBrowserArtifactIndex;
    }
    if (artifact !== powerBrowserArtifactIndexSource) {
      powerBrowserArtifactIndexSource = artifact;
      powerBrowserArtifactIndex = buildArtifactSearchEntries(artifact);
      diagnosticTimeline.add({
        source: "artifact-index",
        status: "success",
        message: `Indexed ${powerBrowserArtifactIndex.length} artifact entries on demand.`,
      });
    }
    return powerBrowserArtifactIndex;
  }

  function createArtifactExplorerButton(label, className = "", onClick = null) {
    return el("button", { type: "button", className, textContent: label, onClick });
  }

  function createArtifactEntryButton(entry, onClick) {
    const button = createArtifactExplorerButton(
      "",
      "power-browser-artifact-entry-v2",
      () => onClick(entry),
    );
    button.append(
      el("span", { className: "power-browser-artifact-kind-v2", textContent: entry.kind }),
      el("span", {}, [
        el("strong", { textContent: entry.label }),
        el("small", { textContent: `${entry.meta} · ${entry.id}` }),
      ]),
    );
    return button;
  }

  function appendArtifactEmpty(container, message) {
    container.appendChild(
      el("div", { className: "power-browser-artifact-empty-v2", textContent: message }),
    );
  }

  function showArtifactExplorerTab(activeTab, selectedEntry = null) {
    if (selectedEntry) {
      artifactExplorerState.selectedEntry = selectedEntry;
    }
    artifactExplorerState.activeTab = activeTab;
    renderArtifactExplorer();
  }

  function createArtifactRelationshipsButton(entry) {
    return createArtifactExplorerButton(
      "Relationships",
      "power-browser-artifact-action-v2",
      () => showArtifactExplorerTab("relationships", entry),
    );
  }

  /**
   * Appends a detail heading with action buttons, followed by code blocks.
   *
   * @param {HTMLElement} container
   * @param {string} title
   * @param {string} meta
   * @param {HTMLElement[]} buttons
   * @param {Array<[string, string]>} codeBlocks Class name and text pairs.
   * @returns {void}
   */
  function appendArtifactDetails(container, title, meta, buttons, codeBlocks) {
    container.append(
      el("div", { className: "power-browser-artifact-detail-heading-v2" }, [
        el("div", {}, [
          el("h3", { textContent: title }),
          el("span", { textContent: meta }),
        ]),
        el("div", {}, buttons),
      ]),
      ...codeBlocks.map(([className, text]) =>
        el("pre", { className, textContent: text }),
      ),
    );
  }

  function renderArtifactRecordDetails(container, entry) {
    const copyJson = createArtifactExplorerButton(
      "Copy JSON",
      "power-browser-artifact-action-v2",
      () => {
        GM_setClipboard(JSON.stringify(entry.record, null, 2));
        announcePowerBrowser(`${entry.label} JSON copied.`);
      },
    );
    appendArtifactDetails(
      container,
      entry.label,
      `${entry.kind} · ${entry.id}`,
      [createArtifactRelationshipsButton(entry), copyJson],
      [
        [
          "power-browser-artifact-code-v2",
          JSON.stringify(entry.record, null, 2),
        ],
      ],
    );
  }

  /**
   * Renders a searchable entry list beside a details panel.
   *
   * Selecting an entry either re-renders the whole explorer or only refreshes
   * the list and the details, which keeps the search input in place.
   *
   * @param {object} options
   * @returns {void}
   */
  function renderArtifactEntryBrowser({
    placeholder,
    queryKey,
    selectedKey,
    entries,
    emptyMessage,
    rerenderOnSelect = false,
    renderDetails,
  }) {
    const input = el("input", {
      type: "search",
      className: "power-browser-artifact-search-v2",
      placeholder,
      value: artifactExplorerState[queryKey],
    });
    const results = el("div", { className: "power-browser-artifact-results-v2" });
    const details = el("div", { className: "power-browser-artifact-details-v2" });
    const renderSelectedDetails = () => {
      details.replaceChildren();
      renderDetails(details, artifactExplorerState[selectedKey]);
    };
    const renderResults = () => {
      artifactExplorerState[queryKey] = input.value;
      const matches = searchArtifactEntries(entries, input.value, 150);
      results.replaceChildren();
      if (!matches.length) {
        appendArtifactEmpty(results, emptyMessage);
        return;
      }
      matches.forEach((entry) => {
        const button = createArtifactEntryButton(entry, (selected) => {
          artifactExplorerState[selectedKey] = selected;
          if (rerenderOnSelect) {
            renderArtifactExplorer();
            return;
          }
          renderResults();
          renderSelectedDetails();
        });
        button.classList.toggle(
          "active",
          artifactExplorerState[selectedKey]?.collection ===
            entry.collection &&
            artifactExplorerState[selectedKey]?.id === entry.id,
        );
        results.appendChild(button);
      });
    };
    input.addEventListener("input", renderResults);
    artifactExplorerState.body.appendChild(
      el("div", { className: "power-browser-artifact-split-v2" }, [
        el("div", { className: "power-browser-artifact-browser-v2" }, [input, results]),
        details,
      ]),
    );
    renderResults();
    renderSelectedDetails();
    setTimeout(() => input.focus(), 0);
  }

  function renderArtifactSearch() {
    renderArtifactEntryBrowser({
      placeholder:
        "Search pages, endpoints, actions, models, properties, forms, variables…",
      queryKey: "searchQuery",
      selectedKey: "selectedEntry",
      entries: artifactExplorerState.entries,
      emptyMessage: "No matching artifact entries.",
      rerenderOnSelect: true,
      renderDetails(details, selected) {
        if (selected) {
          renderArtifactRecordDetails(details, selected);
        } else {
          appendArtifactEmpty(
            details,
            "Select an artifact entry to inspect its complete data.",
          );
        }
      },
    });
  }

  function renderArtifactRelationships() {
    const selected = artifactExplorerState.selectedEntry;
    if (!selected) {
      appendArtifactEmpty(
        artifactExplorerState.body,
        "Select an entry in Search to inspect its relationships.",
      );
      artifactExplorerState.body.appendChild(
        createArtifactExplorerButton(
          "Choose an artifact entry",
          "power-browser-artifact-primary-v2",
          () => showArtifactExplorerTab("search"),
        ),
      );
      return;
    }
    const title = el("div", { innerHTML: `<strong></strong><span></span>` });
    title.querySelector("strong").textContent = selected.label;
    title.querySelector("span").textContent =
      `${selected.kind} · ${selected.id}`;
    const inspect = createArtifactExplorerButton(
      "Inspect JSON",
      "power-browser-artifact-action-v2",
      () => showArtifactExplorerTab("search"),
    );
    artifactExplorerState.body.appendChild(
      el("div", { className: "power-browser-artifact-section-header-v2" }, [
        title,
        inspect,
      ]),
    );

    const relationships = getArtifactRelationships(
      artifactExplorerState.entries,
      selected,
    );
    if (!relationships.length) {
      appendArtifactEmpty(
        artifactExplorerState.body,
        "No ID-based relationships were found for this entry.",
      );
      return;
    }
    const list = el("div", {
      className: "power-browser-artifact-relationship-list-v2",
    });
    relationships.forEach((relationship) => {
      const row = createArtifactEntryButton(relationship.entry, (entry) =>
        showArtifactExplorerTab("relationships", entry),
      );
      row.prepend(
        el("span", {
          className: "power-browser-artifact-relationship-direction-v2",
          textContent:
            relationship.direction === "incoming"
              ? `Referenced by · ${relationship.field}`
              : `References · ${relationship.field}`,
        }),
      );
      list.appendChild(row);
    });
    artifactExplorerState.body.appendChild(list);
  }

  function renderArtifactHealth() {
    const issues = auditArtifact(getCurrentArtifact());
    const summary = el("div", {
      className: "power-browser-artifact-health-summary-v2",
    });
    ["error", "warning", "info"].forEach((severity) => {
      const count = issues.filter(
        (issue) => issue.severity === severity,
      ).length;
      summary.appendChild(
        el("span", {
          dataset: { severity },
          textContent: `${count} ${severity}${count === 1 ? "" : "s"}`,
        }),
      );
    });
    artifactExplorerState.body.appendChild(summary);
    if (!issues.length) {
      appendArtifactEmpty(
        artifactExplorerState.body,
        "No structural artifact issues were detected.",
      );
      return;
    }
    const list = el("div", { className: "power-browser-artifact-health-list-v2" });
    issues.forEach((issue) => {
      const entry = artifactExplorerState.entries.find(
        (candidate) =>
          candidate.collection === issue.collection &&
          candidate.id === issue.id,
      );
      const meta =
        `${issue.severity} · ${issue.collection}` +
        (issue.id ? ` · ${issue.id}` : "");
      const item = el(
        "button",
        {
          type: "button",
          className: "power-browser-artifact-health-item-v2",
          dataset: { severity: issue.severity },
          disabled: !entry,
          onClick: entry
            ? () => showArtifactExplorerTab("relationships", entry)
            : null,
        },
        [
          el("span", { textContent: meta }),
          el("strong", { textContent: issue.message }),
        ],
      );
      list.appendChild(item);
    });
    artifactExplorerState.body.appendChild(list);
  }

  function renderArtifactActions() {
    renderArtifactEntryBrowser({
      placeholder: "Search actions, IDs, API versions or mutations…",
      queryKey: "actionQuery",
      selectedKey: "selectedAction",
      entries: artifactExplorerState.entries.filter(
        (entry) => entry.collection === "actions",
      ),
      emptyMessage: "No matching actions.",
      renderDetails(details, selected) {
        if (selected?.collection !== "actions") {
          appendArtifactEmpty(
            details,
            "Select an action to inspect its mutation and metadata.",
          );
          return;
        }
        const copyMutation = el("button", {
          type: "button",
          className: "power-browser-artifact-action-v2",
          textContent: "Copy mutation",
          disabled: !selected.record.mutation,
          onClick: () => {
            GM_setClipboard(String(selected.record.mutation || ""));
            announcePowerBrowser(`${selected.label} mutation copied.`);
          },
        });
        appendArtifactDetails(
          details,
          selected.label,
          `ID: ${selected.id} · API: ${selected.record.apiVersion || "unknown"}`,
          [copyMutation, createArtifactRelationshipsButton(selected)],
          [
            [
              "power-browser-artifact-code-v2",
              String(selected.record.mutation || "No mutation available."),
            ],
            [
              "power-browser-artifact-code-v2 power-browser-artifact-code-secondary-v2",
              JSON.stringify(selected.record, null, 2),
            ],
          ],
        );
      },
    });
  }

  function getStoredArtifactSnapshots() {
    const snapshots = GM_getValue("powerBrowserArtifactSnapshots", []);
    return Array.isArray(snapshots) ? snapshots : [];
  }

  function setStoredArtifactSnapshots(snapshots) {
    GM_setValue(
      "powerBrowserArtifactSnapshots",
      snapshots.slice(0, 5),
    );
  }

  function renderArtifactSnapshotDiff(container) {
    const diff = artifactExplorerState.snapshotDiff;
    if (!diff) {
      return;
    }
    container.appendChild(
      el("h3", { textContent: "Changes compared with current artifact" }),
    );
    if (!diff.length) {
      appendArtifactEmpty(container, "No artifact changes detected.");
      return;
    }
    diff.forEach((collection) => {
      const title = el("strong", {
        textContent:
          `${collection.collection}: +${collection.added.length} ` +
          `−${collection.removed.length} ~${collection.changed.length}`,
      });
      const list = el("ul");
      [
        ["+", collection.added],
        ["−", collection.removed],
        ["~", collection.changed],
      ].forEach(([symbol, items]) => {
        items.forEach((item) => {
          list.appendChild(
            el("li", {
              dataset: { change: symbol },
              textContent: `${symbol} ${item.label} (${item.id})`,
            }),
          );
        });
      });
      container.appendChild(
        el("div", { className: "power-browser-artifact-diff-group-v2" }, [title, list]),
      );
    });
  }

  function renderArtifactSnapshots() {
    const artifact = getCurrentArtifact();
    const currentSnapshot = createArtifactSnapshot(artifact);
    if (!currentSnapshot.applicationIdentifier) {
      currentSnapshot.applicationIdentifier =
        currentPowerBrowserContext?.identifier || "unknown";
    }
    const copy = el("div", {
      innerHTML:
        "<strong>Local artifact snapshots</strong><span>Store compact fingerprints and compare them with the current artifact.</span>",
    });
    const save = createArtifactExplorerButton(
      "Save current snapshot",
      "power-browser-artifact-primary-v2",
      () => {
        setStoredArtifactSnapshots([
          currentSnapshot,
          ...getStoredArtifactSnapshots(),
        ]);
        artifactExplorerState.snapshotDiff = null;
        renderArtifactExplorer();
      },
    );
    artifactExplorerState.body.appendChild(
      el("div", { className: "power-browser-artifact-section-header-v2" }, [copy, save]),
    );

    const snapshots = getStoredArtifactSnapshots().filter(
      (snapshot) =>
        snapshot?.applicationIdentifier ===
        currentSnapshot.applicationIdentifier,
    );
    if (!snapshots.length) {
      appendArtifactEmpty(
        artifactExplorerState.body,
        "No snapshots exist for this application.",
      );
      return;
    }
    const list = el("div", { className: "power-browser-artifact-snapshot-list-v2" });
    snapshots.forEach((snapshot) => {
      const count = Object.values(snapshot.collections || {}).reduce(
        (total, items) => total + items.length,
        0,
      );
      const compare = createArtifactExplorerButton(
        "Compare",
        "power-browser-artifact-action-v2",
        () => {
          artifactExplorerState.snapshotDiff =
            diffArtifactSnapshots(snapshot, currentSnapshot);
          renderArtifactExplorer();
        },
      );
      const remove = createArtifactExplorerButton(
        "Delete",
        "power-browser-artifact-action-v2 danger",
        () => {
          setStoredArtifactSnapshots(
            getStoredArtifactSnapshots().filter(
              (candidate) =>
                !(
                  candidate.applicationIdentifier ===
                    snapshot.applicationIdentifier &&
                  candidate.capturedAt === snapshot.capturedAt
                ),
            ),
          );
          artifactExplorerState.snapshotDiff = null;
          renderArtifactExplorer();
        },
      );
      list.appendChild(
        el("div", { className: "power-browser-artifact-snapshot-v2" }, [
          el("div", {}, [
            el("strong", {
              textContent: new Date(snapshot.capturedAt).toLocaleString(),
            }),
            el("span", { textContent: `${count} indexed entries` }),
          ]),
          el("div", {}, [compare, remove]),
        ]),
      );
    });
    const diff = el("div", { className: "power-browser-artifact-snapshot-diff-v2" });
    renderArtifactSnapshotDiff(diff);
    artifactExplorerState.body.appendChild(
      el("div", { className: "power-browser-artifact-snapshot-layout-v2" }, [list, diff]),
    );
  }

  function renderArtifactExplorer() {
    if (!artifactExplorerState) {
      return;
    }
    artifactExplorerState.entries = getArtifactExplorerEntries();
    artifactExplorerState.tabs
      .querySelectorAll("button")
      .forEach((button) => {
        const active =
          button.dataset.tab === artifactExplorerState.activeTab;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
        button.tabIndex = active ? 0 : -1;
      });
    artifactExplorerState.body.replaceChildren();
    if (!getCurrentArtifact()) {
      appendArtifactEmpty(
        artifactExplorerState.body,
        "Artifact data is unavailable on this page.",
      );
      return;
    }
    const renderTab =
      {
        search: renderArtifactSearch,
        relationships: renderArtifactRelationships,
        health: renderArtifactHealth,
        actions: renderArtifactActions,
      }[artifactExplorerState.activeTab] || renderArtifactSnapshots;
    renderTab();
  }

  function ensureArtifactExplorer() {
    if (artifactExplorerState) {
      return artifactExplorerState;
    }
    const overlay = el("div", {
      className: "power-browser-artifact-overlay-v2",
      "aria-hidden": "true",
      onClick: closeArtifactExplorer,
    });
    const dialog = el("section", {
      className: "power-browser-artifact-dialog-v2",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Power Browser Artifact Explorer",
      "aria-hidden": "true",
    });
    const title = el("div", {
      innerHTML:
        "<strong>Artifact Explorer</strong><span>Search, inspect, audit and compare runtime artifacts</span>",
    });
    const close = el("button", {
      type: "button",
      className: "power-browser-artifact-close-v2",
      textContent: "×",
      "aria-label": "Close Artifact Explorer",
      onClick: closeArtifactExplorer,
    });
    const header = el("header", { className: "power-browser-artifact-header-v2" }, [
      title,
      close,
    ]);
    const tabs = el("div", {
      className: "power-browser-artifact-tabs-v2",
      role: "tablist",
    });
    [
      ["search", "Search"],
      ["relationships", "Relationships"],
      ["health", "Health"],
      ["actions", "Actions"],
      ["snapshots", "Snapshots"],
    ].forEach(([id, label]) => {
      const button = createArtifactExplorerButton(label, "", () =>
        showArtifactExplorerTab(id),
      );
      button.dataset.tab = id;
      button.setAttribute("role", "tab");
      button.addEventListener("keydown", (event) => {
        if (
          !["ArrowLeft", "ArrowRight", "Home", "End"].includes(
            event.key,
          )
        ) {
          return;
        }
        event.preventDefault();
        const buttons = [...tabs.querySelectorAll('[role="tab"]')];
        const currentIndex = buttons.indexOf(button);
        const nextIndex =
          event.key === "Home"
            ? 0
            : event.key === "End"
              ? buttons.length - 1
              : (currentIndex +
                    (event.key === "ArrowRight" ? 1 : -1) +
                    buttons.length) %
                buttons.length;
        buttons[nextIndex].click();
        buttons[nextIndex].focus();
      });
      tabs.appendChild(button);
    });
    const body = el("div", { className: "power-browser-artifact-body-v2" });
    dialog.append(header, tabs, body);
    document.body.append(overlay, dialog);
    artifactExplorerState = {
      overlay,
      dialog,
      tabs,
      body,
      entries: [],
      activeTab: "search",
      searchQuery: "",
      actionQuery: "",
      selectedEntry: null,
      selectedAction: null,
      snapshotDiff: null,
    };
    applyPowerBrowserThemeClasses(dialog);
    return artifactExplorerState;
  }

  function openArtifactExplorer(navigator, entry = null) {
    const state = ensureArtifactExplorer();
    closeSettings();
    closeModelSearch();
    if (entry) {
      state.selectedEntry = entry;
      if (entry.collection === "actions") {
        state.selectedAction = entry;
        state.activeTab = "actions";
      } else {
        state.activeTab = "relationships";
      }
    }
    renderArtifactExplorer();
    openPowerBrowserModal({
      dialog: state.dialog,
      overlay: state.overlay,
      toggleOpenClass: true,
      close: closeArtifactExplorer,
      initialFocus: () =>
        state.body.querySelector("input, button") ||
        state.tabs.querySelector(".active"),
      announcement: "Artifact Explorer opened.",
    });
  }

  function closeArtifactExplorer() {
    closePowerBrowserModal(artifactExplorerState?.dialog);
  }

  function initializeArtifactExplorer(navigator) {
    document.addEventListener("keydown", (event) => {
      if (
        artifactExplorerState?.dialog.classList.contains("open") &&
        shortcutMatchesEvent(
          String(
            getSettingValue("extraDialogCloseShortcut") ||
              "Escape",
          ),
          event,
        )
      ) {
        event.preventDefault();
        closeArtifactExplorer();
      }
    });
    if (typeof GM_registerMenuCommand === "function") {
      GM_registerMenuCommand("Open Artifact Explorer", () =>
        openArtifactExplorer(navigator),
      );
    }
  }
