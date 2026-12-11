import { describe, expect, it } from "vitest";
import { attachReviewKeys, reviewKeyAction, type ReviewKeyEvent, type ReviewKeyState } from "./review-keys";

const hidden: ReviewKeyState = { hasCard: true, flipped: false };
const shown: ReviewKeyState = { hasCard: true, flipped: true };

describe("reviewKeyAction", () => {
  it("Space or Enter reveals the answer while it is hidden", () => {
    expect(reviewKeyAction({ key: " " }, hidden)).toEqual({ type: "reveal" });
    expect(reviewKeyAction({ key: "Enter" }, hidden)).toEqual({ type: "reveal" });
    expect(reviewKeyAction({ key: "Spacebar" }, hidden)).toEqual({ type: "reveal" });
  });

  it("rates Again, Hard, Good, and Easy with 1, 2, 3, and 4 once the answer is shown", () => {
    expect(reviewKeyAction({ key: "1" }, shown)).toEqual({ type: "grade", grade: "again" });
    expect(reviewKeyAction({ key: "2" }, shown)).toEqual({ type: "grade", grade: "hard" });
    expect(reviewKeyAction({ key: "3" }, shown)).toEqual({ type: "grade", grade: "good" });
    expect(reviewKeyAction({ key: "4" }, shown)).toEqual({ type: "grade", grade: "easy" });
  });

  it("treats Space or Enter as Good once the answer is shown", () => {
    expect(reviewKeyAction({ key: " " }, shown)).toEqual({ type: "grade", grade: "good" });
    expect(reviewKeyAction({ key: "Enter" }, shown)).toEqual({ type: "grade", grade: "good" });
  });

  it("ignores rating keys while the answer is hidden", () => {
    expect(reviewKeyAction({ key: "1" }, hidden)).toBeNull();
    expect(reviewKeyAction({ key: "2" }, hidden)).toBeNull();
    expect(reviewKeyAction({ key: "3" }, hidden)).toBeNull();
    expect(reviewKeyAction({ key: "4" }, hidden)).toBeNull();
  });

  it("ignores shortcuts while focus is in a text input, textarea, or contenteditable", () => {
    expect(reviewKeyAction({ key: "1", target: { tagName: "input" } }, shown)).toBeNull();
    expect(reviewKeyAction({ key: "Enter", target: { tagName: "TEXTAREA" } }, hidden)).toBeNull();
    expect(reviewKeyAction({ key: "3", target: { tagName: "DIV", isContentEditable: true } }, shown)).toBeNull();
    const nested = { tagName: "SPAN", parentElement: { tagName: "DIV", isContentEditable: true } };
    expect(reviewKeyAction({ key: " ", target: nested }, hidden)).toBeNull();
    expect(reviewKeyAction({ key: "1", target: { tagName: "BUTTON" } }, shown)).toEqual({
      type: "grade",
      grade: "again",
    });
  });

  it("ignores shortcuts while an IME composition is in progress", () => {
    expect(reviewKeyAction({ key: "1", isComposing: true }, shown)).toBeNull();
    expect(reviewKeyAction({ key: "2", isComposing: true }, shown)).toBeNull();
    expect(reviewKeyAction({ key: "3", isComposing: true }, shown)).toBeNull();
    expect(reviewKeyAction({ key: "4", isComposing: true }, shown)).toBeNull();
    expect(reviewKeyAction({ key: "Enter", isComposing: true }, shown)).toBeNull();
    expect(reviewKeyAction({ key: " ", isComposing: true }, hidden)).toBeNull();
    expect(reviewKeyAction({ key: "Process", keyCode: 229 }, shown)).toBeNull();
    expect(reviewKeyAction({ key: "Enter", keyCode: 229 }, shown)).toBeNull();
  });

  it("ignores shortcuts when Ctrl, Alt, or Meta is held", () => {
    expect(reviewKeyAction({ key: "1", ctrlKey: true }, shown)).toBeNull();
    expect(reviewKeyAction({ key: "2", altKey: true }, shown)).toBeNull();
    expect(reviewKeyAction({ key: "Enter", metaKey: true }, hidden)).toBeNull();
    expect(reviewKeyAction({ key: " ", ctrlKey: true }, shown)).toBeNull();
  });

  it("ignores auto-repeat so a held Space does not reveal and then grade", () => {
    expect(reviewKeyAction({ key: " ", repeat: true }, hidden)).toBeNull();
    expect(reviewKeyAction({ key: "1", repeat: true }, shown)).toBeNull();
  });

  it("does nothing when no card is showing", () => {
    const done: ReviewKeyState = { hasCard: false, flipped: false };
    expect(reviewKeyAction({ key: " " }, done)).toBeNull();
    expect(reviewKeyAction({ key: "1" }, { hasCard: false, flipped: true })).toBeNull();
  });
});

describe("attachReviewKeys", () => {
  function targetOf() {
    const listeners = new Set<(event: ReviewKeyEvent) => void>();
    return {
      addEventListener(_type: "keydown", listener: (event: ReviewKeyEvent) => void) {
        listeners.add(listener);
      },
      removeEventListener(_type: "keydown", listener: (event: ReviewKeyEvent) => void) {
        listeners.delete(listener);
      },
      dispatch(event: ReviewKeyEvent) {
        for (const listener of [...listeners]) listener(event);
      },
      get size() {
        return listeners.size;
      },
    };
  }

  it("does not fire twice after the listener is removed and attached again", () => {
    const target = targetOf();
    const grades: string[] = [];
    const state: ReviewKeyState = { hasCard: true, flipped: true };
    const mount = () =>
      attachReviewKeys(
        target,
        () => state,
        (action) => {
          if (action.type === "grade") grades.push(action.grade);
        },
      );

    const stop = mount();
    stop();
    const stopAgain = mount();
    expect(target.size).toBe(1);

    target.dispatch({ key: "1" });
    expect(grades).toEqual(["again"]);

    stopAgain();
    expect(target.size).toBe(0);
    target.dispatch({ key: "2" });
    expect(grades).toEqual(["again"]);
  });

  it("prevents the browser default only for a key it handles", () => {
    const target = targetOf();
    const actions: string[] = [];
    const stop = attachReviewKeys(
      target,
      () => hidden,
      (action) => actions.push(action.type),
    );

    let prevented = false;
    target.dispatch({
      key: " ",
      preventDefault() {
        prevented = true;
      },
    });
    expect(actions).toEqual(["reveal"]);
    expect(prevented).toBe(true);

    prevented = false;
    target.dispatch({
      key: "1",
      preventDefault() {
        prevented = true;
      },
    });
    expect(actions).toEqual(["reveal"]);
    expect(prevented).toBe(false);

    stop();
  });
});
