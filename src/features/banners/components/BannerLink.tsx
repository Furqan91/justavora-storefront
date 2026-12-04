import type { ReactNode } from 'react'
import { Link } from 'react-router'

interface BannerLinkProps {
  to: string
  className?: string
  children?: ReactNode
  'aria-label'?: string
  tabIndex?: number
}

/** A link that works for pages of the site (/shop) and for outside addresses (https://...). */
export function BannerLink({ to, children, ...rest }: BannerLinkProps) {
  if (/^https?:\/\//i.test(to)) {
    return <a href={to} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
  }
  if (/^(mailto|tel):/i.test(to)) return <a href={to} {...rest}>{children}</a>
  return <Link to={to} {...rest}>{children}</Link>
}
