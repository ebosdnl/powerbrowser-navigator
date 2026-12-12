  const BETTY5_MODERN_BACKOFFICE_SETTING = "extraB5ModernBackoffice";
  // Every rule is nested under this root class, so toggling it on <html>
  // switches the whole restyle while the stylesheet stays injected.
  const BETTY5_MODERN_BACKOFFICE_CLASS = "bbx";
  const BETTY5_MODERN_BACKOFFICE_STYLE_ID =
    "power-browser-b5-modern-backoffice-style-v2";

  // Constraints to keep when editing these rules:
  // - Do not change the geometry of the icon bar (64px) or the side menu
  //   (250px): Betty 5 positions .main.wrapper with an inline `left` computed
  //   in JavaScript.
  // - Use `background-color`, not the `background` shorthand, on elements that
  //   carry icons as background images or clip their background (the icon bar
  //   items): the shorthand resets both.
  // - Do not set `overflow` on .builderbar .drop_out_bottom: Betty 5 relies on
  //   its own `overflow: auto` and `max-height` there.
  // - Native CSS nesting, container queries and color-mix() require a current
  //   Chromium.
  // - The stylesheet is a template literal: no backticks or \${ in it, comments
  //   included.
  // - Dialog and filter geometry is positioned absolutely or measured by Betty 5:
  //   restyle with colours, radii and shadows rather than borders or heights.
  // - Take surface, text and border colours from the --bx tokens, so that each
  //   Power Browser theme covers them; only white on an accent fill, the red
  //   and green status fills and the dimming overlays are the same in every
  //   theme. Betty 5 paints many surfaces white itself: in the dark theme each
  //   of those needs a rule here.
  // - This stylesheet is inserted at document-start, before Betty 5's own, so
  //   Betty 5 wins ties: a rule needs a strictly higher specificity than every
  //   Betty 5 rule it overrides, including their hover, focus and !important
  //   variants. html.bbx adds (0,1,1).
  const BETTY5_MODERN_BACKOFFICE_CSS = `
    html.bbx {
      /* The light theme. The blocks below override these tokens to match the
         dark and Betty themes of Power Browser. */
      --bx-accent: #e9004c;
      --bx-accent-hover: #c90042;
      --bx-accent-soft: #fff0f5;
      --bx-accent-text: #e9004c;
      /* The accent of the current-item bars on the dark shell. */
      --bx-accent-bright: #ff2e72;
      /* The shell: the icon bar, and what shows behind the rounded corners
         of the menu, the lists and the slide-overs. --bx-bar paints it and
         may be a gradient, so it only goes in the background shorthand;
         --bx-shell is its solid colour. */
      --bx-shell: #151823;
      --bx-bar: var(--bx-shell);
      --bx-bar-icon: var(--bx-panel-muted);
      --bx-bar-hover: var(--bx-panel-hover);
      --bx-bar-active: rgba(255, 255, 255, .12);
      --bx-bar-marker: var(--bx-accent-bright);
      /* The menu next to the icon bar, graphite in every theme. */
      --bx-panel: #1c1f2b;
      /* What paints the menu: its own colour, or a wash that lets the
         shell show through. */
      --bx-panel-fill: var(--bx-panel);
      --bx-panel-text: #d7dae3;
      --bx-panel-strong: #fff;
      --bx-panel-muted: #9aa1b2;
      --bx-panel-hover: rgba(255, 255, 255, .06);
      --bx-panel-active: rgba(255, 255, 255, .1);
      --bx-panel-card: rgba(255, 255, 255, .05);
      --bx-panel-line: rgba(255, 255, 255, .08);
      --bx-panel-switch: #4a5165;
      --bx-sheet-radius: 14px;
      /* Action diagrams: start and end, conditions, connectors and the
         true and false markers of a condition. */
      --bx-flow: #8b91a1;
      --bx-flow-terminal: var(--bx-panel);
      --bx-flow-condition: #fbe3a1;
      --bx-flow-condition-text: #4d3a00;
      --bx-flow-true: #17603a;
      --bx-flow-false: #9b1c2e;
      /* The way back of a loop or group, the dots of the diagram's ground,
         and loops and groups: a tint with an outline and dark text. */
      --bx-flow-soft: #c3c7d1;
      --bx-flow-dot: var(--bx-border-strong);
      --bx-flow-loop: #eaf2fe;
      --bx-flow-loop-line: #4a90e2;
      --bx-flow-loop-text: #1d4f91;
      --bx-flow-group: #e9f7ec;
      --bx-flow-group-line: #3fae4a;
      --bx-flow-group-back: #cdebd2;
      --bx-flow-group-text: #1c5a26;
      --bx-bg: #f7f7f9;
      --bx-surface: #fff;
      --bx-subtle: #fafafb;
      --bx-field: #fff;
      --bx-hover: #f3f4f6;
      --bx-row-hover: #f8f9fb;
      --bx-border: #e2e4e9;
      --bx-divider: #eff0f3;
      --bx-border-strong: #d4d7de;
      --bx-text: #262a3a;
      --bx-muted: #656b79;
      --bx-faint: #9ca1ad;
      --bx-scrollbar: #c9ced6;
      --bx-danger: #e11d48;
      --bx-danger-soft: #fff1f2;
      --bx-warning: #9a5b00;
      --bx-warning-soft: #fef3c7;
      --bx-shadow: 17, 24, 39;
      --bx-radius: 8px;
      --bx-font: "Inter", "Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;

      &[data-bbx-theme="dark"] {
        color-scheme: dark;
        --bx-accent-hover: #ff2e72;
        --bx-accent-soft: #43283a;
        --bx-accent-text: #ff9cbd;
        /* The icon bar stays the darkest surface and the menu one step
           lighter, both below the content. */
        --bx-shell: #0f1117;
        --bx-panel: #171a24;
        /* The navy start and end pills would nearly vanish on the dark
           diagram: lighter pills keep their white labels. */
        --bx-flow-terminal: var(--bx-border-strong);
        --bx-flow-condition: #5a4816;
        --bx-flow-condition-text: #fde7a6;
        --bx-flow-true: #5fd68f;
        --bx-flow-false: #ff8197;
        --bx-flow-soft: #5b6274;
        --bx-flow-dot: var(--bx-border);
        --bx-flow-loop: #1f3350;
        --bx-flow-loop-line: #5b9cf0;
        --bx-flow-loop-text: #cfe2ff;
        --bx-flow-group: #1f3a26;
        --bx-flow-group-line: #5fd68f;
        --bx-flow-group-back: #2b5236;
        --bx-flow-group-text: #c9f2d3;
        --bx-bg: #1f2330;
        --bx-surface: #282d3b;
        --bx-subtle: #242836;
        --bx-field: #202431;
        --bx-hover: #343949;
        --bx-row-hover: #2e3342;
        --bx-border: #404657;
        --bx-divider: #343949;
        --bx-border-strong: #4a5061;
        --bx-text: #f4f5f7;
        --bx-muted: #aeb4c2;
        --bx-faint: #858b9b;
        --bx-scrollbar: #4a5061;
        --bx-danger: #ff6b81;
        --bx-danger-soft: #421f25;
        --bx-warning: #fcd34d;
        --bx-warning-soft: #3d3317;
        --bx-shadow: 0, 0, 0;

        /* Betty 5 draws the search magnifier in navy. */
        :is(.pane .header, .modal.grid .modal-header) .quicksearch ul.autocompletes {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Ccircle cx='6.9' cy='6.9' r='4.4' fill='none' stroke='%23aeb4c2' stroke-width='1.8'/%3E%3Cpath d='M10.3 10.3L14 14' stroke='%23aeb4c2' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
        }
        /* Light illustrations: below a short list, in an empty list, behind
           the changes panel, the data model and the endpoints overview. */
        .pane.grid .body,
        .pane.grid .body .no-records,
        .pane .body .info-tabs.changes,
        .pane.schema .body,
        #endpoints_overview_container { background-image: none; }
        /* The magnifier of the block search in wizards, on hover and focus. */
        .wizard-blocks-wrapper .search:is(:hover, :focus) {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Ccircle cx='6.9' cy='6.9' r='4.4' fill='none' stroke='%23f4f5f7' stroke-width='1.8'/%3E%3Cpath d='M10.3 10.3L14 14' stroke='%23f4f5f7' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
        }
        /* The colour picker's Choose button, a light gradient. */
        .sp-betty.sp-container button {
          background-color: var(--bx-hover);
          background-image: none;
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        .sp-betty.sp-container button:hover {
          background-color: var(--bx-border);
          background-image: none;
        }
        /* Betty 5 draws the batch action arrow in mid grey. */
        .grid .footer form {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpolygon fill='%23aeb4c2' points='10,7.5 13,10.5 10,13.5'/%3E%3Cpath fill='none' stroke='%23aeb4c2' stroke-linecap='round' stroke-linejoin='round' d='M11.2 10.4H7.1C5.4 10.4 4 9 4 7.3V3'/%3E%3C/svg%3E");
        }
        /* The sort arrow of the sorted column, grey and black on hover. */
        div.grid th a.sortable.sortable-active {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpolygon fill='%23aeb4c2' points='4,5 12,5 8,10'/%3E%3C/svg%3E");
          &:hover {
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpolygon fill='%23f4f5f7' points='4,5 12,5 8,10'/%3E%3C/svg%3E");
          }
          &.sortable-up {
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpolygon fill='%23aeb4c2' points='12,10 4,10 8,5'/%3E%3C/svg%3E");
          }
          &.sortable-up:hover {
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpolygon fill='%23f4f5f7' points='12,10 4,10 8,5'/%3E%3C/svg%3E");
          }
        }
        /* The select caret and the search field magnifier, drawn for a white
           field. */
        select.form-control {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 6.25L8 9.75l3.5-3.5' fill='none' stroke='%23aeb4c2' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
        }
        /* Betty 5 fills disabled fields in panes with the background
           shorthand, which drops the caret: keep it dropped. */
        .pane select.form-control[disabled],
        .pane fieldset[disabled] select.form-control { background-image: none; }
        /* Only where Betty 5 pads the field for its magnifier. */
        :is(.advanced-form, .body, .pane, fieldset) .form-control.search {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Ccircle cx='6.9' cy='6.9' r='4.4' fill='none' stroke='%23aeb4c2' stroke-width='1.8'/%3E%3Cpath d='M10.3 10.3L14 14' stroke='%23aeb4c2' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
        }
        :is(.advanced-form, .body, .pane, fieldset) .form-control.search:is(:hover, :focus) {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Ccircle cx='6.9' cy='6.9' r='4.4' fill='none' stroke='%23f4f5f7' stroke-width='1.8'/%3E%3Cpath d='M10.3 10.3L14 14' stroke='%23f4f5f7' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
        }
        /* The white arrow at the tail of a product change card. */
        .product-change::after { filter: opacity(0); }
      }

      &[data-bbx-theme="betty"] {
        --bx-accent: #395afc;
        --bx-accent-hover: #233fc4;
        --bx-accent-soft: #e8edff;
        --bx-accent-text: #2f4fe6;
        --bx-accent-bright: #8ea2ff;
        /* The icon bar and the menu share the Betty gradient. The menu lays a
           navy wash over it, which sets it apart from the bar and keeps
           white text readable down to the gradient's cyan end. On the
           gradient the menu's texts are white and its states lighten.
           --bx-panel stays a solid navy for what cannot take a wash. */
        --bx-shell: #101632;
        --bx-bar: linear-gradient(180deg, #e9004c 0%, #395afc 52%, #11abd1 100%);
        --bx-bar-icon: rgba(255, 255, 255, .82);
        --bx-bar-hover: rgba(255, 255, 255, .16);
        --bx-bar-active: rgba(255, 255, 255, .24);
        --bx-bar-marker: #fff;
        --bx-panel: #18214e;
        --bx-panel-fill: rgba(16, 22, 50, .3);
        --bx-panel-text: #fff;
        --bx-panel-muted: rgba(255, 255, 255, .86);
        --bx-panel-hover: rgba(255, 255, 255, .14);
        --bx-panel-active: rgba(255, 255, 255, .22);
        --bx-panel-card: rgba(255, 255, 255, .12);
        --bx-panel-line: rgba(255, 255, 255, .2);
        --bx-panel-switch: rgba(16, 22, 50, .45);
        --bx-bg: #f3f6ff;
        --bx-subtle: #f8f9ff;
        --bx-hover: #eef2ff;
        --bx-row-hover: #f7f9ff;
        --bx-border: #dce2ff;
        --bx-divider: #edf0ff;
        --bx-border-strong: #bec9ff;
        --bx-text: #29304a;
        --bx-muted: #5d6685;
        --bx-faint: #9499aa;
        --bx-scrollbar: #c4cdf5;
      }

      /* ---------- Base ---------- */
      body {
        background: var(--bx-bg);
        color: var(--bx-text);
        font-family: var(--bx-font);
        -webkit-font-smoothing: antialiased;
      }
      .pane, .sidebar, .builderbar,
      .fieldsets legend, .main-fieldsets legend {
        font-family: var(--bx-font);
      }
      a { color: var(--bx-accent-text); }

      ::-webkit-scrollbar { width: 12px; height: 12px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb {
        background: var(--bx-scrollbar);
        border: 3px solid transparent;
        border-radius: 8px;
        background-clip: content-box;
      }
      ::-webkit-scrollbar-thumb:hover { background-color: var(--bx-faint); }
      ::-webkit-scrollbar-corner { background: transparent; }

      /* ---------- Icon bar on the far left ---------- */
      .builderbar { background: var(--bx-bar); }
      /* Each item is a 64px square. Its padding clips the background to a
         44px chip inside it, rounded by the 22px corner less the padding,
         which also works on the Betty gradient. Betty 5's hover and active
         rules reset the clip with the background shorthand, so each state
         sets it again. */
      .builderbar .firstlvl,
      .builderbar .nolvl {
        padding: 10px;
        background-clip: content-box;
        background-color: transparent;
        border-radius: 22px;
        color: var(--bx-bar-icon);
        transition: background-color .12s ease, color .12s ease;
      }
      /* On short screens Betty 5 makes the items 44px high. */
      @media (max-height: 650px) {
        .builderbar :is(.firstlvl, .nolvl) { padding-block: 0; }
      }
      .builderbar .firstlvl:is(:hover, .hover),
      .builderbar .nolvl:hover {
        background-clip: content-box;
        background-color: var(--bx-bar-hover);
        color: var(--bx-panel-strong);
      }
      .builderbar .firstlvl:not(.no-active).active,
      .builderbar .nolvl:not(.no-active).active {
        background-clip: content-box;
        background-color: var(--bx-bar-active);
        color: var(--bx-panel-strong);
      }
      /* The current item's bar at the icon bar's left edge. Betty 5 uses
         ::before on the items with a menu, and ::after on none. */
      .builderbar :is(.firstlvl, .nolvl):not(.no-active).active::after {
        content: "";
        position: absolute;
        top: calc(50% - 10px);
        left: 0;
        width: 4px;
        height: 20px;
        border-radius: 0 4px 4px 0;
        background-color: var(--bx-bar-marker);
      }
      /* Betty 5 fills the icons white: follow each item's colour instead. */
      .builderbar :is(.firstlvl, .nolvl) > :is(svg, .svgcontainer > svg) :is(path, polygon) {
        fill: currentColor;
      }
      .builderbar .playbutton .playholder {
        background-color: var(--bx-accent);
        border-color: transparent;
      }
      .builderbar .playbutton:hover .playholder { background-color: var(--bx-accent-hover); }
      .builderbar .playbutton:hover svg { fill: #fff; }
      /* The .firstlvl step outranks Betty 5's ".firstlvl.open" border. */
      .builderbar .firstlvl :is(.drop_out_bottom, .drop_out_content) {
        background-color: var(--bx-surface);
        border: 1px solid var(--bx-border);
        border-radius: var(--bx-radius);
        box-shadow: 0 12px 32px rgba(var(--bx-shadow), .16);
        li {
          background-color: var(--bx-surface);
          color: var(--bx-text);
        }
        li :is(label, .desc) { color: var(--bx-text); }
        /* Betty 5 fills these icons with a fixed navy, or leaves them black. */
        li svg :is(path, polygon) { fill: var(--bx-muted); }
        li svg [stroke]:not([stroke="none"]) { stroke: var(--bx-muted); }
        li:hover {
          background-color: var(--bx-hover);
          border-left-color: var(--bx-accent);
        }
        li:hover svg :is(path, polygon) { fill: var(--bx-text); }
        li:hover svg [stroke]:not([stroke="none"]) { stroke: var(--bx-text); }
        li:is(.active, :active),
        li:is(.active, :active) :is(label, .desc) {
          background-color: var(--bx-accent);
          border-left-color: var(--bx-accent);
          color: #fff;
        }
        li:is(.active, :active) svg :is(path, polygon) { fill: #fff; }
        li:is(.active, :active) svg [stroke]:not([stroke="none"]) { stroke: #fff; }
      }

      /* ---------- Top bars ---------- */
      .pane > .header_raumer > .header {
        background: var(--bx-surface);
        color: var(--bx-text);
        border-bottom: 1px solid var(--bx-border);
        box-shadow: none;
      }
      .pane .header .title {
        color: var(--bx-text);
        font-size: 14px;
        font-weight: 600;
      }
      .pane .header .title a { color: var(--bx-accent-text); }
      /* Betty 5 writes these links white on its navy header. */
      .pane .header > a { color: var(--bx-muted); }
      .pane .header > a:hover { color: var(--bx-text); }
      /* Icon buttons, such as export, filter and the tabs of an action, are
         full-height squares: an inset ring in the header's colour draws a
         rounded chip inside them without changing their size. */
      .pane .header .btn-bettydarkblue {
        border-radius: 14px;
        color: var(--bx-muted);
      }
      /* Betty 5 fills their icons light grey, dimmer when a tab has nothing
         to show. Not the icons in their hover labels. */
      .pane .header .btn-bettydarkblue > svg path { fill: currentColor; }
      .pane .header .btn-bettydarkblue.missing:not(:hover) > svg path { fill: var(--bx-faint); }
      .pane .header .btn-bettydarkblue:hover,
      .pane .header .btn-bettydarkblue:focus,
      .pane .header .open > .btn-bettydarkblue {
        background: transparent;
        color: var(--bx-text);
      }
      .pane .header .btn-bettydarkblue:hover {
        background-color: var(--bx-hover);
        box-shadow: inset 0 0 0 4px var(--bx-surface);
      }
      .pane .header .spinner { color: var(--bx-muted); }
      .pane .header .btn-bettytransparent {
        background: var(--bx-surface);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .pane .header .btn-bettytransparent:hover {
        background: var(--bx-hover);
        color: var(--bx-text);
      }
      /* An action's Run button, neutral beside the accent Edit button. */
      .pane .header .btn-run {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .pane .header .btn-run:is(:hover, :focus, :active, .active) {
        background-color: var(--bx-hover);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      /* The quick search of a list, and of the dialog that picks a record. */
      :is(.pane .header, .modal.grid .modal-header) .quicksearch ul.autocompletes {
        background-color: var(--bx-hover);
        border-radius: var(--bx-radius);
        color: var(--bx-text);
      }
      :is(.pane .header, .modal.grid .modal-header) .quicksearch input { color: var(--bx-text); }
      /* The search builds tokens of a column pill and a value pill. Betty 5
         fills them teal and grey with white text, a column still being
         chosen navy, and a selected value teal. */
      :is(.pane .header, .modal.grid .modal-header) .quicksearch ul.autocompletes li.token {
        :is(label, input, span.input) { color: var(--bx-text); }
        &:is(.empty, .used) label {
          background: var(--bx-accent);
          color: #fff;
        }
        &:is(.empty, .used) input { background-color: var(--bx-border-strong); }
        &:is(.empty, .used).semi label {
          background: var(--bx-muted);
          color: var(--bx-surface);
        }
        &:is(.empty, .used).semi span.input {
          background: var(--bx-border);
          border-left-color: var(--bx-border-strong);
          color: var(--bx-muted);
        }
        &:is(.empty, .used).selected span.input {
          background: var(--bx-accent);
          color: #fff;
        }
        .remove { color: var(--bx-muted); }
        .remove:hover { color: var(--bx-text); }
        ul li { color: var(--bx-text); }
        ul li:is(.selected, :hover) {
          background: var(--bx-accent-soft);
          color: var(--bx-accent-text);
        }
      }

      /* ---------- Quick switcher (icon bar) ---------- */
      /* Betty 5 styles it with two ids, so these rules start with them too. */
      #objectswitcher #searchbox {
        background: var(--bx-surface);
        border-radius: 14px;
        box-shadow: 0 24px 64px rgba(var(--bx-shadow), .32);
        color: var(--bx-text);
        font-family: var(--bx-font);
        .search-header p { color: var(--bx-muted); }
        .close-popup { color: var(--bx-faint); }
        .close-popup:hover { color: var(--bx-text); }
        input {
          background-color: var(--bx-field);
          border-color: var(--bx-border-strong);
          border-radius: 10px;
          color: var(--bx-text);
          font-family: var(--bx-font);
          font-weight: 600;
        }
        input:focus {
          border-color: var(--bx-accent);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--bx-accent) 22%, transparent);
        }
        ul li {
          border-radius: 6px;
          color: var(--bx-text);
        }
        ul li:hover { background: var(--bx-hover); }
        ul li.active {
          background: var(--bx-accent-soft);
          color: var(--bx-accent-text);
        }
        .obj-switcher-icon path { fill: var(--bx-muted); }
        .active .obj-switcher-icon path { fill: var(--bx-accent-text); }
      }

      /* ---------- Help ---------- */
      /* The header button toggles the help popup, and Betty 5 also opens it by
         itself when a list has no records. The overview, the article and the
         white overlay behind them open from that popup. jQuery shows them with
         an inline display, which only !important outranks. */
      .pane .header .show-help,
      .popup-help-container,
      .popup-help-overview-container,
      .popup-help-article-container,
      .help-overlay {
        display: none !important;
      }

      /* ---------- Buttons ---------- */
      .btn { transition: background-color .12s ease, border-color .12s ease, color .12s ease; }
      .btn-round { border-radius: var(--bx-radius); border-width: 1px; }
      .btn-bettyblue,
      .btn-bettyblue:focus {
        background-color: var(--bx-accent);
        border-color: var(--bx-accent);
        color: #fff;
      }
      .btn-bettyblue:hover,
      .btn-bettyblue:active,
      .btn-bettyblue.active,
      .open > .btn-bettyblue.dropdown-toggle {
        background-color: var(--bx-accent-hover);
        border-color: var(--bx-accent-hover);
        color: #fff;
      }
      /* In a disabled fieldset Betty 5's teal ties or beats the rules above. */
      fieldset[disabled] .btn-bettyblue {
        background-color: var(--bx-accent);
        border-color: var(--bx-accent);
      }
      /* The filled nav button, teal in every state. */
      .btn-bettynavbettyblue,
      .btn-bettynavbettyblue:is(:focus, .focus) {
        background-color: var(--bx-accent);
        border-color: var(--bx-accent);
        color: #fff;
      }
      .btn-bettynavbettyblue:is(:hover, :active, .active),
      .open > .btn-bettynavbettyblue.dropdown-toggle {
        background-color: var(--bx-accent-hover);
        border-color: var(--bx-accent-hover);
        color: #fff;
      }
      .btn-bettynavbettyblue:is(.disabled, [disabled]),
      fieldset[disabled] .btn-bettynavbettyblue {
        background-color: var(--bx-accent);
        border-color: var(--bx-accent);
      }
      .btn-bettyred { background-color: #e11d48; border-color: #e11d48; }
      .btn-bettyred:hover { background-color: #be123c; border-color: #be123c; }
      .btn-bettydark {
        background: var(--bx-surface);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .btn-bettydark:hover { background: var(--bx-hover); color: var(--bx-text); }
      /* After the hover rule, which these tie, so a hovered pressed button
         keeps the pressed look. */
      .btn-bettydark:is(.active, :active),
      .open > .btn-bettydark.dropdown-toggle {
        background-color: var(--bx-hover);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .btn-bettydark:is(.active, :active) svg path,
      .open > .btn-bettydark.dropdown-toggle svg path { fill: var(--bx-accent-text); }
      .btn-bettydark.inverse:is(.active, :active),
      .open > .btn-bettydark.inverse.dropdown-toggle {
        background-color: var(--bx-hover);
        border-color: transparent var(--bx-border);
        color: var(--bx-text);
      }
      .btn-bettydark.inverse:is(.active, :active) svg path,
      .open > .btn-bettydark.inverse.dropdown-toggle svg path { fill: var(--bx-text); }
      .btn-secondary,
      .btn-bettynavlight {
        background-color: var(--bx-surface);
        border: 1px solid var(--bx-border);
        border-radius: var(--bx-radius);
        color: var(--bx-text);
      }
      .btn-secondary:hover,
      .btn-bettynavlight:hover { background-color: var(--bx-hover); color: var(--bx-text); }
      .btn-bettynavlight i { color: var(--bx-muted); }
      .btn-bettynavlight svg path { fill: var(--bx-muted); }
      .btn-bettynavlight:is(.active, :active),
      .open > .btn-bettynavlight.dropdown-toggle {
        background-color: var(--bx-accent-soft);
        border-color: color-mix(in srgb, var(--bx-accent) 35%, transparent);
        color: var(--bx-accent-text);
        i { color: inherit; }
        svg path { fill: currentColor; }
      }
      /* Betty 5 refills disabled buttons light grey on hover, focus and press,
         and inside a disabled fieldset. After the pressed rule, which it ties. */
      .btn-bettynavlight:is(.disabled, [disabled]),
      fieldset[disabled] .btn-bettynavlight {
        background-color: var(--bx-hover);
        border-color: var(--bx-border);
      }
      /* Betty 5's grey nav button, pressed like the light one. */
      .btn-bettynavgrey {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
        color: var(--bx-muted);
      }
      .btn-bettynavgrey i { color: var(--bx-muted); }
      .btn-bettynavgrey svg path { fill: var(--bx-muted); }
      .btn-bettynavgrey:hover {
        background-color: var(--bx-hover);
        color: var(--bx-text);
        i { color: inherit; }
        svg path { fill: currentColor; }
      }
      .btn-bettynavgrey:is(.active, :active),
      .open > .btn-bettynavgrey.dropdown-toggle {
        background-color: var(--bx-accent-soft);
        border-color: color-mix(in srgb, var(--bx-accent) 35%, transparent);
        color: var(--bx-accent-text);
        i { color: inherit; }
        svg path { fill: currentColor; }
      }
      .btn-bettynavgrey:is(.disabled, [disabled]),
      fieldset[disabled] .btn-bettynavgrey {
        background-color: var(--bx-hover);
        border-color: var(--bx-border);
      }
      /* .btn outranks Betty 5's rules for the sub view buttons. */
      .btn.btn-bettynavlight .badge {
        background-color: var(--bx-hover);
        color: var(--bx-muted);
      }
      .btn-group > .btn-bettynavlight:first-child:not(:last-child) {
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
      }
      .btn-group > .btn-bettynavlight:last-child:not(:first-child) {
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;
      }
      .btn-bettynavgreen {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
        border-radius: var(--bx-radius);
        color: var(--bx-text);
        overflow: hidden;
      }
      .btn-bettynavgreen .icon-holder { background-color: #16a34a; }
      /* Disabled, for example while it saves. */
      .btn-bettynavgreen:is(.disabled, [disabled]),
      fieldset[disabled] .btn-bettynavgreen { background-color: var(--bx-hover); }
      /* Light filled buttons: Bootstrap's default, Betty 5's light one with
         its near-black outline, and its toggle. */
      .btn-default,
      .btn-bettylight {
        background-color: var(--bx-surface);
        color: var(--bx-text);
      }
      .btn-default { border-color: var(--bx-border-strong); }
      .btn-bettylight { border-color: var(--bx-text); }
      .btn-default:is(:hover, :focus, .focus, .active, :active),
      .open > .btn-default.dropdown-toggle,
      .btn-bettylight:is(:hover, :focus, .focus, .active, :active),
      .open > .btn-bettylight.dropdown-toggle {
        background-color: var(--bx-hover);
        color: var(--bx-text);
      }
      /* Disabled buttons do not react, and Betty 5 refills them white on
         hover and focus and inside a disabled fieldset, where it ties the
         rules above. */
      .btn-default:is(.disabled, [disabled]),
      fieldset[disabled] .btn-default {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
      }
      .btn-bettylight:is(.disabled, [disabled]),
      fieldset[disabled] .btn-bettylight {
        background-color: var(--bx-surface);
        border-color: var(--bx-text);
      }
      .btn-bettytoggle {
        background-color: var(--bx-surface);
        border-color: var(--bx-surface);
        color: var(--bx-text);
      }
      .btn-bettytoggle:hover {
        border-color: var(--bx-accent);
        color: var(--bx-text);
      }
      .btn-bettytoggle.active {
        background-color: var(--bx-accent);
        border-color: var(--bx-accent);
        color: #fff;
      }
      /* Borderless buttons. Betty 5 darkens every button's text on hover, and
         clear buttons set no colour of their own. */
      .btn-clear:is(:hover, :focus, .focus) { color: var(--bx-text); }
      .btn-clear:is(.active, .focus, :active, :focus, :hover) .fa-cog { color: var(--bx-accent-text); }
      /* Also outranks Betty 5's dark blue hover. Its grey hover on disabled
         link buttons still wins. */
      .btn-link { color: var(--bx-accent-text); }
      /* The pane header styles its own. :where keeps Betty 5's unchanged
         border on disabled buttons. */
      .btn-bettytransparent:where(:not(.disabled, [disabled], fieldset[disabled] *)):is(.focus, :focus, :hover) {
        border-color: var(--bx-accent);
      }
      .btn-bettytransparent.inverse {
        border-color: var(--bx-text);
        color: var(--bx-text);
      }
      .btn-bettytransparent.inverse:is(:focus, :hover) { border-color: var(--bx-accent); }
      /* Outline icon buttons. */
      .basic-input-button-group .btn {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
        color: var(--bx-muted);
      }
      .basic-input-button-group .btn:hover {
        background-color: var(--bx-hover);
        color: var(--bx-text);
      }
      .basic-input-button-group .btn.active {
        background-color: var(--bx-border);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .basic-input-button-group .btn svg path { fill: var(--bx-muted); }
      .basic-input-button-group .btn:is(:hover, .active) svg path { fill: var(--bx-text); }
      .btn-icon-with-border {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
      }
      .btn-icon-with-border:hover { background-color: var(--bx-hover); }
      .btn-icon-with-border:active { background-color: var(--bx-border); }
      .btn-icon-with-border svg path { fill: var(--bx-muted); }
      /* Hover labels of buttons, including the pane header's. A ring and a
         shadow replace the contrast the white bubble had on Betty 5's navy
         header. :where leaves Betty 5's navy .dark labels and the icon bar's
         tool tips alone. */
      span.info-label:where(:not(.dark, .tool-tip)) {
        background-color: var(--bx-surface);
        box-shadow: 0 0 0 1px var(--bx-border), 0 8px 24px rgba(var(--bx-shadow), .18);
        color: var(--bx-text);
        .light { color: var(--bx-muted); }
      }
      /* Betty 5 gives the header's labels a light grey shadow of their own. */
      .pane .header span.info-label:where(:not(.dark, .tool-tip)) {
        box-shadow: 0 0 0 1px var(--bx-border), 0 8px 24px rgba(var(--bx-shadow), .18);
      }
      span.info-label:where(:not(.dark, .tool-tip))::after { border-top-color: var(--bx-surface); }

      /* ---------- Menu next to the icon bar ---------- */
      /* A graphite sheet with rounded left corners. The menu itself carries
         the icon bar's paint, fixed so that a gradient lines up with the
         bar's, and shows it in the corners; its header, body and footer
         carry the sheet's colour, or in the Betty theme a wash over that
         gradient. */
      .sidebar {
        background: var(--bx-bar) fixed;
        color: var(--bx-panel-text);
      }
      .sidebar > :is(.header, .body, .footer) { background-color: var(--bx-panel-fill); }
      .sidebar > .header {
        border-top-left-radius: var(--bx-sheet-radius);
        border-bottom: 1px solid var(--bx-panel-line);
        box-shadow: none;
        color: var(--bx-panel-strong);
      }
      /* The logo is a white image, on the dark strip in every theme. */
      .sidebar .header .title {
        color: var(--bx-panel-strong);
        font-size: 14px;
        font-weight: 600;
      }
      .bettyswitch .slider { background-color: var(--bx-faint); }
      /* The builder mode switch: a dark track, the accent when on. */
      .sidebar .bettyswitch-container.builder {
        .slider {
          background-color: var(--bx-panel-switch);
          border-color: transparent;
        }
        .slider::before {
          background-color: var(--bx-panel-strong);
          box-shadow: none;
        }
        .slider svg { fill: var(--bx-panel-muted); }
        .bettyswitch input:checked + .slider { background-color: var(--bx-accent); }
        .bettyswitch input:checked + .slider svg { fill: #fff; }
      }
      /* The profile is a card: a ring of its own colour widens it by 8px on
         each side without moving anything, and rounds it to about 10px. */
      .sidebar .profile {
        margin-inline: 16px;
        border-radius: 4px;
        background-color: var(--bx-panel-card);
        box-shadow: 0 0 0 8px var(--bx-panel-card);
        color: var(--bx-panel-muted);
      }
      .sidebar .profile strong { color: var(--bx-panel-strong); font-weight: 600; }
      /* The email address under the name. */
      .sidebar .profile .logged-in-user div {
        color: var(--bx-panel-muted);
        font-size: 12px;
        font-weight: 400;
      }
      .sidebar .profile .logged-in-user:hover div { color: var(--bx-panel-text); }
      /* The user settings that open from the profile. */
      .sidebar .profile input:is([type="checkbox"], [type="radio"]) + label { color: var(--bx-panel-text); }
      /* Betty 5's teal ring on a hovered avatar. Same order as Betty 5, so an
         impersonated user's own avatar keeps the solid ring. */
      .sidebar .profile:hover .avatar { border-color: var(--bx-accent); }
      .sidebar .profile-impersonate:hover .avatar {
        border-color: color-mix(in srgb, var(--bx-accent) 25%, transparent);
      }
      .sidebar .profile-impersonate:hover .avatar-impersonate { border-color: var(--bx-accent); }
      /* Betty 5 separates the sections with white lines. */
      .sidebar ul.nav li,
      .sidebar ul.nav li.active {
        background: transparent;
        border-left-color: transparent;
      }
      .sidebar ul.nav { border-bottom-color: transparent; }
      .sidebar ul.nav > li { border-top-color: transparent; }
      /* Section names, with their caret. */
      .sidebar ul.nav li a.section {
        color: var(--bx-panel-muted);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .08em;
      }
      .sidebar ul.nav li a.section:is(:hover, :focus) { color: var(--bx-panel-text); }
      /* Betty 5 shows a closed section's caret only on hover. */
      .sidebar ul.nav li a.section i { opacity: 1; }
      /* Each item keeps Betty 5's 48px row and its 4px left border, now
         transparent. A chip inside the row, 8px from the menu's sides, shows
         hover and the current item. The item's own stacking context keeps
         the chip above the menu and below the label. */
      .sidebar ul.nav li ul li {
        background: transparent;
        border-left-color: transparent;
        color: var(--bx-panel-text);
        isolation: isolate;
      }
      .sidebar ul.nav li ul li::before {
        content: "";
        position: absolute;
        inset: 2px 8px 2px 3px;
        z-index: -1;
        border-radius: 10px;
        background-color: transparent;
        transition: background-color .12s ease;
      }
      /* The .body step outranks Betty 5's hover rules, which also draw a light
         4px bar on the left. */
      .sidebar .body ul.nav li ul li:is(:hover, :focus) {
        background: transparent;
        border-left-color: transparent;
        color: var(--bx-panel-text);
      }
      .sidebar .body ul.nav li ul li:is(:hover, :focus)::before { background-color: var(--bx-panel-hover); }
      .sidebar ul.nav li ul li a { color: var(--bx-panel-text); }
      .sidebar ul.nav li ul li a i { color: var(--bx-panel-muted); }
      /* Builder mode adds Add grid, Add page and Add dashboard buttons under
         each section, on Betty 5's light grey. */
      .sidebar ul.nav button.new {
        background-color: transparent;
        border: 1px dashed color-mix(in srgb, var(--bx-panel-muted) 45%, transparent);
        border-radius: var(--bx-radius);
        color: var(--bx-panel-muted);
        i { color: inherit; }
      }
      .sidebar ul.nav button.new:is(:hover, :focus) {
        background-color: var(--bx-panel-hover);
        border-color: var(--bx-panel-muted);
        color: var(--bx-panel-strong);
      }
      /* Betty 5 colours a hovered current item with a rule that ties the
         hover rule above. */
      .sidebar .body ul.nav li ul li.active,
      .sidebar .body ul.nav li ul li.active:is(:hover, :focus) {
        background: transparent;
        border-left-color: transparent;
        color: var(--bx-panel-strong);
      }
      .sidebar .body ul.nav li ul li.active::before { background-color: var(--bx-panel-active); }
      /* The current item's bar at the chip's left edge, in place of Betty
         5's teal border. */
      .sidebar .body ul.nav li ul li.active::after {
        content: "";
        position: absolute;
        top: calc(50% - 10px);
        left: 3px;
        width: 3px;
        height: 20px;
        border-radius: 0 3px 3px 0;
        background-color: var(--bx-accent-bright);
      }
      /* Betty 5 fills a pressed item teal, with a 4px bar, in !important rules. */
      .sidebar ul.nav li ul li:active {
        background-color: transparent !important;
        border-left-color: transparent !important;
      }
      .sidebar ul.nav li ul li:active::before { background-color: var(--bx-panel-active); }
      .sidebar ul.nav li ul li:active i:not(.zmdi-settings) { color: var(--bx-panel-strong); }
      .sidebar ul.nav li ul li.active a,
      .sidebar ul.nav li ul li.active a i {
        color: var(--bx-panel-strong);
        font-weight: 600;
      }
      /* Collapsed, only the first 54px of the menu show beside the icon bar:
         the chips sit around the icons, the profile drops its card and the
         cut-off section names fade. */
      body:not(.show-sidebar) .sidebar {
        .profile {
          margin-inline: 10px;
          background-color: transparent;
          box-shadow: none;
        }
        .body ul.nav li ul li::before {
          right: auto;
          left: 1px;
          width: 44px;
        }
        .body ul.nav li ul li.active::after { left: 1px; }
        ul.nav li a.section {
          -webkit-mask-image: linear-gradient(to right, #000 26px, transparent 40px);
          mask-image: linear-gradient(to right, #000 26px, transparent 40px);
        }
      }
      .sidebar > .footer {
        border-top: 1px solid var(--bx-panel-line);
        border-bottom-left-radius: var(--bx-sheet-radius);
        box-shadow: none;
        /* Its icons are filled with a fixed navy. A fill property outranks
           the fill attribute without competing with Betty 5's link colours.
           The lists that open from it are light. */
        svg [fill]:not([fill="none"]) { fill: var(--bx-muted); }
        a:hover svg [fill]:not([fill="none"]) { fill: var(--bx-text); }
        /* Collapse, and notifications when there are any. */
        ul.list-unstyled > li > a > svg [fill]:not([fill="none"]) { fill: var(--bx-panel-muted); }
        ul.list-unstyled > li > a:hover > svg [fill]:not([fill="none"]) { fill: var(--bx-panel-strong); }

        /* Imports and downloads. Betty 5 marks a tab disabled when nothing is
           new, which dims its icon and drops the pointer, though it still
           opens its list. A focused tab looks open, as in Betty 5, also after
           a second click closed it. */
        .dl-ip-menu {
          > li,
          > li a { cursor: pointer; }
          > li a { color: var(--bx-text); }
          > li:is(.active, :focus) { background: var(--bx-surface); }
          > li > div > a > svg [fill]:not([fill="none"]) { fill: var(--bx-panel-muted); }
          > li:hover > div > a > svg [fill]:not([fill="none"]) { fill: var(--bx-panel-strong); }
          > li:is(.active, :focus) > div > a > svg [fill]:not([fill="none"]) { fill: var(--bx-accent-text); }
          > li.disabled > div > a > svg [fill]:not([fill="none"]) { opacity: .4; }
          ul {
            background-color: var(--bx-surface);
            box-shadow: 0 -8px 24px -8px rgba(var(--bx-shadow), .28);
          }
          ul li { background-color: var(--bx-surface); }
          ul li:hover { background-color: var(--bx-hover); }
          ul li a { color: var(--bx-text); }
          ul li a:not(.remove):hover { color: var(--bx-accent-text); }
          ul li a:not(.remove):hover svg path { fill: var(--bx-accent-text); }
          ul li small { color: var(--bx-muted); }
          ul li a.remove { color: var(--bx-faint); }
          ul li a.remove:hover,
          ul li a.cancel { color: var(--bx-danger); }
          ul li a.cancel:hover { color: var(--bx-text); }
        }
        .progress { background-color: var(--bx-hover); }
        ul.notification_container li {
          background-color: var(--bx-surface);
          border-color: var(--bx-border);
          box-shadow: 0 8px 24px rgba(var(--bx-shadow), .16);
          color: var(--bx-text);
        }
        ul.notification_container li p :is(b, strong) { color: var(--bx-text); }
        /* Betty 5 colours the links teal with !important. */
        ul.notification_container li p a { color: var(--bx-accent-text) !important; }
        ul.notification_container li a.close { color: var(--bx-muted); }
      }

      /* ---------- Panes ---------- */
      .pane { background: var(--bx-bg); }
      /* The pane under the slide-overs meets the menu without a shadow.
         Without the menu, as on the actions list, it meets the icon bar
         with rounded left corners on the bar's paint. */
      .main.wrapper > .pane { box-shadow: none; }
      .sidebar.hidden + .main.wrapper { background: var(--bx-bar) fixed; }
      .sidebar.hidden + .main.wrapper > .pane {
        border-radius: var(--bx-sheet-radius) 0 0 var(--bx-sheet-radius);
      }
      /* Slide-overs are sheets with rounded left corners and a deep shadow. */
      .main.wrapper > .wrapper .pane {
        border-radius: var(--bx-sheet-radius) 0 0 var(--bx-sheet-radius);
        box-shadow: -16px 0 40px rgba(var(--bx-shadow), .28);
      }
      /* The veil over a pane behind a slide-over. Betty 5 fades it in to an
         inline opacity of .15 and out to 0, which only !important outranks:
         a deeper veil takes the place of that .15, and still fades. */
      .pane > .overlay { background-color: var(--bx-shell); }
      .pane > .overlay[style*="opacity: 0.15"] { opacity: .45 !important; }
      .pane .footer {
        background: var(--bx-surface);
        border-top: 1px solid var(--bx-border);
        color: var(--bx-muted);
      }
      .pane .footer :is(a, .count) { color: var(--bx-muted); }
      .pane .footer a:hover { color: var(--bx-text); text-decoration: none; }
      .pane .footer div { color: var(--bx-muted); }
      /* Follow the link colour instead of Betty 5's teal, and black once
         clicked. */
      .pane .footer div a svg { fill: currentColor; }
      .pane .footer .sep {
        background: var(--bx-border-strong);
        border-left-color: var(--bx-border-strong);
      }
      /* The footer of a list. Betty 5 centres the count and Refresh, and
         draws the arrow before the batch actions on the form. */
      .pane.grid > .footer_raumer > .footer {
        background-color: var(--bx-subtle);
        .count {
          color: var(--bx-text);
          font-weight: 500;
        }
        /* A wider batch dropdown with more room inside and before Run. It
           narrows with the window, down to Betty 5's 150px, so that beside
           the menu the centred count stays clear of Run from 1280px up. */
        form select.form-control {
          width: clamp(150px, 50vw - 425px, 300px);
          max-width: none;
          margin-right: 8px;
          padding-left: 12px;
          padding-right: 34px;
          background-position: right 10px center;
        }
        /* Run: neutral, with a play glyph instead of Betty 5's green. */
        form .btn-bettynavgreen {
          font-weight: 600;
          .icon-holder {
            background-color: transparent;
            color: var(--bx-text);
          }
        }
        form .btn-bettynavgreen:is(:hover, :focus) { background-color: var(--bx-hover); }
      }
      /* The veil over a disabled footer. */
      .pane .footer.disabled::after { background-color: var(--bx-surface); }
      /* The Run test and Changes panels that slide down in a pane. */
      .pane .body .info-tabs {
        box-shadow: 1px 1px 3px 0 var(--bx-border);
        .run-test {
          background-color: var(--bx-bg);
          border-bottom-color: var(--bx-border);
          box-shadow: 0 0 5px 0 var(--bx-border-strong);
        }
        .run-test .form-control[disabled] { background-color: var(--bx-hover); }
      }
      .pane .body .info-tabs:not(.testing, .changes) { background-color: var(--bx-bg); }
      .pane .body .info-tabs.changes { background-color: var(--bx-surface); }

      /* ---------- Record lists ---------- */
      .pane.grid .body_raumer > .body,
      div.grid table { background-color: var(--bx-surface); }
      /* Hovered log rows inherit this colour. */
      div.grid table { color: var(--bx-text); }
      /* The scroll body of lists outside list panes, such as in a record view
         or a dialog. Betty 5 makes it transparent in list panes. */
      .fht-tbody { background-color: var(--bx-surface); }
      /* Betty 5 paints a light strip behind each list header. Past the last
         column, where no header cell covers it, it showed as a white spot. */
      div.grid .fht-table-wrapper::before { background-color: var(--bx-surface); }
      .pane :is(.filters_raumer, .no-records) + .fht-table-wrapper,
      .endpoint-groups-holder + .endpoints-container .table-holder .fht-table-wrapper {
        border-top-color: var(--bx-border);
      }
      div.grid thead { background: var(--bx-surface); }
      div.grid th {
        border-bottom: 1px solid var(--bx-border);
        border-left-color: transparent;
        border-right-color: var(--bx-divider);
        color: var(--bx-muted);
        font-size: 12px;
        font-weight: 600;
      }
      div.grid th a { color: inherit; }
      div.grid th a.sortable-active { color: var(--bx-text); }
      /* A list pane's header row is tinted up to the right edge. */
      .pane.grid > .body_raumer {
        .fht-thead thead,
        .fht-table-wrapper::before { background-color: var(--bx-subtle); }
      }
      div.grid td {
        background-color: var(--bx-surface);
        border-top-color: transparent;
        border-bottom-color: var(--bx-divider);
        color: var(--bx-text);
        font-size: 13.5px;
        font-weight: 400;
      }
      /* Betty 5 colours hovered and checked rows light grey, with selectors of
         up to eight classes, and draws a teal bar on their first cell. */
      div.grid tr:not(.active, .sum):is(:hover, .selected) td {
        background-color: var(--bx-row-hover) !important;
      }
      div.grid tr:not(.active, .sum):is(:hover, .selected) td:first-child {
        border-left-color: var(--bx-border-strong) !important;
      }
      /* Betty 5's row states, which the cell colours above would hide. */
      div.grid tr.error td {
        background-color: var(--bx-danger-soft);
        color: var(--bx-danger);
      }
      div.grid tr.warning td {
        background-color: var(--bx-warning-soft);
        color: var(--bx-warning);
      }
      div.grid tr:is(.sum, .sub-row) td {
        background-color: var(--bx-subtle);
        color: var(--bx-muted);
      }
      /* The totals row: its icons and the lines between its values. */
      div.grid tr.sum td {
        svg path { fill: currentColor; }
        span {
          border-left-color: var(--bx-border-strong);
          border-right-color: transparent;
        }
      }
      /* Child rows of a tree list, and the toggle that expands them. */
      div.grid tr.sub-row td:first-child { border-left-color: var(--bx-border-strong); }
      div.grid .expand-children:hover .fa { color: var(--bx-text); }
      /* The ring around stacked browser icons in a presence list. */
      div.grid .presence .grid-browser-img + .grid-browser-img { border-color: var(--bx-surface); }
      div.grid .scope {
        background-color: var(--bx-surface);
        box-shadow: inset 0 -1px 0 var(--bx-border);
      }
      /* An empty list. The dark theme drops its light illustration. */
      .pane.grid .body .no-records { background-color: var(--bx-surface); }
      /* Logs: the date filter label and the duration and JSON badges. */
      div.grid :is(.filters, .scope).log .raumer > div > span { color: var(--bx-muted); }
      tr.log td div.message :is(.label-duration, .label-json, .label-callback) {
        background-color: var(--bx-hover);
        border-color: var(--bx-border-strong);
      }
      tr.log td div.message .label-duration { color: var(--bx-muted); }
      tr.log td div.message :is(.label-json, .label-callback) { color: var(--bx-danger); }
      /* Logs: nested logs, time stamps, the unknown level, inline code and
         highlighted lines. */
      tr.log:hover td { border-bottom-color: var(--bx-divider) !important; }
      tr.log td {
        > .sub_logs { border-left-color: var(--bx-border-strong); }
        div.logs > .row:hover { background-color: var(--bx-border); }
        div.sub_logs .time { color: var(--bx-muted); }
        div.message .label-unknown {
          background-color: var(--bx-hover);
          color: var(--bx-muted);
        }
        div.message code {
          background-color: var(--bx-subtle);
          border-color: var(--bx-border-strong);
        }
        /* Keep these three in this order: the first two tie. */
        div.container-fluid div.row div.highlight {
          background-color: var(--bx-border);
          border-top-color: var(--bx-faint);
        }
        div.container-fluid div.background div.highlight {
          background-color: var(--bx-faint);
          border-color: var(--bx-muted);
        }
        div.container-fluid div.row:hover div.highlight {
          background-color: var(--bx-border);
          border-color: var(--bx-border);
        }
      }
      div.grid tr.active {
        background-color: var(--bx-accent-soft);
        border-top-color: transparent;
        border-bottom-color: transparent;
      }
      .pane.grid .body tr.active td,
      div.grid tbody tr.active:hover td {
        background: var(--bx-accent-soft);
        color: var(--bx-text);
      }
      .pane.grid .body tr.active td:first-child { box-shadow: inset 3px 0 0 var(--bx-accent); }
      /* Betty 5 makes link icons white in the active row, which was teal. */
      div.grid tr.active td a .fa { color: var(--bx-accent-text); }
      /* The banner above a list, such as the one on the actions list, is
         hidden. The list then starts right under the header, and the height
         Betty 5 measures for it ends at the footer, so its last row can be
         scrolled to. Other banners, as in the block store, stay. */
      .main.wrapper > .pane.grid > .body_raumer > .body > .banner { display: none; }
      .banner { background-color: var(--bx-surface); }

      /* ---------- Tables outside record lists ---------- */
      /* Static, bordered and striped tables in panes and fieldsets, and any
         Bootstrap table. :where() keeps these below the record list rules. */
      :where(.pane, fieldset) table {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
      }
      table.table-bordered,
      table.table-bordered > :is(thead, tbody, tfoot) > tr > :is(td, th) { border-color: var(--bx-border); }
      table.table-striped > tbody > tr:nth-of-type(odd) { background-color: var(--bx-subtle); }
      table.table.static-table thead {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
      }
      table.table.static-table > thead > tr > th { border-bottom-color: var(--bx-border); }
      table:where(.table) > :is(thead, tbody, tfoot) > tr > :is(td, th) { border-top-color: var(--bx-border); }
      table:where(.table) > thead > tr > th { border-bottom-color: var(--bx-border); }
      table:where(.table) > tbody + tbody { border-top-color: var(--bx-border); }
      .table-danger { background-color: var(--bx-danger-soft); }
      /* The contents table of a block. */
      .inside-block thead {
        background-color: var(--bx-subtle);
        border-top-color: var(--bx-border);
        border-bottom-color: var(--bx-border);
      }
      .inside-block thead tr th {
        border-right-color: var(--bx-border);
        border-bottom-color: var(--bx-border);
      }
      /* Statistics: charts and condensed striped tables. */
      .pane .body .stats {
        .chart { border-color: var(--bx-border); }
        .stats-subheader {
          background-color: var(--bx-subtle);
          border-color: var(--bx-border);
        }
        .metrics-missing a { color: var(--bx-text); }
        .table {
          border-color: var(--bx-border);
          > thead > tr > th { border-bottom-color: var(--bx-border); }
          > tbody > tr > td { border-top-color: var(--bx-border); }
          a { color: var(--bx-text); }
          a:hover { color: var(--bx-accent-text); }
        }
        .table-condensed > thead > tr > th {
          background-color: var(--bx-subtle);
          color: var(--bx-text);
        }
        .table-striped > tbody > tr:nth-of-type(odd) { background-color: var(--bx-surface); }
        .table-striped > tbody > tr:nth-of-type(even) { background-color: var(--bx-subtle); }
      }
      /* Key and value lists. */
      ul.data {
        background-color: var(--bx-surface);
        border-top-color: var(--bx-border-strong);
        border-left-color: var(--bx-divider);
        border-right-color: var(--bx-divider);
        box-shadow: inset 0 1px 0 0 var(--bx-divider);
        > li {
          border-top-color: var(--bx-divider);
          color: var(--bx-text);
        }
      }

      /* ---------- Record view and edit form ---------- */
      .fieldsets .well,
      .main-fieldsets .well {
        background-color: var(--bx-surface);
        border: 1px solid var(--bx-border);
        border-radius: 12px;
        box-shadow: 0 1px 2px rgba(var(--bx-shadow), .04);
      }
      .fieldsets legend,
      .main-fieldsets legend {
        border-bottom-color: var(--bx-border);
        color: var(--bx-text);
        font-size: 15px;
        font-weight: 600;
      }
      .fieldsets .control-label,
      .main-fieldsets .control-label {
        color: var(--bx-muted);
        font-size: 13px;
        word-break: normal;
        overflow-wrap: break-word;
      }
      .fieldsets .form-control-static,
      .main-fieldsets .form-control-static { color: var(--bx-text); }

      /* In a narrow pane, put each label above its value instead of squeezing it. */
      .pane form.fieldsets { container-type: inline-size; }
      @container (max-width: 620px) {
        .form-group > .control-label {
          float: none;
          width: 100%;
          padding-top: 0;
          padding-bottom: 2px;
          text-align: left;
        }
        .form-group > .component {
          float: none;
          width: 100%;
          margin-left: 0;
        }
      }

      .pane .form-control,
      .betty-modal .form-control {
        background-color: var(--bx-field);
        border-color: var(--bx-border-strong);
        border-radius: var(--bx-radius);
        color: var(--bx-text);
        transition: border-color .12s ease, box-shadow .12s ease;
      }
      .pane .form-control:focus,
      .betty-modal .form-control:focus {
        border-color: var(--bx-accent);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--bx-accent) 22%, transparent);
      }
      :is(.pane, .betty-modal) .form-control:is([disabled], [readonly]) {
        background-color: var(--bx-hover);
      }
      :is(.pane, .betty-modal) .form-control::placeholder { color: var(--bx-faint); }
      .pane .input-group-addon {
        background: var(--bx-hover);
        border-color: var(--bx-border-strong);
        color: var(--bx-muted);
      }
      .pane .input-group-addon:first-child {
        border-radius: var(--bx-radius) 0 0 var(--bx-radius);
      }
      /* Outside panes: the date, time and unit addons of forms in dialogs and
         popovers. Betty 5's tinted valid and invalid states stay; its opaque
         light red error state takes the danger colours. */
      :is(.betty-modal, .popover-content) .input-group-addon:not(.has-error *, .has-warning *, .has-success *, .valid *, .invalid *) {
        background-color: var(--bx-hover);
        border-color: var(--bx-border-strong);
        color: var(--bx-muted);
      }
      :is(.betty-modal, .popover-content) .has-error .input-group-addon:not(.valid *, .invalid *) {
        background-color: var(--bx-danger-soft);
        border-color: var(--bx-danger);
        color: var(--bx-danger);
      }
      .pane .input-group > .form-control:not(:first-child),
      .pane .input-group .twitter-typeahead .form-control {
        border-radius: 0 var(--bx-radius) var(--bx-radius) 0;
      }
      .pane .twitter-typeahead .tt-hint { border-color: transparent; }
      /* Disabled controls keep the field's border on hover and in inline
         groups. */
      :is(.pane, .betty-modal) .form-control[disabled]:hover,
      :is(.pane, .betty-modal) .form-inline .form-control[disabled] {
        border-color: var(--bx-border-strong);
      }
      :is(.pane, .betty-modal) fieldset[disabled] .form-control { background-color: var(--bx-hover); }
      .fieldsets.inline .form-control[disabled] { color: var(--bx-muted); }
      /* Labels: only Betty 5's own pane rule is outranked, and the yellow
         builder mode bar keeps its dark label. */
      :where(.pane) label:where(:not(.builder_mode *)) { color: var(--bx-text); }
      input:is([type="checkbox"], [type="radio"]) + label { color: var(--bx-muted); }
      input:is([type="checkbox"], [type="radio"])[disabled] + label { color: var(--bx-faint); }
      /* Plain text values and sub view links in values. */
      :is(.pane, .betty-modal) .form-group .component { color: var(--bx-text); }
      :is(.add, .edit, .show) fieldset .form-control-static a.subview { color: var(--bx-text); }
      /* Builder mode: the name, description and label inputs in the pane
         header. */
      .header :is(input[name="description"], input[name="name"], select[name="label_property"]) {
        color: var(--bx-text);
      }
      /* Add and edit forms draw their fields on a grey band inside the well. */
      :is(.add, .edit, .builder) fieldset .components {
        background-color: var(--bx-subtle);
        border-top-color: var(--bx-border);
        border-bottom-color: var(--bx-border);
      }
      /* Folded or folding fieldsets hide the band's lines in the well's
         colour. */
      :is(.add, .edit, .show) fieldset .components:is(.animating, :not(.is-opened)) {
        border-top-color: var(--bx-surface);
        border-bottom-color: var(--bx-surface);
      }
      /* The veil over a field while it saves, and its spinner. */
      :is(.add, .edit, .show) fieldset .component.busy::after { background-color: var(--bx-surface); }
      .form-group .spinner {
        border-color: var(--bx-border-strong);
        border-right-color: var(--bx-accent);
      }
      /* Inline editing in the record view: the hovered or edited field. */
      body:not(.builder) .form-group.editable:is(.editting, :hover) {
        background-color: var(--bx-row-hover);
        box-shadow: 0 0 0 1px var(--bx-border);
      }
      /* Builder mode: the drop zone of a new fieldset, component placeholders
         and the hover border Betty 5 pins to its own light grey. */
      :is(.pane, fieldset) .well.unsaved .components {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border-strong);
      }
      .builder .form-group .component .component-container { background-color: var(--bx-hover); }
      .builder .fieldsets .form-control:hover { border-color: var(--bx-border-strong); }
      /* A relation field with autocomplete. Its suggestions set no colour and
         inherit the page's. */
      .tt-dropdown-menu {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        box-shadow: 0 12px 32px rgba(var(--bx-shadow), .14);
        color: var(--bx-text);
      }
      .tt-suggestion.tt-cursor {
        background-color: var(--bx-hover);
        background-image: none;
        color: var(--bx-text);
      }
      .tt-suggestion.tt-cursor a { color: inherit; }
      /* Betty 5 fills these with !important. Its third selector greys inputs
         inside a disabled fieldset. */
      .fieldsets .components .form-group .form-control.tt-input:is([disabled], [readonly]),
      .fieldsets .components .form-group fieldset[disabled] .form-control.tt-input {
        background-color: var(--bx-hover) !important;
      }
      :is(.add, .edit, .show) fieldset .form-group.auto_complete .remove { color: var(--bx-muted); }
      :is(.add, .edit, .show) fieldset .form-group.auto_complete .remove:hover { color: var(--bx-text); }
      /* A relation field with several values, as chips. */
      :is(.pane, .betty-modal) .tokenfield {
        .token {
          background-color: var(--bx-hover);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        .token:hover { border-color: var(--bx-faint); }
        /* Betty 5 keeps a disabled field's chips unchanged on hover. */
        &.disabled .token:hover { border-color: var(--bx-border-strong); }
        .token.active { border-color: var(--bx-accent); }
        /* Invalid chips keep Betty 5's bare look with a dotted underline. */
        .token.invalid {
          background-color: transparent;
          border-color: transparent;
          border-bottom-color: var(--bx-danger);
        }
        .token.invalid.active {
          background-color: var(--bx-hover);
          border-color: var(--bx-hover);
        }
        .token:focus {
          background-color: var(--bx-accent);
          border-color: var(--bx-accent);
          color: #fff;
        }
        /* The remove cross is Bootstrap's black .close. */
        .token .close {
          color: var(--bx-text);
          text-shadow: none;
        }
        /* With autocomplete, the typing input takes the typeahead's grey. */
        .token-input { color: var(--bx-text); }
        &.form-control.disabled { background-color: var(--bx-hover); }
      }
      /* The white list box inside some fields. Builder mode keeps it
         transparent. */
      .form-group .container-white { border-color: var(--bx-border-strong); }
      .form-group .container-white:not(.builder *) { background-color: var(--bx-field); }
      .form-group .container-white li + li { border-top-color: var(--bx-border); }
      /* The searchable picker list under a field. Its items set no colour of
         their own. */
      .form-control-container {
        background-color: var(--bx-field);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
        .form-control-container__header input:is(:focus, :hover) + .search-close svg path { fill: var(--bx-text); }
        .form-control-container__searchcontent {
          .info-panel { color: var(--bx-text); }
          .info-panel .info-panel__img {
            background-color: var(--bx-hover);
            box-shadow: 0 0 0 2px var(--bx-faint), 0 0 0 4px var(--bx-field);
          }
          li i { background-color: var(--bx-hover); }
          li.item:hover { background-color: var(--bx-row-hover); }
          li.searchcontent-category {
            background-color: var(--bx-hover);
            color: var(--bx-muted);
          }
          li.selected,
          li.selected:hover,
          li.item.selected:hover {
            background-color: var(--bx-accent);
            color: #fff;
          }
        }
      }

      /* ---------- Dropdown menus ---------- */
      .dropdown-menu {
        background-color: var(--bx-surface);
        border: 1px solid var(--bx-border);
        border-radius: var(--bx-radius);
        box-shadow: 0 12px 32px rgba(var(--bx-shadow), .14);
        color: var(--bx-text);
      }
      .dropdown-menu > li > a { color: var(--bx-text); }
      /* Bootstrap's theme paints a hovered item with a light gradient, and an
         active one with a blue one. */
      .dropdown-menu > li > a:is(:hover, :focus) {
        background-color: var(--bx-hover);
        background-image: none;
        color: var(--bx-text);
      }
      .dropdown-menu > .active > a,
      .dropdown-menu > .active > a:is(:hover, :focus) {
        background-color: var(--bx-accent-soft);
        background-image: none;
        color: var(--bx-accent-text);
      }
      .dropdown-menu .divider { background-color: var(--bx-border); }
      .dropdown-menu.dropdown-caret::after { border-bottom-color: var(--bx-surface); }

      /* ---------- Header tools: builder, export, filter ---------- */
      .pane .header .title.description {
        color: var(--bx-muted);
        font-weight: 500;
      }
      .pane .header .btn-builder { color: var(--bx-muted); }
      .pane .header .btn-builder:hover { color: var(--bx-text); }
      /* The active one gets the hover chip (see Top bars) in the accent. */
      .pane .header .btn-filter.active,
      .pane .header .open > .btn-export {
        background: var(--bx-accent-soft);
        border-radius: 14px;
        box-shadow: inset 0 0 0 4px var(--bx-surface);
        color: var(--bx-accent-text);
      }
      /* Other active header buttons get the same chip. This ties the header's
         hover rule, so it comes after it. */
      .pane .header .btn-bettydarkblue.active {
        background-color: var(--bx-accent-soft);
        border-radius: 14px;
        box-shadow: inset 0 0 0 4px var(--bx-surface);
        color: var(--bx-accent-text);
      }
      .pane .header .btn-bettydarkblue.active svg path { fill: var(--bx-accent-text); }

      /* ---------- Export menu ---------- */
      .dropdown-export {
        width: 280px;
        padding: 6px;
      }
      .dropdown-export > li > a {
        display: flex;
        align-items: center;
        gap: 2px;
        border-radius: 6px;
        color: var(--bx-text);
        padding: 6px 6px 6px 10px;
      }
      .dropdown-export > li > a:hover,
      .dropdown-export > li > a:focus {
        background: var(--bx-hover);
        color: var(--bx-text);
      }
      .dropdown-export > li > a > span {
        flex: 1;
        order: -1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dropdown-export > li > a > i {
        flex: 0 0 24px;
        order: 1;
        height: 24px;
        border-radius: 6px;
        color: var(--bx-muted);
        line-height: 24px;
        text-align: center;
      }
      .dropdown-export > li > a > i.zmdi-delete { order: 2; }
      .dropdown-export > li > a > i:hover {
        background: var(--bx-surface);
        box-shadow: 0 0 0 1px var(--bx-border);
        color: var(--bx-accent-text);
      }
      .dropdown-export > li > a > i.zmdi-delete:hover { color: var(--bx-danger); }
      .dropdown-export > li.divider {
        background: var(--bx-border);
        margin: 6px 4px;
      }
      .dropdown-export > li.new > a {
        color: var(--bx-accent-text);
        font-weight: 600;
        padding: 8px 10px;
      }
      .dropdown-export > li.new > a::before {
        content: "+";
        margin-right: 6px;
      }

      /* ---------- Filters ---------- */
      /* Shadows instead of borders: the grid offsets its rows by this bar's height. */
      .pane .filters {
        background: var(--bx-surface);
        box-shadow: inset 0 -1px 0 var(--bx-border);
      }
      .pane .filters ul.buttons .filter {
        background: var(--bx-surface);
        border: 1px solid var(--bx-border-strong);
        border-radius: 999px;
        color: var(--bx-text);
        font-size: 12.5px;
        padding: 2px 12px;
      }
      .pane .filters ul.buttons .filter:hover { background: var(--bx-hover); }
      .pane .filters ul.buttons .filter.active {
        background: var(--bx-accent-soft);
        border-color: color-mix(in srgb, var(--bx-accent) 35%, transparent);
        color: var(--bx-accent-text);
        font-weight: 600;
      }
      .pane .filters div.filter_editor {
        background: var(--bx-subtle);
        box-shadow: inset 0 1px 0 var(--bx-border), 0 12px 24px -12px rgba(var(--bx-shadow), .18);
      }
      .pane .filters form.filter_editor { background: transparent; }
      /* Keep the scope, name and save controls on one line. */
      .filter_editor .actions .pull-right {
        display: flex;
        align-items: center;
        gap: 10px;
        white-space: nowrap;
      }
      .filter_editor .actions .pull-right label {
        margin: 0;
        color: var(--bx-muted);
      }
      .filter_editor .and_or .btn {
        background: var(--bx-surface);
        border: 1px solid var(--bx-border-strong);
        color: var(--bx-muted);
        font-weight: 600;
      }
      .filter_editor .and_or .btn:first-child { border-radius: 6px 0 0 6px; }
      .filter_editor .and_or .btn:last-child { border-radius: 0 6px 6px 0; }
      .filter_editor .and_or .btn.active {
        background: var(--bx-accent);
        border-color: var(--bx-accent);
        color: #fff;
      }
      .filter_editor .btn-minus {
        background: transparent;
        border-color: transparent;
        border-radius: 6px;
        color: var(--bx-muted);
      }
      .filter_editor .btn-minus:hover {
        background: var(--bx-danger-soft);
        color: var(--bx-danger);
      }
      .filter_editor .add_and_group .btn,
      .betty-modal .btn-bettyxs.btn-bettyblue {
        background: var(--bx-accent-soft);
        border: 1px dashed color-mix(in srgb, var(--bx-accent) 45%, transparent);
        border-radius: 6px;
        color: var(--bx-accent-text);
        font-weight: 600;
      }
      .filter_editor .add_and_group .btn:hover,
      .betty-modal .btn-bettyxs.btn-bettyblue:hover {
        background: color-mix(in srgb, var(--bx-accent) 16%, var(--bx-surface));
        color: var(--bx-accent-text);
      }
      .filter_editor .variable_criteria,
      .filter_editor .btn-toggle { border-radius: var(--bx-radius); }
      /* Betty 5 makes the path selects 100% wide, capped at 148px, but sizes
         the path to their text. A nested select with short options then fills
         its indented row and pushes its caret onto the next line. A fixed
         width keeps every level like the first. */
      .filter_editor .path > .property > select { width: 148px; }
      /* Filter texts, also in the filter sets of action inputs. */
      :is(div.filter_editor_form, form.filter_editor) {
        .actions { color: var(--bx-text); }
        .criteria a:not(.btn) { color: var(--bx-text); }
      }
      .basic_input div.filter_editor_form ul:not(:empty) { background-color: var(--bx-subtle); }

      /* ---------- Checkboxes and radios ---------- */
      /* Betty 5 draws these from teal sprite images, whose bluish greys tint
         under any filter that recolours the teal. Draw them from the tokens. */
      input[type="checkbox"] + label > span:empty,
      input[type="radio"] + label > .radiostyle {
        background-color: var(--bx-field);
        background-image: none;
        box-shadow: inset 0 0 0 1px var(--bx-border-strong);
        transition: background-color .12s ease, box-shadow .12s ease;
      }
      input[type="checkbox"] + label > span:empty { border-radius: 4px; }
      input[type="radio"] + label > .radiostyle { border-radius: 50%; }
      input:is([type="checkbox"], [type="radio"]):not([disabled]) + label:hover > :is(span:empty, .radiostyle) {
        box-shadow: inset 0 0 0 1px var(--bx-muted);
      }
      input[type="checkbox"]:checked + label > span:empty {
        background-color: var(--bx-accent);
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8.4l2.6 2.6L12 5.6' fill='none' stroke='white' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
        background-position: center;
        box-shadow: none;
      }
      input[type="radio"]:checked + label > .radiostyle {
        box-shadow: inset 0 0 0 5px var(--bx-accent);
      }
      input:is([type="checkbox"], [type="radio"])[disabled] + label > :is(span:empty, .radiostyle) {
        background-color: var(--bx-hover);
        box-shadow: inset 0 0 0 1px var(--bx-border);
      }
      input[type="checkbox"][disabled]:checked + label > span:empty {
        background-color: var(--bx-border-strong);
      }
      input[type="radio"][disabled]:checked + label > .radiostyle {
        box-shadow: inset 0 0 0 5px var(--bx-border-strong);
      }
      .betty-modal input[type="radio"] { border-color: var(--bx-border-strong); }
      .betty-modal input[type="radio"]:checked,
      .betty-modal input[type="radio"]:checked::after {
        border-color: var(--bx-accent);
      }

      /* ---------- Dialogs ---------- */
      .modal-backdrop.in {
        background-color: #111827;
        opacity: .45;
      }
      .betty-modal .modal-content {
        background-color: var(--bx-surface);
        border: 0;
        border-radius: 14px;
        box-shadow: 0 24px 64px rgba(var(--bx-shadow), .28);
        color: var(--bx-text);
        font-family: var(--bx-font);
      }
      .betty-modal .modal-header {
        background: var(--bx-surface);
        border-bottom: 1px solid var(--bx-border);
        border-radius: 14px 14px 0 0;
      }
      .betty-modal .modal-title {
        color: var(--bx-text);
        font-size: 16px;
        font-weight: 600;
      }
      .betty-modal .modal-header .close {
        color: var(--bx-muted);
        opacity: 1;
        text-shadow: none;
      }
      .betty-modal .modal-header .close:hover { color: var(--bx-text); }
      /* Betty 5 fills the header of a dangerous action red, under a white
         title. */
      .betty-modal .modal-header.danger :is(h4, .modal-title) { color: var(--bx-danger); }
      .betty-modal .modal-footer {
        background: var(--bx-subtle);
        border-top: 1px solid var(--bx-border);
        border-radius: 0 0 14px 14px;
      }
      /* Betty 5 writes white text on its dark dialog headers. */
      .betty-modal.grid .modal-header { color: var(--bx-text); }
      /* The footer of the dialog that picks a record: count, paging links,
         reload icon and separators. */
      .modal.grid .modal-footer {
        background-color: var(--bx-subtle);
        border-top-color: var(--bx-border);
        div,
        div a { color: var(--bx-muted); }
        div a:hover { color: var(--bx-text); }
        div a svg { fill: currentColor; }
        .sep {
          background-color: var(--bx-border);
          border-left-color: var(--bx-border);
        }
      }
      .modal-body .required-fields {
        background-color: var(--bx-subtle);
        border-bottom-color: var(--bx-border);
        color: var(--bx-muted);
      }
      .betty-modal .modal-body form.fieldsets {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
      }
      /* Tables in the list and details panels of a dialog. */
      :is(div.details, div.list) {
        table {
          background-color: var(--bx-surface);
          border-top-color: var(--bx-border-strong);
          border-left-color: var(--bx-divider);
          border-right-color: var(--bx-divider);
          box-shadow: inset 0 1px 0 0 var(--bx-divider);
        }
        .inner_details table td { background-color: var(--bx-surface); }
      }
      .modal-body .details .footer {
        background-color: var(--bx-surface);
        border-top-color: var(--bx-border);
      }

      /* ---------- Wizards ---------- */
      .wizard :is(.modal-body, .wizard-content) { background-color: var(--bx-subtle); }
      .wizard h5 { color: var(--bx-text); }
      .wizard .nav-tabs {
        background-color: var(--bx-surface);
        border-bottom-color: var(--bx-border);
      }
      .wizard .nav-tabs > li > a { color: var(--bx-text); }
      .wizard .nav-tabs > li.active > a {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
      }
      .wizard .more-info-side {
        background-color: var(--bx-hover);
        border-left-color: var(--bx-border);
      }
      /* The steps keep Betty 5's green for active and completed steps. */
      .wizard .wizard-steps .wizard-step {
        background-color: var(--bx-hover);
        border-color: var(--bx-border);
      }
      .wizard .wizard-steps .wizard-step:not(:last-child)::before { border-color: var(--bx-border); }
      .wizard .wizard-steps .wizard-step .text-holder { color: var(--bx-text); }
      .wizard .wizard-steps .wizard-step:is(.active, .completed),
      .wizard .wizard-steps .wizard-step:is(.active, .completed):not(:last-child)::before {
        background-color: var(--bx-surface);
        border-color: #77d413;
      }
      .wizard .wizard-steps .wizard-step.active,
      .wizard .wizard-steps .wizard-step.active:not(:last-child)::before {
        background-color: color-mix(in srgb, #77d413 16%, var(--bx-surface));
      }
      #search-public-files,
      .wizard-search { border-color: var(--bx-border-strong); }
      /* Choice cards and icon choices. */
      .wizard-select {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        box-shadow: 0 1px 0 0 var(--bx-border);
        .toolbar {
          background-color: var(--bx-subtle);
          border-top-color: var(--bx-border);
        }
        .toolbar.white { background-color: var(--bx-surface); }
        /* :where keeps this below Betty 5's white title on the selected card. */
        :where(.toolbar) h6,
        .toolbar-title { color: var(--bx-text); }
      }
      /* The rule above outranks Betty 5's lifted shadow on the selected card. */
      .wizard-select.selected { box-shadow: 0 2px 8px 0 rgba(var(--bx-shadow), .2); }
      .wizard-select:is(:hover, .selected),
      input[type="radio"]:checked + label.wizard-select.radio-inline { border-color: var(--bx-accent); }
      .wizard-select.selected .toolbar { background-color: var(--bx-accent); }
      input[type="radio"]:checked + label.wizard-select.radio-inline .toolbar {
        background-color: var(--bx-accent-soft);
      }
      .betty-select-group {
        .betty-select-icon {
          background-color: var(--bx-surface);
          border-color: var(--bx-border-strong);
        }
        .betty-select:hover .betty-select-icon { border-color: var(--bx-accent); }
        .betty-select.selected .betty-select-icon {
          background-color: var(--bx-accent-soft);
          border-color: var(--bx-accent);
        }
        .betty-select.selected .svg-one-color svg path { fill: var(--bx-accent-text); }
        .betty-select.selected .svg-two-color svg .svg-use {
          fill: var(--bx-accent-soft);
          stroke: var(--bx-accent-text);
        }
        .betty-select label { color: var(--bx-text); }
      }
      /* Block choices in a wizard. */
      .wizard-blocks-wrapper {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
      }
      .blocks .block {
        color: var(--bx-text);
        .block__wrapper:hover:not(.selected, .disabled) { background-color: var(--bx-hover); }
        .block__wrapper:active:not(.selected, .disabled) { background-color: var(--bx-border); }
        .selected {
          background-color: var(--bx-accent);
          color: #fff;
        }
      }

      /* ---------- Confirm popups ---------- */
      /* Betty 5 asks "are you sure" with SweetAlert, for removing an import or
         download and many other actions. */
      .swal2-modal {
        /* SweetAlert sets a white background inline. */
        background-color: var(--bx-surface) !important;
        border-radius: 14px;
        box-shadow: 0 24px 64px rgba(var(--bx-shadow), .28);
        font-family: var(--bx-font);
        .swal2-title {
          color: var(--bx-text);
          font-size: 20px;
        }
        .swal2-content {
          color: var(--bx-muted);
          font-size: 15px;
        }
        .swal2-close { color: var(--bx-faint); }
        .swal2-close:hover { color: var(--bx-danger); }
        :is(.swal2-input, .swal2-textarea, .swal2-file) {
          background-color: var(--bx-field);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        :is(.swal2-input, .swal2-textarea, .swal2-file):focus {
          border-color: var(--bx-accent);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--bx-accent) 22%, transparent);
        }
        :is(.swal2-input, .swal2-textarea, .swal2-file)::placeholder { color: var(--bx-faint); }
        :is(.swal2-select, .swal2-checkbox) { color: var(--bx-text); }
        .swal2-validationerror {
          background-color: var(--bx-danger-soft);
          color: var(--bx-danger);
        }
      }
      /* SweetAlert fills parts of its success icon with the popup's colour,
         white, in inline styles that only !important outranks. */
      .swal2-icon.swal2-success :is([class^="swal2-success-circular-line"], .swal2-success-fix) {
        background-color: var(--bx-surface) !important;
      }
      .sweet-content ul.messages li.error { color: var(--bx-text); }

      /* ---------- Model browser: add column, column path, compose export ---------- */
      /* Also the variables browser. The ul:is() step outranks Betty 5's own
         per-column rules, such as ".model_browser ul.path li:nth-child(2n) h4".
         The columns are positioned absolutely below a 40px heading, so the
         heading keeps its height. */
      :is(.model_browser, .variables_browser) ul:is(.variables, .path, .model-list) {
        > li { background-color: var(--bx-subtle); }
        li > h4 {
          background: var(--bx-subtle);
          border-color: transparent;
          box-shadow: inset 0 -1px 0 var(--bx-border);
          color: var(--bx-muted);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: .06em;
          line-height: 20px;
          text-transform: uppercase;
        }
        li > h4 .new-property { color: var(--bx-muted); }
        li > h4 .new-property:hover { color: var(--bx-accent-text); }
        .list-group-item {
          background-color: var(--bx-surface);
          border-color: var(--bx-divider);
          color: var(--bx-text);
          font-size: 13.5px;
          transition: background-color .12s ease;
        }
        /* Also an item highlighted with the keyboard. Betty 5's hover rules
           outrank a plain :hover here. */
        .list-group-item:is(:hover, .hover):not(.disabled, .active) {
          background: var(--bx-hover);
          border-color: var(--bx-divider);
          color: var(--bx-text);
        }
        .list-group-item label { color: var(--bx-muted); }
        .list-group-item .fa-arrow-circle-right { color: var(--bx-faint); }
        .list-group-item.active,
        .list-group-item.active:hover {
          background: var(--bx-accent-soft);
          border-color: var(--bx-divider);
          box-shadow: inset 3px 0 0 var(--bx-accent);
          color: var(--bx-accent-text);
          font-weight: 600;
        }
        .list-group-item.active label,
        .list-group-item.active .fa-arrow-circle-right {
          color: var(--bx-accent-text);
        }
        .list-group-item.disabled,
        .list-group-item.disabled:hover,
        .list-group-item.disabled:focus {
          background: var(--bx-subtle);
          color: var(--bx-faint);
        }
        .list-group-item.disabled label { color: var(--bx-faint); }
        .list-group-item i.edit { color: var(--bx-muted); }
        .list-group-item i.add {
          background: var(--bx-accent-soft);
          border-radius: 6px;
          color: var(--bx-accent-text);
          text-align: center;
        }
        .list-group-item i.add:hover {
          background: var(--bx-accent);
          color: #fff;
        }
      }
      .variables_browser .list-group button {
        background-color: var(--bx-hover);
        color: var(--bx-muted);
      }
      /* Input variables of a model: the lines around each row, the add
         button and the value. The red remove button keeps Betty 5's fill. */
      :is(.export, .model_browser, .variables_browser) ul.model-list .input-variables .input-variable-container {
        > :is(label, .input-variable) {
          border-top-color: var(--bx-border);
          border-bottom-color: var(--bx-border);
        }
        > .input-variable {
          button:not(.btn-bettyred) {
            background-color: var(--bx-accent);
            color: #fff;
          }
          button:not(.btn-bettyred):hover { background-color: var(--bx-accent-hover); }
          .form-control-static {
            background-color: var(--bx-field);
            border-color: var(--bx-border-strong);
          }
        }
      }
      .betty-modal .modal-footer .breadcrumb-container label {
        background: var(--bx-hover);
        border-radius: 999px;
        color: var(--bx-text);
      }
      .betty-modal .modal-footer .breadcrumb-container .breadcrumb a { color: var(--bx-muted); }
      .betty-modal .btn-bettyxs.btn-bettyred {
        background: var(--bx-danger-soft);
        border-color: transparent;
        border-radius: 6px;
        color: var(--bx-danger);
      }
      .betty-modal .btn-bettyxs.btn-bettyred:hover {
        background: color-mix(in srgb, var(--bx-danger) 18%, var(--bx-surface));
        color: var(--bx-danger);
      }

      /* ---------- Compose export ---------- */
      .betty-modal.export .list h4 {
        background: var(--bx-subtle);
        border-color: transparent;
        box-shadow: inset 0 -1px 0 var(--bx-border);
        color: var(--bx-muted);
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .06em;
        line-height: 20px;
        text-transform: uppercase;
      }
      /* Wizards that compose a list of fields share these parts. */
      .betty-modal:is(.export, .wizard) .arrowbox { background: var(--bx-bg); }
      .betty-modal:is(.export, .wizard) :is(.list, .arrowbox) { border-left-color: var(--bx-border); }
      .betty-modal:is(.export, .wizard) .arrow-right { border-left-color: var(--bx-faint); }
      .betty-modal:is(.export, .wizard) .btn-all {
        background: var(--bx-surface);
        border: 1px dashed var(--bx-border-strong);
        border-radius: var(--bx-radius);
        color: var(--bx-accent-text);
        font-weight: 600;
      }
      .betty-modal:is(.export, .wizard) .btn-all:hover {
        background: var(--bx-accent-soft);
        border-color: var(--bx-accent);
      }
      .betty-modal .modal-body > .raumer { background-color: var(--bx-subtle); }
      .betty-modal :is(.list, .details) { background-color: var(--bx-surface); }
      /* Betty 5's black file name text outranks the dialog field colour. */
      .betty-modal:is(.export, .wizard) .modal-footer .export_filename {
        background-color: var(--bx-field);
        color: var(--bx-text);
      }
      .betty-modal:is(.export, .wizard) .definition_list { border-color: var(--bx-border); }
      .betty-modal:is(.export, .wizard) .definition_list li {
        background-color: var(--bx-surface);
        border-top-color: transparent;
        border-bottom-color: var(--bx-divider);
        cursor: grab;
      }
      .betty-modal:is(.export, .wizard) .definition_list li:hover { background: var(--bx-hover); }
      .betty-modal:is(.export, .wizard) .definition_list .label {
        color: var(--bx-text);
        font-weight: 600;
      }
      .betty-modal:is(.export, .wizard) .definition_list .path {
        color: var(--bx-muted);
        font-family: ui-monospace, "Cascadia Mono", Consolas, monospace;
        font-size: 11px;
      }
      .betty-modal:is(.export, .wizard) .settings {
        :is(label, .radiolabel) { color: var(--bx-text); }
        .form-control {
          background-color: var(--bx-field);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        input[type="radio"] {
          background-color: var(--bx-field);
          border-color: var(--bx-border-strong);
        }
        input[type="radio"]:checked { border-color: var(--bx-accent); }
        input[type="radio"]:checked::after { color: var(--bx-accent); }
      }
      .betty-modal:is(.export, .wizard) :is(.settings, .modal-footer) .form-control:is(:hover, :focus) {
        border-color: var(--bx-accent);
      }
      .betty-modal:is(.export, .wizard) .file-name label {
        color: var(--bx-muted);
        font-weight: 600;
        letter-spacing: .06em;
      }

      /* ---------- Product changes (Profile menu) ---------- */
      .product-change {
        background-color: var(--bx-surface);
        box-shadow: 0 0 0 1px var(--bx-border), 0 8px 24px -12px rgba(var(--bx-shadow), .2);
        :is(p, ul, figcaption, .publish-date) { color: var(--bx-muted); }
        .category { color: var(--bx-accent-text); }
        .square { background-color: var(--bx-surface); }
      }
      .product-change-content.collapsed p:not(.category)::after {
        background: linear-gradient(to top, var(--bx-surface), transparent);
      }
      .product-change-container .card .name { color: var(--bx-text); }
      .product-change-container .card :is(.jobtitle, .byline) { color: var(--bx-muted); }

      /* ---------- Builder mode ---------- */
      /* Betty 5's yellow bar, which took the light text of the dark theme. */
      .builder_mode {
        background: var(--bx-warning-soft);
        color: var(--bx-warning);
        font-weight: 600;
        letter-spacing: .06em;
        :is(label, .close_builder) { color: var(--bx-warning); }
      }

      /* ---------- Builder mode: column tools ---------- */
      div.grid th .edit-column {
        color: var(--bx-faint);
        margin-left: 6px;
        transition: color .12s ease;
      }
      div.grid th a:hover .edit-column { color: var(--bx-accent-text); }
      /* Betty 5 puts the add column button in a cell after the last column,
         out of view in a wide list until scrolled to the end. Keep that cell
         at the right edge of the header. */
      div.grid .fht-thead th:has(> .raumer > .add-column) {
        position: sticky;
        right: 0;
        z-index: 2;
        background-color: var(--bx-surface);
        box-shadow: -12px 0 12px -10px rgba(var(--bx-shadow), .35);
        /* The cell is 20px wide and Betty 5 gives its content a 10px margin
           on each side, so the button overflowed the edge of the header. */
        > .raumer {
          display: flex;
          justify-content: center;
          margin: 10px 1px;
        }
      }
      div.grid th .add-column {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        background: var(--bx-accent);
        border-radius: 5px;
        color: #fff;
        text-decoration: none;
      }
      div.grid th .add-column:hover {
        background: var(--bx-accent-hover);
        color: #fff;
      }

      /* ---------- Date and time pickers ---------- */
      /* Each picker is also a .dropdown-menu, which paints its frame. */
      .bootstrap-datetimepicker-widget {
        &.dropdown-menu.bottom::before { border-bottom-color: var(--bx-border); }
        &.dropdown-menu.bottom::after { border-bottom-color: var(--bx-surface); }
        &.dropdown-menu.top::before { border-top-color: var(--bx-border); }
        &.dropdown-menu.top::after { border-top-color: var(--bx-surface); }
        table thead tr:first-child th:not(.disabled):hover,
        table td:is(.day, .hour, .minute, .second):not(.disabled, .active):hover,
        table td span:not(.disabled, .active):hover { background-color: var(--bx-hover); }
        table td.active,
        table td span.active {
          background-color: var(--bx-accent);
          color: #fff;
        }
        table td.today:not(.active)::before { border-bottom-color: var(--bx-accent); }
        /* The time arrows take Betty 5's generic button hover colour. The AM
           and PM toggle is .btn-primary and keeps its white text. */
        .btn:not(.btn-primary):is(:hover, :focus) { color: var(--bx-text); }
      }
      .daterangepicker {
        &::before { border-bottom-color: var(--bx-border); }
        &::after { border-bottom-color: var(--bx-surface); }
        &.dropup::before { border-top-color: var(--bx-border); }
        &.dropup::after { border-top-color: var(--bx-surface); }
        .calendar-table {
          background-color: var(--bx-surface);
          border-color: var(--bx-surface);
        }
        :is(td, th).available:not(.active):hover { background-color: var(--bx-hover); }
        /* The start and end dates can also carry in-range: they stay filled,
           and days of other months stay plain. */
        td.in-range:not(.active, .off) {
          background-color: var(--bx-accent-soft);
          color: var(--bx-text);
        }
        td.off {
          background-color: var(--bx-surface);
          color: var(--bx-faint);
        }
        td.active,
        td.active:hover {
          background-color: var(--bx-accent);
          color: #fff;
        }
        .input-mini {
          background-color: var(--bx-field);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        .input-mini.active { border-color: var(--bx-accent); }
        /* The preset ranges beside the calendars. */
        .ranges li {
          background-color: var(--bx-hover);
          border-color: var(--bx-hover);
          color: var(--bx-accent-text);
        }
        .ranges li:is(.active, :hover) {
          background-color: var(--bx-accent);
          border-color: var(--bx-accent);
          color: #fff;
        }
      }
      .clockpicker-popover {
        .popover-title {
          background-color: var(--bx-surface);
          border-bottom-color: var(--bx-border);
          color: var(--bx-faint);
        }
        .popover-title .text-primary { color: var(--bx-accent-text); }
        .popover-content { background-color: var(--bx-subtle); }
      }
      .clockpicker-plate {
        background-color: var(--bx-field);
        border-color: var(--bx-border-strong);
      }
      .clockpicker-tick { color: var(--bx-muted); }
      .clockpicker-tick:is(.active, :hover) {
        background-color: color-mix(in srgb, var(--bx-accent) 25%, transparent);
      }
      /* The selected number sits on this disc, opaque so that it shows on
         the plate in every theme. */
      .clockpicker-canvas-bg { fill: color-mix(in srgb, var(--bx-accent) 25%, var(--bx-field)); }
      .clockpicker-canvas-bg-trans { fill: color-mix(in srgb, var(--bx-accent) 25%, transparent); }
      :is(.clockpicker-canvas-fg, .clockpicker-canvas-bearing) { fill: var(--bx-accent); }
      .clockpicker-canvas line { stroke: var(--bx-accent); }
      /* The buttons are also .btn-default. */
      .clockpicker-button {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        color: var(--bx-text);
      }
      .clockpicker-button:hover {
        background-color: var(--bx-hover);
        color: var(--bx-text);
      }
      .clockpicker-button:is(.am-button, .pm-button) { border-color: var(--bx-border-strong); }

      /* ---------- Rich text editor ---------- */
      /* Scoped to panes and dialogs, so that the UI builder's light attribute
         editor keeps its look. */
      :is(.pane, .betty-modal) {
        .redactor-box,
        :is(.redactor-editor, .redactor-in) { background-color: var(--bx-field); }
        :is(.redactor-editor, .redactor-in) {
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
          :is(h1, h2, h3, h4, h5, h6) { color: var(--bx-text); }
          :is(blockquote, cite, var, caption, tfoot td, tfoot th) { color: var(--bx-muted); }
          blockquote { border-left-color: var(--bx-border); }
          hr { border-top-color: var(--bx-border); }
          :is(pre, code) { background-color: var(--bx-hover); }
          pre { color: var(--bx-text); }
          :is(td, th) { border-color: var(--bx-border); }
        }
        /* Betty 5's variable tags. The green tint of lf stays. */
        .redactor-editor {
          :is(ld, lf) { border-color: var(--bx-border-strong); }
          ld { background-color: var(--bx-hover); }
          :is(ld, lf):hover { background-color: var(--bx-border); }
        }
        .redactor-placeholder::after { color: var(--bx-faint); }
        .redactor-toolbar {
          background-color: var(--bx-hover);
          border-color: var(--bx-border-strong);
          li a { color: var(--bx-text); }
          li a svg path:not([fill="none"]) { fill: var(--bx-text); }
          li a:hover {
            background-color: var(--bx-border);
            color: var(--bx-text);
          }
          li a:is(.redactor-act, .redactor-button-focus, :active) {
            background-color: var(--bx-border-strong);
            color: var(--bx-text);
          }
          li a.redactor-button-disabled:hover { color: var(--bx-faint); }
        }
      }
      .builder :is(.pane, .betty-modal) .redactor-in { background-color: var(--bx-hover); }
      /* Tables in the content keep the editor's surface, whatever it is. */
      .redactor-editor table { background-color: transparent; }
      .redactor-dropdown {
        background-color: var(--bx-surface);
        box-shadow: 0 0 0 1px var(--bx-border), 0 12px 32px rgba(var(--bx-shadow), .2);
        color: var(--bx-text);
        li { border-bottom-color: var(--bx-divider); }
        a { color: var(--bx-text); }
        /* Selected entries stay white on Betty 5's black fill. */
        a:is(.selected, .redactor-dropdown-link-selected) { color: #fff; }
        /* Betty 5 keeps the hovered entry's text white with !important. */
        li:not(.redactor-dropdown-link-inactive):hover { background-color: var(--bx-accent); }
        li.redactor-dropdown-link-inactive a { color: var(--bx-text) !important; }
        :is(.redactor-dropdown-variable, .redactor-dropdown-cite) span,
        .redactor-dropdown-blockquote { color: var(--bx-muted); }
        .redactor-dropdown-code span { background-color: var(--bx-hover); }
      }
      /* The link, image and file dialogs, which Redactor styles by id. The
         delete button keeps its red outline. */
      #redactor-modal {
        background-color: var(--bx-surface);
        color: var(--bx-text);
        #redactor-modal-header {
          background-color: var(--bx-subtle);
          border-bottom-color: var(--bx-border);
          color: var(--bx-text);
        }
        #redactor-modal-close { color: var(--bx-muted); }
        #redactor-modal-close:hover { color: var(--bx-text); }
        #redactor-modal-body label .desc { color: var(--bx-muted); }
        :is(input[type="text"], input[type="password"], input[type="email"], input[type="url"], select, textarea) {
          background-color: var(--bx-field);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        :is(input[type="text"], input[type="password"], input[type="email"], input[type="url"], select, textarea):focus {
          border-color: var(--bx-accent);
        }
        button {
          background-color: var(--bx-hover);
          color: var(--bx-text);
        }
        button:hover {
          background-color: var(--bx-border);
          color: var(--bx-text);
        }
        button#redactor-modal-button-action {
          background-color: var(--bx-accent);
          color: #fff;
        }
        button#redactor-modal-button-action:hover {
          background-color: var(--bx-accent-hover);
          color: #fff;
        }
      }
      #redactor-modal-tabber a {
        border-color: var(--bx-border);
        color: var(--bx-text);
      }
      #redactor-modal-tabber a:hover {
        background-color: var(--bx-accent);
        border-color: var(--bx-accent);
        color: #fff;
      }
      #redactor-modal-tabber a.active {
        background-color: var(--bx-hover);
        border-color: var(--bx-border);
        color: var(--bx-muted);
      }
      #redactor-modal-list li { border-bottom-color: var(--bx-divider); }
      #redactor-modal-list a { color: var(--bx-text); }
      #redactor-modal-list a:hover { background-color: var(--bx-hover); }
      #redactor-droparea { border-color: var(--bx-border-strong); }
      #redactor-droparea.drag-hover { background-color: var(--bx-accent-soft); }
      #redactor-droparea.drag-drop { background-color: var(--bx-warning-soft); }
      #redactor-droparea-placeholder { color: var(--bx-muted); }

      /* ---------- Code editors ---------- */
      /* Dark theme only: the light and Betty themes keep Betty 5's editor.
         The default theme's syntax colours are made for white, so they move
         to tokens too. The solarized editors keep their own accents. */
      &[data-bbx-theme="dark"] {
        /* Everywhere: expression fields, custom code and templates. */
        .CodeMirror.cm-s-default {
          background-color: var(--bx-field);
          color: var(--bx-text);
          .CodeMirror-gutters {
            background-color: var(--bx-subtle);
            border-right-color: var(--bx-border);
          }
          :is(.CodeMirror-gutter-filler, .CodeMirror-scrollbar-filler) { background-color: var(--bx-field); }
          .CodeMirror-cursor { border-left-color: var(--bx-text); }
          .CodeMirror-selected { background-color: var(--bx-border); }
          :is(.CodeMirror-line, .CodeMirror-line > span, .CodeMirror-line > span > span)::selection {
            background-color: var(--bx-border);
          }
          .CodeMirror-activeline-background { background-color: var(--bx-row-hover); }
          .CodeMirror-guttermarker { color: var(--bx-text); }
          .CodeMirror-nonmatchingbracket { color: var(--bx-danger); }
          :is(.cm-keyword, .cm-builtin, .cm-tag, .cm-header, .cm-link) { color: var(--bx-accent-text); }
          :is(.cm-string, .cm-string-2, .cm-quote) { color: var(--bx-warning); }
          :is(.cm-number, .cm-atom, .cm-error) { color: var(--bx-danger); }
          :is(.cm-def, .cm-variable-2, .cm-variable-3, .cm-type, .cm-attribute, .cm-qualifier) { color: var(--bx-text); }
          :is(.cm-comment, .cm-meta, .cm-bracket, .cm-hr) { color: var(--bx-faint); }
        }
        /* In panes and dialogs Betty 5 styles the editor further. */
        :is(.pane, .betty-modal) {
          .CodeMirror {
            background-color: var(--bx-field);
            border-color: var(--bx-border-strong);
            color: var(--bx-text);
          }
          /* The red border of an invalid attribute editor, which the rule
             above outranks. */
          .attribute-editor.has-error > .CodeMirror { border-color: var(--bx-danger); }
          .CodeMirror-gutters {
            background-color: var(--bx-subtle);
            border-right-color: var(--bx-border);
          }
          :is(.CodeMirror-gutter-filler, .CodeMirror-scrollbar-filler) { background-color: var(--bx-field); }
          .CodeMirror-linenumber { color: var(--bx-faint); }
          .CodeMirror-guttermarker { color: var(--bx-text); }
          .CodeMirror-cursor { border-left-color: var(--bx-text); }
          .CodeMirror-activeline-background { background-color: var(--bx-row-hover); }
          .CodeMirror-selected,
          .CodeMirror-line::selection,
          .CodeMirror-line > span::selection,
          .CodeMirror-line > span > span::selection { background-color: var(--bx-border); }
          .CodeMirror-focused .CodeMirror-selected {
            background-color: color-mix(in srgb, var(--bx-accent) 30%, var(--bx-field));
          }
          div.CodeMirror span.CodeMirror-nonmatchingbracket { color: var(--bx-danger); }
          .cm-s-default {
            :is(.cm-keyword, .cm-builtin, .cm-tag, .cm-header, .cm-link) { color: var(--bx-accent-text); }
            :is(.cm-string, .cm-string-2, .cm-quote) { color: var(--bx-warning); }
            :is(.cm-number, .cm-atom, .cm-error) { color: var(--bx-danger); }
            :is(.cm-def, .cm-variable-2, .cm-variable-3, .cm-type, .cm-attribute, .cm-qualifier) { color: var(--bx-text); }
            :is(.cm-comment, .cm-meta, .cm-bracket, .cm-hr) { color: var(--bx-faint); }
          }
          .cm-s-solarized.cm-s-light {
            background-color: var(--bx-field);
            color: var(--bx-muted);
            text-shadow: none;
            .CodeMirror-gutters { background-color: var(--bx-subtle); }
          }
          .CodeMirror-dialog-top { border-bottom-color: var(--bx-border); }
          .CodeMirror-dialog-bottom { border-top-color: var(--bx-border); }
          .CodeMirror-header {
            background-color: var(--bx-subtle);
            border-bottom-color: var(--bx-border);
          }
        }
      }

      /* ---------- Popovers, toasts and notifications ---------- */
      .popover {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        color: var(--bx-text);
      }
      .popover-title {
        background-color: var(--bx-subtle);
        border-bottom-color: var(--bx-border);
      }
      .popover.top > .arrow::after { border-top-color: var(--bx-surface); }
      .popover.right > .arrow::after { border-right-color: var(--bx-surface); }
      .popover.bottom > .arrow::after { border-bottom-color: var(--bx-surface); }
      .popover.left > .arrow::after { border-left-color: var(--bx-surface); }
      /* Popovers sit outside panes and dialogs, so their fields need their
         own rules. */
      .popover-content .form-control {
        background-color: var(--bx-field);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .popover-content .form-control:focus {
        border-color: var(--bx-accent);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--bx-accent) 22%, transparent);
      }
      /* Bootstrap greys read-only fields and fields in a disabled fieldset too. */
      .popover-content .form-control:is([disabled], [readonly]),
      .popover-content fieldset[disabled] .form-control { background-color: var(--bx-hover); }
      .popover-content .form-control[disabled]:hover { border-color: var(--bx-border-strong); }
      .toast--info { background-color: var(--bx-accent); }
      .notification {
        background-color: var(--bx-surface);
        box-shadow: 0 0 5px 0 rgba(var(--bx-shadow), .2);
      }
      .notification__message { color: var(--bx-text); }
      .notification--info,
      .notification--info .notification__icon { border-color: var(--bx-accent); }
      .notification--info .notification__icon { background-color: var(--bx-accent); }
      .notification--loading,
      .notification--loading .notification__icon { border-color: var(--bx-border); }
      .notification--loading .notification__icon { background-color: var(--bx-hover); }
      .notification--loading .notification__icon svg path { fill: var(--bx-text); }
      .btn--notification {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
        color: var(--bx-text);
      }
      .btn--notification:hover { background-color: var(--bx-hover); }
      .btn--notification:active { background-color: var(--bx-border); }
      /* The illustrated message dialog. */
      .notification-popup p { color: var(--bx-muted); }
      .notification-popup__img {
        background-color: var(--bx-accent-soft);
        box-shadow: 0 0 0 2px var(--bx-accent), 0 0 0 4px var(--bx-surface);
      }
      .notification-popup__img svg path { fill: var(--bx-accent-text); }
      .notification-popup__buttons .btn-bettydark:hover svg path { fill: var(--bx-text); }
      /* Notices in screens. */
      .notice {
        background-color: var(--bx-border);
        border-color: var(--bx-faint);
        .notice-addon { border-right-color: var(--bx-faint); }
        a { color: var(--bx-text); }
      }
      .notice.warning {
        background-color: var(--bx-warning-soft);
        border-color: color-mix(in srgb, var(--bx-warning) 45%, transparent);
        .notice-addon {
          background-color: transparent;
          border-right-color: color-mix(in srgb, var(--bx-warning) 45%, transparent);
          color: var(--bx-warning);
        }
      }
      .no-access-msg a { color: var(--bx-text); }

      /* ---------- App switcher ---------- */
      .appswitcher__current-app,
      .appswitcher__organization-apps-list,
      .appswitcher__all-organizations__item,
      .appswitcher__app:not(.appswitcher__app--new-app) { background-color: var(--bx-surface); }
      .appswitcher__app.appswitcher__app--active { background-color: var(--bx-accent); }
      .appswitcher__search input { background-color: var(--bx-field); }
      .appswitcher__organization__name:not(.appswitcher__organization__name--icon),
      .appswitcher__current-app__sandboxes__item a { color: var(--bx-text); }
      .appswitcher__current-app__sandboxes__item--active { color: var(--bx-accent-text); }
      .appswitcher__current-app__sandboxes__content-wrapper,
      .appswitcher__all-organizations__item-icon,
      .appswitcher__app__button {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
      }
      .appswitcher__app__button { color: var(--bx-text); }
      .appswitcher__app__button:hover { border-color: var(--bx-border-strong); }
      .appswitcher__current-app__sandboxes .tree li a:hover { background-color: var(--bx-hover); }
      .appswitcher__current-app__sandboxes__new-sandbox { background-color: var(--bx-accent); }
      .appswitcher__organization-apps-list__search input:focus { border-bottom-color: var(--bx-accent); }
      .appswitcher__organization-apps-list__all-organizations::after { border-top-color: var(--bx-border); }
      .appswitcher__organization__image { border-color: var(--bx-surface); }

      /* ---------- Builder screens: data model and actions ---------- */
      .pane.schema .body { background-color: var(--bx-surface); }
      .pane.schema .body .diagram {
        :is(._jsPlumb_overlay, .jsplumb-overlay) {
          background-color: var(--bx-surface);
          border-color: var(--bx-faint);
          color: var(--bx-text);
        }
        :is(._jsPlumb_overlay, .jsplumb-overlay) .overlay-content { color: var(--bx-text); }
        :is(._jsPlumb_overlay, .jsplumb-overlay).jsplumb-hover .overlay-content { color: var(--bx-accent-text); }
        .tooltip {
          background-color: var(--bx-border);
          border-color: var(--bx-text);
          color: var(--bx-text);
        }
        .model {
          background-color: var(--bx-surface);
          border-color: var(--bx-text);
        }
        .model:is(:hover, .highlight, .drag-active, .jsplumb-hover, .jsplumb-drag-hover, .jsplumb-source-hover, .jsplumb-target-hover) {
          background-color: var(--bx-hover);
          border-color: var(--bx-accent);
        }
        .model:is(:hover, .highlight, .drag-active, .jsplumb-hover, .jsplumb-drag-hover, .jsplumb-source-hover, .jsplumb-target-hover) h3 {
          background-color: var(--bx-accent);
          border-bottom-color: var(--bx-accent);
        }
      }
      /* The relation type picker. */
      .connection-type {
        background-color: var(--bx-surface);
        box-shadow: 0 0 5px 0 var(--bx-border-strong);
        color: var(--bx-text);
        :is(h2, .title-content, .model h3) { color: var(--bx-text); }
        .models {
          background-color: var(--bx-subtle);
          border-top-color: var(--bx-border);
          border-bottom-color: var(--bx-border);
        }
        :is(.model, .connection-text) {
          background-color: var(--bx-surface);
          border-color: var(--bx-border-strong);
        }
      }
      .data-models .autocompleter {
        background-color: var(--bx-field);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      /* An action's diagram, on a dotted ground. Betty 5's top border of the
         diagram is the divider under the card's heading, and the bottom one
         goes. jsPlumb anchors the connectors to the measured symbols, so
         their outer sizes, margins and transforms stay; the symbols are
         border-box, so a thinner border keeps their size. */
      .pane .body .action_diagram {
        background-color: var(--bx-subtle);
        background-image: radial-gradient(var(--bx-flow-dot) 1px, transparent 1.5px);
        background-size: 16px 16px;
        border-top-color: var(--bx-divider);
        border-bottom-color: transparent;
        :is(._jsPlumb_overlay, .jsplumb-overlay) { background-color: transparent; }
        /* The add buttons: a round chip behind Betty 5's plus. The icon
           draws it, out of the flow, so the drop area stays where it is. The
           plus sits 4px higher, which keeps the chip clear of the step
           below it. */
        :is(.new_after, .new_before, .new_true, .new_condition) {
          color: var(--bx-muted);
          i {
            position: relative;
            top: -4px;
            z-index: 0;
            transition: color .15s;
          }
          i::after {
            content: "";
            position: absolute;
            top: 50%;
            left: 50%;
            z-index: -1;
            box-sizing: border-box;
            width: 18px;
            height: 18px;
            margin: -9px 0 0 -9px;
            background-color: var(--bx-surface);
            border: 1px solid var(--bx-border-strong);
            border-radius: 50%;
            transition: background-color .15s, border-color .15s, transform .15s;
          }
        }
        :is(.new_after, .new_before, .new_true, .new_condition):hover {
          color: #fff;
          i::after {
            background-color: var(--bx-accent);
            border-color: var(--bx-accent);
          }
        }
        :is(.new_after, .new_before, .new_true, .new_condition).drop-hover {
          i { color: var(--bx-accent-text); }
          i::after {
            background-color: var(--bx-accent-soft);
            border-color: var(--bx-accent);
            border-style: dashed;
          }
        }
        /* While a step is dragged, its copy is in the diagram. Every drop
           area then shows as a target and is 48px wider: the padding is
           taken off the margin, so the plus stays put. jQuery UI measures
           the areas after it adds the copy, and wants the pointer inside
           one. They do not grow in height: two areas above each other would
           overlap, and a drop on both moves the step twice. Columns are
           100px or more apart. The area of an empty false flow,
           .new_condition, already starts at its column's left edge and has
           its plus 50px in, so it only grows to the right. */
        &:has(.ui-draggable-dragging) :is(.new_after, .new_before, .new_true).ui-droppable {
          margin-left: 26px;
          padding: 0 24px;
        }
        &:has(.ui-draggable-dragging) .new_condition.ui-droppable { padding-right: 24px; }
        &:has(.ui-draggable-dragging) :is(.new_after, .new_before, .new_true, .new_condition).ui-droppable {
          i { color: var(--bx-accent-text); }
          i::after {
            background-color: var(--bx-accent-soft);
            border-color: var(--bx-accent);
            transform: scale(1.2);
          }
        }
        &:has(.ui-draggable-dragging) :is(.new_after, .new_before, .new_true, .new_condition).ui-droppable.drop-hover {
          i { color: #fff; }
          i::after {
            background-color: var(--bx-accent);
            border-style: solid;
            transform: scale(1.5);
          }
        }
        /* The copy that follows the pointer: lifted, above the connectors.
           The shadow is a filter on the copy, which is not rotated as a
           condition is. */
        :is(.action, .event).ui-draggable-dragging {
          z-index: 30;
          cursor: grabbing;
          filter: drop-shadow(0 8px 12px rgba(var(--bx-shadow), .24));
          opacity: .92;
          .symbol:not(.start) { border-color: var(--bx-accent); }
        }
        .endendpoint,
        :is(.action, .event) .symbol.start {
          background-color: var(--bx-flow-terminal);
          border-color: var(--bx-flow-terminal);
          color: var(--bx-panel-strong);
          font-size: 12px;
          font-weight: 600;
        }
        /* Loops and groups, and the small markers where they end. A group is
           two cards: Betty 5 draws the front one as ::after, over the
           symbol's own background and 4px down and right of it. */
        :is(.action, .event) .symbol.loop {
          background-color: var(--bx-flow-loop);
          border-color: var(--bx-flow-loop-line);
          border-width: 1.5px;
          color: var(--bx-flow-loop-text);
        }
        :is(.action, .event) .symbol.group {
          background-color: var(--bx-flow-group-back);
          border-color: var(--bx-flow-group-back);
          color: var(--bx-flow-group-text);
        }
        :is(.action, .event) .symbol.group::after {
          background-color: var(--bx-flow-group);
          border-color: var(--bx-flow-group-line);
          border-width: 1.5px;
          border-radius: 12px;
        }
        .endpoint .symbol.loop { background-color: var(--bx-flow-loop-line); }
        .endpoint .symbol.group { background-color: var(--bx-flow-group-line); }
        /* Conditions are rotated squares. Where their branches merge, a
           small one takes the connectors' colour. */
        :is(.action, .event) .symbol.condition {
          background-color: var(--bx-flow-condition);
          border-color: var(--bx-flow-condition);
          color: var(--bx-flow-condition-text);
          font-weight: 600;
        }
        .endpoint .symbol.condition { background-color: var(--bx-flow); }
        /* jsPlumb sets the stroke, and the fill of the arrowheads and
           endpoints, as attributes, which CSS properties outrank. */
        svg.jsplumb-connector path { stroke: var(--bx-flow); }
        svg.jsplumb-connector path[fill="none"] { stroke-width: 1.5px; }
        svg.jsplumb-connector path:not([fill="none"]),
        .jsplumb-endpoint circle { fill: var(--bx-flow); }
        /* Betty 5 draws the way back of a loop or group lighter. */
        svg.jsplumb-connector path[stroke="#afb5c8" i] { stroke: var(--bx-flow-soft); }
        svg.jsplumb-connector path[fill="#afb5c8" i] {
          fill: var(--bx-flow-soft);
          stroke: var(--bx-flow-soft);
        }
        /* The true and false markers on a condition's corners, with the disc
           that shows through their check and cross. */
        :is(._jsPlumb_overlay, .jsplumb-overlay) {
          .zmdi-check-circle { color: var(--bx-flow-true); }
          .zmdi-close-circle { color: var(--bx-flow-false); }
          .zmdi::after { background-color: var(--bx-surface); }
        }
      }
      /* Steps: cards with a hairline. Betty 5's own rules for a start, a
         condition, a loop and a group outrank this one, which keeps their
         shapes. */
      .body .action_diagram :is(.action, .event) .symbol {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
        border-width: 1px;
        border-radius: 12px;
        box-shadow: 0 1px 2px rgba(var(--bx-shadow), .08);
      }
      /* A step's first line says what it does, quieter than what it does
         it to. The weight stays: a bolder name no longer fits the step. */
      .body .action_diagram :is(.action, .event) .symbol:not(.start, .condition, .loop, .group) > div::first-line {
        color: var(--bx-muted);
      }
      /* A hovered step, in place of Betty 5's glow. The shadow has no
         offset: conditions are rotated. The dragged copy is always under
         the pointer and has its own look. */
      .pane .body .action_diagram :is(.action, .event):not(.active, .ui-draggable-dragging) .symbol:not(.start):hover {
        border-color: var(--bx-accent);
        box-shadow: 0 0 14px rgba(var(--bx-shadow), .16);
      }
      /* The open step. This rule outranks Betty 5's glow, and stays below
         Power Browser's own highlight of the open step. */
      .body .action_diagram .event.active .symbol {
        border-color: var(--bx-accent);
        box-shadow: 0 0 0 4px var(--bx-accent-soft);
      }
      /* The Fullscreen link above the diagram, and the bar it sits in while
         the diagram fills the screen. */
      .pane .action_diagram .action-options a.fullscreen {
        background-color: transparent;
        border-color: transparent;
        border-radius: var(--bx-radius);
        color: var(--bx-muted);
      }
      .pane .action_diagram .action-options a.fullscreen:is(:hover, :focus) {
        background-color: var(--bx-hover);
        border-color: transparent;
        color: var(--bx-text);
      }
      .pane.action_diagram_fullscreen .action_diagram .action-options {
        background-color: var(--bx-surface);
        legend { color: var(--bx-text); }
      }
      /* The card around it. */
      .pane .action-diagram .well {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        border-radius: 12px;
        box-shadow: none;
        legend {
          color: var(--bx-text);
          font-family: var(--bx-font);
          font-size: 14px;
          font-weight: 600;
        }
      }
      /* The settings band in builder forms. */
      .advanced-form {
        background-color: var(--bx-subtle);
        border-top-color: var(--bx-border);
        .control-label:not(.has-error *, .has-warning *, .has-success *) { color: var(--bx-muted); }
      }

      /* ---------- Builder screens: pages ---------- */
      .body.dashboard,
      .builder .pane.page .body,
      .page-container { background-color: var(--bx-surface); }
      .body.dashboard .widget .fa { color: var(--bx-text); }
      .prettysidebar {
        background-color: var(--bx-subtle);
        border-left-color: var(--bx-border);
        border-right-color: var(--bx-border);
        color: var(--bx-text);
        .help-block:not(.has-error *, .has-warning *, .has-success *),
        .info-panel .info-panel__title { color: var(--bx-text); }
        .info-panel__img {
          background-color: var(--bx-surface);
          box-shadow: 0 0 0 2px var(--bx-subtle), 0 0 0 4px var(--bx-surface);
        }
        .info-panel__img svg path { fill: var(--bx-muted); }
      }
      .prettysidebar.code-mode .custom-code-container { background-color: var(--bx-subtle); }
      .prettysidebar-search .pretty-search {
        background-color: var(--bx-field);
        border-color: var(--bx-border-strong);
        color: var(--bx-text);
      }
      .prettysidebar-body :where(.menu-body, .page-settings) .menu-bottom {
        background-color: var(--bx-subtle);
        box-shadow: 0 -1px 10px 5px var(--bx-subtle);
      }
      .prettysidebar-footer {
        border-bottom-color: var(--bx-border);
        box-shadow: 0 -2px 25px 0 rgba(var(--bx-shadow), .1);
        :is(.top, .bottom) {
          background-color: var(--bx-surface);
          border-top-color: var(--bx-border);
        }
        .btn-icon i { color: var(--bx-muted); }
        .btn-icon svg path { fill: var(--bx-muted); }
      }
      .prettysidebar-box .header-border__js,
      .prettysidebar-box-header--open { border-bottom-color: var(--bx-border); }
      .prettysidebar-box-container {
        background-color: var(--bx-bg);
        border-color: var(--bx-border);
      }
      .prettysidebar-box-header,
      .prettysidebar-box-header .prettysidebar-box-header__summary-content { background-color: var(--bx-surface); }
      /* Inside the sidebar Betty 5 keeps field labels navy, the sub-header
         white and pressed or hovered icons navy, and veils an inactive
         sidebar in light grey. Error labels, light button labels and the grey
         summary labels of option boxes keep Betty 5's colours. */
      :is(.prettysidebar, .prettysidebar-box-header) .form-control-label:not(.btn-bettytransparent, .has-error *, .prettysidebar-box-header__summary-content *) {
        color: var(--bx-text);
      }
      .prettysidebar-subheader .subheader-nav {
        background-color: var(--bx-surface);
        border-bottom-color: var(--bx-border);
      }
      .prettysidebar:is(.component-selector-state, .inactive)::before { background-color: var(--bx-subtle); }
      .prettysidebar .attribute-editor .btn-group label.active i.zmdi { color: var(--bx-text); }
      .prettysidebar :is(.attribute-editor .btn-group label.active, .select-area .btn:is(:hover, :active)) svg path { fill: var(--bx-text); }
      .prettysidebar-footer .btn.btn-icon:not(.disabled, .active):hover svg path { fill: var(--bx-text); }
      .prettysidebar-footer .btn.btn-icon.active:not(.inverse) svg path { fill: var(--bx-accent-text); }
      .prettysidebar-footer .btn.btn-icon.inverse.active svg path { fill: var(--bx-muted); }
      /* The tab bar, the component settings tabs, the components palette, the
         option box buttons and the CSS unit picker. The palette's component
         icons are images and keep their own colours. */
      .prettysidebar-header .header-nav {
        background-color: var(--bx-subtle);
        border-bottom-color: var(--bx-border);
        .btn-bettydarkblue:not(:first-child) { border-left-color: var(--bx-border); }
        .btn-bettydarkblue:not(:last-child) { border-right-color: var(--bx-border); }
        .btn-bettydarkblue svg path { fill: var(--bx-muted); }
        .btn-bettydarkblue:hover {
          background-color: var(--bx-hover);
          border-bottom-color: var(--bx-border);
        }
        .btn-bettydarkblue:focus { color: var(--bx-text); }
        /* After the hover rule, which it ties. */
        .btn-bettydarkblue:is(.active, :active),
        .btn-bettydarkblue.active:is(:hover, :focus) {
          background-color: var(--bx-surface);
          color: var(--bx-text);
        }
        .btn-bettydarkblue:is(.active, :active, :hover) svg path { fill: var(--bx-text); }
      }
      .prettysidebar-subheader .subheader-nav.searching .prettysidebar-search .pretty-search { border-color: var(--bx-accent); }
      .prettysidebar-search .pretty-search-close:hover svg path { fill: var(--bx-text); }
      .btn.btn-hover-show-label { background-color: var(--bx-subtle); }
      .btn.btn-hover-show-label:hover {
        background-color: var(--bx-accent-soft);
        border-color: var(--bx-accent);
      }
      .component-nav {
        border-color: var(--bx-border);
        .component-nav__item {
          background-color: var(--bx-surface);
          border-right-color: var(--bx-border);
        }
        .component-nav__item:last-child { border-right-color: transparent; }
        .component-nav__item:is(.active, :active) { background-color: var(--bx-hover); }
        .component-nav__item svg path { fill: var(--bx-muted); }
        .component-nav__item:is(.active, :active, :hover) svg path { fill: var(--bx-text); }
      }
      .component-tab .style-editors { border-bottom-color: var(--bx-border); }
      .prettysidebar-menu {
        .pretty-nav > li {
          background-color: var(--bx-subtle);
          border-top-color: var(--bx-border);
        }
        .pretty-nav > li:first-child { border-top-color: transparent; }
        .pretty-nav li:last-child { border-bottom-color: var(--bx-border); }
        .pretty-nav li .pretty-deep-nav { border-top-color: var(--bx-border); }
        .pretty-nav a,
        .pretty-nav li .section { color: var(--bx-text); }
        .pretty-nav li svg path { fill: var(--bx-muted); }
        .pretty-deep-nav { background-color: var(--bx-surface); }
        .pretty-deep-nav li {
          border-right-color: var(--bx-border);
          border-bottom-color: var(--bx-border);
          color: var(--bx-text);
        }
        .pretty-deep-nav .drag-component { background-color: var(--bx-surface); }
        .pretty-deep-nav .drag-component:hover { background-color: var(--bx-hover); }
        .pretty-deep-nav .edit-menu .btn-icon:hover svg path,
        .pretty-deep-nav li.favourite .favorite-component:hover svg polygon { fill: var(--bx-text); }
        .pretty-deep-nav li.new-comp .component-name::before { background-color: var(--bx-accent); }
      }
      .prettysidebar-menu.nav-list-view .pretty-deep-nav li.data-nav .title { color: var(--bx-text); }
      .prettysidebar-box__definition .btn-group .btn {
        background-color: var(--bx-surface);
        svg path { fill: var(--bx-muted); }
      }
      .prettysidebar-box__definition .btn-group .btn:is(.active, :hover) {
        background-color: var(--bx-hover);
        border-color: var(--bx-faint);
        svg path { fill: var(--bx-text); }
      }
      .special-input {
        border-top-color: var(--bx-border);
        .css-unit-selected {
          background-color: var(--bx-hover);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        .css-unit-selected:is(.active, :hover) { background-color: var(--bx-field); }
        .unit-selector {
          background-color: var(--bx-surface);
          border-color: var(--bx-border-strong);
        }
        .unit-selector ul li { color: var(--bx-text); }
        .unit-selector ul li:hover { background-color: var(--bx-border); }
        /* After the hover rule, which it ties. */
        .unit-selector ul li.active {
          background-color: var(--bx-accent);
          color: #fff;
        }
      }
      /* The component tree. */
      .pretty-betty-treeview-header {
        background-color: var(--bx-surface);
        border-bottom-color: var(--bx-border);
        .treeview-header { color: var(--bx-text); }
      }
      .pretty-betty-treeview ul.jqtree-tree {
        .jqtree-element {
          background-color: var(--bx-surface);
          border-bottom-color: var(--bx-border);
        }
        .jqtree-element:hover { background-color: var(--bx-hover); }
        li.jqtree-selected > .jqtree-element {
          background-color: var(--bx-border);
          border-bottom-color: var(--bx-border-strong);
          box-shadow: 0 -1px 0 0 var(--bx-border-strong);
        }
        .jqtree-toggler:hover { color: var(--bx-text); }
        li.jqtree-ghost span.jqtree-circle { background-color: var(--bx-surface); }
      }
      .pretty-betty-treeview .jqtree-tree .jqtree-title { color: var(--bx-text); }
      span.jqtree-dragging {
        background-color: var(--bx-surface);
        box-shadow: 0 0 3px 0 var(--bx-border);
        color: var(--bx-text);
      }
      /* The tree inside dialogs, dark grey and teal on hover in Betty 5.
         Hidden components keep their light grey. */
      .modal-body .pretty-betty-treeview ul.jqtree-tree {
        :is(a, li, span):not(.non-visible) { color: var(--bx-text); }
        :is(a, li, span):not(.non-visible):hover { color: var(--bx-accent-text); }
      }
      /* The preview: canvas, device frames and the unsupported browser card. */
      #resize-2 { background-color: var(--bx-bg); }
      .full_body .preview-container {
        .pretty-iframe.shell:not(.hide-shell) { background-color: var(--bx-bg); }
        .browser-support-msg {
          background-color: var(--bx-surface);
          border-color: var(--bx-border);
        }
      }
      .slidein-container {
        background-color: var(--bx-subtle);
        box-shadow: 2px 0 10px 0 rgba(var(--bx-shadow), .16);
      }
      :is(.slidein-header, .slidein-footer) {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
      }
      /* The colour picker. */
      .sp-betty.sp-container {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
      }
      .sp-betty .sp-picker-container { border-left-color: var(--bx-surface); }
      .sp-betty .sp-palette-container .sp-palette-row-selection { border-top-color: var(--bx-border); }
      :is(.sp-clear, .sp-color, .sp-hue),
      .sp-betty .sp-alpha { border-color: var(--bx-border); }
      /* Its value input, whose inset border follows its text colour. */
      .sp-betty.sp-container {
        .sp-input { color: var(--bx-text); }
        .sp-input.sp-validation-error { background-color: var(--bx-danger-soft); }
      }
      /* The template and layout picker. */
      .tiles-grid-selector {
        color: var(--bx-muted);
        p,
        .content-details ul { color: var(--bx-muted); }
        :is(h3, h4, h5),
        .content-details h2 { color: var(--bx-text); }
        :is(.white, .big-block-head, .big-block-panel-right, .nav-select-block) { background-color: var(--bx-surface); }
        .big-block-head { border-bottom-color: var(--bx-border); }
        :is(.with-sidebar, .big-block-content, .big-block-panel-left) { background-color: var(--bx-subtle); }
        .big-block-panel-left { border-right-color: var(--bx-border); }
        .big-block-panel-right i { color: var(--bx-accent-text); }
        .block-icon-small img { border-color: var(--bx-surface); }
        .block-icon-small img:hover { border-color: var(--bx-accent); }
        :where(.choice-block, .small-block) {
          border-color: var(--bx-border);
          box-shadow: 0 1px 0 0 var(--bx-border);
        }
        :where(.choice-block, .small-block) .toolbar {
          background-color: var(--bx-surface);
          border-top-color: var(--bx-border);
        }
        :where(.choice-block, .small-block) .toolbar h6 { color: var(--bx-text); }
        .side-menu {
          background-color: var(--bx-bg);
          border-right-color: var(--bx-border);
        }
        .side-menu li {
          border-bottom-color: var(--bx-border);
          color: var(--bx-muted);
        }
        .side-menu li a { color: var(--bx-text); }
        .side-menu li:is(:hover, .selected),
        .side-menu li.selected::after { background-color: var(--bx-subtle); }
        .side-menu li.selected { border-left-color: var(--bx-accent); }
        .btn.btn-bettynavlight.disabled { color: var(--bx-muted); }
        .btn.btn-bettynavlight.disabled.active { color: var(--bx-text); }
        /* The bottom bar with Back and Next, labels, and a hovered or chosen
           tile, ringed teal over a light teal toolbar in Betty 5. */
        .big-block-nav {
          background-color: var(--bx-surface);
          border-top-color: var(--bx-border);
        }
        label:not(.has-error *) { color: var(--bx-text); }
        .form-control:not(.has-error *):focus { border-color: var(--bx-accent); }
        :is(.choice-block, .small-block) .toolbar .button a { color: var(--bx-muted); }
        :is(.choice-block, .small-block):is(.checked, :not(.no-nav):is(:hover, .hover)) { border-color: var(--bx-accent); }
        :is(.choice-block, .small-block):is(.checked, :not(.no-nav):is(:hover, .hover)) .toolbar {
          background-color: var(--bx-accent-soft);
          border-top-color: transparent;
        }
      }
      /* Images: the picker's view switch and list, the selector and the
         drop area. */
      .switch-view-icon {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        /* Betty 5 leaves the inactive icon to the SVG's own fill. */
        path { fill: var(--bx-muted); }
        &.active { border-color: var(--bx-accent); }
        &.active path { fill: var(--bx-accent-text); }
      }
      #public-images-list-grid.grid th { border-top-color: var(--bx-border); }
      .file-uploader .file-drop-area { border-color: var(--bx-border-strong); }
      .file-uploader .file-drop-area.active {
        background-color: var(--bx-accent-soft);
        border-color: var(--bx-accent);
      }
      .image-selector-preview { background-color: var(--bx-subtle); }
      .image-selector-preview .on { background-color: var(--bx-surface); }
      .image-selector-preview-img-size { border-top-color: var(--bx-border); }
      .image-selector-preview-properties {
        background-color: var(--bx-bg);
        border-left-color: var(--bx-border);
      }

      /* ---------- Builder screens: endpoints ---------- */
      .endpoints-overview .toggle-menu svg path { fill: var(--bx-muted); }
      .endpoints-overview .toggle-menu:hover svg path { fill: var(--bx-accent-text); }
      /* The dragged row stays under the pointer: the tbody step outranks the
         !important colour of hovered and selected list rows. */
      .page.ui-draggable-dragging td,
      div.grid tbody tr.page.ui-draggable-dragging td { background-color: var(--bx-accent) !important; }
      #groups_sidebar {
        background-color: var(--bx-surface);
        .sidefolder-container:hover { background-color: var(--bx-hover); }
        .sidefolder-container.active {
          background-color: var(--bx-hover);
          border-left-color: var(--bx-accent);
        }
        .openSideRoot.drop-hover:not(.has-error) {
          background-color: var(--bx-accent-soft);
          border-top-color: var(--bx-accent);
          border-bottom-color: var(--bx-accent);
        }
        :is(.openSideRoot.drop-hover:not(.has-error), .sidefolder-container.active) svg .svg-group-icon {
          fill: var(--bx-accent-soft);
          stroke: var(--bx-accent-text);
        }
      }
      .groups-sidebar ul.jqtree-tree {
        div.jqtree-element:hover { background-color: var(--bx-hover); }
        div.jqtree-element.drop-hover:not(.has-error) {
          background-color: var(--bx-accent-soft);
          border-top-color: var(--bx-accent);
          border-bottom-color: var(--bx-accent);
        }
        div.jqtree-element.drop-hover.has-error { background-color: var(--bx-hover); }
        div.jqtree-element.drop-hover:not(.has-error) svg .svg-group-icon {
          fill: var(--bx-accent-soft);
          stroke: var(--bx-accent-text);
        }
        li.jqtree-ghost :is(span.jqtree-circle, span.jqtree-line) {
          background-color: var(--bx-accent);
          border-color: var(--bx-accent);
        }
        span.jqtree-border { background-color: var(--bx-accent); }
        .jqtree-toggler,
        .jqtree-title { color: var(--bx-text); }
        .jqtree-toggler:hover { color: var(--bx-accent-text); }
      }
      .groups-sidebar ul li.jqtree-selected > .jqtree-element {
        background-color: var(--bx-hover);
        border-left-color: var(--bx-accent);
        span { color: var(--bx-text); }
        svg .svg-group-icon {
          fill: var(--bx-accent-soft);
          stroke: var(--bx-accent-text);
        }
      }
      #endpoints_overview_container {
        background-color: var(--bx-surface);
        border-left-color: var(--bx-border);
      }
      .grouptrails {
        background-color: var(--bx-surface);
        border-bottom-color: var(--bx-border);
        .grouptrail {
          background-color: var(--bx-surface);
          border-color: var(--bx-border);
          color: var(--bx-muted);
        }
        .grouptrail.active {
          background-color: var(--bx-hover);
          color: var(--bx-text);
        }
        .grouptrail:not(.active)::before {
          background-color: var(--bx-surface);
          border-color: var(--bx-border);
        }
        .grouptrail:is(.hover, :hover):not(.active):not(.has-error),
        .grouptrail:is(.hover, :hover):not(.active):not(.has-error)::before { border-color: var(--bx-accent); }
        .grouptrail:is(.hover, :hover):not(.active):not(.has-error) + .grouptrail { border-left-color: var(--bx-accent); }
      }
      :where(.group-item) {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
      }
      :where(.group-item)::before,
      :where(.group-item)::after { border-color: var(--bx-border); }
      .group-item:is(:hover, :focus, .focus),
      .group-item:is(:hover, :focus, .focus)::before,
      .group-item:is(:hover, :focus, .focus)::after,
      .flex-container:is(.selected, .ui-draggable-dragging) .group-item,
      .flex-container:is(.selected, .ui-draggable-dragging) .group-item::before,
      .flex-container:is(.selected, .ui-draggable-dragging) .group-item::after { border-color: var(--bx-accent); }
      .groups-content .flex-container.drop-hover:not(.has-error) .group-item {
        background-color: var(--bx-accent-soft);
        border-color: var(--bx-accent);
      }
      .groups-content .flex-container.drop-hover:not(.has-error) .group-item::before,
      .groups-content .flex-container.drop-hover:not(.has-error) .group-item::after { border-color: var(--bx-accent); }

      /* ---------- Builder screens: blocks, learn and info ---------- */
      .block-store .blocks-placeholder {
        color: var(--bx-muted);
        .block-placeholder-logo .circle {
          background-color: var(--bx-surface);
          box-shadow: 0 2px 0 0 var(--bx-border);
        }
        .title { color: var(--bx-text); }
      }
      .block-store .list-inline .item.active { border-color: var(--bx-accent); }
      :is(.blocks-list__block, .blocks-wrapper__block) { background-color: var(--bx-surface); }
      :is(.blocks-list, .blocks-wrapper) .wrapper-left .description { color: var(--bx-muted); }
      :where(.block-wrapper) { border-color: var(--bx-border); }
      :is(.blocks-list, .blocks-wrapper) .footer {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
      }
      .block-wrapper:hover,
      .block-wrapper:hover + .footer {
        background-color: var(--bx-row-hover);
        border-color: var(--bx-faint);
      }
      .block-wrapper:active,
      .block-wrapper:active + .footer {
        background-color: var(--bx-hover);
        border-color: var(--bx-faint);
      }
      .block-wrapper.selected,
      .block-wrapper.selected + .footer {
        background-color: var(--bx-row-hover);
        border-color: var(--bx-accent);
      }
      /* The install dialog, the Install buttons on block cards, and disabled
         blocks and the search field in the add-block wizard. */
      .block-store .modal-body {
        background-color: var(--bx-subtle);
        border-top-color: var(--bx-border);
        border-bottom-color: var(--bx-border);
      }
      .modal.block-store label:not(.has-error *) { color: var(--bx-text); }
      :is(.blocks-list, .blocks-wrapper) {
        .btn--block-install {
          background-color: var(--bx-surface);
          border-color: var(--bx-border-strong);
          color: var(--bx-text);
        }
        .btn--block-install:not(:disabled):hover { background-color: var(--bx-hover); }
        .btn--block-install:not(:disabled):active {
          background-color: var(--bx-border);
          border-color: var(--bx-border-strong);
        }
        .btn--block-install:disabled:is(:hover, :active) {
          background-color: var(--bx-surface);
          border-color: var(--bx-border-strong);
        }
        .owner { color: var(--bx-muted); }
      }
      .block-store .switcher svg path { fill: var(--bx-muted); }
      .blocks .block .block__wrapper.disabled { background-color: var(--bx-surface); }
      /* The field keeps its magnifier image, so only its colour changes. */
      .wizard-blocks-wrapper .search { background-color: var(--bx-field); }
      :is(.learn-home-container, .learn-category-container, .learn-article-container) { background-color: var(--bx-surface); }
      .learn-home .header-container { background-color: var(--bx-subtle); }
      .list-categories-container .list-category-item {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
        color: var(--bx-text);
      }
      .list-categories-container .list-category-item:is(:hover, :focus) {
        border-color: var(--bx-accent);
        color: var(--bx-accent-text);
      }
      .toggle-more-categories {
        background-color: var(--bx-surface);
        border-color: var(--bx-border-strong);
        color: var(--bx-muted);
      }
      .toggle-more-categories:is(:hover, :focus) {
        background-color: var(--bx-hover);
        color: var(--bx-text);
      }
      .article-intro {
        background-color: var(--bx-surface);
        border-color: var(--bx-border);
        h3 a,
        .author .author-name { color: var(--bx-text); }
        .author { color: var(--bx-muted); }
        svg path { fill: var(--bx-accent-text); }
      }
      .article-intro:is(:hover, :focus) { border-color: var(--bx-accent); }
      .article-intro .category-tag { color: var(--bx-accent-text); }
      .article-meta {
        border-top-color: var(--bx-border);
        :is(.created, .modified, .category) { border-left-color: var(--bx-border); }
        :is(.author, .created, .modified),
        .card .name { color: var(--bx-muted); }
      }
      .card .name { color: var(--bx-text); }
      .card :is(.byline, .jobtitle) { color: var(--bx-muted); }
      .support-request {
        border-color: var(--bx-border);
        .avatar { border-color: var(--bx-surface); }
      }
      .breadcrumb a { color: var(--bx-text); }
      .breadcrumb li.active { color: var(--bx-muted); }
      .body.info .info-wrapper {
        background-color: var(--bx-surface);
        box-shadow: 0 0 5px 0 var(--bx-border-strong);
        .name,
        .left :is(h1, h2, h3, h4, h5, h6) { color: var(--bx-text); }
        .left { color: var(--bx-muted); }
      }

      /* ---------- Generic elements ---------- */
      hr { border-top-color: var(--bx-border); }
      legend {
        border-bottom-color: var(--bx-border);
        color: var(--bx-text);
      }
      blockquote { border-left-color: var(--bx-border); }
      :is(.blockquote-reverse, blockquote.pull-right) { border-right-color: var(--bx-border); }
      /* Bootstrap's close cross is black. */
      .close {
        color: var(--bx-text);
        text-shadow: none;
      }
      .modal-content--blurry .close { color: #fff; }
      .pane .navigation svg g { fill: var(--bx-text); }
      .keyboard-shortcut {
        background-color: var(--bx-subtle);
        border-color: var(--bx-border);
        color: var(--bx-text);
      }
      .progress {
        background-color: var(--bx-hover);
        border-color: var(--bx-border);
      }
      /* Where a dragged item will drop. */
      .ui-state-highlight {
        background-color: var(--bx-accent-soft) !important;
        border-color: color-mix(in srgb, var(--bx-accent) 45%, transparent) !important;
      }
      /* Loading screens and spinners. */
      .spinner-container .spinner {
        border-color: var(--bx-border);
        border-right-color: var(--bx-text);
      }
      #loading.pretty-betty-loader {
        background-color: var(--bx-bg);
        .loader {
          border-color: var(--bx-border-strong);
          border-left-color: var(--bx-text);
        }
        .loading-betty { color: var(--bx-text); }
      }
    }
  `;

  function ensureBetty5ModernBackofficeStyles() {
    if (document.getElementById(BETTY5_MODERN_BACKOFFICE_STYLE_ID)) {
      return;
    }

    const style = document.createElement("style");
    style.id = BETTY5_MODERN_BACKOFFICE_STYLE_ID;
    style.textContent = BETTY5_MODERN_BACKOFFICE_CSS;
    // This runs at document-start, before <head> exists.
    (document.head || document.documentElement).appendChild(style);
  }

  /**
   * Returns whether the current page is the Betty 5 back office itself.
   *
   * The back office is a hash-routed application on the root path of the
   * builder host, `<identifier>.[environment.]bettyblocks.com`. Other paths on
   * that host and the runtime hosts serve application front-end pages, which
   * must keep their own styling.
   *
   * Decide from the URL only, so the answer at document-start and after
   * initialization is the same. On runtime hosts the site type can become
   * Betty 5 once page scripts define `Betty`, which would restyle a page
   * after it has rendered.
   *
   * @returns {boolean}
   */
  function isBetty5BackofficeRootPage() {
    const { hostname, pathname } = location;
    return (
      detectSiteType(null) === SiteType.BETTY5 &&
      hostname.endsWith(".bettyblocks.com") &&
      // My Betty Blocks also runs on environment hosts, such as
      // my.acceptance.bettyblocks.com.
      !hostname.startsWith("my.") &&
      pathname === "/"
    );
  }

  /**
   * Returns a setting the restyle depends on.
   *
   * At document-start the artifact has not been loaded, so application
   * overrides are resolved with the identifier derived from the hostname. The
   * feature start hook re-applies the restyle once the context is known.
   */
  function getBetty5ModernBackofficeSettingValue(key) {
    if (currentPowerBrowserContext) {
      return getSettingValue(key);
    }
    return resolveEffectiveSetting(
      getGlobalSettingValue(key),
      getApplicationProfiles(),
      resolveApplicationIdentifier(null),
      key,
    );
  }

  function applyBetty5ModernBackofficeSetting() {
    const enabled =
      isBetty5BackofficeRootPage() &&
      Boolean(
        getBetty5ModernBackofficeSettingValue(BETTY5_MODERN_BACKOFFICE_SETTING),
      );
    const root = document.documentElement;

    if (enabled) {
      ensureBetty5ModernBackofficeStyles();
      // Take the colours of the Power Browser theme. They are only colours,
      // so a theme change needs no re-measure.
      root.dataset.bbxTheme = normalizePowerBrowserTheme(
        getBetty5ModernBackofficeSettingValue("themeMode"),
      );
    }
    if (root.classList.contains(BETTY5_MODERN_BACKOFFICE_CLASS) === enabled) {
      return;
    }

    root.classList.toggle(BETTY5_MODERN_BACKOFFICE_CLASS, enabled);
    // Record lists keep separate header and body tables in step by measuring
    // them, and only re-measure when the window resizes.
    pageWindow.dispatchEvent(new Event("resize"));
  }
