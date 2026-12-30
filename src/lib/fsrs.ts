import { createEmptyCard, fsrs, generatorParameters, Rating, State, type Card, type Grade } from "ts-fsrs";
import type { CardPhase, ReviewGrade, WordRecord, WordStatus } from "../types";
import { DAY_MS, MINUTE_MS } from "./dates";
import { MIN_EASE } from "./sm2";
import { normalizeWord } from "./word";

/**
 * FSRS scheduling (open-source ts-fsrs, FSRS-6 weights) at 90% desired retention.
 *
 * A WordRecord keeps its legacy fields in step with the FSRS card, so the same record works
 * for the queue, Stats, sync and a rollback to SM-2:
 *   phase ↔ state, dueAt ↔ due, intervalDays ↔ scheduled_days, step ↔ learning_steps,
 *   repetitions ↔ reps, lapses ↔ lapses, ease ↔ difficulty (look-alike), and the new
 *   stability / difficulty / lastReviewAt fields hold the memory state itself.
 * Learning steps are ts-fsrs defaults (1m, 10m; relearning 10m), the same as the old Anki steps.
 */
export const DESIRED_RETENTION = 0.9;
export const MAX_INTERVAL_DAYS = 36500;
/** A second mark/review of the same card inside this window only updates the status, not the schedule. */
export const REPEAT_GUARD_MS = MINUTE_MS;

const engine = fsrs(
  generatorParameters({ request_retention: DESIRED_RETENTION, maximum_interval: MAX_INTERVAL_DAYS, enable_fuzz: false }),
);

const RATING: Record<ReviewGrade, Grade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
};

const PHASE_OF_STATE: Record<number, CardPhase> = {
  [State.New]: "new",
  [State.Learning]: "learning",
  [State.Review]: "review",
  [State.Relearning]: "relearning",
};
const STATE_OF_PHASE: Record<CardPhase, State> = {
  new: State.New,
  learning: State.Learning,
  review: State.Review,
  relearning: State.Relearning,
};

/** Reader tap → the review grade it counts as. */
export function gradeForStatus(status: WordStatus): ReviewGrade {
  return status === "unknown" ? "again" : status === "shaky" ? "hard" : "good";
}

/** SM-2 ease (1.3–3.5) ↔ FSRS difficulty (10–1): easy cards are low difficulty. */
export function difficultyFromEase(ease: number): number {
  const d = 10 - ((Math.min(3.5, Math.max(MIN_EASE, ease)) - MIN_EASE) * 9) / 2.2;
  return Math.round(Math.min(10, Math.max(1, d)) * 1000) / 1000;
}
export function easeFromDifficulty(difficulty: number): number {
  const e = MIN_EASE + ((10 - Math.min(10, Math.max(1, difficulty))) * 2.2) / 9;
  return Math.round(e * 1000) / 1000;
}

/** Does this record already carry an FSRS memory state? */
export function hasFsrsState(word: WordRecord): boolean {
  return typeof word.stability === "number" && word.stability > 0 && typeof word.difficulty === "number";
}

/**
 * Map an SM-2 card to an FSRS memory state without changing when it is due.
 * An SM-2 interval of I days is, at 90% retention, a stability of I days. Ease maps linearly to
 * difficulty (ease 2.5 ≈ 5, 1.3 = 10, 3.5 = 1). Cards in (re)learning start from 1 day of stability.
 */
export function mapLegacyCard(word: WordRecord): WordRecord {
  if (hasFsrsState(word) || word.phase === "new") return word;
  const review = word.phase === "review";
  const stability = review ? Math.max(0.5, word.intervalDays) : Math.max(0.5, Math.min(1, word.intervalDays || 1));
  const last =
    review && word.dueAt != null && word.intervalDays > 0
      ? Math.min(word.updatedAt || word.dueAt, word.dueAt - word.intervalDays * DAY_MS)
      : word.updatedAt || null;
  return {
    ...word,
    stability,
    difficulty: difficultyFromEase(word.ease),
    lastReviewAt: last && last > 0 ? last : word.updatedAt || null,
  };
}

function toCard(word: WordRecord, now: number): Card {
  const w = word.phase === "new" ? word : mapLegacyCard(word);
  if (w.phase === "new") return createEmptyCard(new Date(now));
  return {
    due: new Date(w.dueAt ?? now),
    stability: w.stability ?? 1,
    difficulty: w.difficulty ?? 5,
    scheduled_days: w.intervalDays,
    learning_steps: w.step,
    reps: w.repetitions,
    lapses: w.lapses,
    state: STATE_OF_PHASE[w.phase],
    last_review: w.lastReviewAt ? new Date(w.lastReviewAt) : undefined,
  };
}

