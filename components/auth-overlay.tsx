"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface AuthOverlayProps {
  onClose: () => void
  onComplete: (profile: {
    name: string
    email: string
    phone: string
    address: string
    diseases: string
    foodAllergies: string
    envAllergies: string
    drugAllergies: string
  }) => void
}

export function AuthOverlay({ onClose, onComplete }: AuthOverlayProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    diseases: "",
    foodAllergies: "",
    envAllergies: "",
    drugAllergies: ""
  })

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleComplete = () => {
    if (formData.name && formData.email) {
      onComplete(formData)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gradient-to-br from-orange-500/90 via-amber-400/90 to-yellow-400/90 backdrop-blur-sm">
      <div className="w-full max-w-xl bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden animate-fade-in-up" style={{ animationFillMode: "forwards" }}>
        {/* Header */}
        <div className="p-6 border-b border-orange-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
              PulseCare
            </span>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 font-medium flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Site
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-6 pt-6">
          <div className="h-2 bg-orange-100 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500"
              style={{ width: step === 1 ? "50%" : "100%" }}
            />
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Step {step} of 2
          </p>
        </div>

        {/* Form Content */}
        <div className="p-6">
          {step === 1 ? (
            <div className="space-y-6 animate-slide-up">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Create Your Health Account
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Enter your personal information to get started
                </p>
              </div>

              <div className="space-y-4">
                <Input
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  className="h-12 rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
                />
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="h-12 rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
                />
                <Input
                  type="tel"
                  placeholder="Mobile Number"
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  className="h-12 rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
                />
                <Input
                  type="text"
                  placeholder="Residential Address"
                  value={formData.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  className="h-12 rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>

              <Button
                onClick={() => setStep(2)}
                disabled={!formData.name || !formData.email}
                className="w-full h-12 bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-600 hover:to-amber-500 text-white font-semibold rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Health Profile
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          ) : (
            <div className="space-y-6 animate-slide-up">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Medical Questionnaire
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Help us personalize your health experience
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Chronic Diseases
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g. Diabetes, Hypertension"
                    value={formData.diseases}
                    onChange={(e) => updateField("diseases", e.target.value)}
                    className="h-12 rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Food Allergies
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g. Nuts, Shellfish"
                    value={formData.foodAllergies}
                    onChange={(e) => updateField("foodAllergies", e.target.value)}
                    className="h-12 rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Environmental Allergies
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g. Pollen, Dust"
                    value={formData.envAllergies}
                    onChange={(e) => updateField("envAllergies", e.target.value)}
                    className="h-12 rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Drug Allergies
                  </label>
                  <Input
                    type="text"
                    placeholder="e.g. Penicillin, Aspirin"
                    value={formData.drugAllergies}
                    onChange={(e) => updateField("drugAllergies", e.target.value)}
                    className="h-12 rounded-xl border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setStep(1)}
                  variant="outline"
                  className="flex-1 h-12 rounded-xl border-orange-200 dark:border-gray-600 bg-transparent text-gray-900 dark:text-white hover:border-orange-400"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Back
                </Button>
                <Button
                  onClick={handleComplete}
                  className="flex-1 h-12 bg-gradient-to-r from-orange-500 to-amber-400 hover:from-orange-600 hover:to-amber-500 text-white font-semibold rounded-xl shadow-lg"
                >
                  <Check className="w-5 h-5 mr-2" />
                  Finalize My Account
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
