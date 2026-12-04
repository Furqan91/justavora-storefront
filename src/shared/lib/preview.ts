/** Where the admin runs. Only messages from this address are accepted by the live preview. */
export const ADMIN_ORIGIN = new URL(import.meta.env.VITE_ADMIN_URL ?? 'http://localhost:5174').origin

/** True when this page is shown inside the admin's website editor. */
export const isPreview = () => window.parent !== window && new URLSearchParams(window.location.search).get('preview') === '1'
