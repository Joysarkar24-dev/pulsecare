"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { HealthDashboard } from "@/components/health-dashboard"
import { FeaturesSection } from "@/components/features-section"
import { MedicineSection } from "@/components/medicine-section"
import { DailyRegimen } from "@/components/daily-regimen"
import { AppointmentsSection } from "@/components/appointments-section"
import { AllergyTracker } from "@/components/allergy-tracker"
import { MedicalIntelligence } from "@/components/medical-intelligence"
import { TelehealthSection } from "@/components/telehealth-section"
import { PrescriptionScanner } from "@/components/prescription-scanner"
import { SOSButton } from "@/components/sos-button"
import { AuthOverlay } from "@/components/auth-overlay"
import { VideoCallOverlay } from "@/components/video-call-overlay"
import { NeonBackground } from "@/components/neon-background"

export interface Medicine {
  id: string
  name: string
  timeSlot: "Morning" | "Evening" | "Night"
  mealRelation: "Before Food" | "After Food"
  taken: boolean
}

export interface Appointment {
  id: string
  doctorName: string
  date: string
  notify: boolean
}

export interface EmergencyInfo {
  name: string
  bloodType: string
  allergies: string
  conditions: string
  contact: string
}

export default function PulseCare() {
  const [mounted, setMounted] = useState(false)
  const [showAuth, setShowAuth] = useState(false)
  const [showVideoCall, setShowVideoCall] = useState(false)
  const [showEmergency, setShowEmergency] = useState(false)
  const [currentDoctor, setCurrentDoctor] = useState("")
  const [darkMode, setDarkMode] = useState(false)
  
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [emergencyInfo, setEmergencyInfo] = useState<EmergencyInfo>({
    name: "Click to enter",
    bloodType: "O+",
    allergies: "List here",
    conditions: "List here",
    contact: "Phone number"
  })
  
  const [userProfile, setUserProfile] = useState<{
    name: string
    email: string
    phone: string
    address: string
    diseases: string
    foodAllergies: string
    envAllergies: string
    drugAllergies: string
  } | null>(null)

  // Fix hydration mismatch by ensuring client-only rendering for interactive parts
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    
    const savedMedicines = localStorage.getItem("pulsecare-medicines")
    const savedAppointments = localStorage.getItem("pulsecare-appointments")
    const savedEmergencyInfo = localStorage.getItem("pulsecare-emergency")
    const savedProfile = localStorage.getItem("pulsecare-profile")
    
    if (savedMedicines) setMedicines(JSON.parse(savedMedicines))
    if (savedAppointments) setAppointments(JSON.parse(savedAppointments))
    if (savedEmergencyInfo) setEmergencyInfo(JSON.parse(savedEmergencyInfo))
    if (savedProfile) setUserProfile(JSON.parse(savedProfile))
  }, [mounted])

  useEffect(() => {
    localStorage.setItem("pulsecare-medicines", JSON.stringify(medicines))
  }, [medicines])

  useEffect(() => {
    localStorage.setItem("pulsecare-appointments", JSON.stringify(appointments))
  }, [appointments])

  useEffect(() => {
    localStorage.setItem("pulsecare-emergency", JSON.stringify(emergencyInfo))
  }, [emergencyInfo])

  const addMedicine = (medicine: Omit<Medicine, "id" | "taken">) => {
    const newMedicine: Medicine = {
      ...medicine,
      id: Date.now().toString(),
      taken: false
    }
    setMedicines(prev => [...prev, newMedicine])
  }

  const toggleMedicineTaken = (id: string) => {
    setMedicines(prev => 
      prev.map(med => 
        med.id === id ? { ...med, taken: !med.taken } : med
      )
    )
  }

  const deleteMedicine = (id: string) => {
    setMedicines(prev => prev.filter(med => med.id !== id))
  }

  const addAppointment = (appointment: Omit<Appointment, "id">) => {
    const newAppointment: Appointment = {
      ...appointment,
      id: Date.now().toString()
    }
    setAppointments(prev => [...prev, newAppointment])
  }

  const startConsultation = (doctorName: string) => {
    setCurrentDoctor(doctorName)
    setShowVideoCall(true)
  }

  const completeSignUp = (profile: typeof userProfile) => {
    setUserProfile(profile)
    if (profile) {
      localStorage.setItem("pulsecare-profile", JSON.stringify(profile))
    }
    setShowAuth(false)
  }

  const adherencePercent = medicines.length > 0 
    ? Math.round((medicines.filter(m => m.taken).length / medicines.length) * 100)
    : 0

  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className={`min-h-screen relative overflow-x-hidden ${darkMode ? "dark" : ""}`}>
      <Header 
        onAuthClick={() => setShowAuth(true)} 
        userProfile={userProfile}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />
      
      <main className="relative">
        <Hero onScrollToFeatures={scrollToFeatures} />
        
        <HealthDashboard 
          adherence={adherencePercent}
          allergyCount={userProfile?.drugAllergies ? userProfile.drugAllergies.split(",").length : 0}
          nextAppointment={appointments[0]?.doctorName || "None Scheduled"}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
        />

        <div className="relative">
          <NeonBackground />
          
          <FeaturesSection />
          
          <MedicineSection onAddMedicine={addMedicine} />
          
          <DailyRegimen 
            medicines={medicines}
            onToggleTaken={toggleMedicineTaken}
            onDelete={deleteMedicine}
          />
          
          <AppointmentsSection 
            appointments={appointments}
            onAddAppointment={addAppointment}
          />
          
          <AllergyTracker />
          
          <MedicalIntelligence />
          
          <TelehealthSection onStartConsultation={startConsultation} />
          
          <PrescriptionScanner onMedicinesDetected={(meds) => {
            meds.forEach(med => addMedicine(med))
          }} />
        </div>
      </main>

      <SOSButton 
        showEmergency={showEmergency}
        onToggle={() => setShowEmergency(!showEmergency)}
        emergencyInfo={emergencyInfo}
        onSaveEmergencyInfo={setEmergencyInfo}
      />

      {showAuth && (
        <AuthOverlay 
          onClose={() => setShowAuth(false)}
          onComplete={completeSignUp}
        />
      )}

      {showVideoCall && (
        <VideoCallOverlay 
          doctorName={currentDoctor}
          onEnd={() => setShowVideoCall(false)}
        />
      )}
    </div>
  )
}
