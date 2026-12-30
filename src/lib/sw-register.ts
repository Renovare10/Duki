/**
 * Registers the service worker (production builds only) and reports when a new version is
 * installed and waiting. applyUpdate() activates it and reloads once.
 */
export function registerServiceWorker(onUpdateReady: (apply: () => void) => void): void {
  if (!import.meta.env.PROD || typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  if (!window.isSecureContext) return;
  const start = () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((reg) => {
        const announce = (worker: ServiceWorker | null) => {
          if (!worker || !navigator.serviceWorker.controller) return; // first install: nothing to update
          onUpdateReady(() => {
            let reloaded = false;
            navigator.serviceWorker.addEventListener("controllerchange", () => {
              if (reloaded) return;
              reloaded = true;
              window.location.reload();
            });
            worker.postMessage({ type: "SKIP_WAITING" });
          });
        };
        if (reg.waiting) announce(reg.waiting);
        reg.addEventListener("updatefound", () => {
          const worker = reg.installing;
          worker?.addEventListener("statechange", () => {
            if (worker.state === "installed") announce(worker);
          });
        });
        // Look for a new version when the app comes back to the foreground (at most every 30 min).
        let lastCheck = Date.now();
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState !== "visible" || Date.now() - lastCheck < 30 * 60 * 1000) return;
          lastCheck = Date.now();
          void reg.update().catch(() => {});
        });
      })
      .catch(() => {
        /* no offline cache this time */
      });
  };
  // After the first render's work, so registration never competes with launch.
  if (document.readyState === "complete") window.setTimeout(start, 1500);
  else window.addEventListener("load", () => window.setTimeout(start, 1500), { once: true });
}
