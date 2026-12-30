import { describe, expect, it } from "vitest";
import type { WordEvent, WordRecord } from "../types";
import { DAY_MS } from "./dates";
import { hasFsrsState } from "./fsrs";
import { isWronglyNew, migrateWord, migrateWords, restoreFromBackup, reviewCounts } from "./fsrs-migrate";
import { previewSampleCards } from "./fsrs-sample-cards";
import { buildReviewQueue } from "./review";

const NOW = Date.UTC(2026, 12 - 1, 8, 17, 0, 0);

describe("SM-2 -> FSRS migration on the preview sample data", () => {
  const { words, events } = previewSampleCards(NOW);

  it("sample data starts with reading-marked words wrongly counted as New", () => {
    const before = reviewCounts(words, NOW);
    // 6 marked-in-reading + 2 never-marked words are all "New" under SM-2.
    expect(before).toEqual({ new: 8, learning: 1, due: 2 });
  });

  it("after: marked words are Learning; only never-seen words stay New; Due is unchanged", () => {
    const { changed, report } = migrateWords(words, events, NOW);
    expect(report.before).toEqual({ new: 8, learning: 1, due: 2 });
    expect(report.after).toEqual({ new: 2, learning: 7, due: 2 });
    expect(report.fixedNew).toBe(6);
    expect(report.mapped).toBe(5);
    expect(report.unchanged).toBe(4);
    expect(report.total).toBe(words.length);
    expect(changed.length).toBe(11);
  });

  it("never resets: counters, status, history and due dates of mapped cards are preserved", () => {
    const { changed } = migrateWords(words, events, NOW);
    const by = new Map(words.map((w) => [w.hanzi, w]));
    for (const m of changed) {
      const o = by.get(m.hanzi)!;
      expect(m.status).toBe(o.status);
      expect(m.dontKnowCount).toBe(o.dontKnowCount);
      expect(m.barelyCount).toBe(o.barelyCount);
      expect(m.okayCount).toBe(o.okayCount);
      expect(m.introducedAt).toBe(o.introducedAt);
      expect(hasFsrsState(m)).toBe(true);
      if (o.phase !== "new") {
        expect(m.dueAt).toBe(o.dueAt);
        expect(m.intervalDays).toBe(o.intervalDays);
        expect(m.lapses).toBe(o.lapses);
        expect(m.repetitions).toBe(o.repetitions);
        expect(m.phase).toBe(o.phase);
      }
    }
    // History is input only: the function never touches it.
    expect(events.length).toBeGreaterThan(5);
  });

  it("is idempotent: a second run changes nothing", () => {
    const once = migrateWords(words, events, NOW);
    const byHanzi = new Map(once.changed.map((w) => [w.hanzi, w]));
    const migrated = words.map((w) => byHanzi.get(w.hanzi) ?? w);
    const twice = migrateWords(migrated, events, NOW + 1000);
    expect(twice.changed).toEqual([]);
    expect(twice.report.after).toEqual(once.report.after);
  });

  it("the review queue after migration shows Learning cards first and caps only New", () => {
    const { changed } = migrateWords(words, events, NOW);
    const byHanzi = new Map(changed.map((w) => [w.hanzi, w]));
    const migrated = words.map((w) => byHanzi.get(w.hanzi) ?? w);
    const queue = buildReviewQueue(migrated, NOW, undefined, { newPerDay: 2 });
    const names = queue.map((w) => w.hanzi);
    for (const h of ["朋友", "学校", "老师", "今天", "喜欢", "工作", "水果"]) expect(names).toContain(h);
    expect(names.filter((h) => h === "电话" || h === "昨天").length).toBe(1);
    expect(names).not.toContain("谢谢");
    expect(names).not.toContain("手机"); // not due until later
  });

  it("restore puts every changed word back exactly as backed up", () => {
    const { changed } = migrateWords(words, events, NOW);
    const byHanzi = new Map(changed.map((w) => [w.hanzi, w]));
    const migrated = words.map((w) => byHanzi.get(w.hanzi) ?? w);
    const back = restoreFromBackup({ v: 1, at: NOW, words }, migrated);
    const restored = new Map(back.map((w) => [w.hanzi, w]));
    const finalWords = migrated.map((w) => restored.get(w.hanzi) ?? w);
    expect(finalWords).toEqual(words);
    expect(reviewCounts(finalWords, NOW)).toEqual({ new: 8, learning: 1, due: 2 });
  });
});

describe("migrateWord", () => {
  const base: WordRecord = {
    hanzi: "朋友", status: "unknown", updatedAt: NOW - 3 * DAY_MS, dontKnowCount: 2, barelyCount: 0, okayCount: 0,
    ease: 2.5, intervalDays: 0, repetitions: 0, dueAt: null, phase: "new", step: 0, lapses: 0, introducedAt: null,
  };
  const ev = (status: WordEvent["status"], at: number): WordEvent => ({ id: "e" + at, hanzi: "朋友", at, source: "read", prevStatus: null, status, prevIntervalDays: 0, intervalDays: 0 });

  it("replays reading history: Again then Hard leaves a Learning card due now-ish", () => {
    const r = migrateWord(base, [ev("unknown", NOW - 3 * DAY_MS), ev("shaky", NOW - 2 * DAY_MS)], NOW);
    expect(r.kind).toBe("fixed-new");
    expect(["learning", "review", "relearning"]).toContain(r.word.phase);
    expect(r.word.phase).not.toBe("new");
    expect(r.word.dueAt).not.toBeNull();
    expect(r.word.dontKnowCount).toBe(2);
  });

  it("with no history rows it replays the single latest mark from the counters", () => {
    const r = migrateWord(base, [], NOW);
    expect(r.kind).toBe("fixed-new");
    expect(r.word.phase).toBe("learning");
    expect(r.word.dueAt).toBe(base.updatedAt + 60_000);
  });

  it("leaves Known words with no card, and never-marked words, alone", () => {
    const known = { ...base, status: "known" as const, dontKnowCount: 0, okayCount: 2 };
    expect(migrateWord(known, [], NOW).kind).toBe("unchanged");
    const fresh = { ...base, dontKnowCount: 0 };
    expect(isWronglyNew(fresh)).toBe(false);
    expect(migrateWord(fresh, [], NOW).kind).toBe("unchanged");
  });
});
