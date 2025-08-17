"use client"

import { useState } from "react"
import { ArrowLeft, Heart, Share2, Shield, Truck, RotateCcw } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProductGallery } from "@/components/product/product-gallery"
import { ProductCard } from "@/components/ui/product-card"
import { getProductBySlug, getRelatedProducts, formatPrice, calculateDiscount } from "@/lib/utils/product-utils"
import { useCartStore } from "@/lib/store/cart"

interface ProductPageProps {
  params: {
    slug: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [quantity, setQuantity] = useState(1)

  const product = getProductBySlug(params.slug)
  const relatedProducts = product ? getRelatedProducts(product.id) : []
  const addItem = useCartStore((state) => state.addItem)

  if (!product) {
    return (
      <div className="min-h-screen pt-20 pb-12 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Product Not Found</h1>
          <p className="text-white/60">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  const discount = product.originalPrice ? calculateDiscount(product.originalPrice, product.price) : 0

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 0) {
      alert("Please select a size")
      return
    }

    addItem({
      productId: product.id,
      quantity,
      price: product.price,
      name: product.name,
      image: product.images[0],
      size: selectedSize || undefined,
    })
  }

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <div className="mb-8 opacity-0 animate-fade-in-up">
          <Link href="/categories">
            <Button variant="ghost" className="text-white/80 hover:text-white">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Categories
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Gallery */}
          <div className="opacity-0 animate-fade-in-up [animation-delay:200ms]">
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          {/* Product Details */}
          <div className="space-y-6 opacity-0 animate-fade-in-up [animation-delay:400ms]">
            {/* Product Info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="border-white/20 text-white/80">
                  {product.brand}
                </Badge>
                {!product.inStock && <Badge variant="destructive">Out of Stock</Badge>}
                {discount > 0 && <Badge className="bg-red-500 text-white">-{discount}%</Badge>}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{product.name}</h1>
              <p className="text-white/60 text-lg leading-relaxed">{product.description}</p>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-white">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xl text-white/60 line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>

            {/* Size Selection */}
            {product.sizes.length > 0 && (
              <div>
                <h3 className="text-white font-semibold mb-3">Size</h3>
                <div className="flex gap-2">
                  {product.sizes.map((size) => (
                    <Button
                      key={size}
                      variant={selectedSize === size ? "default" : "outline"}
                      onClick={() => setSelectedSize(size)}
                      className="border-white/20 text-white bg-transparent"
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <h3 className="text-white font-semibold mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="border-white/20 text-white bg-transparent"
                >
                  -
                </Button>
                <span className="text-white font-medium w-12 text-center">{quantity}</span>
                <Button
                  variant="outline"
                  onClick={() => setQuantity(quantity + 1)}
                  className="border-white/20 text-white bg-transparent"
                >
                  +
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 bg-white text-black hover:bg-white/90"
              >
                Add to Cart
              </Button>
              <Button variant="outline" size="icon" className="border-white/20 text-white bg-transparent">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="border-white/20 text-white bg-transparent">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
              <div className="flex items-center gap-3 text-white/80">
                <Shield className="h-5 w-5" />
                <span className="text-sm">Safety Certified</span>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <Truck className="h-5 w-5" />
                <span className="text-sm">Free Shipping</span>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <RotateCcw className="h-5 w-5" />
                <span className="text-sm">Easy Returns</span>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-white font-semibold mb-3">Certifications</h3>
              <div className="flex gap-2">
                {product.certifications.map((cert) => (
                  <Badge key={cert} variant="outline" className="border-white/20 text-white/80">
                    {cert}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-8 mb-16 opacity-0 animate-fade-in-up [animation-delay:600ms]">
          <h2 className="text-2xl font-bold text-white mb-6">Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-white/80 font-medium">{key}</span>
                <span className="text-white">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="opacity-0 animate-fade-in-up [animation-delay:800ms]">
            <h2 className="text-2xl font-bold text-white mb-8">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct, index) => (
                <div
                  key={relatedProduct.id}
                  className="opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${800 + index * 100}ms` }}
                >
                  <ProductCard product={relatedProduct} index={index} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
