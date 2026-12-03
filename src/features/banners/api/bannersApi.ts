import { useQuery } from '@tanstack/react-query'
import { http } from '@/shared/api/httpClient'

export interface Banner {
  id: string
  placement: string
  /** overlay: text is drawn over the picture. image: the picture already holds its text; the whole banner is a link. */
  style: 'overlay' | 'image'
  title: string
  subtitle: string | null
  eyebrow: string | null
  secondButtonLabel: string | null
  secondLinkUrl: string | null
  buttonLabel: string | null
  linkUrl: string | null
  imageUrl: string | null
  mobileImageUrl: string | null
  sortOrder: number
}

/** Banners shown in one spot of the site (they are managed in the admin, under Banners). */
export const useBanners = (placement: string) =>
  useQuery({
    queryKey: ['banners', placement],
    queryFn: () => http.get<Banner[]>(`/api/banners?placement=${encodeURIComponent(placement)}`),
    staleTime: 30_000,
  })
