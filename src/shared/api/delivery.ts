import { useQuery } from '@tanstack/react-query'
import { formatPrice } from '@/shared/lib/format'
import { http } from './httpClient'

/** The delivery charges set by the store owner (admin → Delivery). */
export interface DeliveryInfo {
  karachiCharge: number
  otherCharge: number
  /** Delivery is free from this order value. */
  freeOver: number
}

export const useDeliveryInfo = () =>
  useQuery({ queryKey: ['delivery'], queryFn: () => http.get<DeliveryInfo>('/api/delivery'), staleTime: 30_000 })

/** What delivery to a city costs, for showing on screen. The server works it out again, the same way, when the order is placed. */
export function deliveryCost(info: DeliveryInfo, subtotal: number, city: string): number {
  if (subtotal >= info.freeOver) return 0
  return /\bkarachi\b/i.test(city) ? info.karachiCharge : info.otherCharge
}

/** One sentence about delivery prices, for product pages. */
export const deliverySummary = (info: DeliveryInfo) =>
  `Delivery ${formatPrice(info.karachiCharge)} in Karachi, ${formatPrice(info.otherCharge)} in other cities; free on orders over ${formatPrice(info.freeOver)}`
