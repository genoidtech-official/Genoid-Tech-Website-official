import React from 'react'

export const TechBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-white">
      {/* Subtle executive blue & emerald ambient wash */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[520px] bg-gradient-to-b from-blue-50 via-sky-50/40 to-transparent blur-[90px] -z-10" />
      <div className="absolute top-[38%] right-[-80px] w-[420px] h-[420px] bg-emerald-50/70 blur-[120px] -z-10" />
      <div className="absolute bottom-10 left-[-100px] w-[480px] h-[480px] bg-blue-50/70 blur-[130px] -z-10" />

      {/* Crisp hairline architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-80 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,#000_65%,transparent_100%)]" />
    </div>
  )
}
