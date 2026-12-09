// Review check against a TEST preview build (sample data only): FSRS migration before/after counts,
// reading mark -> Learning card, Anki-style keys + undo, restore/re-run, persistence after reload.
//   DUKI_URL=https://<preview>/ DUKI_SHOTS=/workspace/duki-preview-shots/round2 node scripts/e2e-review.mjs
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
const nums = (t) => (t.match(/\d+/g) || []).map(Number);

async function open(context) {
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(base);
  await page.locator('section[data-row="continue"]').waitFor();
  return page;
}
async function goReview(page) {
  await page.evaluate(() => { location.hash = "#/review"; });
  await page.locator(".review-shell").waitFor();
}
const counts = async (page) => ({
  fresh: nums(await page.locator(".review-count.new").innerText())[0],
  learning: nums(await page.locator(".review-count.learning").innerText())[0],
  due: nums(await page.locator(".review-count.due").innerText())[0],
});
const idbWord = (page, hanzi) => page.evaluate((h) => new Promise((resolve) => {
  const open = indexedDB.open("duki");
  open.onsuccess = () => {
    const get = open.result.transaction("words").objectStore("words").get(h);
    get.onsuccess = () => { resolve(get.result || null); open.result.close(); };
  };
}), hanzi);

try {
  // ---------- mobile (390x844) ----------
  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: IPHONE_UA });
  await mobile.addInitScript(() => {
    const synth = window.speechSynthesis;
    if (synth) { synth.getVoices = () => [{ lang: "zh-CN", name: "Tingting", default: true, localService: true, voiceURI: "t" }]; synth.speak = () => {}; }
  });
  const page = await open(mobile);
  await goReview(page);
  const panel = page.getByTestId("fsrs-migration");
  await panel.waitFor();
  assert.match(await panel.innerText(), /TEST/);
  const before = nums(await page.getByTestId("fsrs-before").innerText());
  const after = nums(await page.getByTestId("fsrs-after").innerText());
  assert.deepEqual(before, [8, 1, 2], "before: 8 New, 1 Learning, 2 Due -> " + before);
  assert.deepEqual(after, [2, 7, 2], "after: 2 New, 7 Learning, 2 Due -> " + after);
  log("migration report before " + before + " after " + after);
  const c0 = await counts(page);
  assert.ok(c0.learning >= 6, "marked-in-reading words are Learning, not New: " + JSON.stringify(c0));
  assert.equal(c0.fresh, 2);
  assert.equal(c0.due, 2);
  assert.match(await page.locator(".review-meta").innerText(), /New[\s\S]*Learning[\s\S]*Due/);
  await page.screenshot({ path: shots + "/10-review-counts-mobile.png", fullPage: true });

  // restore backup -> SM-2 state, then run again
  await page.getByRole("button", { name: /Restore backup/ }).click();
  await page.getByText(/Restored to the backup/).waitFor();
  assert.deepEqual(nums((await page.getByTestId("fsrs-before").innerText()).split(":")[1]), [8, 1, 2], "restored = original SM-2 counts");
  await page.screenshot({ path: shots + "/11-review-restored-mobile.png", fullPage: true });
  await page.getByRole("button", { name: /Run migration again/ }).click();
  await page.getByTestId("fsrs-after").waitFor();
  assert.deepEqual(nums(await page.getByTestId("fsrs-after").innerText()), [2, 7, 2], "re-run gives the same after counts");
  log("restore + re-run ok");

  // reload: no re-seed, no re-migration, same state
  await page.reload();
  await page.locator(".review-shell").waitFor();
  await page.getByTestId("fsrs-after").waitFor();
  assert.deepEqual(nums(await page.getByTestId("fsrs-after").innerText()), [2, 7, 2]);
  const c1 = await counts(page);
  assert.deepEqual(c1, c0, "same counts after reload (no duplicate seeding)");
  log("reload ok " + JSON.stringify(c1));

  // keyboard on the mobile page (hardware keyboard): reveal, grade, undo
  const hanzi0 = (await page.locator(".review-hanzi").innerText()).trim();
  await page.keyboard.press("1");
  assert.equal(await page.locator(".grade-row").count(), 0, "1 does nothing before the answer is shown");
  await page.keyboard.press("Space");
  await page.locator(".grade-row").waitFor();
  const labels = await page.locator(".grade-when").allInnerTexts();
  assert.equal(labels.length, 4);
  await page.screenshot({ path: shots + "/12-review-answer-mobile.png" });
  await page.keyboard.press("1"); // Again
  await page.waitForFunction((h) => document.querySelector(".review-hanzi")?.textContent?.trim() !== h || true, hanzi0);
  await page.waitForTimeout(500); // IndexedDB writes run after paint
  const rec = await idbWord(page, hanzi0);
  assert.ok(rec.lapses >= 0 && rec.dontKnowCount >= 1, "grade saved: " + JSON.stringify(rec));
  const ev1 = rec.updatedAt;
  await page.getByRole("button", { name: /Undo last grade/ }).waitFor();
  await page.keyboard.press("u");
  await page.waitForFunction((h) => document.querySelector(".review-hanzi")?.textContent?.trim() === h, hanzi0);
  assert.equal(await page.locator(".grade-row").count(), 0, "undo returns the card face-down");
  await page.waitForTimeout(500);
  const rec2 = await idbWord(page, hanzi0);
  assert.ok(rec2.dontKnowCount < rec.dontKnowCount || rec2.status !== rec.status || rec2.dueAt !== rec.dueAt, "undo restored the earlier card state");
  assert.equal(await page.getByRole("button", { name: /Undo last grade/ }).count(), 0, "nothing left to undo");
  log("keys: Space reveal, 1 Again, U undo ok on " + hanzi0);
  await page.keyboard.press("Enter");
  await page.locator(".grade-row").waitFor();
  await page.keyboard.press("3"); // Good
  await page.keyboard.press("z"); // plain z does nothing
  await page.keyboard.press("Control+z");
  await page.waitForFunction((h) => document.querySelector(".review-hanzi")?.textContent?.trim() === h, hanzi0);
  log("Enter reveal, 3 Good, Ctrl+Z undo ok");
  await page.keyboard.press("Space");
  await page.keyboard.press("3");

  // reading mark -> Learning card (not New)
  const learnBefore = (await counts(page)).learning;
  await page.evaluate(() => { location.hash = "#/"; });
  await page.locator('section[data-row="continue"]').waitFor();
  await page.locator('section[data-row="continue"] .title-hit').first().click();
  await page.locator("article.article").waitFor();
  await page.locator("article.article .word").first().waitFor();
  const wordCount = await page.locator("article.article .word").count();
  const SAMPLE = ["朋友","学校","老师","今天","喜欢","工作","医院","电脑","手机","银行","水果","电话","昨天","谢谢","你好"];
  const pick = await page.locator("article.article .word").evaluateAll((els, sample) => {
    const start = Math.floor(els.length * 0.6);
    for (let i = start; i < els.length; i++) { const t = els[i].textContent.trim(); if (t && !sample.includes(t) && !/unknown|shaky|known/.test(els[i].className)) return i; }
    return -1;
  }, SAMPLE);
  assert.ok(pick >= 0 && wordCount > 0, "found an unmarked word to tap");
  const target = page.locator("article.article .word").nth(pick);
  const surface = (await target.innerText()).trim();
  await target.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await target.evaluate((el) => el.click());
  await page.getByRole("button", { name: /Don.t know/ }).first().click();
  await page.waitForTimeout(400);
  const marked = await idbWord(page, surface);
  assert.ok(marked, "word saved after the mark: " + surface);
  assert.notEqual(marked.phase, "new", "a Don't know mark is a Learning card, not New: " + JSON.stringify(marked));
  assert.ok(marked.dueAt != null && marked.stability > 0 && marked.introducedAt == null);
  await goReview(page);
  const c2 = await counts(page);
  assert.equal(c2.fresh, 2, "New count unchanged by the reading mark");
  assert.ok(c2.learning >= learnBefore, "marked word is in Learning: " + JSON.stringify({ learnBefore, c2 }));
  await page.screenshot({ path: shots + "/13-review-after-reading-mark-mobile.png", fullPage: true });
  log("reading mark ok: " + surface + " -> " + marked.phase + ", New stays " + c2.fresh);
  await mobile.close();

  // ---------- desktop: key hints visible ----------
  const desktop = await browser.newContext({ viewport: { width: 1100, height: 800 } });
  const dp = await open(desktop);
  await goReview(dp);
  await dp.getByTestId("fsrs-migration").waitFor();
  await dp.locator(".review-keys-hint").waitFor();
  await dp.keyboard.press("Space");
  await dp.locator(".grade-row .grade-key").first().waitFor();
  const keys = await dp.locator(".grade-row .grade-key").allInnerTexts();
  assert.deepEqual(keys, ["1", "2", "3", "4"]);
  await dp.screenshot({ path: shots + "/14-review-keys-desktop.png" });
  log("desktop key hints ok");
  await desktop.close();

  assert.deepEqual(errors, [], "no page errors: " + errors.join("\n"));
  log("ALL REVIEW CHECKS PASSED");
} catch (e) {
  console.error("FAILED:", e);
  process.exitCode = 1;
} finally {
  await browser.close();
}
