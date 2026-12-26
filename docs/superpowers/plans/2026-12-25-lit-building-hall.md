# Lit building, milestone 1: engine and hall

**Goal:** Replace the homepage hero with a lit WebGL hall, then stop for Antonio's review.

**Spec:** [2026-12-25-lit-building-design.md](../specs/2026-12-25-lit-building-design.md)

**Execution:** native, in one session, on branch `lit-building`. The repo has no test runner, so
each task is checked with lint, types, a production build and a headless Chrome run.

## Files

| File | Responsibility |
|---|---|
| `lib/scene/types.ts` | Shared types: view, openings, inks, renderer |
| `lib/scene/shaders.ts`, `lib/scene/blue-noise.ts` | GLSL and noise ported from `index.html` |
| `lib/scene/press.ts` | WebGL2 renderer |
| `lib/scene/flat.ts` | 2D fallback, also shown until the first WebGL frame |
| `lib/scene/figures.ts` | People and furniture as capsules and boxes |
| `lib/scene/hall.ts` | Measures the page, runs the people and the loop; `mountHall(root, host): () => void` |
| `components/scene/hall-stage.tsx` | Client wrapper: loads the scene after content, cleans up |
| `components/homepage/hall.tsx` | Server-rendered content; replaces `hero-3d.tsx` |

## Tasks

- [x] 1. Port shaders, noise and renderer; add a glowing-screen material.
- [x] 2. Figures, tables, laptops, stools; arrivals, seating, leaving, the red figure.
- [x] 3. Hall markup, painted headings, clean portrait, phone layout.
- [x] 4. Fallback, reduced motion, context loss, cleanup on route change.
- [x] 5. Verify, then stop for review.

## Review focus

- Leaving and returning to the homepage must not leak canvases, listeners or WebGL contexts.
- WebGL context loss mid-visit switches to the 2D drawing.
- Resizing across the phone breakpoint keeps people seated and headings aligned.
- Scrolling the hall out of view stops all drawing.
- Without JavaScript, all text, links and the portrait are visible.
