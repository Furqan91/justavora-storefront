import { Icon } from '@/shared/components/Icon'
import { useBanners, type Banner } from '../api/bannersApi'
import { BannerLink } from './BannerLink'
import { BannerPicture } from './BannerPicture'

/** One wide banner. Used in the middle of the home page and above the product lists. */
export function PromoBanner({ banner, variant = 'promo' }: { banner: Banner; variant?: 'promo' | 'page' }) {
  if (!banner.imageUrl) return null
  const overlay = banner.style === 'overlay'

  return (
    <section className={`promo-banner promo-${variant}${banner.mobileImageUrl ? ' has-mobile' : ''}`} aria-label={overlay ? undefined : banner.title}>
      <BannerPicture banner={banner} className="promo-img" alt={overlay ? '' : banner.title} />
      {overlay ? (
        <>
          <div className="promo-shade" aria-hidden="true" />
          <div className="promo-copy">
            <h2 className="promo-title">{banner.title}</h2>
            {banner.subtitle && <p>{banner.subtitle}</p>}
            {banner.linkUrl && banner.buttonLabel && (
              <BannerLink to={banner.linkUrl} className="btn btn-light">{banner.buttonLabel} <Icon name="arrowRight" size={18} /></BannerLink>
            )}
          </div>
        </>
      ) : (
        banner.linkUrl && <BannerLink to={banner.linkUrl} className="promo-fill" aria-label={banner.title} />
      )}
    </section>
  )
}

/** The banner above the product lists (managed in the admin: Banners, "Products and Top Selling pages"). */
export function ShopTopBanner() {
  const { data } = useBanners('shop-top')
  const banner = data?.[0]
  if (!banner) return null
  return (
    <div className="shop-banner-wrap">
      <PromoBanner banner={banner} variant="page" />
    </div>
  )
}
