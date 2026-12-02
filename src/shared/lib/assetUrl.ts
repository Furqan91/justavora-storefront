const API_BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

/**
 * Pictures uploaded in the admin live on the API server (addresses like /api/uploads/abc.jpg).
 * In development the Vite proxy handles that; in production the API may have its own address, so add it here.
 * Pictures that ship with the site (/products/..., /hero/...) and full web addresses are left alone.
 */
export const assetUrl = (url: string | null | undefined): string => {
  if (!url) return ''
  return url.startsWith('/api/') ? `${API_BASE}${url}` : url
}
