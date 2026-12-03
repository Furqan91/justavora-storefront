import { useState } from 'react'
import { Icon } from '@/shared/components/Icon'
import { formatPrice } from '@/shared/lib/format'
import type { Quote } from '../types'

interface OfferSummaryProps {
  quote: Quote | undefined
  /** The code that has been applied, or empty. */
  code: string
  onCode: (code: string) => void
}

/** The discount code box and the offers that apply to this order. */
export function OfferSummary({ quote, code, onCode }: OfferSummaryProps) {
  const [typed, setTyped] = useState(code)
  const apply = () => onCode(typed.trim().toUpperCase())

  return (
    <div className="offer-box">
      <div className="offer-input">
        <input
          className="input"
          aria-label="Discount code"
          placeholder="Discount code"
          value={typed}
          maxLength={30}
          onChange={(e) => setTyped(e.target.value.toUpperCase())}
          // Enter applies the code; it must not place the order.
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); apply() } }}
        />
        {code && typed === code
          ? <button type="button" className="btn btn-soft btn-sm" onClick={() => { setTyped(''); onCode('') }}>Remove</button>
          : <button type="button" className="btn btn-soft btn-sm" disabled={!typed.trim()} onClick={apply}>Apply</button>}
      </div>
      {quote?.codeMessage && <p className="offer-msg" role="alert">{quote.codeMessage}</p>}
      {quote?.discounts.map((d) => (
        <div key={`${d.name}-${d.code}`} className="summary-row offer-line">
          <span><Icon name="check" size={15} /> {d.name}{d.code ? ` (${d.code})` : ''}</span>
          <span className="price">−{formatPrice(d.amount)}</span>
        </div>
      ))}
    </div>
  )
}
