import { useRef } from 'react'
import { useDisplay } from '@/features/display'
import { Icon } from '@/shared/components/Icon'
import { ProductGridSkeleton } from '@/shared/components/Skeletons'
import type { Product } from '@/shared/types/api'
import { useProducts } from '../api/catalogApi'
import { ProductCard } from './ProductCard'

/** "You might also like": a row of products you can slide through, same-collection products first. */
export function RelatedCarousel({ product }: { product: Product }) {
  const { data, isLoading } = useProducts({ pageSize: 12 })
  const track = useRef<HTMLDivElement>(null)
  const { show } = useDisplay()

  const items = (data?.items ?? [])
    .filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.category.id === product.category.id) - Number(a.category.id === product.category.id))

  const slide = (direction: 1 | -1) => {
    const el = track.current
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: 'smooth' })
  }

  if (!show('pdp.related', product) || (!isLoading && items.length === 0)) return null

  return (
    <section className="carousel" aria-label="You might also like">
      <div className="section-head" style={{ marginBottom: '1.25rem' }}>
        <h2 className="h2" style={{ fontSize: 'clamp(1.3rem, 2.4vw, 1.9rem)' }}>You might also like</h2>
        <div className="row" style={{ gap: '0.4rem' }}>
          <button type="button" className="icon-btn bordered" aria-label="Previous products" onClick={() => slide(-1)}><Icon name="chevronLeft" size={20} /></button>
          <button type="button" className="icon-btn bordered" aria-label="Next products" onClick={() => slide(1)}><Icon name="chevronRight" size={20} /></button>
        </div>
      </div>
      {isLoading ? (
        <ProductGridSkeleton count={4} />
      ) : (
        <div className="carousel-track" ref={track} tabIndex={0} aria-label="Product list">
          {items.map((p) => <div key={p.id} className="carousel-item"><ProductCard product={p} /></div>)}
        </div>
      )}
    </section>
  )
}
