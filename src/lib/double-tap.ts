/**
 * Touch double-tap and tap-to-text mapping. Adapted (read-only reference, nothing shared or edited)
 * from the Alexandrea's Library reader's js/tap-utils.js, where a double-tap sets the read-aloud
 * start point.
 *
 * Why not just 'dblclick': phones do not reliably send it, and a double-tap can zoom or select a word
 * instead. So two quick, short, near-still single-finger taps are detected from touch events and the
 * second touch is cancelled (no zoom, no selection, no click). A mouse still uses 'dblclick'.
 */

export type Box = { left: number; top: number; right: number; bottom: number };

/**
 * Index of the box nearest to (x, y), or -1. A point inside a box has distance 0; equal distances
 * go to the earlier box (reading order). A line of text is a wide, short box, so the vertical gap
 * weighs more: the tap picks the line it is on, not a word on another line that is near sideways.
 */
export function nearestBox(boxes: Box[], x: number, y: number): number {
  let best = -1;
  let bestD = Infinity;
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    const dx = x < b.left ? b.left - x : x > b.right ? x - b.right : 0;
    const dy = y < b.top ? b.top - y : y > b.bottom ? y - b.bottom : 0;
    const d = dx * dx + dy * dy * 4;
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  return best;
}

export type DoubleTapOptions = { maxGap?: number; maxHold?: number; maxMove?: number; maxDist?: number };

/** Feed it touch events; end() returns true when this touch completes a double-tap. */
export function createDoubleTap({ maxGap = 350, maxHold = 300, maxMove = 12, maxDist = 40 }: DoubleTapOptions = {}) {
  let down: { t: number; x: number; y: number } | null = null;
  let last: { t: number; x: number; y: number } | null = null;
  return {
    start(t: number, x: number, y: number, touches = 1) {
      down = touches === 1 ? { t, x, y } : null;
      if (touches > 1) last = null;
    },
    end(t: number, x: number, y: number): boolean {
      const d = down;
      down = null;
      if (!d) return false;
      const tap = t - d.t <= maxHold && Math.hypot(x - d.x, y - d.y) <= maxMove;
      if (!tap) {
        last = null;
        return false;
      }
      if (last && t - last.t <= maxGap && Math.hypot(x - last.x, y - last.y) <= maxDist) {
        last = null;
        return true;
      }
      last = { t, x, y };
      return false;
    },
    cancel() {
      down = null;
      last = null;
    },
  };
}

/**
 * Wire a double-tap (touch) and a double-click (mouse) on `target`. onDouble runs once per gesture
 * with the page-client point. Returns a cleanup function.
 */
export function attachDoubleTap(
  target: HTMLElement,
  onDouble: (point: { clientX: number; clientY: number }) => void,
  now: () => number = () => Date.now(),
): () => void {
  const det = createDoubleTap();
  let handledAt = -1e9;
  const start = (e: TouchEvent) => det.start(now(), e.touches[0]?.clientX ?? 0, e.touches[0]?.clientY ?? 0, e.touches.length);
  const cancel = () => det.cancel();
  const end = (e: TouchEvent) => {
    const t = e.changedTouches[0];
    if (!t || e.touches.length) return;
    if (!det.end(now(), t.clientX, t.clientY)) return;
    if (e.cancelable) e.preventDefault();
    handledAt = now();
    onDouble({ clientX: t.clientX, clientY: t.clientY });
  };
  const dbl = (e: MouseEvent) => {
    // A touch double-tap we already handled can still be followed by a dblclick.
    if (now() - handledAt < 600) return;
    onDouble({ clientX: e.clientX, clientY: e.clientY });
  };
  target.addEventListener("touchstart", start, { passive: true });
  target.addEventListener("touchmove", cancel, { passive: true });
  target.addEventListener("touchcancel", cancel, { passive: true });
  target.addEventListener("touchend", end, { passive: false });
  target.addEventListener("dblclick", dbl);
  return () => {
    target.removeEventListener("touchstart", start);
    target.removeEventListener("touchmove", cancel);
    target.removeEventListener("touchcancel", cancel);
    target.removeEventListener("touchend", end);
    target.removeEventListener("dblclick", dbl);
  };
}
