import { formatPrice } from '@/shared/lib/format'
import type { IconName } from '@/shared/components/Icon'

// Used in fixed texts only. The real charges are set in the admin under Delivery: keep this in step if you change "free from".
export const FREE_SHIPPING_THRESHOLD = 10000

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/shop' },
  { label: "Avora's Top Selling", to: '/top-selling' },
  { label: 'Contact', to: '/contact' },
]

export const trustItems: { icon: IconName; title: string; text: string }[] = [
  { icon: 'truck', title: 'Free delivery', text: `On orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}` },
  { icon: 'refresh', title: 'Easy returns', text: '30 days, no questions' },
  { icon: 'shield', title: 'Secure checkout', text: 'Your details stay private' },
  { icon: 'headset', title: 'Friendly support', text: 'Real people, 7 days a week' },
]

export const testimonials = [
  { name: 'Amna R.', city: 'Lahore', text: 'Everything arrived neatly packed and the quality is far better than I expected for the price. The storage boxes are now in every room.' },
  { name: 'Daniel K.', city: 'Dubai', text: 'Finally a shop where the basics look good too. The glass containers and the pot are used every single day.' },
  { name: 'Sara M.', city: 'Karachi', text: 'Fast delivery, easy checkout, and support answered my question in minutes. Will be ordering again.' },
]

export const stats = [
  { value: '12k+', label: 'Happy households' },
  { value: '350+', label: 'Everyday essentials' },
  { value: '4.8/5', label: 'Average rating' },
  { value: '48h', label: 'Typical dispatch time' },
]

export interface Post {
  slug: string
  title: string
  excerpt: string
  date: string
  minutes: number
  tag: string
  tone: number
  body: string[]
}

export const posts: Post[] = [
  {
    slug: 'a-calmer-kitchen-in-five-steps',
    title: 'A calmer kitchen in five simple steps',
    excerpt: 'Clear the counters, group by task and keep only what you use every week.',
    date: 'Nov 18, 2026', minutes: 4, tag: 'Organising', tone: 1,
    body: [
      'A calm kitchen is rarely a bigger kitchen. It is one where everything has an obvious home and the surfaces stay clear most of the day.',
      'Start by emptying one drawer and sorting what you find into three piles: use weekly, use sometimes, and never. Be honest about the third pile.',
      'Group what remains by task, not by type. Keep the pan, the oil and the spatula within one arm\'s reach of the hob. Use clear containers for dry goods so you can see what is running low at a glance.',
      'Finish by deciding what stays on the counter. Two or three items is plenty. Everything else goes away, and the room feels bigger instantly.',
    ],
  },
  {
    slug: 'how-to-clean-with-fewer-products',
    title: 'How to clean your home with fewer products',
    excerpt: 'One good all-purpose spray and a stack of cloths covers most of the house.',
    date: 'Nov 4, 2026', minutes: 3, tag: 'Cleaning', tone: 0,
    body: [
      'You do not need a different bottle for every surface. A good multi-surface cleaner handles counters, glass, tiles and most painted walls.',
      'Pair it with microfibre cloths. They lift dust and grease without streaks, and you can wash and reuse them for years.',
      'Keep a small kit where you clean most, a spray and two cloths under the kitchen sink and another in the bathroom, so the job takes two minutes instead of twenty.',
    ],
  },
  {
    slug: 'building-a-better-bathroom-routine',
    title: 'Building a better bathroom routine',
    excerpt: 'Soft towels, a good mat and a few refillable bottles make the room feel like a hotel.',
    date: 'Oct 21, 2026', minutes: 3, tag: 'Bathroom', tone: 2,
    body: [
      'The bathroom is the one room you use at the start and end of every day, so small upgrades add up quickly.',
      'Heavier cotton towels dry faster and last longer. Add a non-slip mat for safety and a refillable soap dispenser to keep the sink area tidy.',
      'Hang towels so they can dry fully between uses, and wash them weekly. That alone keeps the room smelling fresh.',
    ],
  },
  {
    slug: 'storage-ideas-for-small-spaces',
    title: 'Storage ideas for small spaces',
    excerpt: 'Go vertical, use matching boxes and keep floors clear to make any room feel larger.',
    date: 'Oct 7, 2026', minutes: 5, tag: 'Storage', tone: 3,
    body: [
      'In a small home every square metre counts, so look up. Shelves and stackable boxes use height that would otherwise be wasted.',
      'Matching containers look calmer than a mix of shapes and colours, and they stack more safely.',
      'Label the front of each box, and keep the heaviest ones at the bottom. A clear floor is the quickest way to make a room feel bigger.',
    ],
  },
]

