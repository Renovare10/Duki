/** Where the word card goes, in page coordinates (position: absolute on the document). */
export type PopoverPlacement = {
  top: number;
  left: number;
  /** Card is above the word (its arrow points down). */
  above: boolean;
  /** Arrow position from the card's left edge, so it still points at the word after a shift. */
  arrowX: number;
};

type Rect = { top: number; bottom: number; left: number; right: number; width: number; height: number };

const EDGE = 8;
const GAP = 8;

/**
 * Below the word if it fits, else above; if neither fits, the side with more room, clamped.
 * Never under the sticky reader header (topInset) and never past the screen's sides.
 */
export function placePopover(input: {
  anchor: Rect;
  size: { width: number; height: number };
  viewport: { width: number; height: number };
  topInset?: number;
  scroll?: { x: number; y: number };
}): PopoverPlacement {
  const { anchor: r, size, viewport } = input;
  const scroll = input.scroll ?? { x: 0, y: 0 };
  const topLimit = Math.max(EDGE, (input.topInset ?? 0) + EDGE);
  const bottomLimit = viewport.height - EDGE;
  const belowTop = r.bottom + GAP;
  const aboveTop = r.top - GAP - size.height;
  let above = false;
  let top: number;
  if (belowTop + size.height <= bottomLimit) top = belowTop;
  else if (aboveTop >= topLimit) {
    top = aboveTop;
    above = true;
  } else if (r.top - topLimit > bottomLimit - r.bottom) {
    top = Math.max(topLimit, aboveTop);
    above = true;
  } else {
    top = Math.max(topLimit, Math.min(belowTop, bottomLimit - size.height));
  }
  const center = r.left + r.width / 2;
  const maxLeft = Math.max(EDGE, viewport.width - EDGE - size.width);
  const left = Math.min(Math.max(EDGE, center - size.width / 2), maxLeft);
  const arrowX = Math.min(Math.max(14, center - left), Math.max(14, size.width - 14));
  return { top: Math.round(top + scroll.y), left: Math.round(left + scroll.x), above, arrowX: Math.round(arrowX) };
}
