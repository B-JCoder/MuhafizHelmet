import type { CartItem } from "../types"

export function calculateCartSubtotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.price * item.quantity, 0)
}

export function calculateCartTax(subtotal: number, taxRate = 0): number {
  return subtotal * taxRate
}

export function calculateCartTotal(items: CartItem[], taxRate = 0): number {
  const subtotal = calculateCartSubtotal(items)
  const tax = calculateCartTax(subtotal, taxRate)
  return subtotal + tax
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0)
}

export function isCartEmpty(items: CartItem[]): boolean {
  return items.length === 0
}

export function findCartItem(items: CartItem[], productId: string, variantId?: string): CartItem | undefined {
  return items.find((item) => item.productId === productId && item.variantId === variantId)
}

export function generateCartSummary(items: CartItem[]): string {
  return items
    .map(
      (item) =>
        `- ${item.name}${item.size ? ` (${item.size})` : ""} x${item.quantity} — PKR ${(item.price * item.quantity).toLocaleString()}`,
    )
    .join("\n")
}
