/* Duki service worker (Dec 2026 speed work). Built by vite.config.ts (dukiServiceWorker): the
 * placeholders below are filled with this build's file list and version. Plain JS, no imports.
 *
 * - App shell ("/" + hashed /assets/*): precached at install, served cache-first, so a warm or
 *   offline launch never waits on the network.
 * - Library data (/glossary.json, /meta, /works, /classics): served from Cache Storage, refreshed
 *   in the background (stale-while-revalidate). The 3 MB dictionary downloads once.
 * - Cross-origin calls (sign-in, sync API, Wikipedia, fonts) are never touched.
 * - Updates: a new version installs in the background and waits; the app offers "Update" (or it
 *   takes over when every Duki tab is closed), so an open page never loses its own files.
 */
const VERSION = "__DUKI_SW_VERSION__";
const PRECACHE_URLS = __DUKI_PRECACHE__;
const SHELL = "duki-shell-" + VERSION;
const DATA = "duki-data-v1";
const DATA_PATHS = [/^\/glossary\.json$/, /^\/meta\//, /^\/works\//, /^\/classics\//, /^\/favicon\.svg$/];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL).then((cache) =>
      Promise.all(PRECACHE_URLS.map((url) =>
        fetch(new Request(url, { cache: "reload" })).then((res) => {
          if (!res.ok || res.redirected) throw new Error("precache " + url + " " + res.status);
          return cache.put(url, res);
        }),
      )),
    ),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("duki-shell-") && key !== SHELL) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    // Every route is the same single-page app (hash routes); query strings (sign-in callback,
    // ?sso_for=) are read by the app from location, so the cached shell answers them all.
    event.respondWith(
      caches.open(SHELL).then((cache) => cache.match("/")).then((hit) => hit || fetch(req)),
    );
    return;
  }

  if (url.pathname.startsWith("/assets/")) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(SHELL).then((cache) => cache.put(req, copy));
        }
        return res;
      })),
    );
    return;
  }

  if (DATA_PATHS.some((re) => re.test(url.pathname))) {
    event.respondWith(staleWhileRevalidate(event, req));
  }
});

async function staleWhileRevalidate(event, req) {
  const cache = await caches.open(DATA);
  const hit = await cache.match(req);
  const refresh = fetch(req)
    .then((res) => {
      if (res.ok && !res.redirected) return cache.put(req, res.clone()).then(() => res);
      return res;
    })
    .catch((err) => {
      if (hit) return hit;
      throw err;
    });
  if (hit) {
    event.waitUntil(refresh.then(() => undefined, () => undefined));
    return hit;
  }
  return refresh;
}
