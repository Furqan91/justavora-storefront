import { createContext } from 'react'
import type { Product } from '@/shared/types/api'

export interface DisplayContextValue {
  /** True when the detail should be shown: on for the store, and not hidden for this product. */
  show: (key: string, product?: Pick<Product, 'hiddenDetails'>) => boolean
}

// Without a provider everything is shown (the original look).
export const DisplayContext = createContext<DisplayContextValue>({ show: () => true })
