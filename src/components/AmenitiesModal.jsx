import { useEffect } from 'react'
import { listing, AMENITY_MODAL_ITEMS } from '../data/listing.js'
import Icon from './Icon.jsx'
import { CloseIcon } from './icons.jsx'
import { useFocusTrap } from '../hooks/useFocusTrap.js'

export default function AmenitiesModal({ isOpen, onClose }) {
  const containerRef = useFocusTrap(isOpen)

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="What this place offers"
      tabIndex={-1}
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {/* Centered dialog: fixed header (X stays put) + internally-scrolling body
          — matches the reference (_LsDhqL scrolls, not the whole overlay). */}
      <div className="flex max-h-[90vh] w-full max-w-[720px] flex-col rounded-2xl bg-white shadow-card">
        <div className="flex shrink-0 items-center px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-150 hover:bg-grey200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <CloseIcon className="h-4 w-4 text-ink" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 pb-10 sm:px-10">
          <h2 className="text-[22px] font-semibold text-ink">What this place offers</h2>

          <div className="mt-6 divide-y divide-line-soft">
            {listing.amenityGroups.map((group) => {
              const items = AMENITY_MODAL_ITEMS[group]
              return (
                <div key={group} className="py-6 first:pt-0">
                  <h3 className="text-[18px] font-semibold text-ink">{group}</h3>
                  {items && items.length > 0 && (
                    <ul className="mt-2">
                      {items.map((item) => (
                        <li
                          key={item.label}
                          className="flex items-center gap-4 border-b border-line-soft py-5 last:border-b-0"
                        >
                          <Icon
                            name={item.icon}
                            className={`h-6 w-6 shrink-0 ${item.unavailable ? 'text-muted2' : 'text-ink'}`}
                          />
                          <span
                            className={`text-[16px] ${
                              item.unavailable ? 'text-muted2 line-through' : 'text-ink'
                            }`}
                          >
                            {item.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
