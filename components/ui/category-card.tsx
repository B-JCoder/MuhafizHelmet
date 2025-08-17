"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import type { Category } from "@/lib/types"

interface CategoryCardProps {
  category: Category
  index?: number
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group"
    >
      <Link href={`/categories/${category.slug}`}>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg overflow-hidden hover:bg-white/10 transition-all duration-300 hover:shadow-2xl hover:shadow-white/10">
          {/* Image Container */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={category.image || "/placeholder.svg?height=300&width=400"}
              alt={category.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

            {/* Category Info Overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <motion.h3
                className="font-bold text-xl text-white mb-2"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                {category.name}
              </motion.h3>
              <p className="text-white/80 text-sm mb-3 line-clamp-2">{category.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-white/60 text-sm">{category.productCount} products</span>
                <motion.span
                  className="text-white text-sm font-medium group-hover:translate-x-1 transition-transform"
                  whileHover={{ x: 5 }}
                >
                  Shop Now →
                </motion.span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
