# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Which Movie To Watch** is a movie-discovery PWA at [whichmovietowatch.online](https://whichmovietowatch.online). React 19 + TypeScript + Vite 8 + Tailwind CSS 4, react-router 7 (`createBrowserRouter`), Zustand stores, motion (Framer Motion successor) animations, optional Spline 3D hero. Version 2.x replaced the old vanilla-JS app entirely.

## Development

```bash
npm install
npm run dev        # Vite dev server on :5173
npm run build      # tsc -b && vite build → dist/
npm test           # node --test tools/ (prerender + SEO unit tests; the dist/ smoke test skips until you build)
npm run lint       # ESLint (eslint.config.js)
npm run format     # Prettier write; format:check is the CI gate
npm run typecheck  # tsc -b
npm run prerender  # SSG-lite: rewrites dist/ with per-route HTML (needs VITE_TMDB_API_KEY)
npm run preview    # serve the built dist/
```

API keys: create `.env.local` with `VITE_TMDB_API_KEY=…` and `VITE_OMDB_API_KEY=…`.

## Architecture

- `src/main.tsx` — `createBrowserRouter` route table; pages lazy-loaded except HomePage.
- `src/pages/` — thin route components; heavy UI lives in `src/components/<feature>/`.
- Routes: `/` (bento home), `/discover`, `/movie/:slug`, `/browse`, `/trending`, `/what-to-watch-tonight`, `/movies/genre/:genreSlug`, `/streaming/:providerSlug`, `/dinner-time`, `/free-movies`, `/privacy` (+ `/showcase` dev-only).
- `src/services/tmdb/` — TMDB API client (`tmdbFetch`) + endpoint modules; `src/services/cache/cache-manager.ts` — IndexedDB cache with TTLs.
- `src/stores/` — Zustand stores (browse, discovery, region, theme, preferences…). Persisted state lives in localStorage/IndexedDB; no backend, no accounts.
- `src/seo/seo-content.json` — single source of truth for all SEO routes (titles, descriptions, intros). `src/seo/meta.ts` is the typed accessor for lazy pages; it inlines the whole JSON, so eager modules (HomePage, `<Seo>`) must import from `src/seo/site.ts` instead, which gets just the site block + home route via the `virtual:seo-eager` plugin in vite.config.ts. `<Seo>` (`src/components/seo/Seo.tsx`) sets head tags via React 19 metadata hoisting.
- `tools/` — dependency-free Node prerender pipeline (`tools/prerender.mjs` + `tools/lib/*.mjs`, tested with `node --test`). Runs after `vite build` in CI; writes per-route HTML with JSON-LD + static content, `sitemap.xml`, `robots.txt`. Shared modules (`slug.mjs`, `jsonld.mjs`) are imported by BOTH the app and the pipeline — keep them dependency-free.
- PWA: vite-plugin-pwa (generateSW, registerType autoUpdate — SW updates activate immediately; never reintroduce "prompt", it pins users to stale builds); navigations are NetworkFirst with /offline.html fallback (navigateFallback must stay explicitly null — the plugin defaults it to index.html); the Spline chunk is never precached.

## SEO invariants (do not break)

- Canonical origin is the apex: `https://whichmovietowatch.online` (www redirects to it).
- Every route must keep a real path URL (no hash routing) and a unique `<Seo>` block.
- Internal navigation uses `<Link>` (real anchors) — never bare `onClick={navigate}` for primary nav.
- Movie URLs: `/movie/<kebab-title>-<tmdbId>`; the ID is parsed from the trailing segment.
- New indexable routes must be added to `src/seo/seo-content.json` (the prerender script, sitemap, and React router all derive from it). Note: the SiteFooter link graph was removed at the user's request (2026-07-18) — genre/provider hub pages are now discoverable only via sitemap.xml; do not re-add the footer without asking.
- `public/404.html` + the boot script in `index.html` implement the GitHub Pages SPA fallback and legacy `/#/…` redirects.
- The prerendered `.seo-static` block in `#root` is `display:none` for JS browsers and shown again by a `<noscript>` style (both in `injectRoot`, tools/lib/html.mjs). Never make it visible to JS browsers: it flashes as a wall of text before React mounts and the splash appears. Never switch the toggle to an inline script — it would sit after the CSP meta tag and be blocked.
- tools/lib/html.mjs uses function-based replacers everywhere dynamic text enters String.replace — $ sequences in movie titles corrupt output otherwise; keep it that way.

## Deployment

`.github/workflows/ci.yml`: on every PR and push to `dev` → lint, format:check, build, test. Keep all four green.

`.github/workflows/deploy.yml`: on push to `main`, daily cron (04:23 UTC), or manual dispatch → `npm ci && npm test && npm run build && npm run prerender` → deploy `dist/` to GitHub Pages. TMDB fetch failures fall back to a cached snapshot (`actions/cache`).

Releases: `.github/workflows/create-release.yml` runs release-please in manifest mode (`release-please-config.json` + `.release-please-manifest.json`, release-type `node`). It bumps package.json, package-lock.json and CITATION.cff (via the `x-release-please-*` markers). Never add `release-type` to the workflow inputs — it makes the action ignore the config file. Keep `include-component-in-tag: false` so tags stay `vX.Y.Z`.

Merging (keeps each change to one release-notes entry): release-please reads every commit on `main`, including the PR title GitHub copies into the body of a merge commit. A change merged feature → `dev` → `main` with merge commits shows up 3 times.

- PRs into `dev` (features, fixes, Dependabot): **Squash and merge** (`gh pr merge <n> --squash`). The repo squashes to the PR title only (`squash_merge_commit_title=PR_TITLE`, message `BLANK`), so the PR title must be a Conventional Commit. Mark a breaking change with `!` in the title (`feat!: …`); a `BREAKING CHANGE:` footer in a commit body is dropped by the squash.
- `dev` → `main`: **Create a merge commit** (`gh pr merge <n> --merge`), never squash, with a plain title that is NOT a Conventional Commit: `Ship dev to main`.
- After a release PR merges, sync `main` → `dev` with a merge commit and the plain title `Sync main into dev`.
- GitHub rejects a blank merge-commit body with the `MERGE_MESSAGE` title, so the plain titles above are the only guard for merge commits.

Dependabot (`.github/dependabot.yml`) targets `dev`; vite + tailwind move in one group so lightningcss stays deduped.

`package.json` `overrides` pins workbox-build's `glob` to 14.0.6 (with minimatch 11.0.10) to clear GHSA-g3hv-75wg-m249 and GHSA-3924-r96c-gp9w in build-time tooling. Remove it once workbox-build depends on glob >= 14 itself. After any change there, diff the `sw.js` precache list (URLs + revisions) against a build without it.

Docker (`Dockerfile`, `docker-compose.yml`, `nginx.conf`) is a self-hosting alternative: multi-stage build, no prerender.

## Conventions

- Functions/hooks camelCase, components/classes PascalCase, CSS via Tailwind utilities + `--clay-*`/`--accent` theme tokens in `src/styles/app.css` (3 presets × light/dark).
- Formatter: `npm run format` (Prettier pinned in devDependencies; `.prettierignore` skips CHANGELOG.md, index.html, public/). TS `strict: false` (tighten incrementally). ESLint: the react-hooks v7 React Compiler rules are warnings, not errors — tighten incrementally too; do not "fix" them without tests. Path alias `@/*` → `src/*`.
- Default region `DE`, updated at runtime via IPinfo geolocation; provider hub pages pin `region: "US"` for stable content.
- Git commits: no Co-Authored-By trailers.
