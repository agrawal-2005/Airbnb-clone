import { useEffect, useRef, useState } from 'react'
import { StarIcon, ChevronLeftIcon, ChevronRightIcon } from './icons.jsx'
import { MORE_STAYS } from '../data/moreStays.js'

/*
  "More stays nearby" — single continuous track of 8 cards (matches the reference
  `simTrack`), five visible at a time. Paging slides the track by 3 card-slots
  (0-4 → 3-7) with a smooth, slow translateX. Titles/prices/ratings are the real
  reference data; card images come from images/similar/ (cycled). Section padding
  is 48px (py-12) to match the reference wide-section class.
*/

const PER_PAGE = 5
const SHIFT = 3 // page 2 starts at index 3 (per reference)
const TOTAL_PAGES = 2

export default function MoreStays() {
  const [page, setPage] = useState(0)
  const trackRef = useRef(null)
  const [offset, setOffset] = useState(0)

  // Translate by whole card-slots (card width + gap), measured from the DOM so it
  // stays exact across viewport sizes.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    const recompute = () => {
      const first = track.firstElementChild
      if (!first) return
      const gap = parseFloat(getComputedStyle(track).columnGap) || 20
      const slot = first.getBoundingClientRect().width + gap
      setOffset(page === 0 ? 0 : SHIFT * slot)
    }
    recompute()
    let timer
    const debouncedRecompute = () => {
      clearTimeout(timer)
      timer = setTimeout(recompute, 150)
    }
    window.addEventListener('resize', debouncedRecompute)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', debouncedRecompute)
    }
  }, [page])

  const arrow = (disabled) =>
    `flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink transition-opacity duration-150 ${
      disabled ? 'cursor-not-allowed opacity-30' : 'cursor-pointer hover:bg-grey100'
    }`

  return (
    <section className="mx-auto max-w-[1280px] border-t border-line-soft px-20 py-12">
      <div className="flex items-center justify-between">
        <h2 className="text-[22px] font-semibold text-ink">More stays nearby</h2>
        <div className="flex items-center gap-4">
          <span className="text-[14px] text-muted2">{page + 1} / {TOTAL_PAGES}</span>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous"
              disabled={page === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className={arrow(page === 0)}
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next"
              disabled={page === TOTAL_PAGES - 1}
              onClick={() => setPage((p) => Math.min(TOTAL_PAGES - 1, p + 1))}
              className={arrow(page === TOTAL_PAGES - 1)}
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Single track — slides horizontally; five cards visible at a time. */}
      <div className="mt-6 overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-full gap-5 transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)]"
          style={{ transform: `translateX(-${offset}px)` }}
        >
          {MORE_STAYS.map((card) => (
            <div key={card.title} className="w-[calc((100%-5rem)/5)] shrink-0">
              {card.src ? (
                <img src={card.src} alt="" aria-hidden="true" className="aspect-square w-full rounded-xl object-cover" />
              ) : (
                <div className="aspect-square w-full rounded-xl bg-grey200" />
              )}
              <div className="mt-3 text-[15px] font-medium leading-snug text-ink line-clamp-2">
                {card.title}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-[14px] text-ink">
                <span className="font-semibold">{card.price}</span>
                <StarIcon className="h-3 w-3" />
                <span>{card.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
