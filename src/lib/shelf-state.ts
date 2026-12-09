import type { LibraryText } from "../types";

/**
 * One small per-story state that rides on the text row, so it persists and syncs exactly like
 * reading progress (IndexedDB, and the account snapshot when signed in; English rows stay on-device):
 *   - Continue-reading hide: the X on that shelf. Not "read", not a delete, progress is kept.
 *     A later open (openedAt newer than the hide) puts the item back.
 * It has a flag plus the time it last changed; the newer change wins a merge, so an
 * Undo on one device is not undone by an older copy from another.
 */

export type ShelfFlags = Pick<LibraryText, "shelfHidden" | "shelfHiddenAt">;

type Row = Pick<LibraryText, "openedAt"> & ShelfFlags;

/** Keep only well-formed flag fields (used by normalizeText). */
export function normalizeShelfFlags(raw: Partial<ShelfFlags>): ShelfFlags {
  const out: ShelfFlags = {};
  if (typeof raw.shelfHiddenAt === "number" && raw.shelfHiddenAt > 0) {
    out.shelfHidden = raw.shelfHidden === true;
    out.shelfHiddenAt = raw.shelfHiddenAt;
  }
  return out;
}

/**
 * Built-in stories are re-applied from the catalog on every start; this is the per-reader state
 * that must survive that (opened time and the hide flag). Readers' progress fields are kept by the caller.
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
