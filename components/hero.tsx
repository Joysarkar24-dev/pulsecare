"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Heart, Shield, Zap } from "lucide-react"

interface HeroProps {
  onScrollToFeatures: () => void
}

export function Hero({ onScrollToFeatures }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-orange-50/20 to-amber-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-16">
      {/* Background Elements - Soft warm tones */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200/15 dark:bg-orange-500/10 rounded-full blur-3xl transition-opacity duration-700" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200/15 dark:bg-amber-500/10 rounded-full blur-3xl transition-opacity duration-700" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-orange-100/10 to-amber-100/10 dark:from-orange-500/5 dark:to-amber-500/5 rounded-full blur-3xl" />
      </div>

      {/* Floating Icons - Hover lift with warm tones */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 opacity-0 animate-fade-in" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
          <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-2xl shadow-xl flex items-center justify-center hover-lift">
            <Heart className="w-8 h-8 text-orange-500" />
          </div>
        </div>
        <div className="absolute top-1/3 right-1/4 opacity-0 animate-fade-in" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
          <div className="w-14 h-14 bg-white dark:bg-gray-800 rounded-2xl shadow-xl flex items-center justify-center hover-lift">
            <Shield className="w-7 h-7 text-amber-500" />
          </div>
        </div>
        <div className="absolute bottom-1/3 left-1/3 opacity-0 animate-fade-in" style={{ animationDelay: "0.7s", animationFillMode: "forwards" }}>
          <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-2xl shadow-xl flex items-center justify-center hover-lift">
            <Zap className="w-6 h-6 text-orange-400" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200/50 dark:border-gray-700/50 mb-8 shadow-lg opacity-0 animate-fade-in-up" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
          <span className="w-2 h-2 bg-green-500 rounded-full" />
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">AI-Powered Health Platform</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight opacity-0 animate-fade-in-up" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          <span className="text-gray-900 dark:text-white">Your Health,</span>
          <br />
          <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 bg-clip-text text-transparent">
            Digitally Organized.
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in-up" style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}>
          We track your dosage, manage appointments, and keep you informed with cutting-edge AI technology.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
          <Button
            onClick={onScrollToFeatures}
            size="lg"
            className="bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-600 hover:to-amber-500 text-white font-semibold px-8 py-6 rounded-full text-lg shadow-xl hover:shadow-2xl transition-all duration-400 hover:scale-105"
          >
            What We Offer
            <ArrowDown className="w-5 h-5 ml-2" />
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-orange-200 dark:border-orange-800 hover:border-orange-400 dark:hover:border-orange-500 px-8 py-6 rounded-full text-lg font-semibold transition-all duration-400 hover:scale-105 bg-transparent text-gray-700 dark:text-gray-200"
          >
            Watch Demo
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto opacity-0 animate-fade-in-up" style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}>
          {[
            { value: "50K+", label: "Users" },
            { value: "99.9%", label: "Uptime" },
            { value: "24/7", label: "Support" },
          ].map((stat, index) => (
            <div key={index} className="text-center hover-lift cursor-default">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator - Fade in */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in" style={{ animationDelay: "1s", animationFillMode: "forwards" }}>
        <div className="w-8 h-12 border-2 border-orange-300 dark:border-orange-700 rounded-full flex items-start justify-center p-2 hover:border-orange-500 transition-colors duration-300">
          <div className="w-1.5 h-3 bg-orange-300 dark:bg-orange-700 rounded-full" />
        </div>
      </div>
    </section>
  )
}
