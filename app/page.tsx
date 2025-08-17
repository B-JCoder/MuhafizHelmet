"use client"

import HeroSection from "@/components/hero-section"
import { FeaturedCategories } from "@/components/home/featured-categories"
import { FeaturedProducts } from "@/components/home/featured-products"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />

      <section className="py-20 opacity-0 animate-fade-in-up">
        <FeaturedCategories />
      </section>

      <section className="py-20 opacity-0 animate-fade-in-up [animation-delay:200ms]">
        <FeaturedProducts />
      </section>
    </div>
  )
}
