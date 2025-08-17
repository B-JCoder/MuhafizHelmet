"use client"

import Link from "next/link"
import { ArrowLeft, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CartItem } from "@/components/cart/cart-item"
import { useCartStore } from "@/lib/store/cart"
import { formatPrice } from "@/lib/utils/product-utils"

export default function CartPage() {
  const { items, getTotalItems, getTotalPrice, clearCart } = useCartStore()

  const totalItems = getTotalItems()
  const totalPrice = getTotalPrice()

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" className="text-white/80 hover:text-white">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-white">Shopping Cart</h1>
          <span className="text-white/60">({totalItems} items)</span>
        </div>

        {items.length === 0 ? (
          /* Empty Cart */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <ShoppingBag className="h-24 w-24 text-white/40 mb-6" />
            <h2 className="text-2xl font-semibold text-white mb-4">Your cart is empty</h2>
            <p className="text-white/60 mb-8 max-w-md">
              Looks like you haven't added any helmets to your cart yet. Start shopping to find your perfect helmet!
            </p>
            <Link href="/categories">
              <Button className="bg-white text-black hover:bg-white/90">Start Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <CartItem key={`${item.productId}-${item.variantId || "default"}`} item={item} />
              ))}

              <div className="flex justify-between items-center pt-4">
                <Button
                  variant="outline"
                  onClick={clearCart}
                  className="border-red-500/50 text-red-400 hover:bg-red-500/10 bg-transparent"
                >
                  Clear Cart
                </Button>
                <Link href="/categories">
                  <Button variant="outline" className="border-white/20 text-white bg-transparent">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6 sticky top-24">
                <h3 className="text-xl font-semibold text-white mb-6">Order Summary</h3>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-white/80">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-white/80">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <div className="flex justify-between text-xl font-bold text-white">
                      <span>Total</span>
                      <span>{formatPrice(totalPrice)}</span>
                    </div>
                  </div>
                </div>

                <Link href="/checkout">
                  <Button className="w-full bg-white text-black hover:bg-white/90 mb-4">Proceed to Checkout</Button>
                </Link>

                <div className="text-center text-sm text-white/60">
                  <p>Secure checkout via WhatsApp</p>
                  <p>Free shipping on all orders</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
