/*
  "What this place offers" preview icons. Reference (reference/listing-page.png
  doesn't cover this section — these were transcribed by eye from a screenshot the
  user pasted in chat, at low resolution). Treat all nine below as APPROXIMATIONS,
  same status FirePitIcon/FanIcon/DoorIcon had before their exact paths existed —
  flagged for exact SVGs via devtools inspect, same as LaurelIcon was sourced.
*/

export function KitchenIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 2v7a2 2 0 1 1-4 0V2" />
      <path d="M5 9v13" />
      <path d="M12 2c0 3-1.5 4-1.5 6.5S12 11 12 11s1.5-.5 1.5-2.5S12 5 12 2Z" />
      <path d="M12 11v11" />
    </svg>
  )
}
export function WifiIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 8.5a12 12 0 0 1 17 0" />
      <path d="M6.5 12.2a8 8 0 0 1 11 0" />
      <path d="M9.7 15.8a4 4 0 0 1 4.6 0" />
      <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
export function WorkspaceIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="12" rx="1.5" />
      <path d="M3 14.5h18" />
      <path d="M9 20h6M12 16.5V20" />
    </svg>
  )
}
export function ParkingIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 15 6 8.5a2 2 0 0 1 2-1.5h8a2 2 0 0 1 2 1.5L19.5 15" />
      <path d="M3.5 15h17v3a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-1H6.5v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3Z" />
      <circle cx="7" cy="15.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="17" cy="15.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}
export function PoolIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 9c1.2-1.2 2.4-1.2 3.6 0 1.2 1.2 2.4 1.2 3.6 0 1.2-1.2 2.4-1.2 3.6 0 1.2 1.2 2.4 1.2 3.6 0 1.2-1.2 2.4-1.2 3.6 0" />
      <path d="M2 14c1.2-1.2 2.4-1.2 3.6 0 1.2 1.2 2.4 1.2 3.6 0 1.2-1.2 2.4-1.2 3.6 0 1.2 1.2 2.4 1.2 3.6 0 1.2-1.2 2.4-1.2 3.6 0" />
      <path d="M2 19c1.2-1.2 2.4-1.2 3.6 0 1.2 1.2 2.4 1.2 3.6 0 1.2-1.2 2.4-1.2 3.6 0 1.2 1.2 2.4 1.2 3.6 0 1.2-1.2 2.4-1.2 3.6 0" />
    </svg>
  )
}
export function HotTubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 3.5c1 1 1 2-.2 3.2S6.6 8.9 7.6 10" />
      <path d="M13 3.5c1 1 1 2-.2 3.2S11.6 8.9 12.6 10" />
      <path d="M4 13h16v4.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5V13Z" />
      <path d="M4 13v-1.5A1.5 1.5 0 0 1 5.5 10h13a1.5 1.5 0 0 1 1.5 1.5V13" />
    </svg>
  )
}
export function PetsIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <ellipse cx="12" cy="16.2" rx="4.2" ry="3.3" />
      <ellipse cx="5.3" cy="10.5" rx="2" ry="2.6" transform="rotate(-25 5.3 10.5)" />
      <ellipse cx="18.7" cy="10.5" rx="2" ry="2.6" transform="rotate(25 18.7 10.5)" />
      <ellipse cx="8.7" cy="6" rx="1.7" ry="2.2" transform="rotate(-15 8.7 6)" />
      <ellipse cx="15.3" cy="6" rx="1.7" ry="2.2" transform="rotate(15 15.3 6)" />
    </svg>
  )
}
export function CameraIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 7h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H3Z" />
      <path d="m16 10.5 5-2.5v8l-5-2.5" />
      <path d="M3 7V5.5" />
    </svg>
  )
}
// Slashed-circle "unavailable" glyph — reused for both Carbon monoxide alarm and
// Smoke alarm, matching the single shared icon shown for both in the reference.
export function AlarmOffIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M6.5 17.5 17.5 6.5" />
    </svg>
  )
}
