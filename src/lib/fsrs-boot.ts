import type { WordEvent, WordRecord } from "../types";
import { loadMeta, putWords, saveMeta } from "./db";
import { migrateWords, restoreFromBackup, type FsrsBackup, type FsrsMigrationState } from "./fsrs-migrate";

const BACKUP_KEY = "fsrs-backup-v1";
const STATE_KEY = "fsrs-migration-v1";

export type FsrsBoot = {
  words: WordRecord[];
  state: FsrsMigrationState | null;
};

/**
 * Run once per device when FSRS is on. Order: back up every word row as it is -> migrate ->
 * write only the changed rows -> record the before/after report. The backup is written before
 * any change and never overwritten; history rows are never touched. Running it again is a no-op.
 */
export async function bootFsrs(
  loaded: { words: WordRecord[]; events: WordEvent[] },
  opts: { now?: number } = {},
): Promise<FsrsBoot> {
  const now = opts.now ?? Date.now();
  const words = loaded.words;
  const done = await loadMeta<FsrsMigrationState>(STATE_KEY);
  if (done) return { words, state: done };

  if (!(await loadMeta<FsrsBackup>(BACKUP_KEY))) {
    await saveMeta<FsrsBackup>(BACKUP_KEY, { v: 1, at: now, words });
  }
  const { changed, report } = migrateWords(words, loaded.events, now);
  await putWords(changed);
  const state: FsrsMigrationState = { report, backupAt: now };
  await saveMeta(STATE_KEY, state);
  const byHanzi = new Map(changed.map((w) => [w.hanzi, w]));
  return { words: words.map((w) => byHanzi.get(w.hanzi) ?? w), state };
}

/**
 * Rollback aid (not wired to any button): put every word the migration changed back exactly as the
 * device backup had it, and clear the "done" flag. Run from the console only if a rollback needs it.
 */
export async function restoreFsrsBackup(current: WordRecord[], now = Date.now()): Promise<WordRecord[] | null> {
  const backup = await loadMeta<FsrsBackup>(BACKUP_KEY);
  if (!backup) return null;
  const rows = restoreFromBackup(backup, current).map((w) => ({ ...w, updatedAt: Math.max(w.updatedAt, now) }));
  await putWords(rows);
  await saveMeta(STATE_KEY, null);
  const byHanzi = new Map(rows.map((w) => [w.hanzi, w]));
  return current.map((w) => byHanzi.get(w.hanzi) ?? w);
}
