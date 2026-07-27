# CLAUDE.md

## What this project is

A **pixel-accurate clone of one specific Airbnb listing page** — not a generic
Airbnb clone. Desktop-only. No backend. All listing content comes from local data
(`src/data/listing.js`).

The goal is fidelity to *the reference*, not to a plausible idea of what an Airbnb
page looks like. "Looks about right" is not the bar; "matches the spec and the
screenshots" is.

## Source of truth — read before writing any UI

Two files/directories are the **only** authority for layout, styling, content, and
behavior. Everything you build must be traceable to one of them:

1. **`design-spec.md`** (project root) — measured values pulled from the real site:
   exact colors/tokens, typography, layout measurements, motion timing and easing,
   the content structure (photo categories, amenity groups), the full **Behavior
   spec** (what is interactive vs. static), and the accessibility patterns to match.
2. **`reference/`** — screenshots of the target listing page. Use these for anything
   `design-spec.md` doesn't state numerically: visual arrangement, icon choice,
   image aspect ratios, exact section ordering.
   > ⚠️ As of scaffolding this directory is **empty** — the screenshots still need to
   > be added. Until they are, anything not covered numerically by `design-spec.md`
   > is unverified; flag it rather than guessing.

### The rule

**Never invent layout, content, or behavior that isn't backed by `design-spec.md`
or the reference screenshots.**

- If a measurement isn't in the spec and isn't clearly visible in a screenshot, say
  so and ask — do **not** estimate a plausible-looking value. A wrong guess that
  looks right is worse than a visible gap, because it survives review.
- Do not invent copy, amenity names, room categories, review text, or any other
  content. If it's not in the spec or a screenshot, it doesn't go in.
- Do not add interactivity the reference doesn't have. **Most of the reference is
  static.** Before wiring up any click handler, hover effect, or state, check the
  **Behavior spec summary table** in `design-spec.md`. Adding behavior the reference
  lacks is just as wrong as missing behavior it has.
- Match motion **exactly** — the durations and easing curves in the spec's "Motion /
  transitions" section are checked, not approximated.

## Scope

Build only these four views/surfaces (per `design-spec.md`):

- **Listing Page** — header, hero photo grid, sub-nav scroll-spy, booking card,
  description/host block, "Where you'll sleep", amenities, reviews, location, footer.
- **Photo Tour** overlay
- **Lightbox** overlay
- **Amenities modal**

Nothing beyond these should be built without being asked.

## Tech stack

- **Vite** + **React 19** (`npm run dev` to start the dev server)
- **Tailwind CSS v4** via `@tailwindcss/vite` — config is CSS-first in
  `src/index.css` under `@theme`. Design tokens from `design-spec.md` are defined
  there (`--color-ink`, `--color-rausch`, `--shadow-card`, etc.); use those tokens
  (`text-ink`, `bg-rausch`, `shadow-card`, …) rather than raw hex values.
- No backend, no router, no state library unless a real need appears.

## Working style — specialized agents

`.claude/agents/` defines four specialists; use them in this order per section:

1. **layout-agent** — static structure, spacing, typography, color. Semantic HTML.
2. **interaction-agent** — hover/transitions/overlays/scroll-spy, only where the
   Behavior spec says something is actually interactive.
3. **a11y-agent** — focus trapping, focus return, ARIA roles/labels, live regions,
   skip link, keyboard nav.
4. **qa-agent** — compares the build against the spec + screenshots and reports
   mismatches (reports only; doesn't edit).

Each agent has its own scoped source-of-truth section and hand-off rules — respect
them; don't have one agent do another's job.

> **Native sub-agent dispatch isn't available this session. For every build task,
> first read the relevant file in `.claude/agents/` matching the phase
> (`layout-agent.md` for structure, `interaction-agent.md` for behavior,
> `a11y-agent.md` for accessibility, `qa-agent.md` for review) and follow its scope
> and rules exactly, without being asked each time.**

## Prompt log

After completing any task the user asks for, append the user's prompt — **verbatim,
exactly as written**, no cleanup or polishing — to `prompt-log.md` as a new numbered
entry. Add a one-line `Result:` note **only if something non-obvious happened**
(bugs, corrections, workarounds); skip it for straightforward tasks.

## Conventions

- Local data lives in `src/data/listing.js` — only spec/screenshot-backed fields.
- Use placeholder/royalty-free stock images matching the aspect ratio and subject
  from the spec's content structure where real listing photos aren't available.
- Respect `prefers-reduced-motion` throughout (already wired globally in
  `src/index.css`).
