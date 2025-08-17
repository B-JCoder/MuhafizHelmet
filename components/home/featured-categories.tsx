"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CategoryCard } from "@/components/ui/category-card"
import { getFeaturedCategories } from "@/lib/utils/category-utils"

export function FeaturedCategories() {
  const categories = getFeaturedCategories()

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-12 opacity-0 animate-fade-in-up">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Shop by Category</h2>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          Find the perfect helmet for your riding style and adventure needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {categories.map((category, index) => (
          <div
            key={category.id}
            className="opacity-0 animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CategoryCard category={category} index={index} />
          </div>
        ))}
      </div>

      <div className="text-center opacity-0 animate-fade-in-up [animation-delay:400ms]">
        <Link href="/categories">
          <Button variant="outline" size="lg" className="border-white/20 text-white bg-transparent hover:bg-white/10">
            View All Categories
          </Button>
        </Link>
      </div>
    </div>
  )
}
