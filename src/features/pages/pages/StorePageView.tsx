import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { NotFoundPage } from '@/features/content'
import { ApiError } from '@/shared/api/httpClient'
import { Icon } from '@/shared/components/Icon'
import { QueryState } from '@/shared/components/QueryState'
import { ProductGridSkeleton } from '@/shared/components/Skeletons'
import { Media } from '@/shared/components/Media'
import { assetUrl } from '@/shared/lib/assetUrl'
import { secondPicture } from '@/shared/lib/media'
import { formatPrice } from '@/shared/lib/format'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { useStorePage, type PageProduct } from '../api/pagesApi'
import { Countdown } from '../components/Countdown'
import { PreorderDialog } from '../components/PreorderDialog'

/** A page built in the admin: a hero, an optional launch countdown and a grid of chosen products. */
export function StorePageView() {
  const { slug } = useParams()
  const page = useStorePage(slug)
  const [choice, setChoice] = useState<PageProduct | null>(null)
  useDocumentTitle(page.data?.title)

  if (page.error instanceof ApiError && page.error.status === 404) return <NotFoundPage />

  const data = page.data

  return (
    <>
      <QueryState isLoading={page.isLoading} error={page.error} loading={<div className="container"><ProductGridSkeleton count={8} /></div>}>
        {data && (
          <>
            <section className="container sp-hero-wrap" aria-labelledby="sp-h">
              <div className={data.imageUrl ? 'sp-hero has-img' : 'sp-hero'}>
                {data.imageUrl && <Media src={data.imageUrl} eager />}
                <div className="sp-hero-text">
                  {data.eyebrow && <p className="eyebrow">{data.eyebrow}</p>}
                  <h1 id="sp-h">{data.heading}</h1>
                  {data.description && <p className="lead">{data.description}</p>}
                  {data.discountPercent ? <span className="sp-offer">{data.discountPercent}% off{data.preorderEnabled ? ' when you pre-order' : ''}</span> : null}
                  {data.releaseDate && <Countdown to={data.releaseDate} />}
                </div>
              </div>
            </section>

            <section className="container section-tight" aria-label={data.title}>
              {data.products.length === 0 ? (
                <div className="state-box"><strong>New products are on the way.</strong><span className="small">Check back soon.</span></div>
              ) : (
                <div className="grid-products sp-grid">
                  {data.products.map((p) => (
                    <article key={p.productId} className="product-card sp-card">
                      <div className="product-media">
                        {p.imageUrl && <img src={assetUrl(p.imageUrl)} alt="" loading="lazy" />}
                        {secondPicture(p.imageUrls) && <img className="hover-img" src={assetUrl(secondPicture(p.imageUrls))} alt="" loading="lazy" />}
                        <div className="badges">
                          {p.discountPercent > 0 && <span className="badge badge-sale">−{Number(p.discountPercent)}%</span>}
                          {!p.isProductVisible && <span className="badge badge-dark">Coming soon</span>}
                        </div>
                      </div>
                      <div className="product-info">
                        <span className="cat">{p.categoryName}</span>
                        <span className="name">{p.name}</span>
                        <span className="price">
                          {formatPrice(p.salePrice)}
                          {p.discountPercent > 0 && <s className="was">{formatPrice(p.price)}</s>}
                        </span>
                        {data.preorderEnabled ? (
                          <button type="button" className="btn btn-primary btn-sm sp-cta" onClick={() => setChoice(p)}>
                            <Icon name="check" size={16} /> Pre-order
                          </button>
                        ) : p.isProductVisible && p.stockQuantity > 0 ? (
                          <Link to={`/products/${p.slug}`} className="btn btn-outline btn-sm sp-cta">View product <Icon name="arrowRight" size={16} /></Link>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </QueryState>
      {data && <PreorderDialog slug={data.slug} product={choice} releaseDate={data.releaseDate} onClose={() => setChoice(null)} />}
    </>
  )
}
