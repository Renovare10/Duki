import type { ReaderSettings } from "../types";

/**
 * Reader font size is per device (Chad, Dec 28 2026): it lives in this browser's localStorage
 * and is never taken from the synced account settings. The synced IndexedDB settings row still
 * carries a fontSize for backups and older clients; the device value simply wins on screen.
 */
export const DEVICE_FONT_SIZE_KEY = "duki.fontSize";
export const MIN_FONT_SIZE = 18;
export const MAX_FONT_SIZE = 96;
/** A phone-width screen tops out here: 96 px on a 412 px phone is about 4 characters a line. */
export const PHONE_MAX_FONT_SIZE = 48;
export const PHONE_MEDIA = "(max-width: 600px)";

/** Slider maximum for this screen. */
export function maxFontSizeFor(isPhone: boolean): number {
  return isPhone ? PHONE_MAX_FONT_SIZE : MAX_FONT_SIZE;
}

type Store = Pick<Storage, "getItem" | "setItem">;

function deviceStore(): Store | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

function validSize(value: unknown): number | null {
  const n = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
  if (typeof n !== "number" || !Number.isFinite(n)) return null;
  return Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, Math.round(n)));
}

/** This device's saved font size, or null if it has never been saved (or storage is blocked). */
export function readDeviceFontSize(storage: Pick<Store, "getItem"> | null | undefined = deviceStore()): number | null {
  try {
    const raw = storage?.getItem(DEVICE_FONT_SIZE_KEY);
    return raw == null ? null : validSize(raw);
  } catch {
    return null;
  }
}

export function writeDeviceFontSize(
  size: number,
  storage: Pick<Store, "setItem"> | null | undefined = deviceStore(),
): void {
  const n = validSize(size);
  if (n == null) return;
  try {
    storage?.setItem(DEVICE_FONT_SIZE_KEY, String(n));
  } catch {
    /* storage blocked: the size lasts for this session only */
  }
}

/**
 * First load after this change: a device with no saved size adopts the size it already shows
 * (its local settings row, or the default). Call only before a cloud sync can replace that row.
 */
export function seedDeviceFontSize(current: number, storage: Store | null | undefined = deviceStore()): number | null {
  const saved = readDeviceFontSize(storage);
  if (saved != null) return saved;
  const n = validSize(current);
  if (n != null) writeDeviceFontSize(n, storage);
  return n;
}

/** Two settings rows that differ only in font size (a per-device value that never syncs). */
export function sameExceptFontSize(a: ReaderSettings, b: ReaderSettings): boolean {
  const ra = a as unknown as Record<string, unknown>;
  const rb = b as unknown as Record<string, unknown>;
  for (const k of new Set([...Object.keys(ra), ...Object.keys(rb)])) {
    if (k !== "fontSize" && JSON.stringify(ra[k]) !== JSON.stringify(rb[k])) return false;
  }
  return true;
}

/** Overlay this device's font size on settings read from IndexedDB (boot, cloud sync, import). */
export function withDeviceFontSize<T extends Pick<ReaderSettings, "fontSize">>(
  settings: T,
  storage: Pick<Store, "getItem"> | null | undefined = deviceStore(),
): T {
  const saved = readDeviceFontSize(storage);
  if (saved == null || saved === settings.fontSize) return settings;
  return { ...settings, fontSize: saved };
}
