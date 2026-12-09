import type { ReviewGrade } from "../types";

/** Anki-style review keys: Space/Enter show the answer, 1-4 grade it, U or Ctrl/Cmd+Z undoes the last grade. */
export type ReviewKeyAction = { type: "reveal" } | { type: "grade"; grade: ReviewGrade } | { type: "undo" };

export type KeyLike = {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
  shiftKey?: boolean;
  repeat?: boolean;
  target?: unknown;
};

export const GRADE_KEYS: Record<string, ReviewGrade> = { "1": "again", "2": "hard", "3": "good", "4": "easy" };
export const KEY_OF_GRADE: Record<ReviewGrade, string> = { again: "1", hard: "2", good: "3", easy: "4" };

/** True while typing somewhere (input, textarea, select, contenteditable): shortcuts stay out of the way. */
export function isTypingTarget(target: KeyLike["target"]): boolean {
  if (!target || typeof target !== "object") return false;
  const t = target as { tagName?: string; isContentEditable?: boolean };
  const tag = (t.tagName || "").toUpperCase();
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || t.isContentEditable === true;
}

export function reviewKeyAction(
  e: KeyLike,
  state: { hasCard: boolean; flipped: boolean; canUndo: boolean },
): ReviewKeyAction | null {
  if (isTypingTarget(e.target) || e.altKey) return null;
  const key = e.key;
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && key.toLowerCase() === "z") {
    return state.canUndo ? { type: "undo" } : null;
  }
  if (e.ctrlKey || e.metaKey) return null;
  if (e.repeat) return null;
  if (key === "u" || key === "U") return state.canUndo ? { type: "undo" } : null;
  if (!state.hasCard) return null;
  if (!state.flipped) {
    return key === " " || key === "Spacebar" || key === "Enter" ? { type: "reveal" } : null;
  }
  const grade = GRADE_KEYS[key];
  if (grade) return { type: "grade", grade };
  // As in Anki, Space / Enter on an answered card means Good.
  if (key === " " || key === "Spacebar" || key === "Enter") return { type: "grade", grade: "good" };
  return null;
}
