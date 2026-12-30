import type { ReviewGrade, WordRecord, WordStatus } from "../types";
import { formatDelay } from "./sm2";
import { fsrsReadingTap, fsrsReviewGrade, previewFsrs } from "./fsrs";
import { applyReadingTap, applyReviewGrade } from "./word";

/**
 * Which scheduler is live. FSRS is on by default (Chad approved shipping it, Dec 29 2026).
 * A build made with VITE_DUKI_FSRS=off goes back to the SM-2 path as a kill switch; cards keep
 * their legacy SM-2 fields in step with FSRS, so that build keeps working on migrated cards.
 */
export function fsrsEnabled(env: Record<string, unknown> | undefined = import.meta.env as Record<string, unknown> | undefined): boolean {
  return env?.VITE_DUKI_FSRS !== "off";
}

/** A reader tap (Don't know / Barely / Known). Under FSRS it also enters the review schedule. */
export function readingTap(
  prev: WordRecord | undefined,
  hanzi: string,
  status: WordStatus,
  now: number,
  fsrs = fsrsEnabled(),
): { word: WordRecord; applied: ReviewGrade | null } {
  if (!fsrs) return { word: applyReadingTap(prev, hanzi, status, now), applied: null };
  return fsrsReadingTap(prev, hanzi, status, now);
}

/** A review-screen grade. */
export function reviewGrade(prev: WordRecord, grade: ReviewGrade, now: number, fsrs = fsrsEnabled()): WordRecord {
  return fsrs ? fsrsReviewGrade(prev, grade, now) : applyReviewGrade(prev, grade, now);
}

/** "10m" / "3d" labels for the four grade buttons. */
export function gradeLabels(word: WordRecord, now: number, fsrs = fsrsEnabled()): Record<ReviewGrade, string> {
  const out = {} as Record<ReviewGrade, string>;
  if (fsrs) {
    const all = previewFsrs(word, now);
    for (const g of ["again", "hard", "good", "easy"] as const) {
      const n = all[g];
      out[g] = formatDelay(now, n.dueAt, n.intervalDays, n.phase);
    }
    return out;
  }
  for (const g of ["again", "hard", "good", "easy"] as const) {
    const n = applyReviewGrade(word, g, now);
    out[g] = formatDelay(now, n.dueAt, n.intervalDays, n.phase);
  }
  return out;
}
