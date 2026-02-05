"use client"

import { useState, useEffect, useRef } from "react"
import { Mic, MicOff, Video, VideoOff, PhoneOff } from "lucide-react"
import { Button } from "@/components/ui/button"

interface VideoCallOverlayProps {
  doctorName: string
  onEnd: () => void
}

export function VideoCallOverlay({ doctorName, onEnd }: VideoCallOverlayProps) {
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOff, setIsVideoOff] = useState(false)
  const [callDuration, setCallDuration] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    // Request camera access
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then(stream => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      })
      .catch(err => {
        console.log("Camera access denied:", err)
      })

    // Call duration timer
    const timer = setInterval(() => {
      setCallDuration(prev => prev + 1)
    }, 1000)

    return () => {
      clearInterval(timer)
      // Stop all tracks when component unmounts
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleEndCall = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach(track => track.stop())
    }
    onEnd()
  }

  return (
    <div className="fixed inset-0 z-50 bg-gray-900 flex items-center justify-center">
      <div className="w-full max-w-6xl p-4">
        <div className="relative bg-gray-800 rounded-3xl overflow-hidden shadow-2xl animate-video-glow">
          {/* Main Video (Doctor) */}
          <div className="relative aspect-video bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <Video className="w-16 h-16 text-white" />
              </div>
              <p className="text-white text-xl font-semibold">{doctorName}</p>
              <p className="text-gray-400 mt-2">Connecting...</p>
            </div>

            {/* Call Duration */}
            <div className="absolute top-4 left-4 px-4 py-2 bg-black/50 rounded-full">
              <span className="text-white font-mono">{formatDuration(callDuration)}</span>
            </div>

            {/* Doctor Name Badge */}
            <div className="absolute top-4 right-4 px-4 py-2 bg-blue-600 rounded-full">
              <span className="text-white font-semibold">{doctorName}</span>
            </div>
          </div>

          {/* User Video (Picture-in-Picture) */}
          <div className="absolute bottom-24 right-4 w-48 h-36 rounded-2xl overflow-hidden border-4 border-white/20 shadow-xl bg-gray-700">
            {isVideoOff ? (
              <div className="w-full h-full flex items-center justify-center bg-gray-800">
                <VideoOff className="w-8 h-8 text-gray-500" />
              </div>
            ) : (
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover transform scale-x-[-1]"
              />
            )}
          </div>

          {/* Controls */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
            <div className="flex items-center justify-center gap-4">
              <Button
                onClick={() => setIsMuted(!isMuted)}
                className={`w-14 h-14 rounded-full transition-all duration-300 ${
                  isMuted 
                    ? "bg-red-500 hover:bg-red-600" 
                    : "bg-gray-700 hover:bg-gray-600"
                }`}
              >
                {isMuted ? <MicOff className="w-6 h-6 text-white" /> : <Mic className="w-6 h-6 text-white" />}
              </Button>

              <Button
                onClick={handleEndCall}
                className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 transition-all duration-300 hover:scale-110"
              >
                <PhoneOff className="w-7 h-7 text-white" />
              </Button>

              <Button
                onClick={() => setIsVideoOff(!isVideoOff)}
                className={`w-14 h-14 rounded-full transition-all duration-300 ${
                  isVideoOff 
                    ? "bg-red-500 hover:bg-red-600" 
                    : "bg-gray-700 hover:bg-gray-600"
                }`}
              >
                {isVideoOff ? <VideoOff className="w-6 h-6 text-white" /> : <Video className="w-6 h-6 text-white" />}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
