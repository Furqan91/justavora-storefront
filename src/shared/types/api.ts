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
  /** The picture shown on the category tile (set in the admin). */
  imageUrl: string | null
  /** Products visitors can see in this category (only filled in the category list). */
  productCount?: number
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
  /** Display options the store owner hid for this product only. */
  hiddenDetails?: string[]
  colors?: ColorOption[]
  sizes?: SizeOption[]
  category: Category
}

export interface ColorOption {
  name: string
  hex: string
}

export interface SizeOption {
  name: string
  /** A measurement shown in the size guide. */
  details: string
}
