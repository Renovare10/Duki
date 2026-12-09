import { memo, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type {
  Bookmark,
  Gloss,
  LibraryText,
  Language,
  ReaderSettings,
  Token,
  WordRecord,
  WordStatus,
} from "../types";
import { FONT_LABELS, FONT_STACKS } from "../lib/fonts";
import { ThemeToggle } from "./ThemeToggle";
import { getGloss, hasWord, MAX_WORD_LEN, toSimplified } from "../lib/glossary";
import { markKey, type ScriptChoice } from "../lib/script";
import { shareClipboard, shareUrl } from "../lib/share";
import { segment } from "../lib/segment";
import { tokensInRange } from "../lib/speech";
import { attachDoubleTap, nearestBox } from "../lib/double-tap";
import { allowsDoubleTap, readTrackerStyle, TRACKER_STYLES, tokenOffset, usesOverlay, writeTrackerStyle, type TrackerStyle } from "../lib/tracker";
import { previewBuild } from "../lib/preview-seed";
import { TrackerOverlay } from "./TrackerOverlay";
import { throttle } from "../lib/throttle";
import { wordTint, type WordTint } from "../lib/tint";
import { VoicePlayer } from "./VoicePlayer";
import { FavoriteButton } from "./FavoriteButton";
import { useScrollHide } from "./useScrollHide";
import { SCROLL_HIDE_MEDIA } from "../lib/scroll-hide";

type Props = {
  text: LibraryText;
  words: Map<string, WordRecord>;
  settings: ReaderSettings;
  onSetStatus: (hanzi: string, status: WordStatus) => void;
  onBookmark: (bookmark: Bookmark) => void;
  onDone: (durationMs: number) => void;
  onSettings: (settings: ReaderSettings) => void;
  /** Optional block after the text (chapter navigation in long works); gets the time spent reading. */
  footer?: (elapsedMs: () => number) => ReactNode;
  /** Char-aligned traditional original, when this is a converted classic. */
  classic?: { original: string; simplified: string } | null;
  script?: ScriptChoice;
  onScript?: (script: ScriptChoice) => void;
  /** A status change couldn't be saved (on this device or to the account); shown in the dock. */
  saveError?: string | null;
  /** Heart for this story (standalone stories only; omit `onFavorite` to hide it). */
  favorite?: boolean;
  onFavorite?: (favorite: boolean) => void;
};

type HoverState = {
  token: Token;
  zone: "title" | "body";
  gloss: Gloss;
  x: number;
  y: number;
};

type Sel = { zone: "title" | "body"; index: number };

function tintOf(words: Map<string, WordRecord>, hanzi: string): WordTint {
  return wordTint(words.get(hanzi));
}

export function Reader({
  text,
  words,
  settings,
  onSetStatus,
  onBookmark,
  onDone,
  onSettings,
  footer,
  favorite = false,
  onFavorite,
  classic = null,
  script = "simplified",
  onScript,
  saveError = null,
}: Props) {
  const lang = text.lang ?? "zh";
  const fontFamily = lang === "en" && settings.fontFamily === "serif" ? "var(--serif-en)" : FONT_STACKS[settings.fontFamily];
  const titleTokens = useMemo(
    () => segment(text.title, hasWord, MAX_WORD_LEN, lang),
    [text.title, lang],
  );
  const bodyTokens = useMemo(
    () => segment(text.body, hasWord, MAX_WORD_LEN, lang),
    [text.body, lang],
  );
  const titleWords = useMemo(() => titleTokens.filter((t) => t.isWord), [titleTokens]);
  const bodyWords = useMemo(() => bodyTokens.filter((t) => t.isWord), [bodyTokens]);
  const tradBody =
    classic && classic.original.length === classic.simplified.length && text.body === classic.simplified
      ? classic.original
      : null;
  const canToggle = lang === "zh" && Boolean(classic && classic.original && classic.simplified);
  const bodyView = useMemo(() => {
    let offset = 0;
    return bodyTokens.map((token) => {
      const glossKey = token.key ?? (canToggle ? toSimplified(token.text) : token.text);
      let surface = token.text;
      if (canToggle && script === "traditional") {
        surface = tradBody ? tradBody.slice(offset, offset + token.text.length) : token.text;
      } else if (canToggle && script === "simplified" && !tradBody) {
        surface = glossKey;
      }
      offset += token.text.length;
      return { token, surface, glossKey };
    });
  }, [bodyTokens, canToggle, script, tradBody]);
  const spoken = useMemo(() => (canToggle ? bodyView.map((v) => v.surface).join("") : text.body), [canToggle, bodyView, text.body]);
  const [selected, setSelected] = useState<Sel | null>(null);
  const [hover, setHover] = useState<HoverState | null>(null);
  const openedAt = useRef(Date.now());
  const onBookmarkRef = useRef(onBookmark);
  onBookmarkRef.current = onBookmark;

  const selectedToken =
    selected == null
      ? null
      : selected.zone === "title"
        ? titleTokens[selected.index]
        : bodyTokens[selected.index];
  const selectedView = selected?.zone === "body" ? bodyView[selected.index] : null;
  const selectedGlossKey = selectedView?.glossKey ?? (selectedToken?.isWord ? selectedToken.key ?? selectedToken.text : "");
  const selectedSurface = selectedView?.surface ?? selectedToken?.text ?? "";
  const selectedRecordKey =
    selectedToken?.isWord ? lang === "en" ? selectedGlossKey : markKey(selectedGlossKey, selectedSurface, (key) => words.has(key)) : "";
  const selectedGloss = selectedToken?.isWord ? getGloss(selectedGlossKey || selectedToken.text, lang) : null;
  const selectedWord = selectedRecordKey ? words.get(selectedRecordKey) : undefined;
  const selectedTint = selectedToken?.isWord ? tintOf(words, selectedRecordKey) : null;

  // Juice: the pressed button pops (the counter replays the CSS animation; off under
  // prefers-reduced-motion). The word itself only changes colour, instantly, with no effect.
  const [pulse, setPulse] = useState<{ status: WordStatus; n: number } | null>(null);
  function mark(status: WordStatus) {
    if (!selected || !selectedRecordKey) return;
    onSetStatus(selectedRecordKey, status);
    setPulse((p) => ({ status, n: (p?.n ?? 0) + 1 }));
    try {
      if (typeof navigator.vibrate === "function") navigator.vibrate(10);
    } catch {
      /* no haptics */
    }
  }
  const markRef = useRef(mark);
  markRef.current = mark;

  // TEST experiment: how the reading tracker looks (picker shown on the preview build only).
  const isPreview = previewBuild();
  const [trackerStyle, setTrackerStyle] = useState<TrackerStyle>(() => readTrackerStyle(window.localStorage, isPreview));
  const articleRef = useRef<HTMLElement>(null);
  const [startRequest, setStartRequest] = useState<{ offset: number; n: number } | null>(null);
  const [pointFlag, setPointFlag] = useState(false);
  function pickTracker(next: TrackerStyle) {
    setTrackerStyle(next);
    writeTrackerStyle(window.localStorage, next);
  }

  const [resumeIndex, setResumeIndex] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [speaking, setSpeakingRaw] = useState<{ start: number; end: number } | null>(null);
  const quietRef = useRef(false);
  const setSpeaking = useCallback((range: { start: number; end: number } | null, opts?: { quiet?: boolean }) => {
    quietRef.current = Boolean(opts?.quiet);
    setSpeakingRaw(range);
  }, []);
  const speakingTokens = useMemo(() => {
    if (!speaking) return null;
    const range = tokensInRange(bodyTokens, speaking.start, speaking.end);
    return range.from < 0 ? null : range;
  }, [speaking, bodyTokens]);

  async function onShare() {
    const url = shareUrl(window.location.origin, text);
    const copied = shareClipboard(window.location.origin, text);
    try {
      await navigator.clipboard.writeText(copied);
    } catch {
      try {
        const el = document.createElement("textarea");
        el.value = copied;
        el.setAttribute("readonly", "");
        el.style.position = "fixed";
        el.style.left = "-9999px";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        el.remove();
      } catch {
        /* clipboard blocked */
      }
    }
    setToast("Link copied");
    window.setTimeout(() => setToast(null), 1800);
    if (typeof navigator.share === "function") {
      void navigator.share({ title: text.title, url }).catch(() => {});
    }
  }

  useEffect(() => {
    setSelected(null);
    setHover(null);
    openedAt.current = Date.now();
    const b = text.bookmark;
    setResumeIndex(b && (b.tokenIndex > 0 || b.scrollY >= 40) ? b.tokenIndex : null);
    if (b && b.scrollY > 0) window.scrollTo(0, b.scrollY);
    else window.scrollTo(0, 0);
  }, [text.id]);

  useEffect(() => {
    if (hover && tintOf(words, hover.token.key ?? hover.token.text) === "known") {
      setHover(null);
    }
  }, [words, hover]);

  useEffect(() => {
    if (!speakingTokens || quietRef.current) return;
    document.querySelector(".article .speaking")?.scrollIntoView({ block: "nearest" });
  }, [speakingTokens]);

  // Variant C: a double-tap (touch) or double-click sets the read-aloud start at the nearest word.
  useEffect(() => {
    const article = articleRef.current;
    if (!article || !allowsDoubleTap(trackerStyle) || lang !== "zh") return;
    return attachDoubleTap(article, ({ clientX, clientY }) => {
      const nodes = Array.from(article.querySelectorAll<HTMLElement>(".word"));
      const at = nearestBox(nodes.map((n) => n.getBoundingClientRect()), clientX, clientY);
      if (at < 0) return;
      const index = Number(nodes[at].dataset.index || 0);
      setStartRequest((prev) => ({ offset: tokenOffset(bodyTokens, index), n: (prev?.n ?? 0) + 1 }));
      setPointFlag(true);
      try {
        if (typeof navigator.vibrate === "function") navigator.vibrate(10);
      } catch {
        /* no haptics */
      }
    });
  }, [trackerStyle, lang, bodyTokens]);

  useEffect(() => {
    const last: Bookmark = text.bookmark
      ? { ...text.bookmark }
      : { tokenIndex: 0, scrollY: 0 };
    function currentBookmark(): Bookmark {
      const nodes = document.querySelectorAll<HTMLElement>(".article .word");
      if (nodes.length === 0) return last;
      let tokenIndex = 0;
      let found = false;
      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.bottom > 140) {
          tokenIndex = Number(node.dataset.index || 0);
          found = true;
          break;
        }
      }
      if (!found) {
        tokenIndex = Number(nodes[nodes.length - 1].dataset.index || 0);
      }
      last.tokenIndex = tokenIndex;
      last.scrollY = window.scrollY;
      return { ...last };
    }

    const save = throttle(() => {
      onBookmarkRef.current(currentBookmark());
    }, 450);

    window.addEventListener("scroll", save, { passive: true });
    return () => {
      window.removeEventListener("scroll", save);
      onBookmarkRef.current(currentBookmark());
    };
  }, [text.id]);

  // Mobile/touch: scrolling down pushes the word sheet off 1:1 with the page;
  // once fully off it stays hidden until a word is tapped. Called after the
  // bookmark-restore effect so the restore scroll isn't counted as reading.
  const sheetRef = useRef<HTMLDivElement>(null);
  const sheet = useScrollHide({ media: SCROLL_HIDE_MEDIA, resetKey: text.id, sheetRef });
  const revealSheet = sheet.reveal;
  const selectWord = useCallback(
    (sel: Sel) => {
      setSelected(sel);
      revealSheet();
    },
    [revealSheet],
  );

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (event.key === "Escape") {
        setSelected(null);
        return;
      }
      if (selected == null) return;

      const sequence: Sel[] = [
        ...titleWords.map((t) => ({ zone: "title" as const, index: t.index })),
        ...bodyWords.map((t) => ({ zone: "body" as const, index: t.index })),
      ];
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const current = sequence.findIndex(
          (s) => s.zone === selected.zone && s.index === selected.index,
        );
        if (current < 0) return;
        const next =
          event.key === "ArrowRight"
            ? sequence[Math.min(sequence.length - 1, current + 1)]
            : sequence[Math.max(0, current - 1)];
        setSelected(next);
        return;
      }

      if (!selectedToken?.isWord || !selectedRecordKey) return;
      if (event.key === "1") markRef.current("unknown");
      if (event.key === "2") markRef.current("shaky");
      if (event.key === "3") markRef.current("known");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onSetStatus, selected, selectedToken, selectedRecordKey, titleWords, bodyWords]);

  // Bookmark updates and the sheet's latch must not rebuild a long article.
  const bodyContent = useMemo(() => bodyView.map((view) =>
    renderToken(view.token, "body", {
      lang, words, selected, resumeIndex, setSelected: selectWord, setHover,
      speaking: speakingTokens, surface: view.surface, glossKey: view.glossKey,
    }),
  ), [bodyView, words, selected, resumeIndex, selectWord, speakingTokens, lang]);

  return (
    <div className={`reader-page highlights-${settings.highlightStyle ?? "color-coded"} width-${settings.textWidth ?? "medium"}${usesOverlay(trackerStyle) ? " tracker-on" : ""}`}>
      <div className="reader-chrome">
        <header className="reader-head">
          <div>
            <h1
              className="reader-title"
              lang={lang === "en" ? "en-US" : "zh-CN"}
              onMouseLeave={() => setHover(null)}
              style={{ fontFamily }}
            >
              {titleTokens.map((token) =>
                renderToken(token, "title", {
                  lang,
                  words,
                  selected,
                  resumeIndex: null,
                  setSelected: selectWord,
                  setHover,
                  speaking: null,
                }),
              )}
            </h1>
            {text.source ? (
              <p className="source-line">
                {text.sourceUrl ? (
                  <a href={text.sourceUrl} target="_blank" rel="noreferrer">
                    {text.source}
                  </a>
                ) : (
                  text.source
                )}
              </p>
            ) : null}
            {text.readAt ? <p className="read-line">Read</p> : null}
          </div>
          <div className="reader-tools">
            <label className="font-size">
              <span>Size</span>
              <input
                type="range"
                min={18}
                max={96}
                value={settings.fontSize}
                onChange={(e) =>
                  onSettings({ ...settings, fontSize: Number(e.target.value) })
                }
                aria-label="Reader font size"
              />
            </label>
            <label className="reader-option">
              <span>Highlights</span>
              <select aria-label="Highlight style" value={settings.highlightStyle ?? "color-coded"}
                onChange={(e) => onSettings({ ...settings, highlightStyle: e.target.value as ReaderSettings["highlightStyle"] })}>
                <option value="normal">Normal</option>
                <option value="color-coded">Color-coded</option>
              </select>
            </label>
            {isPreview && lang === "zh" ? (
              <label className="tracker-picker">
                <span>
                  Tracker style<b className="tracker-test-badge">TEST</b>
                </span>
                <select
                  aria-label="Tracker style (TEST)"
                  value={trackerStyle}
                  onChange={(e) => pickTracker(e.target.value as TrackerStyle)}
                >
                  {TRACKER_STYLES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <label className="reader-option">
              <span>Text width</span>
              <select aria-label="Text width" value={settings.textWidth ?? "medium"}
                onChange={(e) => onSettings({ ...settings, textWidth: e.target.value as ReaderSettings["textWidth"] })}>
                <option value="narrow">Narrow</option>
                <option value="medium">Medium</option>
                <option value="wide">Wide</option>
                <option value="full">Full</option>
              </select>
            </label>
            <select
              aria-label="Reader font"
              value={settings.fontFamily}
              onChange={(e) =>
                onSettings({
                  ...settings,
                  fontFamily: e.target.value as ReaderSettings["fontFamily"],
                })
              }
            >
              {Object.entries(FONT_LABELS).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
            {canToggle && onScript ? (
              <button
                type="button"
                className="ghost"
                aria-pressed={script === "traditional"}
                onClick={() => onScript(script === "traditional" ? "simplified" : "traditional")}
              >
                {script === "traditional" ? "Simplified" : "Traditional"}
              </button>
            ) : null}
            <ThemeToggle
              className="theme-btn"
              theme={settings.theme}
              onChange={(theme) => onSettings({ ...settings, theme })}
            />
            {onFavorite ? (
              <FavoriteButton
                className="reader-fav"
                label
                title={text.title}
                favorite={favorite}
                onToggle={() => onFavorite(!favorite)}
              />
            ) : null}
            <button type="button" className="ghost" onClick={() => void onShare()}>
              Share
            </button>
            <button
              type="button"
              className="primary done-btn"
              onClick={() => onDone(Date.now() - openedAt.current)}
            >
              I’m done
            </button>
          </div>
        </header>
        <div className="legend" aria-hidden="true">
          {settings.highlightStyle === "normal" ? <span>Highlighted: not yet known · Okay is plain text</span> : <><span>
            <i className="swatch new" />
            First time
          </span>
          <span>
            <i className="swatch unknown" />
            Don’t know
          </span>
          <span>
            <i className="swatch shaky" />
            Barely
          </span>
          <span>Okay is plain text</span></>}
        </div>
        {lang === "zh" ? (
          <VoicePlayer
            body={spoken}
            lang={lang}
            onSpeaking={setSpeaking}
            startRequest={startRequest}
            previewKey={isPreview ? trackerStyle : null}
          />
        ) : null}
        {isPreview && lang === "zh" && allowsDoubleTap(trackerStyle) ? (
          <p className="voice-note">Double-tap (or double-click) any word to set the reading point. Play, Back and Ahead continue from there.</p>
        ) : null}
      </div>

      <article
        ref={articleRef}
        className={`article${footer ? " has-footer" : ""}`}
        lang={lang === "en" ? "en-US" : "zh-CN"}
        onMouseLeave={() => setHover(null)}
        style={{
          fontFamily,
          fontSize: `${settings.fontSize}px`,
        }}
      >
        {bodyContent}
        <TrackerOverlay
          container={articleRef}
          style={trackerStyle}
          range={speakingTokens}
          layoutKey={`${settings.fontSize}|${settings.textWidth}|${settings.fontFamily}|${settings.theme}|${script}`}
          pointFlag={pointFlag}
        />
      </article>
      {footer ? <div className="reader-footer">{footer(() => Date.now() - openedAt.current)}</div> : null}

      <div
        ref={sheetRef}
        className={`dock${sheet.hidden ? " dock-hidden" : ""}`}
        role="region"
        aria-label="Word status"
        aria-hidden={sheet.hidden || undefined}
        inert={sheet.hidden}
      >
        {selectedToken?.isWord && selectedGloss && selectedTint ? (
          <>
            <div className="dock-word">{selectedSurface}</div>
            {saveError ? <p className="dock-save-error" role="alert">{saveError}</p> : null}
            <div className="status-btns">
              <StatusButton
                label="Don’t know"
                shortcut="1"
                status="unknown"
                active={selectedTint === "unknown"}
                pop={pulse?.status === "unknown" ? pulse.n : null}
                onClick={() => mark("unknown")}
              />
              <StatusButton
                label="Barely"
                shortcut="2"
                status="shaky"
                active={selectedTint === "shaky"}
                pop={pulse?.status === "shaky" ? pulse.n : null}
                onClick={() => mark("shaky")}
              />
              <StatusButton
                label="Okay"
                shortcut="3"
                status="known"
                active={selectedTint === "known"}
                pop={pulse?.status === "known" ? pulse.n : null}
                onClick={() => mark("known")}
              />
            </div>
            {lang === "zh" ? <div className="dock-pinyin">{selectedGloss.pinyin}</div> : null}
            <div className="dock-en">{selectedGloss.english}</div>
            <div className="dock-counts">
              Don’t know {selectedWord?.dontKnowCount ?? 0}
              <span aria-hidden="true"> · </span>
              Barely {selectedWord?.barelyCount ?? 0}
              <span aria-hidden="true"> · </span>
              Okay {selectedWord?.okayCount ?? 0}
            </div>
          </>
        ) : (
          <div className="dock-hint">
            {lang === "en" ? "Tap a word for its Chinese meaning, then mark how well you know it." : "Tap a word. Hover for pinyin and English."} Status never changes unless you press a button.
          </div>
        )}
      </div>

      {hover &&
      !(selected && selected.zone === hover.zone && selected.index === hover.token.index) ? (
        <div
          className="tooltip"
          style={{
            left: hover.x,
            top: hover.y - 8,
            transform: "translate(-50%, -100%)",
          }}
        >
          {lang === "zh" ? <div className="py">{hover.gloss.pinyin}</div> : null}
          <div className="en">{hover.gloss.english}</div>
        </div>
      ) : null}
      {toast ? <div className="toast" role="status">{toast}</div> : null}
    </div>
  );
}

type RenderOpts = {
  lang: Language;
  words: Map<string, WordRecord>;
  selected: Sel | null;
  resumeIndex: number | null;
  setSelected: (sel: Sel) => void;
  setHover: (hover: HoverState | null) => void;
  speaking: { from: number; to: number } | null;
  surface?: string;
  glossKey?: string;
};

function renderToken(token: Token, zone: "title" | "body", opts: RenderOpts) {
  const marked =
    zone === "body" &&
    opts.speaking != null &&
    token.index >= opts.speaking.from &&
    token.index < opts.speaking.to;
  if (!token.isWord) {
    return <PlainToken key={`${zone}-${token.index}`} text={token.text} marked={marked} />;
  }
  const surface = opts.surface ?? token.text;
  const glossKey = opts.glossKey ?? token.key ?? token.text;
  const record = opts.lang === "en" ? glossKey : markKey(glossKey, surface, (key) => opts.words.has(key));
  const isSelected = opts.selected?.zone === zone && opts.selected.index === token.index;
  return (
    <WordToken
      key={`${zone}-${token.index}`}
      token={token}
      zone={zone}
      lang={opts.lang}
      surface={surface}
      glossKey={glossKey}
      status={tintOf(opts.words, record)}
      selected={isSelected}
      resume={zone === "body" && opts.resumeIndex === token.index}
      marked={marked}
      onSelect={opts.setSelected}
      setHover={opts.setHover}
    />
  );
}

const PlainToken = memo(function PlainToken({ text, marked }: { text: string; marked: boolean }) {
  return <span className={marked ? "speaking" : undefined}>{VERSE_NUM.test(text) ? withVerseNumbers(text) : text}</span>;
});

/**
 * One word of the article. Memoized on primitive props, so a status tap re-renders only the
 * words whose tint changed (not the whole article).
 */
const WordToken = memo(function WordToken({
  token,
  zone,
  lang,
  surface,
  glossKey,
  status,
  selected,
  resume,
  marked,
  onSelect,
  setHover,
}: {
  token: Token;
  zone: "title" | "body";
  lang: Language;
  surface: string;
  glossKey: string;
  status: WordTint;
  selected: boolean;
  resume: boolean;
  marked: boolean;
  onSelect: (sel: Sel) => void;
  setHover: (hover: HoverState | null) => void;
}) {
  return (
    <span
      data-index={zone === "body" ? token.index : undefined}
      className={`word ${status}${selected ? " selected" : ""}${resume ? " resume" : ""}${marked ? " speaking" : ""}`}
      onClick={() => {
        onSelect({ zone, index: token.index });
        setHover(null);
      }}
      onMouseEnter={(event) => {
        if (status === "known") {
          setHover(null);
          return;
        }
        const rect = event.currentTarget.getBoundingClientRect();
        setHover({
          token,
          zone,
          gloss: getGloss(glossKey, lang),
          x: rect.left + rect.width / 2,
          y: rect.top,
        });
      }}
      onMouseLeave={() => setHover(null)}
    >
      {resume ? <span className="resume-flag">resume here</span> : null}
      {surface}
    </span>
  );
});

/** Bible chapters carry verse numbers as superscript digits (¹²³); show them quietly. */
const VERSE_NUM = /[⁰¹²³⁴⁵⁶⁷⁸⁹]/;

function withVerseNumbers(text: string): ReactNode[] {
  return text.split(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="verse-num" aria-hidden="true">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function StatusButton({
  label,
  shortcut,
  status,
  active,
  pop = null,
  onClick,
}: {
  label: string;
  shortcut: string;
  status: WordStatus;
  active: boolean;
  pop?: number | null;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`status-btn ${status}${active ? " active" : ""}${pop != null ? ` pop p${pop % 2}` : ""}`}
      onClick={onClick}
    >
      {label}
      <span className="kbd">{shortcut}</span>
    </button>
  );
}
