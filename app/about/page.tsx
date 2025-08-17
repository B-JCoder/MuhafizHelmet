"use client"

import { GlassCard } from "@/components/ui/glass-card"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0A0A] to-[#111111] pt-24">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Us</h1>
          <p className="text-white/60 text-lg max-w-3xl mx-auto">
            Your trusted partner for premium motorcycle helmets in Karachi, Pakistan. We're committed to providing the
            highest quality safety gear for riders who demand excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Our Story */}
          <GlassCard className="p-8">
            <h2 className="text-2xl font-bold mb-4">Our Story</h2>
            <p className="text-white/70 mb-4">
              Located in the heart of Karachi at Fareed Square, we've been serving the motorcycle community with premium
              helmets and safety gear. Our passion for rider safety drives everything we do.
            </p>
            <p className="text-white/70">
              From full-face racing helmets to comfortable open-face designs, we carefully curate our collection to meet
              the diverse needs of Pakistani riders.
            </p>
          </GlassCard>

          {/* Our Mission */}
          <GlassCard className="p-8">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-white/70 mb-4">
              To make premium motorcycle safety accessible to every rider in Pakistan. We believe that quality
              protection shouldn't be a luxury, but a standard for every journey.
            </p>
            <p className="text-white/70">
              Through our WhatsApp ordering system, we've made it easier than ever to get the perfect helmet delivered
              right to your doorstep.
            </p>
          </GlassCard>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <GlassCard className="p-6 text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Certified Quality</h3>
              <p className="text-white/60">
                All our helmets meet international safety standards including DOT, ECE, and SNELL certifications.
              </p>
            </GlassCard>

            <GlassCard className="p-6 text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-white/60">
                Quick delivery across Federal B Area and Karachi. Order via WhatsApp for instant processing.
              </p>
            </GlassCard>

            <GlassCard className="p-6 text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2m-2-4H9m12 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m7 0h2v4a2 2 0 01-2 2H9a2 2 0 01-2-2v-4m6 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Support</h3>
              <p className="text-white/60">
                Our team helps you choose the perfect helmet based on your riding style and preferences.
              </p>
            </GlassCard>
          </div>
        </div>

        {/* Location & Hours */}
        <GlassCard className="p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Visit Our Store</h2>
              <div className="space-y-2 text-white/70">
                <p className="font-semibold text-white">Fareed Square</p>
                <p>Shop # 20/21, Block 14</p>
                <p>FB Area Waterpump, Karachi 75950</p>
                <p className="pt-2">Serving Federal B Area and surrounding regions</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Store Hours</h3>
              <div className="space-y-1 text-white/70">
                <div className="flex justify-between">
                  <span>Monday - Thursday</span>
                  <span>10:00 AM - 10:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Friday</span>
                  <span>10:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday - Sunday</span>
                  <span>10:00 AM - 10:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
