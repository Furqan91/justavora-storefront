import { useState, type FormEvent } from 'react'
import { useDisplay } from '@/features/display'
import { Icon } from '@/shared/components/Icon'
import { deliverySummary, useDeliveryInfo } from '@/shared/api/delivery'
import type { Product } from '@/shared/types/api'
import { PREVIEW, previewQuestions, previewRating, previewReviews } from '../productPreview'

export type TabId = 'description' | 'info' | 'reviews' | 'questions'

interface ProductTabsProps {
  product: Product
  tab: TabId
  onTab: (tab: TabId) => void
}

const Stars = ({ n }: { n: number }) => (
  <span className="stars" aria-label={`${n} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" size={15} filled={i < n} />)}
  </span>
)

/** Description / Additional info / Reviews / Questions, laid out as a side list of tabs and a content panel. */
export function ProductTabs({ product, tab: requested, onTab }: ProductTabsProps) {
  const [asked, setAsked] = useState(false)
  const { show } = useDisplay()
  const rates = useDeliveryInfo().data

  const tabs: { id: TabId; label: string }[] = [
    ...(show('tab.description', product) ? [{ id: 'description' as TabId, label: 'Description' }] : []),
    ...(show('tab.info', product) ? [{ id: 'info' as TabId, label: 'Additional Info' }] : []),
    ...(PREVIEW && show('tab.reviews', product) ? [{ id: 'reviews' as TabId, label: `Reviews (${previewRating.count})` }] : []),
    ...(PREVIEW && show('tab.questions', product) ? [{ id: 'questions' as TabId, label: 'Questions' }] : []),
  ]
  // If the chosen tab is hidden, fall back to the first one that is shown.
  const tab = tabs.some((t) => t.id === requested) ? requested : tabs[0]?.id
  const showDelivery = show('tab.delivery', product)

  const availability = product.isSoldOut ? 'Sold out' : product.stockQuantity <= 5 ? `Only ${product.stockQuantity} left` : 'In stock'

  const ask = (e: FormEvent) => {
    e.preventDefault()
    setAsked(true)
  }

  if (!tab) return null

  return (
    <section className="pdp-tabs" aria-label="Product information">
      <div className="tab-list" role="tablist" aria-label="Product information">
        {tabs.map((t) => (
          <button key={t.id} id={`tab-${t.id}`} role="tab" type="button" aria-selected={tab === t.id} aria-controls={`panel-${t.id}`} onClick={() => onTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="tab-panel" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0}>
        {tab === 'description' && (
          <div className="prose-sm">
            <p>{product.description ?? 'Everyday essentials made to last, chosen for quality and value.'}</p>
            <h3 className="h3">Information</h3>
            <ul className="bullets">
              <li>Collection: {product.category.name}</li>
              <li>Availability: {availability}</li>
              {showDelivery && rates && <li>{deliverySummary(rates)}</li>}
              {showDelivery && <li>30-day easy returns</li>}
            </ul>
          </div>
        )}

        {tab === 'info' && (
          <dl className="info-table">
            {show('pdp.sku', product) && <div><dt>SKU</dt><dd>JA-{product.id.slice(-6).toUpperCase()}</dd></div>}
            {show('pdp.category', product) && <div><dt>Collection</dt><dd>{product.category.name}</dd></div>}
            {show('pdp.stock', product) && <div><dt>Availability</dt><dd>{availability}</dd></div>}
            {showDelivery && <div><dt>Delivery</dt><dd>3–7 working days</dd></div>}
            {showDelivery && <div><dt>Returns</dt><dd>Free within 30 days</dd></div>}
          </dl>
        )}

        {tab === 'reviews' && PREVIEW && (
          <div className="stack stack-md">
            <div className="row" style={{ gap: '1rem' }}>
              <strong className="h2">{previewRating.score}</strong>
              <div><Stars n={5} /><p className="small muted">Based on {previewRating.count} sample reviews</p></div>
            </div>
            <ul className="review-list">
              {previewReviews.map((r) => (
                <li key={r.name}>
                  <div className="row" style={{ justifyContent: 'space-between' }}><strong>{r.name}</strong><span className="small muted">{r.date}</span></div>
                  <Stars n={r.rating} />
                  <p>{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === 'questions' && PREVIEW && (
          <div className="stack stack-md">
            <ul className="review-list">
              {previewQuestions.map((x) => (
                <li key={x.q}><strong>{x.q}</strong><p className="muted">{x.a}</p></li>
              ))}
            </ul>
            <form className="form-grid" onSubmit={ask}>
              <div className="field">
                <label htmlFor="question">Ask a question</label>
                <textarea id="question" className="textarea" style={{ minHeight: 100 }} required />
              </div>
              <button className="btn btn-primary" type="submit" style={{ justifySelf: 'start' }}>Send question</button>
              {asked && <p className="notice" role="status"><Icon name="info" size={18} /><span>Design preview: questions are not sent yet.</span></p>}
            </form>
          </div>
        )}
      </div>
    </section>
  )
}
