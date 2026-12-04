import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { http } from '@/shared/api/httpClient'
import { ADMIN_ORIGIN, isPreview } from '@/shared/lib/preview'

export interface FooterContent {
  look?: Record<string, unknown>
  newsletter?: { show?: boolean; title?: string; text?: string; placeholder?: string; button?: string }
  brand?: { showLogo?: boolean; logo?: string; text?: string }
  socials?: { platform?: string; link?: string }[]
  columns?: { title?: string; links?: { label?: string; link?: string }[] }[]
  bottom?: string
}

/** The footer set up in the admin. Inside the admin editor, the unsaved version is shown as the owner types. */
export function useFooter() {
  const [preview] = useState(isPreview)
  const published = useQuery({ queryKey: ['footer'], queryFn: () => http.get<FooterContent>('/api/footer'), staleTime: 30_000 })
  const [draft, setDraft] = useState<FooterContent | null>(null)
  const [selected, setSelected] = useState(false)

  useEffect(() => {
    if (!preview) return
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== ADMIN_ORIGIN || e.source !== window.parent) return
      const data = e.data as { type?: string; footer?: FooterContent; id?: string }
      if (data?.type === 'justavora:footer' && data.footer) setDraft(data.footer)
      if (data?.type === 'justavora:focus') setSelected(data.id === 'footer')
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [preview])

  return { footer: draft ?? published.data, selected }
}
