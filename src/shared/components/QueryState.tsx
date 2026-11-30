import type { ReactNode } from 'react'

interface QueryStateProps {
  isLoading: boolean
  error: Error | null
  children: ReactNode
}

/** Renders loading / error states for a query, otherwise its children. */
export function QueryState({ isLoading, error, children }: QueryStateProps) {
  if (isLoading) return <p className="muted">Loading…</p>
  if (error) return <p className="error">Something went wrong: {error.message}</p>
  return <>{children}</>
}
