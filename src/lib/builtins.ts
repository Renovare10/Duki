import type { LibraryText } from "../types";
import { keepShelfState } from "./shelf-state";
import { normalizeText } from "./text";

export function sortTexts(rows: LibraryText[]): LibraryText[] {
  return rows.sort((a, b) => a.createdAt - b.createdAt || a.title.localeCompare(b.title));
}

/** Same stored row? (Order-insensitive, one level deep: rows are flat apart from the bookmark.) */
export function sameRow(a: LibraryText, b: LibraryText): boolean {
  const ra = a as unknown as Record<string, unknown>;
  const rb = b as unknown as Record<string, unknown>;
  const keys = new Set([...Object.keys(ra), ...Object.keys(rb)]);
  for (const k of keys) {
    const x = ra[k];
    const y = rb[k];
    if (x === y) continue;
    if (x === undefined || y === undefined) return false;
    if (typeof x !== "object" || typeof y !== "object" || JSON.stringify(x) !== JSON.stringify(y)) return false;
  }
  return true;
}

/**
 * Bring the stored built-in rows up to this build's library: new stories are added, changed
 * ones updated, progress (read, bookmark, shelf state) kept. Only rows that differ are written
 * (the old boot rewrote every built-in row on every launch). Returns null when nothing changed.
 */
export function reconcileBuiltIns(rows: LibraryText[], builtIns: LibraryText[]): { texts: LibraryText[]; writes: LibraryText[] } | null {
  const byId = new Map(rows.map((t) => [t.id, t]));
  const writes: LibraryText[] = [];
  for (const item of builtIns) {
    const existing = byId.get(item.id);
    if (!existing) {
      const row = normalizeText(item);
      writes.push(row);
      byId.set(item.id, row);
    } else if (existing.kind !== "paste") {
      // Normalized like the stored row (lib/text.ts), so an unchanged story compares equal.
      const merged: LibraryText = normalizeText({
        ...item,
        readAt: existing.readAt,
        bookmark: existing.bookmark,
        ...keepShelfState(existing),
        body: item.wikiTitle && existing.body.trim() ? existing.body : item.body,
        source: existing.sourceUrl ? existing.source : item.source,
        sourceUrl: existing.sourceUrl || item.sourceUrl,
      });
      if (!sameRow(existing, merged)) {
        writes.push(merged);
        byId.set(item.id, merged);
      }
    }
  }
  if (writes.length === 0) return null;
  return { texts: sortTexts([...byId.values()]), writes };
}
