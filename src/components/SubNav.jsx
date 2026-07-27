import { listing } from '../data/listing.js'
import { StarIcon } from './icons.jsx'
import ReserveButton from './ReserveButton.jsx'

/*
  Sticky sub-nav (Photos | Amenities | Reviews | Location) + compact price/Reserve.

  Per design-spec.md "Sticky sub-nav": this bar is ABSENT while the hero grid is in
  view and only appears (stuck below the header) after scrolling past it. Visibility
  is driven by the `show` prop, computed by App from scroll position. It is `fixed`
  (not in flow) so appearing/hiding causes no layout shift.

  The active tab (underline + bold ink) follows scroll via the `active` prop, which
  App computes from an IntersectionObserver over the section ids. Clicking a tab now
  scrolls to its section (anchor + scroll-margin) — a deliberate divergence from
  design-spec.md (which says tab clicks do nothing), per the user's request.
  Inactive tabs are normal-weight muted; only the active one is bold ink.
*/
const TABS = ['Photos', 'Amenities', 'Reviews', 'Location']

export default function SubNav({ show = false, active = 'photos' }) {
  const { price, rating, reviewsCount } = listing

  return (
    <nav
      aria-label="Listing sections"
      aria-hidden={!show}
      className={`fixed inset-x-0 top-0 z-50 border-b border-line-soft bg-white transition-all duration-200 ease-[ease] ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
      }`}
    >
      <div className="mx-auto flex h-[66px] max-w-[1280px] items-center justify-between px-20">
        {/* Tabs (a): 14px #222, padding 22px 8px. All the SAME color + weight — only
            the underline moves as the active section changes (reference measures every
            tab at #222222, so no muted/ink color swap). */}
        <ul className="flex h-full text-[14px] font-semibold">
          {TABS.map((tab) => {
            const id = tab.toLowerCase()
            const isActive = id === active
            return (
              <li key={tab} className="flex">
                {/* Full-height click area (px 8px). The active underline is a border
                    UNDER THE TEXT (inner span, ~4px gap) — NOT the tab's bottom edge —
                    so it hugs the label and stays clear of the bar's bottom line. */}
                <a href={`#${id}`} className="inline-flex h-full cursor-pointer items-center px-2 text-ink">
                  <span className={`border-b-2 pb-1 ${isActive ? 'border-ink' : 'border-transparent'}`}>
                    {tab}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-4">
          <div className="text-right text-[13px] leading-tight">
            <div className="text-ink">
              <span className="font-semibold">{price.total}</span> for {price.nights} nights
            </div>
            {/* rating line _CBhLfH: 13px #222, margin-top 2px */}
            <div className="mt-0.5 flex items-center justify-end gap-1 text-ink">
              <StarIcon className="h-3 w-3 text-ink" />
              {rating} · {reviewsCount} reviews
            </div>
          </div>
          <ReserveButton size="sm" />
        </div>
      </div>
    </nav>
  )
}
