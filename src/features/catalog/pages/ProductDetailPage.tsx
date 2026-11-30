import { useParams } from 'react-router'
import { QueryState } from '@/shared/components/QueryState'
import { formatPrice } from '@/shared/lib/format'
import { useCart } from '@/features/cart'
import { useProduct } from '../api/catalogApi'

export function ProductDetailPage() {
  const { slug = '' } = useParams()
  const { data: product, isLoading, error } = useProduct(slug)
  const { addItem } = useCart()

  return (
    <QueryState isLoading={isLoading} error={error}>
      {product && (
        <article className="detail">
          {product.imageUrl && <img src={product.imageUrl} alt={product.name} />}
          <div>
            <p className="muted">{product.category.name}</p>
            <h1>{product.name}</h1>
            <p className="price">{formatPrice(product.price)}</p>
            <p>{product.description}</p>
            <button disabled={product.stockQuantity === 0} onClick={() => addItem(product)}>
              {product.stockQuantity === 0 ? 'Out of stock' : 'Add to cart'}
            </button>
          </div>
        </article>
      )}
    </QueryState>
  )
}
