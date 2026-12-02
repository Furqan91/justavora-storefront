// Public API of the catalog feature. Other features import from here, never from internals.
export { ProductListPage } from './pages/ProductListPage'
export { ProductDetailPage } from './pages/ProductDetailPage'
export { WishlistPage } from './pages/WishlistPage'
export { ProductCard } from './components/ProductCard'
export { useProducts, useProduct, useCategories } from './api/catalogApi'
