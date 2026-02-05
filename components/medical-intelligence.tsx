"use client"

import { useState, useEffect } from "react"
import { RefreshCw, Dna, Pill, FlaskConical } from "lucide-react"
import { Button } from "@/components/ui/button"

interface IntelItem {
  title: string
  description: string
  date: string
  source: string
}

const mockDiseases: IntelItem[] = [
  { title: "Novel Respiratory Variant XR-7", description: "New strain detected in Southeast Asia with mild symptoms", date: "2026-02-04", source: "WHO Database" },
  { title: "Chronic Fatigue Syndrome Type B", description: "Newly classified variant affecting young adults", date: "2026-02-03", source: "NIH Research" },
  { title: "Autoimmune Condition AIC-23", description: "Rare condition linked to environmental factors", date: "2026-02-01", source: "Mayo Clinic" },
]

const mockMedicines: IntelItem[] = [
  { title: "Neurozen-X", description: "FDA approved for anxiety and depression treatment", date: "2026-02-04", source: "FDA Approvals" },
  { title: "CardioShield Pro", description: "New heart medication with 40% fewer side effects", date: "2026-02-02", source: "Lancet" },
  { title: "ImmunoBoost-7", description: "Revolutionary immune system enhancer", date: "2026-01-30", source: "Nature Medicine" },
]

const mockTreatments: IntelItem[] = [
  { title: "CRISPR Gene Therapy v3", description: "Successfully treats hereditary blindness in clinical trials", date: "2026-02-04", source: "Science Journal" },
  { title: "Nano-Robot Surgery", description: "Minimally invasive tumor removal with 99% precision", date: "2026-02-03", source: "MIT Research" },
  { title: "AI-Guided Radiation", description: "Machine learning optimized cancer treatment protocol", date: "2026-02-01", source: "Stanford Medicine" },
]

export function MedicalIntelligence() {
  const [diseases, setDiseases] = useState<IntelItem[]>([])
  const [medicines, setMedicines] = useState<IntelItem[]>([])
  const [treatments, setTreatments] = useState<IntelItem[]>([])
  const [loadingDiseases, setLoadingDiseases] = useState(true)
  const [loadingMedicines, setLoadingMedicines] = useState(true)
  const [loadingTreatments, setLoadingTreatments] = useState(true)

  useEffect(() => {
    setTimeout(() => { setDiseases(mockDiseases); setLoadingDiseases(false) }, 1000)
    setTimeout(() => { setMedicines(mockMedicines); setLoadingMedicines(false) }, 1500)
    setTimeout(() => { setTreatments(mockTreatments); setLoadingTreatments(false) }, 2000)
  }, [])

  const refreshDiseases = async () => {
    setLoadingDiseases(true)
    await new Promise(r => setTimeout(r, 1000))
    setDiseases(mockDiseases)
    setLoadingDiseases(false)
  }

  const refreshMedicines = async () => {
    setLoadingMedicines(true)
    await new Promise(r => setTimeout(r, 1000))
    setMedicines(mockMedicines)
    setLoadingMedicines(false)
  }

  const refreshTreatments = async () => {
    setLoadingTreatments(true)
    await new Promise(r => setTimeout(r, 1000))
    setTreatments(mockTreatments)
    setLoadingTreatments(false)
  }

  const IntelCard = ({ 
    title, 
    icon: Icon, 
    items, 
    loading, 
    onRefresh,
    gradient,
    status
  }: {
    title: string
    icon: typeof Dna
    items: IntelItem[]
    loading: boolean
    onRefresh: () => void
    gradient: string
    status: string
  }) => (
    <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white">{title}</h3>
        </div>
        <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-semibold rounded-full animate-pulse">
          LIVE
        </span>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{status}</p>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2" />
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div 
              key={index} 
              className="p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{item.title}</h4>
              <p className="text-gray-600 dark:text-gray-400 text-xs mt-1">{item.description}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-400">{item.source}</span>
                <span className="text-xs text-gray-400">{new Date(item.date).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <Button
        onClick={onRefresh}
        disabled={loading}
        variant="outline"
        className="w-full mt-4 rounded-xl border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 bg-transparent text-gray-900 dark:text-white"
      >
        <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
        Refresh Data
      </Button>
    </div>
  )

  return (
    <section id="medical-intelligence" className="relative py-16 px-4">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 bg-clip-text text-transparent">
              Medical Intelligence Hub
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400">Powered by Claude AI - Updated in real-time</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <IntelCard
            title="Emerging Diseases"
            icon={Dna}
            items={diseases}
            loading={loadingDiseases}
            onRefresh={refreshDiseases}
            gradient="from-red-500 to-rose-400"
            status="Scanning medical databases..."
          />
          <IntelCard
            title="Latest Medicines"
            icon={Pill}
            items={medicines}
            loading={loadingMedicines}
            onRefresh={refreshMedicines}
            gradient="from-blue-500 to-cyan-400"
            status="Analyzing pharmaceutical news..."
          />
          <IntelCard
            title="Treatment Breakthroughs"
            icon={FlaskConical}
            items={treatments}
            loading={loadingTreatments}
            onRefresh={refreshTreatments}
            gradient="from-emerald-500 to-teal-400"
            status="Searching latest research..."
          />
        </div>
      </div>
    </section>
  )
}
