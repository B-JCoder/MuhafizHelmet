"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0A0A] to-[#111111] pt-24 flex items-center justify-center">
      <div className="container mx-auto px-4">
        <GlassCard className="max-w-md mx-auto text-center p-8">
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-white mb-2">Oops!</h1>
            <h2 className="text-xl font-semibold text-white mb-4">Something went wrong</h2>
            <p className="text-white/60 mb-6">
              We encountered an unexpected error. Don't worry, our team has been notified and we're working to fix it.
            </p>
          </div>

          <div className="space-y-4">
            <Button onClick={reset} className="w-full bg-white text-black hover:bg-white/90">
              Try Again
            </Button>
            <Link href="/">
              <Button variant="outline" className="w-full border-white/20 text-white bg-transparent hover:bg-white/10">
                Go Home
              </Button>
            </Link>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
