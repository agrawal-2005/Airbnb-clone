/*
  Icon renderer. Resolution order for a given `name`:
    1. Exact user-provided SVG in src/data/amenityIcons.js (rendered inline, so the
       baked-in fill:currentColor inherits the wrapper's text color + h/w classes size).
    2. Any SVG dropped into images/ui/icons/<name>.svg (same inline treatment).
    3. Hand-drawn approximation component in icons.jsx (fallback, never blank).
*/
import { AMENITY_ICON_SVG } from '../data/amenityIcons.js'
import * as approximations from './icons.jsx'

// SVG files dropped into images/ui/icons/ load here as raw markup, keyed by base name.
const files = import.meta.glob('../../images/ui/icons/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const fileByName = {}
for (const path in files) {
  fileByName[path.split('/').pop().replace('.svg', '')] = files[path]
}

const FALLBACKS = {
  kitchen: approximations.KitchenIcon,
  wifi: approximations.WifiIcon,
  workspace: approximations.WorkspaceIcon,
  parking: approximations.ParkingIcon,
  pool: approximations.PoolIcon,
  hotTub: approximations.HotTubIcon,
  pets: approximations.PetsIcon,
  cameras: approximations.CameraIcon,
  coAlarm: approximations.AlarmOffIcon,
  smokeAlarm: approximations.AlarmOffIcon,
  outdoor: approximations.FirePitIcon,
  cool: approximations.FanIcon,
  checkin: approximations.DoorIcon,
  flag: approximations.FlagIcon,
}

export default function Icon({ name, className = '' }) {
  const markup = AMENITY_ICON_SVG[name] || fileByName[name]
  if (markup) {
    return (
      <span
        aria-hidden="true"
        className={`inline-block ${className}`}
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    )
  }
  const Fallback = FALLBACKS[name]
  return Fallback ? <Fallback className={className} /> : null
}
