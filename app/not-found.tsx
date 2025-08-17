import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GlassCard } from "@/components/ui/glass-card"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0A0A] to-[#111111] pt-24 flex items-center justify-center">
      <div className="container mx-auto px-4">
        <GlassCard className="max-w-md mx-auto text-center p-8">
          <div className="mb-6">
            <h1 className="text-6xl font-bold text-white mb-2">404</h1>
            <h2 className="text-2xl font-semibold text-white mb-4">Page Not Found</h2>
            <p className="text-white/60 mb-6">
              Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or you entered the
              wrong URL.
            </p>
          </div>

          <div className="space-y-4">
            <Link href="/">
              <Button className="w-full bg-white text-black hover:bg-white/90">Go Home</Button>
            </Link>
            <Link href="/categories">
              <Button variant="outline" className="w-full border-white/20 text-white bg-transparent hover:bg-white/10">
                Browse Categories
              </Button>
            </Link>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
