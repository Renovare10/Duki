# REPO-MAP.md

## Folders
- `src/main.tsx`, `src/App.tsx` — React entry and shell (hash routes, language, sync).
- `src/components/` — Home, Reader, Book, Work, Review, Stats, AddText, AppBar, Charts, VoicePlayer, ThemeToggle.
- `src/lib/` — IndexedDB, auth, sync, library, scoring, SM-2 review, language toggle, Gutenberg/wiki/Wikisource, storage caps, handoff, word-merge (last write wins during a cloud sync), demo-cloud (preview-only fake slow account when `VITE_DUKI_DEMO_CLOUD=on` and cloud sync is off).
- `src/data/` — built-in Mandarin and English catalogs (some `*.generated.ts`).
- `src/vendor/` — copied shared `chadm-appbar`, `chadm-session`, `chadm-handoff` (same files as LOA and the portfolio).
- `public/` — `glossary.json`, classic JSON, static works under `public/works/`.
- `scripts/` — glossary/works builders, `validate-library.mjs`, `build-pages.sh`, Playwright e2e.
- `deploy/pages/` — `_headers` (CSP + cache), `_redirects`, `assets-404.html`.
- `docs/` — historical briefs and import/storage notes. Not the source of truth for commands (see `AGENTS.md`).
- `.github/workflows/ci.yml` — full test suite (`npm test`). **Disabled since 2026-12-12**; run `npm ci && npm test` on the box instead.
- `.github/workflows/deploy.yml` — **disabled since 2026-12-12**. A push to `main` no longer deploys live. Deploy by hand from the box with wrangler; see the Deploy section of `AGENTS.md` for the exact command.

## Entry points
- Dev: `npm run dev` (Vite, port 5173).
- Prod bundle: `npm run build` → `dist/`, then `scripts/build-pages.sh` → `dist-pages/`.
- Sign-in and SSO handoff start in `src/main.tsx` (`captureHandoff`, `answerPullRequest`).

## Data stores
- Browser IndexedDB database `duki`, version 6: `words`, `texts`, `sessions`, `settings`, plus `events` (stats history; not synced).
- Cognito tokens in `localStorage` (`duki.auth.tokens`). Reading-language preference is device-local (`duki.language`) and is not synced. English rows never sync.
- Continue reading X: the hide flag lives on the text row (shelfHidden/shelfHiddenAt, src/lib/shelf-state.ts); it only removes the card from that shelf (not read, not deleted, progress kept). Reopening the story after the hide puts it back. Newer shelfHiddenAt wins a sync merge. It persists and syncs like reading progress (IndexedDB; the account snapshot when signed in; English rows never sync). Built-in rows keep openedAt and the flag across the catalog refresh at every start.
- Guest data stays in this origin's IndexedDB (hostname must stay `duki.chadmurchison.com`).

## External services
- Cloudflare Pages project `chadmurchison-duki` (live hostname above).
- AWS Cognito hosted UI `https://accounts.chadmurchison.com` (public PKCE client in `src/lib/auth.ts`; shared pool, Duki client id `34crk50b2obng6cdgh2mhp029s`).
- Duki sync API (`VITE_DUKI_API`, set in the manual deploy command in `AGENTS.md`): `GET`/`PUT /me`. Gutenberg text may also use `${VITE_DUKI_API}/gutenberg/:id`.
- Public fetches: gutendex.com, gutenberg.org, zh.wikipedia.org, zh.wikisource.org.

## Hot files (bots: coordinate first)
`src/App.tsx`, `src/lib/auth.ts`, `src/lib/sync.ts`, `src/lib/word-merge.ts`, `src/lib/language.ts`, `src/lib/handoff.ts`, `src/vendor/chadm-*.js`.

## Launch path and offline (Dec 2026 speed work)
- Boot renders from IndexedDB (`loadAll`) at once. Built-in story bodies live in a lazy chunk (`src/data/content.ts` → CATALOG, EN_SAMPLES, EN_GLOSSES), loaded after first paint on a returning device and reconciled by `src/lib/builtins.ts` (only changed rows are written). A first launch (empty IndexedDB) waits for it behind a skeleton.
- `/glossary.json` loads after first paint (`lib/glossary.ts` loadGlossary/onGlossaryLoaded). Until then Mandarin cards show last session's scores (`lib/launch-cache.ts`, localStorage `duki.scoreSnap.zh`) and the reader shows a skeleton.
- Shelf topic tags come from `src/data/topic-index.generated.ts` (not the story modules). After changing a pack's or English shelf's topics: `UPDATE_TOPIC_INDEX=1 npx vitest run src/data/topic-index.test.ts`.
- Service worker: `src/sw/sw-template.js`, emitted as `/sw.js` by the `dukiServiceWorker` plugin in `vite.config.ts` (precaches "/" + hashed assets; stale-while-revalidate for glossary/meta/works/classics; never touches cross-origin). Registered in production builds only (`lib/sw-register.ts`); a new version shows "Update" instead of reloading on its own. `_headers` serves `/sw.js` with no-cache.
- Google Fonts load after the shelves render (`main.tsx`), not in `index.html`. Non-production hosts show a TEST badge (`main.tsx` PROD_HOSTS).
- Reader word help is a card next to the tapped word (`lib/popover.ts` placement); the phone toolbar folds behind "Aa".
