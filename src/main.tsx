import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { migrateAuthStorage } from "./lib/auth";
import { answerPullRequest, captureHandoff } from "./lib/handoff";
import "./vendor/chadm-appbar.css";
import "./index.css";
import { registerServiceWorker } from "./lib/sw-register";

const FONTS_CSS =
  "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@500;600;700&family=Outfit:wght@400;500;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap";

/** Google Fonts used to block first paint (~400 KB on a phone). Now they load after it and swap in. */
function loadFonts() {
  const add = () => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONTS_CSS;
    document.head.appendChild(link);
  };
  // After the shelves are on screen and the browser is idle (App fires "duki:ready"); 4 s at the latest.
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(add, { timeout: 1500 });
    else window.setTimeout(add, 200);
  };
  window.addEventListener("duki:ready", go, { once: true });
  window.setTimeout(go, 4000);
}

/** Previews and local builds say TEST, so one is never mistaken for the live app. */
const PROD_HOSTS = new Set(["duki.chadmurchison.com", "chadmurchison-duki.pages.dev"]);
function testBadge() {
  if (PROD_HOSTS.has(window.location.hostname)) return;
  const badge = document.createElement("div");
  badge.className = "test-badge";
  badge.textContent = "TEST";
  badge.setAttribute("aria-hidden", "true");
  document.body.appendChild(badge);
}

/** A new version has installed in the background: offer it, never force a reload mid-read. */
function offerUpdate(apply: () => void) {
  if (document.querySelector(".update-toast")) return;
  const bar = document.createElement("div");
  bar.className = "undo-toast update-toast";
  bar.setAttribute("role", "status");
  const label = document.createElement("span");
  label.className = "undo-text";
  label.textContent = "A new version of Duki is ready";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "undo-btn";
  btn.textContent = "Update";
  btn.addEventListener("click", apply);
  const later = document.createElement("button");
  later.type = "button";
  later.className = "undo-btn";
  later.textContent = "Later";
  later.addEventListener("click", () => bar.remove());
  bar.append(label, btn, later);
  document.body.appendChild(bar);
}

migrateAuthStorage(); // before anything reads the stored sign-in
// #sso=…: a one-time sign-in handoff from the library. Read and cleared before App routes on the hash.
captureHandoff();

function render() {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  testBadge();
  loadFonts();
  registerServiceWorker(offerUpdate);
}

// ?sso_for=library: the library asks for a handoff code. Answer and leave without rendering.
void answerPullRequest()
  .then((url) => (url ? window.location.replace(url) : render()))
  .catch(() => render());
