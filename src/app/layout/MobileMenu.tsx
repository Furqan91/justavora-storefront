import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { useCategories } from '@/features/catalog'
import { Icon } from '@/shared/components/Icon'
import { Logo } from '@/shared/components/Logo'
import { useMenuPages } from '@/features/pages'
import { navLinks } from '@/shared/content/site'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const categories = useCategories()
  const menuPages = useMenuPages().data ?? []
  const links = [...navLinks, ...menuPages.map((p) => ({ label: p.title, to: `/p/${p.slug}` }))]
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <>
      <div className={open ? 'drawer-overlay open' : 'drawer-overlay'} onClick={onClose} aria-hidden="true" />
      <aside className={open ? 'drawer open' : 'drawer'} aria-label="Menu" inert={!open}>
        <div className="drawer-head">
          <Logo onClick={onClose} />
          <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label="Close menu"><Icon name="close" size={22} /></button>
        </div>
        <nav className="drawer-body" aria-label="Mobile">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={onClose}>{l.label} <Icon name="chevronRight" size={18} /></Link>
          ))}
          <h4>Categories</h4>
          {categories.data?.map((c) => (
            <Link key={c.id} to={`/shop?category=${c.slug}`} onClick={onClose}>{c.name} <Icon name="chevronRight" size={18} /></Link>
          ))}
        </nav>
        <div className="drawer-foot">
          <Link to="/account" className="btn btn-primary" onClick={onClose}><Icon name="user" size={18} /> My account</Link>
          <Link to="/wishlist" className="btn btn-soft" onClick={onClose}><Icon name="heart" size={18} /> Wishlist</Link>
        </div>
      </aside>
    </>
  )
}
