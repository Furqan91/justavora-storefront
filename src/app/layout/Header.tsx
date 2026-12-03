import { Link, NavLink } from 'react-router'
import { AnnouncementBar } from '@/features/banners'
import { CartLink } from '@/features/cart'
import { useWishlist } from '@/features/wishlist'
import { Icon } from '@/shared/components/Icon'
import { Logo } from '@/shared/components/Logo'
import { useMenuPages } from '@/features/pages'
import { navLinks } from '@/shared/content/site'

export function Header({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { count } = useWishlist()
  const menuPages = useMenuPages().data ?? []
  const links = [...navLinks, ...menuPages.map((p) => ({ label: p.title, to: `/p/${p.slug}` }))]

  return (
    <>
      <AnnouncementBar />

      <header className="site-header">
        <div className="container header-main">
          <div className="header-left">
            <button className="icon-btn menu-btn" onClick={onOpenMenu} aria-label="Open menu"><Icon name="menu" size={24} /></button>
            <nav className="main-nav" aria-label="Main">
              {links.map((l) => <NavLink key={l.to} to={l.to} end>{l.label}</NavLink>)}
            </nav>
          </div>
          <Logo />
          <div className="header-right">
            <Link to="/account" className="icon-btn hide-md" aria-label="My account"><Icon name="user" size={22} /></Link>
            <Link to="/wishlist" className="icon-btn hide-md" aria-label={`Wishlist, ${count} saved`}>
              <Icon name="heart" size={22} />
              {count > 0 && <span className="count-dot">{count}</span>}
            </Link>
            <CartLink />
          </div>
        </div>
      </header>
    </>
  )
}