export const faqGroups = [
  {
    id: 'orders',
    title: 'Orders & delivery',
    items: [
      { q: 'How long does delivery take?', a: 'Most orders are dispatched within 48 hours and arrive in 3 to 7 working days depending on your location. You will get a tracking link as soon as it ships.' },
      { q: 'How much does shipping cost?', a: `The delivery charge depends on your city and is shown at checkout. Delivery is free on orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}.` },
      { q: 'Can I change or cancel my order?', a: 'Yes, as long as it has not been dispatched. Contact us as soon as possible with your order number and we will update it.' },
    ],
  },
  {
    id: 'returns',
    title: 'Returns & refunds',
    items: [
      { q: 'What is your return policy?', a: 'You can return unused items in their original packaging within 30 days of delivery for a full refund.' },
      { q: 'How do I start a return?', a: 'Message us with your order number and we will send you a return label and instructions.' },
      { q: 'When will I get my refund?', a: 'Refunds are issued to your original payment method within 5 to 7 working days after we receive the item.' },
    ],
  },
  {
    id: 'products',
    title: 'Products & stock',
    items: [
      { q: 'What does "Sold out" mean?', a: 'It means we have no stock right now. Sold-out items move to the end of the shop and cannot be added to your cart. Check back soon, as we restock regularly.' },
      { q: 'Are your products safe for food and skin?', a: 'Items made for food or skin contact say so on their product page. If you are unsure, ask us and we will check with the manufacturer.' },
    ],
  },
  {
    id: 'payments',
    title: 'Payments',
    items: [
      { q: 'Which payment methods do you accept?', a: 'We accept major credit and debit cards, and cash on delivery in selected areas.' },
      { q: 'Is my payment information secure?', a: 'Yes. Card details are handled by our payment provider and never stored on our servers.' },
    ],
  },
]

export interface Policy {
  slug: string
  title: string
  updated: string
  sections: { heading: string; body: string[] }[]
}

export const policies: Policy[] = [
  {
    slug: 'shipping', title: 'Shipping policy', updated: 'December 1, 2026',
    sections: [
      { heading: 'Processing time', body: ['Orders are processed and dispatched within 48 hours, Monday to Saturday. Orders placed on Sundays or public holidays ship the next working day.'] },
      { heading: 'Delivery times and cost', body: [`Standard delivery takes 3 to 7 working days. The delivery charge depends on your city and is shown at checkout. Delivery is free on orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}.`] },
      { heading: 'Tracking', body: ['We email a tracking link when your order ships. If it has not moved in 5 days, contact us and we will chase the courier.'] },
    ],
  },
  {
    slug: 'returns', title: 'Returns & refunds', updated: 'December 1, 2026',
    sections: [
      { heading: '30-day returns', body: ['You can return unused items in their original packaging within 30 days of delivery.'] },
      { heading: 'How refunds work', body: ['Once we receive and inspect your return we refund the original payment method within 5 to 7 working days.'] },
      { heading: 'Damaged or wrong items', body: ['If something arrives damaged or is not what you ordered, message us with a photo within 7 days and we will replace it or refund you in full, including shipping.'] },
    ],
  },
  {
    slug: 'privacy', title: 'Privacy policy', updated: 'December 1, 2026',
    sections: [
      { heading: 'What we collect', body: ['We collect the details you give us at checkout (name, address, email, phone) and basic usage data to improve the shop.'] },
      { heading: 'How we use it', body: ['We use your details to fulfil orders, answer your questions and, if you opt in, send updates. We never sell your data.'] },
      { heading: 'Your choices', body: ['You can ask us to access, correct or delete your data at any time by contacting support.'] },
    ],
  },
  {
    slug: 'terms', title: 'Terms of service', updated: 'December 1, 2026',
    sections: [
      { heading: 'Using the shop', body: ['By placing an order you agree to provide accurate information and to pay for the items you buy.'] },
      { heading: 'Pricing and availability', body: ['Prices and stock can change without notice. If an item sells out after you order, we will contact you with options.'] },
      { heading: 'Liability', body: ['We take care to describe products accurately, but to the extent permitted by law our liability is limited to the price you paid.'] },
    ],
  },
]

export const sampleOrders = [
  { id: 'JA-204518', date: 'Nov 24, 2026', status: 'Delivered', total: 38.49, items: 3 },
  { id: 'JA-203311', date: 'Nov 02, 2026', status: 'Delivered', total: 24.0, items: 1 },
  { id: 'JA-201876', date: 'Oct 12, 2026', status: 'Delivered', total: 61.74, items: 5 },
]
