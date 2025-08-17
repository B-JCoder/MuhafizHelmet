"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { ProductCard } from "@/components/ui/product-card"
import { ProductFilters } from "@/components/product/product-filters"
import { products } from "@/lib/data/products"
import { filterProducts } from "@/lib/utils/product-utils"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""

  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [filters, setFilters] = useState({})

  const searchResults = useMemo(() => {
    let results = products

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      results = results.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query),
      )
    }

    // Apply additional filters
    return filterProducts(results, filters)
  }, [searchQuery, filters])

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0A0A] to-[#111111] pt-24">
      <div className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Search Helmets</h1>
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 h-5 w-5" />
            <Input
              type="text"
              placeholder="Search for helmets, brands, or categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 text-lg bg-white/10 border-white/20 text-white placeholder:text-white/60"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <ProductFilters products={products} onFiltersChange={setFilters} />
          </div>

          {/* Search Results */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-white/60">
                  {searchQuery ? (
                    <>
                      Showing {searchResults.length} results for "{searchQuery}"
                    </>
                  ) : (
                    <>Showing all {searchResults.length} products</>
                  )}
                </p>
              </div>
            </div>

            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {searchResults.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="h-12 w-12 text-white/40" />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-4">No Results Found</h3>
                <p className="text-white/60 mb-6 max-w-md mx-auto">
                  {searchQuery ? (
                    <>
                      We couldn't find any helmets matching "{searchQuery}". Try different keywords or browse our
                      categories.
                    </>
                  ) : (
                    <>No products match your current filters. Try adjusting your search criteria.</>
                  )}
                </p>
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="text-white/80 hover:text-white underline">
                    Clear search and show all products
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
