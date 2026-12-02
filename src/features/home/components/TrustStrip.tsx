import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Icon } from '@/shared/components/Icon'
import { trustItems } from '@/shared/content/site'

/** The four reassurance cards under the hero. They slide up one after another when scrolled into view. */
export function TrustStrip() {
  const ref = useRef<HTMLDivElement>(null)
  // No IntersectionObserver (very old browser): show the cards straight away.
  const [shown, setShown] = useState(() => typeof IntersectionObserver === 'undefined')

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

  return (
    <section className="trust-section container" aria-label="Why shop with us">
      <div ref={ref} className={shown ? 'trust in' : 'trust'}>
        {trustItems.map((t, i) => (
          <article key={t.title} className="trust-card" data-icon={t.icon} style={{ '--i': i } as CSSProperties}>
            <span className="trust-ico"><Icon name={t.icon} size={24} /></span>
            <div className="trust-text">
              <strong>{t.title}</strong>
              <span>{t.text}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
