"use client"

import { useState, useEffect } from "react"
import { RefreshCw, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

const commonAllergies = [
  { name: "Pollen", count: 2453, severity: "high" },
  { name: "Dust Mites", count: 1892, severity: "high" },
  { name: "Pet Dander", count: 1654, severity: "medium" },
  { name: "Mold", count: 1243, severity: "medium" },
  { name: "Peanuts", count: 987, severity: "high" },
  { name: "Shellfish", count: 876, severity: "high" },
  { name: "Latex", count: 654, severity: "medium" },
  { name: "Penicillin", count: 543, severity: "high" },
  { name: "Eggs", count: 432, severity: "medium" },
  { name: "Milk", count: 398, severity: "low" },
  { name: "Soy", count: 321, severity: "low" },
  { name: "Wheat", count: 287, severity: "medium" },
]

export function AllergyTracker() {
  const [allergies, setAllergies] = useState(commonAllergies)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [status, setStatus] = useState("AI analyzing global health data...")
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  const refreshData = async () => {
    setIsRefreshing(true)
    setStatus("Fetching latest allergy reports...")
    
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Simulate updated data
    setAllergies(prev => prev.map(a => ({
      ...a,
      count: a.count + Math.floor(Math.random() * 100) - 50
    })).sort((a, b) => b.count - a.count))
    
    setStatus("Data synchronized successfully")
    setLastUpdated(new Date())
    setIsRefreshing(false)
  }

  const getSizeClass = (count: number) => {
    if (count > 2000) return "text-2xl md:text-3xl"
    if (count > 1500) return "text-xl md:text-2xl"
    if (count > 1000) return "text-lg md:text-xl"
    if (count > 500) return "text-base md:text-lg"
    return "text-sm md:text-base"
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "from-red-500 to-rose-400 hover:from-red-600 hover:to-rose-500"
      case "medium": return "from-amber-500 to-orange-400 hover:from-amber-600 hover:to-orange-500"
      case "low": return "from-green-500 to-emerald-400 hover:from-green-600 hover:to-emerald-500"
      default: return "from-gray-500 to-gray-400"
    }
  }

  return (
    <section id="awareness" className="relative py-16 px-4">
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-2xl hover-glow transition-all duration-500">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-green-400 flex items-center justify-center shadow-lg icon-hover">
                <Globe className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Global Allergy Intelligence</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{status}</p>
              </div>
            </div>
            <Button
              onClick={refreshData}
              disabled={isRefreshing}
              className="bg-gradient-to-r from-teal-500 to-green-400 hover:from-teal-600 hover:to-green-500 text-white rounded-xl shadow-lg transition-all duration-300"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>

          {/* Allergy Cloud */}
          <div className="flex flex-wrap items-center justify-center gap-3 min-h-[200px]">
            {allergies.map((allergy, index) => (
              <button
                key={allergy.name}
                className={`
                  px-4 py-2 rounded-full font-semibold text-white shadow-lg
                  bg-gradient-to-r ${getSeverityColor(allergy.severity)}
                  ${getSizeClass(allergy.count)}
                  transition-all duration-400 hover:scale-110 hover:shadow-xl
                  opacity-0 animate-fade-in-scale
                `}
                style={{ animationDelay: `${index * 0.05}s`, animationFillMode: "forwards" }}
              >
                {allergy.name}
                <span className="ml-2 text-white/80 text-xs">({allergy.count.toLocaleString()})</span>
              </button>
            ))}
          </div>

          <p className="text-center text-gray-400 dark:text-gray-500 text-sm mt-6">
            Last updated: {lastUpdated.toLocaleString()}
          </p>
        </div>
      </div>
    </section>
  )
}
