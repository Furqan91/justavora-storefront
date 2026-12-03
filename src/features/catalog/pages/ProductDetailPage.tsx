import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useCart } from '@/features/cart'
import { useDisplay } from '@/features/display'
import { ApiError } from '@/shared/api/httpClient'
import { Icon } from '@/shared/components/Icon'
import { QueryState } from '@/shared/components/QueryState'
import { formatPrice } from '@/shared/lib/format'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import type { Product } from '@/shared/types/api'
import { useProduct } from '../api/catalogApi'
import { ProductBuyBox } from '../components/ProductBuyBox'
import { ProductGallery } from '../components/ProductGallery'
import { ProductTabs, type TabId } from '../components/ProductTabs'
import { RelatedCarousel } from '../components/RelatedCarousel'
import { useProductChoice } from '../useProductChoice'

export function ProductDetailPage() {
  const { slug = '' } = useParams()
  const { data: product, isLoading, error } = useProduct(slug)

  if (error instanceof ApiError && error.status === 404) {
    return (
      <div className="container">
        <div className="empty">
          <div className="art"><Icon name="search" size={30} /></div>
          <h1 className="h2">Product not found</h1>
          <p className="muted">It may have been removed or is no longer available.</p>
          <Link to="/shop" className="btn btn-primary">Back to products</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container pdp-wrap" style={{ paddingBottom: 24 }}>
      <QueryState isLoading={isLoading} error={error}>
        {product && <ProductView key={product.id} product={product} />}
      </QueryState>
    </div>
  )
}

function ProductView({ product }: { product: Product }) {
  useDocumentTitle(product.name)
  const { addItem } = useCart()
  const { show } = useDisplay()
  const choice = useProductChoice(product)
  const [tab, setTab] = useState<TabId>('description')
  const [added, setAdded] = useState(false)
  const tabsRef = useRef<HTMLDivElement>(null)

  const askQuestion = () => {
    setTab('questions')
    tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const quickAdd = () => {
    if (!choice.check()) {
      // Take the shopper to the choices they still have to make.
      document.querySelector('.pdp-info .opt-group')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    addItem(product, 1, choice.options)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1800)
  }

  return (
    <>
      <div className="pdp pdp-top">
        <ProductGallery product={product} />
        <ProductBuyBox product={product} choice={choice} onAsk={askQuestion} />
      </div>

      <div ref={tabsRef} style={{ scrollMarginTop: 'calc(var(--header-h) + 16px)' }}>
        <ProductTabs product={product} tab={tab} onTab={setTab} />
      </div>

      <RelatedCarousel product={product} />

      {show('pdp.stickyBar', product) && <div className="pdp-sticky-bar" role="region" aria-label="Quick purchase">
        <span className="price">{formatPrice(product.price)}</span>
        <button className="btn btn-primary" disabled={product.isSoldOut} onClick={quickAdd}>
          {product.isSoldOut ? 'Sold out' : added ? 'Added ✓' : 'Add to cart'}
        </button>
      </div>}
    </>
  )
}
