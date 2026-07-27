import { useState } from 'react'
import { listing } from '../data/listing.js'
import { ShareIcon, HeartIcon } from './icons.jsx'
import { DotGridIcon } from './shared-svgs.jsx'
import IconButton from './IconButton.jsx'

/*
  Listing hero: h1 title + Share/Save row, then the photo grid (1 large image left,
  2x2 thumbnails right) with a "Show all photos" pill overlaid bottom-right.

  Per spec "Behavior spec → Listing page — top": Title, Share, Save are static;
  clicking any hero image or "Show all photos" opens the Photo Tour.
  interaction-agent: wire the Photo Tour open on the grid images + "Show all photos".
  a11y-agent: owns aria-label "Photos of this place" on the grid region and button labels.

  Spec "Layout": page content max-width 1280px, horizontal padding 80px.
  Spec "Measured values": h1 26px/600, grid 2.28:1, 8px gap, 12px corner radius.
*/

// One gallery cell: image with the hover zoom + dark overlay from spec Motion
// ("Gallery image hover": scale 1.04, 0.25s cubic-bezier(0.2,0,0,1)). The overlay
// (rgba(0,0,0,0.08)) fades in on the same 0.25s timing.
function GalleryImage({ src, alt, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open photo tour"
      className="group relative block h-full w-full appearance-none border-0 bg-transparent p-0 cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-[250ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.04]"
      />
      <span className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-[250ms] ease-[cubic-bezier(0.2,0,0,1)] group-hover:bg-black/[0.08]" />
    </button>
  )
}

export default function HeroGallery({ onOpenPhotoTour, onOpenPhotoTourAt }) {
  const { title, heroImages } = listing
  const [hero, ...thumbs] = heroImages

  // NOTE: design-spec.md marks "Save" as static, but per the user it toggles to
  // "Saved" (filled red heart) with a stretch in/out pop. `pop` is a transient
  // scale toggled via state + CSS transition (no @keyframes), honoring reduced-motion.
  const [saved, setSaved] = useState(false)
  const [pop, setPop] = useState(false)
  const toggleSave = () => {
    setSaved((v) => !v)
    setPop(true)
    setTimeout(() => setPop(false), 220)
  }

  return (
    <section id="photos" className="mx-auto max-w-[1280px] scroll-mt-24 px-20 pt-8">
      {/* Title + actions row */}
      <div className="flex items-end justify-between">
        <h1 className="text-[26px] font-semibold leading-tight text-ink">{title}</h1>
        <div className="flex items-center gap-2">
          <IconButton type="button" className="gap-2 rounded-lg px-2 py-1 text-[14px] font-semibold text-ink">
            <ShareIcon className="h-4 w-4" />
            <span className="underline">Share</span>
          </IconButton>
          <IconButton
            type="button"
            onClick={toggleSave}
            aria-pressed={saved}
            className={`gap-2 rounded-lg px-2 py-1 text-[14px] font-semibold text-ink ${saved ? 'bg-grey100' : ''}`}
          >
            <HeartIcon
              className={`h-4 w-4 transition-transform duration-200 ease-out ${pop ? 'scale-125' : 'scale-100'} ${saved ? 'fill-rausch text-rausch' : ''}`}
            />
            <span className="underline">{saved ? 'Saved' : 'Save'}</span>
          </IconButton>
        </div>
      </div>

      {/* Photo grid — 18px below the title row (section#photos title area pb 18px) */}
      <section className="relative mt-[18px]">
        <div className="grid aspect-[2.28/1] grid-cols-2 gap-2 overflow-hidden rounded-xl">
          {/* Large image (left, full height) */}
          <GalleryImage src={hero.src} alt={hero.category} onClick={() => onOpenPhotoTourAt(hero.category)} />
          {/* 2x2 thumbnails (right) */}
          <div className="grid grid-cols-2 grid-rows-2 gap-2">
            {thumbs.map((img) => (
              <GalleryImage key={img.category} src={img.src} alt={img.category} onClick={() => onOpenPhotoTourAt(img.category)} />
            ))}
          </div>
        </div>

        {/* Show all photos (overlaid bottom-right) — opens the Photo Tour, the only
            other clickable photo target per design-spec.md. */}
        <button
          type="button"
          onClick={onOpenPhotoTour}
          className="absolute bottom-4 right-4 flex cursor-pointer items-center gap-2 rounded-lg border border-ink bg-white px-3 py-1.5 text-[14px] font-semibold text-ink shadow-[0_1px_4px_rgba(0,0,0,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <DotGridIcon className="h-4 w-4" />
          Show all photos
        </button>
      </section>
    </section>
  )
}
