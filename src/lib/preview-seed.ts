import type { LibraryText } from "../types";
import { withFavorite } from "./shelf-state";

/**
 * TEST preview builds only (VITE_DUKI_PREVIEW=test, together with VITE_DUKI_CLOUD_SYNC=off):
 * a few sample stories start half-read, and one is a favorite, so the Continue reading X, Undo and
 * Favorites shelf can be tried with no sign-in. Runs once per browser; never on in production.
 */
export function previewBuild(env: Record<string, unknown> | undefined = import.meta.env as Record<string, unknown> | undefined): boolean {
  return env?.VITE_DUKI_PREVIEW === "test";
}

const SEEDED_KEY = "duki.preview.seeded";
const PER_LANGUAGE = 4;

/** Stories to rewrite as half-read samples (empty when already seeded in this browser). */
export function previewSeeds(texts: LibraryText[], now: number, storage: Pick<Storage, "getItem" | "setItem"> | null = safeStorage()): LibraryText[] {
  if (storage?.getItem(SEEDED_KEY)) return [];
  const out: LibraryText[] = [];
  for (const lang of ["zh", "en"] as const) {
    const pool = texts
      .filter((t) => (t.lang ?? "zh") === lang && t.kind === "sample" && !t.seriesId && !t.readAt && !t.bookmark && t.body.trim().length > 60)
      .slice(0, PER_LANGUAGE);
    pool.forEach((t, i) => {
      const half: LibraryText = { ...t, bookmark: { tokenIndex: 12 + i * 3, scrollY: 400 }, openedAt: now - (i + 1) * 3_600_000 };
      out.push(i === 1 ? withFavorite(half, true, now) : half);
    });
  }
  try {
    storage?.setItem(SEEDED_KEY, "1");
  } catch {
    /* private mode */
  }
  return out;
}

function safeStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
