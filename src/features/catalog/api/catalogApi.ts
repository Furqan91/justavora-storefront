import { useQuery } from '@tanstack/react-query'
import { ApiError, http } from '@/shared/api/httpClient'
import type { Category, PagedResult, Product } from '@/shared/types/api'

export interface ProductQuery {
  page?: number
  pageSize?: number
  category?: string
  search?: string
  /** newest (default), price-asc, price-desc or name. Sold-out products always come last. */
  sort?: string
  minPrice?: number | string
  maxPrice?: number | string
  /** Only products the store owner marked as top selling. */
  topSelling?: boolean
}

export const catalogKeys = {
  all: ['catalog'] as const,
  products: (q: ProductQuery) => [...catalogKeys.all, 'products', q] as const,
  product: (slug: string) => [...catalogKeys.all, 'product', slug] as const,
  categories: () => [...catalogKeys.all, 'categories'] as const,
}

const toQueryString = (q: ProductQuery) => {
  const params = new URLSearchParams()
  Object.entries(q).forEach(([k, v]) => v !== undefined && v !== '' && v !== false && params.set(k, String(v)))
  return params.toString()
}

export const useProducts = (q: ProductQuery, options?: { enabled?: boolean }) =>
  useQuery({
    queryKey: catalogKeys.products(q),
    queryFn: () => http.get<PagedResult<Product>>(`/api/products?${toQueryString(q)}`),
    enabled: options?.enabled ?? true,
    placeholderData: (previous) => previous,
  })

export const useProduct = (slug: string) =>
  useQuery({
    queryKey: catalogKeys.product(slug),
    queryFn: () => http.get<Product>(`/api/products/${encodeURIComponent(slug)}`),
    enabled: !!slug,
    // A missing product (404) won't appear on retry; other errors get one retry.
    retry: (count, err) => !(err instanceof ApiError && err.status === 404) && count < 1,
  })

export const useCategories = () =>
  useQuery({
    queryKey: catalogKeys.categories(),
    queryFn: () => http.get<Category[]>('/api/categories'),
    staleTime: 5 * 60_000,
  })
