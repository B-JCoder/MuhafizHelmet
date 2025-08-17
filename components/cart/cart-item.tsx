"use client"

import Image from "next/image"
import { Trash2, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { CartItem as CartItemType } from "@/lib/types"
import { useCartStore } from "@/lib/store/cart"
import { formatPrice } from "@/lib/utils/product-utils"

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore()

  return (
    <div className="flex gap-4 p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
      {/* Product Image */}
      <div className="relative w-24 h-24 rounded-lg overflow-hidden">
        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-white text-lg mb-1">{item.name}</h3>
        {item.size && <p className="text-white/60 text-sm mb-2">Size: {item.size}</p>}
        <p className="text-white font-medium">{formatPrice(item.price)}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex flex-col items-end gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => removeItem(item.productId, item.variantId)}
          className="text-white/60 hover:text-red-400"
        >
          <Trash2 className="h-4 w-4" />
        </Button>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
            className="h-8 w-8 border-white/20 text-white"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="text-white font-medium w-8 text-center">{item.quantity}</span>
          <Button
            variant="outline"
            size="icon"
            onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
            className="h-8 w-8 border-white/20 text-white"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        <div className="text-right">
          <p className="text-white/60 text-sm">Subtotal</p>
          <p className="text-white font-bold">{formatPrice(item.price * item.quantity)}</p>
        </div>
      </div>
    </div>
  )
}
