import { useEffect, useState } from 'react'
import { allPhotos, TOTAL_PHOTOS } from '../data/gallery.js'
import { useFocusTrap } from '../hooks/useFocusTrap.js'
import { DotGridIcon } from './shared-svgs.jsx'

export default function Lightbox({ index, onClose, onNavigate, onBackToGrid }) {
  const isOpen = index !== null
  const containerRef = useFocusTrap(isOpen)
  const [mounted, setMounted] = useState(isOpen)

  useEffect(() => {
    if (isOpen) {
      setMounted(true)
      return undefined
    }
    if (mounted) {
      const t = setTimeout(() => setMounted(false), 250)
      return () => clearTimeout(t)
    }
    return undefined
  }, [isOpen, mounted])

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') onNavigate((index - 1 + TOTAL_PHOTOS) % TOTAL_PHOTOS)
      else if (e.key === 'ArrowRight') onNavigate((index + 1) % TOTAL_PHOTOS)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, index, onClose, onNavigate])

  if (!mounted) return null

  const photo = allPhotos[index] ?? allPhotos[0]
  const safeIndex = index ?? 0

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      tabIndex={-1}
      className={`fixed inset-0 z-[140] flex items-center justify-center bg-white transition-opacity duration-[250ms] ease-[ease] ${
        isOpen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
      }`}
    >
      {/* Header — position: absolute; top:0; left:0; right:0; height:72px; padding: 0 24px; z-index:3 */}
      <header className="absolute top-0 right-0 left-0 z-[3] flex h-[72px] items-center px-6">
        {/* Grid button — exact reference SVG */}
        <button
          type="button"
          onClick={onBackToGrid}
          aria-label="Show all photos"
          className="flex h-8 w-8 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <DotGridIcon className="h-5 w-5" />
        </button>

        {/* Title — centered */}
        <div className="flex-1 text-center text-[16px] font-semibold text-ink">{photo.category}</div>

        {/* Counter + Close */}
        <div className="flex items-center gap-3">
          <span className="text-[14px] text-muted2">
            {safeIndex + 1} of {TOTAL_PHOTOS}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span className="block h-4 w-4">
              <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 2, overflow: 'visible' }}>
                <path d="M6 6l20 20M26 6 6 26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        </div>
      </header>

      {/* Previous button */}
      {safeIndex > 0 ? (
        <button
          type="button"
          onClick={() => onNavigate(safeIndex - 1)}
          aria-label="Previous"
          className="absolute left-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-ink/40 bg-white hover:border-ink/70 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <span className="block h-3 w-3">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 4, overflow: 'visible' }}>
              <path fill="none" d="M20 28 8.7 16.7a1 1 0 0 1 0-1.4L20 4" />
            </svg>
          </span>
        </button>
      ) : (
        <span
          aria-hidden="true"
          className="absolute left-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-grey300 bg-white opacity-40"
        >
          <span className="block h-3 w-3 text-muted2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 4, overflow: 'visible' }}>
              <path fill="none" d="M20 28 8.7 16.7a1 1 0 0 1 0-1.4L20 4" />
            </svg>
          </span>
        </span>
      )}

      {/* Image stage */}
      <img
        src={photo.src}
        alt={photo.category}
        className="max-h-[calc(100vh-180px)] max-w-[60vw] object-contain"
      />

      {/* Next button */}
      {safeIndex < TOTAL_PHOTOS - 1 ? (
        <button
          type="button"
          onClick={() => onNavigate(safeIndex + 1)}
          aria-label="Next"
          className="absolute right-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-ink/40 bg-white hover:border-ink/70 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <span className="block h-3 w-3">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 4, overflow: 'visible' }}>
              <path fill="none" d="m12 4 11.3 11.3a1 1 0 0 1 0 1.4L12 28" />
            </svg>
          </span>
        </button>
      ) : (
        <span
          aria-hidden="true"
          className="absolute right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-grey300 bg-white opacity-40"
        >
          <span className="block h-3 w-3 text-muted2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'none', stroke: 'currentColor', strokeWidth: 4, overflow: 'visible' }}>
              <path fill="none" d="m12 4 11.3 11.3a1 1 0 0 1 0 1.4L12 28" />
            </svg>
          </span>
        </span>
      )}

      {/* Screen-reader announcement */}
      <div role="status" aria-live="polite" className="sr-only">
        Photo {safeIndex + 1} of {TOTAL_PHOTOS}
      </div>
    </div>
  )
}
