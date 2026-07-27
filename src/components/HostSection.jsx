import { listing, CO_HOSTS } from '../data/listing.js'
import { ShieldIcon } from './shared-svgs.jsx'

import hostAvatar from '../../images/avatars/host.jpeg'

export default function HostSection() {
  return (
    <section className="mx-auto max-w-[1280px] border-t border-line-soft px-20 py-12">
      <h2 className="mb-6 text-[22px] font-medium leading-[26px] text-ink">Meet your host</h2>

      <div className="grid grid-cols-[340px_1fr] gap-x-12">
        {/* Left column: host card + bio */}
        <div>
          {/* Host card — ref: grid 1fr 100px, border rgba(0,0,0,.08), radius 20px */}
          <div className="grid grid-cols-[1fr_100px] items-center rounded-[20px] border border-[rgba(0,0,0,0.08)] px-6 py-[30px] shadow-card">
            {/* Avatar + name column */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <img src={hostAvatar} alt="" aria-hidden="true" className="h-22 w-22 rounded-full object-cover" />
                <span className="absolute -bottom-0.5 -right-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-rausch text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" className="h-4 w-4" style={{ fill: 'currentColor' }}>
                    <path d="M16 1a15 15 0 1 1 0 30 15 15 0 0 1 0-30zm0 2a13 13 0 1 0 0 26 13 13 0 0 0 0-26zm7 7.59L24.41 12 13.5 22.91 7.59 17 9 15.59l4.5 4.5z" />
                  </svg>
                </span>
              </div>
              <div className="mt-3 text-center text-[26px] font-normal leading-tight text-ink">Mirashya Homes</div>
              <div className="mt-1 text-[13px] text-ink">Host</div>
            </div>

            {/* Stats column — ref _MgwXXd: padding-left 20px */}
            <div className="flex flex-col justify-center divide-y divide-line-soft border-l border-line-soft pl-5">
              <div className="py-[10px]">
                <div className="text-[22px] font-semibold text-ink">1,463</div>
                <div className="text-[12px] text-muted2">Reviews</div>
              </div>
              <div className="py-[10px]">
                <div className="text-[22px] font-semibold text-ink">4.68★</div>
                <div className="text-[12px] text-muted2">Rating</div>
              </div>
              <div className="py-[10px]">
                <div className="text-[22px] font-semibold text-ink">2</div>
                <div className="text-[12px] text-muted2">Years hosting</div>
              </div>
            </div>
          </div>

          {/* Bio items */}
          <div className="mt-[22px] space-y-4">
            <div className="flex items-center gap-4 text-[15px] text-ink">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6" style={{ fill: 'currentColor' }}>
                  <path d="M16 0c5.9 0 11 5.28 11 11 0 4.85-3.23 9.27-9.55 13.28l2.2 2.92a1.13 1.13 0 0 1-.9 1.8H17v3h-2v-3h-1.75a1.13 1.13 0 0 1-.9-1.8l2.14-2.86C8.2 20.92 5 16.46 5 11A11 11 0 0 1 16 0zm0 25.67L15 27h2zM16 2a9 9 0 0 0-9 9c0 4.6 2.72 8.43 8.3 11.5l.38.21.28.14.3-.19c5.62-3.53 8.48-7.24 8.72-11.12l.02-.27V11c0-4.64-4.21-9-9-9z" />
                </svg>
              </span>
              Born in the 80s
            </div>
            <div className="flex items-center gap-4 text-[15px] text-ink">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" className="h-6 w-6" style={{ fill: 'currentColor' }}>
                  <path d="m31.47 10.12-15-8a1 1 0 0 0-.94 0l-15 8a1 1 0 0 0 0 1.76L4 13.73V23a1 1 0 0 0 .52.88l11 6a1 1 0 0 0 .96 0l11-6A1 1 0 0 0 28 23v-9.27l2-1.06V23h2V11a1 1 0 0 0-.53-.88zM26 22.4l-10 5.45-10-5.45V14.8l9.53 5.08a1 1 0 0 0 .94 0L26 14.8v7.6zm-10-4.54L3.12 11 16 4.13 28.88 11 16 17.87z" />
                </svg>
              </span>
              Where I went to school: NICMAR GOA
            </div>
          </div>
        </div>

        {/* Right column: co-hosts + details */}
        <div>
          <h3 className="text-[18px] font-semibold text-ink">Co-Hosts</h3>
          <div className="mt-4 mb-[30px] grid grid-cols-3 gap-x-2 gap-y-4">
            {CO_HOSTS.map((cohost) => (
              <div key={cohost.name} className="flex items-center gap-3">
                {cohost.img ? (
                  <img src={cohost.img} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
                ) : (
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[14px] font-semibold"
                    style={{ background: cohost.bg, color: cohost.color }}
                  >
                    {cohost.initial}
                  </div>
                )}
                <span className="text-[15px] text-ink">{cohost.name}</span>
              </div>
            ))}
          </div>

          <h3 className="mb-4 text-[18px] font-semibold text-ink">Host details</h3>

          <div className="space-y-1 text-[15px] text-ink">
            <div>Response rate: 100%</div>
            <div>Responds within an hour</div>
          </div>

          <button
            type="button"
            className="mt-[18px] cursor-pointer rounded-lg bg-[#f2f2f2] px-6 py-[14px] text-[15px] font-semibold text-ink transition-colors duration-150 hover:bg-[#e2e2e2]"
          >
            Message host
          </button>

          <div className="mt-8 flex items-start gap-3 text-[13px] text-muted2">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center">
              <ShieldIcon className="h-6 w-6" />
            </span>
            <p>To help protect your payment, always use Airbnb to send money and communicate with hosts.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
