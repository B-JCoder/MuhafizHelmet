"use client"

import { useState } from "react"
import { ProductCard } from "@/components/ui/product-card"
import { ProductFilters } from "@/components/product/product-filters"
import { products } from "@/lib/data/products"
import { filterProducts } from "@/lib/utils/product-utils"

export default function ProductsPage() {
  const [filteredProducts, setFilteredProducts] = useState(products)

  const handleFiltersChange = (filters: any) => {
    const filtered = filterProducts(products, filters)
    setFilteredProducts(filtered)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0A0A] to-[#111111] pt-24">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">All Products</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Discover our complete collection of premium motorcycle helmets designed for safety, style, and performance.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            {/* <ProductFilters products={products} onFiltersChange={handleFiltersChange} /> */}
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <p className="text-white/60">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-white/60 text-lg">No products found matching your filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
