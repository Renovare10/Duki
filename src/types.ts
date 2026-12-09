export type Language = "zh" | "en";

export type WordStatus = "unknown" | "shaky" | "known";

export type ReviewGrade = "again" | "hard" | "good" | "easy";

/**
 * Spaced-repetition phase (Anki-style SM-2):
 * new → learning (minute steps) → review (day intervals) ⇄ relearning (after a lapse).
 */
export type CardPhase = "new" | "learning" | "review" | "relearning";

export type WordRecord = {
  hanzi: string;
  status: WordStatus;
  updatedAt: number;
  dontKnowCount: number;
  barelyCount: number;
  okayCount: number;
  ease: number;
  intervalDays: number;
  repetitions: number;
  dueAt: number | null;
  phase: CardPhase;
  /** Index into the learning / relearning steps while in those phases. */
  step: number;
  /** Times a review card was forgotten (Again in the review phase). */
  lapses: number;
  /** First time the card was graded in Review (for the new-cards-per-day limit). */
  introducedAt: number | null;
  /**
   * FSRS memory state (additive; absent on cards the SM-2 scheduler last touched). When present
   * the legacy fields above are kept in step with it (phase, dueAt, intervalDays, step, lapses,
   * repetitions, and ease as a difficulty look-alike) so an older client or a rollback still works.
   */
  stability?: number;
  difficulty?: number;
  /** Last time the card was reviewed or marked in reading (ms), for FSRS elapsed time. */
  lastReviewAt?: number | null;
};

/**
 * One graded interaction with a word, appended for Stats history (local IndexedDB only;
 * not part of cloud sync or JSON backups). `source: "review"` is an SM-2 grade;
 * `source: "read"` is a reader tap (1/2/3). `prevStatus: null` means the word was new.
 */
export type WordEvent = {
  id: string;
  hanzi: string;
  at: number;
  source: "review" | "read";
  grade?: ReviewGrade;
  prevStatus: WordStatus | null;
  status: WordStatus;
  prevIntervalDays: number;
  intervalDays: number;
};

export type TextKind = "sample" | "paste" | "wiki" | "wikisource" | "gutenberg";

export type TextCategory =
  | "children"
  | "graded"
  | "story"
  | "science"
  | "history"
  | "article"
  | "novel"
  | "wiki"
  | "wikisource"
  | "gutenberg"
  | "paste";

export type Bookmark = {
  tokenIndex: number;
  scrollY: number;
};

export type LibraryText = {
  id: string;
  /** Legacy catalog rows are Mandarin; no IndexedDB schema change. */
  lang?: Language;
  /** Built-in English stories only: target level 1–10 (Mandarin levels are measured, not stored). */
  level?: number;
  title: string;
  blurb: string;
  body: string;
  kind: TextKind;
  category: TextCategory;
  featured?: boolean;
  createdAt: number;
  readAt: number | null;
  bookmark: Bookmark | null;
  source?: string;
  sourceUrl?: string;
  wikiTitle?: string;
  wsTitle?: string;
  gutenbergId?: number;
  author?: string;
  coverUrl?: string;
  seriesId?: string;
  seriesTitle?: string;
  chapter?: number;
  preview?: boolean;
  /**
   * Last time this text was opened in the reader (ms). Added in library v2 for
   * chapter-level "continue where you left off" in long works; optional, so
   * rows written by older versions simply don't have it.
   */
  openedAt?: number;
  /**
   * Continue-reading X: hidden from that shelf only (progress, readAt and the story are kept).
   * `shelfHiddenAt` is when the flag last changed; opening the story again after it shows it again.
   */
  shelfHidden?: boolean;
  shelfHiddenAt?: number;
  /** Heart on a story; `favoriteAt` is when it last changed (newer change wins a sync merge). */
  favorite?: boolean;
  favoriteAt?: number;
};

export type Token = {
  text: string;
  /** Normalized English lookup key; Mandarin continues to use text verbatim. */
  key?: string;
  isWord: boolean;
  index: number;
};

export type TextScore = {
  total: number;
  known: number;
  shaky: number;
  unknown: number;
  knownPct: number;
  unknownLoad: number;
  unique: number;
  uniqueUnknown: number;
  uniqueShaky: number;
};

export type ReadingSession = {
  id: string;
  textId: string;
  finishedAt: number;
  uniqueUnknown: number;
  uniqueShaky: number;
  durationMs: number | null;
};

export type ReaderTheme = "paper" | "night";

export type ReaderSettings = {
  fontFamily: "serif" | "sans" | "system";
  fontSize: number;
  theme: ReaderTheme;
  /** Optional for backups and clients written before reader-settings. */
  highlightStyle?: "normal" | "color-coded";
  textWidth?: "narrow" | "medium" | "wide" | "full";
  readerSetAt?: number;
  /**
   * When the reader last picked `theme` with the toggle (ms). Absent on
   * settings written before this field existed; older clients drop it, which
   * just makes the choice look older during a merge.
   */
  themeSetAt?: number | null;
  /**
   * Reading language (zh = Mandarin, en = English) and when it was last chosen. Rides in the same
   * synced settings as the font and theme, so a signed-in reader comes back to the language they chose
   * on any device. Absent on settings written before this existed (older clients drop it).
   */
  language?: Language;
  languageSetAt?: number;
};

export type BackupFile = {
  app: "duki";
  version: 1 | 2;
  exportedAt: string;
  words: WordRecord[];
  texts: LibraryText[];
  sessions?: ReadingSession[];
  settings?: ReaderSettings;
};

export type Gloss = {
  pinyin: string;
  english: string;
};
