import { Link } from 'react-router'
import { Icon, type IconName } from '@/shared/components/Icon'
import { stats } from '@/shared/content/site'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: 'sparkle', title: 'Simple by design', text: 'We choose fewer, better things that do their job well and look good doing it.' },
  { icon: 'leaf', title: 'Made to last', text: 'Durable materials and honest construction, so you buy less often and waste less.' },
  { icon: 'shield', title: 'Fair and transparent', text: 'Clear prices, easy returns and real support whenever you need us.' },
]

export function AboutPage() {
  useDocumentTitle('About us')
  return (
    <>
      <div className="container">
        <div className="page-head" style={{ paddingBottom: 0 }}>
          <p className="eyebrow">About Justavora</p>
          <h1 className="display" style={{ maxWidth: '16ch' }}>Everyday essentials, thoughtfully chosen.</h1>
          <p className="lead">Justavora started with a simple idea: the things you use every day should be well made, fairly priced and easy to buy.</p>
        </div>
      </div>

      <section className="section-tight container">
        <div className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat"><strong>{s.value}</strong><span className="muted">{s.label}</span></div>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="split">
          <div className="stack stack-md">
            <p className="eyebrow">Our story</p>
            <h2 className="h2">From a cluttered cupboard to a calmer home.</h2>
            <p className="lead">We got tired of buying cheap basics that broke and fancy ones that cost too much. So we started curating the home essentials we would want in our own kitchens, bathrooms and cupboards.</p>
            <p className="muted">Every product is tested by our team before it reaches the shop, and we only keep what earns its place.</p>
            <Link to="/shop" className="btn btn-primary" style={{ justifySelf: 'start' }}>Explore the shop <Icon name="arrowRight" size={18} /></Link>
          </div>
          <div className="split-art" aria-hidden="true">
            <img src="/products/stainless-steel-pot-3l.svg" alt="" />
            <img src="/products/cotton-bath-towel.svg" alt="" />
          </div>
        </div>
      </section>

      <section className="section-tight container">
        <div className="section-head"><h2 className="h2">What we believe</h2></div>
        <div className="value-grid">
          {values.map((v) => (
            <div key={v.title} className="value">
              <span className="ico"><Icon name={v.icon} size={22} /></span>
              <h3 className="h3">{v.title}</h3>
              <p className="muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
