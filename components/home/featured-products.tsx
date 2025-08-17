"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/ui/product-card"
import { getFeaturedProducts } from "@/lib/utils/product-utils"

export function FeaturedProducts() {
  const products = getFeaturedProducts()

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-12 opacity-0 animate-fade-in-up">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Products</h2>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          Discover our top-rated helmets chosen by riders worldwide
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
        {products.map((product, index) => (
          <div key={product.id} className="opacity-0 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
            <ProductCard product={product} index={index} />
          </div>
        ))}
      </div>

      <div className="text-center opacity-0 animate-fade-in-up [animation-delay:400ms]">
        <Link href="/categories">
          <Button size="lg" className="bg-white text-black hover:bg-white/90">
            Shop All Products
          </Button>
        </Link>
      </div>
    </div>
  )
}
