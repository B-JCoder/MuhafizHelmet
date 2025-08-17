"use client"

import { useEffect, useState } from "react"

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 pt-24 pb-12 relative z-10">
        <div className="relative min-h-[calc(100vh-6rem)] flex flex-col justify-center">
          {/* Top Right Text */}
          <div className="absolute top-8 right-0 space-y-1 text-right">
            <p className="text-xs text-gray-400 tracking-[0.2em] font-light">LOREM IPSUM DOLOR SIT AMET,</p>
            <p className="text-xs text-gray-400 tracking-[0.2em] font-light">
              CONSECTETUR ADIPISCING ELIT, SED DO EIUSMOD
            </p>
            <p className="text-xs text-gray-400 tracking-[0.2em] font-light">TEMPOR INCIDIDUNT UT LABORE ET DOLORE</p>
            <p className="text-xs text-gray-400 tracking-[0.2em] font-light">MAGNA ALIQUA. QUIS IPSUM SUSPENDISSE</p>
          </div>

          <div className="relative flex items-center justify-center flex-1">
            {/* Helmet Image */}
            <div className="relative">
              <img
                src="/images/helmet-black.png"
                alt="Premium Motorcycle Helmet"
                className="w-96 h-auto object-contain filter drop-shadow-2xl"
                style={{
                  filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.6)) contrast(1.15) brightness(1.05)",
                }}
              />
            </div>

            {/* Innovation Text Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <h1 className="text-[8rem] font-black tracking-tighter leading-none text-gray-800/30 select-none">
                innovation
              </h1>
            </div>
          </div>

          <div className="absolute bottom-32 left-0 space-y-1">
            <p className="text-xs text-gray-400 tracking-[0.15em] font-light">
              LOREM IPSUM DOLOR SIT AMET, CONSECTETUR
            </p>
            <p className="text-xs text-gray-400 tracking-[0.15em] font-light">ADIPISCING ELIT, SED DO EIUSMOD TEMPOR</p>
          </div>

          <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2">
            <div className="w-20 h-20 relative">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="190 283"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-semibold text-white">SPEED</span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 right-8 flex space-x-4">
            <div className="w-2 h-2 rounded-full bg-white"></div>
            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
            <div className="w-1 h-1 rounded-full bg-gray-600 mt-0.5"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
