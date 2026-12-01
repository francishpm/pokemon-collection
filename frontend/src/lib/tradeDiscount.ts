export function discountedTradePrice(price: number, percent: number): number {
  return Math.round((price * (1 - percent / 100) + Number.EPSILON) * 100) / 100;
}
