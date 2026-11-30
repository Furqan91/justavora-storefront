import { useQuery } from '@tanstack/react-query'
import { http } from '@/shared/api/httpClient'
import type { Category, PagedResult, Product } from '@/shared/types/api'

export interface ProductQuery {
  page?: number
  pageSize?: number
  category?: string
  search?: string
}

export const catalogKeys = {
  all: ['catalog'] as const,
  products: (q: ProductQuery) => [...catalogKeys.all, 'products', q] as const,
  product: (slug: string) => [...catalogKeys.all, 'product', slug] as const,
  categories: () => [...catalogKeys.all, 'categories'] as const,
}

const toQueryString = (q: ProductQuery) => {
  const params = new URLSearchParams()
  Object.entries(q).forEach(([k, v]) => v !== undefined && v !== '' && params.set(k, String(v)))
  return params.toString()
}

export const useProducts = (q: ProductQuery) =>
  useQuery({
    queryKey: catalogKeys.products(q),
    queryFn: () => http.get<PagedResult<Product>>(`/api/products?${toQueryString(q)}`),
  })

export const useProduct = (slug: string) =>
  useQuery({
    queryKey: catalogKeys.product(slug),
    queryFn: () => http.get<Product>(`/api/products/${encodeURIComponent(slug)}`),
    enabled: !!slug,
  })

export const useCategories = () =>
  useQuery({
    queryKey: catalogKeys.categories(),
    queryFn: () => http.get<Category[]>('/api/categories'),
  })
