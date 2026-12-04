import { useState } from 'react'
import { assetUrl } from '@/shared/lib/assetUrl'
import { secondPicture } from '@/shared/lib/media'
import { Link } from 'react-router'
import { useCart } from '@/features/cart'
import { useDisplay } from '@/features/display'
import { useWishlist } from '@/features/wishlist'
import { useProductOptions } from '../useProductChoice'
import { Icon } from '@/shared/components/Icon'
import { formatPrice } from '@/shared/lib/format'
import type { Product } from '@/shared/types/api'

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const { show } = useDisplay()
  const options = useProductOptions()(product)
  // With colours or sizes the shopper has to choose first, on the product page.
  const needsChoice = options.colors.length > 0 || options.sizes.length > 0
  const [added, setAdded] = useState(false)
  const wished = has(product.id)
  const lowStock = show('card.stockBadge', product) && !product.isSoldOut && product.stockQuantity <= 5

  const quickAdd = () => {
    addItem(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className={product.isSoldOut ? 'product-card sold-out' : 'product-card'}>
      <div className="product-media">
        <Link to={`/products/${product.slug}`} className="media-link" aria-label={product.name}>
          {product.imageUrl && <img src={assetUrl(product.imageUrl)} alt="" loading="lazy" />}
          {show('card.hoverImage', product) && secondPicture(product.imageUrls) && <img className="hover-img" src={assetUrl(secondPicture(product.imageUrls))} alt="" loading="lazy" />}
        </Link>
        <div className="badges">
          {product.isSoldOut && <span className="badge badge-dark">Sold out</span>}
          {lowStock && <span className="badge badge-accent">Only {product.stockQuantity} left</span>}
        </div>
        {show('card.wishlist', product) && <button
          type="button"
          className={wished ? 'wish on' : 'wish'}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          onClick={() => toggle(product)}
        >
          <Icon name="heart" size={19} filled={wished} />
        </button>}
        {show('card.quickAdd', product) && !product.isSoldOut && needsChoice && (
          <Link to={`/products/${product.slug}`} className="btn btn-light btn-sm quick-add">Choose options</Link>
        )}
        {show('card.quickAdd', product) && !product.isSoldOut && !needsChoice && (
          <button type="button" className="btn btn-light btn-sm quick-add" onClick={quickAdd}>
            {added ? <><Icon name="check" size={16} /> Added</> : <><Icon name="plus" size={16} /> Add to cart</>}
          </button>
        )}
      </div>
      <div className="product-info">
        {show('card.category', product) && <span className="cat">{product.category.name}</span>}
        <Link to={`/products/${product.slug}`} className="name">{product.name}</Link>
        <span className="price">{formatPrice(product.price)}</span>
      </div>
    </article>
  )
}
