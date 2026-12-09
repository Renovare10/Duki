import { describe, expect, it } from "vitest";
import { reviewKeyAction, isTypingTarget } from "./review-keys";

const hidden = { hasCard: true, flipped: false, canUndo: true };
const shown = { hasCard: true, flipped: true, canUndo: true };

describe("review keyboard shortcuts", () => {
  it("Space and Enter show the answer", () => {
    expect(reviewKeyAction({ key: " " }, hidden)).toEqual({ type: "reveal" });
    expect(reviewKeyAction({ key: "Enter" }, hidden)).toEqual({ type: "reveal" });
  });

  it("1-4 grade Again, Hard, Good, Easy once the answer is shown", () => {
    expect(reviewKeyAction({ key: "1" }, shown)).toEqual({ type: "grade", grade: "again" });
    expect(reviewKeyAction({ key: "2" }, shown)).toEqual({ type: "grade", grade: "hard" });
    expect(reviewKeyAction({ key: "3" }, shown)).toEqual({ type: "grade", grade: "good" });
    expect(reviewKeyAction({ key: "4" }, shown)).toEqual({ type: "grade", grade: "easy" });
  });

  it("grades do nothing before the answer is shown; Space/Enter after it mean Good (as in Anki)", () => {
    expect(reviewKeyAction({ key: "1" }, hidden)).toBeNull();
    expect(reviewKeyAction({ key: " " }, shown)).toEqual({ type: "grade", grade: "good" });
  });

  it("U and Ctrl/Cmd+Z undo, only when there is something to undo", () => {
    expect(reviewKeyAction({ key: "u" }, shown)).toEqual({ type: "undo" });
    expect(reviewKeyAction({ key: "z", ctrlKey: true }, hidden)).toEqual({ type: "undo" });
    expect(reviewKeyAction({ key: "z", metaKey: true }, hidden)).toEqual({ type: "undo" });
    expect(reviewKeyAction({ key: "u" }, { ...shown, canUndo: false })).toBeNull();
    expect(reviewKeyAction({ key: "u" }, { hasCard: false, flipped: false, canUndo: true })).toEqual({ type: "undo" });
  });

  it("ignores keys while typing, held keys, and other modifier combos", () => {
    for (const tagName of ["INPUT", "textarea", "SELECT"]) {
      expect(reviewKeyAction({ key: "1", target: { tagName } }, shown)).toBeNull();
      expect(isTypingTarget({ tagName })).toBe(true);
    }
    expect(reviewKeyAction({ key: "1", target: { tagName: "DIV", isContentEditable: true } }, shown)).toBeNull();
    expect(reviewKeyAction({ key: "1", target: { tagName: "BUTTON" } }, shown)).toEqual({ type: "grade", grade: "again" });
    expect(reviewKeyAction({ key: "1", repeat: true }, shown)).toBeNull();
    expect(reviewKeyAction({ key: "1", ctrlKey: true }, shown)).toBeNull();
    expect(reviewKeyAction({ key: "1", altKey: true }, shown)).toBeNull();
    expect(reviewKeyAction({ key: "z", ctrlKey: true, target: { tagName: "INPUT" } }, shown)).toBeNull();
  });
});
