export const selectors = Object.freeze({
  csrfMeta: 'meta[name="csrf-token"]',
  actionPlaygroundDialog: '[role="dialog"][data-state="open"]',
  actionPlaygroundPublicIcon: '[data-testid="icon_publicaction"]',
  actionPlaygroundTab: '[role="tab"]',
  actionPlaygroundPanel: '[role="tabpanel"]',
  betty5VariableBrowser: ".variables_browser, .model_browser",
} as const);
