import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Icon, type IconName } from '@/shared/components/Icon'

export interface TrustItem {
  icon: string
  color: string
  title: string
  text: string
}

const ICONS = ['truck', 'refresh', 'shield', 'headset', 'check', 'star', 'heart', 'mail']

/** The reassurance cards. They slide up one after another when scrolled into view. */
export function TrustStrip({ items, still = false }: { items: TrustItem[]; still?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  // No IntersectionObserver (very old browser), or the admin preview: show the cards straight away.
  const [shown, setShown] = useState(() => still || typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  if (items.length === 0) return null

  return (
    <section className="trust-section container" aria-label="Why shop with us">
      <div ref={ref} className={shown ? 'trust in' : 'trust'}>
        {items.map((t, i) => {
          const icon = (ICONS.includes(t.icon) ? t.icon : 'check') as IconName
          return (
            <article key={i} className="trust-card" data-icon={icon} data-tone={t.color} style={{ '--i': i } as CSSProperties}>
              <span className="trust-ico"><Icon name={icon} size={24} /></span>
              <div className="trust-text">
                <strong>{t.title}</strong>
                <span>{t.text}</span>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
