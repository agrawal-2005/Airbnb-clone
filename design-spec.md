# Design Spec — Extracted from Reference (measured values only)

This is a distilled reference sheet: values and behavior observed on the reference
site, written out plainly — not copied markup/CSS. Safe to hand to Claude Code as
"match these values" ground truth.

## Colors & tokens
```
ink        #222222   (primary text)
muted      #6a6a6a   (secondary text)
muted2     #717171   (tertiary text / body copy)
line       #dddddd   (borders)
line-soft  #ebebeb   (subtle dividers)
card-border  rgba(0,0,0,.08)
rausch     #ff385c   (brand accent / logo)
reserve gradient        linear-gradient(to right, #e61e4d 0%, #e31c5f 50%, #d70466 100%)
reserve gradient hover  linear-gradient(to right, #d81b5f 0%, #c31a5b 50%, #bd0463 100%)
grey100    #f7f7f7
grey200    #f2f2f2
grey300    #ebebeb
shadow-card   0 6px 16px rgba(0,0,0,.12)
shadow-hover  0 2px 4px rgba(0,0,0,.18)
container max-width: 1280px (outer), 1760px (header inner)
```

## Typography
```
font stack: "Airbnb Cereal VF" (proprietary — substitute Inter or Helvetica Neue),
            fallback: Circular, -apple-system, BlinkMacSystemFont, system-ui, Roboto,
            "Helvetica Neue", sans-serif
base font-size: 14px
base line-height: 1.43
font smoothing: antialiased, optimizeLegibility
```

## Layout
```
global box-sizing: border-box
html scroll-behavior: smooth
header height: 88px, sticky, border-bottom 1px solid line-soft, horizontal padding 80px
header inner max-width: 1760px, 3-column grid (logo | search pill | right controls)
page content max-width: 1280px, horizontal padding 80px
search pill: height 48px, border 1px solid line, border-radius 40px,
             shadow 0 1px 4px rgba(0,0,0,.08), hover shadow 0 2px 8px rgba(0,0,0,.12)
```

## Breakpoints (present in reference CSS, even though you're building desktop-only)
```
max-width: 1128px
max-width: 743px
prefers-reduced-motion: reduce  → respected (disables/shortens transitions)
```
Worth honoring `prefers-reduced-motion` in your build too — it's a real accessibility
signal in the reference and an easy win on the a11y grading criterion.

## Motion / transitions (this is the part graders explicitly check)
```
Lightbox open/close:     opacity 0.25s ease + visibility toggle after 0.25s delay
                         → pure fade, no movement
Photo tour open/close:   opacity 0.3s cubic-bezier(0.2,0,0,1)
                         + transform 0.3s cubic-bezier(0.2,0,0,1)
                         → fade AND slide/scale together
Amenities modal:         opacity 0.2s ease
Gallery image hover:     transform: scale(1.04), 0.25s cubic-bezier(0.2,0,0,1)
                         → subtle zoom-in on hover
Icon buttons hover:      background-color transition 0.15–0.2s
Icon buttons active:     transform: scale(0.96–0.985)  → press-down feedback
Search pill hover:       box-shadow transition 0.2s ease
```
No @keyframes anywhere — all motion is plain CSS transitions triggered by toggling a
state class (add/remove a class like "open" on the overlay root). Simple to replicate:
use React state + a CSS class toggle, transition on opacity/transform.

## Content structure (photo gallery categories, in order)
```
Living room, Living room 2, Full kitchen, Bedroom, Full bathroom,
Gym, Exterior, Pool, Additional photos
```
Use these same category labels with your own royalty-free stock photos matching each.

## Page structure (semantic outline, not literal markup)
```
<header>          sticky, logo + search pill + right controls, 88px tall
<main>
  <section: photos>     h1 title + icon row (share/save)
  <section: hero grid>  aria-label "Photos of this place" — hero image + thumbnail grid
                         + "Show all photos" button
  [grid section]         likely: type/rooms summary row
  [wide sections]        host info, description, amenities list, reserve/price card
<overlay: Photo Tour>   role="dialog" aria-modal="true" aria-label="Photo tour"
<overlay: Lightbox>     role="dialog" aria-modal="true" aria-label="Photo viewer"
<status region>         role="status" aria-live="polite" — announces nav changes
                         to screen readers (e.g. "Photo 3 of 12")
```

## Behavior spec — what's real vs. decorative

The reference is a static demo: most controls are visual only. Below is the complete
map of what actually works, section by section, so nothing gets over-built or
under-built. Default assumption for anything not listed here: **static, no-op**.

### Global header
- Logo, search pill ("Anywhere | Anytime | Add guests"), "Become a host", globe,
  hamburger menu — **all static**, no dropdowns, no navigation.
- Header is sticky/fixed at the very top of the page throughout.

### Listing page — top (photos + title)
- Title, Share, Save — **static**.
- Hero photo grid: **clicking any image, or "Show all photos"** → opens **Photo Tour**.
  This is the only clickable photo target on the whole listing page.

### Sticky sub-nav (appears on scroll — build this as a real scroll-spy, not decoration)
- The "Photos | Amenities | Reviews | Location" tab bar is **absent** at the top of
  the page (while the hero photo grid is in view).
