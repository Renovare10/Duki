import type { Gloss, Language } from "../types";

type GlossaryFile = {
  maxLen: number;
  count: number;
  /** Traditional→simplified pairs packed as "學学發发". */
  t2s?: string;
  entries: Record<string, [string, string]>;
};

let entries: Record<string, [string, string]> = {};
const dict = new Set<string>();
const tradToSimp = new Map<string, string>();

export let MAX_WORD_LEN = 8;
export let GLOSSARY_SIZE = 0;

/**
 * The Mandarin dictionary (3 MB gzip) is no longer on the launch path (Dec 2026 speed work):
 * the app renders from IndexedDB first and this loads in the background, once per page.
 * The service worker keeps /glossary.json in Cache Storage, so warm launches never download it.
 */
let pending: Promise<void> | null = null;
let loaded = false;
const listeners = new Set<() => void>();

export function glossaryLoaded(): boolean {
  return loaded;
}

/** Called once when the dictionary is ready (immediately if it already is). Returns an unsubscribe. */
export function onGlossaryLoaded(cb: () => void): () => void {
  if (loaded) {
    cb();
    return () => {};
  }
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function loadGlossary(): Promise<void> {
  if (!pending) {
    pending = fetchGlossary().catch((err) => {
      pending = null; // allow a retry (offline first launch, flaky network)
      throw err;
    });
  }
  return pending;
}

async function fetchGlossary(): Promise<void> {
  const res = await fetch("/glossary.json");
  if (!res.ok) throw new Error("Could not load the dictionary.");
  const data = (await res.json()) as GlossaryFile;
  applyGlossary(data);
}

/** Exported for tests. */
export function applyGlossary(data: GlossaryFile): void {
  entries = data.entries;
  dict.clear();
  for (const key of Object.keys(entries)) dict.add(key);
  tradToSimp.clear();
  const pairs = data.t2s || "";
  for (let i = 0; i + 1 < pairs.length; i += 2) tradToSimp.set(pairs[i], pairs[i + 1]);
  MAX_WORD_LEN = data.maxLen;
  GLOSSARY_SIZE = data.count;
  loaded = true;
  for (const cb of [...listeners]) cb();
  listeners.clear();
}

/** Map traditional characters to simplified. Simplified characters pass through. */
export function toSimplified(text: string): string {
  if (tradToSimp.size === 0) return text;
  let out = "";
  for (const ch of text) out += tradToSimp.get(ch) ?? ch;
  return out;
}

export function hasWord(word: string): boolean {
  return dict.has(word);
}

/** Extra English glosses for long works, fetched when one of their chapters opens (see loadEnWorkGlosses). */
const enWorkGlosses: Record<string, string> = {};
/** Glosses for the built-in English stories; set when the lazy content chunk loads. */
let EN_GLOSSES: Record<string, string> = {};

export function setEnglishGlosses(map: Record<string, string>): void {
  EN_GLOSSES = map;
}

export function addEnglishGlosses(map: Record<string, string>): void {
  Object.assign(enWorkGlosses, map);
}

export function getGloss(word: string, lang: Language = "zh"): Gloss {
  if (lang === "en") {
    const key = word.toLowerCase();
    return { pinyin: "", english: EN_GLOSSES[key] ?? enWorkGlosses[key] ?? "—" };
  }
  const key = entries[word] ? word : toSimplified(word);
  const hit = entries[key];
  if (hit) {
    return { pinyin: hit[0], english: hit[1] || "—" };
  }

  const chars = Array.from(key);
  const parts = chars.map((ch) => entries[ch]);
  if (parts.every(Boolean)) {
    return {
      pinyin: parts.map((p) => p[0]).join(" "),
      english: parts.every((p) => p[1]) ? parts.map((p) => p[1]).join(" · ") : "—",
    };
  }

  return { pinyin: "—", english: "Not in dictionary" };
}
