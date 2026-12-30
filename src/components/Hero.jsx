import Countdown from './Countdown.jsx'
import { MandalaTop, CallaSide } from './ThemeArt.jsx'
import { EVENT, COUPLE } from '../data/config.js'

function ordinal(n) {
  const v = n % 100
  if (v >= 11 && v <= 13) return 'th'
  return ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th'
}

// Always show the date as it is in Sri Lanka, whatever the viewer's timezone.
function dateParts(iso) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Colombo',
  }).formatToParts(new Date(iso))
  const get = (type) => parts.find((p) => p.type === type)?.value ?? ''
  return {
    weekday: get('weekday'),
    day: Number(get('day')),
    month: get('month'),
    year: get('year'),
  }
}

const caps = 'font-caps font-semibold uppercase'

export default function Hero({ onRSVPClick }) {
  const { weekday, day, month, year } = dateParts(EVENT.countdownISO)
  const hasCalla = EVENT.art === 'calla'
  const hasMandala = EVENT.art === 'mandala'

  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden md:flex-row">
      {/* Photo: left half on desktop, landing image across the top on mobile */}
      <div className="relative h-[72svh] w-full md:h-auto md:w-1/2">
        <img
          src={COUPLE.photo}
          alt={`${COUPLE.name1} and ${COUPLE.name2}`}
          className="h-full w-full object-cover object-[center_30%] md:object-center"
        />
        {/* mobile only: fade the photo into the invitation panel below */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-paper to-transparent md:hidden"
          aria-hidden="true"
        />
      </div>

      {/* Invitation panel */}
      <div className="relative flex w-full flex-col items-center bg-paper md:w-1/2">
        {hasMandala && <MandalaTop fadeTopOnMobile className="-mt-1 w-full max-w-[460px] md:max-w-[380px]" />}
        {hasCalla && (
          <CallaSide className="absolute left-0 top-0 w-24 sm:w-32 md:w-36" />
        )}

        <div
          className={`relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-6 py-10 text-center md:gap-5 md:py-8 ${
            hasCalla ? 'pl-[5.75rem] sm:pl-32 md:pl-40' : ''
          }`}
        >
          <div>
            <h1 className="font-script text-6xl leading-tight text-accent sm:text-7xl md:text-6xl lg:text-7xl">
              {COUPLE.name1}
            </h1>
            <p className="font-script text-3xl leading-none text-gold">&amp;</p>
            <h1 className="font-script text-6xl leading-tight text-accent sm:text-7xl md:text-6xl lg:text-7xl">
              {COUPLE.name2}
            </h1>
          </div>

          <p className={`${caps} max-w-xs text-balance text-xs leading-relaxed tracking-[0.1em] text-ink sm:max-w-md sm:text-sm sm:tracking-[0.12em]`}>
            {EVENT.inviteLines.join(' ')}
          </p>

          {/* Date, styled like each printed card */}
          {EVENT.dateStyle === 'stacked' ? (
            <div className="flex flex-col items-center gap-2">
              <p className={`${caps} text-2xl tracking-[0.08em] text-ink sm:text-3xl`}>{month}</p>
              <div className="flex items-center gap-3">
                <span className={`${caps} border-y border-ink/30 py-1 text-sm tracking-[0.06em] text-ink sm:text-lg`}>
                  {weekday}
                </span>
                <span className="font-caps text-5xl font-bold text-accent sm:text-6xl">
                  {String(day).padStart(2, '0')}
                </span>
                <span className={`${caps} border-y border-ink/30 py-1 text-sm tracking-[0.06em] text-ink sm:text-lg`}>
                  {year}
                </span>
              </div>
            </div>
          ) : (
            <p className={`${caps} text-lg tracking-[0.06em] text-ink sm:text-2xl`}>
              {weekday} {day}
              <sup className="text-[0.55em]">{ordinal(day)}</sup> {month} {year}
            </p>
          )}

          <div className="flex flex-col items-center gap-1">
            <p className={`${caps} text-[11px] tracking-[0.2em] text-ink/80`}>At</p>
            <p className={`${caps} text-xl tracking-[0.06em] text-accent sm:text-3xl`}>
              {EVENT.venue.name}
            </p>
            <p className={`${caps} text-[11px] tracking-[0.15em] text-ink sm:text-xs`}>
              {EVENT.venue.area}
            </p>
            <p className={`${caps} mt-3 text-xs tracking-[0.06em] text-ink sm:text-sm`}>
              {EVENT.timeLine}
            </p>
            {EVENT.timeNote && (
              <p className={`${caps} text-[11px] tracking-[0.06em] text-ink/80`}>
                ({EVENT.timeNote})
              </p>
            )}
          </div>

          <div className="mt-2 flex flex-col items-center gap-5">
            <p className={`${caps} text-xs tracking-wide-label text-primary`}>Save the Date</p>
            <Countdown targetDateISO={EVENT.countdownISO} />
          </div>

          <button
            onClick={onRSVPClick}
            className={`${caps} mt-1 rounded-full bg-primary px-9 py-3 text-xs tracking-wide-label text-paper shadow-sm transition hover:brightness-110`}
          >
            RSVP
          </button>
        </div>
      </div>
    </section>
  )
}
