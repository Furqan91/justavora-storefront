export interface PagedResult<T> {
  items: T[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  price: number
  stockQuantity: number
  imageUrl: string | null
  /** Every picture in display order (the first one is also `imageUrl`). */
  imageUrls: string[]
  isActive: boolean
  isSoldOut: boolean
  isTopSelling: boolean
  category: Category
}
