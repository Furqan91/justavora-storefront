import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { Icon } from '@/shared/components/Icon'
import { assetUrl } from '@/shared/lib/assetUrl'
import type { Category } from '@/shared/types/api'

/**
 * "Shop by categories": picture cards in one row. When there are more than fit on screen the row scrolls
 * (swipe, trackpad, or drag the line underneath).
 */
export function CategoryCarousel({ categories }: { categories: Category[] }) {
  const track = useRef<HTMLUListElement>(null)
  // How far the row is scrolled (0 to 1) and how much of it is visible (0 to 1; 1 means nothing to scroll).
  const [pos, setPos] = useState({ at: 0, visible: 1 })

  const measure = useCallback(() => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setPos({ at: max > 1 ? el.scrollLeft / max : 0, visible: max > 1 ? el.clientWidth / el.scrollWidth : 1 })
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el) return
    // Fires once straight away, and again whenever the row changes size.
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [measure, categories.length])

  const scrollTo = (at: number) => {
    const el = track.current
    if (el) el.scrollTo({ left: at * (el.scrollWidth - el.clientWidth) })
  }

  return (
    <>
      <ul ref={track} className="cats-track" style={{ '--n': categories.length } as CSSProperties} onScroll={measure}>
        {categories.map((c, i) => (
          <li key={c.id}>
            <Link to={`/shop?category=${c.slug}`} className="cat-card">
              <span className={`cat-photo tone-${i % 6}`}>
                {c.imageUrl && <img src={assetUrl(c.imageUrl)} alt="" loading="lazy" />}
                <span className="cat-go" aria-hidden="true"><Icon name="arrowUpRight" size={18} /></span>
              </span>
              <span className="cat-name">{c.name}</span>
              <span className="cat-count">{c.productCount ?? 0} product{c.productCount === 1 ? '' : 's'}</span>
            </Link>
          </li>
        ))}
      </ul>

      {pos.visible < 1 && (
        <input
          type="range"
          className="cats-bar"
          min={0}
          max={1000}
          value={Math.round(pos.at * 1000)}
          onChange={(e) => scrollTo(Number(e.target.value) / 1000)}
          aria-label="Scroll through categories"
          style={{ '--thumb': pos.visible } as CSSProperties}
        />
      )}
    </>
  )
}
