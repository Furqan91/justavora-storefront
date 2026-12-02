// SAMPLE CONTENT for the product page design.
//
// Your database does not store product colours, sizes, sale prices, reviews, tags or extra photos yet.
// While PREVIEW is true the product page shows the sample content below so you can see the full design.
// Set PREVIEW to false to hide every sample element (only real product data is then shown).
// When a feature is built for real, replace its sample here with real data.
export const PREVIEW = true

export const previewRating = { score: 4.8, count: 23 }

/** Sample "was" price: the real price is shown as the sale price with this much taken off. */
export const previewDiscountPercent = 20

export const previewColors = [
  { name: 'Sage', hex: '#8fb9a8' },
  { name: 'Sand', hex: '#d9b27a' },
  { name: 'Rose', hex: '#e29aa6' },
  { name: 'Charcoal', hex: '#2b2b31' },
]

export const previewSizes = ['Small', 'Medium', 'Large']

export const previewTags = ['Everyday', 'Home', 'Bestseller']

export const previewReviews = [
  { name: 'Amna R.', date: 'Nov 28, 2026', rating: 5, text: 'Great quality for the price and it arrived neatly packed. I use it every single day.' },
  { name: 'Daniel K.', date: 'Nov 19, 2026', rating: 5, text: 'Exactly as pictured. Solid, easy to clean and looks good in the kitchen.' },
  { name: 'Sara M.', date: 'Nov 03, 2026', rating: 4, text: 'Very happy overall. Delivery was quick and support answered my question within minutes.' },
]

export const previewQuestions = [
  { q: 'Is this dishwasher safe?', a: 'Yes, you can wash it on a normal cycle. Hand washing will help it last even longer.' },
  { q: 'Do you offer gift wrapping?', a: 'Not yet, but it is on our list. Contact us and we will do our best to help.' },
]

/** A stable, made-up "people are looking at this" number for each product. */
export function previewViewers(productId: string) {
  let hash = 0
  for (const ch of productId) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0
  return 8 + (hash % 41)
}

/** Gallery "views": until products have several photos, the one image is shown in different close-ups. */
export const previewViews = [
  { label: 'Front view', scale: 1, origin: '50% 50%' },
  { label: 'Close-up', scale: 1.9, origin: '50% 45%' },
  { label: 'Detail, top', scale: 1.9, origin: '25% 25%' },
  { label: 'Detail, base', scale: 1.9, origin: '75% 80%' },
]
