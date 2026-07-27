# PROMPT_LOG.md — AI-Assisted Development Log

> Real prompts used during the build, in order. Some are cleaned up slightly for readability but the intent and sequence are accurate.

---

## 1. Choosing the Architecture

**Prompt:**
I need to build a pixel-accurate clone of an Airbnb listing page. What tech stack and project structure would you recommend? I want something fast to set up, good for component-based UI, and easy to match exact design tokens. No backend needed — just a static frontend. Also suggest how to organize the build process so layout, interactions, and accessibility don't get mixed up.

**Outcome:**
Decided on React 19 + Vite 6 + Tailwind CSS v4 (CSS-first config — design tokens in `@theme` inside `src/index.css`, no config file needed). Components in `src/components/`, data separated in `src/data/`, shared hooks in `src/hooks/`. Set up 4 specialized agent definitions in `.claude/agents/` — layout-agent, interaction-agent, a11y-agent, qa-agent — each scoped to one phase so structure, behavior, and accessibility stay cleanly separated throughout the build.

---

## 2. Project Setup

**Prompt:**
Set up a React + Vite + Tailwind project. This is a pixel-accurate clone of one Airbnb listing page — desktop only, no backend. I have a `design-spec.md` with exact values from the reference. Write a `CLAUDE.md` that says never invent layout or behavior not backed by the spec.

**Outcome:**
Scaffolded Vite + React 19 + Tailwind CSS v4. Design tokens wired into `src/index.css` under `@theme`. Created `CLAUDE.md` with strict rules — flag unknowns instead of guessing.

---

## 3. CDP Connection — Extracting Reference Data

**Prompt:**
Connect to the reference website using CDP. I need you to extract the full computed CSS — every font size, padding, margin, color, gap — from each section of the page. Save it so I can use it as the source of truth while building.

**Outcome:**
Connected to the live reference via Chrome DevTools Protocol. Extracted computed styles from every component into `reference/css-reference.css` and captured screenshots into `reference/`. This made the entire build measurement-driven — no eyeballing, no guessing.

---

## 4. Header & Hero Grid

**Prompt:**
Build the header and hero image grid matching the reference screenshot. Static structure only — no interactions yet.

**Outcome:**
Built `Header.jsx` (logo, search pill, globe/menu buttons, "Become a host") and `HeroGallery.jsx` (hero + 4-thumbnail CSS grid, "Show all photos" button). Flagged measurements not in the spec rather than guessing.

---

## 5. Listing Body — Everything Below the Hero

**Prompt:**
Build everything below the hero: title, guest favourite badge, host card, highlight icons, description with show more/less, and the sticky reserve card on the right. Also add the sub-nav that appears when you scroll past the hero. I sorted all the room photos into folders under `images/` — wire those in too.

**Outcome:**
Built `ListingBody.jsx` (two-column CSS grid), `ReserveCard.jsx` (sticky sidebar), `SubNav.jsx` (scroll-triggered via IntersectionObserver). Wired 43 real photos across 9 categories into `src/data/gallery.js`. Created shared `ReserveButton.jsx` with size variants for reuse.

---

## 6. Photo Tour — Initial Build

**Prompt:**
Build the Photo Tour overlay. It should show a thumbnail strip at the top for each category, and below that, per-category sections with the images. Clicking any image should open a Lightbox. Both need focus trap and keyboard nav — Escape to close, arrow keys in the Lightbox.

**Outcome:**
Built `PhotoTour.jsx` (category thumbnails + per-category image sections) and `Lightbox.jsx` (single-photo viewer, 43 photos, prev/next arrows). Created `src/hooks/useFocusTrap.js` shared across both. Wired the full flow: hero grid → Photo Tour → click image → Lightbox. Added `aria-modal`, `aria-live` announcements, and focus-return on close.

---

## 7. Photo Tour — Layout Fix

**Prompt:**
The photo tour layout is wrong — in the reference each category section has a two-column layout (title + subtitle on the left, images on the right), but mine is stacking everything vertically. Fix this.

**Outcome:**
Changed from stacked layout to `grid-cols-[400px_minmax(0,1fr)]` with `gap-x-8`. Title and subtitle sit in the left column, images in the right — matches the reference's side-by-side arrangement.

---

## 8. Photo Tour — Design Matching

**Prompt:**
The photo tour still doesn't match the reference. The thumbnails should wrap to a second row instead of scrolling horizontally. Section headings should be sticky while scrolling. And there's no pink line at the top in the original — remove that. Also check the image folder mapping is correct.

