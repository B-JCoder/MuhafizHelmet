"use client"

import { useState, useMemo } from "react"
import { Filter, Grid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/ui/product-card"
import { ProductFilters } from "@/components/product/product-filters"
import { getCategoryBySlug } from "@/lib/utils/category-utils"
import { getProductsByCategory, filterProducts } from "@/lib/utils/product-utils"
import type { FilterOptions } from "@/lib/types"

interface CategoryPageProps {
  params: {
    slug: string
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [filters, setFilters] = useState<Partial<FilterOptions>>({})

  const category = getCategoryBySlug(params.slug)
  const allProducts = getProductsByCategory(params.slug)

  const filteredProducts = useMemo(() => {
    return filterProducts(allProducts, {
      ...filters,
      brands: filters.brands,
      sizes: filters.sizes,
      certifications: filters.certifications,
    })
  }, [filters, allProducts])

  if (!category) {
    return (
      <div className="min-h-screen pt-20 pb-12 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Category Not Found</h1>
          <p className="text-white/60">The category you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        {/* Category Header */}
        <div className="mb-8 opacity-0 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{category.name}</h1>
          <p className="text-white/60 text-lg mb-6">{category.description}</p>
          <div className="flex items-center justify-between">
            <p className="text-white/80">
              Showing {filteredProducts.length} of {allProducts.length} products
            </p>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="border-white/20 text-white bg-transparent"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <div className="flex border border-white/20 rounded-md">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="w-80 flex-shrink-0 opacity-0 animate-fade-in-up [animation-delay:200ms]">
              <ProductFilters filters={filters} onFiltersChange={setFilters} products={allProducts} />
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <h3 className="text-xl font-semibold text-white mb-4">No products found</h3>
                <p className="text-white/60 mb-6">Try adjusting your filters to see more results.</p>
                <Button
                  onClick={() => setFilters({})}
                  variant="outline"
                  className="border-white/20 text-white bg-transparent"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
                }`}
              >
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="opacity-0 animate-fade-in-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <ProductCard product={product} index={index} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
