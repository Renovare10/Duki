import { describe, expect, it } from "vitest";
import type { LibraryText, WordRecord } from "../types";
import { DAY_MS } from "./dates";
import { fsrsReadingTap, fsrsReviewGrade, hasFsrsState, mapLegacyCard } from "./fsrs";
import { migrateWords } from "./fsrs-migrate";
import { ROW_KEYS, assertTextOnlyPayload } from "./storage-policy";
import { mergeSnapshots, type SyncSnapshot } from "./sync";
import { normalizeText } from "./text";
import { applyReviewGrade, normalizeWord } from "./word";
import { keepFsrsOnTie } from "./word-merge";
import { favoriteTexts, withFavorite } from "./shelf-state";

const NOW = Date.UTC(2026, 11, 29, 22, 0, 0);

/**
 * Copied from portfolio-infra duki-sync-lambda/policy.mjs at 92fcccb (branch duki-sync-fields-s3-lifecycle).
 * If the server list changes, change both.
 */
const SERVER = {
  texts: "id title blurb body kind category featured createdAt readAt bookmark source sourceUrl wikiTitle wsTitle gutenbergId author coverUrl seriesId seriesTitle chapter preview openedAt shelfHidden shelfHiddenAt favorite favoriteAt",
  words: "hanzi status updatedAt dontKnowCount barelyCount okayCount ease intervalDays repetitions dueAt phase step lapses introducedAt stability difficulty lastReviewAt",
  sessions: "id textId finishedAt uniqueUnknown uniqueShaky durationMs",
  settings: "fontFamily fontSize theme themeSetAt highlightStyle textWidth readerSetAt language languageSetAt",
};
const set = (s: string) => [...new Set(s.split(" "))].sort();

function sm2Card(hanzi: string, p: Partial<WordRecord> = {}): WordRecord {
  return normalizeWord({
    hanzi,
    status: "shaky",
    updatedAt: NOW - 10 * DAY_MS,
    dontKnowCount: 2,
    barelyCount: 1,
    okayCount: 3,
    ease: 2.36,
    intervalDays: 12,
    repetitions: 4,
    dueAt: NOW + 2 * DAY_MS,
    phase: "review",
    step: 0,
    lapses: 1,
    introducedAt: NOW - 60 * DAY_MS,
    ...p,
  });
}

function snap(words: WordRecord[], texts: LibraryText[] = [], updatedAt = 1): SyncSnapshot {
  return { v: 1, updatedAt, words, texts, sessions: [], settings: null };
}

describe("app sync key lists match the duki-sync server allowlist", () => {
  it("words, sessions and settings are identical", () => {
    for (const k of ["words", "sessions", "settings"] as const) expect([...ROW_KEYS[k]].sort()).toEqual(set(SERVER[k]));
  });
  it("texts: identical apart from lang/level, which only English rows carry (backups only; English never syncs)", () => {
    const app = [...ROW_KEYS.texts].sort();
    expect(app.filter((k) => !SERVER.texts.split(" ").includes(k))).toEqual(["lang", "level"]);
    expect(set(SERVER.texts).filter((k) => !ROW_KEYS.texts.has(k))).toEqual([]);
  });
  it("a snapshot with FSRS cards and favorites passes the text-only check", () => {
    const word = fsrsReadingTap(undefined, "朋友", "unknown", NOW).word;
    const text = withFavorite(normalizeText({ id: "s1", title: "Story", body: "你好。" }), true, NOW);
    expect(() => assertTextOnlyPayload(snap([word], [text]), true)).not.toThrow();
  });
});

describe("SM-2 -> FSRS migration keeps every review and interval", () => {
  it("a scheduled SM-2 card keeps due date, interval, reps, lapses, counters and history fields", () => {
    const old = sm2Card("学习");
    const { changed } = migrateWords([old], [], NOW);
    expect(changed).toHaveLength(1);
    const m = changed[0];
    for (const k of ["dueAt", "intervalDays", "repetitions", "lapses", "phase", "status", "dontKnowCount", "barelyCount", "okayCount", "introducedAt", "updatedAt", "ease"] as const) {
      expect(m[k]).toEqual(old[k]);
    }
    expect(m.stability).toBe(12);
    expect(hasFsrsState(m)).toBe(true);
  });

  it("running it twice changes nothing, and a word with no card is untouched", () => {
    const fresh = normalizeWord({ hanzi: "新", status: "known", updatedAt: 5 });
    const first = migrateWords([sm2Card("学习"), fresh], [], NOW);
    const after = [first.changed[0], fresh];
    expect(migrateWords(after, [], NOW + 1000).changed).toEqual([]);
    expect(first.changed.map((w) => w.hanzi)).toEqual(["学习"]);
  });

  it("the first FSRS review after migration builds on the SM-2 interval (no reset)", () => {
    const m = mapLegacyCard(sm2Card("学习", { dueAt: NOW }));
    const next = fsrsReviewGrade(m, "good", NOW);
    expect(next.phase).toBe("review");
    expect(next.intervalDays).toBeGreaterThan(12);
    expect(next.repetitions).toBe(5);
    expect(next.lapses).toBe(1);
  });
});

