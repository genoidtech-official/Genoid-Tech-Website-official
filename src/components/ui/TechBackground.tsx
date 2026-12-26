import React from 'react'

export const TechBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dark gradient radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-gradient-to-b from-blue-600/10 via-electric-500/5 to-transparent blur-[120px] -z-10" />
      <div className="absolute top-[35%] right-0 w-[450px] h-[450px] bg-emerald-500/5 blur-[140px] -z-10" />
      <div className="absolute bottom-10 left-[-100px] w-[500px] h-[500px] bg-blue-500/5 blur-[150px] -z-10" />

      {/* Cyber grid lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Subtle floating ambient light dots */}
      <div className="hidden lg:block">
        <div className="absolute top-24 left-[15%] w-1.5 h-1.5 rounded-full bg-electric-400/40 animate-ping" />
        <div className="absolute top-80 right-[20%] w-1.5 h-1.5 rounded-full bg-emerald-400/30 animate-pulse" />
        <div className="absolute top-[600px] left-[25%] w-1.5 h-1.5 rounded-full bg-blue-400/30" />
      </div>
    </div>
  )
}
