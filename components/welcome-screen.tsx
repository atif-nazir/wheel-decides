"use client"

import { useEffect, useState } from "react"

interface WelcomeScreenProps {
  onComplete: () => void
}

export function WelcomeScreen({ onComplete }: WelcomeScreenProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    // Start animation after a brief delay
    const timer = setTimeout(() => {
      setIsAnimating(true)
    }, 500)

    // Complete animation and show main content
    const completeTimer = setTimeout(() => {
      onComplete()
    }, 1000)

    return () => {
      clearTimeout(timer)
      clearTimeout(completeTimer)
    }
  }, [onComplete])

  return (
    <div className="fixed inset-0 bg-background z-50 flex items-center justify-center overflow-hidden">
      {/* Gate Animation Container */}
      <div className="relative w-full h-full flex">
        {/* Left Gate */}
        <div
          className={`w-1/2 h-full bg-gradient-to-r from-primary/20 to-primary/10 border-r-2 border-primary/30 transition-transform duration-2000 ease-in-out ${
            isAnimating ? "-translate-x-full" : "translate-x-0"
          }`}
          style={{
            background: "linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(34, 197, 94, 0.05) 100%)",
            boxShadow: "inset -10px 0 20px rgba(34, 197, 94, 0.1)",
          }}
        >
          {/* Gate Handle */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-16 bg-primary/40 rounded-full"></div>
          {/* Gate Panels */}
          <div className="absolute inset-y-0 right-0 w-px bg-primary/50"></div>
          <div className="absolute inset-y-0 right-8 w-px bg-primary/30"></div>
          <div className="absolute inset-y-0 right-16 w-px bg-primary/20"></div>
        </div>

        {/* Right Gate */}
        <div
          className={`w-1/2 h-full bg-gradient-to-l from-primary/20 to-primary/10 border-l-2 border-primary/30 transition-transform duration-2000 ease-in-out ${
            isAnimating ? "translate-x-full" : "translate-x-0"
          }`}
          style={{
            background: "linear-gradient(225deg, rgba(34, 197, 94, 0.2) 0%, rgba(34, 197, 94, 0.05) 100%)",
            boxShadow: "inset 10px 0 20px rgba(34, 197, 94, 0.1)",
          }}
        >
          {/* Gate Handle */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-16 bg-primary/40 rounded-full"></div>
          {/* Gate Panels */}
          <div className="absolute inset-y-0 left-0 w-px bg-primary/50"></div>
          <div className="absolute inset-y-0 left-8 w-px bg-primary/30"></div>
          <div className="absolute inset-y-0 left-16 w-px bg-primary/20"></div>
        </div>

        {/* Center Glow Effect */}
        <div
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-full bg-primary/30 transition-all duration-2000 ease-in-out ${
            isAnimating ? "w-screen opacity-20" : "w-2 opacity-60"
          }`}
          style={{
            background: "linear-gradient(to bottom, transparent 0%, rgba(34, 197, 94, 0.3) 50%, transparent 100%)",
            filter: "blur(2px)",
          }}
        ></div>
      </div>

      {/* Subtle particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-primary/20 rounded-full transition-all duration-3000 ease-out ${
              isAnimating ? "opacity-0 scale-150" : "opacity-100 scale-100"
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          ></div>
        ))}
      </div>
    </div>
  )
}
