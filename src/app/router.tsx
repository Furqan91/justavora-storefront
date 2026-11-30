import { createBrowserRouter } from 'react-router'
import { CartPage } from '@/features/cart'
import { ProductDetailPage, ProductListPage } from '@/features/catalog'
import { RootLayout } from './RootLayout'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <ProductListPage /> },
      { path: 'products/:slug', element: <ProductDetailPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: '*', element: <p>Page not found.</p> },
    ],
  },
])
