import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ApiError } from '@/shared/api/httpClient'
import { Icon } from '@/shared/components/Icon'
import { formatPrice } from '@/shared/lib/format'
import { usePreorder, type PageProduct } from '../api/pagesApi'

interface PreorderDialogProps {
  slug: string
  product: PageProduct | null
  releaseDate: string | null
  onClose: () => void
}

/** A small form to reserve a product on a page that takes pre-orders. */
export function PreorderDialog({ slug, product, releaseDate, onClose }: PreorderDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (product && !dialog.open) dialog.showModal()
    if (!product && dialog.open) dialog.close()
  }, [product])

  return (
    <dialog ref={ref} className="dialog" aria-labelledby="preorder-title" onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      {/* Mounted only while open, so every product starts with an empty form. */}
      {product && <PreorderForm key={product.productId} slug={slug} product={product} releaseDate={releaseDate} onClose={onClose} />}
    </dialog>
  )
}

function PreorderForm({ slug, product, releaseDate, onClose }: { slug: string; product: PageProduct; releaseDate: string | null; onClose: () => void }) {
  const preorder = usePreorder(slug)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [note, setNote] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    preorder.mutate({
      productId: product.productId,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      quantity,
      note: note.trim() || undefined,
    })
  }

  const done = preorder.data
  const error = preorder.error
  const message = error instanceof ApiError && error.status === 429 ? 'Too many tries. Please wait a minute and try again.' : error?.message

  if (done) {
    return (
      <div className="dialog-body preorder-done">
        <span className="art" aria-hidden="true"><Icon name="check" size={28} /></span>
        <h2 className="h3" id="preorder-title">You're on the list!</h2>
        <p>
          We reserved <strong>{done.quantity} × {done.productName}</strong> for you at <strong>{formatPrice(done.unitPrice)}</strong> each
          ({formatPrice(done.total)} in total).
          {releaseDate && <> Expected {new Date(releaseDate).toLocaleDateString([], { dateStyle: 'long' })}.</>}
        </p>
        <p className="small muted">We'll email you to finish your order. You won't be charged until then.</p>
        <button type="button" className="btn btn-primary" onClick={onClose}>Done</button>
      </div>
    )
  }

  return (
    <form className="dialog-body" onSubmit={submit}>
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'start' }}>
        <div>
          <p className="eyebrow">Pre-order</p>
          <h2 className="h3" id="preorder-title">{product.name}</h2>
          <p className="price-line">
            <strong>{formatPrice(product.salePrice)}</strong>
            {product.discountPercent > 0 && <s>{formatPrice(product.price)}</s>}
          </p>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
      </div>

      {message && <p className="form-error" role="alert">{message}</p>}

      <div className="field">
        <label htmlFor="po-name">Your name</label>
        <input id="po-name" className="input" value={name} onChange={(e) => setName(e.target.value)} required maxLength={120} autoComplete="name" />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="po-email">Email</label>
          <input id="po-email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={200} autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="po-phone">Phone (optional)</label>
          <input id="po-phone" type="tel" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={40} autoComplete="tel" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="po-qty">Quantity</label>
        <input id="po-qty" type="number" className="input" min={1} max={20} value={quantity} onChange={(e) => setQuantity(Math.min(20, Math.max(1, Number(e.target.value) || 1)))} />
      </div>
      <div className="field">
        <label htmlFor="po-note">Note (optional)</label>
        <textarea id="po-note" className="textarea" style={{ minHeight: 70 }} value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} />
      </div>

      <button type="submit" className="btn btn-primary btn-lg" disabled={preorder.isPending}>
        {preorder.isPending ? 'Reserving…' : `Reserve · ${formatPrice(product.salePrice * quantity)}`}
      </button>
      <p className="small muted">No payment now. We'll contact you to complete your order when it's ready.</p>
    </form>
  )
}
