  /*
    Runtime inspector. On a runtime page, hold Alt and hover to see which page
    builder component drew an element, with its parents, its options and the
    queries in the page's data cache. Alt + click opens the component in the
    page builder. Everything is read from the page itself: nothing is stored
    or sent.
  */
  const RUNTIME_INSPECTOR_PANEL_WIDTH = 380;
  // How close to the panel the pointer gets before the panel changes sides.
  const RUNTIME_INSPECTOR_PANEL_REACH = RUNTIME_INSPECTOR_PANEL_WIDTH + 40;
  const RUNTIME_INSPECTOR_PARENT_LIMIT = 6;
  const RUNTIME_INSPECTOR_RECORD_LIMIT = 5;

  /**
   * Returns the React fiber of an element the page rendered.
   *
   * @param {Element} element
   * @returns {object|null}
   */
  function getRuntimeInspectorFiber(element) {
    // Firefox hides what the page put on an element behind wrappedJSObject.
    const target = element.wrappedJSObject || element;
    const fiberKey = Object.keys(target).find((key) =>
      key.startsWith("__reactFiber$"),
    );
    return fiberKey ? target[fiberKey] : null;
  }

  /**
   * Reads a component from the element that carries its name. The runtime
   * gives each component its page builder id and options as props, a few
   * fibers above that element.
   *
   * @param {Element} element
   * @returns {{element: Element, name: string, uuid: string|null, options: object}}
   */
  function readRuntimeComponent(element) {
    let fiber = getRuntimeInspectorFiber(element);
    let props = null;
    for (let depth = 0; fiber && depth < 5 && !props; depth += 1) {
      const candidate = fiber.memoizedProps;
      if (
        typeof candidate?.uuid === "string" &&
        candidate.options &&
        typeof candidate.options === "object"
      ) {
        props = candidate;
      }
      fiber = fiber.return;
    }
    return {
      element,
      name: element.getAttribute("data-component") || "Component",
      uuid: props?.uuid || null,
      options: props?.options || {},
      // An interaction is compiled into a function prop named after its event.
      handlers: Object.fromEntries(
        Object.entries(props || {})
          .filter(
            ([key, value]) => key !== "children" && typeof value === "function",
          )
          .map(([key, value]) => [key, Function.prototype.toString.call(value)]),
      ),
    };
  }

  /**
   * Reads the page's own scripts, which hold the targets of its interactions,
   * and renders the Component tab again once new ones have arrived.
   */
  function loadRuntimeInspectorScripts() {
    const state = runtimeInspectorState;
    const urls = [...document.scripts]
      .map((script) => script.src)
      .filter(
        (url) =>
          url.startsWith(`${location.origin}/`) && !state.scripts.has(url),
      );
    if (!urls.length) {
      return;
    }
    urls.forEach((url) => state.scripts.set(url, ""));
    Promise.all(
      urls.map((url) =>
        fetch(url)
          .then((response) => (response.ok ? response.text() : ""))
          .catch(() => "")
          .then((text) => state.scripts.set(url, text)),
      ),
    ).then(() => {
      if (runtimeInspectorState === state && state.tab === "component") {
        renderRuntimeInspectorBody();
      }
    });
  }

  /**
   * @returns {HTMLElement[]} A button for each function the picked component's
   * events call. It picks the target, or opens a target that is not on screen,
   * such as a closed dialog, in the page builder.
   */
  function renderRuntimeInspectorInteractions() {
    const { current, scripts } = runtimeInspectorState;
    if (!Object.keys(current.handlers).length) {
      return [];
    }
    loadRuntimeInspectorScripts();
    const interactions = listRuntimeInteractions(
      current.handlers,
      current.uuid,
      [...scripts.values()].find((text) =>
        text.includes(`uuid:"${current.uuid}"`),
      ) || null,
    );
    const shown = new Map();
    document.querySelectorAll("[data-component]").forEach((element) => {
      const { uuid } = readRuntimeComponent(element);
      if (uuid && !shown.has(uuid)) {
        shown.set(uuid, element);
      }
    });
    const button = (textContent, onClick) =>
      el("button", {
        type: "button",
        className: "power-browser-inspector-parent-v2",
        disabled: !onClick,
        textContent,
        onClick,
      });
    return interactions.flatMap(({ event, calls }) =>
      calls.length
        ? calls.map(({ name, target }) => {
            const element = shown.get(target);
            if (element) {
              return button(
                `${event}: ${name} on ${element.getAttribute("data-component")}`,
                () => selectRuntimeComponent(element),
              );
            }
            const url = getRuntimeInspectorBuilderUrl(target);
            return button(
              `${event}: ${name}${url ? " on a hidden component \u2197" : ""}`,
              url && (() => openPowerBrowserTab(url)),
            );
          })
        : [button(`${event}: custom code`, null)],
    );
  }

  /**
   * @param {Element} element
   * @returns {Element[]} The component's ancestors and itself, outermost first.
   */
  function getRuntimeComponentPath(element) {
    const path = [];
    for (
      let node = element;
      node;
      node = node.parentElement?.closest("[data-component]")
    ) {
      path.unshift(node);
    }
    return path;
  }

  /**
   * @param {EventTarget|null} target
   * @returns {Element|null} The component under a page element, or null on
   *   Power Browser's own surfaces.
   */
  function findRuntimeComponentElement(target) {
    if (
      !(target instanceof Element) ||
      runtimeInspectorState.root.contains(target) ||
      runtimeInspectorState.navigator.navigatorBar.contains(target)
    ) {
      return null;
    }
    return target.closest("[data-component]");
  }

  /**
   * @param {string|null|undefined} uuid
   * @returns {string|null} The page builder address that selects a component.
   */
  function getRuntimeInspectorBuilderUrl(uuid) {
    const { identifier, artifactData } = currentPowerBrowserContext || {};
    const endpoint = getCurrentEndpoint(artifactData);
    const pageId = endpoint?.id || endpoint?.pageId;
    if (!uuid || !identifier || !pageId) {
      return null;
    }
    return `${getBettyBuilderOrigin(identifier)}/app/page-builder/${pageId}?selected=${encodeURIComponent(uuid)}`;
  }

  /**
   * Returns the page's Apollo cache as plain data. The runtime exposes its
   * client on the window; a build that does not still hands it to a provider
   * above every component.
   *
   * @returns {object|null}
   */
  function readRuntimeInspectorCache() {
    const hasCache = (client) => typeof client?.cache?.extract === "function";
    let client = pageWindow.__APOLLO_CLIENT__;
    const component = document.querySelector("[data-component]");
    let fiber =
      hasCache(client) || !component
        ? null
        : getRuntimeInspectorFiber(component);
    for (let depth = 0; fiber && depth < 1000; depth += 1) {
      const props = fiber.memoizedProps;
      client = [props?.client, props?.value?.client].find(hasCache);
      if (client) break;
      fiber = fiber.return;
    }
    try {
      return hasCache(client) ? client.cache.extract() : null;
    } catch (error) {
      logger.warn("The runtime inspector could not read the data cache.", error);
      return null;
    }
  }

  function copyRuntimeInspectorText(button, text) {
    GM_setClipboard(text, "text");
    announcePowerBrowser("Copied.");
    const label = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = label;
    }, 1200);
  }

  function openRuntimeInspectorComponent() {
    const url = getRuntimeInspectorBuilderUrl(
      runtimeInspectorState?.current?.uuid,
    );
    if (url) {
      openPowerBrowserTab(url);
    } else {
      announcePowerBrowser("This element has no page builder component.");
    }
  }

  /**
   * @param {Element} element
   * @returns {DOMRect}
   */
  function getRuntimeInspectorRect(element) {
    let node = element;
    let rect = node.getBoundingClientRect();
    // A component with "display: contents" has no box of its own.
    for (
      let depth = 0;
      depth < 5 && !rect.width && !rect.height && node.firstElementChild;
      depth += 1
    ) {
      node = node.firstElementChild;
      rect = node.getBoundingClientRect();
    }
    return rect;
  }

  function clearRuntimeComponent() {
    const state = runtimeInspectorState;
    state.current = null;
    state.outline.hidden = true;
    state.card.hidden = true;
    renderRuntimeInspectorHeader();
    renderRuntimeInspectorBody();
  }

  function positionRuntimeInspectorOutline() {
    const state = runtimeInspectorState;
    if (!state?.current) {
      return;
    }
    if (!state.current.element.isConnected) {
      clearRuntimeComponent();
      return;
    }
    const rect = getRuntimeInspectorRect(state.current.element);
    Object.assign(state.outline.style, {
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
    });
    // No room above a component at the top of the page.
    state.tag.classList.toggle("inside", rect.top < 24);
    state.outline.hidden = false;
  }

  function positionRuntimeInspectorCard() {
    const { card, pointer, left } = runtimeInspectorState;
    if (!pointer) {
      return;
    }
    card.hidden = false;
    const minLeft = 8 + (left ? RUNTIME_INSPECTOR_PANEL_WIDTH : 0);
    const maxLeft =
      window.innerWidth -
      (left ? 0 : RUNTIME_INSPECTOR_PANEL_WIDTH) -
      card.offsetWidth -
      8;
    const below = pointer.y + 18;
    card.style.left = `${Math.max(minLeft, Math.min(pointer.x + 14, maxLeft))}px`;
    card.style.top = `${
      below + card.offsetHeight > window.innerHeight - 8
        ? Math.max(8, pointer.y - card.offsetHeight - 12)
        : below
    }px`;
  }

  function renderRuntimeInspectorCard() {
    const { card, current } = runtimeInspectorState;
    const property = findRuntimeBoundProperty(
      current.options,
      createRuntimeNameLookup(currentPowerBrowserContext?.artifactData),
    );
    const path = getRuntimeComponentPath(current.element)
      .slice(-5)
      .map((element) => element.getAttribute("data-component"));
    // "el" drops the parts that do not apply.
    const content = el("div", {}, [
      el("div", { className: "power-browser-inspector-card-title-v2" }, [
        el("strong", { textContent: current.name }),
        getRuntimeInspectorBuilderUrl(current.uuid) &&
          el("span", {
            className: "power-browser-inspector-card-chip-v2",
            textContent: "Alt + click to open",
          }),
      ]),
      property &&
        el("div", { className: "power-browser-inspector-card-line-v2" }, [
          "Shows ",
          el("code", { textContent: property }),
        ]),
      el("div", {
        className: "power-browser-inspector-card-line-v2",
        textContent: path.join(" › "),
      }),
    ]);
    card.replaceChildren(...content.childNodes);
  }

  /**
   * Makes a component the inspected one: outlines it and shows it in the panel.
   *
   * @param {Element} element
   * @returns {void}
   */
  function selectRuntimeComponent(element) {
    const state = runtimeInspectorState;
    state.current = readRuntimeComponent(element);
    state.tag.textContent = state.current.name;
    positionRuntimeInspectorOutline();
    renderRuntimeInspectorCard();
    renderRuntimeInspectorHeader();
    if (state.tab === "component") {
      renderRuntimeInspectorBody();
    }
  }

  // Moves the panel to the other side when the pointer comes near it, so the
  // components under it can be picked.
  function dodgeRuntimeInspectorPanel() {
    const state = runtimeInspectorState;
    const { x } = state.pointer;
    const near = state.left
      ? x <= RUNTIME_INSPECTOR_PANEL_REACH
      : x >= window.innerWidth - RUNTIME_INSPECTOR_PANEL_REACH;
    // In a narrow window the panel would land under the pointer again.
    if (near && window.innerWidth >= RUNTIME_INSPECTOR_PANEL_REACH * 2) {
      state.left = !state.left;
      state.panel.classList.toggle("left", state.left);
    }
  }

  // Picks the component under the pointer while Alt is held.
  function hoverRuntimeInspectorAtPointer() {
    const { x, y } = runtimeInspectorState.pointer;
    dodgeRuntimeInspectorPanel();
    hoverRuntimeInspectorAt(document.elementFromPoint(x, y));
  }

  function hoverRuntimeInspectorAt(target) {
    const state = runtimeInspectorState;
    const element = findRuntimeComponentElement(target);
    if (!element) {
      state.card.hidden = true;
      return;
    }
    if (element !== state.current?.element) {
      selectRuntimeComponent(element);
    }
    positionRuntimeInspectorCard();
  }

  function renderRuntimeInspectorHeader() {
    const { current, header } = runtimeInspectorState;
    header.replaceChildren(
      el("div", { className: "power-browser-inspector-eyebrow-v2" }, [
        el("span", { textContent: "Runtime inspector" }),
        el("button", {
          type: "button",
          className: "power-browser-inspector-close-v2",
          "aria-label": "Close inspector",
          innerHTML: SvgIcons.close,
          onClick: closeRuntimeInspector,
        }),
      ]),
      el("h2", {
        className: "power-browser-inspector-title-v2",
        textContent: current?.name || "No component",
      }),
      el("code", {
        className: "power-browser-inspector-id-v2",
        textContent: current
          ? current.uuid || "No page builder id"
          : "Hold Alt and hover the page",
      }),
      el("div", { className: "power-browser-inspector-actions-v2" }, [
        el("button", {
          type: "button",
          className:
            "power-browser-inspector-button-v2 power-browser-inspector-primary-v2",
          disabled: !getRuntimeInspectorBuilderUrl(current?.uuid),
          innerHTML: `${SvgIcons.external}<span>Open in page builder</span>`,
          onClick: openRuntimeInspectorComponent,
        }),
        el("button", {
          type: "button",
          className: "power-browser-inspector-button-v2",
          disabled: !current?.uuid,
          textContent: "Copy id",
          onClick: (event) =>
            copyRuntimeInspectorText(event.currentTarget, current.uuid),
        }),
      ]),
    );
  }

  function createRuntimeInspectorSection(title, content) {
    return el("section", {}, [
      el("h3", {
        className: "power-browser-inspector-label-v2",
        textContent: title,
      }),
      content,
    ]);
  }

  function createRuntimeInspectorNote(text) {
    return el("p", {
      className: "power-browser-inspector-note-v2",
      textContent: text,
    });
  }

  /**
   * @param {Array<[string, string]>} rows
   * @returns {HTMLElement} A list of names with their values.
   */
  function createRuntimeInspectorList(rows) {
    return el(
      "dl",
      { className: "power-browser-inspector-list-v2" },
      rows.map(([key, value]) =>
        el("div", {}, [
          el("dt", { textContent: key }),
          el("dd", { textContent: value || "–", title: value }),
        ]),
      ),
    );
  }

  function renderRuntimeInspectorComponentTab() {
    const { current } = runtimeInspectorState;
    if (!current) {
      return [
        createRuntimeInspectorNote(
          "Hold Alt and hover the page to pick a component.",
        ),
      ];
    }
    const lookup = createRuntimeNameLookup(
      currentPowerBrowserContext?.artifactData,
    );
    const path = getRuntimeComponentPath(current.element);
    const shown = path.slice(-RUNTIME_INSPECTOR_PARENT_LIMIT);
    const options = Object.entries(current.options);
    const interactions = renderRuntimeInspectorInteractions();
    return [
      createRuntimeInspectorSection(
        "Parents",
        el("div", { className: "power-browser-inspector-parents-v2" }, [
          path.length > shown.length &&
            createRuntimeInspectorNote(
              `${path.length - shown.length} more above`,
            ),
          shown.map((element, depth) =>
            el("button", {
              type: "button",
              className: "power-browser-inspector-parent-v2",
              "aria-current": element === current.element ? "true" : null,
              style: `padding-left: ${10 + depth * 12}px`,
              textContent: element.getAttribute("data-component"),
              onClick: () => selectRuntimeComponent(element),
            }),
          ),
        ]),
      ),
      // An empty list adds nothing: the body flattens what this returns.
      interactions.length
        ? createRuntimeInspectorSection(
            "Interactions",
            el(
              "div",
              { className: "power-browser-inspector-parents-v2" },
              interactions,
            ),
          )
        : [],
      createRuntimeInspectorSection(
        "Options",
        options.length
          ? createRuntimeInspectorList(
              options.map(([key, value]) => [
                key,
                describeRuntimeOptionValue(value, lookup),
              ]),
            )
          : createRuntimeInspectorNote("This component has no options."),
      ),
    ];
  }

  function renderRuntimeInspectorDataTab() {
    const state = runtimeInspectorState;
    const cache = readRuntimeInspectorCache();
    const queries = listRuntimeQueries(cache);
    if (!queries.length) {
      return [
        createRuntimeInspectorNote("This page has no queries in its cache."),
      ];
    }
    const selected =
      queries.find((query) => query.key === state.queryKey) || queries[0];
    const records = readRuntimeRecords(
      cache,
      selected.refs,
      RUNTIME_INSPECTOR_RECORD_LIMIT,
    );
    const first = records[0] || {};
    const columns = [
      ...("id" in first ? ["id"] : []),
      ...Object.keys(first)
        .filter(
          (key) =>
            key !== "id" && (first[key] === null || typeof first[key] !== "object"),
        )
        .slice(0, 2),
    ];
    const args =
      selected.args && typeof selected.args === "object"
        ? Object.entries(selected.args)
        : [];
    const asText = (value) =>
      value !== null && typeof value === "object"
        ? JSON.stringify(value)
        : String(value ?? "");
    const copyButton = (label, getText) =>
      el("button", {
        type: "button",
        className: "power-browser-inspector-button-v2",
        textContent: label,
        onClick: (event) =>
          copyRuntimeInspectorText(event.currentTarget, getText()),
      });

    return [
      createRuntimeInspectorSection(
        "Queries on this page",
        el(
          "div",
          { className: "power-browser-inspector-queries-v2" },
          queries.map((query) =>
            el(
              "button",
              {
                type: "button",
                className: "power-browser-inspector-query-v2",
                "aria-pressed": String(query === selected),
                onClick: () => {
                  state.queryKey = query.key;
                  renderRuntimeInspectorBody();
                },
              },
              [
                el("code", { textContent: query.name }),
                el("span", {
                  textContent: `${query.refs.length} in cache${
                    query.totalCount === null
                      ? ""
                      : ` of ${query.totalCount}`
                  }`,
                }),
              ],
            ),
          ),
        ),
      ),
      createRuntimeInspectorSection(
        "Arguments",
        args.length
          ? createRuntimeInspectorList(
              args.map(([key, value]) => [key, asText(value)]),
            )
          : createRuntimeInspectorNote("This query has no arguments."),
      ),
      createRuntimeInspectorSection(
        records.length < selected.refs.length
          ? `Records in cache, first ${records.length} of ${selected.refs.length}`
          : "Records in cache",
        columns.length
          ? el("table", { className: "power-browser-inspector-table-v2" }, [
              el("thead", {}, [
                el(
                  "tr",
                  {},
                  columns.map((column) =>
                    el("th", { scope: "col", textContent: column }),
                  ),
                ),
              ]),
              el(
                "tbody",
                {},
                records.map((record) =>
                  el(
                    "tr",
                    {},
                    columns.map((column) =>
                      el("td", {
                        textContent: asText(record[column]),
                        title: asText(record[column]),
                      }),
                    ),
                  ),
                ),
              ),
            ])
          : createRuntimeInspectorNote("No records in the cache for this query."),
      ),
      el("div", { className: "power-browser-inspector-actions-v2" }, [
        copyButton("Copy query", () =>
          JSON.stringify(
            { query: selected.name, arguments: selected.args },
            null,
            2,
          ),
        ),
        copyButton("Copy records", () =>
          JSON.stringify(readRuntimeRecords(cache, selected.refs), null, 2),
        ),
      ]),
      createRuntimeInspectorNote(
        "Read from the page's own cache. Nothing is stored or sent.",
      ),
    ];
  }

  function renderRuntimeInspectorBody() {
    const state = runtimeInspectorState;
    state.tabs.forEach((tab) =>
      tab.setAttribute("aria-selected", String(tab.dataset.tab === state.tab)),
    );
    state.body.replaceChildren(
      ...(state.tab === "data"
        ? renderRuntimeInspectorDataTab()
        : renderRuntimeInspectorComponentTab()
      ).flat(),
    );
  }

  /**
   * True for a pointer event that picks a component: Alt is held over the
   * page. The page must not see it, or the pick would also press a button or
   * follow a link.
   */
  function isRuntimeInspectorPick(event) {
    return event.altKey && Boolean(findRuntimeComponentElement(event.target));
  }

  function handleRuntimeInspectorPointerMove(event) {
    runtimeInspectorState.pointer = { x: event.clientX, y: event.clientY };
    if (event.altKey) {
      hoverRuntimeInspectorAtPointer();
    } else {
      runtimeInspectorState.card.hidden = true;
    }
  }

  function handleRuntimeInspectorKey(event) {
    const { pointer, card } = runtimeInspectorState;
    if (event.key === "Alt") {
      if (event.type === "keyup") {
        card.hidden = true;
        // Keeps a lone Alt from moving the focus to the browser's menu.
        event.preventDefault();
      } else if (pointer && !event.repeat) {
        hoverRuntimeInspectorAtPointer();
      }
    } else if (
      event.type === "keydown" &&
      !powerBrowserActiveModals.size &&
      shortcutMatchesEvent(
        getSettingValue("extraDialogCloseShortcut") || "Escape",
        event,
      )
    ) {
      closeRuntimeInspector();
    }
  }

  function handleRuntimeInspectorPress(event) {
    if (!isRuntimeInspectorPick(event)) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    if (event.type === "click") {
      selectRuntimeComponent(findRuntimeComponentElement(event.target));
      openRuntimeInspectorComponent();
    }
  }

  function openRuntimeInspector(navigator) {
    if (runtimeInspectorState) {
      return;
    }
    const tag = el("span", { className: "power-browser-inspector-tag-v2" });
    const outline = el(
      "div",
      { className: "power-browser-inspector-outline-v2", hidden: true },
      [tag],
    );
    const card = el("div", {
      className: "power-browser-inspector-card-v2",
      hidden: true,
    });
    const header = el("header", {
      className: "power-browser-inspector-header-v2",
    });
    const body = el("div", {
      className: "power-browser-inspector-body-v2",
      role: "tabpanel",
    });
    const tabs = [
      ["component", "Component"],
      ["data", "Data"],
    ].map(([id, label]) =>
      el("button", {
        type: "button",
        role: "tab",
        className: "power-browser-inspector-tab-v2",
        dataset: { tab: id },
        textContent: label,
        onClick: () => {
          runtimeInspectorState.tab = id;
          renderRuntimeInspectorBody();
        },
      }),
    );
    const panel = el(
      "aside",
      {
        className: "power-browser-inspector-panel-v2",
        "aria-label": "Runtime inspector",
      },
      [
        header,
        el(
          "div",
          { className: "power-browser-inspector-tabs-v2", role: "tablist" },
          tabs,
        ),
        body,
        el("p", {
          className: "power-browser-inspector-hint-v2",
          textContent:
            "Alt + hover picks a component. Alt + click opens it in the page builder.",
        }),
      ],
    );
    const root = el("div", { className: "power-browser-inspector-v2" }, [
      outline,
      card,
      panel,
    ]);
    applyPowerBrowserThemeClasses(root);
    const listeners = new AbortController();
    runtimeInspectorState = {
      navigator,
      root,
      outline,
      tag,
      card,
      panel,
      header,
      body,
      tabs,
      listeners,
      current: null,
      pointer: null,
      left: false,
      tab: "component",
      queryKey: null,
      scripts: new Map(),
    };
    // In the capture phase, so that a pick stops before the page handles it
    // and scrolling inside any container moves the outline.
    const listen = (types, handler) =>
      types.forEach((type) =>
        window.addEventListener(type, handler, {
          capture: true,
          signal: listeners.signal,
        }),
      );
    listen(["pointermove"], handleRuntimeInspectorPointerMove);
    listen(["keydown", "keyup"], handleRuntimeInspectorKey);
    listen(
      ["pointerdown", "mousedown", "pointerup", "mouseup", "click"],
      handleRuntimeInspectorPress,
    );
    listen(["scroll", "resize"], positionRuntimeInspectorOutline);
    document.body.appendChild(root);
    navigator.controls
      .get("buttonRuntimeInspect")
      ?.setAttribute("aria-pressed", "true");
    renderRuntimeInspectorHeader();
    renderRuntimeInspectorBody();
  }

  function closeRuntimeInspector() {
    const state = runtimeInspectorState;
    if (!state) {
      return;
    }
    state.listeners.abort();
    state.root.remove();
    state.navigator.controls
      .get("buttonRuntimeInspect")
      ?.setAttribute("aria-pressed", "false");
    runtimeInspectorState = null;
  }

  function toggleRuntimeInspector(navigator) {
    if (runtimeInspectorState) {
      closeRuntimeInspector();
    } else {
      openRuntimeInspector(navigator);
    }
  }

  /** Follows the page after a route change: the component may be gone. */
  function syncRuntimeInspector() {
    if (!runtimeInspectorState) {
      return;
    }
    positionRuntimeInspectorOutline();
    renderRuntimeInspectorHeader();
    renderRuntimeInspectorBody();
  }

  function configureRuntimeInspectorButton(navigator, visible) {
    const button = navigator.controls.get("buttonRuntimeInspect");
    if (!button) {
      return;
    }
    button.classList.toggle("power-browser-hidden-v2", !visible);
    setNavigatorControlDisabled(button, !visible);
    if (!visible) {
      closeRuntimeInspector();
      return;
    }
    if (!button.dataset.powerBrowserListener) {
      button.dataset.powerBrowserListener = "true";
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () =>
        toggleRuntimeInspector(navigator),
      );
    }
  }
