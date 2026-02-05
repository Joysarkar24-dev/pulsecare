"use client"

import { Moon, Sun, Activity, AlertTriangle, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HealthDashboardProps {
  adherence: number
  allergyCount: number
  nextAppointment: string
  darkMode: boolean
  onToggleDarkMode: () => void
}

export function HealthDashboard({ 
  adherence, 
  allergyCount, 
  nextAppointment,
  darkMode,
  onToggleDarkMode 
}: HealthDashboardProps) {
  return (
    <section className="relative py-12 px-4 bg-gradient-to-r from-orange-50/30 via-white to-amber-50/30 dark:from-gray-800/50 dark:via-gray-900 dark:to-gray-800/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Health Overview
          </h2>
          <Button
            variant="outline"
            onClick={onToggleDarkMode}
            className="flex items-center gap-2 rounded-full px-4 py-2 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all bg-transparent"
          >
            {darkMode ? <Sun className="w-4 h-4 text-yellow-500" /> : <Moon className="w-4 h-4" />}
            <span className="hidden sm:inline">{darkMode ? "Light Mode" : "Dark Mode"}</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Adherence Card */}
          <div className="glass-card p-6 rounded-2xl bg-white/90 dark:bg-gray-800/90 border border-gray-200/50 dark:border-gray-700/50 hover-lift hover-glow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center shadow-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-200">Adherence</h4>
            </div>
            
            <div className="relative w-32 h-32 mx-auto mb-4">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  className="text-orange-100 dark:text-gray-700"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="url(#gradient)"
                  strokeWidth="12"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${adherence * 3.52} 352`}
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#fbbf24" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">{adherence}%</span>
              </div>
            </div>
            
            <p className="text-center text-gray-500 dark:text-gray-400">Meds Taken Today</p>
          </div>

          {/* Alerts Card */}
          <div className="glass-card p-6 rounded-2xl bg-white/90 dark:bg-gray-800/90 border border-gray-200/50 dark:border-gray-700/50 hover-lift hover-glow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-200">Alerts</h4>
            </div>
            
            <div className="flex items-center justify-center h-32">
              <div className="text-center">
                <span className="text-5xl font-bold text-amber-500">{allergyCount}</span>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Allergies Active</p>
              </div>
            </div>
          </div>

          {/* Appointments Card */}
          <div className="glass-card p-6 rounded-2xl bg-white/90 dark:bg-gray-800/90 border border-gray-200/50 dark:border-gray-700/50 hover-lift hover-glow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-200">Appointments</h4>
            </div>
            
            <div className="flex items-center justify-center h-32">
              <div className="text-center">
                <p className="text-lg font-medium text-gray-700 dark:text-gray-200">{nextAppointment}</p>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Next Scheduled</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
