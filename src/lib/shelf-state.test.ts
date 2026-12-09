import { describe, expect, it } from "vitest";
import type { LibraryText } from "../types";
import { normalizeText } from "./text";
import { mergeSnapshots, type SyncSnapshot } from "./sync";
import {
  canFavorite,
  favoriteTexts,
  hiddenFromContinue,
  isFavorite,
  mergeShelfFlags,
  withContinueHidden,
  withFavorite,
} from "./shelf-state";
import { isContinue } from "./text";
import { keepShelfState } from "./shelf-state";
import { previewSeeds } from "./preview-seed";

describe("survives the catalog refresh at every start", () => {
  it("keeps opened time and both flags", () => {
    const t = withFavorite(withContinueHidden(story(), true, 2000), true, 3000);
    const kept = keepShelfState(t);
    expect(kept).toEqual({ openedAt: 1000, shelfHidden: true, shelfHiddenAt: 2000, favorite: true, favoriteAt: 3000 });
    expect(keepShelfState({})).toEqual({});
  });
});

describe("TEST preview sample data", () => {
  const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
  const pool = Array.from({ length: 12 }, (_, i) =>
    normalizeText({ id: "p" + i, title: "T" + i, body: "这是一个故事。".repeat(20), kind: "sample", readAt: null, bookmark: null, lang: i < 6 ? undefined : "en" }),
  );

  it("makes half-read samples and one favorite per language, once", () => {
    const storage = mem();
    const seeds = previewSeeds(pool, 1_000_000, storage);
    expect(seeds.length).toBe(8);
    expect(seeds.every((s) => isContinue(s) && s.readAt === null)).toBe(true);
    expect(seeds.filter((s) => isFavorite(s)).length).toBe(2);
    expect(previewSeeds(pool, 1_000_000, storage)).toEqual([]);
  });
});

function story(over: Partial<LibraryText> = {}): LibraryText {
  return normalizeText({
    id: "s1",
    title: "Story",
    body: "你好。",
    readAt: null,
    bookmark: { tokenIndex: 12, scrollY: 300 },
    openedAt: 1000,
    ...over,
  });
}

function snap(texts: LibraryText[], updatedAt = 1): SyncSnapshot {
  return { v: 1, updatedAt, words: [], texts, sessions: [], settings: null };
}

describe("Continue reading hide (the X)", () => {
  it("hides the card without marking it read or touching progress", () => {
    const t = story();
    expect(hiddenFromContinue([t])).toBe(false);
    const x = withContinueHidden(t, true, 2000);
    expect(hiddenFromContinue([x])).toBe(true);
    expect(x.readAt).toBeNull();
    expect(x.bookmark).toEqual(t.bookmark);
    expect(x.body).toBe(t.body);
    // still "half-read" by the shelf's own rule, just hidden from it
    expect(isContinue(x)).toBe(true);
  });

  it("Undo shows it again", () => {
    const x = withContinueHidden(story(), true, 2000);
    const back = withContinueHidden(x, false, 2500);
    expect(hiddenFromContinue([back])).toBe(false);
  });

  it("reading it again later puts it back on the shelf", () => {
    const x = withContinueHidden(story(), true, 2000);
    expect(hiddenFromContinue([{ ...x, openedAt: 1500 }])).toBe(true);
    expect(hiddenFromContinue([{ ...x, openedAt: 3000 }])).toBe(false);
  });

  it("a book or work is hidden together and returns when any chapter is opened after", () => {
    const a = withContinueHidden(story({ id: "a" }), true, 2000);
    const b = withContinueHidden(story({ id: "b", openedAt: 900 }), true, 2000);
    expect(hiddenFromContinue([a, b])).toBe(true);
    expect(hiddenFromContinue([a, { ...b, openedAt: 2500 }])).toBe(false);
  });

  it("survives a save and reload (normalizeText keeps it)", () => {
    const x = withContinueHidden(story(), true, 2000);
    const again = normalizeText({ ...x, body: x.body });
    expect(again.shelfHidden).toBe(true);
    expect(again.shelfHiddenAt).toBe(2000);
  });

  it("two quick changes in the same millisecond still order correctly", () => {
    const x = withContinueHidden(story(), true, 2000);
    const back = withContinueHidden(x, false, 2000);
    expect(back.shelfHiddenAt!).toBeGreaterThan(x.shelfHiddenAt!);
  });
});

describe("Favorites (the heart)", () => {
  it("toggles on and off and persists through normalizeText", () => {
    const on = withFavorite(story(), true, 5000);
    expect(isFavorite(on)).toBe(true);
    expect(normalizeText({ ...on, body: on.body }).favorite).toBe(true);
    const off = withFavorite(on, false, 6000);
    expect(isFavorite(off)).toBe(false);
    expect(normalizeText({ ...off, body: off.body }).favorite).toBe(false);
  });

  it("does not change reading state", () => {
    const t = story({ readAt: 777 });
    const f = withFavorite(t, true, 5000);
    expect(f.readAt).toBe(777);
    expect(f.bookmark).toEqual(t.bookmark);
  });

  it("lists favorites newest heart first and only standalone stories", () => {
    const a = withFavorite(story({ id: "a" }), true, 100);
    const b = withFavorite(story({ id: "b" }), true, 300);
    const c = withFavorite(story({ id: "c" }), false, 400);
    const chapter = withFavorite(story({ id: "d", seriesId: "book" }), true, 500);
    expect(favoriteTexts([a, b, c, chapter]).map((t) => t.id)).toEqual(["b", "a"]);
    expect(canFavorite(chapter)).toBe(false);
    expect(canFavorite({ id: "w:book:1", seriesId: undefined })).toBe(false);
  });

  it("an empty list means the shelf is not drawn", () => {
    expect(favoriteTexts([story(), story({ id: "z" })])).toEqual([]);
  });
});

describe("account sync keeps the newer change", () => {
  it("merges flags by time, per field", () => {
    const local = withFavorite(withContinueHidden(story(), true, 2000), true, 3000);
    const remote = withFavorite(withContinueHidden(story(), false, 2500), false, 2800);
    const m = mergeShelfFlags(local, remote);
    expect(m.shelfHidden).toBe(false); // remote Undo (2500) is newer than local hide (2000)
    expect(m.favorite).toBe(true); // local heart (3000) is newer than remote unheart (2800)
  });

  it("mergeSnapshots carries them and an older copy cannot undo a newer change", () => {
    const newer = withFavorite(story(), false, 9000);
    const older = withFavorite(story(), true, 4000);
    const merged = mergeSnapshots(snap([newer], 2), snap([older], 1)).texts[0];
    expect(merged.favorite).toBe(false);
    const hid = withContinueHidden(story(), true, 9000);
    const m2 = mergeSnapshots(snap([story()], 5), snap([hid], 1)).texts[0];
    expect(m2.shelfHidden).toBe(true);
    expect(m2.readAt).toBeNull();
  });

  it("a row from an old client with no flags merges cleanly", () => {
    const merged = mergeSnapshots(snap([story()]), snap([story()])).texts[0];
    expect(merged.favorite).toBeUndefined();
    expect(merged.shelfHidden).toBeUndefined();
  });
});
