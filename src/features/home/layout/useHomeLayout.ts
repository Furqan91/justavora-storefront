import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { http } from '@/shared/api/httpClient'
import type { HomeLayout } from './types'

/** Where the admin runs. Only messages from this address are accepted by the live preview. */
const ADMIN_ORIGIN = new URL(import.meta.env.VITE_ADMIN_URL ?? 'http://localhost:5174').origin

/** True when this page is shown inside the admin's home page editor. */
const isPreview = () => window.parent !== window && new URLSearchParams(window.location.search).get('preview') === '1'

/**
 * The home page's sections. Normally the published ones. Inside the admin editor, the editor sends its unsaved
 * version after every change, so the page updates as the store owner types.
 */
export function useHomeLayout() {
  const [preview] = useState(isPreview)
  const published = useQuery({ queryKey: ['home-layout'], queryFn: () => http.get<HomeLayout>('/api/home'), staleTime: 30_000 })
  const [draft, setDraft] = useState<HomeLayout | null>(null)
  const [focus, setFocus] = useState<{ id: string; item: number } | null>(null)

  useEffect(() => {
    if (!preview) return
    const send = (message: object) => window.parent.postMessage(message, ADMIN_ORIGIN)

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== ADMIN_ORIGIN || e.source !== window.parent) return
      const data = e.data as { type?: string; layout?: HomeLayout; id?: string; item?: number }
      if (data?.type === 'justavora:layout' && data.layout) setDraft(data.layout)
      if (data?.type === 'justavora:focus') {
        setFocus(data.id ? { id: data.id, item: data.item ?? 0 } : null)
        if (data.id) document.querySelector(`[data-section="${CSS.escape(data.id)}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
    // Clicking in the preview picks that section in the editor instead of leaving the page.
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element
      if (target.closest('a, form button[type="submit"]')) e.preventDefault()
      const section = target.closest('[data-section]')
      if (section && !target.closest('button, input')) send({ type: 'justavora:select', id: section.getAttribute('data-section') })
    }

    window.addEventListener('message', onMessage)
    document.addEventListener('click', onClick, true)
    send({ type: 'justavora:ready' })
    return () => {
      window.removeEventListener('message', onMessage)
      document.removeEventListener('click', onClick, true)
    }
  }, [preview])

  return { layout: draft ?? published.data, isLoading: published.isLoading && !draft, error: draft ? null : published.error, preview, focus }
}
