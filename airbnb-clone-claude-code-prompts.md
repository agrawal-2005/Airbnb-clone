# Prompt Log — Actual Sequence Used (Airbnb Clone)

This is the real, chronological sequence of prompts sent to Claude Code during
development — not the original plan (see prompts-plan.md for that), but what was
actually typed, including corrections and debugging. Keep appending to this file
as the build continues — add each new prompt right after sending it, don't
reconstruct from memory later.

---

## 1. Project setup
```
Hey — I want to set up a React project using Vite and Tailwind here. This is a
pixel-accurate clone of one specific Airbnb listing page, not a generic clone —
I've got a design-spec.md at the root with exact colors, spacing, and behavior
notes pulled from the real site, plus reference screenshots in ./reference/.
Desktop only, no backend, just local data for the listing.

Can you scaffold the project and write a CLAUDE.md explaining that design-spec.md
and the screenshots are our source of truth, and you should never invent layout or
behavior that isn't backed by them? Once that's set up, get the dev server running.
```
Result: scaffolded Vite + React 19 + Tailwind v4, CLAUDE.md written, design tokens
wired into src/index.css @theme, dev server running on localhost:5174.

## 2. Sub-agent sanity check
```
Quick check before we start building — do you see the sub-agents in
.claude/agents/? Can you tell me what each one is scoped to do?
```
Result: confirmed all four agent files were readable, correctly scoped.

