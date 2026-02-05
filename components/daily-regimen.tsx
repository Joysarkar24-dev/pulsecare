"use client"

import { Check, Trash2, Sun, Sunset, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Medicine } from "@/app/page"

interface DailyRegimenProps {
  medicines: Medicine[]
  onToggleTaken: (id: string) => void
  onDelete: (id: string) => void
}

export function DailyRegimen({ medicines, onToggleTaken, onDelete }: DailyRegimenProps) {
  const morningMeds = medicines.filter(m => m.timeSlot === "Morning")
  const eveningMeds = medicines.filter(m => m.timeSlot === "Evening")
  const nightMeds = medicines.filter(m => m.timeSlot === "Night")

  const TimeBlock = ({ 
    title, 
    icon: Icon, 
    meds, 
    gradient,
    iconColor 
  }: { 
    title: string
    icon: typeof Sun
    meds: Medicine[]
    gradient: string
    iconColor: string
  }) => (
    <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        <h4 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h4>
      </div>

      {meds.length === 0 ? (
        <p className="text-gray-400 dark:text-gray-500 text-sm italic">No medications scheduled</p>
      ) : (
        <div className="space-y-3">
          {meds.map((med) => (
            <div
              key={med.id}
              className={`
                flex items-center justify-between p-3 rounded-xl border transition-all duration-300
                ${med.taken 
                  ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800" 
                  : "bg-gray-50 dark:bg-gray-700/50 border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500"
                }
              `}
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onToggleTaken(med.id)}
                  className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
                    ${med.taken 
                      ? "bg-green-500 border-green-500" 
                      : "border-gray-300 dark:border-gray-500 hover:border-blue-500"
                    }
                  `}
                >
                  {med.taken && <Check className="w-4 h-4 text-white" />}
                </button>
                <div>
                  <p className={`font-medium ${med.taken ? "text-green-700 dark:text-green-400 line-through" : "text-gray-900 dark:text-white"}`}>
                    {med.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{med.mealRelation}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(med.id)}
                className="text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <section id="daily-regimen" className="relative py-16 px-4">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <TimeBlock
            title="Morning"
            icon={Sun}
            meds={morningMeds}
            gradient="from-amber-400 to-orange-400"
            iconColor="text-white"
          />
          <TimeBlock
            title="Evening"
            icon={Sunset}
            meds={eveningMeds}
            gradient="from-orange-400 to-rose-400"
            iconColor="text-white"
          />
          <TimeBlock
            title="Night"
            icon={Moon}
            meds={nightMeds}
            gradient="from-indigo-500 to-purple-500"
            iconColor="text-white"
          />
        </div>
      </div>
    </section>
  )
}
