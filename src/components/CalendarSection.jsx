import { listing } from '../data/listing.js'

const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function buildCells(year, month) {
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < firstWeekday; i++) cells.push(null)
  for (let day = 1; day <= daysInMonth; day++) cells.push(day)
  return cells
}

function sameDate(a, b) {
  return a.year === b.year && a.month === b.month && a.day === b.day
}

function isBetween(target, start, end) {
  if (target.year !== start.year || target.month !== start.month) return false
  return target.day > start.day && target.day < end.day
}

export default function CalendarSection() {
  const { heading, dateRangeLabel, calendarMonths, selectedStart, selectedEnd, unavailableDates } =
    listing.stay

  return (
    <div className="border-t border-line-soft py-8">
      {/* _JwWFHq heading #222/22px; _joNbzi date range #717171/14px, mt 6px, mb 22px */}
      <h2 className="text-[22px] font-semibold text-ink">{heading}</h2>
      <p className="mt-1.5 mb-[22px] text-[14px] text-muted2">{dateRangeLabel}</p>

      <div className="relative">
        {/* Arrows — absolutely positioned on the same row as month headers (ref: top -4px) */}
        <div className="pointer-events-none absolute inset-x-0 -top-1 flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous month"
            className="pointer-events-auto flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink"
          >
            <svg viewBox="0 0 18 18" className="h-3 w-3" fill="currentColor" aria-hidden="true">
              <path d="m13.7 16.29a1 1 0 1 1 -1.42 1.41l-8-8a1 1 0 0 1 0-1.41l8-8a1 1 0 1 1 1.42 1.41l-7.29 7.29z" fillRule="evenodd" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next month"
            className="pointer-events-auto flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink"
          >
            <svg viewBox="0 0 18 18" className="h-3 w-3" fill="currentColor" aria-hidden="true">
              <path d="m4.29 1.71a1 1 0 1 1 1.42-1.41l8 8a1 1 0 0 1 0 1.41l-8 8a1 1 0 1 1 -1.42-1.41l7.29-7.29z" fillRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Two month grids side by side — _eeeBPf months are 298px → 56px gap */}
        <div className="grid grid-cols-2 gap-x-[56px]">
          {calendarMonths.map(({ year, month }) => {
            const cells = buildCells(year, month)
            return (
              <div key={`${year}-${month}`}>
                {/* Month header — centered */}
                <div className="pb-4 text-center text-[14px] font-semibold text-ink">
                  {MONTH_NAMES[month]} {year}
                </div>

                {/* Weekday labels */}
                <div className="grid grid-cols-7">
                  {WEEKDAY_LABELS.map((label, i) => (
                    <span
                      key={i}
                      className="pb-2 text-center text-[12px] font-medium text-muted2"
                    >
                      {label}
                    </span>
                  ))}
                </div>

                {/* Day cells */}
                <div className="grid grid-cols-7">
                  {cells.map((day, i) => {
                    if (day == null) {
                      return <div key={i} className="h-10" />
                    }

                    const cellDate = { year, month, day }
                    const isStart = sameDate(cellDate, selectedStart)
                    const isEnd = sameDate(cellDate, selectedEnd)
                    const isRange = isBetween(cellDate, selectedStart, selectedEnd)
                    const isUnavailable = unavailableDates.some((d) => sameDate(d, cellDate))

                    return (
                      <div
                        key={i}
                        className={`relative flex h-10 items-center justify-center text-[14px] ${isRange ? 'bg-grey200' : ''}`}
                      >
                        {isStart && <span aria-hidden="true" className="absolute inset-y-0 right-0 w-1/2 bg-grey200" />}
                        {isEnd && <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1/2 bg-grey200" />}
                        <span
                          className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full ${
                            isStart || isEnd
                              ? 'bg-ink font-semibold text-white'
                              : isUnavailable
                                ? 'text-muted2 line-through'
                                : 'text-ink'
                          }`}
                        >
                          {day}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Footer _pWGITJ: margin-top 18px. Keyboard icon left + "Clear dates" right. */}
      <div className="mt-[18px] flex items-center justify-between">
        <span aria-hidden="true" className="text-muted2">
          <svg viewBox="0 0 32 22" width="20" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="1" y="1" width="30" height="20" rx="3" />
            <path d="M6 7h.01M11 7h.01M16 7h.01M21 7h.01M26 7h.01M6 12h.01M26 12h.01M9 16h14" />
          </svg>
        </span>
        {/* _WKAkzo: 14px #222, padding 1px 6px */}
        <button type="button" className="px-[6px] py-[1px] text-[14px] font-semibold text-ink underline">
          Clear dates
        </button>
      </div>
    </div>
  )
}
