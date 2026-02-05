"use client"

import React from "react"

import { useState, useRef } from "react"
import { Camera, Upload, Check, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PrescriptionScannerProps {
  onMedicinesDetected: (medicines: Array<{
    name: string
    timeSlot: "Morning" | "Evening" | "Night"
    mealRelation: "Before Food" | "After Food"
  }>) => void
}

export function PrescriptionScanner({ onMedicinesDetected }: PrescriptionScannerProps) {
  const [status, setStatus] = useState<"idle" | "scanning" | "results">("idle")
  const [detectedMeds, setDetectedMeds] = useState<Array<{
    name: string
    timeSlot: "Morning" | "Evening" | "Night"
    mealRelation: "Before Food" | "After Food"
  }>>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setStatus("scanning")

    // Simulate OCR processing
    await new Promise(resolve => setTimeout(resolve, 2500))

    // Mock detected medicines
    const mockResults = [
      { name: "Paracetamol 500mg", timeSlot: "Morning" as const, mealRelation: "After Food" as const },
      { name: "Amoxicillin 250mg", timeSlot: "Evening" as const, mealRelation: "Before Food" as const },
      { name: "Omeprazole 20mg", timeSlot: "Night" as const, mealRelation: "Before Food" as const },
    ]

    setDetectedMeds(mockResults)
    setStatus("results")
  }

  const confirmScan = () => {
    onMedicinesDetected(detectedMeds)
    setStatus("idle")
    setDetectedMeds([])
  }

  return (
    <section id="prescription" className="relative py-16 px-4">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-400 shadow-lg mb-4">
              <Camera className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Prescription Scanner (AI)
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Upload a clear photo of your prescription to auto-allocate medicines.
            </p>
          </div>

          {status === "idle" && (
            <div className="flex flex-col items-center">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileUpload}
                className="hidden"
              />
              
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full max-w-md p-12 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl cursor-pointer hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all duration-300 group"
              >
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Upload className="w-8 h-8 text-purple-500" />
                  </div>
                  <p className="font-semibold text-gray-700 dark:text-gray-200 mb-1">
                    Take Photo / Upload
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Supports JPG, PNG, HEIC
                  </p>
                </div>
              </div>
            </div>
          )}

          {status === "scanning" && (
            <div className="text-center py-12">
              <Loader2 className="w-16 h-16 mx-auto mb-4 text-purple-500 animate-spin" />
              <p className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-2">
                Processing Prescription...
              </p>
              <p className="text-gray-500 dark:text-gray-400">
                Our AI is reading and analyzing your prescription
              </p>
            </div>
          )}

          {status === "results" && (
            <div className="animate-slide-up">
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-2xl p-6 mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-green-800 dark:text-green-300">AI Detected Data</h3>
                    <p className="text-sm text-green-600 dark:text-green-400">{detectedMeds.length} medicines identified</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {detectedMeds.map((med, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm"
                    >
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{med.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {med.timeSlot} • {med.mealRelation}
                        </p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        med.timeSlot === "Morning" 
                          ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                          : med.timeSlot === "Evening"
                            ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
                            : "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400"
                      }`}>
                        {med.timeSlot}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                onClick={confirmScan}
                className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Check className="w-5 h-5 mr-2" />
                Confirm & Add to Regimen
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
