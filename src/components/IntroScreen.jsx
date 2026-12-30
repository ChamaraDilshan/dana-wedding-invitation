import { useEffect, useRef, useState } from 'react'
import { GoldDivider, MandalaTop, CallaSide } from './ThemeArt.jsx'
import { EVENT, COUPLE } from '../data/config.js'

// ---- Intro settings -------------------------------------------------------
// The video file is set per event in src/data/config.js (introVideo).
// Keep it short, muted and small (~720p, a few MB) so it starts fast on mobile.
const INTRO_POSTER = '' // optional still image shown until the video is ready
const BUTTON_LABEL = 'Open Invitation'
const FADE_MS = 700 // keep in sync with duration-700 below
// ---------------------------------------------------------------------------

function EnvelopeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  )
}

export default function IntroScreen({ onDone }) {
  const videoRef = useRef(null)
  const [leaving, setLeaving] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)

  // Stop the page behind from scrolling while the intro is up.
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  // Browsers only allow autoplay for muted video, and React doesn't always
  // apply the `muted` attribute, so set it on the element and start playback.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.play().catch(() => {})
  }, [])

  function handleOpen() {
    if (leaving) return
    setLeaving(true)
    setTimeout(onDone, FADE_MS)
  }

  return (
    <div
      role="dialog"
      aria-label="Wedding invitation welcome screen"
      className={`fixed inset-0 z-[300] overflow-hidden bg-paper transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {!videoFailed ? (
        <>
          <video
            ref={videoRef}
            src={EVENT.introVideo}
            poster={INTRO_POSTER || undefined}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={() => setVideoFailed(true)}
          />
          {/* soft shade so the button stays readable on any video */}
          <div
            className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/55 to-transparent"
            aria-hidden="true"
          />
        </>
      ) : (
        // Fallback if the video file is missing or can't play: the themed card look
        <div className="absolute inset-0 flex flex-col items-center">
          {EVENT.art === 'mandala' && (
            <MandalaTop className="-mt-1 w-full max-w-[560px]" />
          )}
          {EVENT.art === 'calla' && (
            <CallaSide className="absolute left-0 top-0 w-28 sm:w-40" />
          )}
          <div
            className={`flex flex-1 flex-col items-center justify-center px-8 pb-32 text-center ${
              EVENT.art === 'calla' ? 'pl-28 sm:pl-44' : ''
            }`}
          >
            <p className="font-script text-6xl leading-tight text-accent sm:text-7xl">
              {COUPLE.name1}
            </p>
            <p className="font-script text-3xl leading-none text-gold">&amp;</p>
            <p className="font-script text-6xl leading-tight text-accent sm:text-7xl">
              {COUPLE.name2}
            </p>
            <p className="mt-6 font-caps text-xs font-semibold uppercase tracking-[0.22em] text-ink sm:text-sm">
              {EVENT.label} Invitation
            </p>
          </div>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
        <GoldDivider className="w-40 sm:w-52" />

        <div className="relative">
          {/* gentle pulse ring to draw the eye to the button */}
          <span
            className="pulse-ring absolute inset-0 rounded-full border border-gold/80"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={handleOpen}
            className="relative flex touch-manipulation items-center gap-3 rounded-full border-2 border-gold bg-primary px-9 py-4 font-caps text-sm font-semibold uppercase tracking-wide-label text-paper shadow-xl transition hover:brightness-110 active:scale-95"
          >
            <EnvelopeIcon />
            {BUTTON_LABEL}
          </button>
        </div>
      </div>
    </div>
  )
}
