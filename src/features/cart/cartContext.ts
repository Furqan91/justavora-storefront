import { createContext } from 'react'
import type { Product } from '@/shared/types/api'

export interface CartItem {
  productId: string
  color?: string
  size?: string
  slug: string
  name: string
  price: number
  imageUrl: string | null
  quantity: number
  /** Units available when the item was added; used to stop customers ordering more than we have. */
  stock?: number
}

export interface CartOptions {
  color?: string
  size?: string
}

/** Tells cart lines apart: the same product in another colour or size is a separate line. */
export const lineKey = (i: { productId: string; color?: string; size?: string }) => `${i.productId}|${i.color ?? ''}|${i.size ?? ''}`

export interface CartContextValue {
  items: CartItem[]
  count: number
  subtotal: number
  addItem: (product: Product, quantity?: number, options?: CartOptions) => void
  updateQuantity: (key: string, quantity: number) => void
  removeItem: (key: string) => void
  clear: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)
