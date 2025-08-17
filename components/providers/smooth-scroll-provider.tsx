"use client"

import type React from "react"
import { useEffect, useState } from "react"

interface SmoothScrollProviderProps {
  children: React.ReactNode
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)

    // Only load Lenis on client side to avoid SSR issues
    if (typeof window !== "undefined") {
      import("lenis")
        .then(({ default: Lenis }) => {
          const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
          })

          function raf(time: number) {
            lenis.raf(time)
            requestAnimationFrame(raf)
          }

          requestAnimationFrame(raf)

          return () => {
            lenis.destroy()
          }
        })
        .catch(() => {
          // Fallback if Lenis fails to load
          console.log("Lenis smooth scroll not available")
        })
    }
  }, [])

  if (!isClient) {
    return <>{children}</>
  }

  return <>{children}</>
}
