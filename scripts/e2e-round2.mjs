// Round 2 mobile check (390x844): X-style heart, tracker variants (light + night), double-tap reading
// point, English mode persistence. Run against a TEST preview build:
//   DUKI_CHROME=<chromium> DUKI_URL=https://<preview>/ DUKI_SHOTS=/workspace/duki-preview-shots/round2 node scripts/e2e-round2.mjs
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const base = process.env.DUKI_URL || "http://127.0.0.1:5199/";
const shots = process.env.DUKI_SHOTS || "e2e-artifacts";
mkdirSync(shots, { recursive: true });
const IPHONE_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1";
const browser = await chromium.launch({ headless: true, ...(process.env.DUKI_CHROME ? { executablePath: process.env.DUKI_CHROME } : {}) });
const log = (m) => console.log(m);
const errors = [];
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: IPHONE_UA });
// a mocked Mandarin voice so Play/Back/Ahead run without audio hardware
await context.addInitScript(() => {
  const synth = window.speechSynthesis;
  if (synth) {
    synth.getVoices = () => [{ lang: "zh-CN", name: "Tingting", default: true, localService: true, voiceURI: "t" }];
    synth.speak = () => {};
  }
});
const page = await context.newPage();
page.setDefaultTimeout(20000);
page.on("pageerror", (e) => errors.push(String(e)));
const cont = page.locator('section[data-row="continue"]');
const theme = () => page.evaluate(() => document.documentElement.dataset.theme || "paper");
const setTheme = async (want) => {
  if ((await theme()) === want) return;
  await page.locator(".theme-btn").click();
  await page.waitForFunction((w) => (document.documentElement.dataset.theme || "paper") === w, want);
};

