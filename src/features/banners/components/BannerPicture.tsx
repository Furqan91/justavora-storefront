import { assetUrl } from '@/shared/lib/assetUrl'
import type { Banner } from '../api/bannersApi'

interface BannerPictureProps {
  banner: Pick<Banner, 'imageUrl' | 'mobileImageUrl'>
  className?: string
  alt?: string
  /** The first picture on a page should load straight away; the rest can wait. */
  eager?: boolean
}

/** The banner's picture, using the phone picture on small screens when one was added. */
export function BannerPicture({ banner, className, alt = '', eager = false }: BannerPictureProps) {
  return (
    <picture>
      {banner.mobileImageUrl && <source media="(max-width: 699px)" srcSet={assetUrl(banner.mobileImageUrl)} />}
      <img
        className={className}
        src={assetUrl(banner.imageUrl)}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  )
}
