import { useEffect, useRef } from 'react'

/*
  Focus trap + focus return for the Photo Tour / Lightbox dialogs
  (design-spec.md → Accessibility patterns: both overlays are role="dialog"
  aria-modal="true"). While `active`:
    - focuses the first focusable element inside the container on open
    - keeps Tab / Shift+Tab cycling within the container
    - returns focus to whatever was focused before opening, once closed
*/
export function useFocusTrap(active) {
  const containerRef = useRef(null)
  const previouslyFocused = useRef(null)

  useEffect(() => {
    if (!active) return undefined

    previouslyFocused.current = document.activeElement
    const container = containerRef.current
    const focusableSelector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

    const getFocusable = () =>
      container ? Array.from(container.querySelectorAll(focusableSelector)) : []

    const initial = getFocusable()
    ;(initial[0] || container)?.focus()

    const onKeyDown = (e) => {
      if (e.key !== 'Tab') return
      const items = getFocusable()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previouslyFocused.current?.focus?.()
    }
  }, [active])

  return containerRef
}

// Respect prefers-reduced-motion for JS-triggered smooth scrolls (CSS
// scroll-behavior alone doesn't cover scrollIntoView calls with an explicit
// `behavior` option).
export function prefersReducedMotion() {
  return typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false
}
