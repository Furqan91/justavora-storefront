import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Product } from '@/shared/types/api'
import { WishlistContext, type WishlistContextValue } from './wishlistContext'

const STORAGE_KEY = 'justavora.wishlist.pkr'

const load = (): Product[] => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? (parsed as Product[]).filter((p) => p && p.id) : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage errors; the wishlist still works for this session.
    }
  }, [items])

  const toggle = useCallback((product: Product) => {
    setItems((prev) => (prev.some((p) => p.id === product.id) ? prev.filter((p) => p.id !== product.id) : [product, ...prev]))
  }, [])

  const remove = useCallback((productId: string) => {
    setItems((prev) => prev.filter((p) => p.id !== productId))
  }, [])

  const value = useMemo<WishlistContextValue>(
    () => ({ items, count: items.length, has: (id) => items.some((p) => p.id === id), toggle, remove }),
    [items, toggle, remove],
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}
