import { Link } from 'react-router'
import { Icon } from './Icon'

export interface Crumb {
  label: string
  to?: string
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, i) => {
        const last = i === items.length - 1
        return (
          <span key={`${item.label}-${i}`} className="row" style={{ gap: '0.4rem' }}>
            {item.to && !last ? <Link to={item.to}>{item.label}</Link> : <span aria-current={last ? 'page' : undefined}>{item.label}</span>}
            {!last && <Icon name="chevronRight" size={14} />}
          </span>
        )
      })}
    </nav>
  )
}
