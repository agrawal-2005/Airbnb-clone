/*
  Listing "highlight" icons. Closer approximations of the reference shapes described
  by the user: tent/canopy (Outdoor entertainment), fan (Designed for staying cool),
  door/entry (Self check-in). Still hand-drawn approximations — refine against
  reference/listing-page-body.png once that screenshot is available.
*/

export function FirePitIcon({ className }) {
  // fire pit / brazier — "Outdoor entertainment" (matches the reference shape: a
  // flame above a pit base). Shape-match approximation, not the exact reference path.
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3.5c2.4 2.8 3.8 4.9 3.8 7a3.8 3.8 0 0 1-7.6 0c0-.9.3-1.7.9-2.6.1 1.1.7 1.7 1.4 1.7.8 0 1.3-.6 1.3-1.5 0-1.2-.6-2.3-.8-3.6Z" />
      <path d="M4 14.5h16v4a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-4Z" />
      <path d="M7 20v1M17 20v1" />
    </svg>
  )
}
export function FanIcon({ className }) {
  // fan — "Designed for staying cool" (4-blade, matching reference)
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="1.8" />
      <path d="M12 10.2C11 6.9 9.1 5.1 7.5 6 6.2 6.7 6.6 9 8.3 9.7c1.5.6 3.7.5 3.7.5Z" />
      <path d="M12 10.2C11 6.9 9.1 5.1 7.5 6 6.2 6.7 6.6 9 8.3 9.7c1.5.6 3.7.5 3.7.5Z" transform="rotate(90 12 12)" />
      <path d="M12 10.2C11 6.9 9.1 5.1 7.5 6 6.2 6.7 6.6 9 8.3 9.7c1.5.6 3.7.5 3.7.5Z" transform="rotate(180 12 12)" />
      <path d="M12 10.2C11 6.9 9.1 5.1 7.5 6 6.2 6.7 6.6 9 8.3 9.7c1.5.6 3.7.5 3.7.5Z" transform="rotate(270 12 12)" />
    </svg>
  )
}
export function DoorIcon({ className }) {
  // door/entry — "Self check-in"
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 20.5V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16.5" />
      <path d="M4.5 20.5h15" />
      <circle cx="14.6" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
