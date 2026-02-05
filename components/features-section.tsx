"use client"

import { useEffect, useRef, useState } from "react"

const features = [
  {
    icon: "📅",
    title: "Smart Daily Regimen",
    description: "Categorized morning, evening, and night tracking with precise \"Before/After Food\" allocation.",
    gradient: "from-orange-500 to-amber-400"
  },
  {
    icon: "🔍",
    title: "AI Prescription Scanner",
    description: "Optical Character Recognition (OCR) reads your handwritten prescriptions and auto-populates your schedule.",
    gradient: "from-amber-500 to-yellow-400"
  },
  {
    icon: "🎥",
    title: "Video Consultations",
    description: "Real-time WebRTC-powered video calls with verified specialists directly from your dashboard.",
    gradient: "from-orange-400 to-rose-400"
  },
  {
    icon: "🚨",
    title: "One-Click SOS",
    description: "A high-visibility emergency card displaying blood type, critical allergies, and contact info for paramedics.",
    gradient: "from-red-500 to-orange-400"
  },
  {
    icon: "☁️",
    title: "Community Allergy Cloud",
    description: "Real-time data visualization of common regional allergies mixed with your personal health profile.",
    gradient: "from-amber-400 to-orange-300"
  },
  {
    icon: "💳",
    title: "Shop Cheaply",
    description: "Instant price comparison across global pharmacies to ensure you get the most affordable medication.",
    gradient: "from-yellow-500 to-amber-400"
  },
  {
    icon: "📊",
    title: "Health Dashboard",
    description: "A Glassmorphic overview of your adherence, upcoming appointments, and active medical alerts.",
    gradient: "from-orange-500 to-yellow-400"
  },
  {
    icon: "🔒",
    title: "Private Vault",
    description: "Encrypted local storage for your medical records, profile photos, and past prescriptions.",
    gradient: "from-stone-500 to-amber-600"
  }
]

export function FeaturesSection() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"))
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set([...prev, index]))
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    )

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 bg-clip-text text-transparent">
              The PulseCare Suite
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A complete healthcare ecosystem designed for 2026.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => { cardsRef.current[index] = el }}
              data-index={index}
              className={`
                group relative bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl 
                rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50
                hover-lift hover-glow cursor-pointer
                ${visibleCards.has(index) ? "animate-fade-in-up" : "opacity-0"}
              `}
              style={{ 
                animationDelay: `${index * 0.1}s`,
                animationFillMode: "forwards"
              }}
            >
              {/* Gradient Border Glow on Hover - Fade In */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.gradient} rounded-2xl opacity-0 group-hover:opacity-70 transition-opacity duration-500 blur-md -z-10`} />
              
              <div className="relative">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-2xl mb-4 shadow-lg icon-hover`}>
                  {feature.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 transition-colors duration-300 group-hover:text-orange-500 dark:group-hover:text-orange-400">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Subtle overlay on hover - Fade effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/30 to-transparent dark:from-gray-700/30 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
