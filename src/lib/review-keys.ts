import type { ReviewGrade } from "../types";

/**
 * Anki-style review keys.
 * Hidden answer: Space or Enter reveals it.
 * Shown answer: 1 Again, 2 Hard, 3 Good, 4 Easy; Space or Enter is Good.
 */

export type ReviewKeyAction = { type: "reveal" } | { type: "grade"; grade: ReviewGrade };

export type ReviewKeyState = {
  /** A card is on screen (not the "done for now" empty state). */
  hasCard: boolean;
  /** The answer side is visible. */
  flipped: boolean;
};

export type ReviewKeyEvent = {
  key: string;
  ctrlKey?: boolean;
  altKey?: boolean;
  metaKey?: boolean;
  repeat?: boolean;
  /** True while an IME (for example a Chinese keyboard) is composing. */
  isComposing?: boolean;
  /** 229 is the IME "processing" key some browsers send without isComposing. */
  keyCode?: number;
  target?: unknown;
  preventDefault?: () => void;
};

export const GRADE_KEYS: Record<string, ReviewGrade> = {
  "1": "again",
  "2": "hard",
  "3": "good",
  "4": "easy",
};

export const KEY_OF_GRADE: Record<ReviewGrade, string> = {
  again: "1",
  hard: "2",
  good: "3",
  easy: "4",
};

const REVEAL_KEYS = new Set([" ", "Spacebar", "Enter"]);

type TypingNode = {
  tagName?: string;
  isContentEditable?: boolean;
  parentElement?: unknown;
};

/** True when focus is in a text field, so a key should type instead of grading. */
export function isTypingTarget(target: unknown): boolean {
  const seen = new Set<unknown>();
  let node = target as TypingNode | null;
  while (node && typeof node === "object" && !seen.has(node)) {
    seen.add(node);
    const tag = (node.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA") return true;
    if (node.isContentEditable === true) return true;
    node = (node.parentElement ?? null) as TypingNode | null;
  }
  return false;
}

export function reviewKeyAction(event: ReviewKeyEvent, state: ReviewKeyState): ReviewKeyAction | null {
  // A composing IME must not reveal or rate: Enter confirms a character, and
  // digits can pick a candidate. keyCode 229 is that same composition on browsers
  // that leave isComposing false for the process key.
  if (event.isComposing || event.keyCode === 229) return null;
  if (event.ctrlKey || event.altKey || event.metaKey) return null;
  // Ignore auto-repeat so holding Space does not reveal and then immediately grade.
  if (event.repeat) return null;
  if (isTypingTarget(event.target)) return null;
  if (!state.hasCard) return null;
  const key = event.key;
  if (!state.flipped) {
    return REVEAL_KEYS.has(key) ? { type: "reveal" } : null;
  }
  const grade = GRADE_KEYS[key];
  if (grade) return { type: "grade", grade };
  if (REVEAL_KEYS.has(key)) return { type: "grade", grade: "good" };
  return null;
}

export type ReviewKeyTarget = {
  addEventListener(type: "keydown", listener: (event: ReviewKeyEvent) => void): void;
  removeEventListener(type: "keydown", listener: (event: ReviewKeyEvent) => void): void;
};

/**
 * Listen for review shortcuts until the returned function runs.
 * Call that function when leaving the review page so a later visit does not
 * stack a second listener.
 */
export function attachReviewKeys(
  target: ReviewKeyTarget,
  read: () => ReviewKeyState,
  act: (action: ReviewKeyAction) => void,
): () => void {
  const onKey = (event: ReviewKeyEvent) => {
    const action = reviewKeyAction(event, read());
    if (!action) return;
    event.preventDefault?.();
    act(action);
  };
  target.addEventListener("keydown", onKey);
  return () => target.removeEventListener("keydown", onKey);
}
