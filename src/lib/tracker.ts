/**
 * Reading tracker (the mark that follows the sentence being read aloud).
 * TEST experiment: a picker in the reader offers the variants below on the preview build.
 * Production keeps the original green underline ("classic") and shows no picker.
 */
export type TrackerStyle = "classic" | "highlight" | "bar" | "tap";

export const TRACKER_STYLES: { id: TrackerStyle; label: string; hint: string }[] = [
  { id: "classic", label: "Original green underline", hint: "What shipped before" },
  { id: "highlight", label: "A · Sentence highlight", hint: "Warm fill on the current sentence" },
  { id: "bar", label: "B · Margin bar", hint: "Bar in the left margin beside the sentence" },
  { id: "tap", label: "C · Double-tap to set point", hint: "Highlight; double-tap a word to start there" },
];

export const TRACKER_KEY = "duki.tracker";

export function isTrackerStyle(value: unknown): value is TrackerStyle {
  return value === "classic" || value === "highlight" || value === "bar" || value === "tap";
}

/** The saved choice. Without one: A on the TEST preview, the original everywhere else. */
export function readTrackerStyle(
  storage: Pick<Storage, "getItem"> | null | undefined,
  preview: boolean,
): TrackerStyle {
  let saved: string | null = null;
  try {
    saved = storage?.getItem(TRACKER_KEY) ?? null;
  } catch {
    saved = null;
  }
  if (preview && isTrackerStyle(saved)) return saved;
  return preview ? "highlight" : "classic";
}

export function writeTrackerStyle(storage: Pick<Storage, "setItem"> | null | undefined, style: TrackerStyle): void {
  try {
    storage?.setItem(TRACKER_KEY, style);
  } catch {
    /* session only */
  }
}

/** Only the overlay variants draw their own shapes; the original keeps the CSS underline. */
export function usesOverlay(style: TrackerStyle): boolean {
  return style !== "classic";
}

export function allowsDoubleTap(style: TrackerStyle): boolean {
  return style === "tap";
}

/**
 * Colours the tracker draws with. index.css repeats these values (a test keeps the two in sync and
 * checks their contrast). Fill is translucent over the page; the bar is solid.
 */
export const TRACKER_COLORS = {
  paper: { page: "#f4eadc", ink: "#1b1410", fill: "#ffa726", fillAlpha: 0.75, bar: "#b3361c" },
  night: { page: "#1c1612", ink: "#ead9c4", fill: "#e0a526", fillAlpha: 0.32, bar: "#ffb454" },
} as const;

/** Merge per-word line boxes into one box per text line (boxes whose vertical centres are within tol). */
export type LineRect = { left: number; top: number; right: number; bottom: number };

export function mergeLineRects(rects: LineRect[], tol = 6): LineRect[] {
  const lines: LineRect[] = [];
  for (const r of [...rects].sort((a, b) => a.top - b.top || a.left - b.left)) {
    if (r.right - r.left <= 0 || r.bottom - r.top <= 0) continue;
    const mid = (r.top + r.bottom) / 2;
    const line = lines.find((l) => Math.abs((l.top + l.bottom) / 2 - mid) <= tol);
    if (line) {
      line.left = Math.min(line.left, r.left);
      line.right = Math.max(line.right, r.right);
      line.top = Math.min(line.top, r.top);
      line.bottom = Math.max(line.bottom, r.bottom);
    } else {
      lines.push({ ...r });
    }
  }
  return lines;
}

/** Character offset of token `index` in the concatenated token texts (tokens are consecutive). */
export function tokenOffset(tokens: { text: string }[], index: number): number {
  let pos = 0;
  for (let i = 0; i < index && i < tokens.length; i++) pos += tokens[i].text.length;
  return pos;
}

/** Which speech piece holds this character offset (the last one when past the end). */
export function chunkAt(chunks: { start: number; end: number }[], offset: number): number {
  if (chunks.length === 0) return -1;
  const at = chunks.findIndex((c) => offset < c.end);
  return at < 0 ? chunks.length - 1 : at;
}
