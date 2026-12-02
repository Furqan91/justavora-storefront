import { useState, type FormEvent } from 'react'
import { assetUrl } from '@/shared/lib/assetUrl'
import { Link, useNavigate } from 'react-router'
import { useCart } from '@/features/cart'
import { Breadcrumbs } from '@/shared/components/Breadcrumbs'
import { Icon } from '@/shared/components/Icon'
import { formatPrice } from '@/shared/lib/format'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import type { OrderSummary } from '../types'

const EXPRESS_FEE = 9.99

export function CheckoutPage() {
  useDocumentTitle('Checkout')
  const navigate = useNavigate()
  const { items, subtotal, shipping, clear } = useCart()
  const [delivery, setDelivery] = useState<OrderSummary['delivery']>('standard')
  const [payment, setPayment] = useState<OrderSummary['payment']>('card')

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty">
          <div className="art"><Icon name="bag" size={32} /></div>
          <h1 className="h2">Nothing to check out</h1>
          <p className="muted">Your cart is empty.</p>
          <Link to="/shop" className="btn btn-primary">Browse products</Link>
        </div>
      </div>
    )
  }

  const deliveryCost = shipping + (delivery === 'express' ? EXPRESS_FEE : 0)
  const total = subtotal + deliveryCost

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const text = (k: string) => String(f.get(k) ?? '').trim()
    const order: OrderSummary = {
      orderNumber: `JA-${Math.floor(100000 + Math.random() * 900000)}`,
      email: text('email'),
      name: `${text('firstName')} ${text('lastName')}`.trim(),
      address: [text('address'), text('city'), text('postcode'), text('country')].filter(Boolean).join(', '),
      delivery,
      payment,
      subtotal,
      shipping: deliveryCost,
      total,
      items: items.map((i) => ({ productId: i.productId, name: i.name, quantity: i.quantity, price: i.price, imageUrl: i.imageUrl })),
    }
    clear()
    navigate('/order-confirmation', { state: order, replace: true })
  }

  return (
    <div className="container">
      <div className="page-head">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
        <h1>Checkout</h1>
        <div className="notice" role="note">
          <Icon name="info" size={18} />
          <span>Design preview: orders and payments aren't connected yet, so nothing is saved or charged.</span>
        </div>
      </div>

      <form className="cart-layout" onSubmit={submit}>
        <div>
          <section className="checkout-section" aria-labelledby="contact-h">
            <h2 className="h3" id="contact-h">Contact</h2>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" className="input" autoComplete="email" required placeholder="you@example.com" />
            </div>
            <label className="check"><input type="checkbox" name="news" /> Email me about new arrivals and offers</label>
          </section>

          <section className="checkout-section" aria-labelledby="ship-h">
            <h2 className="h3" id="ship-h">Delivery address</h2>
            <div className="field-row">
              <div className="field"><label htmlFor="firstName">First name</label><input id="firstName" name="firstName" className="input" autoComplete="given-name" required /></div>
              <div className="field"><label htmlFor="lastName">Last name</label><input id="lastName" name="lastName" className="input" autoComplete="family-name" required /></div>
            </div>
            <div className="field"><label htmlFor="address">Address</label><input id="address" name="address" className="input" autoComplete="street-address" required /></div>
            <div className="field-row">
              <div className="field"><label htmlFor="city">City</label><input id="city" name="city" className="input" autoComplete="address-level2" required /></div>
              <div className="field"><label htmlFor="postcode">Postal code</label><input id="postcode" name="postcode" className="input" autoComplete="postal-code" /></div>
            </div>
            <div className="field-row">
              <div className="field"><label htmlFor="country">Country</label><input id="country" name="country" className="input" autoComplete="country-name" required /></div>
              <div className="field"><label htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" className="input" autoComplete="tel" required /></div>
            </div>
          </section>

          <section className="checkout-section" aria-labelledby="del-h">
            <h2 className="h3" id="del-h">Delivery method</h2>
            <label className="option">
              <input type="radio" name="delivery" checked={delivery === 'standard'} onChange={() => setDelivery('standard')} />
              <span className="grow"><strong>Standard</strong><small>3–7 working days</small></span>
              <span className="price">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </label>
            <label className="option">
              <input type="radio" name="delivery" checked={delivery === 'express'} onChange={() => setDelivery('express')} />
              <span className="grow"><strong>Express</strong><small>1–2 working days</small></span>
              <span className="price">{formatPrice(shipping + EXPRESS_FEE)}</span>
            </label>
          </section>

          <section className="checkout-section" aria-labelledby="pay-h">
            <h2 className="h3" id="pay-h">Payment</h2>
            <label className="option">
              <input type="radio" name="payment" checked={payment === 'card'} onChange={() => setPayment('card')} />
              <Icon name="card" size={22} />
              <span className="grow"><strong>Pay online</strong><small>Card details are entered on our secure payment page</small></span>
            </label>
            <label className="option">
              <input type="radio" name="payment" checked={payment === 'cod'} onChange={() => setPayment('cod')} />
              <Icon name="cash" size={22} />
              <span className="grow"><strong>Cash on delivery</strong><small>Pay when your order arrives</small></span>
            </label>
          </section>
        </div>

        <aside className="panel summary" aria-label="Order summary">
          <h2 className="h3">Order summary</h2>
          <ul style={{ display: 'grid', gap: '1rem' }}>
            {items.map((i) => (
              <li key={i.productId} className="mini-item">
                <div className="thumb">
                  {i.imageUrl && <img src={assetUrl(i.imageUrl)} alt="" />}
                  <b aria-label={`Quantity ${i.quantity}`}>{i.quantity}</b>
                </div>
                <span>{i.name}</span>
                <span className="price">{formatPrice(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <hr className="divider" style={{ margin: 0 }} />
          <div className="summary-row"><span>Subtotal</span><span className="price">{formatPrice(subtotal)}</span></div>
          <div className="summary-row"><span>Delivery</span><span className="price">{deliveryCost === 0 ? 'Free' : formatPrice(deliveryCost)}</span></div>
          <hr className="divider" style={{ margin: 0 }} />
          <div className="summary-row summary-total"><span>Total</span><span>{formatPrice(total)}</span></div>
          <button type="submit" className="btn btn-primary btn-block">Place order <Icon name="arrowRight" size={18} /></button>
          <p className="small muted row" style={{ justifyContent: 'center' }}><Icon name="lock" size={14} /> Your details are kept private</p>
        </aside>
      </form>
    </div>
  )
}
