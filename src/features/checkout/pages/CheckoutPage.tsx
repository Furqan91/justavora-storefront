import { useState, type FormEvent } from 'react'
import { assetUrl } from '@/shared/lib/assetUrl'
import { Link, useNavigate } from 'react-router'
import { lineKey, useCart } from '@/features/cart'
import { optionText } from '@/shared/lib/options'
import { deliveryCost, useDeliveryInfo } from '@/shared/api/delivery'
import { Breadcrumbs } from '@/shared/components/Breadcrumbs'
import { Icon } from '@/shared/components/Icon'
import { formatPrice } from '@/shared/lib/format'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { ApiError } from '@/shared/api/httpClient'
import { TransferInstructions } from '../components/TransferInstructions'
import { paymentAccounts } from '../paymentAccounts'
import { OfferSummary } from '../components/OfferSummary'
import { useOffers, usePaymentOptions, usePlaceOrder, useQuote } from '../ordersApi'
import type { PlacedOrder } from '../types'

/** Suggestions only: any city can be typed. */
const CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Hyderabad', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala', 'Sukkur']

export function CheckoutPage() {
  useDocumentTitle('Checkout')
  const navigate = useNavigate()
  const { items, subtotal, clear } = useCart()
  const rates = useDeliveryInfo().data
  const [city, setCity] = useState('')
  const [payment, setPayment] = useState<PlacedOrder['paymentMethod']>('cod')
  const place = usePlaceOrder()
  const [code, setCode] = useState('')
  // Filled in when the customer leaves the field: "once per customer" offers are checked against these.
  const [contact, setContact] = useState({ email: '', phone: '' })
  const offers = useOffers().data ?? []
  const quote = useQuote({
    items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
    deliveryMethod: 'standard',
    paymentMethod: payment,
    code: code || undefined,
    email: contact.email || undefined,
    phone: contact.phone || undefined,
    // The price only depends on Karachi or not, so ask again only when that changes (not on every letter typed).
    city: !city.trim() ? undefined : /\bkarachi\b/i.test(city) ? 'Karachi' : 'Other',
  })
  const options = usePaymentOptions().data
  const transfers = paymentAccounts(options)
  const chosen = transfers.find((t) => t.id === payment)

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

  // Shown before the server answers.
  const shippingCost = quote.data?.shippingCost ?? (rates ? deliveryCost(rates, subtotal, city) : 0)
  // The server's figure includes any offers; until it arrives, show the plain total.
  const total = quote.data?.total ?? subtotal + shippingCost
  const offerFor = (prepaid: boolean) => offers.find((o) => o.paymentCondition === (prepaid ? 'prepaid' : 'cod'))?.name

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const text = (k: string) => String(f.get(k) ?? '').trim()
    place.mutate(
      {
        name: `${text('firstName')} ${text('lastName')}`.trim(),
        email: text('email'),
        phone: text('phone'),
        address: text('address'),
        city: city.trim(),
        postalCode: text('postcode') || undefined,
        country: 'Pakistan',
        notes: text('notes') || undefined,
        deliveryMethod: 'standard',
        paymentMethod: chosen ? chosen.id : 'cod',
        paymentReference: chosen ? text('reference') : undefined,
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity, color: i.color, size: i.size })),
        // A code that was refused is not sent, so the order can still be placed without it.
        discountCode: code && !quote.data?.codeMessage ? code : undefined,
        expectedTotal: quote.data?.total,
      },
      {
        onSuccess: (order) => {
          clear()
          navigate('/order-confirmation', { state: order, replace: true })
        },
      },
    )
  }

  const error = place.error
  const errorText = error instanceof ApiError ? (error.status === 429 ? 'Too many tries. Please wait a minute and try again.' : (error.detail ?? error.message)) : error?.message

  return (
    <div className="container">
      <div className="page-head">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
        <h1>Checkout</h1>
        {errorText && (
          <div className="notice notice-danger" role="alert">
            <Icon name="info" size={18} />
            <span>{errorText}</span>
          </div>
        )}
      </div>

      <form className="cart-layout" onSubmit={submit}>
        <div>
          <section className="checkout-section" aria-labelledby="contact-h">
            <h2 className="h3" id="contact-h">Contact</h2>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" onBlur={(e) => setContact((c) => ({ ...c, email: e.target.value.trim() }))} className="input" autoComplete="email" required placeholder="you@example.com" />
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
            <div className="field">
              <label htmlFor="city">City</label>
              <input id="city" name="city" className="input" list="cities" required minLength={2} maxLength={100} autoComplete="address-level2" placeholder="e.g. Karachi" value={city} onChange={(e) => setCity(e.target.value)} />
              <datalist id="cities">{CITIES.map((c) => <option key={c} value={c} />)}</datalist>
              {rates && <span className="small muted">Delivery {formatPrice(rates.karachiCharge)} in Karachi, {formatPrice(rates.otherCharge)} in other cities.</span>}
            </div>
            <div className="field-row">
              <div className="field"><label htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" onBlur={(e) => setContact((c) => ({ ...c, phone: e.target.value.trim() }))} className="input" autoComplete="tel" required /></div>
              <div className="field"><label htmlFor="postcode">Postal code (optional)</label><input id="postcode" name="postcode" className="input" autoComplete="postal-code" /></div>
            </div>
            <p className="small muted">We deliver within Pakistan.</p>
          </section>

          <section className="checkout-section" aria-labelledby="pay-h">
            <h2 className="h3" id="pay-h">Payment</h2>
            <label className="option">
              <input type="radio" name="payment" checked={payment === 'cod'} onChange={() => setPayment('cod')} />
              <Icon name="cash" size={22} />
              <span className="grow"><strong>Cash on delivery</strong><small>Pay when your order arrives</small>{offerFor(false) && <em className="offer-tag">{offerFor(false)}</em>}</span>
            </label>
            {transfers.map((t) => (
              <label key={t.id} className="option">
                <input type="radio" name="payment" checked={payment === t.id} onChange={() => setPayment(t.id)} />
                <Icon name="card" size={22} />
                <span className="grow"><strong>{t.name}</strong><small>{t.summary}</small>{offerFor(true) && <em className="offer-tag">{offerFor(true)}</em>}</span>
              </label>
            ))}
            {chosen && <TransferInstructions key={chosen.id} account={chosen} amount={total} />}
            <div className="field" style={{ marginTop: '1rem' }}>
              <label htmlFor="notes">Order notes (optional)</label>
              <textarea id="notes" name="notes" className="textarea" maxLength={500} style={{ minHeight: 80 }} placeholder="Delivery instructions, a landmark, the best time to call…" />
            </div>
          </section>
        </div>

        <aside className="panel summary" aria-label="Order summary">
          <h2 className="h3">Order summary</h2>
          <ul style={{ display: 'grid', gap: '1rem' }}>
            {items.map((i) => (
              <li key={lineKey(i)} className="mini-item">
                <div className="thumb">
                  {i.imageUrl && <img src={assetUrl(i.imageUrl)} alt="" />}
                  <b aria-label={`Quantity ${i.quantity}`}>{i.quantity}</b>
                </div>
                <span>{i.name}{(i.color || i.size) && <small className="muted mini-options">{optionText(i)}</small>}</span>
                <span className="price">{formatPrice(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <hr className="divider" style={{ margin: 0 }} />
          <div className="summary-row"><span>Subtotal</span><span className="price">{formatPrice(subtotal)}</span></div>
          <div className="summary-row"><span>Delivery</span><span className="price">{shippingCost === 0 ? 'Free' : !city.trim() ? 'Enter your city' : formatPrice(shippingCost)}</span></div>
          <hr className="divider" style={{ margin: 0 }} />
          <OfferSummary quote={quote.data} code={code} onCode={setCode} />
          <hr className="divider" style={{ margin: 0 }} />
          <div className="summary-row summary-total"><span>{city.trim() || shippingCost === 0 ? 'Total' : 'Total before delivery'}</span><span>{formatPrice(city.trim() ? total : total - shippingCost)}</span></div>
          <button type="submit" className="btn btn-primary btn-block" disabled={place.isPending || quote.isFetching}>{place.isPending ? 'Placing your order…' : <>Place order <Icon name="arrowRight" size={18} /></>}</button>
          <p className="small muted row" style={{ justifyContent: 'center' }}><Icon name="lock" size={14} /> Your details are kept private</p>
        </aside>
      </form>
    </div>
  )
}
