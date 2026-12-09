import { describe, expect, it } from "vitest";
import { assertTextOnlyPayload } from "./storage-policy";
import { fsrsReadingTap } from "./fsrs";
import { DEFAULT_SETTINGS } from "./db";

describe("sync payload accepts the new fields", () => {
  it("FSRS word fields and the synced language setting pass the text-only check", () => {
    const word = fsrsReadingTap(undefined, "朋友", "unknown", Date.now()).word;
    const snapshot = {
      v: 1,
      updatedAt: Date.now(),
      words: [word],
      texts: [],
      sessions: [],
      settings: { ...DEFAULT_SETTINGS, language: "en", languageSetAt: Date.now() },
    };
    expect(() => assertTextOnlyPayload(snapshot, true)).not.toThrow();
    expect(Object.keys(word)).toEqual(expect.arrayContaining(["stability", "difficulty", "lastReviewAt"]));
  });

  it("still rejects unknown keys", () => {
    expect(() => assertTextOnlyPayload({ v: 1, updatedAt: 1, words: [{ hanzi: "x", blob: "y" }], texts: [], sessions: [] }, true)).toThrow();
  });
});
