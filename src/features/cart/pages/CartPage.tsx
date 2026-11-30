import { Link } from 'react-router'
import { formatPrice } from '@/shared/lib/format'
import { useCart } from '../useCart'

export function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart()

  if (items.length === 0) {
    return (
      <section>
        <h1>Your cart</h1>
        <p className="muted">Your cart is empty. <Link to="/">Continue shopping</Link></p>
      </section>
    )
  }

  return (
    <section>
      <h1>Your cart</h1>
      <ul className="cart">
        {items.map((item) => (
          <li key={item.productId}>
            <Link to={`/products/${item.slug}`}>{item.name}</Link>
            <input
              type="number"
              min={0}
              value={item.quantity}
              aria-label={`Quantity of ${item.name}`}
              onChange={(e) => updateQuantity(item.productId, Number(e.target.value))}
            />
            <span>{formatPrice(item.price * item.quantity)}</span>
            <button onClick={() => removeItem(item.productId)}>Remove</button>
          </li>
        ))}
      </ul>
      <p className="price">Subtotal: {formatPrice(subtotal)}</p>
    </section>
  )
}
