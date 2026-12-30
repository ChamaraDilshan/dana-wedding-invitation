import { useEffect, useRef, useState } from 'react'
import { EVENT } from './data/config.js'
import Hero from './components/Hero.jsx'
import FamiliesSection from './components/FamiliesSection.jsx'
import Agenda from './components/Agenda.jsx'
import LocationMap from './components/LocationMap.jsx'
import PhotoBanner from './components/PhotoBanner.jsx'
import RSVPForm from './components/RSVPForm.jsx'
import GreetingsLoop from './components/GreetingsLoop.jsx'
import MusicToggle from './components/MusicToggle.jsx'
import IntroScreen from './components/IntroScreen.jsx'
import { KandyanStrip, GoldDivider } from './components/ThemeArt.jsx'

const sectionTitle = 'mb-8 text-center font-script text-5xl text-accent sm:text-6xl'

export default function App() {
  const rsvpRef = useRef(null)
  const mainRef = useRef(null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [introDone, setIntroDone] = useState(false)

  // While the intro video is showing, keep the invitation underneath loading
  // but out of reach of keyboard / screen-reader focus.
  useEffect(() => {
    if (mainRef.current) mainRef.current.inert = !introDone
  }, [introDone])

  return (
    <>
      {!introDone && (
        <IntroScreen
          onDone={() => {
            setIntroDone(true)
            window.scrollTo(0, 0)
          }}
        />
      )}

      {/* Outside <main> so it stays clickable while the intro is showing */}
      <MusicToggle />

      <main ref={mainRef} className="bg-paper">
        <Hero
          onRSVPClick={() => rsvpRef.current?.scrollIntoView({ behavior: 'smooth' })}
        />

        <section className="px-6 py-20 sm:py-28">
          <FamiliesSection />
        </section>

        <section className="bg-primary/[0.04] px-6 py-20 sm:py-28">
          <Agenda />
        </section>

        <section className="px-6 py-20 sm:py-28">
          <h2 className={sectionTitle}>Location</h2>
          <LocationMap />
        </section>

        <PhotoBanner />

        <section ref={rsvpRef} className="px-6 py-20 sm:py-28">
          <h2 className={sectionTitle}>Kindly Reply</h2>
          <RSVPForm onSubmitted={() => setRefreshKey((k) => k + 1)} />
        </section>

        <section className="bg-primary/[0.04] px-0 py-20 sm:py-28">
          <h2 className={sectionTitle}>Messages for us</h2>
          <GreetingsLoop refreshKey={refreshKey} />
        </section>

        <footer className="flex flex-col items-center gap-6 px-4 pb-10 pt-14 text-center">
          <GoldDivider className="w-44" />
          <p className="font-caps text-xs font-semibold uppercase tracking-[0.2em] text-ink/70">
            {EVENT.closing}
          </p>
          {EVENT.art === 'mandala' && (
            <KandyanStrip className="mt-4 w-full max-w-5xl" />
          )}
        </footer>
      </main>
    </>
  )
}
