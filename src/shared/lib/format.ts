/** The store sells in Pakistani rupees. Whole amounts show without decimals: "Rs 3,599". */
const amount = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })

export const formatPrice = (value: number) => `Rs ${amount.format(value)}`

/** A short form for chart axes: "Rs 12.5k". */
export const formatPriceShort = (value: number) => (value >= 1000 ? `Rs ${+(value / 1000).toFixed(1)}k` : `Rs ${value}`)
