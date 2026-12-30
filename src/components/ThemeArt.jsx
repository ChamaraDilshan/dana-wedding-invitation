// Artwork taken from the two printed cards (see /public/art).
// The cards have white backgrounds, so `mix-blend-multiply` lets the pictures
// sit seamlessly on the site's paper colour.

export function MandalaTop({ className = '', fadeTopOnMobile = false }) {
  return (
    <img
      src="/art/mandala.jpg"
      alt=""
      aria-hidden="true"
      draggable="false"
      className={`pointer-events-none select-none mix-blend-multiply ${
        fadeTopOnMobile ? 'mandala-fade' : ''
      } ${className}`}
    />
  )
}

// Burgundy calla lilies down the left edge, fading out at the bottom.
export function CallaSide({ className = '' }) {
  const fade = 'linear-gradient(to bottom, #000 72%, transparent 100%)'
  return (
    <img
      src="/art/calla.jpg"
      alt=""
      aria-hidden="true"
      draggable="false"
      style={{ WebkitMaskImage: fade, maskImage: fade }}
      className={`pointer-events-none select-none mix-blend-multiply ${className}`}
    />
  )
}

// Kandyan dancers, drummers and elephants (the border at the bottom of the wedding card).
export function KandyanStrip({ className = '' }) {
  return (
    <img
      src="/art/kandyan-strip.jpg"
      alt=""
      aria-hidden="true"
      draggable="false"
      className={`pointer-events-none select-none mix-blend-multiply ${className}`}
    />
  )
}

// Thin gold rule with a diamond in the middle.
export function GoldDivider({ className = '' }) {
  return (
    <svg
      viewBox="0 0 240 24"
      className={`text-gold ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
    >
      <path d="M4 12h92M144 12h92" />
      <path d="M120 4l8 8-8 8-8-8z" fill="currentColor" fillOpacity="0.2" />
      <circle cx="100" cy="12" r="1.8" fill="currentColor" />
      <circle cx="140" cy="12" r="1.8" fill="currentColor" />
    </svg>
  )
}
