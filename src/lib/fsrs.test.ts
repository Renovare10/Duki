import { describe, expect, it } from "vitest";
import type { WordRecord } from "../types";
import { DAY_MS, MINUTE_MS } from "./dates";
import { difficultyFromEase, easeFromDifficulty, fsrsReadingTap, fsrsReviewGrade, gradeForStatus, hasFsrsState, mapLegacyCard, previewFsrs, REPEAT_GUARD_MS } from "./fsrs";
import { buildReviewQueue, isNewCard, newCardsIntroducedToday } from "./review";
import { fsrsEnabled, gradeLabels, readingTap, reviewGrade } from "./scheduler";
import { normalizeWord } from "./word";

const NOW = Date.UTC(2026, 11, 8, 17, 0, 0);

function word(hanzi: string, p: Partial<WordRecord> = {}): WordRecord {
  return normalizeWord({ hanzi, status: "unknown", updatedAt: NOW - DAY_MS, ...p });
}

describe("reading marks become reviews (FSRS)", () => {
  it("maps statuses to grades: Don't know = Again, Barely = Hard, Known = Good", () => {
    expect(gradeForStatus("unknown")).toBe("again");
    expect(gradeForStatus("shaky")).toBe("hard");
    expect(gradeForStatus("known")).toBe("good");
  });

  it("Don't know on a never-seen word makes a Learning card, not New", () => {
    const { word: w, applied } = fsrsReadingTap(undefined, "朋友", "unknown", NOW);
    expect(applied).toBe("again");
    expect(w.phase).toBe("learning");
    expect(isNewCard(w)).toBe(false);
    expect(w.dontKnowCount).toBe(1);
    expect(w.dueAt).toBe(NOW + MINUTE_MS);
    expect(hasFsrsState(w)).toBe(true);
    expect(w.introducedAt).toBeNull();
  });

  it("Barely makes a Learning card too (Hard)", () => {
    const { word: w, applied } = fsrsReadingTap(undefined, "老师", "shaky", NOW);
    expect(applied).toBe("hard");
    expect(w.phase).toBe("learning");
    expect(w.barelyCount).toBe(1);
    expect(isNewCard(w)).toBe(false);
  });

  it("Known on a word with no card sets the status only", () => {
    const { word: w, applied } = fsrsReadingTap(undefined, "你好", "known", NOW);
    expect(applied).toBeNull();
    expect(w.status).toBe("known");
    expect(w.phase).toBe("new");
    expect(w.okayCount).toBe(1);
  });

  it("Known on a due card counts as a Good review and grows the interval", () => {
    const card = fsrsReviewGrade(word("医院", { phase: "review", intervalDays: 6, repetitions: 4, dueAt: NOW - DAY_MS, ease: 2.3 }), "good", NOW - 2 * DAY_MS);
    const due = { ...card, dueAt: NOW - 1000 };
    const { word: w, applied } = fsrsReadingTap(due, "医院", "known", NOW);
    expect(applied).toBe("good");
    expect(w.phase).toBe("review");
    expect(w.stability ?? 0).toBeGreaterThan(card.stability ?? 0);
  });

  it("Known on a card reviewed minutes ago, or not due, leaves the schedule alone", () => {
    const first = fsrsReadingTap(undefined, "朋友", "unknown", NOW).word;
    const again = fsrsReadingTap(first, "朋友", "known", NOW + 30_000);
    expect(again.applied).toBeNull();
    expect(again.word.dueAt).toBe(first.dueAt);
    expect(again.word.okayCount).toBe(1);
    const mid = { ...first, phase: "review" as const, dueAt: NOW + 10 * DAY_MS, intervalDays: 10, lastReviewAt: NOW - 2 * 60 * MINUTE_MS };
    expect(fsrsReadingTap(mid, "朋友", "known", NOW).applied).toBeNull();
  });

  it("a repeat Don't know within a minute does not stack lapses", () => {
    const first = fsrsReadingTap(undefined, "朋友", "unknown", NOW).word;
    const second = fsrsReadingTap(first, "朋友", "unknown", NOW + REPEAT_GUARD_MS - 1);
    expect(second.applied).toBeNull();
    expect(second.word.dontKnowCount).toBe(2);
    expect(second.word.stability).toBe(first.stability);
  });

  it("Don't know on a review card is a lapse that sends it to relearning", () => {
    const card = word("电脑", { phase: "review", intervalDays: 21, repetitions: 6, dueAt: NOW + 3 * DAY_MS, ease: 2.5, updatedAt: NOW - 18 * DAY_MS });
    const { word: w } = fsrsReadingTap(card, "电脑", "unknown", NOW);
    expect(w.phase).toBe("relearning");
    expect(w.lapses).toBe(1);
    expect(w.dueAt).toBeLessThanOrEqual(NOW + 15 * MINUTE_MS);
  });

  it("the new-cards-per-day limit counts only cards never seen: marked words don't use it", () => {
    const marked = ["朋友", "学校", "老师"].map((h) => fsrsReadingTap(undefined, h, "unknown", NOW).word);
    const fresh = [word("电话"), word("昨天")];
    const queue = buildReviewQueue([...marked, ...fresh], NOW + 2 * MINUTE_MS, undefined, { newPerDay: 1 });
    // All three Learning cards are in; New is capped at 1 of 2.
    expect(queue.map((w) => w.hanzi).sort()).toEqual(["朋友", "学校", "老师", "电话"].sort());
    expect(newCardsIntroducedToday(marked, NOW)).toBe(0);
  });
});

