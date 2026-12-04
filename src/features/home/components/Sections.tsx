import { Link } from 'react-router'
import { BannerLink, BannerPicture } from '@/features/banners'
import { ProductCard, useCategories, useProducts } from '@/features/catalog'
import { Icon } from '@/shared/components/Icon'
import { Media } from '@/shared/components/Media'
import { QueryState } from '@/shared/components/QueryState'
import { ProductGridSkeleton } from '@/shared/components/Skeletons'
import { list, num, str } from '../layout/types'
import { CategoryCarousel } from './CategoryCarousel'

type Props = { id: string; settings: Record<string, unknown> }

const picture = (image: string, mobile = '') => ({ imageUrl: image, mobileImageUrl: mobile || null })

export function CategoriesSection({ id, settings }: Props) {
  const categories = useCategories()
  return (
    <section className="section-tight container cats-section" aria-labelledby={`${id}-h`}>
      <div className="cats-head">
        <div>
          <h2 className="cats-title" id={`${id}-h`}>{str(settings, 'title')}</h2>
          {str(settings, 'text') && <p className="cats-sub">{str(settings, 'text')}</p>}
        </div>
        {str(settings, 'linkLabel') && <Link to="/shop" className="cats-all">{str(settings, 'linkLabel')}</Link>}
      </div>
      <QueryState isLoading={categories.isLoading} error={categories.error}>
        {categories.data && <CategoryCarousel categories={categories.data} />}
      </QueryState>
    </section>
  )
}

/** Used round the spinning badge when no text is given. */
const BADGE_TEXT = 'Just Avora · Home essentials'

/** Picture on one half, a yellow panel with text on the other. */
export function SplitSection({ id, settings }: Props) {
  const ring = `${str(settings, 'badge') || BADGE_TEXT} · `
  const image = str(settings, 'image')
  return (
    <section className="section-tight container" aria-labelledby={`${id}-h`}>
      <div className="duo">
        <div className="duo-pic">{image && <BannerPicture banner={picture(image)} className="duo-img" />}</div>
        <div className="duo-panel">
          <div className="duo-copy">
            <span className="duo-badge" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <defs><path id={`${id}-ring`} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                {/* textLength = the circle's length, so the words always meet up exactly */}
                <text><textPath href={`#${id}-ring`} textLength="238" lengthAdjust="spacing">{ring}</textPath></text>
              </svg>
              <Icon name="arrowUpRight" size={22} />
            </span>
            <h2 className="duo-title" id={`${id}-h`}>{str(settings, 'title')}</h2>
            {str(settings, 'text') && <p className="duo-text">{str(settings, 'text')}</p>}
            {str(settings, 'link') && str(settings, 'buttonLabel') && <BannerLink to={str(settings, 'link')} className="feature-btn duo-btn">{str(settings, 'buttonLabel')}</BannerLink>}
          </div>
        </div>
      </div>
    </section>
  )
}

