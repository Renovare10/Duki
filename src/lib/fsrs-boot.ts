import type { WordEvent, WordRecord } from "../types";
import { loadMeta, putEvent, putWords, saveMeta } from "./db";
import { migrateWords, restoreFromBackup, type FsrsBackup, type FsrsMigrationState } from "./fsrs-migrate";
import { previewSampleCards } from "./preview-cards";

const BACKUP_KEY = "fsrs-backup-v1";
const STATE_KEY = "fsrs-migration-v1";
const SEEDED_KEY = "preview-cards-v1";

export type FsrsBoot = {
  words: WordRecord[];
  events: WordEvent[];
  state: FsrsMigrationState | null;
};

/**
 * Run once per device when FSRS is on. Order: (preview only) seed sample cards -> back up every
 * word row as it is -> migrate -> write only the changed rows -> record the before/after report.
 * The backup is written before any change and never overwritten; history rows are never touched.
 */
export async function bootFsrs(
  loaded: { words: WordRecord[]; events: WordEvent[] },
  opts: { seedSample: boolean; now?: number },
): Promise<FsrsBoot> {
  const now = opts.now ?? Date.now();
  let words = loaded.words;
  let events = loaded.events;
  if (opts.seedSample && !(await loadMeta(SEEDED_KEY))) {
    const sample = previewSampleCards(now);
    const have = new Set(words.map((w) => w.hanzi));
    const add = sample.words.filter((w) => !have.has(w.hanzi));
    await putWords(add);
    for (const e of sample.events) await putEvent(e);
    await saveMeta(SEEDED_KEY, now);
    words = [...words, ...add];
    events = [...events, ...sample.events].sort((a, b) => a.at - b.at);
  }
  const done = await loadMeta<FsrsMigrationState>(STATE_KEY);
  if (done) return { words, events, state: done };

  if (!(await loadMeta<FsrsBackup>(BACKUP_KEY))) {
    await saveMeta<FsrsBackup>(BACKUP_KEY, { v: 1, at: now, words });
  }
  const { changed, report } = migrateWords(words, events, now);
  await putWords(changed);
  const state: FsrsMigrationState = { report, backupAt: now };
  await saveMeta(STATE_KEY, state);
  const byHanzi = new Map(changed.map((w) => [w.hanzi, w]));
  return { words: words.map((w) => byHanzi.get(w.hanzi) ?? w), events, state };
}

/** Put every word the migration changed back exactly as the backup had it, and clear the "done" flag. */
export async function restoreFsrsBackup(current: WordRecord[], now = Date.now()): Promise<WordRecord[] | null> {
  const backup = await loadMeta<FsrsBackup>(BACKUP_KEY);
  if (!backup) return null;
  const rows = restoreFromBackup(backup, current).map((w) => ({ ...w, updatedAt: Math.max(w.updatedAt, now) }));
  await putWords(rows);
  await saveMeta(STATE_KEY, null);
  const byHanzi = new Map(rows.map((w) => [w.hanzi, w]));
  return current.map((w) => byHanzi.get(w.hanzi) ?? w);
}

/** Run the migration again after a restore (preview "Run migration" button). */
export async function rerunFsrsMigration(current: WordRecord[], events: WordEvent[], now = Date.now()): Promise<FsrsBoot> {
  return bootFsrs({ words: current, events }, { seedSample: false, now });
}
