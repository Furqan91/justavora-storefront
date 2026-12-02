import { Link } from 'react-router'
import { PromoBanner, useBanners } from '@/features/banners'
import { ProductCard, useCategories, useProducts } from '@/features/catalog'
import { PostCard } from '@/features/content'
import { Icon } from '@/shared/components/Icon'
import { QueryState } from '@/shared/components/QueryState'
import { ProductGridSkeleton } from '@/shared/components/Skeletons'
import { posts, testimonials } from '@/shared/content/site'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'
import { HeroSlider } from '../components/HeroSlider'
import { TrustStrip } from '../components/TrustStrip'

export function HomePage() {
  useDocumentTitle()
  const categories = useCategories()
  const arrivals = useProducts({ pageSize: 12 })
  const promoBanner = useBanners('home-promo').data?.find((b) => b.imageUrl)

  return (
    <>
      {/* Hero */}
      <HeroSlider />

      {/* Trust */}
      <TrustStrip />

      {/* Categories */}
      <section className="section-tight container" aria-labelledby="cats-h">
        <div className="section-head">
          <div><p className="eyebrow">Collections</p><h2 className="h2" id="cats-h">Shop by category</h2></div>
          <Link to="/shop" className="arrow-link">View all <Icon name="arrowRight" size={18} /></Link>
        </div>
        <QueryState isLoading={categories.isLoading} error={categories.error}>
          <div className="cat-grid">
            {categories.data?.slice(0, 8).map((c, i) => (
              <Link key={c.id} to={`/shop?category=${c.slug}`} className={`cat-tile tone-${i % 6}`}>
                <div>
                  <h3>{c.name}</h3>
                  {c.description && <p className="small muted" style={{ marginTop: 6 }}>{c.description}</p>}
                </div>
                <span className="go"><Icon name="arrowUpRight" size={18} /></span>
              </Link>
            ))}
          </div>
        </QueryState>
      </section>

      {/* New arrivals */}
      <section className="section-tight container" aria-labelledby="new-h">
        <div className="section-head">
          <div><p className="eyebrow">Just landed</p><h2 className="h2" id="new-h">New arrivals</h2></div>
          <Link to="/shop" className="arrow-link">Shop all <Icon name="arrowRight" size={18} /></Link>
        </div>
        <QueryState isLoading={arrivals.isLoading} error={arrivals.error} loading={<ProductGridSkeleton count={12} />}>
          <div className="grid-products">
            {arrivals.data?.items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </QueryState>
      </section>

      {/* Promo: a banner from the admin (Banners, "Home page: promo banner"), or the built-in offer when there is none */}
      {promoBanner ? (
        <section className="section-tight container" aria-label="Featured offer">
          <PromoBanner banner={promoBanner} />
        </section>
      ) : (
      <section className="section-tight container" aria-label="Featured offer">
        <div className="promo">
          <div className="stack stack-md">
            <p className="eyebrow">Free delivery over $50</p>
            <h2 className="h1">A clean home, a clear mind.</h2>
            <p>Stock up on cleaning and laundry essentials and we'll deliver them free when you spend $50 or more.</p>
            <Link to="/shop?category=cleaning" className="btn btn-light" style={{ justifySelf: 'start' }}>Shop cleaning <Icon name="arrowRight" size={18} /></Link>
          </div>
          <div className="promo-art" aria-hidden="true">
            <img src="/products/dish-soap-500ml.svg" alt="" />
            <img src="/products/microfibre-cloths-6-pack.svg" alt="" />
            <img src="/products/multi-surface-cleaner-750ml.svg" alt="" />
          </div>
        </div>
      </section>
      )}

      {/* Testimonials */}
      <section className="section-tight container" aria-labelledby="love-h">
        <div className="section-head"><div><p className="eyebrow">Reviews</p><h2 className="h2" id="love-h">Loved by happy homes</h2></div></div>
        <div className="quote-grid">
          {testimonials.map((t) => (
            <figure key={t.name} className="quote">
              <div className="stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" size={18} filled />)}</div>
              <blockquote>{t.text}</blockquote>
              <footer><span className="avatar">{t.name[0]}</span><span><strong>{t.name}</strong><br /><span className="muted">{t.city}</span></span></footer>
            </figure>
          ))}
        </div>
      </section>

      {/* Journal */}
      <section className="section-tight container" aria-labelledby="journal-h">
        <div className="section-head">
          <div><p className="eyebrow">Journal</p><h2 className="h2" id="journal-h">Ideas for a better home</h2></div>
          <Link to="/journal" className="arrow-link">Read more <Icon name="arrowRight" size={18} /></Link>
        </div>
        <div className="post-grid">{posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </section>
    </>
  )
}
