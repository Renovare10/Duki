import type {
  BackupFile,
  LibraryText,
  ReaderSettings,
  ReadingSession,
  WordEvent,
  WordRecord,
} from "../types";
import { normalizeEvent } from "./history";
import { normalizeText } from "./text";
import { normalizeShelfFlags } from "./shelf-state";
import { isWorkRowId } from "./works";
import { normalizeWord } from "./word";
import { incomingWins } from "./word-merge";
import { packSnapshot } from "./sync";
import { assertNewStories, assertStorageLimit, assertTextOnlyPayload, changedStories, LOCAL_STORAGE_BYTES } from "./storage-policy";

const DB_NAME = "duki";
export const DB_VERSION = 6;

const STORES = ["words", "texts", "sessions", "settings"] as const;
/** v6: append-only word history for Stats. Kept out of STORES so sync/import paths are unchanged. */
const EVENTS = "events";

export const DEFAULT_SETTINGS: ReaderSettings = {
  fontFamily: "serif",
  fontSize: 28,
  theme: "paper",
  highlightStyle: "color-coded",
  textWidth: "medium",
};

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (event) => {
      const db = req.result;
      const tx = req.transaction;
      if (!tx) return;
      if (!db.objectStoreNames.contains("words")) {
        db.createObjectStore("words", { keyPath: "hanzi" });
      }
      if (!db.objectStoreNames.contains("texts")) {
        db.createObjectStore("texts", { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains("sessions")) {
        db.createObjectStore("sessions", { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains("settings")) {
        db.createObjectStore("settings", { keyPath: "key" });
      }
      if (!db.objectStoreNames.contains(EVENTS)) {
        db.createObjectStore(EVENTS, { keyPath: "id" });
      }
      if (event.oldVersion < 2) {
        migrateStore(tx.objectStore("words"), (value) => {
          if (!value || typeof value !== "object" || !("hanzi" in value)) return null;
          return normalizeWord(value as WordRecord);
        });
      }
      if (event.oldVersion < 5) {
        migrateStore(tx.objectStore("texts"), (value) => {
          if (!value || typeof value !== "object" || !("id" in value) || !("body" in value)) {
            return null;
          }
          return normalizeText(value as LibraryText);
        });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function migrateStore(
  store: IDBObjectStore,
  map: (value: unknown) => unknown,
): void {
  const cursorReq = store.openCursor();
  cursorReq.onsuccess = () => {
    const cursor = cursorReq.result;
    if (!cursor) return;
    const next = map(cursor.value);
    if (next) cursor.update(next);
    cursor.continue();
  };
}

function reqToPromise<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function txDone(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

export async function loadAll(): Promise<{
  words: WordRecord[];
  texts: LibraryText[];
  sessions: ReadingSession[];
  settings: ReaderSettings;
  events: WordEvent[];
}> {
  const db = await openDb();
  const tx = db.transaction([...STORES, EVENTS], "readonly");
  const wordsRaw = await reqToPromise(
    tx.objectStore("words").getAll() as IDBRequest<WordRecord[]>,
  );
  const textsRaw = await reqToPromise(
    tx.objectStore("texts").getAll() as IDBRequest<LibraryText[]>,
  );
  const sessionsRaw = await reqToPromise(
    tx.objectStore("sessions").getAll() as IDBRequest<ReadingSession[]>,
  );
  const settingsRow = await reqToPromise(
    tx.objectStore("settings").get("reader") as IDBRequest<{ key: string } & ReaderSettings | undefined>,
  );
  const eventsRaw = await reqToPromise(
    tx.objectStore(EVENTS).getAll() as IDBRequest<unknown[]>,
  );
  await txDone(tx);
  db.close();
  return {
    words: wordsRaw.map((w) => normalizeWord(w)),
    texts: textsRaw.map((t) => normalizeText(t)),
    sessions: (sessionsRaw || []).filter((s) => s?.id && s.textId),
    settings: normalizeSettings(settingsRow),
    events: (eventsRaw || [])
      .map((e) => normalizeEvent(e))
      .filter((e): e is WordEvent => e !== null)
      .sort((a, b) => a.at - b.at),
  };
}

/** Just the reader settings row: fast, so the theme doesn't wait for the full load. */
export async function loadSettings(): Promise<ReaderSettings> {
  const db = await openDb();
  const tx = db.transaction("settings", "readonly");
  const row = await reqToPromise(
    tx.objectStore("settings").get("reader") as IDBRequest<{ key: string } & ReaderSettings | undefined>,
  );
  await txDone(tx);
  db.close();
  return normalizeSettings(row);
}

export function normalizeSettings(raw: Partial<ReaderSettings> | undefined): ReaderSettings {
  const fontFamily =
    raw?.fontFamily === "sans" || raw?.fontFamily === "system" || raw?.fontFamily === "serif"
      ? raw.fontFamily
      : DEFAULT_SETTINGS.fontFamily;
  const fontSize =
    typeof raw?.fontSize === "number" && Number.isFinite(raw.fontSize)
      ? Math.min(96, Math.max(18, Math.round(raw.fontSize)))
      : DEFAULT_SETTINGS.fontSize;
  const theme = raw?.theme === "night" || raw?.theme === "paper" ? raw.theme : DEFAULT_SETTINGS.theme;
  const out: ReaderSettings = { fontFamily, fontSize, theme };
  out.highlightStyle = raw?.highlightStyle === "normal" ? "normal" : "color-coded";
  out.textWidth = raw?.textWidth === "narrow" || raw?.textWidth === "wide" || raw?.textWidth === "full"
    ? raw.textWidth : "medium";
  if (typeof raw?.readerSetAt === "number" && Number.isFinite(raw.readerSetAt) && raw.readerSetAt > 0) {
    out.readerSetAt = raw.readerSetAt;
  }
  if (typeof raw?.themeSetAt === "number" && Number.isFinite(raw.themeSetAt) && raw.themeSetAt > 0) {
    out.themeSetAt = raw.themeSetAt;
  }
  if ((raw?.language === "en" || raw?.language === "zh") && typeof raw.languageSetAt === "number" && Number.isFinite(raw.languageSetAt) && raw.languageSetAt > 0) {
    out.language = raw.language;
    out.languageSetAt = raw.languageSetAt;
  }
  return out;
}

export async function putWord(record: WordRecord): Promise<void> {
  const db = await openDb();
  const tx = db.transaction("words", "readwrite");
  tx.objectStore("words").put(normalizeWord(record));
  await txDone(tx);
  db.close();
}

/** Put many words in one transaction (used by the FSRS migration and its restore). */
export async function putWords(records: WordRecord[]): Promise<void> {
  if (!records.length) return;
  const db = await openDb();
  const tx = db.transaction("words", "readwrite");
  const store = tx.objectStore("words");
  for (const record of records) store.put(normalizeWord(record));
  await txDone(tx);
  db.close();
}

/** Device-local bookkeeping rows (backups, migration flags). Kept in the settings store under "meta:" keys; never synced or exported. */
export async function loadMeta<T>(key: string): Promise<T | null> {
  const db = await openDb();
  const tx = db.transaction("settings", "readonly");
  const row = await reqToPromise(tx.objectStore("settings").get("meta:" + key) as IDBRequest<{ key: string; value: T } | undefined>);
  await txDone(tx);
  db.close();
  return row ? row.value : null;
}

export async function saveMeta<T>(key: string, value: T): Promise<void> {
  const db = await openDb();
  const tx = db.transaction("settings", "readwrite");
  tx.objectStore("settings").put({ key: "meta:" + key, value });
  await txDone(tx);
  db.close();
}

/** Remove one Stats history row (used only when undoing the review grade that wrote it). */
export async function deleteEvent(id: string): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(EVENTS, "readwrite");
  tx.objectStore(EVENTS).delete(id);
  await txDone(tx);
  db.close();
}

/** Append one Stats history row. Never synced; safe to lose. */
export async function putEvent(event: WordEvent): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(EVENTS, "readwrite");
  tx.objectStore(EVENTS).put(event);
  await txDone(tx);
  db.close();
}

export async function putText(text: LibraryText): Promise<void> {
  const db = await openDb();
  const tx = db.transaction("texts", "readwrite");
  tx.objectStore("texts").put(normalizeText(text));
  await txDone(tx);
  db.close();
}

export async function deleteText(id: string): Promise<void> {
  const db = await openDb();
  const tx = db.transaction("texts", "readwrite");
  tx.objectStore("texts").delete(id);
  await txDone(tx);
  db.close();
}

export async function putSession(session: ReadingSession): Promise<void> {
  const db = await openDb();
  const tx = db.transaction("sessions", "readwrite");
  tx.objectStore("sessions").put(session);
  await txDone(tx);
  db.close();
}

export async function putSettings(settings: ReaderSettings): Promise<void> {
  const db = await openDb();
  const tx = db.transaction("settings", "readwrite");
  tx.objectStore("settings").put({ key: "reader", ...normalizeSettings(settings) });
  await txDone(tx);
  db.close();
}

/** Write a merged account snapshot without deleting catalog rows that aren't in it. */
export async function applySyncState(input: {
  words: WordRecord[];
  texts: LibraryText[];
  sessions: ReadingSession[];
  settings: ReaderSettings | null;
}): Promise<void> {
  const db = await openDb();
  const tx = db.transaction([...STORES], "readwrite");
  const wordStore = tx.objectStore("words");
  const textStore = tx.objectStore("texts");
  const sessionStore = tx.objectStore("sessions");
  const settingsStore = tx.objectStore("settings");
  // Last write wins per word: a synced copy never overwrites a newer local tap (one made while
  // the sync's GET was in flight would otherwise be put back to its old status).
  const storedWords = await reqToPromise(wordStore.getAll() as IDBRequest<WordRecord[]>);
  const stored = new Map(storedWords.map((w) => [w.hanzi, w]));
  for (const word of input.words) {
    if (word?.hanzi && incomingWins(stored.get(word.hanzi), word)) wordStore.put(normalizeWord(word));
  }
  for (const incoming of input.texts) {
    if (!incoming?.id) continue;
    const existing = await reqToPromise(
      textStore.get(incoming.id) as IDBRequest<LibraryText | undefined>,
    );
    const body = incoming.body?.trim() ? incoming.body : existing?.body || "";
    textStore.put(
      normalizeText({
        ...(existing || incoming),
        ...incoming,
        body,
        readAt: incoming.readAt ?? existing?.readAt ?? null,
        bookmark: incoming.bookmark ?? existing?.bookmark ?? null,
      }),
    );
  }
  for (const session of input.sessions) {
    if (session?.id && session.textId) sessionStore.put(session);
  }
  if (input.settings) {
    settingsStore.put({ key: "reader", ...normalizeSettings(input.settings) });
  }
  await txDone(tx);
  db.close();
}

export async function importBackup(
  backup: BackupFile,
  catalog: LibraryText[],
  storageCap = LOCAL_STORAGE_BYTES,
): Promise<{
  words: WordRecord[];
  texts: LibraryText[];
  sessions: ReadingSession[];
  settings: ReaderSettings;
  events: WordEvent[];
}> {
  // Validate and measure the complete upsert before opening a write transaction.
  // A rejected import cannot partially replace words, stories or settings.
  assertTextOnlyPayload(backup);
  const current = await loadAll();
  assertNewStories(backup.texts, current.texts);
  const plannedTexts = new Map(current.texts.map((text) => [text.id, text]));
  for (const text of backup.texts) plannedTexts.set(text.id, text);
  for (const sample of catalog) {
    const imported = backup.texts.find((text) => text.id === sample.id);
    plannedTexts.set(sample.id, imported
      ? { ...sample, readAt: imported.readAt, bookmark: imported.bookmark, ...normalizeShelfFlags(imported) }
      : sample);
  }
  const plannedWords = new Map(current.words.map((word) => [word.hanzi, word]));
  for (const word of backup.words) plannedWords.set(word.hanzi, word);
  const plannedSessions = new Map(current.sessions.map((session) => [session.id, session]));
  for (const session of backup.sessions ?? []) plannedSessions.set(session.id, session);
  assertStorageLimit(packSnapshot({
    words: [...plannedWords.values()], texts: [...plannedTexts.values()],
    sessions: [...plannedSessions.values()], settings: backup.settings ?? current.settings,
  }), storageCap, {
    // Restoring words/progress or stories already on this device is never blocked.
    addsStories: changedStories(backup.texts, current.texts).length > 0,
  });

  const db = await openDb();
  const tx = db.transaction([...STORES], "readwrite");
  const wordStore = tx.objectStore("words");
  const textStore = tx.objectStore("texts");
  const sessionStore = tx.objectStore("sessions");
  const settingsStore = tx.objectStore("settings");

  for (const word of backup.words) {
    if (!word?.hanzi) continue;
    if (word.status !== "unknown" && word.status !== "shaky" && word.status !== "known") {
      continue;
    }
    wordStore.put(normalizeWord(word));
  }

  const incoming = new Map<string, LibraryText>();
  for (const text of backup.texts || []) {
    // Work-chapter progress rows have no body by design; keep them.
    if (!text?.id || (!text.body && !isWorkRowId(text.id))) continue;
    incoming.set(text.id, normalizeText({ ...text, body: text.body ?? "" }));
  }
  for (const sample of catalog) {
    const existing = incoming.get(sample.id);
    if (!existing) incoming.set(sample.id, sample);
    else {
      incoming.set(sample.id, {
        ...sample,
        readAt: existing.readAt,
        bookmark: existing.bookmark,
        ...normalizeShelfFlags(existing),
      });
    }
  }
  for (const text of incoming.values()) textStore.put(text);

  for (const session of backup.sessions || []) {
    if (!session?.id || !session.textId) continue;
    sessionStore.put(session);
  }
  if (backup.settings) {
    settingsStore.put({ key: "reader", ...normalizeSettings(backup.settings) });
  }

  await txDone(tx);
  db.close();
  return loadAll();
}

export function parseBackup(raw: unknown): BackupFile {
  if (!raw || typeof raw !== "object") throw new Error("Not a Duki backup file.");
  const data = raw as Partial<BackupFile>;
  if (data.app !== "duki") throw new Error("Not a Duki backup file.");
  if (data.version !== 1 && data.version !== 2) {
    throw new Error("Unsupported backup version.");
  }
  if (!Array.isArray(data.words) || !Array.isArray(data.texts)) {
    throw new Error("Backup is missing words or texts.");
  }
  assertTextOnlyPayload(raw);
  return {
    app: "duki",
    version: data.version,
    exportedAt: typeof data.exportedAt === "string" ? data.exportedAt : new Date().toISOString(),
    words: data.words.map((w) => normalizeWord(w)),
    texts: data.texts
      .filter((t) => t?.id && (t.body || isWorkRowId(t.id)))
      .map((t) => normalizeText({ ...t, body: t.body ?? "" })),
    sessions: Array.isArray(data.sessions) ? data.sessions : [],
    settings: data.settings ? normalizeSettings(data.settings) : undefined,
  };
}
