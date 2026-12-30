import { describe, expect, it } from "vitest";
import { mergeSettings, mergeSnapshots, type SyncSnapshot } from "./sync";
import { reconcileBuiltIns, sameRow } from "./builtins";
import { readRandomWiki, readScoreSnapshot, writeRandomWiki, writeScoreSnapshot, RANDOM_WIKI_TTL_MS } from "./launch-cache";
import { maxFontSizeFor, sameExceptFontSize } from "./device-font-size";
import { normalizeText } from "./text";
import type { LibraryText, ReaderSettings, TextScore } from "../types";

function text(partial: Partial<LibraryText> & { id: string }): LibraryText {
  return {
    title: partial.id,
    blurb: "",
    body: "正文",
    kind: "sample",
    category: "story",
    createdAt: 1,
    readAt: null,
    bookmark: null,
    ...partial,
  };
}

function snap(texts: LibraryText[]): SyncSnapshot {
  return { v: 1, updatedAt: 1, words: [], texts, sessions: [], settings: null } as unknown as SyncSnapshot;
}

function memoryStore() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  };
}

describe("reading position across devices: latest wins", () => {
  it("keeps the more recent spot even when it is earlier in the text", () => {
    const phone = text({ id: "a", bookmark: { tokenIndex: 500, scrollY: 4000 }, openedAt: 100 });
    const desktop = text({ id: "a", bookmark: { tokenIndex: 20, scrollY: 100 }, openedAt: 200 });
    expect(mergeSnapshots(snap([phone]), snap([desktop])).texts[0].bookmark?.tokenIndex).toBe(20);
    expect(mergeSnapshots(snap([desktop]), snap([phone])).texts[0].bookmark?.tokenIndex).toBe(20);
  });

  it("falls back to the furthest spot when neither side has a time (older clients)", () => {
    const a = text({ id: "a", bookmark: { tokenIndex: 5, scrollY: 0 } });
    const b = text({ id: "a", bookmark: { tokenIndex: 9, scrollY: 0 } });
    expect(mergeSnapshots(snap([a]), snap([b])).texts[0].bookmark?.tokenIndex).toBe(9);
  });
});

describe("built-in rows at launch", () => {
  it("writes only new or changed rows and keeps progress", () => {
    // Rows come back from IndexedDB normalized (lib/db.ts loadAll).
    const stored = [
      text({ id: "same", body: "一" }),
      text({ id: "changed", body: "旧", readAt: 7, bookmark: { tokenIndex: 3, scrollY: 9 } }),
      text({ id: "mine", kind: "paste", body: "我的" }),
    ].map(normalizeText);
    const builtIns = [text({ id: "same", body: "一" }), text({ id: "changed", body: "新" }), text({ id: "added", body: "加" })];
    const out = reconcileBuiltIns(stored, builtIns)!;
    expect(out.writes.map((t) => t.id).sort()).toEqual(["added", "changed"]);
    const changed = out.texts.find((t) => t.id === "changed")!;
    expect(changed).toMatchObject({ body: "新", readAt: 7, bookmark: { tokenIndex: 3, scrollY: 9 } });
    expect(out.texts.map((t) => t.id)).toContain("mine");
    // A second launch has nothing to write.
    expect(reconcileBuiltIns(out.texts, builtIns)).toBeNull();
  });

  it("compares rows regardless of key order", () => {
    const a = text({ id: "x", readAt: 1, bookmark: { tokenIndex: 2, scrollY: 3 } });
    const reversed = Object.fromEntries(Object.entries(a).reverse()) as unknown as LibraryText;
    expect(sameRow(a, reversed)).toBe(true);
    expect(sameRow(text({ id: "x" }), text({ id: "x", bookmark: { tokenIndex: 1, scrollY: 0 } }))).toBe(false);
  });
});

describe("launch caches", () => {
  it("round-trips last session's scores", () => {
    const store = memoryStore();
    const s: TextScore = { total: 100, known: 95, shaky: 1, unknown: 4, knownPct: 0.95, unknownLoad: 1 - 0.95, unique: 40, uniqueUnknown: 3, uniqueShaky: 1 };
    writeScoreSnapshot("zh", new Map([["a", s]]), store);
    expect(readScoreSnapshot("zh", store).get("a")).toEqual(s);
    expect(readScoreSnapshot("en", store).size).toBe(0);
  });

  it("reuses the random Wikipedia titles for a day", () => {
    const store = memoryStore();
    expect(readRandomWiki(0, store).stale).toBe(true);
    writeRandomWiki(["猫", "狗"], 1000, store);
    expect(readRandomWiki(2000, store)).toEqual({ titles: ["猫", "狗"], stale: false });
    expect(readRandomWiki(1000 + RANDOM_WIKI_TTL_MS + 1, store).stale).toBe(true);
  });
});

describe("per-device font size", () => {
  const base: ReaderSettings = { fontFamily: "serif", fontSize: 28, theme: "night", readerSetAt: 5 } as ReaderSettings;

  it("a size-only change is recognised (no cloud push, no readerSetAt bump)", () => {
    expect(sameExceptFontSize({ ...base, fontSize: 40 }, base)).toBe(true);
    expect(sameExceptFontSize({ ...base, fontSize: 40, fontFamily: "sans" } as ReaderSettings, base)).toBe(false);
  });

  it("a size change on one device doesn't carry its font to another", () => {
    // Phone changed only the size: readerSetAt stays, so the desktop's font family is kept.
    const phone = { ...base, fontSize: 22, fontFamily: "sans" } as ReaderSettings;
    const desktop = { ...base, fontFamily: "kai", readerSetAt: 9 } as ReaderSettings;
    expect(mergeSettings(phone, desktop)?.fontFamily).toBe("kai");
  });

  it("caps the phone slider", () => {
    expect(maxFontSizeFor(true)).toBe(48);
    expect(maxFontSizeFor(false)).toBe(96);
  });
});
