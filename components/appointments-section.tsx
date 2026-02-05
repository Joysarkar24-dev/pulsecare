"use client"

import { useState } from "react"
import { Calendar, ChevronLeft, ChevronRight, Bell, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import type { Appointment } from "@/app/page"

interface AppointmentsSectionProps {
  appointments: Appointment[]
  onAddAppointment: (appointment: Omit<Appointment, "id">) => void
}

export function AppointmentsSection({ appointments, onAddAppointment }: AppointmentsSectionProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [doctorName, setDoctorName] = useState("")
  const [appointmentDate, setAppointmentDate] = useState("")
  const [notify, setNotify] = useState(false)

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()

  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"]

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const handleSubmit = () => {
    if (!doctorName.trim() || !appointmentDate) return
    onAddAppointment({ doctorName, date: appointmentDate, notify })
    setDoctorName("")
    setAppointmentDate("")
    setNotify(false)
  }

  const hasAppointment = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return appointments.some(app => app.date.startsWith(dateStr))
  }

  return (
    <section className="relative py-16 px-4">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Doctor Appointments
          </h2>
          <p className="text-gray-600 dark:text-gray-400">Schedule and manage your medical visits</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calendar */}
          <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-3xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="ghost"
                size="icon"
                onClick={prevMonth}
                className="rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={nextMonth}
                className="rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                <div key={day} className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 py-2">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {[...Array(firstDayOfMonth)].map((_, i) => (
                <div key={`empty-${i}`} className="h-10" />
              ))}
              {[...Array(daysInMonth)].map((_, i) => {
                const day = i + 1
                const isToday = new Date().toDateString() === new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString()
                const hasApp = hasAppointment(day)

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}
                    className={`
                      h-10 rounded-lg font-medium text-sm transition-all duration-200
                      ${isToday 
                        ? "bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg" 
                        : hasApp
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      }
                    `}
                  >
                    {day}
                    {hasApp && !isToday && (
                      <span className="block w-1.5 h-1.5 bg-green-500 rounded-full mx-auto mt-0.5" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Appointment Form */}
          <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-3xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Schedule New Visit</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Book your next appointment</p>
              </div>
            </div>

            <div className="space-y-4">
              <Input
                type="text"
                placeholder="Doctor/Clinic Name"
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                className="h-12 rounded-xl border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />

              <Input
                type="datetime-local"
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                className="h-12 rounded-xl border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />

              <div className="flex items-center space-x-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                <Checkbox
                  id="notify"
                  checked={notify}
                  onCheckedChange={(checked) => setNotify(checked as boolean)}
                  className="border-gray-300 dark:border-gray-600"
                />
                <label htmlFor="notify" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 cursor-pointer">
                  <Bell className="w-4 h-4" />
                  Notify me 12h before
                </label>
              </div>

              <Button
                onClick={handleSubmit}
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Plus className="w-5 h-5 mr-2" />
                Book Appointment
              </Button>
            </div>

            {/* Upcoming Appointments */}
            {appointments.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Upcoming</h4>
                <div className="space-y-2">
                  {appointments.slice(0, 3).map((app) => (
                    <div key={app.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{app.doctorName}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {new Date(app.date).toLocaleDateString("en-US", { 
                            weekday: "short", 
                            month: "short", 
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit"
                          })}
                        </p>
                      </div>
                      {app.notify && <Bell className="w-4 h-4 text-blue-500" />}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
