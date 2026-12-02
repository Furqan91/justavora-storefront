import { Link } from 'react-router'
import { Icon } from '@/shared/components/Icon'
import { faqGroups } from '@/shared/content/site'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'

export function FaqPage() {
  useDocumentTitle('FAQs')
  return (
    <div className="container">
      <div className="page-head">
        <p className="eyebrow">Help centre</p>
        <h1>Frequently asked questions</h1>
        <p className="lead">Quick answers about orders, delivery, returns and payments.</p>
      </div>

      <div className="faq-layout">
        <nav className="faq-nav pill-row" aria-label="FAQ topics">
          {faqGroups.map((g) => <a key={g.id} href={`#${g.id}`} className="pill">{g.title}</a>)}
        </nav>
        <div>
          {faqGroups.map((g) => (
            <section key={g.id} id={g.id} className="faq-group" style={{ scrollMarginTop: 160 }}>
              <h2>{g.title}</h2>
              <div className="accordion">
                {g.items.map((item) => (
                  <details key={item.q}>
                    <summary>{item.q} <Icon name="chevronDown" size={18} /></summary>
                    <div className="body">{item.a}</div>
                  </details>
                ))}
              </div>
            </section>
          ))}

          <div className="panel panel-soft row row-wrap" style={{ marginTop: '3rem', justifyContent: 'space-between' }}>
            <div>
              <h3 className="h3">Still need help?</h3>
              <p className="muted">Our team is happy to answer anything else.</p>
            </div>
            <Link to="/contact" className="btn btn-primary">Contact us</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
