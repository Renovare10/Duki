import { describe, expect, it } from "vitest";
import type { LibraryText } from "../types";
import { normalizeText } from "./text";
import { mergeSnapshots, type SyncSnapshot } from "./sync";
import { assertTextOnlyPayload } from "./storage-policy";
import {
  hiddenFromContinue,
  keepShelfState,
  mergeShelfFlags,
  withContinueHidden,
} from "./shelf-state";
import { isContinue } from "./text";

function story(over: Partial<LibraryText> = {}): LibraryText {
  return normalizeText({
    id: "s1",
    title: "Story",
    body: "你好。",
    readAt: null,
    bookmark: { tokenIndex: 12, scrollY: 300 },
    openedAt: 1000,
    ...over,
  });
}

function snap(texts: LibraryText[], updatedAt = 1): SyncSnapshot {
  return { v: 1, updatedAt, words: [], texts, sessions: [], settings: null };
}

describe("survives the catalog refresh at every start", () => {
  it("keeps opened time and the hide flag", () => {
    const t = withContinueHidden(story(), true, 2000);
    expect(keepShelfState(t)).toEqual({ openedAt: 1000, shelfHidden: true, shelfHiddenAt: 2000 });
    expect(keepShelfState({})).toEqual({});
  });

  it("a story reopened after the X stays back on the shelf after the refresh", () => {
    const x = withContinueHidden(story(), true, 2000);
    const reopened = { ...x, openedAt: 3000 };
    // catalog refresh re-applies the built-in row and keeps the reader's state
    const refreshed = normalizeText({ id: "s1", title: "Story", body: "你好。", readAt: reopened.readAt, bookmark: reopened.bookmark, ...keepShelfState(reopened) });
    expect(hiddenFromContinue([refreshed])).toBe(false);
  });
});

describe("Continue reading hide (the X)", () => {
  it("hides the card without marking it read or touching progress", () => {
    const t = story();
    expect(hiddenFromContinue([t])).toBe(false);
    const x = withContinueHidden(t, true, 2000);
    expect(hiddenFromContinue([x])).toBe(true);
    expect(x.readAt).toBeNull();
    expect(x.bookmark).toEqual(t.bookmark);
    expect(x.body).toBe(t.body);
    // still "half-read" by the shelf's own rule, just hidden from it
    expect(isContinue(x)).toBe(true);
  });

  it("Undo shows it again", () => {
    const x = withContinueHidden(story(), true, 2000);
    const back = withContinueHidden(x, false, 2500);
    expect(hiddenFromContinue([back])).toBe(false);
  });

  it("reading it again later puts it back on the shelf", () => {
    const x = withContinueHidden(story(), true, 2000);
    expect(hiddenFromContinue([{ ...x, openedAt: 1500 }])).toBe(true);
    expect(hiddenFromContinue([{ ...x, openedAt: 3000 }])).toBe(false);
  });

  it("a book or work is hidden together and returns when any chapter is opened after", () => {
    const a = withContinueHidden(story({ id: "a" }), true, 2000);
    const b = withContinueHidden(story({ id: "b", openedAt: 900 }), true, 2000);
    expect(hiddenFromContinue([a, b])).toBe(true);
    expect(hiddenFromContinue([a, { ...b, openedAt: 2500 }])).toBe(false);
  });

  it("survives a save and reload (normalizeText keeps it)", () => {
    const x = withContinueHidden(story(), true, 2000);
    const again = normalizeText({ ...x, body: x.body });
    expect(again.shelfHidden).toBe(true);
    expect(again.shelfHiddenAt).toBe(2000);
  });

  it("two quick changes in the same millisecond still order correctly", () => {
    const x = withContinueHidden(story(), true, 2000);
    const back = withContinueHidden(x, false, 2000);
    expect(back.shelfHiddenAt!).toBeGreaterThan(x.shelfHiddenAt!);
  });
});

describe("account sync keeps the newer change", () => {
  it("merges the hide flag by time", () => {
    const local = withContinueHidden(story(), true, 2000);
    const remote = withContinueHidden(story(), false, 2500);
    expect(mergeShelfFlags(local, remote).shelfHidden).toBe(false); // remote Undo (2500) is newer
    expect(mergeShelfFlags(remote, local).shelfHidden).toBe(false);
  });

  it("mergeSnapshots carries it and an older copy cannot undo a newer change", () => {
    const hid = withContinueHidden(story(), true, 9000);
    const m2 = mergeSnapshots(snap([story()], 5), snap([hid], 1)).texts[0];
    expect(m2.shelfHidden).toBe(true);
    expect(m2.readAt).toBeNull();
    const undo = withContinueHidden(hid, false, 9500);
    const m3 = mergeSnapshots(snap([undo], 6), snap([hid], 1)).texts[0];
    expect(m3.shelfHidden).toBe(false);
  });

  it("a row from an old client with no flags merges cleanly", () => {
    const merged = mergeSnapshots(snap([story()]), snap([story()])).texts[0];
    expect(merged.shelfHidden).toBeUndefined();
  });

  it("the text-only storage check accepts the hide fields (sync push and backup import)", () => {
    const x = withContinueHidden(story(), true, 2000);
    expect(() => assertTextOnlyPayload(snap([x]), true)).not.toThrow();
    const undone = withContinueHidden(x, false, 2100);
    expect(() => assertTextOnlyPayload({ app: "duki", version: 2, exportedAt: "x", words: [], texts: [undone], sessions: [], settings: null })).not.toThrow();
  });
});
