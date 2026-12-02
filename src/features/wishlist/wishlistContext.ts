import { createContext } from 'react'
import type { Product } from '@/shared/types/api'

export interface WishlistContextValue {
  items: Product[]
  count: number
  has: (productId: string) => boolean
  toggle: (product: Product) => void
  remove: (productId: string) => void
}

export const WishlistContext = createContext<WishlistContextValue | null>(null)
