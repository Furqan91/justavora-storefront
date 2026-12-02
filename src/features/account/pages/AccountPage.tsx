import { useState } from 'react'
import { Link } from 'react-router'
import { Breadcrumbs } from '@/shared/components/Breadcrumbs'
import { Icon, type IconName } from '@/shared/components/Icon'
import { sampleOrders } from '@/shared/content/site'
import { formatPrice } from '@/shared/lib/format'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'

type Tab = 'orders' | 'addresses' | 'profile'
const tabs: { id: Tab; label: string; icon: IconName }[] = [
  { id: 'orders', label: 'Orders', icon: 'orders' },
  { id: 'addresses', label: 'Addresses', icon: 'pin' },
  { id: 'profile', label: 'Profile', icon: 'user' },
]

export function AccountPage() {
  useDocumentTitle('My account')
  const [tab, setTab] = useState<Tab>('orders')

  return (
    <div className="container">
      <div className="page-head">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'My account' }]} />
        <h1>My account</h1>
        <div className="notice" role="note">
          <Icon name="info" size={18} />
          <span>Design preview with sample data. Sign-in and real orders will be connected in a later release.</span>
        </div>
      </div>

      <div className="account-layout">
        <div className="account-nav" role="tablist" aria-label="Account sections">
          {tabs.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>
              <Icon name={t.icon} size={18} /> {t.label}
            </button>
          ))}
        </div>

        <div className="panel" role="tabpanel">
          {tab === 'orders' && (
            <>
              <h2 className="h3" style={{ marginBottom: '0.5rem' }}>Order history</h2>
              {sampleOrders.map((o) => (
                <div key={o.id} className="order-row">
                  <div>
                    <strong>{o.id}</strong>
                    <p className="muted small">{o.date} · {o.items} {o.items === 1 ? 'item' : 'items'}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="badge badge-success">{o.status}</span>
                    <p className="price" style={{ marginTop: 4 }}>{formatPrice(o.total)}</p>
                  </div>
                </div>
              ))}
              <Link to="/shop" className="btn btn-soft" style={{ marginTop: '1rem' }}>Shop again</Link>
            </>
          )}

          {tab === 'addresses' && (
            <>
              <div className="row" style={{ justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h2 className="h3">Saved addresses</h2>
                <button className="btn btn-outline btn-sm"><Icon name="plus" size={16} /> Add address</button>
              </div>
              <div className="addr-grid">
                <div className="info-card" style={{ display: 'grid' }}>
                  <span className="badge badge-dark" style={{ justifySelf: 'start' }}>Default</span>
                  <p><strong>Alex Morgan</strong><br />12 Example Street<br />Sample City, 00000</p>
                </div>
                <div className="info-card" style={{ display: 'grid' }}>
                  <span className="muted small">Work</span>
                  <p><strong>Alex Morgan</strong><br />48 Placeholder Avenue<br />Sample City, 00000</p>
                </div>
              </div>
            </>
          )}

          {tab === 'profile' && (
            <form className="form-grid" onSubmit={(e) => e.preventDefault()} style={{ maxWidth: 520 }}>
              <h2 className="h3">Profile details</h2>
              <div className="field-row">
                <div className="field"><label htmlFor="pf">First name</label><input id="pf" className="input" defaultValue="Alex" /></div>
                <div className="field"><label htmlFor="pl">Last name</label><input id="pl" className="input" defaultValue="Morgan" /></div>
              </div>
              <div className="field"><label htmlFor="pe">Email</label><input id="pe" type="email" className="input" defaultValue="alex@example.com" /></div>
              <label className="check"><input type="checkbox" defaultChecked /> Send me updates about new arrivals</label>
              <button className="btn btn-primary" type="submit" style={{ justifySelf: 'start' }}>Save changes</button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
