import { useEffect, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import HeroGallery from './components/HeroGallery.jsx'
import SubNav from './components/SubNav.jsx'
import ListingBody from './components/ListingBody.jsx'
import PhotoTour from './components/PhotoTour.jsx'
import Lightbox from './components/Lightbox.jsx'
import AmenitiesModal from './components/AmenitiesModal.jsx'
import ReviewsSection from './components/ReviewsSection.jsx'
import LocationSection from './components/LocationSection.jsx'
import HostSection from './components/HostSection.jsx'
import ThingsToKnow from './components/ThingsToKnow.jsx'
import MoreStays from './components/MoreStays.jsx'

/*
  Listing Page. Header + hero + sticky sub-nav + body (overview, guest-favourite
  badge, host, highlights, description, "Where you'll sleep", reserve sidebar) +
  Photo Tour / Lightbox overlays.
  Still to come: amenities, reviews, location, footer (no reference screenshot for
  these yet — see CLAUDE.md's "don't invent layout" rule).

  The sub-nav is hidden until the user scrolls past the hero grid (spec behavior):
  a zero-height sentinel sits right after the hero; once it reaches the header line
  (88px), we reveal the fixed sub-nav.

  Overlay state lives here since both the hero grid (opens Photo Tour) and the
  Photo Tour (opens Lightbox at a specific photo) need to share it. `lightboxIndex`
  is null when closed, otherwise the photo's position in the flattened 43-photo list.
*/
export default function App() {
  const [showSubNav, setShowSubNav] = useState(false)
  const sentinelRef = useRef(null)

  const [photoTourOpen, setPhotoTourOpen] = useState(false)
  const [photoTourCategory, setPhotoTourCategory] = useState(null)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [amenitiesOpen, setAmenitiesOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('photos')

  useEffect(() => {
    const onScroll = () => {
      const el = sentinelRef.current
      if (el) setShowSubNav(el.getBoundingClientRect().top <= 88)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: mark the sub-nav tab for whichever section is currently near the top.
  useEffect(() => {
    const ids = ['photos', 'amenities', 'reviews', 'location']
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-96px 0px -55% 0px', threshold: 0 },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // Prevent background scroll while either overlay is open.
  useEffect(() => {
    const overlayOpen = photoTourOpen || lightboxIndex !== null || amenitiesOpen
    document.body.style.overflow = overlayOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [photoTourOpen, lightboxIndex, amenitiesOpen])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:border focus:border-line focus:bg-white focus:px-4 focus:py-2 focus:text-[14px] focus:font-semibold focus:text-ink focus:shadow-card focus:outline-2 focus:outline-offset-2 focus:outline-ink"
      >
        Skip to content
      </a>
      <Header />
      <SubNav show={showSubNav} active={activeSection} />
      <main id="main">
        <HeroGallery
          onOpenPhotoTour={() => { setPhotoTourCategory(null); setPhotoTourOpen(true) }}
          onOpenPhotoTourAt={(category) => { setPhotoTourCategory(category); setPhotoTourOpen(true) }}
        />
        <div ref={sentinelRef} aria-hidden="true" />
        <ListingBody onOpenAmenities={() => setAmenitiesOpen(true)} />
        <ReviewsSection />
        <LocationSection />
        <HostSection />
        <ThingsToKnow />
        <MoreStays />
      </main>

      <PhotoTour
        isOpen={photoTourOpen}
        onClose={() => setPhotoTourOpen(false)}
        onOpenLightbox={(index) => setLightboxIndex(index)}
        initialCategory={photoTourCategory}
      />
      <Lightbox
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(index) => setLightboxIndex(index)}
        onBackToGrid={() => setLightboxIndex(null)}
      />
      <AmenitiesModal isOpen={amenitiesOpen} onClose={() => setAmenitiesOpen(false)} />
    </>
  )
}