- Once the user scrolls **past** the hero photo grid, this bar becomes **stuck to the
  top of the viewport** and stays stuck through the rest of the page (Amenities,
  Reviews, Location, down to the footer).
- The underline beneath the current tab **moves automatically based on scroll
  position** — whichever section is currently in view gets the underline. Clicking a
  tab does nothing (no scroll-to, no active-state change from click — only from
  scroll position).
- A compact price + "Reserve" pill sits in this same sticky bar, visible the whole
  time it's stuck.

### Right-side booking card
- The full booking card (price, check-in/checkout, guests, "Free cancellation",
  Reserve, "You won't be charged yet") is sticky **only** while scrolling through the
  Photos and Amenities sections.
- It stops being sticky once the user scrolls into the Reviews section — from that
  point only the small pill in the sticky sub-nav remains.
- Every control inside the card (dates, guest count, Claim, Reserve) is **static**.

### Description / host summary block
- **"Show more" / "Show less"** on the description — **works** (expand/collapse).
- **"Show original"** (translation toggle) — **works** (swaps text).
- Everything else in this block (host card, highlight rows like "Outdoor
  entertainment") — **static**.

### "Where you'll sleep" section
- Bedroom/Living room thumbnail images here are **NOT clickable** — this is a
  deliberate contrast with the hero grid. Photo-click-to-gallery behavior is scoped
  only to the hero photo grid, nowhere else on the page.

### Amenities section
- Calendar (October/November grid) — **static image/layout**, no date-picking logic.
- **"Show all 50 amenities"** — **works**. Opens a modal listing every amenity grouped
  by category: Parking & facilities, Services, Bathroom, Bedroom & laundry,
  Entertainment, Family, Heating & cooling, Home safety, Internet & office, Kitchen &
  dining, Location features, Outdoor.
- Modal **close (X) button** — **works**, returns to the page.
- Nothing else in this modal or section is interactive.

### Reviews section
- Horizontal row of tag pills (Comfort, Accuracy, Hot tub, Condition, Hospitality,
  Cleanliness, Amenities, Decor, Indoor spaces, Location, etc.) — **scrolls
  left/right**. Build as a horizontally scrollable/draggable row.
- **"Show more" on individual review text** — **works** (expand/collapse).
- **"Show all 19 reviews"** — **does NOT navigate or expand anything**, but has a
  **press animation**: shrinks slightly on mousedown, springs back to normal size on
  release. Purely tactile feedback with no resulting action — replicate the animation,
  not the navigation.
- Everything else (rating breakdown bars, reviewer info) — **static**.

### Location section
- Map — **static decorative image**, not an interactive map (no pan/zoom/pins beyond
  what's baked into the image).
- "Show more" under Neighbourhood highlights — **static** (unlike the description's
  Show more, this one does nothing — don't reuse the same component logic here).
- "Message host", "Learn more" links (Cancellation policy / House rules / Safety &
  property), footer "More stays nearby" carousel arrows — **all static**.

### Summary table

| Element | Works? |
|---|---|
| Hero grid photos / "Show all photos" | ✅ opens Photo Tour |
| Sticky sub-nav scroll-spy underline | ✅ scroll-driven |
| Sticky sub-nav tab click | ❌ static |
| Booking card controls | ❌ static |
| Description Show more/less, Show original | ✅ works |
| "Where you'll sleep" thumbnails | ❌ static (not clickable) |
| "Show all 50 amenities" + modal close | ✅ works |
| Amenities calendar | ❌ static |
| Review tag pills horizontal scroll | ✅ works |
| Review "Show more" (per review) | ✅ works |
| "Show all 19 reviews" | ❌ static, but has press animation |
| Location map | ❌ static |
| Location "Show more" | ❌ static |
| Everything else (Reserve, Claim, Message host, footer links, etc.) | ❌ static |

## Accessibility patterns to replicate
- Skip-to-content link, visually hidden until focused (`position:absolute; left:-999px`,
  moves on-screen on `:focus`)
- Both overlays: `role="dialog"`, `aria-modal="true"`, descriptive `aria-label`
- `aria-live="polite"` status region for gallery position announcements
- `prefers-reduced-motion` respected throughout

## Measured values — header + hero (read from reference/listing-page.png)

These were not in the original token/layout sections above; they were measured from
the reference screenshot during the header/hero build and are pinned here so they are
real numeric targets (not "screenshot-based approximation") for qa-agent to check.

```
Listing title (h1):        font-size 26px, font-weight 600 (semibold), tight line-height
Hero photo grid:           aspect ratio 2.28 : 1
                           gap between images 8px
                           outer corner radius 12px (rounded-xl)
"Show all photos" pill:    white bg, 1px solid ink (#222) border, radius 8px,
                           shadow 0 1px 4px rgba(0,0,0,.18), overlaid 16px from
                           bottom-right of the grid
Header right controls:     globe button  — 44x44px circle, flat grey100 (#f7f7f7) fill,
                                            NO border/stroke
                           menu button    — 44x44px circle, flat grey100 (#f7f7f7) fill,
                                            NO border/stroke (matches globe; both are
                                            borderless in the reference)
                           "Become a host" — plain text link, no pill background
Header logo wordmark:      "airbnb" 22px, bold, rausch (#ff385c)
```