describe("FSRS grading", () => {
  it("intervals grow Again < Hard < Good < Easy and keep legacy fields in step", () => {
    const card = fsrsReviewGrade(word("医院", { phase: "review", intervalDays: 6, repetitions: 4, dueAt: NOW, ease: 2.3 }), "good", NOW);
    const p = previewFsrs({ ...card, dueAt: NOW }, NOW);
    const days = (w: WordRecord) => (w.dueAt! - NOW) / DAY_MS;
    expect(days(p.again)).toBeLessThan(days(p.hard));
    expect(days(p.hard)).toBeLessThan(days(p.good));
    expect(days(p.good)).toBeLessThan(days(p.easy));
    expect(p.good.phase).toBe("review");
    expect(p.good.intervalDays).toBeGreaterThanOrEqual(1);
    expect(p.again.phase).toBe("relearning");
  });

  it("a brand-new card graded Good enters learning steps, Easy graduates", () => {
    const w = word("电话");
    expect(fsrsReviewGrade(w, "good", NOW).phase).toBe("learning");
    expect(fsrsReviewGrade(w, "easy", NOW).phase).toBe("review");
    expect(fsrsReviewGrade(w, "good", NOW).introducedAt).toBe(NOW);
  });

  it("grade labels come from the FSRS schedule", () => {
    const labels = gradeLabels(word("电话"), NOW, true);
    expect(labels.again).toBe("1m");
    expect(labels.easy).toMatch(/d$/);
  });
});

describe("SM-2 -> FSRS card mapping", () => {
  it("keeps due date and interval, derives stability from interval and difficulty from ease", () => {
    const old = word("电脑", { phase: "review", intervalDays: 21, ease: 2.5, repetitions: 6, dueAt: NOW - 2 * DAY_MS, updatedAt: NOW - 23 * DAY_MS });
    const m = mapLegacyCard(old);
    expect(m.dueAt).toBe(old.dueAt);
    expect(m.intervalDays).toBe(21);
    expect(m.stability).toBe(21);
    expect(m.difficulty).toBeGreaterThan(4);
    expect(m.difficulty).toBeLessThan(6);
    expect(mapLegacyCard(m)).toBe(m);
    expect(mapLegacyCard(word("电话"))).toEqual(word("电话"));
  });

  it("ease and difficulty map both ways within range", () => {
    expect(difficultyFromEase(1.3)).toBe(10);
    expect(difficultyFromEase(3.5)).toBe(1);
    expect(difficultyFromEase(9)).toBe(1);
    expect(Math.abs(easeFromDifficulty(difficultyFromEase(2.2)) - 2.2)).toBeLessThan(0.01);
  });

  it("an unmigrated review card still grades correctly (maps on the fly)", () => {
    const old = word("手机", { phase: "review", intervalDays: 12, ease: 1.9, repetitions: 5, dueAt: NOW, updatedAt: NOW - 12 * DAY_MS });
    const g = fsrsReviewGrade(old, "good", NOW);
    expect(g.phase).toBe("review");
    expect(g.intervalDays).toBeGreaterThan(12);
  });
});

describe("scheduler switch", () => {
  it("is on by default; VITE_DUKI_FSRS=off is the kill switch back to SM-2", () => {
    expect(fsrsEnabled({})).toBe(true);
    expect(fsrsEnabled(undefined)).toBe(true);
    expect(fsrsEnabled({ VITE_DUKI_FSRS: "on" })).toBe(true);
    expect(fsrsEnabled({ VITE_DUKI_FSRS: "off" })).toBe(false);
  });

  it("with FSRS off, a reading tap still never schedules (old behavior)", () => {
    const { word: w, applied } = readingTap(undefined, "朋友", "unknown", NOW, false);
    expect(applied).toBeNull();
    expect(w.phase).toBe("new");
    expect(reviewGrade(word("电话"), "good", NOW, false).phase).toBe("learning");
  });
});
