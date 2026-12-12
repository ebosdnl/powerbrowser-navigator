  // Firefox does not pass a click made with a modifier key from a label on to
  // its checkbox, so Betty 5's shift + click range select in a grid never runs.
  function forwardBetty5ShiftClick(event) {
    const label =
      event.shiftKey &&
      currentPowerBrowserContext?.siteType === SiteType.BETTY5 &&
      event.target instanceof Element &&
      event.target.closest("td label[for]");
    const input = label && document.getElementById(label.htmlFor);
    if (input?.type !== "checkbox") {
      return;
    }

    let forwarded = false;
    input.addEventListener(
      "click",
      () => {
        forwarded = true;
      },
      { once: true },
    );
    // A click the browser forwards itself has reached the checkbox by now.
    setTimeout(() => {
      if (!forwarded) {
        input.dispatchEvent(
          new MouseEvent("click", {
            bubbles: true,
            cancelable: true,
            shiftKey: true,
          }),
        );
      }
    });
  }

  document.addEventListener("click", forwardBetty5ShiftClick, true);
