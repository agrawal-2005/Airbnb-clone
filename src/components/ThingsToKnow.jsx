/*
  Things to know. STATIC — three columns, each with an icon, heading, lines, and a
  static "Learn more" link. Icons are the exact reference SVGs (user-provided).
*/
import { ShieldIcon } from './shared-svgs.jsx'

const CALENDAR_X = (
  <svg viewBox="0 0 32 32" className="h-7 w-7 text-ink" fill="currentColor" aria-hidden="true">
    <path d="m12 0v2h8v-2h2v2h6c1.1045695 0 2 .8954305 2 2v21c0 2.7614237-2.2385763 5-5 5h-18c-2.76142375 0-5-2.2385763-5-5v-21c0-1.1045695.8954305-2 2-2h6v-2zm16 12h-24v13c0 1.6568542 1.34314575 3 3 3h18c1.6568542 0 3-1.3431458 3-3zm-8.2071068 2.2928932 1.4142136 1.4142136-3.7921068 3.7928932 3.7921068 3.7928932-1.4142136 1.4142136-3.7928932-3.7921068-3.7928932 3.7921068-1.4142136-1.4142136 3.7921068-3.7928932-3.7921068-3.7928932 1.4142136-1.4142136 3.7928932 3.7921068zm-9.7928932-10.2928932h-6v6h24v-6h-6v2h-2v-2h-8v2h-2z" />
  </svg>
)
const KEY = (
  <svg viewBox="0 0 32 32" className="h-7 w-7 text-ink" fill="currentColor" aria-hidden="true">
    <path d="M16.84 27.16v-3.4l-.26.09c-.98.32-2.03.51-3.11.55h-.7A11.34 11.34 0 0 1 1.72 13.36v-.59A11.34 11.34 0 0 1 12.77 1.72h.59c6.03.16 10.89 5.02 11.04 11.05V13.45a11.3 11.3 0 0 1-.9 4.04l-.13.3 7.91 7.9v5.6H25.7l-4.13-4.13zM10.31 7.22a3.1 3.1 0 1 1 0 6.19 3.1 3.1 0 0 1 0-6.2zm0 2.06a1.03 1.03 0 1 0 0 2.06 1.03 1.03 0 0 0 0-2.06zM22.43 25.1l4.12 4.13h2.67v-2.67l-8.37-8.37.37-.68.16-.3c.56-1.15.9-2.42.96-3.77v-.64a9.28 9.28 0 0 0-9-9h-.55a9.28 9.28 0 0 0-9 9v.54a9.28 9.28 0 0 0 13.3 8.1l.3-.16 1.52-.8v4.62z" />
  </svg>
)
const SHIELD = <ShieldIcon className="h-7 w-7 text-ink" />

const COLUMNS = [
  {
    icon: CALENDAR_X,
    title: 'Cancellation policy',
    lines: [
      'Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.',
      'Review this host’s full policy for details.',
    ],
  },
  {
    icon: KEY,
    title: 'House rules',
    lines: ['Check-in after 2:00 pm', 'Checkout before 11:00 am', '3 guests maximum'],
  },
  {
    icon: SHIELD,
    title: 'Safety & property',
    lines: [
      'Carbon monoxide alarm not reported',
      'Smoke alarm not reported',
      'Exterior security cameras on property',
    ],
  },
]

export default function ThingsToKnow() {
  return (
    <section className="mx-auto max-w-[1280px] border-t border-line-soft px-20 py-12">
      {/* h2 _XZmvOH: 22px, margin-bottom 24px */}
      <h2 className="mb-6 text-[22px] font-semibold text-ink">Things to know</h2>

      {/* Columns _BTCYex are 352px wide → 32px (gap-x-8) column gap in the 1120 track */}
      <div className="grid grid-cols-3 gap-x-8">
        {COLUMNS.map((col) => (
          <div key={col.title}>
            {col.icon}
            {/* heading _JwWFHq: 16px, margin-bottom 14px; ~24px below the icon */}
            <h3 className="mt-6 text-[16px] font-semibold text-ink">{col.title}</h3>
            {/* body <p>: 14px #222, 8px between, line-height 1.5 (2-line para = 42px) */}
            <div className="mt-[14px] space-y-2 text-[14px] leading-normal text-ink">
              {col.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <button type="button" className="mt-2 cursor-pointer text-[14px] font-semibold text-ink underline">
              Learn more
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
