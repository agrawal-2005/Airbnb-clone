import { useState } from 'react'
import { listing, AMENITIES_PREVIEW } from '../data/listing.js'
import ReserveCard from './ReserveCard.jsx'
import CalendarSection from './CalendarSection.jsx'
import Icon from './Icon.jsx'
import { StarIcon, ChevronRightIcon, LaurelIcon } from './icons.jsx'

/*
  Listing Page body (below the hero grid): two-column layout — left content column
  + right reserve sidebar. Content + composition matched to reference/listing-page-body.png.

  Interaction here (per design-spec.md Behavior spec):
    - Description "Show more/less" — WORKS (state toggle below).
    - "Show original" — the reference swaps to the untranslated text, but that
      original copy wasn't provided, so this stays a static no-op (flagged).
  The reserve card's sticky-until-Reviews bound is a further interaction-agent task;
  here the card is plain CSS `sticky` so it stays while the left column scrolls.

  "Where you'll sleep" thumbnails are intentionally NOT clickable and NOT animated
  (contrast with the hero grid), per the spec.
*/

// Highlight icons → <Icon> names. "cool" and "checkin" reuse the exact reference
// SVGs (ceilingFan / selfCheckin). "outdoor" has no amenity counterpart, so it
// falls back to the FirePitIcon approximation until the exact fire-pit SVG is added.
const HIGHLIGHT_ICON_NAME = { outdoor: 'outdoor', cool: 'ceilingFan', checkin: 'selfCheckin' }

