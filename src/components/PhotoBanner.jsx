import { EVENT } from '../data/config.js'

// Wide full-bleed photo with a short line over it, shown above the RSVP form.
export default function PhotoBanner() {
  return (
    <div className="relative h-[55svh] w-full overflow-hidden sm:h-[60svh]">
      <img
        src={EVENT.photos.banner}
        alt=""
        className="h-full w-full object-cover object-[center_30%]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 px-6 pb-10 text-center text-white sm:pb-14">
        <p className="font-script text-4xl leading-tight drop-shadow sm:text-6xl">
          We can&rsquo;t wait to celebrate with you
        </p>
        <p className="mt-3 font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 sm:text-xs">
          {EVENT.venue.name} &middot; {EVENT.venue.area}
        </p>
      </div>
    </div>
  )
}
