export interface OrderSummary {
  orderNumber: string
  email: string
  name: string
  address: string
  delivery: 'standard' | 'express'
  payment: 'card' | 'cod'
  subtotal: number
  shipping: number
  total: number
  items: { productId: string; name: string; quantity: number; price: number; imageUrl: string | null }[]
}
