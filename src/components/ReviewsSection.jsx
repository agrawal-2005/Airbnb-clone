import { StarIcon } from './icons.jsx'
import { OVERALL_BARS, CATEGORY_RATING_DATA, REVIEW_TAGS, REVIEWS } from '../data/reviews.js'

import laurelLeft from '../../images/ui/laurel-left.png'
import laurelRight from '../../images/ui/laurel-right.png'

/*
  Reviews section. STATIC structure — matches the reference markup the user supplied.
  Laurels + category icons + tag chips are the reference's exact assets/SVGs (no
  emoji approximations). "Show more" / "How reviews work" / "Show all 19 reviews"
  are static (press-scale wiring lives with interaction-agent).
*/

// Tag chip images, keyed by filename.
const chipImages = import.meta.glob('../../images/chips/*.png', { import: 'default', eager: true })
const chip = (name) => chipImages[`../../images/chips/${name}.png`]

// Exact reference category icons (32×32 viewBox).
const CleanlinessIcon = (
  <svg viewBox="0 0 32 32" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }} aria-hidden="true">
    <path d="M24 0v6h-4.3c.13 1.4.67 2.72 1.52 3.78l.2.22-1.5 1.33a9.05 9.05 0 0 1-2.2-5.08c-.83.38-1.32 1.14-1.38 2.2v4.46l4.14 4.02a5 5 0 0 1 1.5 3.09l.01.25.01.25v8.63a3 3 0 0 1-2.64 2.98l-.18.01-.21.01-12-.13A3 3 0 0 1 4 29.2L4 29.02v-8.3a5 5 0 0 1 1.38-3.45l.19-.18L10 12.9V8.85l-4.01-3.4.02-.7A5 5 0 0 1 10.78 0H11zm-5.03 25.69a8.98 8.98 0 0 1-6.13-2.41l-.23-.23A6.97 6.97 0 0 0 6 21.2v7.82c0 .51.38.93.87 1H7l11.96.13h.13a1 1 0 0 0 .91-.88l.01-.12v-3.52c-.34.04-.69.06-1.03.06zM17.67 2H11a3 3 0 0 0-2.92 2.3l-.04.18-.01.08 3.67 3.1h2.72l.02-.1a4.29 4.29 0 0 1 3.23-3.4zM30 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-3-2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm-5 0h-2.33v2H22zm8-2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM20 20.52a3 3 0 0 0-.77-2l-.14-.15-4.76-4.61v-4.1H12v4.1l-5.06 4.78a3 3 0 0 0-.45.53 9.03 9.03 0 0 1 7.3 2.34l.23.23A6.98 6.98 0 0 0 20 23.6z" />
  </svg>
)
const AccuracyIcon = (
  <svg viewBox="0 0 32 32" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }} aria-hidden="true">
    <path d="M16 1a15 15 0 1 1 0 30 15 15 0 0 1 0-30zm0 2a13 13 0 1 0 0 26 13 13 0 0 0 0-26zm7 7.59L24.41 12 13.5 22.91 7.59 17 9 15.59l4.5 4.5z" />
  </svg>
)
const CheckinIcon = (
  <svg viewBox="0 0 32 32" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }} aria-hidden="true">
    <path d="M16.84 27.16v-3.4l-.26.09c-.98.32-2.03.51-3.11.55h-.7A11.34 11.34 0 0 1 1.72 13.36v-.59A11.34 11.34 0 0 1 12.77 1.72h.59c6.03.16 10.89 5.02 11.04 11.05V13.45a11.3 11.3 0 0 1-.9 4.04l-.13.3 7.91 7.9v5.6H25.7l-4.13-4.13zM10.31 7.22a3.1 3.1 0 1 1 0 6.19 3.1 3.1 0 0 1 0-6.2zm0 2.06a1.03 1.03 0 1 0 0 2.06 1.03 1.03 0 0 0 0-2.06zM22.43 25.1l4.12 4.13h2.67v-2.67l-8.37-8.37.37-.68.16-.3c.56-1.15.9-2.42.96-3.77v-.64a9.28 9.28 0 0 0-9-9h-.55a9.28 9.28 0 0 0-9 9v.54a9.28 9.28 0 0 0 13.3 8.1l.3-.16 1.52-.8v4.62z" />
  </svg>
)
const CommunicationIcon = (
  <svg viewBox="0 0 32 32" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }} aria-hidden="true">
    <path d="m25.5 3.5c2.2091 0 4 1.79086 4 4v13.8333c0 2.2092-1.7909 4-4 4h-5.8192l-3.6808 4.5-3.6832-4.5h-5.8168c-2.20914 0-4-1.7908-4-4v-13.8333c0-2.20914 1.79086-4 4-4z" fill="none" />
  </svg>
)
const LocationIcon = (
  <svg viewBox="0 0 32 32" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }} aria-hidden="true">
    <path d="M30.95 3.81a2 2 0 0 0-2.38-1.52l-7.58 1.69-10-2-8.42 1.87A1.99 1.99 0 0 0 1 5.8v21.95a1.96 1.96 0 0 0 .05.44 2 2 0 0 0 2.38 1.52l7.58-1.69 10 2 8.42-1.87A1.99 1.99 0 0 0 31 26.2V4.25a1.99 1.99 0 0 0-.05-.44zM12 4.22l8 1.6v21.96l-8-1.6zM3 27.75V5.8l-.22-.97.22.97 7-1.55V26.2zm26-1.55-7 1.55V5.8l7-1.55z" />
  </svg>
)
const ValueIcon = (
  <svg viewBox="0 0 32 32" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }} aria-hidden="true">
    <path d="M16.17 2a3 3 0 0 1 1.98.74l.14.14 11 11a3 3 0 0 1 .14 4.1l-.14.14L18.12 29.3a3 3 0 0 1-4.1.14l-.14-.14-11-11A3 3 0 0 1 2 16.37l-.01-.2V5a3 3 0 0 1 2.82-3h11.35zm0 2H5a1 1 0 0 0-1 .88v11.29a1 1 0 0 0 .2.61l.1.1 11 11a1 1 0 0 0 1.31.08l.1-.08L27.88 16.7a1 1 0 0 0 .08-1.32l-.08-.1-11-11a1 1 0 0 0-.58-.28L16.17 4zM9 6a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
  </svg>
)

