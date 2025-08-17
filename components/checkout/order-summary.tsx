import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import type { CartItem } from "@/lib/types"
import { formatPrice } from "@/lib/utils/product-utils"

interface OrderSummaryProps {
  items: CartItem[]
  total: number
}

export function OrderSummary({ items, total }: OrderSummaryProps) {
  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6 sticky top-24">
      <h3 className="text-xl font-semibold text-white mb-6">Order Summary</h3>

      {/* Items */}
      <div className="space-y-4 mb-6">
        {items.map((item) => (
          <div key={`${item.productId}-${item.variantId || "default"}`} className="flex gap-3">
            <div className="relative w-16 h-16 rounded-lg overflow-hidden">
              <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-white text-sm truncate">{item.name}</h4>
              {item.size && (
                <Badge variant="outline" className="border-white/20 text-white/80 text-xs mt-1">
                  {item.size}
                </Badge>
              )}
              <div className="flex items-center justify-between mt-2">
                <span className="text-white/60 text-sm">Qty: {item.quantity}</span>
                <span className="text-white font-medium text-sm">{formatPrice(item.price * item.quantity)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="space-y-3 border-t border-white/10 pt-4">
        <div className="flex justify-between text-white/80">
          <span>Subtotal</span>
          <span>{formatPrice(total)}</span>
        </div>
        <div className="flex justify-between text-white/80">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div className="flex justify-between text-white/80">
          <span>Tax</span>
          <span>Included</span>
        </div>
        <div className="border-t border-white/10 pt-3">
          <div className="flex justify-between text-xl font-bold text-white">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      {/* Payment Info */}
      <div className="mt-6 p-4 bg-white/5 rounded-lg">
        <h4 className="font-medium text-white mb-2">Payment Method</h4>
        <p className="text-white/60 text-sm">Cash on Delivery (COD)</p>
        <p className="text-white/60 text-sm mt-1">Pay when you receive your order</p>
      </div>
    </div>
  )
}