export function ProductsSection({ id, settings }: Props) {
  const source = str(settings, 'source') || 'newest'
  const count = Math.min(24, num(settings, 'count', 12))
  const category = source !== 'newest' && source !== 'top-selling' ? source : undefined
  const products = useProducts({ pageSize: count, category, topSelling: source === 'top-selling' || undefined })
  const more = source === 'top-selling' ? '/top-selling' : category ? `/shop?category=${category}` : '/shop'
  return (
    <section className="section-tight container" aria-labelledby={`${id}-h`}>
      <div className="section-head">
        <div>
          {str(settings, 'eyebrow') && <p className="eyebrow">{str(settings, 'eyebrow')}</p>}
          <h2 className="h2" id={`${id}-h`}>{str(settings, 'title')}</h2>
        </div>
        <Link to={more} className="arrow-link">Shop all <Icon name="arrowRight" size={18} /></Link>
      </div>
      <QueryState isLoading={products.isLoading} error={products.error} loading={<ProductGridSkeleton count={count} />}>
        <div className="grid-products">{products.data?.items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </QueryState>
    </section>
  )
}

/** The drawings the offer block starts with. */
const OFFER_PICTURES = ['/products/dish-soap-500ml.svg', '/products/microfibre-cloths-6-pack.svg', '/products/multi-surface-cleaner-750ml.svg']

/** The wide offer block: your background picture if you add one, otherwise a plain panel with up to three pictures beside the text. */
export function PromoSection({ id, settings }: Props) {
  const image = str(settings, 'image')
  const pictures = settings.art === undefined ? OFFER_PICTURES : list(settings, 'art').map((a) => str(a, 'image')).filter(Boolean).slice(0, 3)
  const copy = (
    <>
      {str(settings, 'eyebrow') && <p className="eyebrow">{str(settings, 'eyebrow')}</p>}
      <h2 className="h1" id={`${id}-h`}>{str(settings, 'title')}</h2>
      {str(settings, 'text') && <p>{str(settings, 'text')}</p>}
      {str(settings, 'link') && str(settings, 'buttonLabel') && (
        <BannerLink to={str(settings, 'link')} className="btn btn-light">{str(settings, 'buttonLabel')} <Icon name="arrowRight" size={18} /></BannerLink>
      )}
    </>
  )
  return (
    <section className="section-tight container" aria-labelledby={`${id}-h`}>
      {image ? (
        <div className="promo-banner promo-promo">
          <Media className="promo-img" src={image} />
          <div className="promo-shade" aria-hidden="true" />
          <div className="promo-copy">{copy}</div>
        </div>
      ) : (
        <div className={pictures.length ? 'promo' : 'promo no-art'}>
          <div className="stack stack-md" style={{ justifyItems: 'start' }}>{copy}</div>
          {pictures.length > 0 && (
            <div className={`promo-art count-${pictures.length}`} aria-hidden="true">
              {pictures.map((src, i) => <Media key={`${src}-${i}`} src={src} />)}
            </div>
          )}
        </div>
      )}
    </section>
  )
}

export function FeatureSection({ id, settings }: Props) {
  const image = str(settings, 'image')
  return (
    <section className="section-tight container" aria-labelledby={`${id}-h`}>
      <div className="feature">
        {image && <BannerPicture banner={picture(image, str(settings, 'mobileImage'))} className="feature-img" />}
        <div className="feature-copy">
          {str(settings, 'eyebrow') && <p className="feature-eyebrow">{str(settings, 'eyebrow')}</p>}
          <h2 className="feature-title" id={`${id}-h`}>{str(settings, 'title')}</h2>
          {str(settings, 'text') && <p className="feature-sub">{str(settings, 'text')}</p>}
          {str(settings, 'link') && str(settings, 'buttonLabel') && <BannerLink to={str(settings, 'link')} className="feature-btn">{str(settings, 'buttonLabel')}</BannerLink>}
        </div>
      </div>
    </section>
  )
}

export function TilesSection({ settings }: Props) {
  const tiles = list(settings, 'items')
  if (tiles.length === 0) return null
  return (
    <section className="section-tight container features" aria-label="Featured">
      <ul className="tiles">
        {tiles.map((t, i) => (
          <li key={i} className="tile">
            {str(t, 'image') && <BannerPicture banner={picture(str(t, 'image'))} className="tile-img" />}
            <div className="tile-copy">
              {str(t, 'eyebrow') && <p className="feature-eyebrow">{str(t, 'eyebrow')}</p>}
              <h3 className="tile-title">{str(t, 'title')}</h3>
              {str(t, 'link') && str(t, 'buttonLabel') && (
                // The whole tile is clickable: the link stretches over it.
                <BannerLink to={str(t, 'link')} className="tile-btn" aria-label={`${str(t, 'buttonLabel')}: ${str(t, 'title')}`}>{str(t, 'buttonLabel')}</BannerLink>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function TestimonialsSection({ id, settings }: Props) {
  const quotes = list(settings, 'items')
  return (
    <section className="section-tight container" aria-labelledby={`${id}-h`}>
      <div className="section-head">
        <div>
          {str(settings, 'eyebrow') && <p className="eyebrow">{str(settings, 'eyebrow')}</p>}
          <h2 className="h2" id={`${id}-h`}>{str(settings, 'title')}</h2>
        </div>
      </div>
      <div className="quote-grid">
        {quotes.map((q, i) => (
          <figure key={i} className="quote">
            <div className="stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, n) => <Icon key={n} name="star" size={18} filled />)}</div>
            <blockquote>{str(q, 'text')}</blockquote>
            <footer><span className="avatar">{str(q, 'name')[0]}</span><span><strong>{str(q, 'name')}</strong><br /><span className="muted">{str(q, 'city')}</span></span></footer>
          </figure>
        ))}
      </div>
    </section>
  )
}

export function TextSection({ id, settings }: Props) {
  return (
    <section className="section-tight container" aria-labelledby={`${id}-h`}>
      <div className="text-block">
        {str(settings, 'eyebrow') && <p className="eyebrow">{str(settings, 'eyebrow')}</p>}
        <h2 className="h2" id={`${id}-h`}>{str(settings, 'title')}</h2>
        {str(settings, 'text') && <p>{str(settings, 'text')}</p>}
        {str(settings, 'link') && str(settings, 'buttonLabel') && <BannerLink to={str(settings, 'link')} className="feature-btn">{str(settings, 'buttonLabel')}</BannerLink>}
      </div>
    </section>
  )
}

export function ImageSection({ settings, preview = false }: Props & { preview?: boolean }) {
  const image = str(settings, 'image')
  if (!image) return preview ? <section className="section-tight container"><div className="image-block empty-block">Add a picture to this section</div></section> : null
  const img = <BannerPicture banner={picture(image, str(settings, 'mobileImage'))} alt={str(settings, 'alt')} />
  return (
    <section className="section-tight container" aria-label={str(settings, 'alt') || 'Picture'}>
      <div className="image-block">{str(settings, 'link') ? <BannerLink to={str(settings, 'link')} aria-label={str(settings, 'alt') || 'Open'}>{img}</BannerLink> : img}</div>
    </section>
  )
}