// Build the full category ratings by pairing data with icons (rendering concern stays here)
const CATEGORY_RATINGS = CATEGORY_RATING_DATA.map((d, i) => ({
  ...d,
  icon: [CleanlinessIcon, AccuracyIcon, CheckinIcon, CommunicationIcon, LocationIcon, ValueIcon][i],
}))

function Stars() {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} className="h-3 w-3 text-ink" />
      ))}
    </span>
  )
}

export default function ReviewsSection() {
  return (
    <section id="reviews" className="mx-auto max-w-[1280px] scroll-mt-24 border-t border-line-soft px-20 py-12">
      {/* Guest favourite hero — _mXHiZG padding 8px 0 40px */}
      <div className="flex flex-col items-center pt-2 pb-10 text-center">
        <div className="flex items-center gap-3">
          <img src={laurelLeft} alt="" aria-hidden="true" className="h-[110px] w-auto" />
          <span className="text-[100px] font-semibold leading-none text-ink">4.95</span>
          <img src={laurelRight} alt="" aria-hidden="true" className="h-[110px] w-auto" />
        </div>
        <h2 className="mt-2 text-[26px] font-semibold text-ink">Guest favourite</h2>
        <p className="mt-2 max-w-[420px] text-[15px] leading-5 text-ink">
          This home is a guest favourite based on ratings, reviews and reliability
        </p>
        <button type="button" className="mt-[14px] cursor-pointer px-[6px] py-[1px] text-[14px] font-semibold text-ink underline">
          How reviews work
        </button>
      </div>

      {/* Rating breakdown — _AiEzWi padding 8px 0 40px, border-y. Overall + 6 divided cols. */}
      <div className="grid grid-cols-[1.4fr_repeat(6,minmax(0,1fr))] divide-x divide-line-soft border-y border-line-soft pt-2 pb-10">
        <div className="pr-6">
          <div className="text-[16px] font-medium text-ink">Overall rating</div>
          <div className="mt-3 space-y-1">
            {OVERALL_BARS.map((b) => (
              <div key={b.star} className="flex items-center gap-3 text-[12px] text-ink">
                <span className="w-2 text-right">{b.star}</span>
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-grey300">
                  <span className="block h-full rounded-full bg-ink" style={{ width: `${b.pct}%` }} />
                </span>
              </div>
            ))}
          </div>
        </div>
        {/* _ygNjbZ padding 0 24px */}
        {CATEGORY_RATINGS.map((c) => (
          <div key={c.label} className="flex flex-col px-6">
            <div className="text-[15px] font-medium text-ink">{c.label}</div>
            <div className="mt-2 text-[18px] font-semibold text-ink">{c.value}</div>
            <div className="mt-4 h-8 w-8 text-ink">{c.icon}</div>
          </div>
        ))}
      </div>

      {/* Tag pills — row _rDgNVk padding 4px 0 30px. Chips _fghUgF: h-48px, pad 13/18/13/14,
          14px. Scrollbar hidden (no bottom line while sliding). */}
      <div className="flex gap-3 overflow-x-auto pt-1 pb-[30px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {REVIEW_TAGS.map((t) => (
          <button
            key={t.label}
            type="button"
            className="flex shrink-0 cursor-pointer items-center gap-2 rounded-[16px] border border-line bg-white py-[13px] pl-[14px] pr-[18px] text-[14px] font-medium text-ink"
          >
            <img src={chip(t.chip)} alt="" aria-hidden="true" className="h-5 w-5" />
            <span>{t.label}</span>
            <span className="text-muted2">{t.count}</span>
          </button>
        ))}
      </div>

      {/* Review cards — _RRsDBp pad-bottom 40 (top gap comes from the tag row's pb-30);
          _OxFhJw 520px wide → 2 cols, 80px col gap */}
      <div className="grid grid-cols-2 gap-x-20 gap-y-10 pb-10">
        {REVIEWS.map((r) => (
          <div key={r.name}>
            <div className="flex items-center gap-3">
              {r.img ? (
                <img src={r.img} alt="" className="h-11 w-11 rounded-full object-cover" />
              ) : (
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-full text-[16px] font-semibold"
                  style={{ background: r.bg, color: r.color }}
                >
                  {r.initial}
                </span>
              )}
              <div>
                <div className="text-[16px] font-semibold text-ink">{r.name}</div>
                <div className="text-[13px] text-muted2">{r.tenure}</div>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-[13px] text-ink">
              <Stars />
              <span>·</span>
              <span>{r.date}</span>
            </div>
            <p className={`mt-2 text-[15px] leading-relaxed text-ink ${r.truncate ? 'line-clamp-3' : ''}`}>
              {r.text}
            </p>
            {r.truncate && (
              <button type="button" className="mt-1 cursor-pointer text-[15px] font-semibold text-ink underline">
                Show more
              </button>
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        className="mt-10 cursor-pointer rounded-lg border border-ink px-6 py-3 text-[16px] font-semibold text-ink transition-colors duration-150 hover:bg-grey100"
      >
        Show all 19 reviews
      </button>
    </section>
  )
}
