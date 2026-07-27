/*
  Location section. STATIC — decorative, non-interactive map placeholder built to
  match the reference: subtle grid, a diagonal sea (blue) / land (green) split, two
  soft green blobs, a home pin, a circular search button and stacked +/- zoom
  controls. Icons are the reference's exact SVGs. "Show more" is a static no-op
  (does NOT expand, unlike the description's).
*/
const SearchGlyph = () => (
  <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="14" cy="14" r="9" />
    <path d="M21 21l7 7" />
  </svg>
)
const PlusGlyph = () => (
  <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 6v20M6 16h20" />
  </svg>
)
const MinusGlyph = () => (
  <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 16h20" />
  </svg>
)
const HomePin = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
    <path d="M6 29h20M9 29V15l7-6 7 6v14M13 29v-7h6v7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const ChevronRight18 = () => (
  <svg viewBox="0 0 18 18" className="h-3 w-3" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="m4.29 1.71a1 1 0 1 1 1.42-1.41l8 8a1 1 0 0 1 0 1.41l-8 8a1 1 0 1 1 -1.42-1.41l7.29-7.29z" />
  </svg>
)

export default function LocationSection() {
  return (
    <section id="location" className="mx-auto max-w-[1280px] scroll-mt-24 border-t border-line-soft px-20 py-12">
      <h2 className="mb-6 text-[22px] font-semibold text-ink">Where you&rsquo;ll be</h2>
      <p className="mb-6 text-[16px] text-ink">Candolim, Goa, India</p>

      {/* Decorative, non-interactive map */}
      <div className="relative h-[480px] overflow-hidden rounded-xl bg-[#e8eedf]">
        {/* sea (blue) — diagonal coastline on the left, CRISP edge (hard stop, no blur) */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(115deg, #aed4ec 0%, #aed4ec 35%, transparent 35%)' }}
        />
        {/* subtle map grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,0,0,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.04) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        {/* soft green blobs */}
        <div className="absolute left-[28%] top-[38%] h-28 w-28 rounded-full bg-[#c8d9b4]/50" />
        <div className="absolute right-[22%] top-[48%] h-40 w-40 rounded-full bg-[#c8d9b4]/50" />

        {/* Centred home pin — 56×56 total per reference */}
        <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-white shadow-[0_4px_10px_rgba(0,0,0,0.18)]">
          <HomePin />
        </div>

        {/* Circular search button (top-left) */}
        <button
          type="button"
          aria-label="Search"
          className="absolute left-4 top-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-card"
        >
          <SearchGlyph />
        </button>

        {/* Zoom controls (top-right) — 40×40 buttons, 8px gap = 88px total */}
        <div className="absolute right-4 top-4 flex flex-col gap-2">
          <button type="button" aria-label="Zoom in" className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white text-ink shadow-card">
            <PlusGlyph />
          </button>
          <button type="button" aria-label="Zoom out" className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white text-ink shadow-card">
            <MinusGlyph />
          </button>
        </div>
      </div>

      <p className="mt-[18px] text-[14px] text-ink">Exact location will be provided after booking.</p>

      <div className="mt-10 mb-3">
        <h3 className="text-[18px] font-semibold text-ink">Neighbourhood highlights</h3>
        <p className="mt-3 text-[15px] leading-7 text-ink">
          Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to
          beaches, cafés, and popular attractions.
        </p>
        <button
          type="button"
          className="mt-4 flex cursor-pointer items-center gap-1 text-[15px] font-semibold text-ink underline"
        >
          Show more
          <ChevronRight18 />
        </button>
      </div>
    </section>
  )
}
