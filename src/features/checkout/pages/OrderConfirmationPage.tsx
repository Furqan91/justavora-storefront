import { Link, Navigate, useLocation } from 'react-router'
import { assetUrl } from '@/shared/lib/assetUrl'
import { Icon } from '@/shared/components/Icon'
import { formatPrice } from '@/shared/lib/format'
import { optionText } from '@/shared/lib/options'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import type { PlacedOrder } from '../types'

export function OrderConfirmationPage() {
  useDocumentTitle('Order confirmed')
  const order = useLocation().state as PlacedOrder | null
  if (!order) return <Navigate to="/" replace />

  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <div className="empty" style={{ paddingBottom: 24 }}>
        <div className="success-mark"><Icon name="check" size={40} /></div>
        <p className="eyebrow">Order {order.orderNumber}</p>
        <h1>Thank you, {order.customerName.split(' ')[0] || 'friend'}!</h1>
        <p className="lead">Your order is saved. We'll contact you on <strong>{order.phone}</strong> or <strong>{order.email}</strong> to confirm it, and let you know as soon as it ships.</p>
      </div>

      <div className="panel stack stack-md">
        <h2 className="h3">Order details</h2>
        <ul style={{ display: 'grid', gap: '1rem' }}>
          {order.items.map((i) => (
            <li key={`${i.productId}-${i.color}-${i.size}`} className="mini-item">
              <div className="thumb">{i.imageUrl && <img src={assetUrl(i.imageUrl)} alt="" />}<b>{i.quantity}</b></div>
              <span>{i.name}{(i.color || i.size) && <small className="muted mini-options">{optionText(i)}</small>}</span>
              <span className="price">{formatPrice(i.lineTotal)}</span>
            </li>
          ))}
        </ul>
        <hr className="divider" style={{ margin: 0 }} />
        <div className="summary-row"><span>Subtotal</span><span className="price">{formatPrice(order.subtotal)}</span></div>
        <div className="summary-row"><span>Delivery</span><span className="price">{order.shippingCost === 0 ? 'Free' : formatPrice(order.shippingCost)}</span></div>
        {order.discounts.map((d) => <div key={`${d.name}-${d.code}`} className="summary-row offer-line"><span>{d.name}</span><span className="price">−{formatPrice(d.amount)}</span></div>)}
        <div className="summary-row summary-total"><span>Total</span><span>{formatPrice(order.total)}</span></div>
        <hr className="divider" style={{ margin: 0 }} />
        <div className="field-row">
          <div><p className="label">Delivering to</p><p>{order.customerName}<br />{order.fullAddress}<br />{order.phone}</p></div>
          <div><p className="label">Payment</p><p>{order.paymentMethod === 'cod' ? 'Cash on delivery' : <>{order.paymentMethod === 'jazzcash' ? 'JazzCash' : order.paymentMethod === 'easypaisa' ? 'Easypaisa' : 'Bank transfer'}<br />Transaction ID: {order.paymentReference}<br /><span className="small muted">We check the payment before sending your order.</span></>}</p></div>
        </div>
      </div>

      <div className="row row-wrap" style={{ justifyContent: 'center', marginTop: '2rem' }}>
        <Link to="/shop" className="btn btn-primary">Continue shopping</Link>
        <Link to="/" className="btn btn-soft">Back to home</Link>
      </div>
    </div>
  )
}
