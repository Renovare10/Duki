import { describe, expect, it } from "vitest";
import type { LibraryText, ReaderSettings, WordRecord } from "../types";
import { DEFAULT_SETTINGS, normalizeSettings } from "./db";
import { adoptLanguage, mandarinOnly, readLanguage, writeLanguage, wordStorageKey } from "./language";
import { mergeSettings, mergeSnapshots, packSnapshot, parseSnapshot, type SyncSnapshot } from "./sync";
import { normalizeText } from "./text";
import { withFavorite } from "./shelf-state";
import { normalizeWord } from "./word";

const mem = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
};

function word(hanzi: string): WordRecord {
  return normalizeWord({ hanzi, status: "known", updatedAt: 10 } as WordRecord);
}

function snapshot(settings: ReaderSettings, over: Partial<SyncSnapshot> = {}): SyncSnapshot {
  return { v: 1, updatedAt: 1, words: [word("你好")], texts: [], sessions: [], settings, ...over };
}

/** The wire: what PUT /me stores and GET /me returns is JSON of the snapshot. */
const wire = (s: SyncSnapshot): SyncSnapshot => parseSnapshot(JSON.parse(JSON.stringify(s)))!;

describe("English mode and reader settings for a signed-in reader", () => {
  const chosen: ReaderSettings = {
    ...DEFAULT_SETTINGS,
    fontFamily: "sans",
    fontSize: 36,
    theme: "night",
    themeSetAt: 500,
    highlightStyle: "normal",
    textWidth: "wide",
    readerSetAt: 400,
    language: "en",
    languageSetAt: 900,
  };

  it("the language and every other setting survive normalize (what IndexedDB stores on reload)", () => {
    expect(normalizeSettings(chosen)).toEqual(chosen);
  });

  it("rejects a bad language or one with no time stamp", () => {
    expect(normalizeSettings({ ...chosen, language: "fr" as never }).language).toBeUndefined();
    expect(normalizeSettings({ ...chosen, languageSetAt: undefined }).language).toBeUndefined();
  });

  it("comes back after sign-out and sign-in on the same device (local copies are kept)", () => {
    const storage = mem();
    writeLanguage(storage, "en");
    expect(readLanguage(storage)).toBe("en"); // sign-out does not touch it
    const stored = normalizeSettings(JSON.parse(JSON.stringify(chosen)));
    expect(stored.language).toBe("en");
    expect(stored.fontSize).toBe(36);
  });

  it("round-trips through the account snapshot to a brand-new device", () => {
    const pushed = wire(packSnapshot({ words: [word("你好")], texts: [], sessions: [], settings: chosen, now: 5 }));
    expect(pushed.settings).toEqual(chosen);
    // the other device has defaults and never chose anything
    const fresh = snapshot(normalizeSettings(undefined), { words: [], updatedAt: 0 });
    const merged = mergeSnapshots(fresh, pushed);
    expect(merged.settings?.language).toBe("en");
    expect(merged.settings?.fontFamily).toBe("sans");
    expect(merged.settings?.fontSize).toBe(36);
    expect(merged.settings?.theme).toBe("night");
    expect(merged.settings?.textWidth).toBe("wide");
    expect(merged.settings?.highlightStyle).toBe("normal");
    expect(adoptLanguage(merged.settings, "zh")).toBe("en");
    expect(adoptLanguage(merged.settings, "en")).toBeNull();
  });

  it("the most recent choice wins, in either direction", () => {
    const a = snapshot({ ...chosen, language: "en", languageSetAt: 900 });
    const b = snapshot({ ...chosen, language: "zh", languageSetAt: 1200 });
    expect(mergeSnapshots(a, b).settings?.language).toBe("zh");
    expect(mergeSnapshots(b, a).settings?.language).toBe("zh");
    // even when the other side has the richer lexicon
    const richer = snapshot({ ...chosen, language: "zh", languageSetAt: 100 }, { words: [word("你好"), word("再见")] });
    expect(mergeSnapshots(richer, a).settings?.language).toBe("en");
  });

  it("an older client that drops the field does not erase the account's choice", () => {
    const old = snapshot({ ...DEFAULT_SETTINGS, fontSize: 30 });
    expect(mergeSettings(chosen, old)?.language).toBe("en");
    expect(mergeSettings(old, chosen)?.language).toBe("en");
    expect(adoptLanguage({}, "en")).toBeNull();
    expect(adoptLanguage(null, "zh")).toBeNull();
  });
});

describe("what does NOT sync (reported, unchanged)", () => {
  it("English words, stories, sessions, favorites and hidden state stay on the device", () => {
    const en: LibraryText = withFavorite(normalizeText({ id: "en-1", lang: "en", title: "The Cat", body: "A cat sleeps.", readAt: null, bookmark: null }), true, 5);
    const zh: LibraryText = withFavorite(normalizeText({ id: "zh-1", title: "猫", body: "猫在睡觉。", readAt: null, bookmark: null }), true, 5);
    const out = mandarinOnly({
      words: [word("猫"), { ...word("cat"), hanzi: wordStorageKey("en", "cat") }],
      texts: [en, zh],
      sessions: [{ id: "s1", textId: "en-1", finishedAt: 1, uniqueUnknown: 0, uniqueShaky: 0, durationMs: null }],
    });
    expect(out.texts.map((t) => t.id)).toEqual(["zh-1"]);
    expect(out.words.map((w) => w.hanzi)).toEqual(["猫"]);
    expect(out.sessions).toEqual([]);
    // Mandarin favorite does travel
    expect(out.texts[0].favorite).toBe(true);
  });
});
