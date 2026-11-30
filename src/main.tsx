import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { AppProviders } from '@/app/providers'
import { router } from '@/app/router'
import { CartProvider } from '@/features/cart'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </AppProviders>
  </StrictMode>,
)
