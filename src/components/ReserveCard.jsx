import { listing } from '../data/listing.js'
import { ChevronDownIcon } from './icons.jsx'
import ReserveButton from './ReserveButton.jsx'

/*
  Right-column sidebar: discount/Claim card + price/reserve card + "Report this
  listing" link. STATIC shell only — per design-spec.md Behavior spec every control
  here (Claim, dates, guests, Reserve) is static.

  The three pieces live inside ONE `sticky` wrapper so they move together as a unit
  while the left column scrolls (not independently). The bounded "release at Reviews"
  behavior is a further interaction-agent task.
*/
export default function ReserveCard() {
  const { price, discount } = listing

  return (
    <aside className="w-[372px] shrink-0">
      {/* sticky offset (104px) = header height + breathing room */}
      <div className="sticky top-[104px]">
        {/* Discount / Claim card */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-line p-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <div className="flex items-center gap-3">
            <img src={discount.icon} alt="" aria-hidden="true" className="h-8 w-8 shrink-0" />
            <div className="text-[14px] text-ink">
              <div>{discount.text}</div>
              <button type="button" className="cursor-pointer font-semibold text-ink underline">
                {discount.terms}
              </button>
            </div>
          </div>
          <button
            type="button"
            className="shrink-0 cursor-pointer rounded-lg bg-grey100 px-4 py-2 text-[14px] font-semibold text-ink"
          >
            Claim
          </button>
        </div>

        {/* Price / reserve card */}
        <div className="mt-6 rounded-xl border border-line bg-white p-6 shadow-card">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[22px] font-semibold text-ink underline">{price.total}</span>
            <span className="text-ink">for {price.nights} nights</span>
          </div>

          {/* Date + guests selector (static) */}
          <div className="mt-4 rounded-lg border border-line">
            <div className="grid grid-cols-2">
              <div className="border-r border-line p-3">
                <div className="text-[10px] font-bold uppercase tracking-wide text-ink">Check-in</div>
                <div className="text-[14px] text-ink">{price.checkIn}</div>
              </div>
              <div className="p-3">
                <div className="text-[10px] font-bold uppercase tracking-wide text-ink">Checkout</div>
                <div className="text-[14px] text-ink">{price.checkOut}</div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-line p-3">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wide text-ink">Guests</div>
                <div className="text-[14px] text-ink">{price.guests}</div>
              </div>
              <ChevronDownIcon className="h-4 w-4 text-ink" />
            </div>
          </div>

          {/* Free cancellation */}
          <p className="mt-4 rounded-lg bg-grey100 py-2.5 text-center text-[13px] text-muted2">
            Free cancellation before{' '}
            <span className="font-semibold text-ink">{price.freeCancellationDate}</span>
          </p>

          <ReserveButton size="lg" className="mt-4 w-full" />

          <p className="mt-3 text-center text-[14px] text-muted2">You won&apos;t be charged yet</p>
        </div>

        {/* Report this listing — exact reference flag SVG (viewBox 0 0 16 16) */}
        <div className="mt-6 flex items-center justify-center gap-2 text-[14px] text-muted2">
          <span className="h-4 w-4">
            <svg viewBox="0 0 16 16" aria-hidden="true" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }}>
              <path d="m7.5011 1c.5272 0 .9591.40794.99725.92537l.00275.07463v1h5.5c.31265 0 .5435.281645.4935.581075l-.01275.056285-.96125 3.36264.96125 3.36265c.08055.2818-.0967.5625-.36775.62465l-.0554.00945-.0576.00325h-5.5c-.5272 0-.9591-.40795-.99725-.92535l-.00275-.07465v-1h-5v6h-1v-14zm1 3h-1v4h1z" />
            </svg>
          </span>
          <a href="#" className="cursor-pointer underline">
            Report this listing
          </a>
        </div>
      </div>
    </aside>
  )
}
