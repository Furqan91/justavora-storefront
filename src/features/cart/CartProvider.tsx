import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Product } from '@/shared/types/api'
import { FLAT_SHIPPING, FREE_SHIPPING_THRESHOLD } from '@/shared/content/site'
import { CartContext, type CartContextValue, type CartItem } from './cartContext'

const STORAGE_KEY = 'justavora.cart'

const load = (): CartItem[] => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? (parsed as CartItem[]).filter((i) => i && i.productId && i.quantity > 0) : []
  } catch {
    return []
  }
}

const clampQty = (quantity: number, stock?: number) => {
  const q = Math.max(0, Math.floor(Number.isFinite(quantity) ? quantity : 0))
  return stock === undefined ? q : Math.min(q, stock)
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Storage can be full or blocked (private mode); the cart still works for this session.
    }
  }, [items])

  const addItem = useCallback((p: Product, quantity = 1) => {
    if (p.isSoldOut) return
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === p.id)
      if (existing) {
        const next = clampQty(existing.quantity + quantity, p.stockQuantity)
        return prev.map((i) => (i.productId === p.id ? { ...i, quantity: next, stock: p.stockQuantity, price: p.price } : i))
      }
      const first = clampQty(quantity, p.stockQuantity)
      if (first <= 0) return prev
      return [
        ...prev,
        { productId: p.id, slug: p.slug, name: p.name, price: p.price, imageUrl: p.imageUrl, quantity: first, stock: p.stockQuantity },
      ]
    })
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setItems((prev) =>
      prev.flatMap((i) => {
        if (i.productId !== productId) return [i]
        const next = clampQty(quantity, i.stock)
        return next <= 0 ? [] : [{ ...i, quantity: next }]
      }),
    )
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    const shipping = items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING
    return {
      items,
      count: items.reduce((n, i) => n + i.quantity, 0),
      subtotal,
      shipping,
      total: subtotal + shipping,
      addItem,
      updateQuantity,
      removeItem,
      clear,
    }
  }, [items, addItem, updateQuantity, removeItem, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
