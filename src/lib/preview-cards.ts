import type { WordEvent, WordRecord } from "../types";
import { DAY_MS, MINUTE_MS } from "./dates";

/**
 * TEST preview only: sample review cards in the state the SM-2 app left them, including words
 * that were marked Don't know / Barely while reading but are still "New" (the bug Chad saw),
 * so the FSRS migration's before/after is visible. Never used outside a preview build.
 */
function card(hanzi: string, p: Partial<WordRecord>): WordRecord {
  return {
    hanzi,
    status: "unknown",
    updatedAt: 0,
    dontKnowCount: 0,
    barelyCount: 0,
    okayCount: 0,
    ease: 2.5,
    intervalDays: 0,
    repetitions: 0,
    dueAt: null,
    phase: "new",
    step: 0,
    lapses: 0,
    introducedAt: null,
    ...p,
  };
}

export function previewSampleCards(now: number): { words: WordRecord[]; events: WordEvent[] } {
  const words: WordRecord[] = [
    // Marked in reading, but SM-2 left them New (these are what showed up as "20 new").
    card("朋友", { status: "unknown", dontKnowCount: 2, updatedAt: now - 3 * DAY_MS }),
    card("学校", { status: "unknown", dontKnowCount: 1, updatedAt: now - 2 * DAY_MS }),
    card("老师", { status: "shaky", barelyCount: 1, updatedAt: now - 5 * 60 * MINUTE_MS }),
    card("今天", { status: "shaky", barelyCount: 2, updatedAt: now - DAY_MS }),
    card("喜欢", { status: "unknown", dontKnowCount: 3, updatedAt: now - 6 * DAY_MS }),
    card("工作", { status: "unknown", dontKnowCount: 1, updatedAt: now - 40 * MINUTE_MS }),
    // Cards SM-2 already scheduled.
    card("医院", { status: "known", okayCount: 3, dontKnowCount: 1, phase: "review", intervalDays: 6, ease: 2.3, repetitions: 4, lapses: 1, dueAt: now - DAY_MS, introducedAt: now - 30 * DAY_MS, updatedAt: now - 7 * DAY_MS }),
    card("电脑", { status: "known", okayCount: 5, phase: "review", intervalDays: 21, ease: 2.5, repetitions: 6, dueAt: now - 2 * DAY_MS, introducedAt: now - 60 * DAY_MS, updatedAt: now - 23 * DAY_MS }),
    card("手机", { status: "shaky", barelyCount: 2, okayCount: 2, phase: "review", intervalDays: 12, ease: 1.9, repetitions: 5, lapses: 2, dueAt: now + 5 * DAY_MS, introducedAt: now - 50 * DAY_MS, updatedAt: now - 7 * DAY_MS }),
    card("银行", { status: "known", okayCount: 8, phase: "review", intervalDays: 45, ease: 2.7, repetitions: 8, dueAt: now + 20 * DAY_MS, introducedAt: now - 120 * DAY_MS, updatedAt: now - 25 * DAY_MS }),
    card("水果", { status: "unknown", dontKnowCount: 1, phase: "learning", step: 1, repetitions: 1, dueAt: now - 2 * MINUTE_MS, introducedAt: now - 20 * MINUTE_MS, updatedAt: now - 12 * MINUTE_MS }),
    // Truly new (never marked) and known-without-a-card words.
    card("电话", { status: "unknown", updatedAt: now - 9 * DAY_MS }),
    card("昨天", { status: "unknown", updatedAt: now - 9 * DAY_MS }),
    card("谢谢", { status: "known", okayCount: 2, updatedAt: now - 4 * DAY_MS }),
    card("你好", { status: "known", okayCount: 2, updatedAt: now - 4 * DAY_MS }),
  ];
  const events: WordEvent[] = [];
  let n = 0;
  const ev = (hanzi: string, at: number, status: WordEvent["status"], prev: WordEvent["prevStatus"], source: WordEvent["source"] = "read", grade?: WordEvent["grade"]) => {
    const e: WordEvent = { id: "sample-" + hanzi + "-" + n++, hanzi, at, source, prevStatus: prev, status, prevIntervalDays: 0, intervalDays: 0 };
    if (grade) e.grade = grade;
    events.push(e);
  };
  for (const w of words) {
    if (w.phase === "new" && (w.dontKnowCount || w.barelyCount) && w.status !== "known") ev(w.hanzi, w.updatedAt, w.status, null);
  }
  ev("朋友", now - 3 * DAY_MS - 4 * 60 * MINUTE_MS, "unknown", null);
  ev("医院", now - 7 * DAY_MS, "known", "shaky", "review", "good");
  ev("电脑", now - 23 * DAY_MS, "known", "known", "review", "good");
  return { words, events };
}
