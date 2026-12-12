  // The page builder's component sidebar opens on the section named in this
  // key, and on Widgets without it. Set at document start, before the builder
  // reads it, so each page load opens on Components.
  if (
    location.hostname.endsWith(".bettyblocks.com") &&
    location.pathname.startsWith("/app/")
  ) {
    try {
      localStorage.setItem("OPENED_SUBTAB", "component");
    } catch {
      // Storage can be blocked. The builder then keeps its own default.
    }
  }
