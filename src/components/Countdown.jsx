import { useEffect, useState } from 'react'

function getTimeLeft(targetDate) {
  const total = Math.max(0, targetDate.getTime() - Date.now())
  const seconds = Math.floor((total / 1000) % 60)
  const minutes = Math.floor((total / 1000 / 60) % 60)
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
  const days = Math.floor(total / (1000 * 60 * 60 * 24))
  return { total, days, hours, minutes, seconds }
}

export default function Countdown({ targetDateISO }) {
  const targetDate = new Date(targetDateISO)
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate))

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate))
    }, 1000)
    return () => clearInterval(interval)
  }, [targetDateISO])

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ]

  if (timeLeft.total <= 0) {
    return (
      <p className="font-display text-2xl italic text-accent">
        Today is the day! ✨
      </p>
    )
  }

  return (
    <div className="flex gap-5 sm:gap-8">
      {units.map((u) => (
        <div key={u.label} className="text-center">
          <div className="font-display text-4xl font-medium italic tabular-nums text-accent sm:text-5xl">
            {String(u.value).padStart(2, '0')}
          </div>
          <div className="mt-1 font-caps text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/70 sm:text-[11px]">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  )
}
