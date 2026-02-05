"use client"

export function NeonBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Medicine Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-20 dark:opacity-15"
        >
          <source 
            src="https://videos.pexels.com/video-files/5726691/5726691-uhd_2560_1440_30fps.mp4" 
            type="video/mp4" 
          />
        </video>
      </div>

      {/* Soft Color Overlay */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          background: `
            radial-gradient(ellipse at 20% 30%, rgba(251, 191, 36, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(251, 146, 60, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(253, 224, 171, 0.1) 0%, transparent 60%)
          `,
        }}
      />

      {/* White/Cream Overlay for soft blend */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/40 to-white/80 dark:from-gray-900/70 dark:via-gray-900/50 dark:to-gray-900/85" />
    </div>
  )
}
