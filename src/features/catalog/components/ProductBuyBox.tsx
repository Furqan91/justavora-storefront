import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { useCart } from '@/features/cart'
import { useDisplay } from '@/features/display'
import { useWishlist } from '@/features/wishlist'
import { Breadcrumbs } from '@/shared/components/Breadcrumbs'
import { Icon } from '@/shared/components/Icon'
import { QuantityInput } from '@/shared/components/QuantityInput'
import { formatPrice } from '@/shared/lib/format'
import type { Product } from '@/shared/types/api'
import type { ProductChoice } from '../useProductChoice'
import {
  PREVIEW,
  previewDiscountPercent,
  previewRating,
  previewTags,
  previewViewers,
} from '../productPreview'

const shortText = (text: string | null) => {
  if (!text) return 'Everyday essentials made to last, chosen for quality and value.'
  return text.length > 150 ? `${text.slice(0, 147).trimEnd()}…` : text
}

/** The right-hand column: title, price, options, quantity, Add to cart and details. */
export function ProductBuyBox({ product, choice, onAsk }: { product: Product; choice: ProductChoice; onAsk: () => void }) {
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const { show } = useDisplay()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const { colors, sizes, color, size, setColor, setSize } = choice
  const [copied, setCopied] = useState(false)
  const guide = useRef<HTMLDialogElement>(null)
  const wished = has(product.id)
  const sample = {
    rating: PREVIEW && show('pdp.rating', product),
    salePrice: PREVIEW && show('pdp.salePrice', product),
    viewers: PREVIEW && show('pdp.viewers', product),
    ask: PREVIEW && show('pdp.askQuestion', product) && show('tab.questions', product),
    tags: PREVIEW && show('pdp.tags', product),
  }
  const anySample = sample.rating || sample.salePrice || sample.viewers || sample.tags
  const measured = sizes.filter((s) => s.details)
  const sizeGuide = show('pdp.sizeGuide', product) && measured.length > 0
  const showStock = show('pdp.stock', product)
  const showWishlist = show('pdp.wishlist', product)
  const showShare = show('pdp.share', product)
  const showSku = show('pdp.sku', product)
  const showCategory = show('pdp.category', product)

  const wasPrice = product.price / (1 - previewDiscountPercent / 100)
  const stock = product.isSoldOut
    ? { text: 'Sold out', cls: 'out' }
    : product.stockQuantity <= 5
      ? { text: `Only ${product.stockQuantity} left`, cls: 'low' }
      : { text: `${product.stockQuantity} in stock`, cls: '' }

  const add = () => {
    if (!choice.check()) return
    addItem(product, qty, choice.options)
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
      {show('pdp.breadcrumbs', product) && (
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: product.category.name, to: `/shop?category=${product.category.slug}` },
            { label: product.name },
          ]}
        />
      )}

      <h1 className="pdp-title">{product.name}</h1>
      {show('pdp.shortDescription', product) && <p className="pdp-short">{shortText(product.description)}</p>}

      {sample.rating && (
        <div className="rating-row">
          <span className="stars" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" size={16} filled />)}</span>
          <span className="small muted">{previewRating.score} · {previewRating.count} Reviews</span>
        </div>
      )}

      <div className="price-row">
        <span className="price pdp-price-now">{formatPrice(product.price)}</span>
        {sample.salePrice && <s className="pdp-price-was">{formatPrice(wasPrice)}</s>}
      </div>

      {sample.viewers && (
        <p className="viewers"><Icon name="eye" size={18} /> <strong>{previewViewers(product.id)}</strong> people are looking at this product</p>
      )}

      {colors.length > 0 && (
        <div className="opt-group" id="opt-colour">
          <div className="opt-head"><span className="label">Colour</span>{color && <span className="muted small">{color}</span>}</div>
          <div className="swatches" role="group" aria-label="Colour">
            {colors.map((c) => (
              <button key={c.name} type="button" className="swatch" style={{ background: c.hex }} aria-pressed={color === c.name} aria-label={c.name} title={c.name} onClick={() => setColor(c.name)} />
            ))}
          </div>
        </div>
      )}

      {sizes.length > 0 && (
        <div className="opt-group">
          <div className="opt-head"><span className="label">Size</span>{size && <span className="muted small">{size}</span>}</div>
          <div className="size-chips" role="group" aria-label="Size">
            {sizes.map((s) => (
              <button key={s.name} type="button" className="size-chip" aria-pressed={size === s.name} onClick={() => setSize(s.name)}>{s.name}</button>
            ))}
          </div>
        </div>
      )}

      {choice.message && <p className="offer-msg" role="alert">{choice.message}</p>}

      {(sizeGuide || showStock) && <div className="stock-row">
        {sizeGuide && <button type="button" className="text-btn" onClick={() => guide.current?.showModal()}><Icon name="ruler" size={16} /> Size guide</button>}
        {showStock && <span className={stock.cls ? `stock ${stock.cls}` : 'stock'}>{stock.text}</span>}
      </div>}

      <div className="buy-stack">
        {!product.isSoldOut && <QuantityInput wide value={qty} max={product.stockQuantity} onChange={setQty} />}
        <button className="btn btn-primary btn-block btn-lg" disabled={product.isSoldOut} onClick={add}>
          {product.isSoldOut ? 'Sold out' : added ? <><Icon name="check" size={18} /> Added to cart</> : 'Add to cart'}
        </button>
      </div>

      {(showWishlist || sample.ask || showShare) && <div className="action-links">
        {showWishlist && <button type="button" className={wished ? 'text-btn on' : 'text-btn'} aria-pressed={wished} onClick={() => toggle(product)}>
          <Icon name="heart" size={18} filled={wished} /> Wishlist
        </button>}
        {sample.ask && <button type="button" className="text-btn" onClick={onAsk}><Icon name="chat" size={18} /> Ask question</button>}
        {showShare && <button type="button" className="text-btn" onClick={share}><Icon name="share" size={18} /> {copied ? 'Link copied' : 'Share'}</button>}
      </div>}

      {(showSku || showCategory || sample.tags) && <dl className="meta-list">
        {showSku && <div><dt>SKU</dt><dd>JA-{product.id.slice(-6).toUpperCase()}</dd></div>}
        {showCategory && <div><dt>Category</dt><dd><Link to={`/shop?category=${product.category.slug}`} className="link">{product.category.name}</Link></dd></div>}
        {sample.tags && <div><dt>Tags</dt><dd>{previewTags.join(', ')}</dd></div>}
      </dl>}

      {anySample && (
        <p className="notice">
          <Icon name="info" size={18} />
          <span>Design preview: ratings, sale price and tags are sample content.</span>
        </p>
      )}

      {sizeGuide && (
        <dialog ref={guide} className="dialog" aria-labelledby="size-guide-title" onClick={(e) => e.target === e.currentTarget && guide.current?.close()}>
          <div className="dialog-body">
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h2 className="h3" id="size-guide-title">Size guide</h2>
              <button type="button" className="icon-btn" aria-label="Close size guide" onClick={() => guide.current?.close()}><Icon name="close" size={20} /></button>
            </div>
            <table className="size-table">
              <thead><tr><th>Size</th><th>Measurement</th></tr></thead>
              <tbody>
                {measured.map((s) => <tr key={s.name}><td>{s.name}</td><td>{s.details}</td></tr>)}
              </tbody>
            </table>
          </div>
        </dialog>
      )}
    </div>
  )
}