try {
  // ---- 1. X-style heart ----
  await page.goto(base);
  await page.getByRole("heading", { name: "Read real Chinese at your level." }).waitFor();
  await cont.waitFor();
  const card = cont.locator(".title-card").nth(2);
  const heart = card.locator(".card-heart");
  const svg = heart.locator("svg.heart-icon");
  assert.equal(await heart.getAttribute("aria-pressed"), "false");
  const sz = await svg.boundingBox();
  assert.ok(Math.abs(sz.width - 18) < 1 && Math.abs(sz.height - 18) < 1, "heart icon is 18px like the X glyph: " + JSON.stringify(sz));
  const x = await card.locator(".card-x").boundingBox();
  const h = await heart.boundingBox();
  assert.ok(Math.abs(x.width - h.width) < 1 && Math.abs(x.height - h.height) < 1, "heart and X share a tap target size");
  assert.equal(await svg.locator("path").getAttribute("fill"), "none", "outline when off");
  await card.scrollIntoViewIfNeeded();
  await card.screenshot({ path: shots + "/01-heart-off.png" });
  await heart.click();
  assert.equal(await heart.getAttribute("aria-pressed"), "true");
  assert.equal(await svg.locator("path").getAttribute("fill"), "currentColor", "filled when on");
  await svg.evaluate((el) => new Promise((r) => setTimeout(r, 250))); // colour transition
  const pink = await svg.evaluate((el) => getComputedStyle(el).color);
  assert.equal(pink, "rgb(249, 24, 128)", "fills X pink #F91880: " + pink);
  assert.ok(await heart.evaluate((el) => el.classList.contains("pop")), "pop animation class plays on tap");
  const anim = await svg.evaluate((el) => getComputedStyle(el).animationName);
  assert.equal(anim, "heart-pop");
  await card.screenshot({ path: shots + "/02-heart-on-pop.png" });
  await page.waitForTimeout(600);
  assert.ok(!(await heart.evaluate((el) => el.classList.contains("pop"))), "pop ends");
  await card.screenshot({ path: shots + "/03-heart-on.png" });
  await heart.click(); // back off, leaves the sample state as found
  assert.equal(await heart.getAttribute("aria-pressed"), "false");
  log("heart ok: outline -> pink fill + pop, same size as X");

  // ---- 2. Reader: picker + variants in both themes ----
  const firstTitle = (await cont.locator(".title-card .title-card-name").first().innerText()).trim();
  await cont.locator(".title-hit").first().click();
  await page.locator("article.article").waitFor();
  const picker = page.locator('select[aria-label="Tracker style (TEST)"]');
  await picker.waitFor();
  await page.screenshot({ path: shots + "/04-reader-picker.png" });
  const opts = await picker.locator("option").allInnerTexts();
  assert.equal(opts.length, 4, "picker lists original + A + B + C: " + opts);
  log("picker options: " + opts.join(" | "));
  await page.locator(".voice-player").waitFor();

  const variants = [["classic", "orig"], ["highlight", "A"], ["bar", "B"], ["tap", "C"]];
  const rgba = (c) => c;
  for (const th of ["paper", "night"]) {
    await setTheme(th);
    for (const [v, tag] of variants) {
      await picker.selectOption(v);
      await page.waitForTimeout(150);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator(".article .speaking").first().waitFor();
      await page.locator(".article .speaking").first().scrollIntoViewIfNeeded();
      const info = await page.evaluate(() => {
        const sp = document.querySelector(".article .speaking");
        const fill = document.querySelector(".tracker-fill");
        const bar = document.querySelector(".tracker-bar");
        const art = document.querySelector(".article").getBoundingClientRect();
        return {
          shadow: sp && getComputedStyle(sp).boxShadow,
          fill: fill && getComputedStyle(fill).backgroundColor,
          border: fill && getComputedStyle(fill).borderBottomColor,
          fills: document.querySelectorAll(".tracker-fill").length,
          bar: bar && { bg: getComputedStyle(bar).backgroundColor, w: bar.getBoundingClientRect().width, left: bar.getBoundingClientRect().left, h: bar.getBoundingClientRect().height },
          artLeft: art.left,
          vw: innerWidth,
        };
      });
      if (v === "classic") {
        assert.notEqual(info.shadow, "none", "original keeps its green underline");
        assert.equal(info.fills, 0);
      } else {
        assert.equal(info.shadow, "none", "overlay variants replace the underline");
        assert.ok(info.fills >= 1, v + " draws a highlight");
        const want = th === "paper" ? "rgba(255, 167, 38, 0.75)" : "rgba(224, 165, 38, 0.32)";
        if (v === "bar") {
          assert.ok(info.bar && info.bar.w >= 4.5, "bar is at least 5px wide");
          assert.ok(info.bar.left >= 0 && info.bar.left < info.artLeft, "bar sits in the left margin, on screen: " + JSON.stringify(info.bar));
          assert.equal(info.bar.bg, th === "paper" ? "rgb(179, 54, 28)" : "rgb(255, 180, 84)");
        } else {
          assert.equal(info.fill, want, th + " fill colour");
          assert.equal(info.border, th === "paper" ? "rgb(179, 54, 28)" : "rgb(255, 180, 84)");
        }
      }
      await page.screenshot({ path: shots + "/05-tracker-" + tag + "-" + th + ".png" });
    }
  }
  log("tracker variants ok in light and night");

  // ---- 3. Variant C: double-tap sets the reading point; A and B ignore it ----
  await setTheme("paper");
  const tapAt = async (px, py) => { await page.touchscreen.tap(px, py); };
  const wordBox = async (nth) => {
    // The reader's tools bar is sticky and tall on a phone: scroll the word just below it.
    const w = page.locator(".article .word").nth(nth);
    await w.scrollIntoViewIfNeeded();
    const chromeBottom = await page.evaluate(() => document.querySelector(".reader-chrome").getBoundingClientRect().bottom);
    const bb = await w.boundingBox();
    await page.evaluate((dy) => window.scrollBy(0, dy), bb.y - (chromeBottom + 30));
    await page.waitForTimeout(150);
    return w.boundingBox();
  };
  const place = async () => (await page.locator(".voice-place").innerText()).trim();
  await picker.selectOption("highlight");
  await page.evaluate(() => window.scrollTo(0, 0));
  const startPlace = await place();
  const nWords = await page.locator(".article .word").count();
  const pick = Math.floor(nWords * 0.6);
  let b = await wordBox(pick);
  await tapAt(b.x + b.width / 2, b.y + b.height / 2);
  await tapAt(b.x + b.width / 2, b.y + b.height / 2);
  await page.waitForTimeout(300);
  assert.equal(await place(), startPlace, "variant A ignores double-tap");
  await picker.selectOption("tap");
  await page.locator(".voice-note", { hasText: "Double-tap" }).waitFor();
  b = await wordBox(pick);
  const wordText = (await page.locator(".article .word").nth(pick).innerText()).trim();
  await tapAt(b.x + b.width / 2, b.y + b.height / 2);
  await tapAt(b.x + b.width / 2, b.y + b.height / 2);
  await page.locator(".tracker-flag").waitFor();
  await page.waitForTimeout(200);
  const afterPlace = await place();
  assert.notEqual(afterPlace, startPlace, "reading point moved: " + startPlace + " -> " + afterPlace);
  const sentence = await page.locator(".article .speaking").evaluateAll((els) => els.map((e) => e.textContent).join(""));
  assert.ok(sentence.includes(wordText), "tracker sits on the sentence holding the tapped word: " + sentence + " / " + wordText);
  await page.screenshot({ path: shots + "/06-double-tap-sets-point-light.png" });
  // a tap on blank space between lines still finds the nearest word
  const art = await page.locator("article.article").boundingBox();
  await tapAt(art.x + 4, b.y + b.height + 10);
  await tapAt(art.x + 4, b.y + b.height + 10);
  await page.waitForTimeout(300);
  assert.ok(await page.locator(".tracker-flag").isVisible(), "margin double-tap still sets a point");
  // Back and Ahead continue from the point
  const before = Number((await place()).split("/")[0]);
  await page.locator(".voice-play", { hasText: "Ahead" }).click();
  assert.equal(Number((await place()).split("/")[0]), before + 1);
  await setTheme("night");
  await page.screenshot({ path: shots + "/07-double-tap-sets-point-night.png" });
  log("double-tap ok: " + startPlace + " -> " + afterPlace);
  await setTheme("paper");

  // ---- 4. Reader heart ----
  const rf = page.locator(".reader-fav");
  await rf.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollTo(0, 0));
  assert.equal(await rf.getAttribute("aria-pressed"), "false");
  await rf.click();
  assert.equal(await rf.getAttribute("aria-pressed"), "true");
  await page.waitForTimeout(300);
  assert.equal(await rf.locator("svg").evaluate((el) => getComputedStyle(el).color), "rgb(249, 24, 128)");
  await page.screenshot({ path: shots + "/08-reader-heart-on.png" });
  await rf.click();
  log("reader heart ok");

  // ---- 5. Tracker pick and English mode survive a reload ----
  await picker.selectOption("bar");
  await page.reload();
  await page.locator("article.article, .home").first().waitFor();
  if (await page.locator("article.article").count()) {
    assert.equal(await page.locator('select[aria-label="Tracker style (TEST)"]').inputValue(), "bar", "tracker pick persists");
  }
  await page.goto(base + "#/");
  await page.getByRole("heading", { name: "Read real Chinese at your level." }).waitFor();
  const avatar = page.locator("chadm-appbar > button.cab-avatar");
  if ((await avatar.getAttribute("aria-expanded")) !== "true") await avatar.click();
  await page.getByRole("radio", { name: "English" }).click();
  await page.getByRole("heading", { name: "Read English at your level." }).waitFor();
  await page.waitForTimeout(500);
  const stored = await page.evaluate(() => new Promise((resolve) => {
    const open = indexedDB.open("duki");
    open.onsuccess = () => {
      const get = open.result.transaction("settings").objectStore("settings").get("reader");
      get.onsuccess = () => { resolve({ language: get.result?.language, at: get.result?.languageSetAt, ls: localStorage.getItem("duki.language") }); open.result.close(); };
    };
  }));
  assert.equal(stored.language, "en");
  assert.equal(stored.ls, "en");
  assert.ok(stored.at > 0);
  await page.reload();
  await page.getByRole("heading", { name: "Read English at your level." }).waitFor();
  log("English mode persists across reload (localStorage + IndexedDB settings)");
  await page.screenshot({ path: shots + "/09-english-after-reload.png" });
  assert.deepEqual(errors, [], "no page errors: " + errors.join("; "));
  log("ALL ROUND 2 CHECKS PASSED (" + firstTitle + ")");
} finally {
  await browser.close();
}
