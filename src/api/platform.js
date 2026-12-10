  const APPLICATION_FAMILY_QUERY = `
    query applicationFamily($identifier: String!) {
        applicationFamily(identifier: $identifier) {
            ... on Application {
                id
                appUuid
                parentId
                identifier
                name
                isBranch
                url
                insertedAt
                launchDate
                initials
                pdmDaysRemaining
                lastMerge {
                    insertedAt
                }
                lastRollback {
                    insertedAt
                }
                permissions {
                    isBuilder
                    isMember
                }
                organization {
                    name
                    id
                }
                applicationZone {
                    id
                    label
                    name
                    skipSandboxName
                }
                parent {
                    id
                    name
                    identifier
                }
            }
        }
    }
  `;

  /**
   * Read a cookie from the current document.
   * @param {string} name
   * @return {string|null}
   */
  function getCookieValue(name) {
    const cookie = document.cookie
      .split("; ")
      .find((entry) => entry.startsWith(`${name}=`));

    if (!cookie) {
      return null;
    }

    return decodeURIComponent(cookie.slice(name.length + 1));
  }

  /**
   * Find the CSRF token used by Betty Blocks APIs.
   * @return {string|null}
   */
  function getCsrfToken() {
    return (
      document.querySelector(PowerBrowserSelectors.csrfMeta)?.content ||
      getCookieValue("x-csrf-token") ||
      getCookieValue("ide_csrf_token") ||
      getCookieValue("csrf_token") ||
      getCookieValue("_csrf_token")
    );
  }

  /**
   * Find the CSRF token for Next-gen API requests, falling back to the token
   * that the log downloader captured or found in page storage.
   * @return {string|null}
   */
  function getNextgenCsrfToken() {
    return getCsrfToken() || getNextgenLogCsrfToken();
  }

  /**
   * POST a GraphQL operation to the Next-gen meta API and return its data.
   * @param {object} body The JSON request body, keys in the order to send.
   * @param {object} options
   * @param {string} options.identifier
   * @param {string} [options.csrfToken] Sent only when present.
   * @param {string} [options.url]
   * @param {object} [options.init] Extra fetch options, such as `referrer`.
   * @param {function(string, object): Promise<Response>} [options.fetchWith]
   *   Defaults to the page's fetch, which passes Power Browser's own hooks.
   * @param {function(number): string} options.statusMessage
   * @param {function(object[]): string} [options.errorMessage]
   * @return {Promise<object>}
   */
  async function requestNextgenMetaGraphql(
    body,
    {
      identifier,
      csrfToken,
      url = `${location.origin}/api/meta/graphql`,
      init = {},
      fetchWith = (resource, options) => pageWindow.fetch(resource, options),
      statusMessage,
      errorMessage = (errors) =>
        errors.map((error) => error.message).join("; "),
    },
  ) {
    const response = await fetchWith(url, {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "*/*",
        "Content-Type": "application/json",
        "application-identifier": identifier,
        ...(csrfToken ? { "x-csrf-token": csrfToken } : {}),
      },
      ...init,
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      throw new Error(statusMessage(response.status));
    }
    const payload = await response.json();
    if (payload.errors?.length) {
      throw new Error(errorMessage(payload.errors));
    }
    return payload.data;
  }

  /**
   * Run an action-step GraphQL operation for the current application
   * through the page's fetch.
   * @param {string} operationName
   * @param {string} query
   * @param {object} variables
   * @return {Promise<object>}
   */
  async function requestNextgenActionStepGraphql(
    operationName,
    query,
    variables,
  ) {
    const identifier = currentPowerBrowserContext?.identifier;
    const csrfToken = getNextgenCsrfToken();
    if (!identifier || !csrfToken) {
      throw new Error("The application identifier or CSRF token is unavailable.");
    }
    return requestNextgenMetaGraphql(
      { operationName, query, variables },
      {
        identifier,
        csrfToken,
        statusMessage: (status) => `Betty Blocks returned status ${status}.`,
      },
    );
  }

  /**
   * Send a request through the userscript manager. The promise resolves with
   * every completed response, whatever its status, and rejects with the
   * error that `networkError` or `timeoutError` names: a message, or a
   * function that may report the failure before returning the Error.
   * @param {object} details GM_xmlhttpRequest details without callbacks; an
   *   empty `cookie` is left out.
   * @param {{networkError: string|function(): Error, timeoutError: string|function(): Error}} failures
   * @return {Promise<object>}
   */
  function sendUserscriptRequest(
    { cookie, ...details },
    { networkError, timeoutError },
  ) {
    const toError = (failure) =>
      typeof failure === "function" ? failure() : new Error(failure);
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        ...details,
        ...(cookie ? { cookie } : {}),
        onload: resolve,
        onerror: () => reject(toError(networkError)),
        ontimeout: () => reject(toError(timeoutError)),
      });
    });
  }

  /**
   * Perform an authenticated GraphQL request through the userscript manager.
   * @param {object} request
   * @param {string} request.url
   * @param {string} request.query
   * @param {object} [request.variables]
   * @param {string} [request.operationName]
   * @param {string} [request.csrfToken]
   * @param {object} [request.headers]
   * @param {number} [request.timeout]
   * @param {string} [request.cookie]
   * @return {Promise<object>}
   */
  async function requestGraphQL({
    url,
    query,
    variables = {},
    operationName,
    csrfToken = getCsrfToken(),
    headers = {},
    timeout = 10000,
    cookie = "",
  }) {
    try {
      if (typeof GM_xmlhttpRequest !== "function") {
        throw new Error("GM_xmlhttpRequest is unavailable.");
      }

      if (!url || !query) {
        throw new Error("A GraphQL URL and query are required.");
      }

      if (!csrfToken) {
        throw new Error("No CSRF token is available.");
      }

      updatePowerBrowserDiagnostic(
        "graphql",
        "loading",
        `${operationName || "GraphQL"} request in progress…`,
      );
      const response = await sendUserscriptRequest(
        {
          method: "POST",
          url,
          headers: {
            Accept: "*/*",
            "Content-Type": "application/json",
            "x-csrf-token": csrfToken,
            ...headers,
          },
          data: JSON.stringify({
            operationName,
            variables,
            query,
          }),
          timeout,
          anonymous: false,
          cookie,
        },
        {
          networkError: "GraphQL network request failed.",
          timeoutError: "GraphQL request timed out.",
        },
      );
      if (response.status < 200 || response.status >= 300) {
        const requestError = new Error(
          `GraphQL request failed with status ${response.status}.`,
        );
        requestError.status = response.status;
        requestError.finalUrl = response.finalUrl;
        throw requestError;
      }

      let graphqlError = null;
      let data;
      try {
        const payload = JSON.parse(response.responseText);

        if (payload.errors?.length) {
          graphqlError = new Error(
            payload.errors.map((error) => error.message).join("; "),
          );
          if (isPowerBrowserAuthenticationError(payload.errors)) {
            graphqlError.status = 401;
            graphqlError.authenticationError = true;
          }
        } else {
          updatePowerBrowserDiagnostic(
            "graphql",
            "success",
            `${operationName || "GraphQL"} request completed.`,
          );
          data = payload.data;
        }
      } catch (error) {
        throw new Error("Unable to parse the GraphQL response.", {
          cause: error,
        });
      }
      if (graphqlError) {
        throw graphqlError;
      }
      return data;
    } catch (error) {
      updatePowerBrowserDiagnostic(
        "graphql",
        "error",
        error.message,
        error,
      );
      throw error;
    }
  }

  /**
   * Read cookies belonging to the My Betty Blocks GraphQL endpoint.
   * @return {Promise<{csrfToken: string|null, cookieHeader: string, cookieNames: string[]}>}
   */
  function getMyBettyCookieContext() {
    const emptyContext = {
      csrfToken: null,
      cookieHeader: "",
      cookieNames: [],
    };
    if (
      typeof GM_cookie === "undefined" ||
      typeof GM_cookie.list !== "function"
    ) {
      return Promise.resolve(emptyContext);
    }

    return new Promise((resolve) => {
      GM_cookie.list(
        {
          url: "https://my.bettyblocks.com/api/graphql",
        },
        (cookies, error) => {
          if (error) {
            console.warn(
              "[Power Browser v2] Unable to read My Betty Blocks cookies.",
              error,
            );
            resolve(emptyContext);
            return;
          }

          const sortedCookies = [...cookies].sort(
            (left, right) =>
              String(right.path || "").length -
              String(left.path || "").length,
          );
          const preferredCookieNames = [
            "csrf_token",
            "_csrf_token",
            "CSRF-TOKEN",
            "XSRF-TOKEN",
            "xsrf-token",
          ];
          const csrfCookie =
            preferredCookieNames
              .map((name) =>
                sortedCookies.find((cookie) => cookie.name === name),
              )
              .find(Boolean) ||
            sortedCookies.find((cookie) =>
              /(?:csrf|xsrf)/i.test(cookie.name),
            );

          resolve({
            csrfToken: csrfCookie?.value
              ? decodeURIComponent(csrfCookie.value)
              : null,
            cookieHeader: sortedCookies
              .map((cookie) => `${cookie.name}=${cookie.value}`)
              .join("; "),
            cookieNames: sortedCookies.map((cookie) => cookie.name),
          });
        },
      );
    });
  }

  /**
   * Refreshes the access token in the existing My Betty Blocks session.
   * This mirrors the request made by the My Betty frontend before GraphQL.
   *
   * @param {string} cookieHeader
   * @returns {Promise<void>}
   */
  async function refreshMyBettySession(cookieHeader) {
    updateApplicationSwitcherStatus(
      "reauthenticating",
      "Trying to re-authenticate with My Betty Blocks…",
    );
    const requireManualLogin = (outcome, error) => {
      updateApplicationSwitcherStatus(
        "manual-login-required",
        `Automatic re-authentication ${outcome}. Visit my.bettyblocks.com, then reload this page.`,
      );
      return error;
    };
    const response = await sendUserscriptRequest(
      {
        method: "GET",
        url: "https://my.bettyblocks.com/api/auth/refresh",
        headers: {
          Accept: "application/json",
        },
        timeout: 10000,
        anonymous: false,
        cookie: cookieHeader,
      },
      {
        networkError: () =>
          requireManualLogin(
            "failed",
            new Error("Unable to refresh the My Betty session."),
          ),
        timeoutError: () =>
          requireManualLogin(
            "timed out",
            new Error("My Betty session refresh timed out."),
          ),
      },
    );
    if (response.status >= 200 && response.status < 300) {
      logger.debug("My Betty session refreshed.");
      updateApplicationSwitcherStatus(
        "loading",
        "Re-authentication succeeded. Loading sandbox information…",
      );
      return;
    }

    const refreshError = new Error(
      `My Betty session refresh failed with status ${response.status}.`,
    );
    refreshError.status = response.status;
    throw requireManualLogin("failed", refreshError);
  }

  /**
   * Retrieve authentication data belonging to the My Betty Blocks session.
   * @param {string} identifier
   * @param {boolean} [forceRefresh]
   * @return {Promise<{csrfToken: string, cookieHeader: string}>}
   */
  async function fetchMyBettyAuthContext(identifier, forceRefresh = false) {
    const initialContext = await getMyBettyCookieContext();

    if (
      !forceRefresh &&
      initialContext.csrfToken &&
      initialContext.cookieHeader
    ) {
      return initialContext;
    }

    if (forceRefresh) {
      await refreshMyBettySession(initialContext.cookieHeader);
      const refreshedContext = await getMyBettyCookieContext();
      if (refreshedContext.csrfToken && refreshedContext.cookieHeader) {
        return refreshedContext;
      }
    }

    const response = await sendUserscriptRequest(
      {
        method: "GET",
        url: `https://my.bettyblocks.com/applications/${encodeURIComponent(identifier)}`,
        headers: {
          Accept: "text/html",
        },
        timeout: 10000,
        anonymous: false,
        cookie: initialContext.cookieHeader,
      },
      {
        networkError: "Unable to connect to My Betty Blocks.",
        timeoutError: "My Betty Blocks token request timed out.",
      },
    );
    if (response.status < 200 || response.status >= 300) {
      throw new Error(
        `Unable to open My Betty Blocks (status ${response.status}).`,
      );
    }

    if (/(?:sign[_-]?in|login)/i.test(response.finalUrl || "")) {
      throw new Error(
        "Your My Betty Blocks session has expired. Sign in at my.bettyblocks.com and reload this page.",
      );
    }

    const page = new DOMParser().parseFromString(
      response.responseText,
      "text/html",
    );
    const refreshedContext = await getMyBettyCookieContext();
    const csrfToken =
      page.querySelector('meta[name="csrf-token"]')?.content ||
      refreshedContext.csrfToken ||
      initialContext.csrfToken;
    const cookieHeader =
      refreshedContext.cookieHeader ||
      initialContext.cookieHeader;

    if (!csrfToken || !cookieHeader) {
      throw new Error(
        "My Betty Blocks authentication cookies are unavailable. Sign in at my.bettyblocks.com and reload this page.",
      );
    }

    return {
      csrfToken,
      cookieHeader,
    };
  }

  /**
   * Fetch application-family information from My Betty Blocks.
   * @param {string} identifier
   * @param {boolean} [force]
   * @return {Promise<object|null>}
   */
  async function fetchApplicationFamily(identifier, force = false) {
    if (!identifier) {
      return null;
    }

    try {
      return await getCachedPowerBrowserData(
        applicationFamilyRequestCache,
        identifier,
        async () => {
          updatePowerBrowserDiagnostic(
            "applicationFamily",
            "loading",
            "Loading application-family data…",
          );
          updateApplicationSwitcherStatus(
            "loading",
            "Loading sandbox information…",
          );
          const requestApplicationFamily = (authContext) =>
            requestGraphQL({
              url: "https://my.bettyblocks.com/api/graphql",
              operationName: "applicationFamily",
              variables: { identifier },
              query: APPLICATION_FAMILY_QUERY,
              csrfToken: authContext.csrfToken,
              cookie: authContext.cookieHeader,
              headers: {
                Referer: `https://my.bettyblocks.com/applications/${encodeURIComponent(identifier)}`,
              },
            });
          let authContext =
            await fetchMyBettyAuthContext(identifier);
          let data;

          try {
            data = await requestApplicationFamily(authContext);
          } catch (error) {
            if (error?.status !== 401) {
              throw error;
            }

            authContext = await fetchMyBettyAuthContext(
              identifier,
              true,
            );

            try {
              data = await requestApplicationFamily(authContext);
            } catch (retryError) {
              if (retryError?.status === 401) {
                throw new Error(
                  "My Betty Blocks rejected the authenticated session. Sign in at https://my.bettyblocks.com and reload this page.",
                  { cause: retryError },
                );
              }

              throw retryError;
            }
          }

          const applicationFamily =
            data?.applicationFamily || null;
          if (
            applicationFamily &&
            !Array.isArray(applicationFamily) &&
            typeof applicationFamily !== "object"
          ) {
            reportPowerBrowserHealthIssue(
              "application-family",
              "My Betty returned an unexpected application-family response shape.",
            );
            throw new Error(
              "Unexpected application-family response shape.",
            );
          }
          updatePowerBrowserDiagnostic(
            "applicationFamily",
            applicationFamily ? "success" : "warning",
            applicationFamily
              ? `Loaded ${Array.isArray(applicationFamily) ? applicationFamily.length : 1} application-family entries.`
              : "No application-family data was returned.",
          );
          if (!applicationFamily) {
            updateApplicationSwitcherStatus(
              "manual-login-required",
              "No sandbox information was returned. Visit my.bettyblocks.com, then reload this page.",
            );
          }
          return applicationFamily;
        },
        force,
      );
    } catch (error) {
      updatePowerBrowserDiagnostic(
        "applicationFamily",
        "error",
        getPowerBrowserErrorMessage(
          error,
          "Unable to retrieve application-family data.",
        ),
        error,
      );
      updateApplicationSwitcherStatus(
        "manual-login-required",
        "Sandbox information could not be loaded automatically. Visit my.bettyblocks.com, then reload this page.",
      );
      console.warn(
        "[Power Browser v2] Unable to retrieve application-family data.",
        {
          identifier,
          error,
        },
      );
      return null;
    }
  }

  /**
   * Resolve the static artifact location for the current host.
   * Runtime artifacts for bettyblocks.com hosts are served from betty.app.
   * @return {string}
   */
  function resolveArtifactUrl() {
    const artifactHost = location.hostname.replace(
      /\.bettyblocks\.com$/i,
      ".betty.app",
    );
    return new URL(
      "/static/artifact.json",
      `${location.protocol}//${artifactHost}`,
    ).href;
  }

  /**
   * Retrieve and parse the current application's static artifact.
   * @param {boolean} [force]
   * @return {Promise<object|null>}
   */
  async function fetchArtifact(force = false) {
    const artifactUrl = resolveArtifactUrl();

    try {
      return await getCachedPowerBrowserData(
        artifactRequestCache,
        artifactUrl,
        async () => {
          updatePowerBrowserDiagnostic(
            "artifact",
            "loading",
            "Loading runtime artifact…",
          );
          const response = await fetch(artifactUrl, {
            // The betty.app artifact endpoint allows cross-origin requests with
            // a wildcard origin, which cannot be combined with credentials.
            credentials: "omit",
            cache: force ? "no-store" : "default",
          });

          if (!response.ok) {
            throw new Error(
              `Artifact request failed with status ${response.status}`,
            );
          }

          const artifactData = await response.json();
          if (!artifactData || typeof artifactData !== "object") {
            reportPowerBrowserHealthIssue(
              "artifact",
              "The runtime artifact response is not a JSON object.",
            );
            throw new Error("Unexpected runtime artifact response shape.");
          }
          updatePowerBrowserDiagnostic(
            "artifact",
            "success",
            "Runtime artifact loaded.",
          );
          return artifactData;
        },
        force,
      );
    } catch (error) {
      updatePowerBrowserDiagnostic(
        "artifact",
        "error",
        getPowerBrowserErrorMessage(error, "Unable to retrieve the artifact."),
        error,
      );
      console.warn("[Power Browser v2] Unable to retrieve the artifact.", {
        artifactUrl,
        error,
      });
      return null;
    }
  }

  /**
   * Refreshes the artifact when a family merge is newer than its cache entry.
   *
   * @param {object|null} artifactData
   * @param {object|object[]|null} applicationFamily
   * @returns {Promise<object|null>}
   */
  async function ensureArtifactFreshAfterFamilyMerge(
    artifactData,
    applicationFamily,
  ) {
    const applications = toApplicationFamilyList(applicationFamily);
    const latestMergeTimestamp = Math.max(
      0,
      ...applications.map((application) => {
        const timestamp = Date.parse(
          application?.lastMerge?.insertedAt || "",
        );
        return Number.isNaN(timestamp) ? 0 : timestamp;
      }),
    );
    if (!latestMergeTimestamp) {
      return artifactData;
    }

    const artifactUrl = resolveArtifactUrl();
    const cacheEntry = artifactRequestCache.get(artifactUrl);
    const artifactCachedAt = cacheEntry?.cachedAt || 0;
    if (
      artifactCachedAt &&
      latestMergeTimestamp <= artifactCachedAt
    ) {
      return artifactData;
    }

    updatePowerBrowserDiagnostic(
      "artifact",
      "loading",
      "A newer sandbox merge was detected; refreshing the artifact…",
    );
    const refreshedArtifact = await fetchArtifact(true);
    if (!refreshedArtifact) {
      return artifactData;
    }

    const refreshedCacheEntry =
      artifactRequestCache.get(artifactUrl);
    if (refreshedCacheEntry) {
      // A merge timestamp can be slightly ahead of the browser clock. Since
      // this fetch happened after observing it, treat that merge as covered.
      refreshedCacheEntry.cachedAt = Math.max(
        refreshedCacheEntry.cachedAt || 0,
        latestMergeTimestamp,
      );
    }
    updatePowerBrowserDiagnostic(
      "artifact",
      "success",
      "Artifact refreshed after a newer merge to parent.",
    );
    return refreshedArtifact;
  }

  /**
   * Detect the Betty Blocks site type using the current URL and page globals.
   * @param {object|null} artifactData
   * @return {string}
   */
  function detectSiteType(artifactData) {
    if (location.pathname.includes("/api/runtime/")) {
      return SiteType.PLAYGROUND;
    }

    if (
      location.hostname.endsWith(".bettyblocks.com") &&
      location.pathname.startsWith("/app/")
    ) {
      return SiteType.NEXTGEN;
    }

    if (location.hostname.endsWith(".bettyblocks.com")) {
      return SiteType.BETTY5;
    }

    if (pageWindow.Betty) {
      return SiteType.BETTY5;
    }

    if (pageWindow.artifact || artifactData) {
      return SiteType.RUNTIME;
    }

    return SiteType.UNKNOWN;
  }

  /**
   * Resolve the application identifier from the artifact, Betty 5, or hostname.
   * @param {object|null} artifactData
   * @return {string|null}
   */
  function resolveApplicationIdentifier(artifactData) {
    if (artifactData?.applicationIdentifier || artifactData?.appIdentifier) {
      return artifactData.applicationIdentifier || artifactData.appIdentifier;
    }

    if (pageWindow.Betty?.application_identifier) {
      return pageWindow.Betty.application_identifier;
    }

    const [subdomain] = location.hostname.split(".");
    return subdomain && subdomain !== "www" ? subdomain : null;
  }

  /**
   * Create the navigator immediately in its loading state.
   * @return {object}
   */
