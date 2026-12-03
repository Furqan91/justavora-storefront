import { createBrowserRouter } from 'react-router'
import { AccountPage, AuthPage } from '@/features/account'
import { CartPage } from '@/features/cart'
import { ProductDetailPage, ProductListPage, WishlistPage } from '@/features/catalog'
import { CheckoutPage, OrderConfirmationPage } from '@/features/checkout'
import {
  AboutPage,
  ContactPage,
  FaqPage,
  JournalPage,
  JournalPostPage,
  NotFoundPage,
  PolicyPage,
} from '@/features/content'
import { HomePage } from '@/features/home'
import { StorePageView } from '@/features/pages'
import { RootLayout } from './RootLayout'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'shop', element: <ProductListPage /> },
      { path: 'top-selling', element: <ProductListPage topSelling /> },
      { path: 'products/:slug', element: <ProductDetailPage /> },
      { path: 'wishlist', element: <WishlistPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'order-confirmation', element: <OrderConfirmationPage /> },
      { path: 'login', element: <AuthPage mode="login" /> },
      { path: 'register', element: <AuthPage mode="register" /> },
      { path: 'account', element: <AccountPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'faq', element: <FaqPage /> },
      { path: 'journal', element: <JournalPage /> },
      { path: 'journal/:slug', element: <JournalPostPage /> },
      { path: 'policies/:slug', element: <PolicyPage /> },
      { path: 'p/:slug', element: <StorePageView /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
