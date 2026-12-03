export type PaymentChoice = 'cod' | 'jazzcash' | 'easypaisa' | 'bank'

export interface Wallet {
  enabled: boolean
  number: string
  title: string
}

export interface BankAccount {
  enabled: boolean
  bankName: string
  title: string
  iban: string
}

/** An order as saved by the API (what the confirmation page shows). */
export interface PlacedOrder {
  id: string
  orderNumber: string
  customerName: string
  email: string
  phone: string
  fullAddress: string
  deliveryMethod: 'standard' | 'express'
  paymentMethod: PaymentChoice
  paymentReference: string | null
  subtotal: number
  shippingCost: number
  total: number
  discountTotal: number
  discounts: AppliedDiscount[]
  items: { productId: string | null; name: string; quantity: number; unitPrice: number; lineTotal: number; imageUrl: string | null; color: string | null; size: string | null }[]
}

export interface CreateOrderBody {
  name: string
  email: string
  phone: string
  address: string
  city: string
  postalCode?: string
  country: string
  notes?: string
  deliveryMethod: 'standard' | 'express'
  paymentMethod: PaymentChoice
  paymentReference?: string
  discountCode?: string
  /** The total the customer saw. The order is refused if the server now works out something else. */
  expectedTotal?: number
  items: { productId: string; quantity: number; color?: string; size?: string }[]
}

export interface AppliedDiscount {
  name: string
  code: string | null
  amount: number
}

/** What the order costs with the chosen payment method and code, worked out by the server. */
export interface Quote {
  subtotal: number
  shippingCost: number
  discountTotal: number
  total: number
  discounts: AppliedDiscount[]
  codeMessage: string | null
}

/** An automatic offer, advertised next to the payment methods. */
export interface Offer {
  name: string
  valueType: string
  value: number
  minSubtotal: number | null
  paymentCondition: 'any' | 'prepaid' | 'cod'
}
