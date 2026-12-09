import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  TRACKER_COLORS,
  TRACKER_KEY,
  TRACKER_STYLES,
  allowsDoubleTap,
  chunkAt,
  isTrackerStyle,
  mergeLineRects,
  readTrackerStyle,
  tokenOffset,
  usesOverlay,
  writeTrackerStyle,
} from "./tracker";
import { attachDoubleTap, createDoubleTap, nearestBox } from "./double-tap";

const mem = (init: Record<string, string> = {}) => {
  const m = new Map(Object.entries(init));
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
};

describe("tracker variant selection", () => {
  it("lists the original plus three variants", () => {
    expect(TRACKER_STYLES.map((s) => s.id)).toEqual(["classic", "highlight", "bar", "tap"]);
  });

  it("production always uses the original, even with a saved choice", () => {
    expect(readTrackerStyle(mem(), false)).toBe("classic");
    expect(readTrackerStyle(mem({ [TRACKER_KEY]: "bar" }), false)).toBe("classic");
  });

  it("the preview defaults to A and remembers the pick", () => {
    expect(readTrackerStyle(mem(), true)).toBe("highlight");
    const s = mem();
    writeTrackerStyle(s, "bar");
    expect(readTrackerStyle(s, true)).toBe("bar");
    writeTrackerStyle(s, "tap");
    expect(readTrackerStyle(s, true)).toBe("tap");
  });

  it("ignores a junk saved value", () => {
    expect(isTrackerStyle("nope")).toBe(false);
    expect(readTrackerStyle(mem({ [TRACKER_KEY]: "nope" }), true)).toBe("highlight");
  });

  it("only variant C takes double-taps; every variant but the original draws an overlay", () => {
    expect(TRACKER_STYLES.filter((s) => allowsDoubleTap(s.id)).map((s) => s.id)).toEqual(["tap"]);
    expect(TRACKER_STYLES.filter((s) => usesOverlay(s.id)).map((s) => s.id)).toEqual(["highlight", "bar", "tap"]);
  });
});

describe("tracker geometry helpers", () => {
  it("merges per-word boxes into one box per line", () => {
    const lines = mergeLineRects([
      { left: 10, right: 40, top: 0, bottom: 20 },
      { left: 42, right: 80, top: 1, bottom: 21 },
      { left: 5, right: 30, top: 40, bottom: 60 },
      { left: 0, right: 0, top: 0, bottom: 10 },
    ]);
    expect(lines).toEqual([
      { left: 10, right: 80, top: 0, bottom: 21 },
      { left: 5, right: 30, top: 40, bottom: 60 },
    ]);
  });

  it("finds a token's character offset and the sentence holding it", () => {
    const tokens = [{ text: "我" }, { text: "们" }, { text: "，" }, { text: "好" }, { text: "。" }];
    expect(tokenOffset(tokens, 0)).toBe(0);
    expect(tokenOffset(tokens, 3)).toBe(3);
    const chunks = [{ start: 0, end: 3 }, { start: 3, end: 5 }];
    expect(chunkAt(chunks, 0)).toBe(0);
    expect(chunkAt(chunks, 2)).toBe(0);
    expect(chunkAt(chunks, 3)).toBe(1);
    expect(chunkAt(chunks, 99)).toBe(1);
    expect(chunkAt([], 0)).toBe(-1);
  });
});

