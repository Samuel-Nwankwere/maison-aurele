export const formatPrice = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

export const FREE_SHIPPING_AT = 500
export const SHIPPING_FEE = 25
