import { Link } from 'react-router'
import { formatPrice } from '@/shared/lib/format'
import type { Product } from '@/shared/types/api'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <Link to={`/products/${product.slug}`}>
        {product.imageUrl && <img src={product.imageUrl} alt={product.name} loading="lazy" />}
        <h3>{product.name}</h3>
      </Link>
      <p className="muted">{product.category.name}</p>
      <p className="price">{formatPrice(product.price)}</p>
    </article>
  )
}
