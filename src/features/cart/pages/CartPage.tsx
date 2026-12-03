import { Link } from 'react-router'
import { assetUrl } from '@/shared/lib/assetUrl'
import { Breadcrumbs } from '@/shared/components/Breadcrumbs'
import { Icon } from '@/shared/components/Icon'
import { QuantityInput } from '@/shared/components/QuantityInput'
import { useDeliveryInfo } from '@/shared/api/delivery'
import { formatPrice } from '@/shared/lib/format'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { optionText } from '@/shared/lib/options'
import { lineKey } from '../cartContext'
import { useCart } from '../useCart'

export function CartPage() {
  useDocumentTitle('Your cart')
  const { items, subtotal, updateQuantity, removeItem } = useCart()
  const rates = useDeliveryInfo().data

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty">
          <div className="art"><Icon name="bag" size={32} /></div>
          <h1 className="h2">Your cart is empty</h1>
          <p className="muted">Looks like you haven't added anything yet.</p>
          <Link to="/shop" className="btn btn-primary">Start shopping <Icon name="arrowRight" size={18} /></Link>
        </div>
      </div>
    )
  }

  const freeOver = rates?.freeOver ?? null
  const remaining = freeOver === null ? 0 : Math.max(0, freeOver - subtotal)
  const progress = freeOver === null ? 0 : Math.min(100, (subtotal / freeOver) * 100)
  const isFree = freeOver !== null && remaining === 0

  return (
    <div className="container">
      <div className="page-head">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />
        <h1>Your cart <span className="muted">({items.length})</span></h1>
      </div>

      <div className="cart-layout">
        <ul className="cart-list">
          {items.map((item) => (
            <li key={lineKey(item)} className="cart-row">
              <Link to={`/products/${item.slug}`} className="thumb">
                {item.imageUrl && <img src={assetUrl(item.imageUrl)} alt="" />}
              </Link>
              <div className="meta">
                <Link to={`/products/${item.slug}`}>{item.name}</Link>
                {(item.color || item.size) && <span className="small">{optionText(item)}</span>}
                <span className="muted small">{formatPrice(item.price)} each</span>
                <QuantityInput
                  small
                  value={item.quantity}
                  max={item.stock ?? 99}
                  label={`Quantity of ${item.name}`}
                  onChange={(q) => updateQuantity(lineKey(item), q)}
                />
                {item.stock !== undefined && item.quantity >= item.stock && (
                  <span className="small muted">Maximum available</span>
                )}
              </div>
              <div className="line-total">
                <span className="price">{formatPrice(item.price * item.quantity)}</span>
                <button className="remove-btn" onClick={() => removeItem(lineKey(item))}>
                  <Icon name="trash" size={15} /> Remove
                </button>
              </div>
            </li>
          ))}
        </ul>

        <aside className="panel summary" aria-label="Order summary">
          <h2 className="h3">Order summary</h2>
          {freeOver !== null && <div className="free-ship">
            {remaining > 0 ? (
              <span>Add <strong>{formatPrice(remaining)}</strong> more for free delivery</span>
            ) : (
              <span><strong>You've unlocked free delivery</strong></span>
            )}
            <div className="progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
          </div>}
          <hr className="divider" style={{ margin: 0 }} />
          <div className="summary-row"><span>Subtotal</span><span className="price">{formatPrice(subtotal)}</span></div>
          <div className="summary-row"><span>Delivery</span><span className="price">{isFree ? 'Free' : rates ? `From ${formatPrice(Math.min(rates.karachiCharge, rates.otherCharge))}` : 'At checkout'}</span></div>
          <hr className="divider" style={{ margin: 0 }} />
          <div className="summary-row summary-total"><span>{isFree ? 'Total' : 'Total before delivery'}</span><span>{formatPrice(subtotal)}</span></div>
          <Link to="/checkout" className="btn btn-primary btn-block">Checkout <Icon name="arrowRight" size={18} /></Link>
          <Link to="/shop" className="btn btn-soft btn-block">Continue shopping</Link>
          <p className="small muted row" style={{ justifyContent: 'center' }}><Icon name="lock" size={14} /> Secure checkout</p>
        </aside>
      </div>
    </div>
  )
}
