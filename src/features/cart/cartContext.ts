import { createContext } from 'react'
import type { Product } from '@/shared/types/api'

export interface CartItem {
  productId: string
  slug: string
  name: string
  price: number
  imageUrl: string | null
  quantity: number
}

export interface CartContextValue {
  items: CartItem[]
  count: number
  subtotal: number
  addItem: (product: Product, quantity?: number) => void
  updateQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  clear: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)
