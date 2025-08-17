"use client"

import { motion } from "framer-motion"
import { CategoryCard } from "@/components/ui/category-card"
import { getAllCategories } from "@/lib/utils/category-utils"

export default function CategoriesPage() {
  const categories = getAllCategories()

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Helmet Categories</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Discover our complete range of premium motorcycle helmets designed for every riding style and adventure.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}
