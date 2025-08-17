import type { Category } from "../types"
import { categories } from "../data/products"

export function getAllCategories(): Category[] {
  return categories
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug)
}

export function getFeaturedCategories(limit = 4): Category[] {
  // Return all categories since we only have 4, or limit if specified
  return categories.slice(0, limit)
}

export function getCategoryProductCount(categorySlug: string): number {
  // This would typically count products in each category
  // For now, return a placeholder count
  const productCounts: Record<string, number> = {
    sport: 3,
    touring: 2,
    "off-road": 2,
    vintage: 1,
  }
  return productCounts[categorySlug] || 0
}
