import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { Icon } from '@/shared/components/Icon'
import { Logo } from '@/shared/components/Logo'
import { policies } from '@/shared/content/site'

const YEAR = new Date().getFullYear()

export function Footer() {
  const [done, setDone] = useState(false)

  const subscribe = (e: FormEvent) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta">
          <div>
            <h2 className="h2">Get 10% off your first order</h2>
            <p style={{ color: 'rgba(255,255,255,.7)', marginTop: 8 }}>Join our list for new arrivals, tips and offers. No spam.</p>
          </div>
          <div>
            <form className="search-pill" onSubmit={subscribe}>
              <Icon name="mail" size={18} />
              <input type="email" required placeholder="Your email address" aria-label="Email address" />
              <button type="submit" className="btn btn-light btn-sm" style={{ width: 'auto', height: 40, borderRadius: 999 }}>Subscribe</button>
            </form>
            {done && <p className="small" role="status" style={{ marginTop: 10, color: 'rgba(255,255,255,.8)' }}>Design preview: newsletter sign-up isn't connected yet.</p>}
          </div>
        </div>

        <div className="footer-grid">
          <div className="brand-col">
            <Logo />
            <p className="muted">Quality everyday essentials for your kitchen, bathroom and home, chosen to look good and last long.</p>
            <div className="socials">
              <a className="icon-btn bordered" href="#instagram" aria-label="Instagram" onClick={(e) => e.preventDefault()}><Icon name="instagram" size={20} /></a>
              <a className="icon-btn bordered" href="#facebook" aria-label="Facebook" onClick={(e) => e.preventDefault()}><Icon name="facebook" size={20} /></a>
            </div>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><Link to="/shop">All products</Link></li>
              <li><Link to="/shop?sort=newest">New arrivals</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
              <li><Link to="/cart">Cart</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/journal">Journal</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/account">My account</Link></li>
            </ul>
          </div>
          <div>
            <h4>Help</h4>
            <ul>
              <li><Link to="/faq">FAQs</Link></li>
              {policies.map((p) => <li key={p.slug}><Link to={`/policies/${p.slug}`}>{p.title}</Link></li>)}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {YEAR} Justavora. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
