import { useEffect } from 'react'

/** Sets the browser tab title, e.g. "Kitchen · Justavora". */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Justavora` : 'Justavora — everyday home essentials'
  }, [title])
}
