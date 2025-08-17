import type { Product } from "../types"
import { products, certifications } from "../data/products"

export function formatPrice(price: number): string {
  return `Rs ${price.toLocaleString()}`
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((product) => product.category === categorySlug)
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug)
}

export function getRelatedProducts(productId: string, categorySlug: string, limit = 4): Product[] {
  return products.filter((product) => product.category === categorySlug && product.id !== productId).slice(0, limit)
}

export function calculateDiscount(originalPrice: number, currentPrice: number): number {
  if (!originalPrice || originalPrice <= currentPrice) return 0
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
}

export function getFeaturedProducts(limit = 4): Product[] {
  return products.filter((product) => product.featured).slice(0, limit)
}

export function filterProducts(
  products: Product[],
  filters: {
    brand?: string
    minPrice?: number
    maxPrice?: number
    sizes?: string[]
    inStock?: boolean
    search?: string
  },
): Product[] {
  return products.filter((product) => {
    // Brand filter
    if (filters.brand && product.brand !== filters.brand) {
      return false
    }

    // Price range filter
    if (filters.minPrice && product.price < filters.minPrice) {
      return false
    }
    if (filters.maxPrice && product.price > filters.maxPrice) {
      return false
    }

    // Size filter
    if (filters.sizes && filters.sizes.length > 0) {
      const hasMatchingSize = filters.sizes.some((size) => product.sizes.includes(size))
      if (!hasMatchingSize) {
        return false
      }
    }

    // Stock filter
    if (filters.inStock !== undefined && product.inStock !== filters.inStock) {
      return false
    }

    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      const matchesName = product.name.toLowerCase().includes(searchTerm)
      const matchesDescription = product.description.toLowerCase().includes(searchTerm)
      const matchesBrand = product.brand.toLowerCase().includes(searchTerm)

      if (!matchesName && !matchesDescription && !matchesBrand) {
        return false
      }
    }

    return true
  })
}

export function getAvailableBrands(products: Product[]): string[] {
  const brands = [...new Set(products.map((product) => product.brand))]
  return brands.sort()
}

export function getPriceRange(products: Product[]): { min: number; max: number } {
  if (products.length === 0) return { min: 0, max: 0 }

  const prices = products.map((product) => product.price)
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  }
}

export function getAvailableSizes(products: Product[]): string[] {
  const allSizes = products.flatMap((product) => product.sizes)
  const uniqueSizes = [...new Set(allSizes)]

  // Sort sizes in logical order
  const sizeOrder = ["XS", "S", "M", "L", "XL", "XXL"]
  return uniqueSizes.sort((a, b) => {
    const aIndex = sizeOrder.indexOf(a)
    const bIndex = sizeOrder.indexOf(b)
    return aIndex - bIndex
  })
}

export function getAvailableCertifications(): string[] {
  return certifications
}
