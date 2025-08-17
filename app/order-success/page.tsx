"use client"

import { motion } from "framer-motion"
import { CheckCircle, MessageCircle, Home, ShoppingBag } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen pt-20 pb-12 flex items-center justify-center">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-md mx-auto text-center"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="h-10 w-10 text-white" />
          </motion.div>

          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4 mb-8"
          >
            <h1 className="text-3xl font-bold text-white">Order Placed Successfully!</h1>
            <p className="text-white/60 leading-relaxed">
              Your order has been sent to WhatsApp. Our team will contact you shortly to confirm the details and arrange
              delivery.
            </p>
          </motion.div>

          {/* WhatsApp Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6 mb-8"
          >
            <div className="flex items-center gap-3 mb-3">
              <MessageCircle className="h-5 w-5 text-green-400" />
              <span className="font-medium text-white">WhatsApp Confirmation</span>
            </div>
            <p className="text-white/60 text-sm">
              Check your WhatsApp for the order details. If you didn't receive the message, please contact us directly.
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="space-y-3"
          >
            <Link href="/">
              <Button className="w-full bg-white text-black hover:bg-white/90">
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <Link href="/categories">
              <Button variant="outline" className="w-full border-white/20 text-white bg-transparent">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Continue Shopping
              </Button>
            </Link>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-8 text-center text-white/60 text-sm"
          >
            <p>Need help? Contact us:</p>
            <p>WhatsApp: +92 300 1234567</p>
            <p>Email: info@helmetstore.com</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
