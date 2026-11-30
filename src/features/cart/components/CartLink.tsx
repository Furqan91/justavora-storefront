import { NavLink } from 'react-router'
import { useCart } from '../useCart'

export function CartLink() {
  const { count } = useCart()
  return <NavLink to="/cart">Cart ({count})</NavLink>
}
