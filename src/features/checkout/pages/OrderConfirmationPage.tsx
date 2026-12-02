import { Link, Navigate, useLocation } from 'react-router'
import { assetUrl } from '@/shared/lib/assetUrl'
import { Icon } from '@/shared/components/Icon'
import { formatPrice } from '@/shared/lib/format'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import type { OrderSummary } from '../types'

export function OrderConfirmationPage() {
  useDocumentTitle('Order confirmed')
  const order = useLocation().state as OrderSummary | null
  if (!order) return <Navigate to="/" replace />

  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <div className="empty" style={{ paddingBottom: 24 }}>
        <div className="success-mark"><Icon name="check" size={40} /></div>
        <p className="eyebrow">Order {order.orderNumber}</p>
        <h1>Thank you, {order.name.split(' ')[0] || 'friend'}!</h1>
        <p className="lead">We've emailed a confirmation to <strong>{order.email}</strong>. We'll let you know as soon as it ships.</p>
      </div>

      <div className="panel stack stack-md">
        <h2 className="h3">Order details</h2>
        <ul style={{ display: 'grid', gap: '1rem' }}>
          {order.items.map((i) => (
            <li key={i.productId} className="mini-item">
              <div className="thumb">{i.imageUrl && <img src={assetUrl(i.imageUrl)} alt="" />}<b>{i.quantity}</b></div>
              <span>{i.name}</span>
              <span className="price">{formatPrice(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <hr className="divider" style={{ margin: 0 }} />
        <div className="summary-row"><span>Subtotal</span><span className="price">{formatPrice(order.subtotal)}</span></div>
        <div className="summary-row"><span>Delivery ({order.delivery})</span><span className="price">{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</span></div>
        <div className="summary-row summary-total"><span>Total</span><span>{formatPrice(order.total)}</span></div>
        <hr className="divider" style={{ margin: 0 }} />
        <div className="field-row">
          <div><p className="label">Delivering to</p><p>{order.name}<br />{order.address}</p></div>
          <div><p className="label">Payment</p><p>{order.payment === 'cod' ? 'Cash on delivery' : 'Online payment'}</p></div>
        </div>
      </div>

      <p className="notice" style={{ marginTop: '1.25rem' }}><Icon name="info" size={18} /> Design preview: this order was not saved.</p>
      <div className="row row-wrap" style={{ justifyContent: 'center', marginTop: '2rem' }}>
        <Link to="/shop" className="btn btn-primary">Continue shopping</Link>
        <Link to="/" className="btn btn-soft">Back to home</Link>
      </div>
    </div>
  )
}
