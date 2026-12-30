import { describe, expect, it } from "vitest";
import { placePopover } from "./popover";

const size = { width: 300, height: 160 };
const viewport = { width: 412, height: 915 };
const word = (left: number, top: number) => ({ left, top, right: left + 30, bottom: top + 40, width: 30, height: 40 });

describe("word card placement", () => {
  it("sits just below a word with room", () => {
    const p = placePopover({ anchor: word(190, 300), size, viewport, topInset: 120 });
    expect(p).toMatchObject({ above: false, top: 348 });
    expect(p.left).toBe(Math.round(205 - 150));
  });

  it("flips above a word near the bottom", () => {
    const p = placePopover({ anchor: word(190, 820), size, viewport, topInset: 120 });
    expect(p.above).toBe(true);
    expect(p.top + size.height).toBeLessThanOrEqual(820);
  });

  it("shifts inside the screen at the left and right edges, arrow still on the word", () => {
    const right = placePopover({ anchor: word(380, 300), size, viewport });
    expect(right.left + size.width).toBeLessThanOrEqual(viewport.width - 8);
    expect(right.left + right.arrowX).toBeGreaterThan(380);
    const left = placePopover({ anchor: word(2, 300), size, viewport });
    expect(left.left).toBe(8);
  });

  it("never goes under the sticky header, and adds the page scroll", () => {
    const p = placePopover({ anchor: word(190, 140), size: { width: 300, height: 700 }, viewport, topInset: 120, scroll: { x: 0, y: 2000 } });
    expect(p.top - 2000).toBeGreaterThanOrEqual(128);
    expect(p.top - 2000 + 700).toBeLessThanOrEqual(viewport.height - 8 + 1);
  });
});
