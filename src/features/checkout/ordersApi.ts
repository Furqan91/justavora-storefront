import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query'
import { http } from '@/shared/api/httpClient'
import type { BankAccount, CreateOrderBody, Offer, PlacedOrder, Quote, Wallet } from './types'

/** Saves the order. The server checks stock and works out every price itself. */
export const usePlaceOrder = () => useMutation({ mutationFn: (body: CreateOrderBody) => http.post<PlacedOrder>('/api/orders', body) })

/** The store's wallets and bank account that customers can send money to. */
export const usePaymentOptions = () =>
  useQuery({ queryKey: ['payment-options'], queryFn: () => http.get<{ jazzcash: Wallet; easypaisa: Wallet; bank: BankAccount }>('/api/settings/payments'), staleTime: 30_000 })

export interface QuoteBody {
  items: { productId: string; quantity: number }[]
  deliveryMethod: string
  paymentMethod: string
  code?: string
  email?: string
  phone?: string
  city?: string
}

/** The price of this basket with the chosen payment method, delivery and code. Asked again whenever one changes. */
export const useQuote = (body: QuoteBody) =>
  useQuery({
    queryKey: ['quote', body],
    queryFn: () => http.post<Quote>('/api/orders/quote', body),
    enabled: body.items.length > 0,
    placeholderData: keepPreviousData,
    staleTime: 15_000,
    retry: false,
  })

export const useOffers = () => useQuery({ queryKey: ['offers'], queryFn: () => http.get<Offer[]>('/api/discounts/offers'), staleTime: 30_000 })
