import { useLayoutEffect, useState, type RefObject } from "react";
import { mergeLineRects, type LineRect, type TrackerStyle } from "../lib/tracker";

type Props = {
  /** The article the marked words live in (positioned, so boxes are measured against it). */
  container: RefObject<HTMLElement | null>;
  style: TrackerStyle;
  /** The marked range, as token indices (null: nothing to draw). */
  range: { from: number; to: number } | null;
  /** Anything that changes the layout of the text: font size, width, theme, script. */
  layoutKey: string;
  /** Variant C: label the point the reader set with a double-tap. */
  pointFlag?: boolean;
};

/**
 * Draws the reading tracker behind the text (fill) and in the margin (bar), from where the marked
 * words really are, so it follows wrapped lines. The words themselves stay untouched.
 */
export function TrackerOverlay({ container, style, range, layoutKey, pointFlag = false }: Props) {
  const [lines, setLines] = useState<LineRect[]>([]);

  useLayoutEffect(() => {
    const root = container.current;
    if (!root || !range || style === "classic") {
      setLines([]);
      return;
    }
    const measure = () => {
      const base = root.getBoundingClientRect();
      const rects: LineRect[] = [];
      root.querySelectorAll<HTMLElement>(".speaking").forEach((el) => {
        for (const r of Array.from(el.getClientRects())) {
          rects.push({ left: r.left - base.left, right: r.right - base.left, top: r.top - base.top, bottom: r.bottom - base.top });
        }
      });
      setLines(mergeLineRects(rects));
    };
    measure();
    window.addEventListener("resize", measure);
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    ro?.observe(root);
    return () => {
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, [container, style, range, layoutKey]);

  if (!lines.length || style === "classic") return null;
  const first = lines[0];
  const last = lines[lines.length - 1];
  return (
    <div className={`tracker-layer tracker-v-${style}`} aria-hidden="true" data-tracker-lines={lines.length}>
      {lines.map((l, i) => (
        <i
          key={i}
          className="tracker-fill"
          style={{ left: l.left - 4, top: l.top, width: l.right - l.left + 8, height: l.bottom - l.top }}
        />
      ))}
      {style === "bar" ? (
        <i className="tracker-bar" style={{ top: first.top, height: last.bottom - first.top }} />
      ) : null}
      {style === "tap" && pointFlag ? (
        <b className="tracker-flag" style={{ left: first.left, top: Math.max(0, first.top - 14) }}>
          reading point
        </b>
      ) : null}
    </div>
  );
}
