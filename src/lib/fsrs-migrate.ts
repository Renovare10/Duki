import type { WordEvent, WordRecord } from "../types";
import { hasFsrsState, mapLegacyCard, scheduleTap } from "./fsrs";
import { isDue, isLearning, isNewCard } from "./review";

/**
 * SM-2 → FSRS migration. Never resets anything:
 *  - every counter, status, history row and due date is kept;
 *  - cards SM-2 already scheduled keep their due date and interval; FSRS memory state (stability,
 *    difficulty) is derived from interval and ease (see mapLegacyCard);
 *  - cards wrongly left "New" after a reading mark (status Don't know / Barely, never scheduled)
 *    become Learning cards by replaying their reading history through FSRS (Don't know = Again,
 *    Barely = Hard, Known = Good). With no history rows the single latest mark is replayed at the
 *    word's last-change time;
 *  - words that are New with no marks, and Known words that never had a card, are untouched.
 * It is pure: it returns the changed records; the caller backs up first and writes them.
 * Running it again changes nothing (migrated cards carry stability).
 */

export type ReviewCounts = { new: number; learning: number; due: number };

/** The review screen's three numbers: New (never seen), Learning (in steps), Due (graduated, due now). */
export function reviewCounts(words: Iterable<WordRecord>, now: number): ReviewCounts {
  const out: ReviewCounts = { new: 0, learning: 0, due: 0 };
  for (const w of words) {
    if (isNewCard(w)) out.new += 1;
    else if (isLearning(w)) out.learning += 1;
    else if (w.phase === "review" && isDue(w, now)) out.due += 1;
  }
  return out;
}

export type MigrationKind = "fixed-new" | "mapped" | "unchanged";

export type MigrationReport = {
  at: number;
  total: number;
  before: ReviewCounts;
  after: ReviewCounts;
  fixedNew: number;
  mapped: number;
  unchanged: number;
};

const RESET: Partial<WordRecord> = {
  phase: "new",
  dueAt: null,
  intervalDays: 0,
  step: 0,
  repetitions: 0,
  lapses: 0,
  stability: undefined,
  difficulty: undefined,
  lastReviewAt: null,
};

/** Is this a word SM-2 left as New even though reading marked it Don't know / Barely? */
export function isWronglyNew(word: WordRecord): boolean {
  return (
    word.phase === "new" &&
    (word.status === "unknown" || word.status === "shaky") &&
    word.dontKnowCount + word.barelyCount > 0
  );
}

export function migrateWord(
  word: WordRecord,
  history: readonly WordEvent[],
  now: number,
): { word: WordRecord; kind: MigrationKind } {
  if (hasFsrsState(word)) return { word, kind: "unchanged" };
  if (word.phase !== "new") return { word: mapLegacyCard(word), kind: "mapped" };
  if (!isWronglyNew(word)) return { word, kind: "unchanged" };

  const marks = history
    .filter((e) => e.hanzi === word.hanzi && e.source === "read")
    .sort((a, b) => a.at - b.at)
    .map((e) => ({ status: e.status, at: e.at }));
  if (!marks.length) marks.push({ status: word.status, at: word.updatedAt || now });

  let card: WordRecord = { ...word, ...RESET } as WordRecord;
  delete card.stability;
  delete card.difficulty;
  for (const mark of marks) card = scheduleTap(card, mark.status, mark.at).word;
  if (card.phase === "new") return { word, kind: "unchanged" };
  // Counters, status and introducedAt stay as the user left them; only the schedule is new.
  return {
    word: {
      ...card,
      status: word.status,
      dontKnowCount: word.dontKnowCount,
      barelyCount: word.barelyCount,
      okayCount: word.okayCount,
      introducedAt: word.introducedAt,
      updatedAt: Math.max(word.updatedAt, now),
    },
    kind: "fixed-new",
  };
}

export function migrateWords(
  words: Iterable<WordRecord>,
  events: readonly WordEvent[],
  now: number,
): { changed: WordRecord[]; report: MigrationReport } {
  const all = [...words];
  const byWord = new Map<string, WordEvent[]>();
  for (const e of events) {
    const list = byWord.get(e.hanzi);
    if (list) list.push(e);
    else byWord.set(e.hanzi, [e]);
  }
  const changed: WordRecord[] = [];
  const after: WordRecord[] = [];
  let fixedNew = 0;
  let mapped = 0;
  let unchanged = 0;
  for (const w of all) {
    const res = migrateWord(w, byWord.get(w.hanzi) ?? [], now);
    after.push(res.word);
    if (res.kind === "unchanged") unchanged += 1;
    else {
      changed.push(res.word);
      if (res.kind === "fixed-new") fixedNew += 1;
      else mapped += 1;
    }
  }
  return {
    changed,
    report: {
      at: now,
      total: all.length,
      before: reviewCounts(all, now),
      after: reviewCounts(after, now),
      fixedNew,
      mapped,
      unchanged,
    },
  };
}

/** What the device keeps so the migration can be undone: the exact word rows as they were. */
export type FsrsBackup = { v: 1; at: number; words: WordRecord[] };
export type FsrsMigrationState = { report: MigrationReport; backupAt: number };

/** Rows to write back to undo the migration: every changed word as it was in the backup. */
export function restoreFromBackup(backup: FsrsBackup, current: Iterable<WordRecord>): WordRecord[] {
  const was = new Map(backup.words.map((w) => [w.hanzi, w]));
  const out: WordRecord[] = [];
  for (const w of current) {
    const old = was.get(w.hanzi);
    if (old && JSON.stringify(old) !== JSON.stringify(w)) out.push(old);
  }
  return out;
}
