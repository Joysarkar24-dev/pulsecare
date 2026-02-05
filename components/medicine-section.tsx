"use client"

import { useState } from "react"
import { Plus, Pill } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface MedicineSectionProps {
  onAddMedicine: (medicine: {
    name: string
    timeSlot: "Morning" | "Evening" | "Night"
    mealRelation: "Before Food" | "After Food"
  }) => void
}

export function MedicineSection({ onAddMedicine }: MedicineSectionProps) {
  const [name, setName] = useState("")
  const [timeSlot, setTimeSlot] = useState<"Morning" | "Evening" | "Night">("Morning")
  const [mealRelation, setMealRelation] = useState<"Before Food" | "After Food">("Before Food")

  const handleSubmit = () => {
    if (!name.trim()) return
    onAddMedicine({ name, timeSlot, mealRelation })
    setName("")
  }

  return (
    <section className="relative py-16 px-4">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-2xl hover-glow transition-all duration-500">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg icon-hover">
              <Pill className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Add to Your Daily Regimen</h3>
              <p className="text-gray-500 dark:text-gray-400">Track your medications with ease</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-1">
              <Input
                type="text"
                placeholder="Medicine Name (e.g., Paracetamol)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 rounded-xl border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <Select value={timeSlot} onValueChange={(value: "Morning" | "Evening" | "Night") => setTimeSlot(value)}>
                <SelectTrigger className="h-12 rounded-xl border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                  <SelectValue placeholder="Time of Day" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl">
                  <SelectItem value="Morning" className="text-gray-900 dark:text-white">☀️ Morning</SelectItem>
                  <SelectItem value="Evening" className="text-gray-900 dark:text-white">🌇 Evening</SelectItem>
                  <SelectItem value="Night" className="text-gray-900 dark:text-white">🌙 Night</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Select value={mealRelation} onValueChange={(value: "Before Food" | "After Food") => setMealRelation(value)}>
                <SelectTrigger className="h-12 rounded-xl border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                  <SelectValue placeholder="Meal Relation" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl">
                  <SelectItem value="Before Food" className="text-gray-900 dark:text-white">🍽️ Before Food</SelectItem>
                  <SelectItem value="After Food" className="text-gray-900 dark:text-white">🍴 After Food</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Button
                onClick={handleSubmit}
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add Medicine
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
