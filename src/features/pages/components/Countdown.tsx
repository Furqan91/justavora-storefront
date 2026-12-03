import { useEffect, useState } from 'react'

/** Counts down to a date. Shows nothing once the date has passed. */
export function Countdown({ to }: { to: string }) {
  const target = new Date(to).getTime()
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const left = Math.max(0, target - now)
  if (left === 0) return null

  const parts = [
    { label: 'Days', value: Math.floor(left / 86_400_000) },
    { label: 'Hours', value: Math.floor(left / 3_600_000) % 24 },
    { label: 'Minutes', value: Math.floor(left / 60_000) % 60 },
    { label: 'Seconds', value: Math.floor(left / 1000) % 60 },
  ]

  return (
    <div className="countdown" role="timer" aria-label="Time until launch">
      {parts.map((p) => (
        <div key={p.label} className="cd-cell">
          <strong>{String(p.value).padStart(2, '0')}</strong>
          <span>{p.label}</span>
        </div>
      ))}
    </div>
  )
}
