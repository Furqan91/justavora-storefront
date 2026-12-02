import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { useCart } from '@/features/cart'
import { useWishlist } from '@/features/wishlist'
import { Breadcrumbs } from '@/shared/components/Breadcrumbs'
import { Icon } from '@/shared/components/Icon'
import { QuantityInput } from '@/shared/components/QuantityInput'
import { formatPrice } from '@/shared/lib/format'
import type { Product } from '@/shared/types/api'
import {
  PREVIEW,
  previewColors,
  previewDiscountPercent,
  previewRating,
  previewSizes,
  previewTags,
  previewViewers,
} from '../productPreview'

const shortText = (text: string | null) => {
  if (!text) return 'Everyday essentials made to last, chosen for quality and value.'
  return text.length > 150 ? `${text.slice(0, 147).trimEnd()}…` : text
}

/** The right-hand column: title, price, options, quantity, Add to cart and details. */
export function ProductBuyBox({ product, onAsk }: { product: Product; onAsk: () => void }) {
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [color, setColor] = useState<string | null>(null)
  const [size, setSize] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const guide = useRef<HTMLDialogElement>(null)
  const wished = has(product.id)

  const wasPrice = product.price / (1 - previewDiscountPercent / 100)
  const stock = product.isSoldOut
    ? { text: 'Sold out', cls: 'out' }
    : product.stockQuantity <= 5
      ? { text: `Only ${product.stockQuantity} left`, cls: 'low' }
      : { text: `${product.stockQuantity} in stock`, cls: '' }

  const add = () => {
    addItem(product, qty)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1800)
  }

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url })
      } else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        window.setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      // Sharing was cancelled or is not allowed: nothing to do.
    }
  }

  return (
    <div className="pdp-info">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: product.category.name, to: `/shop?category=${product.category.slug}` },
          { label: product.name },
        ]}
      />

      <h1 className="pdp-title">{product.name}</h1>
      <p className="pdp-short">{shortText(product.description)}</p>

      {PREVIEW && (
        <div className="rating-row">
          <span className="stars" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" size={16} filled />)}</span>
          <span className="small muted">{previewRating.score} · {previewRating.count} Reviews</span>
        </div>
      )}

      <div className="price-row">
        <span className="price pdp-price-now">{formatPrice(product.price)}</span>
        {PREVIEW && <s className="pdp-price-was">{formatPrice(wasPrice)}</s>}
      </div>

      {PREVIEW && (
        <p className="viewers"><Icon name="eye" size={18} /> <strong>{previewViewers(product.id)}</strong> people are looking at this product</p>
      )}

      {PREVIEW && (
        <>
          <div className="opt-group">
            <div className="opt-head"><span className="label">Colour</span>{color && <span className="muted small">{color}</span>}</div>
            <div className="swatches" role="group" aria-label="Colour">
              {previewColors.map((c) => (
                <button key={c.name} type="button" className="swatch" style={{ background: c.hex }} aria-pressed={color === c.name} aria-label={c.name} title={c.name} onClick={() => setColor(c.name)} />
              ))}
            </div>
            {color && <button type="button" className="clear-link" onClick={() => setColor(null)}><Icon name="close" size={12} /> Clear</button>}
          </div>

          <div className="opt-group">
            <div className="opt-head"><span className="label">Size</span>{size && <span className="muted small">{size}</span>}</div>
            <div className="size-chips" role="group" aria-label="Size">
              {previewSizes.map((s) => (
                <button key={s} type="button" className="size-chip" aria-pressed={size === s} onClick={() => setSize(s)}>{s}</button>
              ))}
            </div>
            {size && <button type="button" className="clear-link" onClick={() => setSize(null)}><Icon name="close" size={12} /> Clear</button>}
          </div>
        </>
      )}

      <div className="stock-row">
        {PREVIEW && <button type="button" className="text-btn" onClick={() => guide.current?.showModal()}><Icon name="ruler" size={16} /> Size guide</button>}
        <span className={stock.cls ? `stock ${stock.cls}` : 'stock'}>{stock.text}</span>
      </div>

      <div className="buy-stack">
        {!product.isSoldOut && <QuantityInput wide value={qty} max={product.stockQuantity} onChange={setQty} />}
        <button className="btn btn-primary btn-block btn-lg" disabled={product.isSoldOut} onClick={add}>
          {product.isSoldOut ? 'Sold out' : added ? <><Icon name="check" size={18} /> Added to cart</> : 'Add to cart'}
        </button>
      </div>

      <div className="action-links">
        <button type="button" className={wished ? 'text-btn on' : 'text-btn'} aria-pressed={wished} onClick={() => toggle(product)}>
          <Icon name="heart" size={18} filled={wished} /> Wishlist
        </button>
        {PREVIEW && <button type="button" className="text-btn" onClick={onAsk}><Icon name="chat" size={18} /> Ask question</button>}
        <button type="button" className="text-btn" onClick={share}><Icon name="share" size={18} /> {copied ? 'Link copied' : 'Share'}</button>
      </div>

      <dl className="meta-list">
        <div><dt>SKU</dt><dd>JA-{product.id.slice(-6).toUpperCase()}</dd></div>
        <div><dt>Category</dt><dd><Link to={`/shop?category=${product.category.slug}`} className="link">{product.category.name}</Link></dd></div>
        {PREVIEW && <div><dt>Tags</dt><dd>{previewTags.join(', ')}</dd></div>}
      </dl>

      {PREVIEW && (
        <p className="notice">
          <Icon name="info" size={18} />
          <span>Design preview: ratings, sale price, colours, sizes and tags are sample content. Choosing them does not change your order yet.</span>
        </p>
      )}

      {PREVIEW && (
        <dialog ref={guide} className="dialog" aria-labelledby="size-guide-title" onClick={(e) => e.target === e.currentTarget && guide.current?.close()}>
          <div className="dialog-body">
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h2 className="h3" id="size-guide-title">Size guide</h2>
              <button type="button" className="icon-btn" aria-label="Close size guide" onClick={() => guide.current?.close()}><Icon name="close" size={20} /></button>
            </div>
            <p className="muted small">Sample sizes. Choose the size that fits your space best.</p>
            <table className="size-table">
              <thead><tr><th>Size</th><th>Width</th><th>Height</th></tr></thead>
              <tbody>
                <tr><td>Small</td><td>20 cm</td><td>15 cm</td></tr>
                <tr><td>Medium</td><td>28 cm</td><td>22 cm</td></tr>
                <tr><td>Large</td><td>36 cm</td><td>30 cm</td></tr>
              </tbody>
            </table>
          </div>
        </dialog>
      )}
    </div>
  )
}
