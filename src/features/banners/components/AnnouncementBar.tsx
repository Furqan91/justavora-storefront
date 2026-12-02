import { useEffect } from 'react'
import { useBanners } from '../api/bannersApi'
import { BannerLink } from './BannerLink'

/** The thin message bar above the menu (managed in the admin: Banners, "Announcement bar"). */
export function AnnouncementBar() {
  const { data, isLoading } = useBanners('announcement')
  const banner = data?.[0]
  const visible = isLoading || !!banner

  // The home page hero is sized to the space below the header, so tell the layout whether the bar is there.
  useEffect(() => {
    document.documentElement.style.setProperty('--announce-h', visible ? '40px' : '0px')
  }, [visible])

  // While loading, keep an empty bar in place so the page does not jump when the message arrives.
  if (isLoading) return <div className="announce" aria-hidden="true" />
  if (!banner) return null

  return (
    <div className="announce">
      <div className="container">
        <span>{banner.title}</span>
        {banner.linkUrl && banner.buttonLabel && <BannerLink to={banner.linkUrl} className="hide-sm">{banner.buttonLabel}</BannerLink>}
      </div>
    </div>
  )
}
