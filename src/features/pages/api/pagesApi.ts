import { useMutation, useQuery } from '@tanstack/react-query'
import { http } from '@/shared/api/httpClient'

export interface PageProduct {
  productId: string
  name: string
  slug: string
  description: string | null
  categoryName: string
  imageUrl: string | null
  imageUrls: string[]
  price: number
  /** The discount that applies, in percent (0 = none). */
  discountPercent: number
  /** Price after the discount. */
  salePrice: number
  stockQuantity: number
  /** True when the product is also for sale in the normal shop. */
  isProductVisible: boolean
}

/** A page built in the admin (Pages), for example "Upcoming products". */
export interface StorePage {
  id: string
  title: string
  slug: string
  eyebrow: string | null
  heading: string
  description: string | null
  imageUrl: string | null
  preorderEnabled: boolean
  discountPercent: number | null
  releaseDate: string | null
  products: PageProduct[]
}

export interface PageLink {
  title: string
  slug: string
}

export interface PreorderRequest {
  productId: string
  name: string
  email: string
  phone?: string
  quantity: number
  note?: string
}

export interface PreorderConfirmation {
  productName: string
  quantity: number
  unitPrice: number
  total: number
  releaseDate: string | null
}

export const useStorePage = (slug: string | undefined) =>
  useQuery({
    queryKey: ['pages', slug ?? ''],
    queryFn: () => http.get<StorePage>(`/api/pages/${encodeURIComponent(slug ?? '')}`),
    enabled: !!slug,
    retry: false,
  })

/** Pages the store owner chose to show in the menu. */
export const useMenuPages = () =>
  useQuery({
    queryKey: ['pages', 'menu'],
    queryFn: () => http.get<PageLink[]>('/api/pages/menu'),
    staleTime: 60_000,
  })

export const usePreorder = (slug: string) =>
  useMutation({
    mutationFn: (body: PreorderRequest) =>
      http.post<PreorderConfirmation>(`/api/pages/${encodeURIComponent(slug)}/preorders`, body),
  })
