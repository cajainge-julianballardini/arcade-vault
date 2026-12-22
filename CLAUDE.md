# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Arcade Vault: platform to play games online and compete for high scores. UI and README are in Spanish.

The project follows Spec Driven Design with the `/spec` and `/spec-impl` skills from [Klerith/fernando-skills](https://github.com/Klerith/fernando-skills) (install: `npx skills@latest add Klerith/fernando-skills`).

## Commands

```bash
npm run dev        # dev server, http://localhost:3000
npm run build      # production build
npm run start      # serve the build
npm run lint       # ESLint (build does not lint)
npx tsc --noEmit   # type check
```

No test framework is configured.

`npm run lint` currently also lints the design templates under `public/resources/` and fails on them. To check app code only: `npx eslint app`.

## Current state

`app/` is still the `create-next-app` starter (App Router). The product itself exists only as a design prototype in `public/resources/resources/templates/`, to be ported into `app/`. `public/resources/__MACOSX/` is zip-extraction junk; ignore it.

## Design prototype

A static SPA (`Arcade Vault.html`) using React and Babel from a CDN. It is a visual and behavioral reference, not code to import: files share globals through `window.*`.

- **Screens** (`app.jsx` routes by `route.name`, stored in the URL hash): `biblioteca` (library with search and category filter) → `detalle` (game info and leaderboard) → `player`; plus `auth` and `salon` (hall of fame, one tab per game). Each screen should map to a real App Router route.
- **Data** (`data.jsx`): `GAMES` catalog, `CATS`, and `seededScores()` for fake leaderboards.
- **State**: fake login in `localStorage.av_user` (guest play allowed); saved scores appended to `localStorage.av_scores`, which no screen reads back.
- **Player**: a placeholder. Score rises on a timer and no real game exists.
- **Theme** (`styles.css`): neon/CRT look, color variables in `:root`, fonts Press Start 2P and JetBrains Mono, per-game covers drawn in CSS (`cover-*` classes).

## Stack notes

- `next.config.ts` enables `cacheComponents` and `partialPrefetching`: data is dynamic by default, caching is opt-in with `use cache`, the `runtime` segment config is unsupported, and routes stay mounted (hidden via React `<Activity>`) after navigating away, so component state survives.
- Tailwind v4 runs through the `@tailwindcss/turbopack` loader (configured in `next.config.ts`), not PostCSS. Theme tokens live in `app/globals.css` under `@theme`; there is no `tailwind.config`.
- Import alias `@/*` maps to the repo root.
