import { useState, type FormEvent } from 'react'
import { Icon, type IconName } from '@/shared/components/Icon'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'

// Placeholder contact details: replace with the real ones before launch.
const contacts: { icon: IconName; title: string; lines: string[] }[] = [
  { icon: 'mail', title: 'Email', lines: ['hello@justavora.example'] },
  { icon: 'phone', title: 'Phone', lines: ['+1 (555) 010-0199', 'Mon–Sat, 9am–6pm'] },
  { icon: 'pin', title: 'Visit', lines: ['123 Example Street', 'Sample City, 00000'] },
]

export function ContactPage() {
  useDocumentTitle('Contact us')
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="container">
      <div className="page-head">
        <p className="eyebrow">Contact</p>
        <h1>We'd love to hear from you.</h1>
        <p className="lead">Questions about an order, a product or a return? Send us a message and we'll reply within one working day.</p>
      </div>

      <div className="contact-grid" style={{ paddingBottom: 'var(--section-y)' }}>
        <div className="stack stack-sm">
          {contacts.map((c) => (
            <div key={c.title} className="info-card">
              <span className="ico"><Icon name={c.icon} size={20} /></span>
              <div>
                <strong>{c.title}</strong>
                {c.lines.map((l) => <p key={l} className="muted">{l}</p>)}
              </div>
            </div>
          ))}
        </div>

        <form className="panel form-grid" onSubmit={submit}>
          <div className="field-row">
            <div className="field"><label htmlFor="cn">Name</label><input id="cn" className="input" autoComplete="name" required /></div>
            <div className="field"><label htmlFor="ce">Email</label><input id="ce" type="email" className="input" autoComplete="email" required /></div>
          </div>
          <div className="field">
            <label htmlFor="cs">Topic</label>
            <select id="cs" className="select" defaultValue="order">
              <option value="order">An existing order</option>
              <option value="product">A product question</option>
              <option value="return">Returns &amp; refunds</option>
              <option value="other">Something else</option>
            </select>
          </div>
          <div className="field"><label htmlFor="cm">Message</label><textarea id="cm" className="textarea" required /></div>
          <button className="btn btn-primary" type="submit" style={{ justifySelf: 'start' }}>Send message</button>
          {sent && (
            <div className="notice" role="status">
              <Icon name="info" size={18} />
              <span>Design preview: the contact form isn't connected yet, so this message was not sent.</span>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
