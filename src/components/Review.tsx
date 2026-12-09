import { useEffect, useMemo, useRef, useState } from "react";
import type { Language, ReviewGrade, WordRecord } from "../types";
import { getGloss } from "../lib/glossary";
import {
  buildReviewQueue,
  isLearning,
  isNewCard,
  LEARN_AHEAD_MS,
  NEW_CARDS_PER_DAY,
  newCardsIntroducedToday,
  nextDueAt,
  pickNext,
  sessionCounts,
} from "../lib/review";
import { formatDelay } from "../lib/sm2";
import { gradeLabels } from "../lib/scheduler";
import { KEY_OF_GRADE, reviewKeyAction } from "../lib/review-keys";
import { reviewCounts, type FsrsMigrationState } from "../lib/fsrs-migrate";

type Props = {
  lang?: Language;
  words: Map<string, WordRecord>;
  focus?: string;
  onGrade: (hanzi: string, grade: ReviewGrade) => void;
  /** Undo the last grade of this card (App restores the card and drops its history row). */
  onUndo?: (hanzi: string) => boolean;
  /** True when the FSRS scheduler is live (wording only). */
  fsrs?: boolean;
  /** TEST preview only: the sample-data migration report with restore / re-run buttons. */
  migration?: { state: FsrsMigrationState | null; onRestore: () => void; onRerun: () => void };
};

const GRADES: { grade: ReviewGrade; label: string }[] = [
  { grade: "again", label: "Again" },
  { grade: "hard", label: "Hard" },
  { grade: "good", label: "Good" },
  { grade: "easy", label: "Easy" },
];

