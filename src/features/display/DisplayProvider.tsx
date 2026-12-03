import { useMemo, type ReactNode } from 'react'
import { useDisplaySettings } from './displayApi'
import { DisplayContext, type DisplayContextValue } from './displayContext'

/** Loads the store owner's show/hide choices once, then lets any component ask `show('some.key')`. */
export function DisplayProvider({ children }: { children: ReactNode }) {
  const { data, isPending } = useDisplaySettings()

  const value = useMemo<DisplayContextValue>(
    () => ({
      // If the settings cannot be loaded, show everything rather than break the page.
      show: (key, product) => data?.[key] !== false && !product?.hiddenDetails?.includes(key),
    }),
    [data],
  )

  if (isPending) {
    return <div className="state-box" role="status"><div className="spinner" /><span className="visually-hidden">Loading</span></div>
  }
  return <DisplayContext.Provider value={value}>{children}</DisplayContext.Provider>
}
