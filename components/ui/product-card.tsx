"use client"

import type React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ShoppingCart, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import type { Product } from "@/lib/types"
import { useCartStore } from "@/lib/store/cart"
import { useState } from "react"

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isLoading, setIsLoading] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    setIsLoading(true)

    // Simulate loading for better UX
    await new Promise((resolve) => setTimeout(resolve, 500))

    addItem({
      productId: product.id,
      quantity: 1,
      price: product.price,
      name: product.name,
      image: product.images[0],
      size: product.sizes[0], // Default to first available size
    })

    setIsLoading(false)
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <Link href={`/product/${product.slug}`}>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg overflow-hidden hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-white/10">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={product.images[0] || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {!product.inStock && (
                <Badge variant="destructive" className="text-xs">
                  Out of Stock
                </Badge>
              )}
              {discount > 0 && <Badge className="bg-red-500 text-white text-xs">-{discount}%</Badge>}
              {product.featured && <Badge className="bg-yellow-500 text-black text-xs">Featured</Badge>}
            </div>

            {/* Action Buttons */}
            <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button size="icon" variant="secondary" className="h-8 w-8">
                  <Heart className="h-4 w-4" />
                </Button>
              </motion.div>
            </div>

            {/* Add to Cart Button */}
            <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={handleAddToCart}
                  disabled={!product.inStock || isLoading}
                  className="w-full bg-white text-black hover:bg-white/90 disabled:opacity-50"
                  size="sm"
                >
                  {isLoading ? (
                    <LoadingSpinner size="sm" className="mr-2" />
                  ) : (
                    <ShoppingCart className="h-4 w-4 mr-2" />
                  )}
                  {isLoading ? "Adding..." : "Add to Cart"}
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-4 space-y-2">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-white group-hover:text-white/80 transition-colors line-clamp-2">
                {product.name}
              </h3>
            </div>

            <p className="text-white/60 text-sm line-clamp-2">{product.description}</p>

            <div className="flex items-center gap-2 text-xs text-white/60">
              <span>{product.brand}</span>
              <span>•</span>
              <span>{product.sizes.join(", ")}</span>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-white">PKR {product.price.toLocaleString()}</span>
                {product.originalPrice && (
                  <span className="text-white/60 line-through text-sm">
                    PKR {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              <div className="flex gap-1">
                {product.certifications.slice(0, 2).map((cert) => (
                  <Badge key={cert} variant="outline" className="text-xs border-white/20 text-white/80">
                    {cert}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
