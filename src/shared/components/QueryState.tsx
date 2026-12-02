import type { ReactNode } from 'react'
import { Icon } from './Icon'

interface QueryStateProps {
  isLoading: boolean
  error: Error | null
  /** Optional custom loading UI (for example a skeleton grid). */
  loading?: ReactNode
  children: ReactNode
}

/** Renders loading / error states for a query, otherwise its children. */
export function QueryState({ isLoading, error, loading, children }: QueryStateProps) {
  if (isLoading) {
    return (
      loading ?? (
        <div className="state-box" role="status">
          <div className="spinner" />
          <span className="visually-hidden">Loading</span>
        </div>
      )
    )
  }
  if (error) {
    return (
      <div className="state-box" role="alert">
        <Icon name="info" size={28} />
        <strong>We couldn't load this right now.</strong>
        <span className="small">{error.message}</span>
      </div>
    )
  }
  return <>{children}</>
}
