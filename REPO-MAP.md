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
- Favorites (heart on standalone stories, Favorites shelf on Home): favorite/favoriteAt on the text row (src/lib/shelf-state.ts, src/components/FavoriteButton.tsx). Newer favoriteAt wins a sync merge; syncs like the hide flag.
- FSRS card state: optional stability/difficulty/lastReviewAt on word rows (legacy SM-2 fields kept in step). Device-local migration bookkeeping in the settings store under "meta:" keys (meta:fsrs-backup-v1, meta:fsrs-migration-v1), never synced or exported.
- Guest data stays in this origin's IndexedDB (hostname must stay `duki.chadmurchison.com`).

## Review scheduler (FSRS by default; VITE_DUKI_FSRS=off = SM-2) - see docs/FSRS.md
- src/lib/fsrs.ts (ts-fsrs wrapper, reading tap -> review), scheduler.ts (SM-2/FSRS switch), fsrs-migrate.ts (pure migration + counts), fsrs-boot.ts (backup, one-time migration, restore), fsrs-sample-cards.ts (test fixture). Sync key lists in src/lib/storage-policy.ts must match the duki-sync Lambda allowlist (checked by fsrs-favs-release.test.ts).

## External services
- Cloudflare Pages project `chadmurchison-duki` (live hostname above).
- AWS Cognito hosted UI `https://accounts.chadmurchison.com` (public PKCE client in `src/lib/auth.ts`; shared pool, Duki client id `34crk50b2obng6cdgh2mhp029s`).
- Duki sync API (`VITE_DUKI_API`, set in the manual deploy command in `AGENTS.md`): `GET`/`PUT /me`. Gutenberg text may also use `${VITE_DUKI_API}/gutenberg/:id`.
- Public fetches: gutendex.com, gutenberg.org, zh.wikipedia.org, zh.wikisource.org.

## Hot files (bots: coordinate first)
`src/App.tsx`, `src/lib/auth.ts`, `src/lib/sync.ts`, `src/lib/word-merge.ts`, `src/lib/language.ts`, `src/lib/handoff.ts`, `src/vendor/chadm-*.js`.
