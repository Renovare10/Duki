import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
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
import { throttle } from "../lib/throttle";
import { wordTint, type WordTint } from "../lib/tint";
import { VoicePlayer } from "./VoicePlayer";
import { maxFontSizeFor, PHONE_MEDIA } from "../lib/device-font-size";
import { placePopover, type PopoverPlacement } from "../lib/popover";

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

  const [resumeIndex, setResumeIndex] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState<{ start: number; end: number } | null>(null);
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
    if (!speakingTokens) return;
    document.querySelector(".article .speaking")?.scrollIntoView({ block: "nearest" });
  }, [speakingTokens]);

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

  // Word help sits next to the tapped word (Chad, Dec 29 2026), not in a bottom sheet: a card
  // anchored below the word, flipped above when there is no room, and shifted to stay on screen.
  const popRef = useRef<HTMLDivElement>(null);
  const [popPos, setPopPos] = useState<PopoverPlacement | null>(null);
  const selectWord = useCallback((sel: Sel) => setSelected(sel), []);
  const isPhone = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(PHONE_MEDIA).matches;
  const maxSize = maxFontSizeFor(isPhone);
  const fontSize = Math.min(settings.fontSize, maxSize);
  const [toolsOpen, setToolsOpen] = useState(false);

  useLayoutEffect(() => {
    if (!selected) {
      setPopPos(null);
      return;
    }
    const sel = selected;
    function place() {
      const word = document.querySelector<HTMLElement>(`.reader-page [data-sel="${sel.zone}-${sel.index}"]`);
      const pop = popRef.current;
      if (!word || !pop) return;
      const vv = window.visualViewport;
      const chrome = document.querySelector(".reader-chrome")?.getBoundingClientRect();
      setPopPos(placePopover({
        anchor: word.getBoundingClientRect(),
        size: { width: pop.offsetWidth, height: pop.offsetHeight },
        viewport: { width: vv?.width ?? window.innerWidth, height: vv?.height ?? window.innerHeight },
        topInset: chrome && chrome.bottom > 0 ? chrome.bottom : 0,
        scroll: { x: window.scrollX, y: window.scrollY },
      }));
    }
    place();
    window.addEventListener("resize", place);
    window.visualViewport?.addEventListener("resize", place);
    return () => {
      window.removeEventListener("resize", place);
      window.visualViewport?.removeEventListener("resize", place);
    };
  }, [selected, selectedGloss?.english, selectedGloss?.pinyin, fontSize, saveError]);

  // A tap anywhere but a word or the card closes the card.
  useEffect(() => {
    if (!selected) return;
    function onDown(event: PointerEvent) {
      const node = event.target;
      if (!(node instanceof Element)) return;
      if (node.closest(".word-pop") || node.closest(".word")) return;
      setSelected(null);
    }
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [selected]);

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
    <div className={`reader-page highlights-${settings.highlightStyle ?? "color-coded"} width-${settings.textWidth ?? "medium"}${toolsOpen ? " tools-open" : " tools-collapsed"}`}>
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
            {/* Phone: the reading settings fold behind "Aa" so the text gets the screen. */}
            <button
              type="button"
              className="ghost aa-btn"
              aria-expanded={toolsOpen}
              aria-label="Reading settings"
              onClick={() => setToolsOpen((v) => !v)}
            >
              Aa
            </button>
            <label className="font-size">
              <span>Size</span>
              <input
                type="range"
                min={18}
                max={maxSize}
                value={fontSize}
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
        {lang === "zh" ? <div className="reader-voice"><VoicePlayer body={spoken} lang={lang} onSpeaking={setSpeaking} /></div> : null}
      </div>

      <article
        className={`article${footer ? " has-footer" : ""}`}
        lang={lang === "en" ? "en-US" : "zh-CN"}
        onMouseLeave={() => setHover(null)}
        style={{
          fontFamily,
          fontSize: `${fontSize}px`,
        }}
      >
        {bodyContent}
      </article>
      {footer ? (
        <div className="reader-footer">{footer(() => Date.now() - openedAt.current)}</div>
      ) : (
        <div className="reader-end">
          <button type="button" className="primary done-btn" onClick={() => onDone(Date.now() - openedAt.current)}>
            I’m done
          </button>
        </div>
      )}

      {selectedToken?.isWord && selectedGloss && selectedTint
        ? createPortal(
            <div
              ref={popRef}
              className={`dock word-pop${popPos?.above ? " above" : ""}`}
              role="dialog"
              aria-label="Word status"
              lang={lang === "en" ? "en-US" : undefined}
              style={{
                top: popPos?.top ?? 0,
                left: popPos?.left ?? 0,
                visibility: popPos ? "visible" : "hidden",
                ["--arrow-x" as string]: `${popPos?.arrowX ?? 20}px`,
              }}
            >
              <div className="pop-head">
                <div className="dock-word" lang={lang === "en" ? "en-US" : "zh-CN"}>{selectedSurface}</div>
                {lang === "zh" ? <div className="dock-pinyin">{selectedGloss.pinyin}</div> : null}
              </div>
              <div className="dock-en">{selectedGloss.english}</div>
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
              <div className="dock-counts">
                Don’t know {selectedWord?.dontKnowCount ?? 0}
                <span aria-hidden="true"> · </span>
                Barely {selectedWord?.barelyCount ?? 0}
                <span aria-hidden="true"> · </span>
                Okay {selectedWord?.okayCount ?? 0}
              </div>
            </div>,
            document.body,
          )
        : null}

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
      data-sel={`${zone}-${token.index}`}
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
