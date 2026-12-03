import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { DisplayProvider } from '@/features/display'
import { Footer } from './layout/Footer'
import { Header } from './layout/Header'
import { MobileMenu } from './layout/MobileMenu'

export function RootLayout() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  // New page: scroll to top. (Menu links close the menu themselves.)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <MobileMenu open={menuOpen} onClose={closeMenu} />
      <main id="main">
        <DisplayProvider>
          <Outlet />
        </DisplayProvider>
      </main>
      <Footer />
    </>
  )
}
