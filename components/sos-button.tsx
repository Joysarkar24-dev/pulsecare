"use client"

import { AlertTriangle, X, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { EmergencyInfo } from "@/app/page"

interface SOSButtonProps {
  showEmergency: boolean
  onToggle: () => void
  emergencyInfo: EmergencyInfo
  onSaveEmergencyInfo: (info: EmergencyInfo) => void
}

export function SOSButton({ showEmergency, onToggle, emergencyInfo, onSaveEmergencyInfo }: SOSButtonProps) {
  const handleSave = () => {
    // Get values from contenteditable elements
    const name = document.getElementById("sos-name")?.textContent || emergencyInfo.name
    const bloodType = document.getElementById("sos-blood")?.textContent || emergencyInfo.bloodType
    const allergies = document.getElementById("sos-allergies")?.textContent || emergencyInfo.allergies
    const conditions = document.getElementById("sos-conditions")?.textContent || emergencyInfo.conditions
    const contact = document.getElementById("sos-contact")?.textContent || emergencyInfo.contact

    onSaveEmergencyInfo({
      name,
      bloodType,
      allergies,
      conditions,
      contact
    })

    alert("Emergency info saved!")
  }

  return (
    <>
      {/* Floating SOS Button */}
      <button
        onClick={onToggle}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-rose-600 text-white font-bold text-lg shadow-2xl hover:scale-110 transition-all duration-300 hover:shadow-red-500/50 animate-pulse hover:animate-none"
      >
        SOS
      </button>

      {/* Emergency Modal */}
      {showEmergency && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-slide-up">
          <div className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border-4 border-red-500">
            {/* Header */}
            <div className="bg-gradient-to-r from-red-500 to-rose-600 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-8 h-8 text-white" />
                  <h1 className="text-2xl font-bold text-white">EMERGENCY MEDICAL ID</h1>
                </div>
                <button
                  onClick={onToggle}
                  className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <strong className="text-gray-700 dark:text-gray-300">Name:</strong>
                <span
                  id="sos-name"
                  contentEditable
                  suppressContentEditableWarning
                  className="text-gray-900 dark:text-white font-semibold focus:outline-none focus:bg-blue-100 dark:focus:bg-blue-900/30 px-2 py-1 rounded"
                >
                  {emergencyInfo.name}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <strong className="text-gray-700 dark:text-gray-300">Blood Type:</strong>
                <span
                  id="sos-blood"
                  contentEditable
                  suppressContentEditableWarning
                  className="text-2xl font-bold text-red-600 focus:outline-none focus:bg-blue-100 dark:focus:bg-blue-900/30 px-2 py-1 rounded"
                >
                  {emergencyInfo.bloodType}
                </span>
              </div>

              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-xl border-2 border-red-200 dark:border-red-800">
                <strong className="text-red-700 dark:text-red-400 block mb-2">Critical Allergies:</strong>
                <span
                  id="sos-allergies"
                  contentEditable
                  suppressContentEditableWarning
                  className="text-red-900 dark:text-red-200 focus:outline-none focus:bg-red-100 dark:focus:bg-red-900/50 px-2 py-1 rounded block"
                >
                  {emergencyInfo.allergies}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <strong className="text-gray-700 dark:text-gray-300">Conditions:</strong>
                <span
                  id="sos-conditions"
                  contentEditable
                  suppressContentEditableWarning
                  className="text-gray-900 dark:text-white focus:outline-none focus:bg-blue-100 dark:focus:bg-blue-900/30 px-2 py-1 rounded"
                >
                  {emergencyInfo.conditions}
                </span>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <strong className="text-gray-700 dark:text-gray-300">Emergency Contact:</strong>
                <span
                  id="sos-contact"
                  contentEditable
                  suppressContentEditableWarning
                  className="text-blue-600 dark:text-blue-400 font-semibold focus:outline-none focus:bg-blue-100 dark:focus:bg-blue-900/30 px-2 py-1 rounded"
                >
                  {emergencyInfo.contact}
                </span>
              </div>

              <Button
                onClick={handleSave}
                className="w-full h-12 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-bold rounded-xl shadow-lg"
              >
                <Save className="w-5 h-5 mr-2" />
                Save Emergency Info
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
