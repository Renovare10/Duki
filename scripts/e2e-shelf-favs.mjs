// Mobile-viewport check of Continue reading X + Undo, Favorites, and read-aloud messages.
// Run against a TEST preview build (VITE_DUKI_PREVIEW=test, VITE_DUKI_CLOUD_SYNC=off):
//   DUKI_URL=https://<preview>.pages.dev/ DUKI_SHOTS=/workspace/duki-preview-shots node scripts/e2e-shelf-favs.mjs
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const base = process.env.DUKI_URL || "http://127.0.0.1:5199/";
const shots = process.env.DUKI_SHOTS || "e2e-artifacts";
mkdirSync(shots, { recursive: true });
const IPHONE_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1";
const ANDROID_UA = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36";
const browser = await chromium.launch({ headless: true, ...(process.env.DUKI_CHROME ? { executablePath: process.env.DUKI_CHROME } : {}) });
const log = (m) => console.log(m);

async function newPage(opts = {}) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    userAgent: IPHONE_UA, ...opts,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  return { context, page };
}
const errors = [];
const watch = (page) => {
  page.on("pageerror", (e) => errors.push(String(e)));
};
const cont = (page) => page.locator('section[data-row="continue"]');
const favs = (page) => page.locator('section[data-row="favorites"]');
const rowCards = (loc) => loc.locator(".title-card");
const readText = (page, id) => page.evaluate((id) => new Promise((resolve, reject) => {
  const open = indexedDB.open("duki");
  open.onsuccess = () => {
    const get = open.result.transaction("texts").objectStore("texts").get(id);
    get.onsuccess = () => { const t = get.result; resolve(t ? { readAt: t.readAt, bookmark: t.bookmark, shelfHidden: t.shelfHidden, favorite: t.favorite, hasBody: Boolean(t.body) } : null); open.result.close(); };
    get.onerror = () => reject(get.error);
  };
  open.onerror = () => reject(open.error);
}), id);

