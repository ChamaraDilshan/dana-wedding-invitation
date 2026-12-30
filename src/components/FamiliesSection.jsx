import { EVENT, COUPLE } from '../data/config.js'
import { GoldDivider } from './ThemeArt.jsx'

// Replaces the old gallery + single bride/groom photos: one framed couple
// portrait, then each side's family line, as written on the printed card.
export default function FamiliesSection() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-8 text-center">
      <p className="font-caps text-xs font-semibold uppercase leading-relaxed tracking-[0.2em] text-ink sm:text-sm">
        Together with our
        <br />
        loving families
      </p>

      <div className="w-60 border border-gold bg-white/70 p-2 shadow-sm sm:w-72">
        <div className="aspect-[4/5] w-full border border-gold/50">
          <img
            src={EVENT.photos.family}
            alt={`${COUPLE.name1} and ${COUPLE.name2}`}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>

      <GoldDivider className="w-44" />

      <div className="grid w-full gap-10 sm:grid-cols-2">
        {EVENT.families.map((f) => (
          <div key={f.who}>
            <p className="font-script text-5xl leading-tight text-accent">{f.who}</p>
            <p className="mt-2 font-caps text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/80">
              {f.line}
            </p>
            <p className="mt-1 font-caps text-sm font-semibold uppercase tracking-[0.06em] text-ink">
              {f.parents}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
