import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Product } from '@/shared/types/api'
import { CartContext, lineKey, type CartContextValue, type CartItem, type CartOptions } from './cartContext'

// ".pkr": carts saved before the switch to rupees held dollar prices.
const STORAGE_KEY = 'justavora.cart.pkr'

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

  const addItem = useCallback((p: Product, quantity = 1, options: CartOptions = {}) => {
    if (p.isSoldOut) return
    setItems((prev) => {
      const key = lineKey({ productId: p.id, ...options })
      const existing = prev.find((i) => lineKey(i) === key)
      if (existing) {
        const next = clampQty(existing.quantity + quantity, p.stockQuantity)
        return prev.map((i) => (lineKey(i) === key ? { ...i, quantity: next, stock: p.stockQuantity, price: p.price } : i))
      }
      const first = clampQty(quantity, p.stockQuantity)
      if (first <= 0) return prev
      return [
        ...prev,
        { productId: p.id, ...options, slug: p.slug, name: p.name, price: p.price, imageUrl: p.imageUrl, quantity: first, stock: p.stockQuantity },
      ]
    })
  }, [])

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setItems((prev) =>
      prev.flatMap((i) => {
        if (lineKey(i) !== key) return [i]
        const next = clampQty(quantity, i.stock)
        return next <= 0 ? [] : [{ ...i, quantity: next }]
      }),
    )
  }, [])

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => lineKey(i) !== key))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    return {
      items,
      count: items.reduce((n, i) => n + i.quantity, 0),
      subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clear,
    }
  }, [items, addItem, updateQuantity, removeItem, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
