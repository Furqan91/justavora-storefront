import { Link, Outlet } from 'react-router'
import { CartLink } from '@/features/cart'

export function RootLayout() {
  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand">Justavora</Link>
        <nav>
          <CartLink />
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  )
}
