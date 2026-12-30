# Review scheduler: FSRS (default) with SM-2 kept as a fallback

## Before FSRS (SM-2, Anki style) - src/lib/sm2.ts, src/lib/word.ts, src/lib/review.ts
- Card state lives on the WordRecord in IndexedDB "words" (and syncs in the account snapshot):
  phase (new/learning/review/relearning), step, ease, intervalDays, repetitions, dueAt, lapses, introducedAt,
  plus status and the dontKnow/barely/okay counters. History rows are in the local-only "events" store.
- A reader tap (Don't know / Barely / Okay) only bumped status + counters and never scheduled, so a marked word stayed
  phase "new" and showed up as New (and was limited to 20 new/day). That is the "20 new" problem.

## FSRS - ts-fsrs 6.x, desired retention 0.9, no fuzz
- src/lib/fsrs.ts wraps ts-fsrs. WordRecord gains optional stability, difficulty, lastReviewAt. The legacy fields are kept in step
  (phase<->state, dueAt<->due, intervalDays<->scheduled_days, step<->learning_steps, repetitions, lapses, ease<->difficulty)
  so Stats, sync, older clients and a rollback to SM-2 keep working.
- Reading mark -> review: Don't know = Again, Barely = Hard, Known = Good. The word becomes a Learning (or relearning) card
  at once, is never New, and does not use the new-cards-per-day limit. The tap's history row carries the grade.
  Known on a word with no card only sets status. A second tap within 1 minute, or a Known tap on a card that is
  not due and under a day old, updates status/counters but not the schedule.
- src/lib/scheduler.ts: FSRS is ON by default. A build made with VITE_DUKI_FSRS=off is the kill switch back to SM-2.
- Review screen: counts read New / Learning / Due; grade buttons show FSRS intervals.

## Migration (src/lib/fsrs-migrate.ts, src/lib/fsrs-boot.ts) - runs once per device on first start with FSRS
1. Backup: every word row as stored is saved first in IndexedDB settings store key "meta:fsrs-backup-v1" (never overwritten, never synced or exported).
2. Cards SM-2 already scheduled keep due date, interval, lapses, reps, counters and updatedAt; stability = interval (at 90% retention
   an interval of I days is a stability of I), difficulty from ease (2.5 -> about 5, 1.3 -> 10, 3.5 -> 1).
3. Words marked Don't know/Barely but left New are replayed from their reading history rows (or the single latest mark if no rows) and become Learning cards.
4. New-with-no-marks and Known-without-a-card words are untouched. Counters, status, introducedAt and the events store are never changed. Running twice changes nothing.
5. The before/after New/Learning/Due report is stored at "meta:fsrs-migration-v1".
Rollback: restoreFsrsBackup() in fsrs-boot.ts puts every changed row back as backed up (console/admin only, no button).

## Sync safety with devices that have not updated yet
- The duki-sync Lambda allowlist (portfolio-infra duki-sync-lambda/policy.mjs) must accept stability/difficulty/lastReviewAt and
  favorite/favoriteAt BEFORE this ships; src/lib/storage-policy.ts mirrors it and src/lib/fsrs-favs-release.test.ts checks both lists.
- Sync replaces whole word rows (newer updatedAt wins). An old client drops the FSRS fields; when it changes a card, its SM-2 row wins
  and FSRS re-derives the state from that row's interval/ease (no stale state survives). When an old client only echoes the same row
  back (same updatedAt, same schedule), keepFsrsOnTie (src/lib/word-merge.ts) keeps the FSRS state.
- Favorites merge by favoriteAt (newer change wins), so a row from an old client with no heart fields never drops a heart.
