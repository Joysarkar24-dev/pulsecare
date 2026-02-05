"use client"

import { useState } from "react"
import { Menu, X, User, Moon, Sun, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

interface HeaderProps {
  onAuthClick: () => void
  userProfile: {
    name: string
    email: string
  } | null
  darkMode: boolean
  onToggleDarkMode: () => void
}

const features = [
  { icon: "📅", label: "Smart Daily Regimen", href: "#daily-regimen" },
  { icon: "🔍", label: "AI Prescription Scanner", href: "#prescription" },
  { icon: "🎥", label: "Video Consultations", href: "#telehealth" },
  { icon: "🚨", label: "One-Click SOS", href: "#sos" },
  { icon: "☁️", label: "Community Allergy Cloud", href: "#awareness" },
  { icon: "💳", label: "Shop Cheaply", href: "#shop" },
  { icon: "📊", label: "Health Dashboard", href: "#dashboard" },
  { icon: "🔒", label: "Private Vault", href: "#vault" },
]

export function Header({ onAuthClick, userProfile, darkMode, onToggleDarkMode }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 bg-clip-text text-transparent">
              PulseCare
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {/* Features Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 text-gray-700 dark:text-gray-200 hover:text-orange-500 dark:hover:text-orange-400 transition-colors">
                  Features
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                className="w-64 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-orange-100/50 dark:border-gray-700/50 shadow-2xl rounded-xl p-2"
                align="center"
              >
                {features.map((feature, index) => (
                  <DropdownMenuItem 
                    key={index}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer hover:bg-gradient-to-r hover:from-orange-50 hover:to-amber-50 dark:hover:from-orange-900/20 dark:hover:to-amber-900/20 transition-all duration-200"
                    onClick={() => document.querySelector(feature.href)?.scrollIntoView({ behavior: "smooth" })}
                  >
                    <span className="text-xl">{feature.icon}</span>
                    <span className="text-gray-700 dark:text-gray-200 font-medium">{feature.label}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <a href="#telehealth" className="text-gray-600 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium">
              Consultations
            </a>
            <a href="#medical-intelligence" className="text-gray-600 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors font-medium">
              AI Intelligence
            </a>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleDarkMode}
              className="rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {darkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-gray-600" />}
            </Button>

            {userProfile ? (
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center text-white font-semibold shadow-lg">
                  {userProfile.name.charAt(0).toUpperCase()}
                </div>
              </div>
            ) : (
              <Button
                onClick={onAuthClick}
                className="bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-600 hover:to-amber-500 text-white font-semibold px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Sign In / Sign Up
              </Button>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200/50 dark:border-gray-700/50 animate-slide-up">
            <div className="space-y-2">
              <p className="px-3 py-2 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Features</p>
              {features.map((feature, index) => (
                <a
                  key={index}
                  href={feature.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="text-xl">{feature.icon}</span>
                  <span className="text-gray-700 dark:text-gray-200">{feature.label}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
