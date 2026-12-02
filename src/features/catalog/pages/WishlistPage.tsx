import { Link } from 'react-router'
import { useWishlist } from '@/features/wishlist'
import { Breadcrumbs } from '@/shared/components/Breadcrumbs'
import { Icon } from '@/shared/components/Icon'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { ProductCard } from '../components/ProductCard'

export function WishlistPage() {
  useDocumentTitle('Wishlist')
  const { items } = useWishlist()

  return (
    <div className="container">
      <div className="page-head">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />
        <h1>Your wishlist {items.length > 0 && <span className="muted">({items.length})</span>}</h1>
      </div>

      {items.length === 0 ? (
        <div className="empty">
          <div className="art"><Icon name="heart" size={32} /></div>
          <h2 className="h3">Nothing saved yet</h2>
          <p className="muted">Tap the heart on any product to keep it here for later.</p>
          <Link to="/shop" className="btn btn-primary">Discover products</Link>
        </div>
      ) : (
        <div className="grid-products">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </div>
  )
}
