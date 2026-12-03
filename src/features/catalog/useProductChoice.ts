import { useState } from 'react'
import { useDisplay } from '@/features/display'
import type { Product } from '@/shared/types/api'

/** The colours and sizes a shopper has to choose between (those added to the product and not hidden for it). */
export function useProductOptions() {
  const { show } = useDisplay()
  return (product: Product) => ({
    colors: show('pdp.colors', product) ? (product.colors ?? []) : [],
    sizes: show('pdp.sizes', product) ? (product.sizes ?? []) : [],
  })
}

/** The shopper's chosen colour and size on a product page, shared by the buy box and the sticky bar. */
export function useProductChoice(product: Product) {
  const { colors, sizes } = useProductOptions()(product)
  // A product with only one colour or size needs no clicking.
  const [color, pickColor] = useState<string | null>(colors.length === 1 ? colors[0].name : null)
  const [size, pickSize] = useState<string | null>(sizes.length === 1 ? sizes[0].name : null)
  const [asked, setAsked] = useState(false)

  const missing = [colors.length > 0 && !color ? 'a colour' : '', sizes.length > 0 && !size ? 'a size' : ''].filter(Boolean).join(' and ')

  return {
    colors,
    sizes,
    color,
    size,
    setColor: pickColor,
    setSize: pickSize,
    options: { color: color ?? undefined, size: size ?? undefined },
    message: asked && missing ? `Please choose ${missing}.` : null,
    /** True when ready to add to the cart; otherwise shows what is missing. */
    check: () => {
      setAsked(true)
      return !missing
    },
  }
}

export type ProductChoice = ReturnType<typeof useProductChoice>
