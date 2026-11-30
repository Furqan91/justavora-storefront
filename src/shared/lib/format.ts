const currency = new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' })

export const formatPrice = (value: number) => currency.format(value)
