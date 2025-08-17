import type { CartItem, CheckoutForm } from "../types"
import { generateCartSummary } from "@/lib/utils/cart-utils"

interface WhatsAppMessageData {
  customerInfo: CheckoutForm
  items: CartItem[]
  total: number
}

export function generateWhatsAppMessage({ customerInfo, items, total }: WhatsAppMessageData): string {
  const itemsSummary = generateCartSummary(items)

  const message = `🛒 *New Order*

👤 *Customer Details:*
Name: ${customerInfo.name}
Phone: ${customerInfo.phone}
City: ${customerInfo.city}
Address: ${customerInfo.address}

📦 *Items:*
${itemsSummary}

💰 *Total: PKR ${total.toLocaleString()}*

${customerInfo.notes ? `📝 *Notes:* ${customerInfo.notes}` : ""}

Please confirm this order and let me know the delivery time. Thank you!`

  return message
}

export function generateWhatsAppUrl(message: string): string {
  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923001234567"
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`
}

export function openWhatsApp(message: string): void {
  const url = generateWhatsAppUrl(message)
  window.open(url, "_blank")
}
