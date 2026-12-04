import { useState, type CSSProperties, type FormEvent } from 'react'
import { Link } from 'react-router'
import { BannerLink } from '@/features/banners'
import { Icon, type IconName } from '@/shared/components/Icon'
import { Logo } from '@/shared/components/Logo'
import { Media } from '@/shared/components/Media'
import { FOOTER_LOOK, lookProps } from '@/shared/lib/look'
import { useFooter, type FooterContent } from './useFooter'

const YEAR = new Date().getFullYear()
const SOCIAL: Record<string, string> = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', youtube: 'YouTube', whatsapp: 'WhatsApp' }

/** Everything in the footer is set up in the admin under Website → Footer. */
export function Footer() {
  const { footer, selected } = useFooter()
  if (!footer) return null
  const look = lookProps(footer.look, 'fx', FOOTER_LOOK)

  return (
    <footer data-section="footer" className={`site-footer home-section ${look.className}${selected ? ' selected' : ''}`} style={look.style}>
      <div className="container">
        {footer.newsletter?.show !== false && <Newsletter content={footer.newsletter ?? {}} />}
        <Columns footer={footer} />
        {footer.bottom && (
          <div className="footer-bottom">
            <span>{footer.bottom.replaceAll('{year}', String(YEAR))}</span>
          </div>
        )}
      </div>
    </footer>
  )
}

function Newsletter({ content }: { content: NonNullable<FooterContent['newsletter']> }) {
  const [done, setDone] = useState(false)

  const subscribe = (e: FormEvent) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <div className="footer-cta">
      <div>
        {content.title && <h2 className="h2">{content.title}</h2>}
        {content.text && <p style={{ color: 'rgba(255,255,255,.7)', marginTop: 8 }}>{content.text}</p>}
      </div>
      <div>
        <form className="search-pill" onSubmit={subscribe}>
          <Icon name="mail" size={18} />
          <input type="email" required placeholder={content.placeholder || 'Your email'} aria-label="Email address" />
          <button type="submit" className="btn btn-light subscribe-btn">{content.button || 'Subscribe'}</button>
        </form>
        {done && <p className="small" role="status" style={{ marginTop: 10, opacity: 0.8 }}>Design preview: newsletter sign-up isn't connected yet.</p>}
      </div>
    </div>
  )
}

function Columns({ footer }: { footer: FooterContent }) {
  const brand = footer.brand ?? {}
  const columns = footer.columns ?? []
  const socials = (footer.socials ?? []).filter((s) => s.platform && SOCIAL[s.platform])

  return (
    <div className="footer-grid" style={{ '--cols': Math.max(1, columns.length) } as CSSProperties}>
      <div className="brand-col">
        {brand.showLogo !== false && (brand.logo
          ? <Link to="/" className="logo" aria-label="Home"><Media src={brand.logo} className="logo-img" alt="Justavora" /></Link>
          : <Logo />)}
        {brand.text && <p className="muted">{brand.text}</p>}
        {socials.length > 0 && (
          <div className="socials">
            {socials.map((s, i) => {
              const icon = <Icon name={s.platform as IconName} size={20} />
              return s.link
                ? <BannerLink key={i} to={s.link} className="icon-btn bordered" aria-label={SOCIAL[s.platform!]}>{icon}</BannerLink>
                // No address yet: the icon shows, but there is nowhere to go.
                : <span key={i} className="icon-btn bordered" role="img" aria-label={SOCIAL[s.platform!]}>{icon}</span>
            })}
          </div>
        )}
      </div>
      {columns.map((column, i) => (
        <div key={i}>
          {column.title && <h4>{column.title}</h4>}
          <ul>
            {(column.links ?? []).filter((l) => l.label).map((l, n) => (
              <li key={n}>{l.link ? <BannerLink to={l.link}>{l.label}</BannerLink> : <span>{l.label}</span>}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
