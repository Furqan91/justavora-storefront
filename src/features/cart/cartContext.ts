import { createContext } from 'react'
import type { Product } from '@/shared/types/api'

export interface CartItem {
  productId: string
  slug: string
  name: string
  price: number
  imageUrl: string | null
  quantity: number
  /** Units available when the item was added; used to stop customers ordering more than we have. */
  stock?: number
}

export interface CartContextValue {
  items: CartItem[]
  count: number
  subtotal: number
  shipping: number
  total: number
  addItem: (product: Product, quantity?: number) => void
  updateQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  clear: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)
