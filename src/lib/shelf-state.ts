import type { LibraryText } from "../types";

/**
 * Two small per-story states that ride on the text row, so they persist and sync exactly like
 * reading progress (IndexedDB, and the account snapshot when signed in; English rows stay on-device):
 *   - Continue-reading hide: the X on that shelf. Not "read", not a delete, progress is kept.
 *     A later open (openedAt newer than the hide) puts the item back.
 *   - Favorite: the heart.
 * Each has a flag plus the time it last changed; the newer change wins a merge, so an
 * Undo or an unfavorite on one device is not undone by an older copy from another.
 */

export type ShelfFlags = Pick<LibraryText, "shelfHidden" | "shelfHiddenAt" | "favorite" | "favoriteAt">;

type Row = Pick<LibraryText, "openedAt"> & ShelfFlags;

/** Keep only well-formed flag fields (used by normalizeText). */
export function normalizeShelfFlags(raw: Partial<ShelfFlags>): ShelfFlags {
  const out: ShelfFlags = {};
  if (typeof raw.shelfHiddenAt === "number" && raw.shelfHiddenAt > 0) {
    out.shelfHidden = raw.shelfHidden === true;
    out.shelfHiddenAt = raw.shelfHiddenAt;
  }
  if (typeof raw.favoriteAt === "number" && raw.favoriteAt > 0) {
    out.favorite = raw.favorite === true;
    out.favoriteAt = raw.favoriteAt;
  }
  return out;
}

/**
 * Built-in stories are re-applied from the catalog on every start; this is the per-reader state
 * that must survive that (opened time and the two flags). Readers' progress fields are kept by the caller.
 */
export function keepShelfState(existing: Pick<LibraryText, "openedAt"> & Partial<ShelfFlags>): Pick<LibraryText, "openedAt"> & ShelfFlags {
  return {
    ...(typeof existing.openedAt === "number" && existing.openedAt > 0 ? { openedAt: existing.openedAt } : {}),
    ...normalizeShelfFlags(existing),
  };
}

/** Newer change wins; a missing side loses. */
export function mergeShelfFlags(a: Partial<ShelfFlags>, b: Partial<ShelfFlags>): ShelfFlags {
  const out: ShelfFlags = {};
  const hide = (a.shelfHiddenAt ?? 0) >= (b.shelfHiddenAt ?? 0) ? a : b;
  if ((hide.shelfHiddenAt ?? 0) > 0) Object.assign(out, normalizeShelfFlags({ shelfHidden: hide.shelfHidden, shelfHiddenAt: hide.shelfHiddenAt }));
  const fav = (a.favoriteAt ?? 0) >= (b.favoriteAt ?? 0) ? a : b;
  if ((fav.favoriteAt ?? 0) > 0) Object.assign(out, normalizeShelfFlags({ favorite: fav.favorite, favoriteAt: fav.favoriteAt }));
  return out;
}

/** A card counts as hidden from Continue reading until one of its rows is opened after the hide. */
export function hiddenFromContinue(rows: Row[]): boolean {
  let hiddenAt = 0;
  let opened = 0;
  for (const r of rows) {
    if (r.shelfHidden && (r.shelfHiddenAt ?? 0) > hiddenAt) hiddenAt = r.shelfHiddenAt ?? 0;
    if ((r.openedAt ?? 0) > opened) opened = r.openedAt ?? 0;
  }
  return hiddenAt > 0 && opened <= hiddenAt;
}

/** Same row with the hide flag set (X) or cleared (Undo). Never touches readAt, bookmark or body. */
export function withContinueHidden<T extends LibraryText>(text: T, hidden: boolean, now: number): T {
  return { ...text, shelfHidden: hidden, shelfHiddenAt: Math.max(now, (text.shelfHiddenAt ?? 0) + 1) };
}

export function withFavorite<T extends LibraryText>(text: T, favorite: boolean, now: number): T {
  return { ...text, favorite, favoriteAt: Math.max(now, (text.favoriteAt ?? 0) + 1) };
}

export function isFavorite(text: Pick<LibraryText, "favorite">): boolean {
  return text.favorite === true;
}

/** Standalone stories can be favorited. Chapters of a book or long work follow their book. */
export function canFavorite(text: Pick<LibraryText, "id" | "seriesId">): boolean {
  return !text.seriesId && !text.id.startsWith("w:");
}

/** Favorites shelf order: most recently favorited first. */
export function favoriteTexts<T extends LibraryText>(texts: T[]): T[] {
  return texts
    .filter((t) => isFavorite(t) && canFavorite(t))
    .sort((a, b) => (b.favoriteAt ?? 0) - (a.favoriteAt ?? 0));
}
