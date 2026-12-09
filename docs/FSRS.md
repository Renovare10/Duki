# Review scheduler: SM-2 (live in production) and FSRS (TEST preview)

## What production uses today (SM-2, Anki style) - src/lib/sm2.ts, src/lib/word.ts, src/lib/review.ts
- Card state lives on the WordRecord in IndexedDB "words" (and syncs in the account snapshot):
  phase (new/learning/review/relearning), step, ease, intervalDays, repetitions, dueAt, lapses, introducedAt,
  plus status and the dontKnow/barely/okay counters. History rows are in the local-only "events" store.
- Learning steps 1m, 10m (relearning 10m); graduate 1 day, Easy 4 days; Hard x1.2; Easy x ease x 1.3; ease -0.2/-0.15/0/+0.15 (min 1.3); Again on a review card = lapse.
- A reader tap (Don't know / Barely / Okay) only bumped status + counters and never scheduled, so a marked word stayed
  phase "new" and showed up as New (and was limited to 20 new/day). That is the "20 new" problem.

## FSRS (this branch, TEST preview only) - ts-fsrs 6.x, desired retention 0.9, no fuzz
- src/lib/fsrs.ts wraps ts-fsrs. WordRecord gains optional stability, difficulty, lastReviewAt. The legacy fields are kept in step
  (phase<->state, dueAt<->due, intervalDays<->scheduled_days, step<->learning_steps, repetitions, lapses, ease<->difficulty)
  so Stats, sync and a rollback to SM-2 keep working.
- Reading mark -> review: Don't know = Again, Barely = Hard, Known = Good. The word becomes a Learning (or relearning) card
  at once, is never New, and does not use the new-cards-per-day limit (that limit now applies only to words with no marks and no card).
  The tap's history row carries the grade. Known on a word with no card only sets status. A second tap within 1 minute, or a Known tap on a card that is
  not due and under a day old, updates status/counters but not the schedule.
- src/lib/scheduler.ts picks SM-2 or FSRS: FSRS is on when VITE_DUKI_PREVIEW=test or VITE_DUKI_FSRS=on. Production builds are unchanged (SM-2) until that is set.
- Review screen: counts read New / Learning / Due; keys Space/Enter show, 1-4 grade, U or Ctrl/Cmd+Z undo (src/lib/review-keys.ts).

## Migration (src/lib/fsrs-migrate.ts, src/lib/fsrs-boot.ts) - runs once per device when FSRS is on
1. Backup: every word row as stored is saved first in IndexedDB settings store key "meta:fsrs-backup-v1" (never overwritten).
2. Cards SM-2 already scheduled keep due date, interval, lapses, reps; stability = interval (at 90% retention an interval of I days is a stability of I),
   difficulty from ease (2.5 -> about 5, 1.3 -> 10, 3.5 -> 1).
3. Words marked Don't know/Barely but left New are replayed from their reading history rows (or the single latest mark if no rows) and become Learning cards.
4. New-with-no-marks and Known-without-a-card words are untouched. Counters, status, introducedAt and the events store are never changed. Running twice changes nothing.
5. The before/after New/Learning/Due report is stored at "meta:fsrs-migration-v1".
Rollback: the preview shows "Restore backup (undo migration)" which puts every changed row back as backed up. In production the same restore function would be offered
as an admin/dev action, plus the exported JSON backup before release.

## Before turning FSRS on in production (needs Chad's OK)
- Take a JSON export of real data first. Old cached clients validate synced rows against a fixed key list (src/lib/storage-policy.ts) and would reject rows
  that carry stability/difficulty/lastReviewAt until they update, so ship the build that knows the keys first, then the build with VITE_DUKI_FSRS=on.
- The events store is local-only, so each device replays its own history; cards without rows fall back to the counters.
