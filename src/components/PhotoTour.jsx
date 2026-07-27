import { useEffect, useMemo, useRef } from 'react'
import { galleryCategories } from '../data/gallery.js'
import { ChevronLeftIcon, DownloadIcon, HeartIcon } from './icons.jsx'
import { useFocusTrap, prefersReducedMotion } from '../hooks/useFocusTrap.js'

/*
  Photo Tour overlay (reference/photo-tour.png): top bar with back arrow + "Photo
  tour" title + download/heart icons, then a horizontal strip of one thumbnail per
  category (caption below each), then a two-column detail section per category:
  left column is the name + optional amenity-tag subtitle (only "Living room 1" is
  spec-confirmed, see data/gallery.js), right column is that category's photos
  (first one large, the rest in a grid). Measured from reference/photo-tour.png:
  the two columns sit side by side with the title top-aligned to the image, NOT
  stacked above it — the left column's 400px width is a screenshot-proportion
  estimate (not a numeric value in design-spec.md), flagged as approximate.

  Behavior (design-spec.md): clicking the hero grid or "Show all photos" opens this.
  Clicking a category thumbnail scrolls to that category's detail section. Clicking
  any individual photo opens the Lightbox at that photo's position in the full
  43-photo sequence (design-spec.md → structure: Photo Tour and Lightbox are sibling
  overlays; Lightbox is the single-photo viewer within the same 43-photo set).

  Motion (design-spec.md "Photo tour open/close"): opacity 0.3s cubic-bezier(0.2,0,0,1)
  + transform 0.3s same easing — fade AND slide/scale together (unlike the Lightbox's
  pure fade).

  a11y: role="dialog" aria-modal="true" aria-label="Photo tour", focus trap + focus
  return (useFocusTrap), Escape closes.
*/
export default function PhotoTour({ isOpen, onClose, onOpenLightbox, initialCategory }) {
  const containerRef = useFocusTrap(isOpen)
  const sectionRefs = useRef({})
  const scrollContainerRef = useRef(null)

  // Precompute each category's starting index into the flattened 43-photo list,
  // so a click on any photo maps to the correct global Lightbox index.
  const sections = useMemo(() => {
    let cursor = 0
    return galleryCategories.map((cat) => {
      const startIndex = cursor
      cursor += cat.photos.length
      return { ...cat, startIndex }
    })
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  // Auto-scroll to the matching category when the PhotoTour opens
  useEffect(() => {
    if (!isOpen || !initialCategory) return
    // Map hero image categories to gallery category names
    const categoryMap = {
      'Living room': 'Living room 1',
      'Living room 2': 'Living room 2',
      'Full bathroom': 'Full bathroom',
      'Bedroom': 'Bedroom',
      'Exterior': 'Exterior',
    }
    const targetName = categoryMap[initialCategory] || initialCategory
    // Use a short delay so the DOM has rendered and scroll container is visible
    const timer = setTimeout(() => {
      const el = sectionRefs.current[targetName]
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' })
      }
    }, 50)
    return () => clearTimeout(timer)
  }, [isOpen, initialCategory])

  const scrollToCategory = (name) => {
    sectionRefs.current[name]?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo tour"
      aria-hidden={!isOpen}
      tabIndex={-1}
      className={`fixed inset-0 z-[90] flex flex-col bg-white transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
        isOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 scale-[0.99] opacity-0'
      }`}
    >
      {/* Top bar */}
      <div className="flex h-16 shrink-0 items-center justify-between px-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo tour"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full hover:bg-grey100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <ChevronLeftIcon className="h-5 w-5 text-ink" />
        </button>

        <span className="text-[14px] font-semibold text-ink">Photo tour</span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Download photos"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full hover:bg-grey100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <DownloadIcon className="h-5 w-5 text-ink" />
          </button>
          <button
            type="button"
            aria-label="Save"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full hover:bg-grey100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <HeartIcon className="h-5 w-5 text-ink" />
          </button>
        </div>
      </div>

      {/* Scrollable content: category strip + detail sections */}
      <div className="flex-1 overflow-y-auto">
        {/* Category thumbnail strip */}
        <nav aria-label="Jump to photo category" className="flex flex-wrap gap-3 px-[16%] py-6">
          {sections.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => scrollToCategory(cat.name)}
              className="flex cursor-pointer appearance-none flex-col items-start gap-2 rounded-lg border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span className="block h-[90px] w-[120px] overflow-hidden rounded-lg">
                <img src={cat.photos[0]} alt="" aria-hidden="true" className="h-full w-full object-cover" />
              </span>
              <span className="max-w-[120px] text-center text-[12px] text-ink">{cat.name}</span>
            </button>
          ))}
        </nav>

        {/* Category detail sections */}
        <div className="px-[16%] pb-16">
          {sections.map((cat) => {
            const [large, ...rest] = cat.photos
            return (
              <section
                key={cat.name}
                ref={(el) => {
                  sectionRefs.current[cat.name] = el
                }}
                className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-start gap-x-16 py-12"
              >
                <div className="sticky top-0 self-start pt-2">
                  <h2 className="text-[26px] font-semibold text-ink">{cat.name}</h2>
                  {cat.subtitle && <p className="mt-2 text-[14px] leading-5 text-muted2">{cat.subtitle}</p>}
                </div>

                <div className="grid gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(cat.startIndex)}
                    className="block w-full cursor-pointer appearance-none overflow-hidden rounded-xl border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <img
                      src={large}
                      alt={`${cat.name} photo 1`}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </button>

                  {rest.length > 0 && (
                    <div className="grid grid-cols-2 gap-3">
                      {rest.map((src, i) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => onOpenLightbox(cat.startIndex + i + 1)}
                          className="block w-full cursor-pointer appearance-none overflow-hidden rounded-xl border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        >
                          <img
                            src={src}
                            alt={`${cat.name} photo ${i + 2}`}
                            className="aspect-[4/3] w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
