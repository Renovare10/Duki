import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { chromium, devices, type Browser, type Page } from "playwright";
import { createServer, type ViteDevServer } from "vite";

/**
 * Chad, Dec 29 2026: word help sits next to the tapped word, always fully on screen, instead of a
 * bottom sheet (replaces the Nov 25 "swipe the sheet away at the end" test: there is no sheet).
 * Real touch input on an iPhone 13 profile, against the real App.
 */
describe("Reader word card next to the tapped word", () => {
  let server: ViteDevServer;
  let browser: Browser;
  let base: string;

  beforeAll(async () => {
    server = await createServer({
      server: { host: "127.0.0.1", port: 0, strictPort: false, open: false },
      define: { "import.meta.env.VITE_DUKI_CLOUD_SYNC": JSON.stringify("off") },
    });
    await server.listen();
    base = server.resolvedUrls!.local[0];
    browser = await chromium.launch({
      headless: true,
      ...(process.env.DUKI_CHROME ? { executablePath: process.env.DUKI_CHROME }
        : existsSync(chromium.executablePath()) ? {}
        : existsSync("/opt/google/chrome/chrome") ? { channel: "chrome" } : {}),
    });
  }, 60_000);

  afterAll(async () => {
    await browser?.close();
    await server?.close();
  });

  async function open(): Promise<{ page: Page; close: () => Promise<void>; errors: string[] }> {
    const context = await browser.newContext({ ...devices["iPhone 13"] });
    await context.route("**/*", (route) =>
      new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort());
    const page = await context.newPage();
    page.setDefaultTimeout(15_000);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(`${base}#/read/lib-p13-10-poetry`);
    await page.locator(".article .word").first().waitFor();
    await page.waitForTimeout(300);
    return { page, close: () => context.close(), errors };
  }

  /** Tap a visible, hittable word: the first, the last, or the right-most on screen. */
  async function tapWord(page: Page, pick: "first" | "last" | "right") {
    const box = await page.evaluate((pick) => {
      const hittable = [...document.querySelectorAll<HTMLElement>(".article .word")].filter((w) => {
        const r = w.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return false;
        return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === w;
      });
      const w = pick === "first" ? hittable[0] : pick === "last" ? hittable.at(-1)!
        : hittable.reduce((a, b) => (b.getBoundingClientRect().right > a.getBoundingClientRect().right ? b : a));
      const r = w.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, top: r.top, bottom: r.bottom };
    }, pick);
    await page.touchscreen.tap(box.x, box.y);
    await page.waitForTimeout(250);
    return box;
  }

  const card = (page: Page) => page.evaluate(() => {
    const el = document.querySelector<HTMLElement>(".word-pop");
    if (!el || getComputedStyle(el).visibility === "hidden") return null;
    const r = el.getBoundingClientRect();
    return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, vw: innerWidth, vh: innerHeight };
  });

  it("opens beside the word, stays on screen at the edges, marks, and closes on an outside tap", async () => {
    const { page, close, errors } = await open();
    try {
      const w = await tapWord(page, "first");
      let c = await card(page);
      expect(c).not.toBeNull();
      // Right under (or just above) the word, not docked at the bottom of the screen.
      expect(Math.min(Math.abs(c!.top - w.bottom), Math.abs(w.top - c!.bottom))).toBeLessThan(24);

      // Near the bottom: flips above; at the right edge: shifted inside.
      await page.evaluate(() => window.scrollBy(0, 200));
      const low = await tapWord(page, "last");
      c = await card(page);
      expect(c!.bottom).toBeLessThanOrEqual(c!.vh);
      expect(c!.top).toBeGreaterThanOrEqual(0);
      expect(c!.bottom).toBeLessThanOrEqual(low.top + 1);
      await tapWord(page, "right");
      c = await card(page);
      expect(c!.right).toBeLessThanOrEqual(c!.vw);
      expect(c!.left).toBeGreaterThanOrEqual(0);

      // Marking still works from the card.
      await page.locator(".word-pop .status-btn.shaky").tap();
      expect(await page.locator(".word-pop .status-btn.active").getAttribute("class")).toContain("shaky");

      // A tap on the page (not a word) closes it.
      await page.touchscreen.tap(5, Math.round(c!.vh / 2));
      await page.waitForTimeout(200);
      expect(await card(page)).toBeNull();
      expect(errors).toEqual([]);
    } finally {
      await close();
    }
  }, 60_000);
});
