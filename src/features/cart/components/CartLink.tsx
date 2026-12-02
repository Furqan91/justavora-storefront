import { Link } from 'react-router'
import { Icon } from '@/shared/components/Icon'
import { useCart } from '../useCart'

export function CartLink() {
  const { count } = useCart()
  return (
    <Link to="/cart" className="icon-btn" aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}>
      <Icon name="bag" size={22} />
      {count > 0 && <span className="count-dot">{count}</span>}
    </Link>
  )
}