describe("double-tap to set the reading point (adapted from the library reader)", () => {
  it("two quick short taps near each other make a double-tap", () => {
    const d = createDoubleTap();
    d.start(0, 100, 100);
    expect(d.end(80, 101, 100)).toBe(false);
    d.start(200, 104, 102);
    expect(d.end(280, 104, 102)).toBe(true);
  });

  it("a slow second tap, a drag, a far tap or two fingers is not one", () => {
    const d = createDoubleTap();
    d.start(0, 0, 0);
    d.end(50, 0, 0);
    d.start(900, 0, 0);
    expect(d.end(950, 0, 0)).toBe(false);
    d.start(1000, 0, 0);
    expect(d.end(1500, 0, 0)).toBe(false); // held too long
    d.start(2000, 0, 0);
    expect(d.end(2050, 80, 80)).toBe(false); // dragged
    d.start(3000, 0, 0);
    d.end(3040, 0, 0);
    d.start(3100, 200, 0);
    expect(d.end(3140, 200, 0)).toBe(false); // too far from the first
    d.start(4000, 0, 0);
    d.end(4040, 0, 0);
    d.start(4100, 0, 0, 2);
    expect(d.end(4140, 0, 0)).toBe(false); // pinch
  });

  it("picks the word nearest the tap, preferring the same line", () => {
    const boxes = [
      { left: 0, right: 50, top: 0, bottom: 30 },
      { left: 60, right: 110, top: 0, bottom: 30 },
      { left: 0, right: 50, top: 60, bottom: 90 },
    ];
    expect(nearestBox(boxes, 20, 10)).toBe(0);
    expect(nearestBox(boxes, 200, 10)).toBe(1); // margin to the right of line one
    expect(nearestBox(boxes, 20, 70)).toBe(2);
    expect(nearestBox([], 1, 1)).toBe(-1);
  });

  it("wires touch events and cleans up", () => {
    const handlers = new Map<string, (e: unknown) => void>();
    const target = {
      addEventListener: (type: string, fn: (e: unknown) => void) => void handlers.set(type, fn),
      removeEventListener: (type: string) => void handlers.delete(type),
    } as unknown as HTMLElement;
    let t = 0;
    const hits: { clientX: number; clientY: number }[] = [];
    const off = attachDoubleTap(target, (p) => hits.push(p), () => t);
    const touch = (x: number, y: number) => ({ clientX: x, clientY: y });
    const tap = (at: number) => {
      t = at;
      handlers.get("touchstart")!({ touches: [touch(50, 60)] });
      t = at + 40;
      handlers.get("touchend")!({ changedTouches: [touch(50, 60)], touches: [], cancelable: true, preventDefault() {} });
    };
    tap(0);
    expect(hits).toEqual([]);
    tap(150);
    expect(hits).toEqual([{ clientX: 50, clientY: 60 }]);
    // the dblclick that can follow a touch double-tap is ignored
    t = 300;
    handlers.get("dblclick")!({ clientX: 50, clientY: 60 });
    expect(hits.length).toBe(1);
    // a mouse double-click on its own still works
    t = 5000;
    handlers.get("dblclick")!({ clientX: 7, clientY: 8 });
    expect(hits.length).toBe(2);
    off();
    expect(handlers.size).toBe(0);
  });
});

/** WCAG 2.x relative luminance and contrast ratio. */
function lum(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
function blend(top: string, alpha: number, under: string): string {
  const ch = [1, 3, 5].map((i) => Math.round(parseInt(top.slice(i, i + 2), 16) * alpha + parseInt(under.slice(i, i + 2), 16) * (1 - alpha)));
  return "#" + ch.map((v) => v.toString(16).padStart(2, "0")).join("");
}

describe("tracker colours are clearly visible in both themes", () => {
  const css = readFileSync("src/index.css", "utf8");
  const themes = [
    ["paper", TRACKER_COLORS.paper],
    ["night", TRACKER_COLORS.night],
  ] as const;

  it.each(themes)("%s: text stays readable on the highlight (4.5:1 or better)", (_name, c) => {
    const under = blend(c.fill, c.fillAlpha, c.page);
    expect(contrast(c.ink, under)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(themes)("%s: the bar/underline colour stands out from the page (3:1 or better)", (_name, c) => {
    expect(contrast(c.bar, c.page)).toBeGreaterThanOrEqual(3);
  });

  it.each(themes)("%s: the fill is visibly different from the page", (_name, c) => {
    expect(contrast(blend(c.fill, c.fillAlpha, c.page), c.page)).toBeGreaterThanOrEqual(1.25);
  });

  it("index.css uses exactly these colours", () => {
    const rgba = (hex: string, a: number) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    };
    for (const [name, c] of themes) {
      const block = name === "paper" ? css.slice(css.indexOf("--trk-fill:")) : css.slice(css.indexOf('[data-theme="night"] {\n  --trk-fill'));
      expect(block).toContain(rgba(c.fill, c.fillAlpha));
      expect(block).toContain(`--trk-bar: ${c.bar};`);
    }
  });
});
