import { useState, type CSSProperties } from 'react'
import { useDisplay } from '@/features/display'
import { Icon } from '@/shared/components/Icon'
import { Media } from '@/shared/components/Media'
import { isVideo } from '@/shared/lib/media'
import type { Product } from '@/shared/types/api'
import { PREVIEW, previewDiscountPercent, previewViews } from '../productPreview'

interface View {
  label: string
  src: string
  scale: number
  origin: string
}

/** The pictures to show: the product's real pictures, or (design preview) close-ups of its one picture. */
function viewsFor(product: Product): View[] {
  const images = product.imageUrls?.length ? product.imageUrls : product.imageUrl ? [product.imageUrl] : []
  if (images.length > 1) {
    return images.map((src, i) => ({ label: `${isVideo(src) ? 'Video' : 'Picture'} ${i + 1}`, src, scale: 1, origin: '50% 50%' }))
  }
  if (images.length === 1 && PREVIEW) return previewViews.map((v) => ({ ...v, src: images[0] }))
  return images.map((src) => ({ label: 'Product picture', src, scale: 1, origin: '50% 50%' }))
}

/** A square main picture with a row of thumbnails underneath. */
export function ProductGallery({ product }: { product: Product }) {
  const views = viewsFor(product)
  const { show } = useDisplay()
  const [active, setActive] = useState(0)
  const view = views[active]
  const zoom = (v: View): CSSProperties => ({ transform: `scale(${v.scale})`, transformOrigin: v.origin })

  return (
    <div className="pdp-gallery">
      <div className="pdp-main">
        {view && <Media src={view.src} alt={`${product.name}, ${view.label.toLowerCase()}`} style={zoom(view)} mode="player" eager />}
        <div className="badges">
          {product.isSoldOut && <span className="badge badge-dark">Sold out</span>}
          {PREVIEW && show('pdp.salePrice', product) && !product.isSoldOut && <span className="badge badge-sale">-{previewDiscountPercent}%</span>}
        </div>
      </div>

      {views.length > 1 && show('pdp.thumbnails', product) && (
        <div className="pdp-thumbs" role="group" aria-label="Product pictures">
          {views.map((v, i) => (
            <button key={`${v.src}-${i}`} type="button" className="pdp-thumb" aria-pressed={i === active} aria-label={v.label} onClick={() => setActive(i)}>
              <Media src={v.src} style={zoom(v)} mode="still" />
              {isVideo(v.src) && <span className="thumb-play" aria-hidden="true"><Icon name="play" size={14} /></span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