export default function ListingBody({ onOpenAmenities }) {
  const {
    subtitle,
    guestSummary,
    rating,
    reviewsCount,
    guestFavouriteTagline,
    host,
    highlights,
    description,
    translationNote,
    sleepingArrangements,
  } = listing

  const [descExpanded, setDescExpanded] = useState(false)
  // "Show original" — placeholder translation toggle (no real original copy exists),
  // so this just swaps the banner label/state per the brief.
  const [showOriginal, setShowOriginal] = useState(false)

  return (
    <section className="mx-auto max-w-[1280px] px-20 pt-8">
      {/* Two-column layout — matches reference: grid, left minmax(0,1fr) + right
          372px, 96px column gap, items stretch (lets the sticky sidebar work). */}
      <div className="grid grid-cols-[minmax(0,1fr)_372px] items-stretch gap-x-24">
        {/* ---- Left column ---- */}
        <div className="min-w-0">
          {/* Overview — _gRekoP: padding-bottom 24px; guest summary _ooNURW mt 6px */}
          <div className="pb-6">
            <h2 className="text-[22px] font-semibold text-ink">{subtitle}</h2>
            <p className="mt-1 text-[16px] text-ink">{guestSummary}</p>
          </div>

          {/* Guest favourite badge */}
          <div className="flex items-center gap-6 rounded-2xl border border-line px-8 py-5">
            <div className="flex shrink-0 items-center gap-1.5">
              <LaurelIcon className="h-10 w-auto" />
              <span className="text-center text-[15px] font-semibold leading-tight text-ink">
                Guest
                <br />
                favourite
              </span>
              <LaurelIcon className="h-10 w-auto -scale-x-100" />
            </div>

            <p className="flex-1 text-[15px] font-medium leading-snug text-ink">
              {guestFavouriteTagline}
            </p>

            <div className="flex shrink-0 items-center gap-5">
              <div className="text-center">
                <div className="text-[18px] font-bold text-ink">{rating}</div>
                <div className="mt-1 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="h-3 w-3 text-ink" />
                  ))}
                </div>
              </div>
              <div className="h-9 w-px bg-line" />
              <div className="text-center">
                <div className="text-[18px] font-bold text-ink">{reviewsCount}</div>
                <div className="text-[13px] text-ink">Reviews</div>
              </div>
            </div>
          </div>

          {/* Host row — _McRwJR: padding 26px 0, divider line BELOW it (border-bottom) */}
          <div className="flex items-center gap-4 border-b border-line-soft py-[26px]">
            <img
              src={host.avatar}
              alt=""
              aria-hidden="true"
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <h3 className="text-[16px] font-semibold text-ink">Hosted by {host.name}</h3>
              <p className="text-[14px] text-muted2">{host.tenure}</p>
            </div>
          </div>

          {/* Highlight rows — _ZOalER: padding 32px 0, NO divider line */}
          <div className="space-y-6 py-8">
            {highlights.map((h) => (
              <div key={h.key} className="flex items-start gap-5">
                <Icon name={HIGHLIGHT_ICON_NAME[h.key]} className="mt-0.5 h-7 w-7 shrink-0 text-ink" />
                <div>
                  <div className="text-[16px] font-medium text-ink">{h.title}</div>
                  <div className="text-[15px] text-muted2">{h.subtitle}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Description block — _YidPyi: padding 26px 0 32px + border-top.
              Show more/less + Show original both WORK (interaction). */}
          <div className="border-t border-line-soft pt-[26px] pb-8">
            {/* translation banner _yWMtoE: bg #F7F7F7, padding 16px 18px, mb 8px */}
            <div className="mb-2 rounded-lg bg-grey100 px-[18px] py-4 text-[14px] text-ink">
              {showOriginal ? 'Showing the original text.' : translationNote}{' '}
              <button
                type="button"
                onClick={() => setShowOriginal((v) => !v)}
                aria-pressed={showOriginal}
                className="cursor-pointer rounded font-semibold text-ink underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {showOriginal ? 'Show translation' : 'Show original'}
              </button>
            </div>

            <div className="relative">
              <p
                id="listing-description"
                className={`text-[16px] leading-relaxed text-ink ${
                  descExpanded ? '' : 'max-h-[6.5rem] overflow-hidden'
                }`}
              >
                {description}
              </p>
              {!descExpanded && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-9 bg-gradient-to-t from-white to-transparent" />
              )}
            </div>

            <button
              type="button"
              onClick={() => setDescExpanded((v) => !v)}
              aria-expanded={descExpanded}
              aria-controls="listing-description"
              className="mt-4 flex cursor-pointer items-center gap-1 rounded text-[16px] font-semibold text-ink underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {descExpanded ? 'Show less' : 'Show more'}
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Where you'll sleep — static, non-clickable images (spec) */}
          <div className="border-t border-line-soft py-8">
            <h2 className="text-[22px] font-semibold text-ink">Where you&apos;ll sleep</h2>
            <div className="mt-6 grid grid-cols-2 gap-5">
              {sleepingArrangements.map((room) => (
                <div key={room.title}>
                  <img
                    src={room.src}
                    alt={room.title}
                    className="aspect-[1.3/1] w-full rounded-xl object-cover"
                  />
                  <div className="mt-3 text-[16px] font-medium text-ink">{room.title}</div>
                  <div className="text-[15px] text-muted2">{room.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* What this place offers — preview list + modal trigger (spec: modal
              open/close is interaction-agent's job; this button has no onClick yet). */}
          {/* _QZaLue: padding 32px 0 + border-top. Grid _TCsYZP: 2 cols, 8px col gap
              (rows _XByKcL are 322px), 16px row gap; each row _XByKcL padding 4px 0. */}
          <div id="amenities" className="scroll-mt-24 border-t border-line-soft py-8">
            <h2 className="text-[22px] font-semibold text-ink">What this place offers</h2>
            {/* Reference: grid 1fr 1fr, gap 16px row / 8px col, mb 24px.
                Items: h-40px, py-8px, gap-16px icon↔label, font 16px/400. */}
            <div className="mt-6 mb-6 grid grid-cols-[1fr_1fr] gap-x-2 gap-y-4">
              {AMENITIES_PREVIEW.map((amenity) => (
                <div key={amenity.key} className="flex h-10 items-center gap-4 py-2">
                  <Icon
                    name={amenity.key}
                    className={`h-6 w-6 shrink-0 ${amenity.unavailable ? 'text-muted2' : 'text-ink'}`}
                  />
                  <span
                    className={`text-[16px] ${
                      amenity.unavailable ? 'text-muted2 line-through' : 'text-ink'
                    }`}
                  >
                    {amenity.label}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenAmenities}
              className="mt-6 cursor-pointer rounded-lg border border-ink px-[23px] py-[13px] text-[16px] font-medium text-ink transition-colors duration-150 hover:bg-grey100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Show all 50 amenities
            </button>
          </div>

          <CalendarSection />
        </div>

        {/* ---- Right column: discount + reserve card + report ---- */}
        <ReserveCard />
      </div>
    </section>
  )
}
