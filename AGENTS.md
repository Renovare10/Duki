# AGENTS.md

## What this is
Duki is a local-first Mandarin and English reader (React 19, Vite, TypeScript). Live: https://duki.chadmurchison.com. Repo: [Renovare10/Duki](https://github.com/Renovare10/Duki) (public). Owner: Yoshi.

## Start here
1. Read `REPO-MAP.md`.
2. `LIVE.md` is not generated in this repo yet; do not invent one.
3. Shared programmer playbook: `/home/box/reference/PLAYBOOK.md`.

## Run / test
```bash
npm ci
npm run glossary          # if public/glossary.json is missing
npm run dev               # http://localhost:5173
npm test                  # scripts/validate-library.mjs + vitest (src/**/*.test.ts)
npm run build             # tsc --noEmit && vite build
npm run e2e / e2e:en      # Playwright, optional
```
Run only focused tests locally. GitHub Actions is off (Chad, Dec 12 2026: "Stop all the actions and run everything on our side."); the workflows in `.github/workflows/` are disabled, not deleted. Before any deploy, run the full suite on the box: `npm ci && npm test` (the command the old CI ran); do not deploy until it passes.

## Hard rules
- No deploy, push to `main`, paid service, or delete without Chad's approval in his own words.
- Commit as `Chadfire <chadfire10@yahoo.com>`. Never commit or print secrets, tokens, or user data.
- Pushing `main` no longer deploys live: the deploy workflow is disabled. Live changes only through the manual deploy below, after Chad approves. Work on a feature branch.
- Guest IndexedDB is tied to the hostname `duki.chadmurchison.com`; do not change it.
- Backend (Cognito, Lambda `duki-sync`, S3) lives outside this repo (`portfolio-infra` / AWS). Do not change AWS from here.
- Do not touch `C:\Users\chadf\Desktop\Repos\Duki` on Chad's PC; work from a box or GitHub copy.
- Coordinate with in-flight branches before editing shared files.

## Deploy (only when approved)
1. Record the current Cloudflare Pages deployment ID for rollback (project `chadmurchison-duki`).
2. Production: pushing `main` no longer deploys live. Merge to `main` (push without force), then deploy by hand from the box with the same steps and build env the old deploy workflow used (the `VITE_*` values below are copied from `.github/workflows/deploy.yml`; they are public build-time config, not secrets):
   ```bash
   npm ci && npm test && \
   VITE_DUKI_API=https://j251m3eof8.execute-api.us-east-2.amazonaws.com \
   VITE_COGNITO_DOMAIN=https://accounts.chadmurchison.com \
   VITE_COGNITO_CLIENT_ID=34crk50b2obng6cdgh2mhp029s \
   VITE_COGNITO_USER_POOL_ID=us-east-2_y5IGDDBu4 \
   npm run build
   ./scripts/build-pages.sh dist-pages
   npx wrangler pages deploy dist-pages --project-name=chadmurchison-duki --branch=main --commit-dirty=true
   ```
3. A preview may set `VITE_DUKI_CLOUD_SYNC=off` to stay local-only. After deploying, confirm the new production deployment ID with `npx wrangler pages deployment list --project-name=chadmurchison-duki`.
4. Manual preview: assemble `dist-pages` the same way and deploy to a Pages branch other than `main`. Never `--branch=main` unless Chad approved going live.
5. Rollback: redeploy the recorded prior Pages deployment. AWS login and sync are unchanged by a Pages rollback.

## Sync
- Any new field on a synced IndexedDB row must be added to src/lib/storage-policy.ts AND the duki-sync Lambda allowlist (confirm LOG_ONLY), with a test, and pass one signed-in sync push on preview before any prod deploy. If you can't check the Lambda, say so in the release request before deploying.

## Keep current
Changed layout, commands, or deploy? Update this file and `REPO-MAP.md` in the same commit.
