import React from 'react'
import { Cpu, Sparkles } from 'lucide-react'

export const FeaturedArticleBanner: React.FC = () => {
  return (
    <div className="relative w-full lg:w-[400px] h-[210px] rounded-2xl bg-navy-950/90 border border-slate-800 overflow-hidden flex items-center justify-center p-4 shadow-xl flex-shrink-0">
      {/* Background ambient cyber glow */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Cyber circuit grid pattern */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #38BDF8 1px, transparent 1px), linear-gradient(to right, #0066FF 1px, transparent 1px), linear-gradient(to bottom, #0066FF 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      />

      <div className="relative z-10 flex items-center justify-between w-full max-w-sm px-2">
        {/* Left: Python Logo Graphic */}
        <div className="relative w-24 h-24 sm:w-26 sm:h-26 flex items-center justify-center filter drop-shadow-[0_0_15px_rgba(56,189,248,0.35)]">
          <svg viewBox="0 0 128 128" className="w-full h-full">
            <defs>
              <linearGradient id="pyBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#0066FF" />
              </linearGradient>
              <linearGradient id="pyYellow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
            </defs>
            {/* Python Blue Half */}
            <path
              d="M63.5 12c-27.6 0-26 12-26 12l.03 12.4H64v3.7H27.4S12 38.3 12 65.5c0 27.3 13.5 26.3 13.5 26.3h8.1v-11.4s-.4-13.6 13.4-13.6h26.7s12.9.2 12.9-12.6V24.6s1.9-12.6-23.1-12.6zm-14.7 7.7a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4z"
              fill="url(#pyBlue)"
            />
            {/* Python Yellow Half */}
            <path
              d="M64.5 116c27.6 0 26-12 26-12l-.03-12.4H64v-3.7h36.6s15.4 1.8 15.4-25.4c0-27.3-13.5-26.3-13.5-26.3h-8.1v11.4s.4 13.6-13.4 13.6H53.9s-12.9-.2-12.9 12.6v29.6s-1.9 12.6 23.1 12.6zm14.7-7.7a4.2 4.2 0 1 1 0-8.4 4.2 4.2 0 0 1 0 8.4z"
              fill="url(#pyYellow)"
            />
          </svg>
        </div>

        {/* Center: Glowing Connection Pulses / Neural Synapses */}
        <div className="flex-1 flex flex-col items-center justify-center px-2 relative">
          <svg className="w-full h-12 overflow-visible" viewBox="0 0 100 40">
            <path
              d="M 5 20 Q 50 5 95 20"
              fill="none"
              stroke="#0066FF"
              strokeWidth="2"
              strokeDasharray="4 2"
              className="animate-pulse"
            />
            <path
              d="M 5 20 Q 50 35 95 20"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeDasharray="3 3"
            />
            <circle cx="50" cy="20" r="3" fill="#34D399" className="animate-ping" />
          </svg>
        </div>

        {/* Right: Glowing AI Brain Chip */}
        <div className="relative flex flex-col items-center justify-center">
          <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl bg-navy-900 border border-blue-500/40 shadow-glow-blue flex flex-col items-center justify-center relative group">
            {/* Inner icon */}
            <div className="flex items-center justify-center">
              <Cpu className="w-9 h-9 text-electric-400 animate-pulse" />
            </div>
            
            {/* AI badge */}
            <div className="absolute -bottom-2 px-2.5 py-0.5 rounded-full bg-blue-600 border border-blue-400 text-[10px] font-mono font-bold text-white tracking-widest shadow-md shadow-blue-600/40">
              AI
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
