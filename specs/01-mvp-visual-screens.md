# SPEC 01 — MVP visual screens

> **Status:** Approved
> **Depends on:** none
> **Date:** 2026-12-22
> **Objective:** Port every screen of the Arcade Vault prototype in `references/templates/` to App Router routes, with mock interactions and no real game.

---

## Scope

**In:**

- Shared layout: nav bar, mobile menu, footer.
- Library `/`: hero, search by title, category chips, game grid with card tilt, empty state.
- Game detail `/juegos/[id]`: cover, info, stats, top 10 leaderboard.
- Player `/juegos/[id]/jugar`: simulated HUD, CRT frame, pause, game-over modal, save score.
- Auth `/auth`: sign in and sign up tabs, guest button, decorative social buttons.
- Hall of fame `/salon`: one tab per game, podium, top 12 table, current user row.
- Mock data for games and scores.
- Fake session and saved scores in `localStorage`.

**Out of scope (for future specs):**

- Any real game logic, input handling or canvas.
- Backend, database, API routes, server actions.
- Real authentication, validation, social login.
- Real leaderboards. No screen reads `av_scores`.
- Visual redesign. The prototype is the reference.
- Automated tests.

---

## Data model

`lib/games.ts`, copied from `references/templates/data.jsx`:

```ts
export type Category = "ARCADE" | "PUZZLE" | "SHOOTER" | "VERSUS";

export type Game = {
  id: string; // "bloque-buster", used in the URL
  title: string;
  short: string;
  long: string;
  cat: Category;
  cover: string; // cover-* class in app/styles.css
  color: "cyan" | "magenta" | "yellow" | "green";
  best: number;
  plays: string; // "12.4K"
};

export const GAMES: Game[]; // the 8 games
export const CATS: ("TODOS" | Category)[];
```

`lib/scores.ts`:

```ts
export type ScoreRow = { rank: number; name: string; score: number; date: string };
export function seededScores(seed: number, count?: number): ScoreRow[];
```

Seeds stay as in the prototype: `id.length * 17 + 3` (detail), `id.length * 23 + 7` (hall of fame).

`lib/storage.ts`:

```ts
export type User = { name: string }; // key "av_user"
export type SavedScore = { game: string; score: number; name: string; at: number }; // key "av_scores", array
```

Conventions:

- UI copy is in Spanish, copied verbatim from the prototype.
- Numbers are formatted with `toLocaleString("es-ES")`.

---

## Implementation plan

Before writing code, read the relevant guides in `node_modules/next/dist/docs/` (see `AGENTS.md`). Use `/frontend-design` for UI work (see `CLAUDE.md`), keeping the prototype look. `app/styles.css` and the fonts in `app/layout.tsx` are already ported: reuse their classes.

1. Add `lib/games.ts` and `lib/scores.ts`.
2. Add `lib/storage.ts` and a `useUser` hook in `lib/use-user.ts`. The server render and hydration see no user.
3. Add `components/nav.tsx` and `components/footer.tsx`. Mount both in `app/layout.tsx`, with `{children}` inside `<main className="av-main">`. Wrap the nav in `<Suspense>`, since it uses `usePathname`.
4. Replace the starter `app/page.tsx` with the library, using `components/library.tsx` and `components/game-card.tsx`.
5. Add `app/juegos/[id]/page.tsx` with `generateStaticParams` over `GAMES`. Unknown ids call `notFound()`.
6. Add `app/juegos/[id]/jugar/page.tsx` with `generateStaticParams` and `components/game-player.tsx`: HUD, CRT frame, score timer, pause.
7. Add the game-over modal to the player: name input, save to `av_scores`, restart, back to library.
8. Add `app/auth/page.tsx` and `components/auth-form.tsx`. Submitting writes `av_user` and goes to `/`.
9. Add `app/salon/page.tsx` and `components/hall-of-fame.tsx`.
10. Delete the unused starter SVGs in `public/`.

---

## Acceptance criteria

**General**

- [ ] `npm run build`, `npx tsc --noEmit` and `npx eslint app components lib` pass.
- [ ] No console errors or hydration warnings on any of the 5 routes, logged in and logged out.
- [ ] Each screen visually matches the prototype at 1280px and 375px wide.
- [ ] Below 840px the hamburger opens the side menu, and choosing a link closes it.
- [ ] "Biblioteca" is highlighted on `/`, detail and player. "Salón de la Fama" is highlighted on `/salon`.

**Library and detail**

- [ ] `/` shows 8 game cards.
- [ ] Searching "ca" shows only titles containing "ca", ignoring case.
- [ ] The "PUZZLE" chip shows only CAÍDA.
- [ ] A search with no matches shows "NO HAY RESULTADOS".
- [ ] Clicking a card opens `/juegos/<id>` with 10 leaderboard rows.
- [ ] `/juegos/nope` and `/juegos/nope/jugar` show the 404 page.

**Player**

- [ ] The score rises on its own.
- [ ] "PAUSA" stops the score and shows "EN PAUSA". "REANUDAR" continues it.
- [ ] The level equals `1 + floor(score / 2500)`.
- [ ] "FIN" shows the modal with the final score.
- [ ] "GUARDAR PUNTUACIÓN" appends one entry to `av_scores` and shows the saved message.
- [ ] Leaving the player and coming back starts at score 0, not paused, no modal.

**Auth and hall of fame**

- [ ] Submitting the form stores `av_user` with an uppercase name of at most 10 characters. An empty name becomes `PLAYER1`.
- [ ] The nav shows the user name, which survives a reload.
- [ ] Clicking the user name signs out and removes `av_user`.
- [ ] "JUGAR COMO INVITADO" goes to `/` with no user.
- [ ] `/salon` shows a podium and 12 rows that change with the selected tab.
- [ ] The "TU MEJOR MARCA" row appears only when logged in.

---

## Decisions

- **Yes:** mock interactions as in the prototype, persisted in `localStorage`.
- **No:** static-only screens. The flows could not be reviewed.
- **Yes:** full player simulation (timer, pause, modal, save).
- **Yes:** Spanish URL paths, matching the UI.
- **Yes:** one spec for all screens. It is a single UI port.
- **Yes:** reuse the global classes in `app/styles.css`.
- **No:** rewrite the styles as Tailwind utilities. High cost, risk of visual drift.
- **Yes:** level derived from score. The prototype's `score % 2500 < 100` check can level up twice.
- **Yes:** player and auth form reset when left. Library filters and the hall tab are kept.

---

## Risks

| Risk | Mitigation |
| --- | --- |
| `cacheComponents` keeps routes mounted in `<Activity>`, so player state survives navigation | Reset the state in an effect cleanup, or remount with a new `key` |
| `localStorage` is unavailable on the server, causing hydration mismatch | Read it only on the client, through `useUser` |
| `localStorage` blocked or holding invalid JSON | `try/catch` in `lib/storage.ts`, fall back to no user and no save |
| `Math.random()` or current time during prerender fails the build | Call them only in effects and event handlers |

---

## What is **not** in this spec

- Real games.
- Backend, real auth, real leaderboards.
- Redesign or new screens.
- Tests.

Each one of those, if it lands, goes in its own spec.
