import { useSyncExternalStore } from 'react'
import { Media } from '@/shared/components/Media'
import { assetUrl } from '@/shared/lib/assetUrl'
import { isVideo } from '@/shared/lib/media'
import type { Banner } from '../api/bannersApi'

interface BannerPictureProps {
  banner: Pick<Banner, 'imageUrl' | 'mobileImageUrl'>
  className?: string
  alt?: string
  /** The first picture on a page should load straight away; the rest can wait. */
  eager?: boolean
  /** For videos: lets a slideshow stop the ones that are not on screen. */
  playing?: boolean
  onDuration?: (seconds: number) => void
}

const PHONE = '(max-width: 699px)'

const usePhone = () =>
  useSyncExternalStore(
    (changed) => {
      const query = window.matchMedia(PHONE)
      query.addEventListener('change', changed)
      return () => query.removeEventListener('change', changed)
    },
    () => window.matchMedia(PHONE).matches,
  )

/** The banner's picture or video, using the phone version on small screens when one was added. */
export function BannerPicture({ banner, className, alt = '', eager = false, playing, onDuration }: BannerPictureProps) {
  const phone = usePhone()

  // A <picture> element cannot switch to a video, so those are chosen here.
  if (isVideo(banner.imageUrl) || isVideo(banner.mobileImageUrl)) {
    const src = (phone && banner.mobileImageUrl) || banner.imageUrl
    return <Media src={src} className={className} alt={alt} eager={eager} playing={playing} onDuration={onDuration} />
  }

  return (
    <picture>
      {banner.mobileImageUrl && <source media={PHONE} srcSet={assetUrl(banner.mobileImageUrl)} />}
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
