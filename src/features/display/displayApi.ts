import { useQuery } from '@tanstack/react-query'
import { http } from '@/shared/api/httpClient'

/** Which product details the store owner wants shown (key to on/off). Managed in the admin under "Product display". */
export const useDisplaySettings = () =>
  useQuery({
    queryKey: ['display-settings'],
    queryFn: () => http.get<Record<string, boolean>>('/api/settings/display'),
    staleTime: 30_000,
  })