function fromCard(word: WordRecord, card: Card): WordRecord {
  return {
    ...word,
    phase: PHASE_OF_STATE[card.state] ?? "review",
    dueAt: card.due.getTime(),
    intervalDays: card.state === State.Review ? card.scheduled_days : 0,
    step: card.learning_steps,
    repetitions: card.reps,
    lapses: card.lapses,
    stability: card.stability,
    difficulty: card.difficulty,
    ease: easeFromDifficulty(card.difficulty),
    lastReviewAt: card.last_review ? card.last_review.getTime() : word.lastReviewAt ?? null,
  };
}

/** Schedule one rating on a word; returns only the scheduling fields merged onto the word. */
export function scheduleFsrs(word: WordRecord, grade: ReviewGrade, now: number): WordRecord {
  const next = engine.next(toCard(word, now), new Date(now), RATING[grade]);
  return fromCard(word, next.card);
}

/** What each grade would do, for the labels on the grade buttons. */
export function previewFsrs(word: WordRecord, now: number): Record<ReviewGrade, WordRecord> {
  const all = engine.repeat(toCard(word, now), new Date(now));
  return {
    again: fromCard(word, all[Rating.Again].card),
    hard: fromCard(word, all[Rating.Hard].card),
    good: fromCard(word, all[Rating.Good].card),
    easy: fromCard(word, all[Rating.Easy].card),
  };
}

/** Status and counters that a grade implies in Duki (same as the SM-2 path always did). */
function withGradeStatus(base: WordRecord, grade: ReviewGrade): WordRecord {
  if (grade === "again") return { ...base, status: "unknown", dontKnowCount: base.dontKnowCount + 1 };
  if (grade === "hard") return { ...base, status: "shaky", barelyCount: base.barelyCount + 1 };
  return { ...base, status: "known", okayCount: base.okayCount + 1 };
}

/** A review-screen grade under FSRS. */
export function fsrsReviewGrade(prev: WordRecord, grade: ReviewGrade, now: number): WordRecord {
  const base = normalizeWord(prev);
  const scheduled = scheduleFsrs(base, grade, now);
  return {
    ...withGradeStatus(scheduled, grade),
    introducedAt: base.introducedAt ?? (base.phase === "new" ? now : null),
    updatedAt: now,
  };
}

/**
 * The scheduling half of a reader tap (no counters), shared by live taps and the migration's
 * history replay. The mark becomes a review so the word is a Learning (or relearning) card right
 * away - never "New" and never counted against the new-cards-per-day limit.
 *   Don't know -> Again, Barely -> Hard, Known -> Good.
 * Known on a word that never had a card creates none. Repeat taps on a card inside REPEAT_GUARD_MS,
 * and Known taps on a card that is neither due nor a day old, leave the schedule alone, so
 * re-reading a page can't inflate intervals. "applied" is the grade used (null = unchanged).
 */
export function scheduleTap(
  word: WordRecord,
  status: WordStatus,
  now: number,
): { word: WordRecord; applied: ReviewGrade | null } {
  const grade = gradeForStatus(status);
  if (status === "known") {
    if (word.phase === "new") return { word, applied: null };
    const dueNow = word.dueAt == null || word.dueAt <= now;
    const aDayOld = word.lastReviewAt != null && now - word.lastReviewAt >= DAY_MS;
    if (!dueNow && !aDayOld) return { word, applied: null };
  }
  if (word.phase !== "new" && word.lastReviewAt != null && now - word.lastReviewAt < REPEAT_GUARD_MS) {
    return { word, applied: null };
  }
  return { word: { ...scheduleFsrs(word, grade, now), status, updatedAt: now }, applied: grade };
}

/** A reader tap under FSRS: counters and status as always, plus scheduleTap. */
export function fsrsReadingTap(
  prev: WordRecord | undefined,
  hanzi: string,
  status: WordStatus,
  now: number,
): { word: WordRecord; applied: ReviewGrade | null } {
  const base = normalizeWord(prev ?? { hanzi, status, updatedAt: 0 });
  const counted: WordRecord = { ...base, hanzi, status, updatedAt: now };
  if (status === "unknown") counted.dontKnowCount += 1;
  else if (status === "shaky") counted.barelyCount += 1;
  else counted.okayCount += 1;
  return scheduleTap(counted, status, now);
}
