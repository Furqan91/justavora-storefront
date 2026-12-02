import { Link } from 'react-router'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('Page not found')
  return (
    <div className="container">
      <div className="not-found">
        <span className="big" aria-hidden="true">404</span>
        <h1 className="h2">We can't find that page</h1>
        <p className="muted">It may have moved, or the link might be wrong.</p>
        <div className="row row-wrap" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary">Back to home</Link>
          <Link to="/shop" className="btn btn-soft">Browse the shop</Link>
        </div>
      </div>
    </div>
  )
}
