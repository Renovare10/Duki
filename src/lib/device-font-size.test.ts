import { describe, expect, it } from "vitest";
import {
  DEVICE_FONT_SIZE_KEY,
  readDeviceFontSize,
  seedDeviceFontSize,
  withDeviceFontSize,
  writeDeviceFontSize,
} from "./device-font-size";
import { mergeSnapshots, type SyncSnapshot } from "./sync";
import type { ReaderSettings } from "../types";

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
  };
}

const base: ReaderSettings = { fontFamily: "serif", fontSize: 28, theme: "paper" };

function snapshot(settings: ReaderSettings, updatedAt: number, known = 0): SyncSnapshot {
  return {
    v: 1,
    updatedAt,
    words: Array.from({ length: known }, (_, i) => ({ hanzi: "字" + i, status: "known", updatedAt })) as SyncSnapshot["words"],
    texts: [],
    sessions: [],
    settings,
  };
}

describe("device font size", () => {
  it("changing font size persists across reloads on a device", () => {
    const store = memoryStorage();
    seedDeviceFontSize(base.fontSize, store); // first load
    writeDeviceFontSize(40, store); // user moves the Size slider
    // "Reload": a fresh read of storage, then the settings row is loaded from IndexedDB.
    expect(readDeviceFontSize(store)).toBe(40);
    expect(withDeviceFontSize({ ...base, fontSize: 28 }, store).fontSize).toBe(40);
  });

  it("a device with no saved size adopts the size it already shows", () => {
    const store = memoryStorage();
    expect(seedDeviceFontSize(34, store)).toBe(34);
    expect(store.data.get(DEVICE_FONT_SIZE_KEY)).toBe("34");
    // Seeding again never replaces a saved size.
    expect(seedDeviceFontSize(20, store)).toBe(34);
  });

  it("ignores junk or blocked storage and falls back to the stored setting", () => {
    expect(readDeviceFontSize(memoryStorage({ [DEVICE_FONT_SIZE_KEY]: "abc" }))).toBeNull();
    expect(withDeviceFontSize({ ...base }, memoryStorage({ [DEVICE_FONT_SIZE_KEY]: "abc" })).fontSize).toBe(28);
    expect(readDeviceFontSize(memoryStorage({ [DEVICE_FONT_SIZE_KEY]: "500" }))).toBe(96);
    const blocked = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); } };
    expect(readDeviceFontSize(blocked)).toBeNull();
    expect(() => writeDeviceFontSize(30, blocked)).not.toThrow();
    expect(withDeviceFontSize({ ...base }, null).fontSize).toBe(28);
  });

  it("inbound cloud sync from another device does not overwrite this device's font size, other settings still sync", () => {
    const phone = memoryStorage();
    writeDeviceFontSize(44, phone); // phone user picked 44

    // Computer pushed a newer reader choice: size 20, sans font, full width, night theme.
    const local = snapshot({ ...base, fontSize: 44, readerSetAt: 100 }, 100, 5);
    const remote = snapshot(
      { fontFamily: "sans", fontSize: 20, theme: "night", themeSetAt: 300, highlightStyle: "normal", textWidth: "full", readerSetAt: 300 },
      300,
      9,
    );
    const merged = mergeSnapshots(local, remote);
    // sync.ts itself still merges font size from the other device (unchanged)...
    expect(merged.settings?.fontSize).toBe(20);
    // ...but what the device shows keeps its own size, while the other synced fields arrive.
    const shown = withDeviceFontSize(merged.settings!, phone);
    expect(shown.fontSize).toBe(44);
    expect(shown.fontFamily).toBe("sans");
    expect(shown.textWidth).toBe("full");
    expect(shown.highlightStyle).toBe("normal");
    expect(shown.theme).toBe("night");
    expect(merged.words).toHaveLength(9);
  });

  it("a device that never saved a size keeps today's synced behavior", () => {
    const fresh = memoryStorage();
    expect(withDeviceFontSize({ ...base, fontSize: 20 }, fresh).fontSize).toBe(20);
  });
});
