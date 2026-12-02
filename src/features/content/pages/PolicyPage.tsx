import { NavLink, useParams } from 'react-router'
import { policies } from '@/shared/content/site'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { NotFoundPage } from './NotFoundPage'

export function PolicyPage() {
  const { slug } = useParams()
  const policy = policies.find((p) => p.slug === slug)
  useDocumentTitle(policy?.title)
  if (!policy) return <NotFoundPage />

  return (
    <div className="container">
      <div className="page-head">
        <p className="eyebrow">Policies</p>
        <h1>{policy.title}</h1>
        <p className="muted">Last updated {policy.updated}</p>
      </div>
      <div className="policy-layout" style={{ paddingBottom: 'var(--section-y)' }}>
        <nav className="policy-nav pill-row" aria-label="Policies">
          {policies.map((p) => <NavLink key={p.slug} to={`/policies/${p.slug}`} className="pill">{p.title}</NavLink>)}
        </nav>
        <div className="prose" style={{ maxWidth: '70ch' }}>
          {policy.sections.map((s) => (
            <section key={s.heading} className="stack">
              <h2>{s.heading}</h2>
              {s.body.map((b, i) => <p key={i}>{b}</p>)}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
