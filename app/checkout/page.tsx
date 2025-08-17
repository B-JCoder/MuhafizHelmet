"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ArrowLeft, ShoppingBag, MessageCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckoutForm } from "@/components/checkout/checkout-form"
import { OrderSummary } from "@/components/checkout/order-summary"
import { useCartStore } from "@/lib/store/cart"
import type { CheckoutForm as CheckoutFormType } from "@/lib/types"
import { generateWhatsAppMessage, generateWhatsAppUrl } from "@/lib/utils/whatsapp-utils"

export default function CheckoutPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const { items, getTotalPrice, clearCart } = useCartStore()

  const totalPrice = getTotalPrice()

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 pb-12 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="h-16 w-16 text-white/40 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-white mb-4">Your cart is empty</h1>
          <p className="text-white/60 mb-8">Add some helmets to your cart before checking out.</p>
          <Link href="/categories">
            <Button className="bg-white text-black hover:bg-white/90">Start Shopping</Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleCheckoutSubmit = async (formData: CheckoutFormType) => {
    setIsSubmitting(true)

    try {
      // Generate WhatsApp message
      const message = generateWhatsAppMessage({
        customerInfo: formData,
        items,
        total: totalPrice,
      })

      // Generate WhatsApp URL
      const whatsappUrl = generateWhatsAppUrl(message)

      // Clear cart after successful order
      clearCart()

      // Redirect to WhatsApp
      window.open(whatsappUrl, "_blank")

      // Redirect to success page
      router.push("/order-success")
    } catch (error) {
      console.error("Checkout error:", error)
      alert("There was an error processing your order. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-8"
        >
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="text-white/80 hover:text-white">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-white">Checkout</h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-6">
                <MessageCircle className="h-6 w-6 text-white" />
                <div>
                  <h2 className="text-xl font-semibold text-white">Order via WhatsApp</h2>
                  <p className="text-white/60 text-sm">
                    Fill in your details and we'll send your order to WhatsApp for confirmation
                  </p>
                </div>
              </div>

              <CheckoutForm onSubmit={handleCheckoutSubmit} isSubmitting={isSubmitting} />
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-1"
          >
            <OrderSummary items={items} total={totalPrice} />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