function whenLabel(dueAt: number, now: number): string {
  const min = Math.round((dueAt - now) / 60000);
  if (min < 60) return `in ${Math.max(1, min)} min`;
  const due = new Date(dueAt);
  const today = new Date(now);
  const tomorrow = new Date(now);
  tomorrow.setDate(today.getDate() + 1);
  if (due.toDateString() === today.toDateString()) {
    return `later today (${due.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })})`;
  }
  if (due.toDateString() === tomorrow.toDateString()) return "tomorrow";
  return due.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

export function Review({ lang = "zh", words, focus, onGrade, onUndo, fsrs = false, migration }: Props) {
  const [undoStack, setUndoStack] = useState<string[]>([]);
  const [order, setOrder] = useState<string[]>([]);
  const [forced, setForced] = useState<string | null>(focus ?? null);
  const [flipped, setFlipped] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const queue = buildReviewQueue(words.values(), Date.now(), focus);
    setOrder(queue.map((w) => w.hanzi));
    setFlipped(false);
    // Build the session once when this view mounts (parent keys by focus).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentId = pickNext(order, words, now, forced);
  const current = currentId ? words.get(currentId) : undefined;
  const gloss = current ? getGloss(current.hanzi, lang) : null;
  const counts = sessionCounts(order, words, now);

  // Learning steps are minutes long: re-check while a step is pending.
  const pendingLearning = useMemo(
    () => order.some((h) => {
      const w = words.get(h);
      return w && isLearning(w) && (w.dueAt ?? 0) > now;
    }),
    [order, words, now],
  );
  useEffect(() => {
    if (!pendingLearning || current) return;
    const id = window.setInterval(() => setNow(Date.now()), 15000);
    return () => window.clearInterval(id);
  }, [pendingLearning, current]);

  const previews = useMemo(() => (current ? gradeLabels(current, now, fsrs) : null), [current, now, fsrs]);

  const cardNote = useMemo(() => {
    if (!current) return "";
    if (current.phase === "new") return "New card";
    if (current.phase === "learning") return "Learning";
    if (current.phase === "relearning") return "Relearning";
    if (current.dueAt != null && current.dueAt > now) return "Not due yet · practice";
    return `Review · every ${formatDelay(now, current.dueAt, current.intervalDays, "review")}`;
  }, [current, now]);

  function grade(next: ReviewGrade) {
    if (!current) return;
    onGrade(current.hanzi, next);
    setUndoStack((prev) => [...prev, current.hanzi]);
    setOrder((prev) => [...prev.filter((h) => h !== current.hanzi), current.hanzi]);
    if (forced === current.hanzi) setForced(null);
    setFlipped(false);
    setNow(Date.now());
  }

  function undo() {
    const hanzi = undoStack[undoStack.length - 1];
    if (!hanzi || !onUndo || !onUndo(hanzi)) return;
    setUndoStack((prev) => prev.slice(0, -1));
    setForced(hanzi);
    setOrder((prev) => (prev.includes(hanzi) ? prev : [hanzi, ...prev]));
    setFlipped(false);
    setNow(Date.now());
  }

  // Keyboard: Space/Enter show, 1-4 grade, U / Ctrl+Z undo. Stays out of the way while typing.
  const keyState = useRef({ hasCard: false, flipped: false, canUndo: false });
  keyState.current = { hasCard: !!current, flipped, canUndo: undoStack.length > 0 && !!onUndo };
  const actions = useRef({ grade, undo, reveal: () => setFlipped(true) });
  actions.current = { grade, undo, reveal: () => setFlipped(true) };
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const action = reviewKeyAction(e, keyState.current);
      if (!action) return;
      e.preventDefault();
      if (action.type === "reveal") actions.current.reveal();
      else if (action.type === "grade") actions.current.grade(action.grade);
      else actions.current.undo();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const doneInfo = useMemo(() => {
    if (current) return null;
    const all = [...words.values()];
    const next = nextDueAt(all, now);
    const waiting = all.filter(isNewCard).length;
    const introduced = newCardsIntroducedToday(all, now);
    const soonLearning = all
      .filter((w) => isLearning(w) && w.dueAt != null && w.dueAt > now)
      .reduce<number | null>((m, w) => (m == null || (w.dueAt as number) < m ? (w.dueAt as number) : m), null);
    return { next, waiting, introduced, soonLearning };
  }, [current, words, now]);

  return (
    <div className="shell review-shell">
      <section className="hero">
        <h1>Review</h1>
        {fsrs ? (
          <p>
            Words you mark Don’t know or Barely while reading are Learning cards here, not New. Each
            card comes back right before you’d forget it (FSRS, 90% target), so gaps grow from
            minutes to days to months as you keep remembering.
          </p>
        ) : (
          <p>
            Spaced repetition for words you marked Don’t know or Barely. Cards come back only when
            they’re due: new and missed cards repeat within minutes, then the gaps grow to days,
            weeks, and months as you keep remembering them.
          </p>
        )}
      </section>

      {!current ? (
        <div className="empty-card review-done">
          <p className="review-done-title">
            {order.length ? "Done for now." : "Nothing due right now."}
          </p>
          {doneInfo?.soonLearning != null && doneInfo.soonLearning - now <= LEARN_AHEAD_MS * 3 ? (
            <p>A learning card comes back {whenLabel(doneInfo.soonLearning, now)} — this page will show it.</p>
          ) : null}
          {doneInfo?.next != null ? (
            <p>Next scheduled review: {whenLabel(doneInfo.next, now)}.</p>
          ) : null}
          {doneInfo && doneInfo.waiting > 0 ? (
            <p>
              {doneInfo.waiting} new word{doneInfo.waiting === 1 ? "" : "s"} waiting
              {doneInfo.introduced >= NEW_CARDS_PER_DAY
                ? ` — today’s ${NEW_CARDS_PER_DAY} new cards are done, more tomorrow.`
                : "."}
            </p>
          ) : (
            <p>Mark words Don’t know or Barely while reading to add cards.</p>
          )}
        </div>
      ) : (
        <>
          <p className="review-meta">
            <span className="review-count new">{counts.fresh} New</span>
            <span className="review-count learning">{counts.learning} Learning</span>
            <span className="review-count due">{counts.review} Due</span>
            <span className="review-note">{cardNote}</span>
          </p>
          <button
            type="button"
            className={`review-card${flipped ? " flipped" : ""}`}
            onClick={() => setFlipped(true)}
          >
            <div className="review-hanzi">{current.hanzi}</div>
            {flipped && gloss ? (
              <div className="review-back">
                {lang === "zh" && gloss.pinyin ? <div className="review-pinyin">{gloss.pinyin}</div> : null}
                <div className="review-en">{gloss.english}</div>
              </div>
            ) : (
              <div className="review-prompt">{lang === "en" ? "Show Chinese meaning" : "Show pinyin and English"}</div>
            )}
          </button>
          {flipped ? (
            <div className="grade-row">
              {GRADES.map(({ grade: g, label }) => (
                <button key={g} type="button" className={`grade ${g}`} onClick={() => grade(g)}>
                  <span className="grade-label">
                    {label}
                    <kbd className="grade-key" aria-hidden="true">{KEY_OF_GRADE[g]}</kbd>
                  </span>
                  {previews?.[g] ? <span className="grade-when">{previews[g]}</span> : null}
                </button>
              ))}
            </div>
          ) : null}
        </>
      )}
      {undoStack.length > 0 && onUndo ? (
        <p className="review-undo-row">
          <button type="button" className="review-undo" onClick={undo}>
            ↶ Undo last grade <kbd className="grade-key" aria-hidden="true">U</kbd>
          </button>
        </p>
      ) : null}
      {current ? (
        <p className="review-keys-hint">
          <kbd>Space</kbd> show · <kbd>1</kbd> Again · <kbd>2</kbd> Hard · <kbd>3</kbd> Good · <kbd>4</kbd> Easy · <kbd>U</kbd> undo
        </p>
      ) : null}
      {migration ? <MigrationPanel words={words} now={now} migration={migration} /> : null}
    </div>
  );
}

/** TEST preview only: what the SM-2 -> FSRS migration did to the sample cards, with restore and re-run. */
function MigrationPanel({
  words,
  now,
  migration,
}: {
  words: Map<string, WordRecord>;
  now: number;
  migration: NonNullable<Props["migration"]>;
}) {
  const live = reviewCounts(words.values(), now);
  const r = migration.state?.report;
  return (
    <section className="review-migration" data-testid="fsrs-migration">
      <h2>
        FSRS migration <span className="tracker-test-badge">TEST · sample data</span>
      </h2>
      {r ? (
        <>
          <p data-testid="fsrs-before">
            Before: <b>{r.before.new}</b> New · <b>{r.before.learning}</b> Learning · <b>{r.before.due}</b> Due
          </p>
          <p data-testid="fsrs-after">
            After: <b>{r.after.new}</b> New · <b>{r.after.learning}</b> Learning · <b>{r.after.due}</b> Due
          </p>
          <p className="muted">
            {r.fixedNew} reading-marked cards moved from New to Learning · {r.mapped} scheduled cards mapped (due dates kept) ·{" "}
            {r.unchanged} untouched · {r.total} total. Backup taken first on this device.
          </p>
        </>
      ) : (
        <p data-testid="fsrs-before">
          Restored to the backup (SM-2 state): <b>{live.new}</b> New · <b>{live.learning}</b> Learning · <b>{live.due}</b> Due
        </p>
      )}
      <p className="review-migration-actions">
        <button type="button" onClick={migration.onRestore} disabled={!r}>
          Restore backup (undo migration)
        </button>
        <button type="button" onClick={migration.onRerun} disabled={!!r}>
          Run migration again
        </button>
      </p>
    </section>
  );
}
