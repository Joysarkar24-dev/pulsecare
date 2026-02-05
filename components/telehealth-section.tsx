"use client"

import { Video, Clock, User } from "lucide-react"
import { Button } from "@/components/ui/button"

interface TelehealthSectionProps {
  onStartConsultation: (doctorName: string) => void
}

const doctors = [
  {
    name: "Dr. Sarah Smith",
    specialty: "General Physician",
    status: "online",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face",
    waitTime: null
  },
  {
    name: "Dr. James Wilson",
    specialty: "Cardiologist",
    status: "busy",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face",
    waitTime: "5m"
  },
  {
    name: "Dr. Emily Chen",
    specialty: "Dermatologist",
    status: "online",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop&crop=face",
    waitTime: null
  },
  {
    name: "Dr. Michael Brown",
    specialty: "Neurologist",
    status: "offline",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop&crop=face",
    waitTime: null
  }
]

export function TelehealthSection({ onStartConsultation }: TelehealthSectionProps) {
  return (
    <section id="telehealth" className="relative py-16 px-4">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-2xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 to-orange-400 shadow-lg mb-4">
              <Video className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Live Video Consultation</h2>
            <p className="text-gray-600 dark:text-gray-400">Connect with verified specialists in seconds.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map((doctor, index) => (
              <div
                key={doctor.name}
                className={`
                  relative bg-white dark:bg-gray-700/50 rounded-2xl p-6 border border-gray-200/50 dark:border-gray-600/50
                  hover-lift video-hover opacity-0 animate-fade-in-up
                  ${doctor.status === "online" ? "card-hover-border" : ""}
                `}
                style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "forwards" }}
              >
                {/* Status Badge */}
                <div className={`
                  absolute -top-2 -right-2 px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg
                  ${doctor.status === "online" 
                    ? "bg-gradient-to-r from-green-500 to-emerald-400" 
                    : doctor.status === "busy"
                      ? "bg-gradient-to-r from-amber-500 to-orange-400"
                      : "bg-gradient-to-r from-gray-500 to-gray-400"
                  }
                `}>
                  {doctor.status === "online" ? "Online" : doctor.status === "busy" ? "In Session" : "Offline"}
                </div>

                <div className="text-center">
                  <div className="relative w-20 h-20 mx-auto mb-4">
                    <img
                      src={doctor.image || "/placeholder.svg"}
                      alt={doctor.name}
                      className="w-full h-full rounded-full object-cover border-4 border-white dark:border-gray-600 shadow-lg"
                    />
                    {doctor.status === "online" && (
                      <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white dark:border-gray-700 rounded-full" />
                    )}
                  </div>

                  <h4 className="font-bold text-gray-900 dark:text-white mb-1">{doctor.name}</h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{doctor.specialty}</p>

                  {doctor.status === "online" ? (
                    <Button
                      onClick={() => onStartConsultation(doctor.name)}
                      className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Join Call
                    </Button>
                  ) : doctor.status === "busy" ? (
                    <Button
                      disabled
                      className="w-full bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 font-semibold rounded-xl cursor-not-allowed"
                    >
                      <Clock className="w-4 h-4 mr-2" />
                      Wait ({doctor.waitTime})
                    </Button>
                  ) : (
                    <Button
                      disabled
                      className="w-full bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 font-semibold rounded-xl cursor-not-allowed"
                    >
                      <User className="w-4 h-4 mr-2" />
                      Unavailable
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