describe("devices that predate FSRS cannot corrupt the new fields", () => {
  it("an old client's normalize drops the FSRS fields but keeps the legacy schedule in step", () => {
    const f = fsrsReviewGrade(mapLegacyCard(sm2Card("学习", { dueAt: NOW })), "good", NOW);
    // Old clients keep only the SM-2 keys.
    const legacyOnly = { ...f } as Partial<WordRecord>;
    delete legacyOnly.stability;
    delete legacyOnly.difficulty;
    delete legacyOnly.lastReviewAt;
    expect(legacyOnly.dueAt).toBe(f.dueAt);
    expect(legacyOnly.intervalDays).toBe(f.intervalDays);
    expect(legacyOnly.ease).toBeGreaterThanOrEqual(1.3);
  });

  it("an old client's echo with the same updatedAt does not strip the FSRS state", () => {
    const f = fsrsReviewGrade(mapLegacyCard(sm2Card("学习", { dueAt: NOW })), "good", NOW);
    const echo = normalizeWord({ ...f, stability: undefined, difficulty: undefined, lastReviewAt: undefined });
    expect(hasFsrsState(echo)).toBe(false);
    // Echo on the preferred (newer snapshot) side and on the other side.
    for (const [a, b] of [[snap([echo], [], 9), snap([f], [], 1)], [snap([f], [], 9), snap([echo], [], 1)]] as const) {
      const w = mergeSnapshots(a, b).words[0];
      expect(w.stability).toBe(f.stability);
      expect(w.difficulty).toBe(f.difficulty);
      expect(w.dueAt).toBe(f.dueAt);
    }
  });

  it("a real newer review made on an old (SM-2) client wins, and FSRS re-derives from its interval", () => {
    const f = fsrsReviewGrade(mapLegacyCard(sm2Card("学习", { dueAt: NOW })), "good", NOW);
    const oldClient = applyReviewGrade(normalizeWord({ ...f, stability: undefined, difficulty: undefined, lastReviewAt: undefined }), "again", NOW + DAY_MS);
    const w = mergeSnapshots(snap([f], [], 9), snap([oldClient], [], 1)).words[0];
    expect(w.updatedAt).toBe(oldClient.updatedAt);
    expect(w.stability).toBeUndefined(); // no stale FSRS state left on a card SM-2 changed
    expect(hasFsrsState(mapLegacyCard(w))).toBe(w.phase !== "new");
  });

  it("keepFsrsOnTie only fills in when the schedule is the same", () => {
    const f = fsrsReviewGrade(mapLegacyCard(sm2Card("学习", { dueAt: NOW })), "good", NOW);
    const plain = normalizeWord({ ...f, stability: undefined, difficulty: undefined, lastReviewAt: undefined });
    expect(keepFsrsOnTie(plain, f).stability).toBe(f.stability);
    expect(keepFsrsOnTie({ ...plain, dueAt: (plain.dueAt ?? 0) + 1 }, f).stability).toBeUndefined();
    expect(keepFsrsOnTie({ ...plain, updatedAt: plain.updatedAt + 1 }, f).stability).toBeUndefined();
  });
});

describe("favorites sync", () => {
  const base = normalizeText({ id: "s1", title: "Story", body: "你好。" });

  it("the newer heart change wins in both merge orders, so an unfavorite is not undone by an older copy", () => {
    const fav = withFavorite(base, true, 1000);
    const unfav = withFavorite(fav, false, 2000);
    for (const [a, b] of [[snap([], [fav], 9), snap([], [unfav], 1)], [snap([], [unfav], 9), snap([], [fav], 1)]] as const) {
      const t = mergeSnapshots(a, b).texts[0];
      expect(t.favorite).toBe(false);
      expect(t.favoriteAt).toBe(2000);
    }
  });

  it("a copy from a device that predates favorites (no field) does not drop the heart", () => {
    const fav = withFavorite(base, true, 1000);
    const t = mergeSnapshots(snap([], [base], 9), snap([], [fav], 1)).texts[0];
    expect(t.favorite).toBe(true);
  });

  it("survives normalizeText (pull/import) and the Favorites shelf lists newest heart first", () => {
    const a = withFavorite(normalizeText({ id: "a", title: "A", body: "一" }), true, 1000);
    const b = withFavorite(normalizeText({ id: "b", title: "B", body: "二" }), true, 3000);
    const c = withFavorite(normalizeText({ id: "c", title: "C", body: "三" }), false, 4000);
    const back = [a, b, c].map((t) => normalizeText(JSON.parse(JSON.stringify(t))));
    expect(favoriteTexts(back).map((t) => t.id)).toEqual(["b", "a"]);
  });
});