try {
  // ---- 1. Continue reading X, Undo, persistence, comes back on reopen ----
  const { context, page } = await newPage();
  watch(page);
  await page.goto(base);
  await page.getByRole("heading", { name: "Read real Chinese at your level." }).waitFor();
  await cont(page).waitFor();
  const before = await rowCards(cont(page)).count();
  assert.ok(before >= 3, "sample Continue reading cards: " + before);
  await page.locator("chadm-appbar").first().waitFor();
  await page.screenshot({ path: shots + "/01-home-continue-and-favorites.png" });
  log("continue cards before: " + before);

  const firstTitle = (await rowCards(cont(page)).first().locator(".title-card-name").innerText()).trim();
  const xBtn = rowCards(cont(page)).first().locator(".card-x");
  assert.ok(await xBtn.isVisible(), "X visible on first Continue card");
  const box = await xBtn.boundingBox();
  assert.ok(box.width >= 40 && box.height >= 40, "X tap target >= 40px: " + JSON.stringify(box));
  const nav = await page.evaluate(() => Array.from(document.querySelectorAll('section[data-row="continue"] .title-card')).map((c) => c.querySelector(".title-card-name")?.textContent));
  // find the id of the card via IDB scan by title
  const idOf = (title) => page.evaluate((title) => new Promise((resolve) => {
    const open = indexedDB.open("duki");
    open.onsuccess = () => {
      const all = open.result.transaction("texts").objectStore("texts").getAll();
      all.onsuccess = () => { resolve(all.result.find((t) => t.title === title)?.id ?? null); open.result.close(); };
    };
  }), title);
  const id = await idOf(firstTitle);
  assert.ok(id, "found story id for " + firstTitle);
  const prior = await readText(page, id);
  await xBtn.click();
  await page.locator(".undo-toast").waitFor();
  assert.equal(await rowCards(cont(page)).count(), before - 1, "X removes exactly one card");
  const toastText = await page.locator(".undo-toast").innerText();
  assert.ok(toastText.includes("Undo") && toastText.includes(firstTitle), "toast names the story with Undo: " + toastText);
  await page.screenshot({ path: shots + "/02-after-X-undo-toast.png" });
  const afterX = await readText(page, id);
  assert.equal(afterX.readAt, null, "X does not mark it read");
  assert.deepEqual(afterX.bookmark, prior.bookmark, "X keeps reading progress");
  assert.equal(afterX.hasBody, prior.hasBody, "X keeps the story");
  assert.equal(afterX.shelfHidden, true);
  // still on the level shelf with its progress pill
  await page.locator(".home-search").fill(firstTitle);
  await page.locator(".title-card", { hasText: firstTitle }).first().waitFor();
  await page.locator(".home-search").fill("");
  await cont(page).waitFor();
  log("X ok: story kept, not read, progress kept");

  // Real touch at the button's centre: proves the toast's Undo is what a finger actually hits.
  const ub = await page.locator(".undo-btn").boundingBox();
  await page.touchscreen.tap(ub.x + ub.width / 2, ub.y + ub.height / 2);
  assert.equal(await rowCards(cont(page)).count(), before, "Undo restores the card");
  assert.equal((await readText(page, id)).shelfHidden, false);
  await page.screenshot({ path: shots + "/03-after-undo.png" });
  log("Undo ok");

  await rowCards(cont(page)).first().locator(".card-x").click();
  await page.locator(".undo-toast").waitFor();
  await page.reload();
  await page.getByRole("heading", { name: "Read real Chinese at your level." }).waitFor();
  await cont(page).waitFor();
  assert.equal(await rowCards(cont(page)).count(), before - 1, "hidden state persists across reload");
  log("persist across reload ok");

  // toast goes away by itself
  await page.locator(".undo-toast").waitFor({ state: "detached", timeout: 10000 }).catch(() => {});

  // reading it again puts it back
  await page.locator(".home-search").fill(firstTitle);
  await page.locator(".title-card", { hasText: firstTitle }).locator(".title-hit").first().click();
  await page.locator("article.article").waitFor();
  await page.waitForTimeout(500);
  await page.goto(base);
  await cont(page).waitFor();
  assert.equal(await rowCards(cont(page)).count(), before, "reading it again puts it back on Continue reading");
  log("reopen puts it back ok");

  // ---- 2. Favorites ----
  await favs(page).waitFor();
  const favBefore = await rowCards(favs(page)).count();
  assert.equal(favBefore, 1, "one sample favorite: " + favBefore);
  // unfavorite the only one: shelf hides
  const heartOn = favs(page).locator(".card-heart.on").first();
  assert.equal(await heartOn.getAttribute("aria-pressed"), "true");
  await heartOn.click();
  await favs(page).waitFor({ state: "detached" });
  log("Favorites shelf hides when empty ok");
  // favorite one from a card
  const target = cont(page).locator(".title-card").nth(2);
  const targetTitle = (await target.locator(".title-card-name").innerText()).trim();
  const heart = target.locator(".card-heart");
  assert.equal(await heart.getAttribute("aria-pressed"), "false");
  await heart.click();
  assert.equal(await target.locator(".card-heart").getAttribute("aria-pressed"), "true");
  await favs(page).waitFor();
  assert.ok((await favs(page).innerText()).includes(targetTitle), "favorited story is on the Favorites shelf");
  await favs(page).scrollIntoViewIfNeeded();
  await page.screenshot({ path: shots + "/04-favorites-shelf.png" });
  // Night theme colors (cosmetic check: the app's own data-theme switch)
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "night"));
  await page.screenshot({ path: shots + "/04b-favorites-shelf-night.png" });
  await page.evaluate(() => document.documentElement.setAttribute("data-theme", "paper"));
  // favorite from the reader
  const other = page.locator(".title-card", { hasText: "" }).filter({ has: page.locator(".card-heart:not(.on)") }).first();
  const otherTitle = (await other.locator(".title-card-name").innerText()).trim();
  await other.locator(".title-hit").click();
  await page.locator("article.article").waitFor();
  const rf = page.locator(".reader-fav");
  await rf.waitFor();
  assert.equal(await rf.getAttribute("aria-pressed"), "false");
  await rf.click();
  assert.equal(await rf.getAttribute("aria-pressed"), "true");
  await page.screenshot({ path: shots + "/05-reader-heart-and-voice.png" });
  await page.goto(base);
  await page.reload();
  await favs(page).waitFor();
  const favTitles = await favs(page).locator(".title-card-name").allInnerTexts();
  assert.ok(favTitles.map((s) => s.trim()).includes(otherTitle), "reader favorite shows on shelf after reload: " + favTitles);
  assert.ok(favTitles.map((s) => s.trim()).includes(targetTitle));
  log("favorites ok (card + reader), persisted over reload: " + favTitles.length);
  await context.close();

  // ---- 3. Read-aloud on a phone ----
  // a) engine present, no voices (typical Android Chrome until a voice pack exists): press Play, get a message
  {
    const { context, page } = await newPage({ userAgent: ANDROID_UA });
    watch(page);
    await context.addInitScript(() => {
      const synth = window.speechSynthesis;
      if (synth) { synth.getVoices = () => []; synth.speak = (u) => { setTimeout(() => u.onerror && u.onerror({ error: "language-unavailable" }), 50); }; }
    });
    await page.goto(base);
    await cont(page).waitFor();
    await cont(page).locator(".title-hit").first().click();
    await page.locator("article.article").waitFor();
    await page.locator(".voice-player").waitFor();
    await page.locator(".voice-play", { hasText: "Play" }).click();
    const help = page.locator(".voice-help[data-voice-problem='failed']");
    await help.waitFor();
    const txt = await help.innerText();
    assert.match(txt, /Text-to-speech output/, "Android help names the setting: " + txt);
    assert.ok(await page.locator(".voice-play", { hasText: "Play" }).isVisible(), "Play button stays visible");
    await page.screenshot({ path: shots + "/06-android-no-voice-message.png" });
    log("android failed-speech message ok");
    await context.close();
  }
  // b) voices list known but no Mandarin voice
  {
    const { context, page } = await newPage();
    watch(page);
    await context.addInitScript(() => {
      const synth = window.speechSynthesis;
      if (synth) synth.getVoices = () => [{ lang: "en-US", name: "Samantha", default: true, localService: true, voiceURI: "s" }];
    });
    await page.goto(base);
    await cont(page).waitFor();
    await cont(page).locator(".title-hit").first().click();
    await page.locator("article.article").waitFor();
    const help = page.locator(".voice-help[data-voice-problem='no-voice']");
    await help.waitFor();
    assert.match(await help.innerText(), /Spoken Content/);
    assert.ok(await page.locator(".voice-play", { hasText: "Play" }).isVisible());
    await page.screenshot({ path: shots + "/07-iphone-no-mandarin-voice.png" });
    log("iphone no-voice message ok");
    await context.close();
  }
  // c) a working Mandarin voice: Play starts and advances
  {
    const { context, page } = await newPage();
    watch(page);
    await context.addInitScript(() => {
      const synth = window.speechSynthesis;
      if (synth) {
        synth.getVoices = () => [{ lang: "zh-CN", name: "Tingting", default: true, localService: true, voiceURI: "t" }];
        synth.speak = (u) => { window.__spoken = (window.__spoken || 0) + 1; setTimeout(() => { u.onstart && u.onstart({}); setTimeout(() => u.onend && u.onend({}), 80); }, 30); };
      }
    });
    await page.goto(base);
    await cont(page).waitFor();
    await cont(page).locator(".title-hit").first().click();
    await page.locator("article.article").waitFor();
    await page.locator(".voice-play", { hasText: "Play" }).click();
    await page.waitForFunction(() => (window.__spoken || 0) >= 2);
    assert.equal(await page.locator(".voice-help").count(), 0, "no message when a voice works");
    log("working voice plays through sentences ok");
    await context.close();
  }
  // d) no speech engine at all (in-app browser): message, not silence
  {
    const { context, page } = await newPage();
    watch(page);
    await context.addInitScript(() => { Object.defineProperty(window, "speechSynthesis", { value: undefined, configurable: true }); });
    await page.goto(base);
    await cont(page).waitFor();
    await cont(page).locator(".title-hit").first().click();
    await page.locator("article.article").waitFor();
    const help = page.locator(".voice-help[data-voice-problem='no-engine']");
    await help.waitFor();
    await page.screenshot({ path: shots + "/08-no-speech-engine-message.png" });
    log("no-engine message ok: " + (await help.innerText()).replace(/\n/g, " | "));
    await context.close();
  }
  assert.deepEqual(errors, [], "no page errors: " + errors.join("; "));
  log("ALL CHECKS PASSED");
} finally {
  await browser.close();
}
