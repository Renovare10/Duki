import { lazy, Suspense, useDeferredValue, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { AddText } from "./components/AddText";
import { Home } from "./components/Home";
import { displayWordKey, isEnglishWordKey, languageWordsView, mandarinOnly, localOnlyBuild, readLanguage, wordStorageKey, writeLanguage } from "./lib/language";
import { Reader } from "./components/Reader";
import { Review } from "./components/Review";
// Stats and its charts are their own chunk (the launch bundle doesn't carry them).
const Stats = lazy(() => import("./components/Stats").then((m) => ({ default: m.Stats })));
import { ThemeToggle } from "./components/ThemeToggle";
import { findBook } from "./lib/books";
import { documentTitle } from "./lib/page";
import {
  accountThemeKey,
  applyDocumentTheme,
  BOOT_THEME,
  legacyDeviceTheme,
  readThemeCache,
  rememberAccountTheme,
  rememberDeviceTheme,
  resolveTheme,
  writeThemeCache,
} from "./lib/theme";
import { parseShareHash, type ShareKind } from "./lib/share";
import { BookScreen } from "./components/Book";
import { WorkScreen } from "./components/Work";
import { findWork } from "./data/works";
import { personalReady } from "./lib/library";
import type { VocabProfile } from "./lib/difficulty";
import {
  isWorkRowId,
  loadChapter,
  loadEnWorkGlosses,
  loadToc,
  neighbors,
  parseWorkRowId,
  workChapterRow,
  workRowId,
  type WorkToc,
} from "./lib/works";
import { fetchWikiPage, randomWikipedia, searchWikipedia, wikiStub, wikiTextId } from "./lib/wiki";
import { fetchWikisourcePage, searchWikisource, wsTextId, wikisourceStubs } from "./lib/wikisource";
import {
  clearAuth,
  createPkce,
  ensureFreshAuth,
  forceRefresh,
  idTokenIsFresh,
  emailVerifiedFromIdToken,
  exchangeAuthCode,
  loadStoredAuth,
  logoutUrl,
  parseAuthCallback,
  PKCE_VERIFIER_KEY,
  storeAuth,
  stripAuthQuery,
  subjectFromIdToken,
  type AuthTokens,
  authorizeUrl,
  shouldTrySilentSignIn,
  hostedAuthTime,
  sessionStart,
  SILENT_SIGNIN_KEY,
  signupUrl,
  AuthExpiredError,
  hasStoredAuthKey,
} from "./lib/auth";
import { AppBar } from "./components/AppBar";
import { markSignedIn, markSignedOut, sharedSession, signedOutSince, ssoAlive } from "./vendor/chadm-session.js";
import { lastPullAt, markPulled, pullUrl, shouldPull } from "./vendor/chadm-handoff.js";
import { hadStartupHandoff, libraryHandoffUrl, peekHandoff, signInWithHandoff, takeHandoff } from "./lib/handoff";
import {
  applySyncState,
  deleteText,
  importBackup,
  DEFAULT_SETTINGS,
  loadAll,
  loadSettings,
  parseBackup,
  putSession,
  putEvent,
  putSettings,
  putText,
  putWord,
} from "./lib/db";
import { makeWordEvent } from "./lib/history";
import { sameExceptFontSize, seedDeviceFontSize, withDeviceFontSize, writeDeviceFontSize } from "./lib/device-font-size";
import { mergeSnapshots, packSnapshot, pullSnapshotWithTag, pushSnapshot, retryOnConflict, SignInExpiredError, type SyncSnapshot } from "./lib/sync";
import { ACCOUNT_STORAGE_BYTES, LOCAL_STORAGE_BYTES, assertNewStories, assertPlainText, assertStorageLimit, readTextImport, uploadedStoryBytes } from "./lib/storage-policy";
import { dukiApiBase } from "./lib/gutenberg";
import { glossaryLoaded, hasWord, loadGlossary, MAX_WORD_LEN, onGlossaryLoaded, setEnglishGlosses } from "./lib/glossary";
import { readRandomWiki, readScoreSnapshot, requestPersistentStorage, whenIdle, writeRandomWiki, writeScoreSnapshot } from "./lib/launch-cache";
import { HomeSkeleton, ReaderSkeleton } from "./components/Skeleton";
import { loadClassic, type ClassicBody } from "./lib/classics";
import { loadScriptChoice, saveScriptChoice, type ScriptChoice } from "./lib/script";
import { profilesFrom, type WordSetFile } from "./lib/word-sets";
import { MENU_ACTION_LABELS, MENU_GROUPS, type MenuActionId } from "./lib/menu";
import { buildLangToggle } from "./lib/lang-toggle";
import { remainingUniques, scoreCounts, scoreTokens } from "./lib/score";
import { segment } from "./lib/segment";
import { createScoreCache } from "./lib/score-cache";
import { applyReadingTap, applyReviewGrade } from "./lib/word";
import { isDue } from "./lib/review";
import { keepNewerWords, tapTime } from "./lib/word-merge";
import { afterPaint } from "./lib/after-paint";
import { withContinueHidden } from "./lib/shelf-state";
import { reconcileBuiltIns, sortTexts } from "./lib/builtins";
import { demoCloudBuild, demoPull, demoPush } from "./lib/demo-cloud";
import type {
  BackupFile,
  Bookmark,
  LibraryText,
  Language,
  ReaderSettings,
  ReaderTheme,
  ReadingSession,
  ReviewGrade,
  TextScore,
  WordEvent,
  WordRecord,
  WordStatus,
} from "./types";

// Production: false, so sign-in and Mandarin cloud sync behave exactly as before. Only a build
// made with VITE_DUKI_CLOUD_SYNC=off is local-only. English rows never sync either way.
const LOCAL_DRAFT = localOnlyBuild();
/** TEST preview: a fake slow account in this browser (see lib/demo-cloud.ts). Off in production. */
const DEMO_CLOUD = LOCAL_DRAFT && demoCloudBuild();

/** fetch(), started once the current frame is painted and the browser is idle. */
function fetchAfterPaint(url: string): Promise<Response> {
  return new Promise<void>((resolve) => afterPaint(() => whenIdle(resolve, 1500))).then(() => fetch(url));
}

let contentPromise: Promise<typeof import("./data/content")> | null = null;
/** The built-in library chunk (data/content.ts), loaded once, off the launch path. */
function loadContent() {
  if (!contentPromise) {
    contentPromise = import("./data/content").then(
      (m) => {
        setEnglishGlosses(m.EN_GLOSSES);
        return m;
      },
      (err) => {
        contentPromise = null;
        throw err;
      },
    );
  }
  return contentPromise;
}


type View =
  | { name: "home"; shelf?: string }
  | { name: "add" }
  | { name: "reader"; id: string }
  | { name: "book"; id: string }
  | { name: "work"; id: string }
  | { name: "share"; kind: ShareKind; key: string }
  | { name: "review"; focus?: string }
  | { name: "stats" };

function hasHan(text: string): boolean {
  return /[\u3400-\u9fff]/.test(text);
}

function firstLineTitle(body: string, lang: Language = "zh"): string {
  const line = body.replace(/\s+/g, " ").trim();
  return line.slice(0, lang === "en" ? 48 : 12) || "Untitled";
}

function viewToHash(view: View): string {
  if (view.name === "home") {
    return view.shelf ? `#/shelf/${encodeURIComponent(view.shelf)}` : "#/";
  }
  if (view.name === "add") return "#/add";
  if (view.name === "book") return `#/book/${encodeURIComponent(view.id)}`;
  if (view.name === "work") return `#/work/${encodeURIComponent(view.id)}`;
  if (view.name === "stats") return "#/stats";
  if (view.name === "share") {
    return `#/r/${view.kind}/${encodeURIComponent(view.key)}`;
  }
  if (view.name === "review") {
    return view.focus ? `#/review/${encodeURIComponent(view.focus)}` : "#/review";
  }
  return `#/read/${encodeURIComponent(view.id)}`;
}

function hashToView(hash: string): View {
  const raw = hash.replace(/^#/, "") || "/";
  const path = raw.startsWith("/") ? raw : `/${raw}`;
  if (path === "/" || path === "") return { name: "home" };
  if (path.startsWith("/shelf/")) {
    return { name: "home", shelf: decodeURIComponent(path.slice("/shelf/".length)) };
  }
  if (path === "/add") return { name: "add" };
  if (path.startsWith("/book/")) {
    return { name: "book", id: decodeURIComponent(path.slice("/book/".length)) };
  }
  if (path.startsWith("/work/")) {
    return { name: "work", id: decodeURIComponent(path.slice("/work/".length)) };
  }
  if (path === "/stats" || path.startsWith("/stats?")) return { name: "stats" };
  if (path === "/review") return { name: "review" };
  if (path.startsWith("/review/")) {
    return { name: "review", focus: decodeURIComponent(path.slice("/review/".length)) };
  }
  const shared = parseShareHash(hash);
  if (shared) return { name: "share", kind: shared.kind, key: shared.key };
  if (path.startsWith("/read/")) {
    return { name: "reader", id: decodeURIComponent(path.slice("/read/".length)) };
  }
  return { name: "home" };
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => readLanguage(window.localStorage));
  const [view, setView] = useState<View>(() => hashToView(window.location.hash));
  const [ready, setReady] = useState(false);
  /** The built-in library chunk has loaded and the stored rows match it (see loadContent). */
  const [contentReady, setContentReady] = useState(false);
  /** The Mandarin dictionary has loaded (it is no longer on the launch path). */
  const [glossaryReady, setGlossaryReady] = useState(() => glossaryLoaded());
  const [glossaryError, setGlossaryError] = useState(false);
  const [bootError, setBootError] = useState<string | null>(null);
  const [texts, setTexts] = useState<LibraryText[]>([]);
  const [words, setWords] = useState<Map<string, WordRecord>>(new Map());
  const [sessions, setSessions] = useState<ReadingSession[]>([]);
  const [wordEvents, setWordEvents] = useState<WordEvent[]>([]);
  const [settings, setSettings] = useState<ReaderSettings>(DEFAULT_SETTINGS);
  const [paste, setPaste] = useState("");
  const [title, setTitle] = useState("");
  const [pasteError, setPasteError] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [wikiErrors, setWikiErrors] = useState<Record<string, string>>({});
  const [wikiLoading, setWikiLoading] = useState<string | null>(null);
  const [classicPair, setClassicPair] = useState<ClassicBody | null>(null);
  const [scriptChoice, setScriptChoice] = useState<ScriptChoice>(() => loadScriptChoice());
  const [profileTick, setProfileTick] = useState(0);
  const profilesRef = useRef<Map<string, VocabProfile> | null>(null);
  const [shareTextId, setShareTextId] = useState<string | null>(null);
  const [shareMissing, setShareMissing] = useState(false);
  /** Chapter bodies of long works, fetched on open; never persisted. */
  const [workBodies, setWorkBodies] = useState<Map<string, string>>(new Map());
  const workBodiesRef = useRef(workBodies);
  workBodiesRef.current = workBodies;
  const [workTocs, setWorkTocs] = useState<Map<string, WorkToc>>(new Map());
  const [workError, setWorkError] = useState<string | null>(null);
  const [auth, setAuth] = useState<AuthTokens | null>(() => LOCAL_DRAFT ? null : loadStoredAuth());
  /** A `?code=` sign-in exchange is in flight, so we don't know who this is yet. */
  const [authPending, setAuthPending] = useState(
    () => !LOCAL_DRAFT && (
      (parseAuthCallback(window.location.search, window.location.hash) !== null &&
        Boolean(window.sessionStorage.getItem(PKCE_VERIFIER_KEY))) ||
      // A #sso= handoff from the library is signing in (docs/SSO.md).
      Boolean(peekHandoff() && "code" in peekHandoff()! && !loadStoredAuth() && navigator.onLine)),
  );
  /** IndexedDB settings have been read (fast path, ahead of the glossary). */
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const settingsLoadedRef = useRef(false);
  /** The signed-in account's snapshot has been pulled (or that failed / timed out). */
  const [accountSettled, setAccountSettled] = useState(false);
  const [themeCache, setThemeCache] = useState(() => readThemeCache());
  const wordsRef = useRef(words);
  wordsRef.current = words;
  const textsRef = useRef(texts);
  textsRef.current = texts;
  const sessionsRef = useRef(sessions);
  sessionsRef.current = sessions;
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const authRef = useRef(auth);
  authRef.current = auth;
  const syncingRef = useRef(false);
  /** Something changed while a sync was running: run one more when it ends. */
  const resyncRef = useRef(false);
  /** Word writes, chained so they reach IndexedDB in tap order. */
  const wordWritesRef = useRef<Promise<void>>(Promise.resolve());
  const [syncBusy, setSyncBusy] = useState(false);
  /** A status tap could not be written on this device. */
  const [saveError, setSaveError] = useState<string | null>(null);
  const syncTimerRef = useRef<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  /** "I'm done": untapped words waiting to be marked Okay (Undo window). */
  const [pendingKnown, setPendingKnown] = useState<{ textId: string; title: string; keys: string[] } | null>(null);
  const pendingKnownRef = useRef<typeof pendingKnown>(null);
  const pendingKnownTimerRef = useRef<number | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const topbarRef = useRef<HTMLElement>(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  function navigate(next: View) {
    setMenuOpen(false);
    const hash = viewToHash(next);
    if (window.location.hash !== hash) window.location.hash = hash;
    else setView(next);
  }

  useEffect(() => {
    function onHash() {
      setView(hashToView(window.location.hash));
    }
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 720px)");
    function onViewport() {
      if (!mq.matches) setMenuOpen(false);
    }
    mq.addEventListener("change", onViewport);
    return () => mq.removeEventListener("change", onViewport);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function onPointerDown(event: PointerEvent) {
      const node = event.target;
      if (!(node instanceof Node)) return;
      if (topbarRef.current?.contains(node)) return;
      setMenuOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);


  const accountKey = auth
    ? accountThemeKey(subjectFromIdToken(auth.idToken), auth.email ?? null)
    : null;
  const resolvedTheme = resolveTheme({
    authPending,
    signedIn: Boolean(auth),
    deviceTheme: themeCache.device,
    deviceMigrated: themeCache.migrated,
    accountTheme: accountKey ? themeCache.accounts[accountKey] ?? null : null,
    settings: settingsLoaded ? settings : null,
    accountSettled,
  });
  /** What's on screen: night (the boot theme) until the preference is known. */
  const displayTheme = resolvedTheme ?? BOOT_THEME;

  useEffect(() => {
    if (resolvedTheme) applyDocumentTheme(resolvedTheme, { fade: true });
  }, [resolvedTheme]);

  // Fast settings read so the theme doesn't wait on the glossary download.
  useEffect(() => {
    let cancelled = false;
    loadSettings()
      .then((loaded) => {
        // Font size is per device: adopt the size already on this device before any sync.
        seedDeviceFontSize(loaded.fontSize);
        if (!cancelled && !settingsLoadedRef.current) setSettings(withDeviceFontSize(loaded));
      })
      .catch(() => {
        /* fall back to defaults */
      })
      .finally(() => {
        if (cancelled) return;
        settingsLoadedRef.current = true;
        setSettingsLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Signed in: no API configured → nothing to wait for; otherwise don't hold
  // the boot theme forever if the pull is slow.
  useEffect(() => {
    if (!auth || accountSettled) return;
    if (!dukiApiBase()) {
      setAccountSettled(true);
      return;
    }
    const timer = window.setTimeout(() => setAccountSettled(true), 6000);
    return () => window.clearTimeout(timer);
  }, [auth, accountSettled]);

  // Remember the account's synced theme for an instant, flicker-free next load.
  useEffect(() => {
    if (!accountKey || !accountSettled || !settingsLoaded) return;
    if (themeCache.accounts[accountKey] === settings.theme) return;
    setThemeCache(rememberAccountTheme(accountKey, settings.theme));
  }, [accountKey, accountSettled, settingsLoaded, settings.theme, themeCache]);

  // One-time: a guest who picked night before this device cache existed keeps it.
  useEffect(() => {
    if (auth || authPending || !settingsLoaded || themeCache.migrated) return;
    const legacy = legacyDeviceTheme(settings);
    setThemeCache(
      writeThemeCache((c) => ({
        ...c,
        device: c.device ?? (legacy === "night" ? "night" : null),
        migrated: true,
      })),
    );
  }, [auth, authPending, settingsLoaded, settings, themeCache.migrated]);

  useEffect(() => {
    let page = "";
    if (view.name === "reader") page = texts.find((item) => item.id === view.id)?.title ?? "";
    else if (view.name === "book") {
      page = texts.find((item) => item.seriesId === view.id)?.seriesTitle ?? "";
    } else if (view.name === "work") page = findWork(view.id, lang)?.title ?? "";
    else if (view.name === "review") page = "Review";
    else if (view.name === "stats") page = "Stats";
    else if (view.name === "add") page = "Add text";
    document.title = documentTitle(page);
  }, [view, texts, lang]);

  useEffect(() => {
    const parsed = parseAuthCallback(window.location.search, window.location.hash);
    if (LOCAL_DRAFT) return;
    if (!parsed) return;
    window.history.replaceState(
      null,
      "",
      stripAuthQuery(window.location.pathname, window.location.hash),
    );
    const verifier = window.sessionStorage.getItem(PKCE_VERIFIER_KEY);
    if (!verifier) {
      setAuthPending(false);
      return;
    }
    void exchangeAuthCode(parsed.code, verifier, window.location.origin)
      .then((signedIn) => {
        const tokens = { ...signedIn, signedInAt: Date.now() };
        storeAuth(tokens);
        markShared(tokens);
        setAccountSettled(false);
        setAuth(tokens);
        window.sessionStorage.removeItem(PKCE_VERIFIER_KEY);
      })
      .catch(() => {
        /* stay a guest */
      })
      .finally(() => setAuthPending(false));
  }, []);

  // #sso=<code>&u=<username> from the library's app tray (or answering our pull): sign in with
  // Cognito custom auth. Already signed in here: the unused code just expires (60 s).
  useEffect(() => {
    if (LOCAL_DRAFT) return;
    const h = takeHandoff();
    if (!h) return;
    if (!("code" in h)) {
      markPulled(); // the library had no session to hand over: don't ask again soon
      // …and nobody is signed in on either app, so the shared hint is stale: clear it (not
      // "everywhere": nobody signed out).
      if (!loadStoredAuth()) {
        markSignedOut();
        setShared(sharedSession());
      }
      return;
    }
    if (loadStoredAuth() || !navigator.onLine) {
      setAuthPending(false);
      return;
    }
    void signInWithHandoff(h)
      .then((tokens) => {
        markShared(tokens);
        setShared(sharedSession());
        setAccountSettled(false);
        authRef.current = tokens;
        setAuth(tokens);
      })
      .catch((err) => {
        console.warn("sign-in handoff", err); // stay signed out; "Continue as" is offered
      })
      .finally(() => setAuthPending(false));
  }, []);

  // Shared chadmurchison.com session (docs/SSO.md): refresh the cookies while signed in here, and
  // end this session if someone signed out in another app since it started.
  function markShared(tokens: AuthTokens) {
    // hostedAuthTime is 0 for a handoff sign-in: no hosted UI session, so no silent sign-in promise.
    markSignedIn({ email: tokens.email, authTime: hostedAuthTime(tokens) });
  }
  const [shared, setShared] = useState(() => sharedSession());
  useEffect(() => {
    if (LOCAL_DRAFT) return;
    function sync() {
      const stored = loadStoredAuth();
      if (stored && signedOutSince(sessionStart(stored))) signOutLocal(false);
      else if (stored) markShared(stored);
      setShared(sharedSession());
    }
    sync();
    function onVisible() {
      if (!document.hidden) sync();
    }
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);
  const [continueDismissed, setContinueDismissed] = useState(
    () => window.sessionStorage.getItem("duki.sso.dismissed") === "1",
  );

  // Signed in on another chadmurchison.com app but not here yet: while Cognito's session is alive,
  // one silent redirect signs in with no password; otherwise the "Continue as" prompt offers one tap.
  useEffect(() => {
    if (hadStartupHandoff()) return; // a handoff is signing in (or the library just said it can't)
    let cancelled = false;
    void (async () => {
      await checkStoredSession();
      if (!cancelled) silentOrPull();
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  /**
   * At startup: refresh a stale stored sign-in now (max 5 s), so one that ran out (refresh refused)
   * is noticed before the silent sign-in / pull decision rather than on the first sync.
   */
  async function checkStoredSession() {
    if (LOCAL_DRAFT) return;
    const stored = loadStoredAuth();
    if (!stored || !navigator.onLine || idTokenIsFresh(stored.idToken)) return;
    try {
      const tokens = await Promise.race([
        ensureFreshAuth(stored),
        new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 5000)),
      ]);
      if (!tokens || tokens === stored) return;
      storeAuth(tokens);
      markShared(tokens);
      authRef.current = tokens;
      setAuth(tokens);
    } catch (err) {
      if (err instanceof AuthExpiredError) signOutLocal(false, { keepHint: true });
    }
  }

  function silentOrPull() {
    if (LOCAL_DRAFT) return;
    let lastTriedAt: number | null = Number(window.sessionStorage.getItem(SILENT_SIGNIN_KEY)) || null;
    const s = sharedSession();
    if (
      !shouldTrySilentSignIn({
        signedIn: Boolean(loadStoredAuth()),
        callbackInUrl: parseAuthCallback(window.location.search, window.location.hash) !== null,
        hint: s.signedIn,
        online: navigator.onLine,
        lastTriedAt,
        ssoAlive: ssoAlive(s),
      })
    ) {
      // Too long since the password sign-in for a silent redirect: ask the library (signed in
      // there?) for a one-time code instead, once per tab per 5 min (docs/SSO.md, "Pull").
      if (
        shouldPull({
          signedIn: Boolean(loadStoredAuth()),
          hint: s.signedIn,
          online: navigator.onLine,
          inProgress: parseAuthCallback(window.location.search, window.location.hash) !== null,
          lastTriedAt: lastPullAt(),
        })
      ) {
        markPulled();
        window.location.assign(pullUrl("duki", window.location.hash));
      }
      return;
    }
    lastTriedAt = Date.now();
    window.sessionStorage.setItem(SILENT_SIGNIN_KEY, String(lastTriedAt));
    void onSignIn();
  }

  /** App tray: the library opens signed in with a one-time code from Duki's API (docs/SSO.md). */
  async function openApp(app: { id: string }): Promise<string | null> {
    if (LOCAL_DRAFT) return null;
    if (app.id !== "library" || !authRef.current) return null;
    try {
      return await libraryHandoffUrl(authRef.current, "", {
        onRefreshed: (tokens) => {
          markShared(tokens);
          authRef.current = tokens;
          setAuth(tokens);
        },
      });
    } catch (err) {
      if (err instanceof AuthExpiredError) signOutLocal(false, { keepHint: true });
      console.warn("sign-in handoff", err);
      return null;
    }
  }

  async function onSignIn(signup = false) {
    if (LOCAL_DRAFT) {
      setSyncError("Sign-in is off in this local preview. Progress stays on this device.");
      return;
    }
    const pkce = await createPkce();
    window.sessionStorage.setItem(PKCE_VERIFIER_KEY, pkce.verifier);
    const url = signup ? signupUrl : authorizeUrl;
    window.location.assign(url(window.location.origin, pkce.challenge, sharedSession().email));
  }

  /** Sign out. Always works: local state is cleared first, then the hosted UI session ends. */
  function onSignOut() {
    if (LOCAL_DRAFT) return;
    signOutLocal(true);
    window.sessionStorage.setItem(SILENT_SIGNIN_KEY, String(Date.now()));
    window.location.assign(logoutUrl(window.location.origin));
  }

  /**
   * Forget the tokens here and the shared hint. everywhere: a real Sign out (the other apps follow).
   * keepHint: this app's sign-in ran out (refresh refused) but nobody signed out, so keep the shared
   * hint: the next load pulls a handoff from the library, whose sign-in may be newer. If the library
   * has none either, its #sso=none answer clears the hint.
   */
  function signOutLocal(everywhere: boolean, { keepHint = false }: { keepHint?: boolean } = {}) {
    try {
      if (!keepHint) markSignedOut({ everywhere });
      clearAuth();
    } catch {
      /* storage blocked */
    }
    authRef.current = null;
    setAuth(null);
    setSyncError(null);
  }

  function localSnapshot() {
    // The v1 account protocol is Mandarin-only: English rows never leave the device.
    return packSnapshot(mandarinOnly({
      words: [...wordsRef.current.values()],
      texts: textsRef.current,
      sessions: sessionsRef.current,
      settings: settingsRef.current,
    }));
  }

  /**
   * One pull → merge → push round. Status taps can land at any point while it runs (the GET can
   * take seconds), so the merge starts from the current words, IndexedDB only takes a synced word
   * when it is newer (applySyncState), and the reload keeps any word tapped meanwhile
   * (keepNewerWords). The follow-up sync (resyncRef) then pushes those taps.
   */
  async function syncRound(
    pull: () => Promise<{ snapshot: SyncSnapshot | null; etag: string | null }>,
    push: (next: SyncSnapshot, remote: SyncSnapshot | null, etag: string | null) => Promise<void>,
  ) {
    let next = localSnapshot();
    const pulled = await pull();
    const remote = pulled.snapshot;
    if (remote) {
      next = mergeSnapshots(localSnapshot(), mandarinOnly(remote));
      await applySyncState(next);
      const loaded = await loadAll();
      const sorted = loaded.texts.sort(
        (a, b) => a.createdAt - b.createdAt || a.title.localeCompare(b.title),
      );
      textsRef.current = sorted;
      setTexts(sorted);
      const loadedWords = new Map(loaded.words.map((w) => [w.hanzi, w]));
      const kept = keepNewerWords(loadedWords, wordsRef.current.values());
      wordsRef.current = kept;
      setWords((prev) => keepNewerWords(loadedWords, prev.values()));
      setSessions(loaded.sessions);
      setSettings(withDeviceFontSize(loaded.settings));
      next = packSnapshot(mandarinOnly({
        words: [...kept.values()],
        texts: sorted,
        sessions: loaded.sessions,
        settings: loaded.settings,
      }));
    }
    setAccountSettled(true);
    await push(next, remote, pulled.etag);
  }

  function afterSync() {
    if (!resyncRef.current) return;
    resyncRef.current = false;
    scheduleCloudPush();
  }

  async function runDemoCloudSync() {
    syncingRef.current = true;
    setSyncBusy(true);
    try {
      await syncRound(demoPull, (next) => demoPush(next));
      setSyncError(null);
    } catch (err) {
      setSyncError(err instanceof Error ? `${err.message} Changes are still on this device.` : "Could not sync. Changes are still on this device.");
      setAccountSettled(true);
    } finally {
      syncingRef.current = false;
      setSyncBusy(false);
      afterSync();
    }
  }

  async function runCloudSync(retried = false) {
    if (LOCAL_DRAFT && !DEMO_CLOUD) return;
    if (syncingRef.current) {
      // Don't drop it: a tap made during this sync isn't in what it pushes.
      resyncRef.current = true;
      return;
    }
    if (DEMO_CLOUD) return runDemoCloudSync();
    const stored = authRef.current;
    if (!stored?.idToken) return;
    syncingRef.current = true;
    let retry = false;
    try {
      const tokens = await ensureFreshAuth(stored);
      if (tokens !== stored) {
        storeAuth(tokens);
        markShared(tokens);
        authRef.current = tokens;
        setAuth(tokens);
      }
      if (!emailVerifiedFromIdToken(tokens.idToken)) {
        setSyncError("Verify your email to sync. Your stories stay on this device (1 MB limit for new imports).");
        setAccountSettled(true);
        return;
      }
      // The server refuses a save if the account changed since our GET (409). Then
      // re-fetch, merge exactly as before, and retry; a few attempts are plenty.
      await retryOnConflict(() => syncRound(
        () => pullSnapshotWithTag(tokens.idToken),
        (next, remote, etag) => pushSnapshot(tokens.idToken, next, fetch, remote?.texts ?? [], { ifMatch: etag }),
      ));
      setSyncError(null);
    } catch (err) {
      // The API refused a token we thought was valid (revoked, clock skew): refresh once and retry.
      if (err instanceof SignInExpiredError && !retried && authRef.current?.refreshToken) {
        try {
          const next = await forceRefresh(authRef.current);
          storeAuth(next);
          markShared(next);
          authRef.current = next;
          setAuth(next);
          retry = true;
          return;
        } catch (refreshErr) {
          err = refreshErr;
        }
      }
      // Refused refresh: cleanly signed out here (no half signed-in state). Offline: stay as is.
      if (err instanceof AuthExpiredError) signOutLocal(false, { keepHint: true });
      setSyncError(err instanceof Error ? `${err.message} Changes are still on this device.` : "Could not sync. Changes are still on this device.");
      setAccountSettled(true);
    } finally {
      syncingRef.current = false;
      if (retry) void runCloudSync(true);
      else afterSync();
    }
  }

  function scheduleCloudPush() {
    if (LOCAL_DRAFT && !DEMO_CLOUD) return;
    if (!DEMO_CLOUD && !authRef.current?.idToken) return;
    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = window.setTimeout(() => {
      void runCloudSync();
    }, 1500);
  }

  // Launch (Dec 2026 speed work): render from IndexedDB at once. The built-in library chunk and
  // the dictionary load in the background; only a first launch (empty IndexedDB) waits for the
  // library, behind a skeleton.
  useEffect(() => {
    let cancelled = false;
    // A returning device already has every built-in row: fetch and parse the 1.8 MB library chunk
    // after the first paint instead of during it. A first launch needs it now.
    const seededBefore = (() => {
      try {
        return window.localStorage.getItem("duki.seeded") === "1";
      } catch {
        return false;
      }
    })();
    if (!seededBefore) void loadContent().catch(() => {});
    (async () => {
      try {
        const loaded = await loadAll();
        if (cancelled) return;
        const returning = loaded.texts.some((t) => t.kind !== "paste");
        let rows = loaded.texts;
        if (!returning) {
          const c = await loadContent();
          if (cancelled) return;
          const fresh = reconcileBuiltIns(rows, [...c.CATALOG, ...c.EN_SAMPLES]);
          if (fresh) {
            // Saved in the background: the shelves don't wait on ~1,000 IndexedDB writes.
            void Promise.all(fresh.writes.map((t) => putText(t))).catch(() => {});
            rows = fresh.texts;
          }
        }
        const seeded = sortTexts([...rows]);
        textsRef.current = seeded;
        setTexts(seeded);
        setWords(new Map(loaded.words.map((w) => [w.hanzi, w])));
        setSessions(loaded.sessions);
        setWordEvents(loaded.events);
        seedDeviceFontSize(loaded.settings.fontSize);
        setSettings(withDeviceFontSize(loaded.settings));
        settingsLoadedRef.current = true;
        setSettingsLoaded(true);
        setReady(true);
        performance.mark("duki:ready");
        afterPaint(() => window.dispatchEvent(new Event("duki:ready")));
        afterPaint(() => startGlossary());
        if (returning) {
          await new Promise<void>((resolve) => afterPaint(() => whenIdle(resolve, 1500)));
          const c = await loadContent();
          if (cancelled) return;
          // Against the live rows: a sync or an open may have changed them since boot.
          const next = reconcileBuiltIns(textsRef.current, [...c.CATALOG, ...c.EN_SAMPLES]);
          if (next) {
            textsRef.current = next.texts;
            setTexts(next.texts);
            await Promise.all(next.writes.map((t) => putText(t)));
          }
        }
        if (cancelled) return;
        performance.mark("duki:content");
        try {
          window.localStorage.setItem("duki.seeded", "1");
        } catch {
          /* fine: next launch just loads the library chunk early again */
        }
        setContentReady(true);
        hydrateRemote();
        whenIdle(() => void requestPersistentStorage(), 5000);
      } catch (err) {
        setBootError(err instanceof Error ? err.message : "Could not open local storage.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  function startGlossary() {
    setGlossaryError(false);
    loadGlossary().catch(() => setGlossaryError(true));
  }

  useEffect(() => onGlossaryLoaded(() => {
    performance.mark("duki:glossary");
    setGlossaryReady(true);
  }), []);

  // No dictionary yet (offline first launch): try again when the connection is back.
  useEffect(() => {
    if (!glossaryError) return;
    window.addEventListener("online", startGlossary);
    return () => window.removeEventListener("online", startGlossary);
  }, [glossaryError]);

  // Sync after the built-in rows are reconciled, so a merge never races the content update.
  useEffect(() => {
    if (!ready || !contentReady || (!auth && !DEMO_CLOUD)) return;
    void runCloudSync();
  }, [ready, contentReady, auth]);

  useEffect(() => {
    if (!ready) return;
    let cancel = false;
    // 1.5 MB of word profiles for the Wikipedia/Wikisource rows: after the first paint, not during it.
    fetchAfterPaint("/meta/word-sets.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: WordSetFile | null) => {
        if (cancel || !data?.vocab || !data.texts) return;
        profilesRef.current = profilesFrom(data);
        setProfileTick((n) => n + 1);
      })
      .catch(() => {
        /* cards stay unscored until a fetch */
      });
    return () => {
      cancel = true;
    };
  }, [ready]);

  // English records are stored under an "en:" prefix; every other key is Mandarin, as before.
  const languageWords = useMemo(() => languageWordsView(words, lang), [words, lang]);
  const statuses = useMemo(() => {
    const map = new Map<string, WordStatus>();
    for (const [hanzi, rec] of languageWords) map.set(hanzi, rec.status);
    return map;
  }, [languageWords]);

  // Library scores (home, shelves, stats) re-score every text, so a status tap must never wait
  // on them: they keep the last value while reading and catch up in a deferred render after.
  const readingNow = view.name === "reader" || view.name === "share";
  const frozenStatusesRef = useRef(statuses);
  if (!readingNow) frozenStatusesRef.current = statuses;
  const scoreStatuses = useDeferredValue(readingNow ? frozenStatusesRef.current : statuses);
  const tokenCache = useRef(new Map<string, { body: string; tokens: ReturnType<typeof segment> }>());
  function cachedTokens(text: LibraryText) {
    const hit = tokenCache.current.get(text.id);
    if (hit && hit.body === text.body) return hit.tokens;
    const tokens = segment(text.body, hasWord, MAX_WORD_LEN, text.lang);
    tokenCache.current.set(text.id, { body: text.body, tokens });
    return tokens;
  }
  const scoreCache = useRef<ReturnType<typeof createScoreCache> | null>(null);
  if (!scoreCache.current) scoreCache.current = createScoreCache();
  /** Last session's scores on this device: shown until the dictionary has loaded (lib/launch-cache). */
  const scoreSnapshot = useMemo(() => ({ zh: readScoreSnapshot("zh") }), []);
  const scores = useMemo(() => {
    const map = new Map<string, TextScore>();
    const profiles = profilesRef.current;
    for (const text of texts) {
      const profile = profiles?.get(text.id);
      const waitingOn =
        (text.lang ?? "zh") === "zh" && (text.body.trim() ? !glossaryReady : !profiles);
      if (waitingOn) {
        // Segmenting Mandarin needs the dictionary (and a remote row its word profile, loaded
        // after first paint); until then, last session's score. Never cache a placeholder.
        const snap = scoreSnapshot.zh.get(text.id);
        if (snap) map.set(text.id, snap);
        continue;
      }
      map.set(text.id, scoreCache.current!.get(text, scoreStatuses, profile, () =>
        text.body.trim()
          ? scoreTokens(cachedTokens(text), scoreStatuses)
          : profile ? scoreCounts(profile.words, profile.counts, scoreStatuses) : scoreTokens([], scoreStatuses),
      ));
    }
    const ids = new Set(texts.map((text) => text.id));
    scoreCache.current!.retain(ids);
    for (const id of tokenCache.current.keys()) if (!ids.has(id)) tokenCache.current.delete(id);
    return map;
  }, [texts, scoreStatuses, profileTick, glossaryReady]);

  // Keep the snapshot for the next launch, a few seconds after scores settle (idle, off the tap path).
  useEffect(() => {
    if (!glossaryReady || !contentReady) return;
    const id = window.setTimeout(() => whenIdle(() => {
      const zh = new Map<string, TextScore>();
      for (const text of textsRef.current) {
        const s = scores.get(text.id);
        if (s && s.total > 0 && (text.lang ?? "zh") === "zh") zh.set(text.id, s);
      }
      writeScoreSnapshot("zh", zh);
    }), 4000);
    return () => window.clearTimeout(id);
  }, [scores, glossaryReady, contentReady]);

  const languageTexts = useMemo(() => texts.filter((t) => (t.lang ?? "zh") === lang), [texts, lang]);
  const languageTextIds = useMemo(() => new Set(languageTexts.map((t) => t.id)), [languageTexts]);
  const languageScores = useMemo(() => new Map([...scores].filter(([id]) => languageTextIds.has(id))), [scores, languageTextIds]);
  const languageSessions = useMemo(() => sessions.filter((s) => languageTextIds.has(s.textId)), [sessions, languageTextIds]);
  const deferredEvents = useDeferredValue(wordEvents);
  const languageEvents = useMemo(
    () =>
      deferredEvents
        .filter((e) => (lang === "en") === isEnglishWordKey(e.hanzi))
        .map((e) => (lang === "en" ? { ...e, hanzi: displayWordKey(e.hanzi) } : e)),
    [deferredEvents, lang],
  );
  const currentRow =
    view.name === "reader"
      ? languageTexts.find((t) => t.id === view.id)
      : view.name === "share" && shareTextId
        ? languageTexts.find((t) => t.id === shareTextId)
        : undefined;
  const readingWork = view.name === "reader" ? parseWorkRowId(view.id) : null;
  // Work chapters: the stored row has no body; attach the fetched one for reading.
  const current =
    currentRow && isWorkRowId(currentRow.id)
      ? workBodies.has(currentRow.id)
        ? { ...currentRow, body: workBodies.get(currentRow.id)! }
        : undefined
      : currentRow;
  const personal = useMemo(() => personalReady(scoreStatuses), [scoreStatuses]);
  const reviewDue = useMemo(() => {
    if (view.name !== "home") return 0;
    const now = Date.now();
    let n = 0;
    for (const w of languageWords.values()) if (isDue(w, now)) n += 1;
    return n;
  }, [languageWords, view.name]);
  /** Mandarin taps need the dictionary; English taps need the content chunk's glosses. */
  const readerReady = current ? ((current.lang ?? "zh") === "en" ? contentReady || isWorkRowId(current.id) : glossaryReady) : false;

  function mergeIncoming(incoming: LibraryText[]) {
    if (incoming.length === 0) return;
    const byId = new Map(textsRef.current.map((t) => [t.id, t]));
    for (const item of incoming) {
      const existing = byId.get(item.id);
      if (!existing) byId.set(item.id, item);
      else if (!existing.body.trim() && item.body.trim()) byId.set(item.id, { ...existing, ...item });
      else if (!existing.body.trim()) byId.set(item.id, { ...item, ...existing, body: existing.body });
    }
    const next = [...byId.values()].sort(
      (a, b) => a.createdAt - b.createdAt || a.title.localeCompare(b.title),
    );
    textsRef.current = next;
    setTexts(next);
  }

  /**
   * The random-Wikipedia row used to cost a zh.wikipedia call on every launch. Now its titles are
   * kept on this device for a day and refreshed when the browser is idle.
   */
  function hydrateRemote() {
    const cached = readRandomWiki();
    const now = Date.now();
    if (cached.titles.length) mergeIncoming(cached.titles.map((title, i) => wikiStub(title, now + i)));
    mergeIncoming(wikisourceStubs(800));
    if (!cached.stale || !navigator.onLine) return;
    window.setTimeout(() => whenIdle(() => {
      randomWikipedia()
        .then((extra) => {
          writeRandomWiki(extra.map((t) => t.wikiTitle).filter((t): t is string => Boolean(t)));
          mergeIncoming(extra);
        })
        .catch(() => {
          /* random wiki optional */
        });
    }), 8000);
  }

  async function onRemoteSearch(query: string) {
    const q = query.trim();
    if (q.length < 2) return;
    const batches = await Promise.allSettled([
      searchWikipedia(q),
      searchWikisource(q),
    ]);
    for (const batch of batches) {
      if (batch.status === "fulfilled") mergeIncoming(batch.value);
    }
  }

  async function fillRemote(id: string, mode: "score" | "read"): Promise<LibraryText | null> {
    const text = textsRef.current.find((t) => t.id === id);
    if (!text) return null;
    if (text.gutenbergId || text.kind === "gutenberg") {
      setWikiErrors((prev) => ({ ...prev, [id]: "This text isn’t available in the library." }));
      return null;
    }
    const needsFetch =
      !text.body.trim() ||
      (mode === "read" && text.preview && Boolean(text.wikiTitle));
    if (!needsFetch) return text;

    setWikiLoading(id);
    setWikiErrors((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    try {
      let next = { ...text };
      if (text.wikiTitle) {
        const page = await fetchWikiPage(text.wikiTitle, { full: mode === "read", lang: text.lang });
        next = {
          ...text,
          title: page.title,
          body: page.extract,
          source: "From Wikipedia, CC BY-SA",
          sourceUrl: page.url,
          preview: mode === "score",
        };
      } else if (text.wsTitle || text.kind === "wikisource") {
        const classic = await loadClassic(text.id);
        if (classic) {
          setClassicPair(classic);
          if (text.body.trim()) return text;
          next = {
            ...text,
            body: classic.simplified,
            source: text.source || "From Wikisource (public domain / CC BY-SA)",
            sourceUrl: text.sourceUrl || classic.url,
            preview: false,
          };
        } else if (text.wsTitle) {
          const page = await fetchWikisourcePage(text.wsTitle);
          next = {
            ...text,
            title: text.title || page.title,
            body: page.extract,
            source: "From Wikisource (public domain / CC BY-SA)",
            sourceUrl: page.url,
            preview: false,
          };
        } else {
          return text;
        }
      } else {
        return text;
      }
      await saveText(next);
      return next;
    } catch (err) {
      setWikiErrors((prev) => ({
        ...prev,
        [id]: err instanceof Error ? err.message : "Could not load this text.",
      }));
      return null;
    } finally {
      setWikiLoading(null);
    }
  }

  async function onScoreCard(id: string) {
    await fillRemote(id, "score");
  }

  async function onOpen(id: string) {
    if (isWorkRowId(id)) {
      navigate({ name: "reader", id });
      return;
    }
    const text = textsRef.current.find((t) => t.id === id);
    if (!text) return;
    if (!text.body.trim() || text.preview) {
      const loaded = await fillRemote(id, "read");
      if (!loaded) return;
    }
    navigate({ name: "reader", id });
  }

  useEffect(() => {
    if (!ready || view.name !== "share") {
      if (view.name !== "share") {
        setShareTextId(null);
        setShareMissing(false);
      }
      return;
    }
    const kind = view.kind;
    const key = view.key;
    let cancelled = false;
    (async () => {
      const text = await ensureSharedText(kind, key);
      if (cancelled) return;
      if (!text) {
        setShareTextId(null);
        setShareMissing(true);
        return;
      }
      setShareMissing(false);
      setShareTextId(text.id);
      if (!text.body.trim() || text.preview) {
        await fillRemote(text.id, "read");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [ready, view]);

  // Opening a work chapter: fetch its body (and the work's contents for
  // prev/next), then save/refresh the progress row with openedAt.
  useEffect(() => {
    if (!ready || view.name !== "reader") return;
    const ref = parseWorkRowId(view.id);
    const id = view.id;
    if (!ref) {
      const text = textsRef.current.find((t) => t.id === id);
      if (text && (text.kind === "wikisource" || text.wsTitle)) {
        void openClassic(text);
      } else {
        setClassicPair(null);
        if (text) void saveText({ ...text, openedAt: Date.now() });
      }
      return;
    }
    const work = findWork(ref.workId, lang);
    if (!work) {
      setWorkError("That book isn’t in this version of Duki.");
      return;
    }
    let cancelled = false;
    setWorkError(null);
    setClassicPair(null);
    (async () => {
      try {
        const [toc, chapter] = await Promise.all([
          loadToc(ref.workId),
          loadChapter(ref.workId, ref.key),
          // English works carry their own tap glosses; Mandarin uses the boot glossary.
          work.lang === "en" ? loadEnWorkGlosses(ref.workId) : null,
        ]);
        if (cancelled) return;
        setWorkTocs((prev) => (prev.has(ref.workId) ? prev : new Map(prev).set(ref.workId, toc)));
        setWorkBodies((prev) => new Map(prev).set(id, chapter.body));
        const existing = textsRef.current.find((t) => t.id === id);
        await saveText(workChapterRow(work, chapter, existing, Date.now()));
        // Warm the next chapter so "next" opens instantly.
        const next = neighbors(toc, ref.key).next;
        if (next) void loadChapter(ref.workId, next.key).catch(() => {});
      } catch (err) {
        if (!cancelled) setWorkError(err instanceof Error ? err.message : "Could not load this chapter.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [ready, view, lang]);

  /** Stats history: local-only, best effort — a failed write never blocks reading or review. */
  function logWordEvent(event: WordEvent) {
    setWordEvents((prev) => [...prev, event]);
    afterPaint(() => {
      void putEvent(event).catch(() => {
        /* history is optional */
      });
    });
  }

  /** Show a word change at once (state + ref), then save it; a failed save says so. */
  // The tap only updates state; IndexedDB and sync run after the frame is painted, in tap order.
  function commitWord(next: WordRecord) {
    wordsRef.current = new Map(wordsRef.current).set(next.hanzi, next);
    setWords((p) => new Map(p).set(next.hanzi, next));
    if (syncingRef.current) resyncRef.current = true;
    afterPaint(() => {
      wordWritesRef.current = wordWritesRef.current
        .then(() => putWord(next))
        .then(
          () => setSaveError(null),
          () => setSaveError("Couldn’t save that on this device. Tap the status again to retry."),
        );
      scheduleCloudPush();
    });
  }

  function setStatus(hanzi: string, status: WordStatus) {
    const prev = wordsRef.current.get(hanzi);
    const next = applyReadingTap(prev, hanzi, status, tapTime(prev));
    logWordEvent(makeWordEvent(prev, next, "read"));
    commitWord(next);
  }

  function onReaderStatus(hanzi: string, status: WordStatus) {
    setStatus(wordStorageKey(lang, hanzi), status);
  }

  async function onGrade(hanzi: string, grade: ReviewGrade) {
    const existing = wordsRef.current.get(hanzi);
    const prev = existing ?? applyReadingTap(undefined, hanzi, "unknown");
    const next = applyReviewGrade(prev, grade, tapTime(existing));
    logWordEvent(makeWordEvent(existing, next, "review", grade));
    commitWord(next);
  }

  async function openClassic(text: LibraryText) {
    const classic = await loadClassic(text.id);
    const current = textsRef.current.find((t) => t.id === text.id) ?? text;
    if (classic) setClassicPair(classic);
    else setClassicPair(null);
    if (!current.body.trim() && classic) {
      await saveText({
        ...current,
        body: classic.simplified,
        sourceUrl: current.sourceUrl || classic.url,
        openedAt: Date.now(),
      });
      return;
    }
    if (!current.body.trim()) {
      await fillRemote(current.id, "read");
      return;
    }
    await saveText({ ...current, openedAt: Date.now() });
  }

  async function saveText(next: LibraryText) {
    const exists = textsRef.current.some((t) => t.id === next.id);
    textsRef.current = exists
      ? textsRef.current.map((t) => (t.id === next.id ? next : t))
      : [...textsRef.current, next].sort(
          (a, b) => a.createdAt - b.createdAt || a.title.localeCompare(b.title),
        );
    setTexts(textsRef.current);
    await putText(next);
    scheduleCloudPush();
  }

  async function ensureSharedText(kind: ShareKind, key: string): Promise<LibraryText | null> {
    if (kind === "local") {
      return textsRef.current.find((t) => t.id === key) ?? null;
    }
    if (kind === "wiki") {
      const id = wikiTextId(key, lang);
      const existing = textsRef.current.find(
        (t) => (t.lang ?? "zh") === lang && (t.id === id || t.wikiTitle === key),
      );
      if (existing) return existing;
      const stub = wikiStub(key, Date.now(), undefined, lang);
      await saveText(stub);
      return stub;
    }
    if (kind === "gutenberg") {
      return null;
    }
    if (kind === "wikisource") {
      const id = wsTextId(key);
      const existing = textsRef.current.find((t) => t.id === id || t.wsTitle === key);
      if (existing) return existing;
      const stub: LibraryText = {
        id,
        title: key,
        blurb: "Wikisource",
        body: "",
        kind: "wikisource",
        category: "wikisource",
        createdAt: Date.now(),
        readAt: null,
        bookmark: null,
        wsTitle: key,
        source: "From Wikisource (public domain / CC BY-SA)",
        sourceUrl: `https://zh.wikisource.org/wiki/${encodeURIComponent(key)}`,
      };
      await saveText(stub);
      return stub;
    }
    return null;
  }

  async function onBookmark(id: string, bookmark: Bookmark) {
    const text = textsRef.current.find((t) => t.id === id);
    if (!text) return;
    const prev = text.bookmark;
    if (prev && prev.tokenIndex === bookmark.tokenIndex && prev.scrollY === bookmark.scrollY) return;
    // A move counts as reading now: the latest position wins a sync merge (lib/sync.ts pickBookmark).
    const next = { ...text, bookmark, openedAt: Date.now() };
    textsRef.current = textsRef.current.map((t) => (t.id === id ? next : t));
    setTexts(textsRef.current);
    await putText(next);
    scheduleCloudPush();
  }

  async function onDone(id: string, durationMs: number, then?: string) {
    const text = textsRef.current.find((t) => t.id === id);
    if (!text) return;
    const next = { ...text, readAt: text.readAt ?? Date.now() };
    await saveText(next);
    const body = isWorkRowId(id) ? workBodiesRef.current.get(id) ?? "" : text.body;
    const tokens = segment(body, hasWord, MAX_WORD_LEN, text.lang);
    const remaining = remainingUniques(tokens, statusesFrom(wordsRef.current));
    // Words read without a tap are words you know: mark them Okay, scoped to this story, with
    // an Undo before anything is saved (see queueUntappedKnown).
    queueUntappedKnown(text, tokens);
    const session: ReadingSession = {
      id: crypto.randomUUID(),
      textId: id,
      finishedAt: Date.now(),
      uniqueUnknown: remaining.uniqueUnknown,
      uniqueShaky: remaining.uniqueShaky,
      durationMs,
    };
    setSessions((prev) => [...prev, session]);
    await putSession(session);
    scheduleCloudPush();
    const work = parseWorkRowId(id);
    if (work) {
      if (then) navigate({ name: "reader", id: workRowId(work.workId, then) });
      else navigate({ name: "work", id: work.workId });
    } else if (text.seriesId) navigate({ name: "book", id: text.seriesId });
    else navigate({ name: "home" });
  }

  /**
   * "I'm done" marks the words in this story that were never tapped (no record at all) as Okay.
   * Words you already marked keep their status. Nothing is saved for a few seconds so Undo leaves
   * no trace (no delete has to sync); the change saves when the toast ends or the app is hidden.
   */
  function queueUntappedKnown(text: LibraryText, tokens: ReturnType<typeof segment>) {
    commitUntappedKnown();
    const textLang = text.lang ?? "zh";
    const keys = new Set<string>();
    for (const token of tokens) {
      if (!token.isWord) continue;
      const key = wordStorageKey(textLang, token.key ?? token.text);
      if (!wordsRef.current.has(key)) keys.add(key);
    }
    if (keys.size === 0) return;
    const pending = { textId: text.id, title: text.title, keys: [...keys] };
    pendingKnownRef.current = pending;
    setPendingKnown(pending);
    if (pendingKnownTimerRef.current) window.clearTimeout(pendingKnownTimerRef.current);
    pendingKnownTimerRef.current = window.setTimeout(commitUntappedKnown, 7000);
  }

  function commitUntappedKnown() {
    const pending = pendingKnownRef.current;
    if (pendingKnownTimerRef.current) window.clearTimeout(pendingKnownTimerRef.current);
    pendingKnownTimerRef.current = null;
    pendingKnownRef.current = null;
    setPendingKnown(null);
    if (!pending) return;
    const now = Date.now();
    const next = new Map(wordsRef.current);
    const records: WordRecord[] = [];
    for (const key of pending.keys) {
      if (next.has(key)) continue; // tapped since
      const rec = applyReadingTap(undefined, key, "known", now);
      next.set(key, rec);
      records.push(rec);
    }
    if (records.length === 0) return;
    wordsRef.current = next;
    setWords(next);
    if (syncingRef.current) resyncRef.current = true;
    wordWritesRef.current = wordWritesRef.current
      .then(() => Promise.all(records.map((r) => putWord(r))).then(() => undefined))
      .then(
        () => setSaveError(null),
        () => setSaveError("Couldn’t save the words from “I’m done” on this device."),
      );
    scheduleCloudPush();
  }

  function undoUntappedKnown() {
    if (pendingKnownTimerRef.current) window.clearTimeout(pendingKnownTimerRef.current);
    pendingKnownTimerRef.current = null;
    pendingKnownRef.current = null;
    setPendingKnown(null);
  }

  useEffect(() => {
    function flush() {
      if (document.visibilityState === "hidden") commitUntappedKnown();
    }
    document.addEventListener("visibilitychange", flush);
    window.addEventListener("pagehide", commitUntappedKnown);
    return () => {
      document.removeEventListener("visibilitychange", flush);
      window.removeEventListener("pagehide", commitUntappedKnown);
    };
  }, []);

  async function onMarkRead(id: string, read: boolean) {
    const text = textsRef.current.find((t) => t.id === id);
    if (!text) return;
    await saveText({ ...text, readAt: read ? text.readAt ?? Date.now() : null });
  }

  /** X on a Continue reading card (and its Undo). Only the hide flag changes: not read, not deleted. */
  async function onHideContinue(ids: string[], hidden: boolean) {
    const now = Date.now();
    for (const id of ids) {
      const text = textsRef.current.find((t) => t.id === id);
      if (text) await saveText(withContinueHidden(text, hidden, now));
    }
  }

  const fontSaveTimerRef = useRef<number | null>(null);
  async function onSettings(next: ReaderSettings) {
    const prev = settingsRef.current;
    const sizeChanged = next.fontSize !== prev.fontSize;
    if (sizeChanged) writeDeviceFontSize(next.fontSize);
    settingsRef.current = next;
    setSettings(next);
    if (sizeChanged && sameExceptFontSize(next, prev)) {
      // Font size is per device and no other device reads it: no cloud push, and the slider's
      // stream of changes is saved locally once it settles.
      if (fontSaveTimerRef.current) window.clearTimeout(fontSaveTimerRef.current);
      fontSaveTimerRef.current = window.setTimeout(() => {
        fontSaveTimerRef.current = null;
        void putSettings(settingsRef.current);
      }, 600);
      return;
    }
    await putSettings(next);
    scheduleCloudPush();
  }

  /**
   * Toggle. Signed in: saved to the account's synced settings (stamped so the
   * newest choice wins a merge) and to the local per-account cache. Signed out:
   * this device only, so it never rewrites an account's preference.
   */
  function onThemeChange(theme: ReaderTheme) {
    if (auth) {
      if (accountKey) setThemeCache(rememberAccountTheme(accountKey, theme));
      void onSettings({ ...settingsRef.current, theme, themeSetAt: Date.now() });
    } else {
      setThemeCache(rememberDeviceTheme(theme));
    }
  }

  /** Reader shows the on-screen theme; its font changes keep the stored theme. */
  function onReaderSettings(next: ReaderSettings) {
    if (next.theme !== displayTheme) {
      onThemeChange(next.theme);
      return;
    }
    const stored = settingsRef.current;
    // Only a font, highlight or width choice is stamped to win across devices; the size is per device.
    const shared =
      next.fontFamily !== stored.fontFamily ||
      (next.highlightStyle ?? "color-coded") !== (stored.highlightStyle ?? "color-coded") ||
      (next.textWidth ?? "medium") !== (stored.textWidth ?? "medium");
    void onSettings({ ...next, theme: stored.theme, themeSetAt: stored.themeSetAt, readerSetAt: shared ? Date.now() : stored.readerSetAt });
  }

  async function onAdd(event: FormEvent) {
    event.preventDefault();
    const body = paste.trim();
    try {
      assertPlainText(body);
      assertPlainText(title);
    } catch (err) {
      setPasteError((err as Error).message);
      return;
    }
    if (lang === "en") {
      if (!/[A-Za-z]{2,}/.test(body)) {
        setPasteError("Paste some English first.");
        return;
      }
    } else if (!hasHan(body)) {
      setPasteError("Paste some Chinese first.");
      return;
    }
    const item: LibraryText = {
      id: crypto.randomUUID(),
      ...(lang === "en" ? { lang: "en" as const } : {}),
      title: title.trim() || firstLineTitle(body, lang),
      blurb: "Added by you.",
      body,
      kind: "paste",
      category: "paste",
      createdAt: Date.now(),
      readAt: null,
      bookmark: null,
    };
    try {
      assertNewStories([item]);
      assertStorageLimit(packSnapshot({
        ...localSnapshot(), texts: [...textsRef.current, item], settings: settingsRef.current,
      }), storageCap);
      await putText(item);
    } catch (err) {
      setPasteError(err instanceof Error ? err.message : "Could not save this text. Your library has not changed.");
      return;
    }
    textsRef.current = [...textsRef.current, item];
    setTexts(textsRef.current);
    setPaste("");
    setTitle("");
    setPasteError(null);
    scheduleCloudPush();
    navigate({ name: "reader", id: item.id });
  }

  async function onDelete(id: string) {
    const target = texts.find((t) => t.id === id);
    if (!target || target.kind !== "paste") return;
    if (!window.confirm(`Remove “${target.title}” from your library?`)) return;
    await deleteText(id);
    textsRef.current = textsRef.current.filter((t) => t.id !== id);
    setTexts(textsRef.current);
    scheduleCloudPush();
    if (view.name === "reader" && view.id === id) navigate({ name: "home" });
  }

  /** Prev / contents / done-and-next under a work chapter. */
  function chapterFooter(workId: string, key: string, elapsed: () => number) {
    const toc = workTocs.get(workId);
    const nav = toc ? neighbors(toc, key) : null;
    const id = workRowId(workId, key);
    return (
      <nav className="chapter-nav" aria-label="Chapters">
        {nav?.prev ? (
          <button type="button" className="ghost" onClick={() => navigate({ name: "reader", id: workRowId(workId, nav.prev!.key) })}>
            ← {nav.prev.label}
          </button>
        ) : (
          <span />
        )}
        <button type="button" className="ghost" onClick={() => navigate({ name: "work", id: workId })}>
          Contents
        </button>
        {nav?.next ? (
          <button type="button" className="primary" onClick={() => void onDone(id, elapsed(), nav.next!.key)}>
            Done · next: {nav.next.label} →
          </button>
        ) : (
          <button type="button" className="primary" onClick={() => void onDone(id, elapsed())}>
            Done · finished
          </button>
        )}
      </nav>
    );
  }

  function onExport() {
    const backup: BackupFile = {
      app: "duki",
      version: 2,
      exportedAt: new Date().toISOString(),
      words: [...words.values()],
      texts,
      sessions,
      settings,
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const day = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `duki-${day}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function onImport(file: File | undefined) {
    if (!file) return;
    setImportError(null);
    try {
      const imported = await readTextImport(file);
      if (imported.kind === "txt") {
        setPaste(imported.content);
        setTitle(file.name.replace(/\.txt$/i, ""));
        setPasteError(null);
        navigate({ name: "add" });
        return;
      }
      const raw = JSON.parse(imported.content) as unknown;
      const backup = parseBackup(raw);
      const { CATALOG } = await loadContent();
      const next = await importBackup(backup, CATALOG, storageCap);
      setTexts(next.texts.sort((a, b) => a.createdAt - b.createdAt || a.title.localeCompare(b.title)));
      setWords(new Map(next.words.map((w) => [w.hanzi, w])));
      setSessions(next.sessions);
      // Font size is per device: a backup (maybe made on another device) never changes it here.
      setSettings(withDeviceFontSize(next.settings));
      scheduleCloudPush();
    } catch (err) {
      setImportError(err instanceof Error ? err.message : "Could not import that file.");
    }
  }

  function renderMenuAction(id: MenuActionId) {
    switch (id) {
      case "theme":
        return (
          <ThemeToggle
            key={id}
            className="text-btn menu-action-theme"
            theme={displayTheme}
            onChange={onThemeChange}
          />
        );
      case "review":
        return (
          <button
            key={id}
            type="button"
            className={`text-btn menu-action-review${view.name === "review" ? " current" : ""}`}
            onClick={() => {
              closeMenu();
              navigate({ name: "review" });
            }}
          >
            {MENU_ACTION_LABELS.review}
          </button>
        );
      case "stats":
        return (
          <button
            key={id}
            type="button"
            className={`text-btn menu-action-stats${view.name === "stats" ? " current" : ""}`}
            onClick={() => {
              closeMenu();
              navigate({ name: "stats" });
            }}
          >
            {MENU_ACTION_LABELS.stats}
          </button>
        );
      case "add":
        return (
          <button
            key={id}
            type="button"
            className={`text-btn menu-action-add${view.name === "add" ? " current" : ""}`}
            onClick={() => {
              closeMenu();
              navigate({ name: "add" });
            }}
          >
            {MENU_ACTION_LABELS.add}
          </button>
        );
      case "export":
        return (
          <button
            key={id}
            type="button"
            className="text-btn menu-action-export"
            onClick={() => {
              closeMenu();
              onExport();
            }}
          >
            {MENU_ACTION_LABELS.export}
          </button>
        );
      case "auth":
        return auth ? (
          <span key={id} className="auth-chip menu-action-auth">
            {auth.email ? (
              <span className="auth-email" title={auth.email}>
                {auth.email}
              </span>
            ) : null}
            <button
              type="button"
              className="text-btn"
              onClick={() => {
                closeMenu();
                onSignOut();
              }}
            >
              Sign out
            </button>
          </span>
        ) : (
          <span key={id} className="auth-chip menu-action-auth">
            <button
              type="button"
              className="text-btn"
              onClick={() => {
                closeMenu();
                void onSignIn();
              }}
            >
              Sign in
            </button>
            <button
              type="button"
              className="text-btn"
              onClick={() => {
                closeMenu();
                void onSignIn(true);
              }}
            >
              Sign up
            </button>
          </span>
        );
      case "import":
        return (
          <label
            key={id}
            className="file-btn menu-action-import"
            onClick={() => closeMenu()}
          >
            {MENU_ACTION_LABELS.import}
            <input
              type="file"
              accept="text/plain,.txt,application/json,.json"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                void onImport(file);
              }}
            />
          </label>
        );
    }
  }

  const verifiedAccount = Boolean(auth && emailVerifiedFromIdToken(auth.idToken));
  const storageCap = verifiedAccount ? ACCOUNT_STORAGE_BYTES : LOCAL_STORAGE_BYTES;
  // The 1 MB allowance counts uploaded/pasted stories only (not words, progress or listings).
  const usedBytes = useMemo(() => uploadedStoryBytes(texts), [texts]);

  return (
    <div className="app">
      <header className={`topbar${menuOpen ? " menu-open" : ""}`} ref={topbarRef}>
        <button
          type="button"
          className="brand"
          onClick={() => {
            closeMenu();
            navigate({ name: "home" });
          }}
        >
          <span className="seal" aria-hidden="true">
            读
          </span>
          <span>
            <span className="brand-name">Duki</span>
            <span className="brand-sub">A library of stories</span>
          </span>
        </button>
        <button
          type="button"
          className="text-btn menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="app-menu"
          ref={menuToggleRef}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav id="app-menu" className="top-actions" aria-label="Main">
          {MENU_GROUPS.filter((group) => group.id === "read" || group.id === "look").map((group) => (
            <div key={group.id} className={`menu-group menu-group-${group.id}`} data-group={group.id}>
              <p className="menu-group-label">{group.label}</p>
              {group.actions.map((actionId) => renderMenuAction(actionId))}
            </div>
          ))}
        </nav>
        <AppBar
          email={auth?.email ?? null}
          signedIn={Boolean(auth)}
          canSignOut={!LOCAL_DRAFT && (Boolean(auth) || hasStoredAuthKey() || shared.signedIn)}
          signInLabel={LOCAL_DRAFT ? "Log in (off in preview)" : !auth && shared.signedIn && shared.email ? `Continue as ${shared.email}` : "Log in"}
          items={[
            // The reading language lives in this menu instead of always sitting on screen.
            ...(ready
              ? [{
                  type: "element" as const,
                  render: () => buildLangToggle(lang, (choice) => {
                    setLang(choice);
                    writeLanguage(window.localStorage, choice);
                    // Go home without a hashchange event, so the account menu stays open while the page switches.
                    setMenuOpen(false);
                    const home = viewToHash({ name: "home" });
                    if (window.location.hash !== home) window.history.pushState(null, "", home);
                    setView({ name: "home" });
                    window.scrollTo(0, 0);
                  }),
                }]
              : []),
            { label: MENU_ACTION_LABELS.review, onSelect: () => navigate({ name: "review" }) },
            { label: MENU_ACTION_LABELS.stats, onSelect: () => navigate({ name: "stats" }) },
            { label: MENU_ACTION_LABELS.add, onSelect: () => navigate({ name: "add" }) },
            {
              type: "checkbox",
              label: "Night theme",
              checked: displayTheme === "night",
              onChange: (on) => onThemeChange(on ? "night" : "paper"),
            },
            { label: MENU_ACTION_LABELS.export, onSelect: () => onExport() },
            { label: MENU_ACTION_LABELS.import, onSelect: () => importInputRef.current?.click() },
          ]}
          onSignIn={() => void onSignIn()}
          onSignUp={() => void onSignIn(true)}
          onSignOut={onSignOut}
          openApp={openApp}
        />
        <input
          ref={importInputRef}
          type="file"
          accept="text/plain,.txt,application/json,.json"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            void onImport(file);
          }}
        />
      </header>

      {!LOCAL_DRAFT && !auth && !authPending && shared.signedIn && !continueDismissed ? (
        <div className="sso-continue" role="region" aria-label="Signed in on chadmurchison.com">
          <p>
            You're signed in on chadmurchison.com{shared.email ? ` as ${shared.email}` : ""}.
          </p>
          <button type="button" className="primary" onClick={() => void onSignIn()}>
            {shared.email ? `Continue as ${shared.email}` : "Continue"}
          </button>
          <button
            type="button"
            className="text-btn"
            onClick={() => {
              window.sessionStorage.setItem("duki.sso.dismissed", "1");
              setContinueDismissed(true);
            }}
          >
            Not now
          </button>
        </div>
      ) : null}

      {ready && view.name !== "reader" && usedBytes >= storageCap * 0.8 ? (
        <aside className="storage-usage" aria-label="Library storage">
          <p role="status">{usedBytes >= storageCap ? "Storage limit reached. Existing stories are safe; new uploads are paused." : "You’re nearing the storage limit. Export a backup before adding more stories."}</p>
        </aside>
      ) : null}
      {syncError ? <p className="storage-usage" role="status">{syncError}</p> : null}
      {DEMO_CLOUD ? (
        <p className="demo-cloud-pill" role="status" aria-live="polite">
          TEST preview · sample data · fake account sync {syncBusy ? "in flight…" : "idle"}
        </p>
      ) : null}
      {importError ? (
        <p className="paste-error" style={{ textAlign: "center", margin: "0.6rem 0 0" }}>
          {importError}
        </p>
      ) : null}

      {!ready && !bootError ? (view.name === "reader" || view.name === "share" ? <ReaderSkeleton /> : <HomeSkeleton />) : null}

      {pendingKnown ? (
        <div className="undo-toast known-toast" role="status" aria-live="polite">
          <span className="undo-text">
            Marked {pendingKnown.keys.length} untapped {pendingKnown.keys.length === 1 ? "word" : "words"} in “{pendingKnown.title}” as Okay
          </span>
          <button type="button" className="undo-btn" onClick={undoUntappedKnown}>
            Undo
          </button>
        </div>
      ) : null}

      {bootError ? (
        <div className="boot-error">
          <p>{bootError}</p>
        </div>
      ) : null}

      {ready && view.name === "home" ? (
        <Home
          lang={lang}
          texts={languageTexts}
          scores={languageScores}
          statuses={statuses}
          sessions={languageSessions}
          openShelf={view.shelf ?? null}
          wikiErrors={wikiErrors}
          wikiLoading={wikiLoading}
          onOpenShelf={(id) => navigate(id ? { name: "home", shelf: id } : { name: "home" })}
          onOpen={(id) => void onOpen(id)}
          onOpenBook={(seriesId) => navigate({ name: "book", id: seriesId })}
          onOpenWork={(workId) => navigate({ name: "work", id: workId })}
          onScore={(id) => void onScoreCard(id)}
          onDelete={(id) => void onDelete(id)}
          onMarkRead={(id, readFlag) => void onMarkRead(id, readFlag)}
          onHideContinue={(ids, hidden) => void onHideContinue(ids, hidden)}
          onAddText={() => navigate({ name: "add" })}
          onRemoteSearch={lang === "zh" ? (q) => void onRemoteSearch(q) : undefined}
          reviewDue={reviewDue}
          onReview={() => navigate({ name: "review" })}
        />
      ) : null}

      {ready && view.name === "book" ? (
        findBook(languageTexts, view.id) ? (
          <BookScreen
            book={findBook(languageTexts, view.id)!}
            scores={scores}
            personal={personal}
            wikiErrors={wikiErrors}
            wikiLoading={wikiLoading}
            onBack={() => navigate({ name: "home" })}
            onOpenChapter={(id) => void onOpen(id)}
            onScore={(id) => void onScoreCard(id)}
            onMarkRead={(id, readFlag) => void onMarkRead(id, readFlag)}
          />
        ) : (
          <div className="shell">
            <p>That book is gone.</p>
            <button className="primary" type="button" onClick={() => navigate({ name: "home" })}>
              Back to the shelves
            </button>
          </div>
        )
      ) : null}

      {ready && view.name === "work" ? (
        findWork(view.id, lang) ? (
          <WorkScreen
            key={view.id}
            work={findWork(view.id, lang)!}
            texts={texts}
            statuses={statuses}
            personal={personal}
            onBack={() => navigate({ name: "home" })}
            onOpenChapter={(key) => navigate({ name: "reader", id: workRowId(view.id, key) })}
          />
        ) : (
          <div className="shell">
            <p>That book isn’t in the library.</p>
            <button className="primary" type="button" onClick={() => navigate({ name: "home" })}>
              Back to the shelves
            </button>
          </div>
        )
      ) : null}

      {ready && view.name === "add" ? (
        <AddText
          lang={lang}
          paste={paste}
          title={title}
          error={pasteError}
          onPasteChange={(value) => {
            setPaste(value);
            if (pasteError) setPasteError(null);
          }}
          onTitleChange={setTitle}
          onAdd={(event) => void onAdd(event)}
          onCancel={() => navigate({ name: "home" })}
        />
      ) : null}

      {ready && (view.name === "reader" || view.name === "share") && current?.body.trim() && !readerReady ? (
        glossaryError ? (
          <div className="shell">
            <p className="wiki-error">Couldn’t load the dictionary. Check the connection.</p>
            <button className="primary" type="button" onClick={startGlossary}>Try again</button>
          </div>
        ) : (
          <ReaderSkeleton />
        )
      ) : null}

      {ready && (view.name === "reader" || view.name === "share") && current?.body.trim() && readerReady ? (
        <Reader
          key={current.id}
          text={current}
          words={languageWords}
          settings={{ ...settings, theme: displayTheme }}
          onSetStatus={onReaderStatus}
          saveError={saveError ?? syncError}
          onBookmark={(bookmark) => void onBookmark(current.id, bookmark)}
          onDone={(durationMs) => void onDone(current.id, durationMs)}
          onSettings={onReaderSettings}
          classic={classicPair && current.id === classicPair.id ? classicPair : null}
          script={scriptChoice}
          onScript={(next) => {
            setScriptChoice(next);
            saveScriptChoice(next);
          }}
          footer={readingWork ? (elapsed) => chapterFooter(readingWork.workId, readingWork.key, elapsed) : undefined}
        />
      ) : null}

      {ready && readingWork && !current ? (
        <div className="shell">
          {workError ? <p className="wiki-error">{workError}</p> : <p>Opening the chapter…</p>}
          <button
            className="primary"
            type="button"
            onClick={() => navigate(findWork(readingWork.workId, lang) ? { name: "work", id: readingWork.workId } : { name: "home" })}
          >
            {findWork(readingWork.workId, lang) ? "Back to contents" : "Back to the shelves"}
          </button>
        </div>
      ) : null}

      {ready && view.name === "share" && !current?.body.trim() ? (
        <div className="shell">
          {shareMissing || (view.name === "share" && view.kind === "gutenberg") ? (
            <p>{view.name === "share" && view.kind === "gutenberg" ? "This text isn’t available." : "That text is gone."}</p>
          ) : shareTextId && wikiErrors[shareTextId] ? (
            <p className="wiki-error">{wikiErrors[shareTextId]}</p>
          ) : (
            <p>Opening the text…</p>
          )}
          <button className="primary" type="button" onClick={() => navigate({ name: "home" })}>
            Back to the shelves
          </button>
        </div>
      ) : null}

      {ready && view.name === "reader" && !current && !readingWork ? (
        <div className="shell">
          <p>That text is gone.</p>
          <button className="primary" type="button" onClick={() => navigate({ name: "home" })}>
            Back to the shelves
          </button>
        </div>
      ) : null}

      {ready && view.name === "review" ? (
        <Review
          key={`${lang}:${view.focus ?? "all"}`}
          lang={lang}
          words={languageWords}
          focus={view.focus}
          onGrade={(hanzi, grade) => void onGrade(wordStorageKey(lang, hanzi), grade)}
        />
      ) : null}

      {ready && view.name === "stats" ? (
        <Suspense fallback={<HomeSkeleton />}>
        <Stats
          lang={lang}
          words={languageWords}
          texts={languageTexts}
          sessions={languageSessions}
          events={languageEvents}
          scores={languageScores}
          onReviewWord={(hanzi) => navigate({ name: "review", focus: hanzi })}
          onOpen={(id) => void onOpen(id)}
          onScore={(id) => void onScoreCard(id)}
          onMarkRead={(id, readFlag) => void onMarkRead(id, readFlag)}
        />
        </Suspense>
      ) : null}
    </div>
  );
}

function statusesFrom(words: Map<string, WordRecord>): Map<string, WordStatus> {
  const map = new Map<string, WordStatus>();
  for (const [hanzi, rec] of words) map.set(hanzi, rec.status);
  return map;
}