## 3. [Session restart — not a prompt, an action]
Discovered mid-dispatch that the `layout-agent` sub-agent type wasn't registered
in the running session (harness limitation — the `/agents` wizard has been
removed in this Claude Code build, and custom project agents didn't load).
Restarted the Claude Code session to attempt a clean reload.

## 4. First dispatch attempt (still failed post-restart)
```
Start layout-agent on the header and hero section of the Listing Page, matching
reference/listing-page.png, static structure only.
```
Result: `Error: Agent type 'layout-agent' not found.` Restart did not fix native
sub-agent registration. Adopted workaround: read the agent .md file's contents
directly and follow them as instructions, rather than relying on native dispatch.

## 5. Explicit instruction-reading dispatch (the working pattern from here on)
```
Read .claude/agents/layout-agent.md and follow its scope and rules exactly. Using
that as your instructions, build the header and hero section of the Listing Page,
matching reference/listing-page.png, static structure only.
```
Result: header + hero built successfully — logo, search pill, right controls,
hero image + 4-thumbnail grid, "Show all photos" pill. Flagged several
measurements not in design-spec.md (h1 size, grid gap, corner radius) rather than
guessing.

## 6. Font and image asset correction, plus locking in flagged measurements
```
Two things to lock in, then let's check our work.

1. Font: swap out any reference to Airbnb Cereal / AirbnbCerealVF anywhere in the
   project — I don't want to use that font file. Use Inter (load it from Google
   Fonts) as the primary font, keeping the rest of design-spec.md's fallback stack
   after it.

2. Images: I have real downloaded photos in images/ — mostly unsorted with UUID
   filenames. Sort them into folders matching the gallery categories in
   design-spec.md, then swap the placeholder URLs in listing.js for these local
   images instead.

3. Also — pin the measurements you flagged (h1 26px/semibold, hero grid ~8px gap,
   ~12px corner radius, right-side circle values) directly into design-spec.md as
   their own section, so qa-agent has real numeric targets.
```

## 7. Hover states — icon buttons (first pass)
```
Read .claude/agents/interaction-agent.md and follow it exactly. Add hover states
to the header's right-side icon buttons (globe, hamburger menu) — on hover,
background color should darken slightly (per design-spec.md's Icon buttons hover
timing, 0.15-0.2s transition) and the cursor should change to a pointer. Check if
"Become a host" needs the same treatment. Also double check the search pill's
hover shadow is wired up.
```

## 8. Visual correction — logo shape + icon circle border
```
Read .claude/agents/layout-agent.md and follow it exactly. Two visual fixes needed
on the header, comparing against reference/listing-page.png:

1. The logo mark doesn't match the reference's Airbnb symbol shape. Rebuild it as
   an accurate SVG matching the reference's icon shape and proportions.
2. The globe and hamburger icon circles currently show a visible border/outline.
   Remove the border, keep just the fill (grey100).
```
(Later corrected — see #12 — this prompt inadvertently led to the exact
trademarked logo path being copied in. Flagged and replaced.)

## 9. Full clickable-affordance pass on the navbar
```
Read .claude/agents/interaction-agent.md and follow it exactly. Every part of the
header that looks clickable should show cursor: pointer on hover, even though none
of it navigates anywhere. This includes each segment of the search pill
separately, the search button, globe, hamburger, and "Become a host". Apply the
background-darken hover treatment to globe/hamburger specifically.
```

## 10. Sorted real photos handoff
```
I've now sorted and classified all the room photos myself into folders under
images/ matching the gallery categories (living-room, living-room-2, full-kitchen,
bedroom, full-bathroom, gym, exterior, pool, additional). Replace the current
placeholder images in listing.js with these local images.
```

## 11. Consolidated fix pass (logo, icon buttons, hover, cursor, gallery overlay, font, images, spec)
```
Several fixes to make in one pass:

1. Logo (IMPORTANT): the current logo SVG is using Airbnb's exact copied vector
   path data. Replace it with an original, simplified shape approximating the same
   silhouette — don't reuse or trace the literal path coordinates.
2. Icon buttons: refactor globe, hamburger, Share, and Save into a single shared
   IconButton component. Fix the hover bug — rest state grey100, hover state
   grey200, 0.15-0.2s transition.
3. "Become a host": confirm pill-shaped hover highlight.
4. Cursor pointer on every clickable-looking header segment.
5. Gallery image hover: add dark overlay (rgba(0,0,0,0.08)) alongside the 1.04 zoom.
6. Font: remove AirbnbCerealVF.woff2 entirely, use Inter + spec's fallback stack.
7. Images: sort and wire in real photos per category.
8. Pin flagged measurements into design-spec.md permanently.

Self-check against reference/listing-page.png before moving to interaction-agent
for the Photo Tour.
```

## 12. Original logo shape (final correction)
```
Replace the current logo SVG (which copies Airbnb's exact vector path) with an
original mark — not a trace of the real logo:
- A simple abstract symbol built from 3-4 overlapping rounded shapes (loop or
  ribbon-like form, roughly circular/organic, no sharp corners)
- Single color fill using --rausch
- Roughly square bounding box, matching the current 32px height slot
Pair with the "airbnb" wordmark text next to it, same font and color as now.
```
(Held for later — user chose to update this SVG manually afterward.)

## 13. Workflow fix — auto-read agent files without being asked
```
Add this rule to CLAUDE.md: "Native sub-agent dispatch isn't available this
session. For every build task, first read the relevant file in .claude/agents/
matching the phase (layout-agent.md for structure, interaction-agent.md for
behavior, a11y-agent.md for accessibility, qa-agent.md for review) and follow its
scope and rules exactly, without being asked each time."
```

## 14. Rest of the Listing Page (title through reserve card)
```
Let's build the rest of the Listing Page, below the hero grid. Referencing
reference/listing-page.png and design-spec.md:
- Title + subtitle line
- Guest favourite badge row
- Host card
- Three highlight rows with icons
- Description block (static structure, "Show more/less"/"Show original" wired
  later by interaction-agent)
- Price/reserve card
Static structure only — no interactivity yet. Flag any spacing value not in
design-spec.md rather than guessing.
```

---

## Notes for continued logging
- Append each new prompt here immediately after sending it, in order, verbatim.
- Include brief "Result:" notes for anything non-obvious (bugs hit, workarounds
  taken, corrections made) — this is what shows real AI-workflow engagement,
  not just a clean happy-path log.
- Don't retroactively clean up prompts to make them look more polished than they
  were — the corrections and debugging are part of the actual deliverable.