**Outcome:**
Switched thumbnail strip from `overflow-x-auto` to `flex-wrap`. Made section headings `sticky top-0`. Removed the accent line. Verified all 9 categories correctly mapped to their image folders (43 total photos).

---

## 9. Photo Tour — Category-Aware Navigation

**Prompt:**
When I click on any hero image it always opens the same section in the photo tour. It should open the section matching whichever image I clicked — like if I click the bedroom thumbnail, it should scroll to the bedroom section.

**Outcome:**
Added `photoTourCategory` state to `App.jsx`. Each hero image now passes its category on click. `PhotoTour` receives an `initialCategory` prop and auto-scrolls to the matching section using `scrollIntoView` with a category name mapping (e.g., hero "Living room" → gallery "Living room 1").

---

## 10. Lightbox — Matching Reference Exactly

**Prompt:**
The Lightbox doesn't match the reference. The buttons are too big, the grid icon is different, the image size is wrong, and there should be disabled arrows when you reach the first/last photo. Here are screenshots of the actual reference. Use the exact same SVGs.

**Outcome:**
Rewrote `Lightbox.jsx` — white background, exact reference SVGs for grid icon (3×3 circles), close X, and arrow chevrons (strokeWidth 4). Arrows are `h-10 w-10 rounded-full`, disabled at boundaries (rendered as `<span>` with `opacity-40`). Image constrained to `max-h-[calc(100vh-180px)] max-w-[60vw]`.

---

## 11. Amenities, Calendar & Reviews

**Prompt:**
Build the amenities section with all 50 items in a modal, the calendar with the selected date range, and the reviews section with ratings and review cards. Here are screenshots of each and the exact SVGs from DevTools.

**Outcome:**
Built `AmenitiesModal.jsx` (44 items, 12 categories, focus trap, scroll-lock), `CalendarSection.jsx` (static two-month grid, selected range 18–23 with grey band, div-based CSS grid), and `ReviewsSection.jsx` (4.95 rating display, 6-category breakdown, tag chips, 2-column review cards). Extracted review data to `src/data/reviews.js`.

---

## 12. Host Section & Remaining Sections

**Prompt:**
Build the host section, location map, and "Things to know". Here's the reference HTML and measurements.

**Outcome:**
Built `HostSection.jsx` (host card with avatar + stats, 8 co-hosts, message button), `LocationSection.jsx` (CSS-only map), `ThingsToKnow.jsx` (3-column info grid), and `MoreStays.jsx` (carousel with DOM-measured slide widths).

---

## 13. Self-Hosted Font

**Prompt:**
The font is wrong — switch from Inter to the self-hosted Airbnb Cereal VF variable font. Here's the exact @font-face from the reference.

**Outcome:**
Replaced Google Fonts with self-hosted Airbnb Cereal VF (woff2, weight 200–900). Updated `@font-face` in `src/index.css` with the exact reference fallback stack.

---

## 14. CDP Deep Comparison — Full Spacing Audit

**Prompt:**
Use the CDP connection to compare both websites side by side. Check every spacing value, font size, padding across the entire project. I want it exact same as the reference.

**Outcome:**
Programmatically audited computed CSS across both sites. Applied 40+ spacing corrections — header segments, sub-nav tabs, amenities grid, calendar gaps, review chips, host card layout, "Things to know" columns. Every value now traceable to measured reference values.

---

## 15. Hover States & Save Animation

**Prompt:**
Add hover states to all icon buttons. Also when I click Save it should toggle to "Saved" with a red heart and a stretch animation.

**Outcome:**
Created shared `IconButton.jsx` (rest → hover background transition). Save toggles with a heart pop animation via CSS scale transform, respecting `prefers-reduced-motion`.

---

## 16. Code Quality & Refactoring

**Prompt:**
How's my code quality? Fix it — should be extensible and optimized.

**Outcome:**
Split `icons.jsx` (2000+ lines) into 6 domain files under `icons/`. Extracted hardcoded data into `src/data/` layer. Added missing focus trap to `AmenitiesModal`. Debounced resize listener. Deduplicated shared SVGs into `shared-svgs.jsx`.

---

## 17. Accessibility Pass

**Prompt:**
Run the a11y agent across the whole page.

**Outcome:**
Added `aria-expanded`, `aria-controls`, `aria-pressed`, `aria-labels`, `role="search"`, `aria-modal` on all dialogs, `aria-live` announcements in Lightbox, skip-to-content link, focus trapping in all three overlays, keyboard navigation throughout, and `prefers-reduced-motion` support.

