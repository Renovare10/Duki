import type { Language, TextScore } from "../types";

/**
 * Small device-local caches that keep slow or network work off the launch path (Dec 2026 speed
 * work). Nothing here syncs or reaches a backup: it is all rebuilt on its own if cleared.
 */

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function store(): Store | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

/* ---------- Library scores from the last session ---------- */

const SCORE_KEY = (lang: Language) => `duki.scoreSnap.${lang}`;

type Packed = [number, number, number, number, number, number, number];

/**
 * Home needs a score per card, and real scores need the 3 MB dictionary. Until it has loaded,
 * cards show the scores from the last session on this device (same statuses unless another
 * device synced since), so the shelves appear complete and don't reshuffle.
 */
export function readScoreSnapshot(lang: Language, storage: Store | null = store()): Map<string, TextScore> {
  const map = new Map<string, TextScore>();
  try {
    const raw = storage?.getItem(SCORE_KEY(lang));
    if (!raw) return map;
    const data = JSON.parse(raw) as { v: number; s: Record<string, Packed> };
    if (data?.v !== 1 || !data.s) return map;
    for (const [id, p] of Object.entries(data.s)) {
      if (!Array.isArray(p) || p.length !== 7) continue;
      const [total, known, shaky, unknown, unique, uniqueUnknown, uniqueShaky] = p;
      const knownPct = total === 0 ? 0 : known / total;
      map.set(id, { total, known, shaky, unknown, knownPct, unknownLoad: total === 0 ? 0 : 1 - knownPct, unique, uniqueUnknown, uniqueShaky });
    }
  } catch {
    /* corrupt or blocked: start without */
  }
  return map;
}

export function writeScoreSnapshot(lang: Language, scores: Map<string, TextScore>, storage: Store | null = store()): void {
  const s: Record<string, Packed> = {};
  for (const [id, x] of scores) s[id] = [x.total, x.known, x.shaky, x.unknown, x.unique, x.uniqueUnknown, x.uniqueShaky];
  try {
    storage?.setItem(SCORE_KEY(lang), JSON.stringify({ v: 1, s }));
  } catch {
    /* quota: next launch just waits for the dictionary */
  }
}

/* ---------- Random Wikipedia row ---------- */

const WIKI_KEY = "duki.randomWiki";
export const RANDOM_WIKI_TTL_MS = 24 * 60 * 60 * 1000;

/** Titles from the last random-Wikipedia call, and whether they are due for a refresh. */
export function readRandomWiki(now = Date.now(), storage: Store | null = store()): { titles: string[]; stale: boolean } {
  try {
    const raw = storage?.getItem(WIKI_KEY);
    if (!raw) return { titles: [], stale: true };
    const data = JSON.parse(raw) as { at: number; titles: string[] };
    const titles = Array.isArray(data?.titles) ? data.titles.filter((t) => typeof t === "string") : [];
    return { titles, stale: !(typeof data?.at === "number" && now - data.at < RANDOM_WIKI_TTL_MS) };
  } catch {
    return { titles: [], stale: true };
  }
}

export function writeRandomWiki(titles: string[], now = Date.now(), storage: Store | null = store()): void {
  try {
    storage?.setItem(WIKI_KEY, JSON.stringify({ at: now, titles }));
  } catch {
    /* ignore */
  }
}

/* ---------- Scheduling ---------- */

/** Run when the browser is idle (or after `timeout` ms at the latest). */
export function whenIdle(cb: () => void, timeout = 2000): void {
  const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
  if (typeof w.requestIdleCallback === "function") w.requestIdleCallback(cb, { timeout });
  else window.setTimeout(cb, Math.min(timeout, 200));
}

/* ---------- Persistent storage ---------- */

/**
 * Ask the browser not to evict this origin's IndexedDB under storage pressure (guest progress
 * lives only there). Chrome grants it silently to sites used often or installed; it never prompts.
 */
export async function requestPersistentStorage(storage: Store | null = store()): Promise<boolean | null> {
  try {
    const s = navigator.storage;
    if (!s || typeof s.persist !== "function") return null;
    if (typeof s.persisted === "function" && (await s.persisted())) return true;
    // Chrome may grant later as the site gets used more; Firefox shows a prompt, so ask weekly at most.
    const last = Number(storage?.getItem("duki.persistAskedAt") || 0);
    if (Date.now() - last < 7 * 24 * 60 * 60 * 1000) return false;
    storage?.setItem("duki.persistAskedAt", String(Date.now()));
    return await s.persist();
  } catch {
    return null;
  }
}
