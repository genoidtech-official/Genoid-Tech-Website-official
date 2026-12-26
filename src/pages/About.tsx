import React from 'react'
import { 
  Globe, 
  Smartphone, 
  Code2, 
  Brain, 
  GraduationCap, 
  TrendingUp, 
  Shield, 
  Lightbulb, 
  Users 
} from 'lucide-react'
import { BRAND } from '../data/constants'

export const About: React.FC = () => {
  // 6 Mission Cards harmonized strictly with the dark navy, electric blue & emerald brand template
  const missionCards = [
    {
      title: 'Web Solutions',
      description: 'Professional websites and web applications that build your online presence and drive growth.',
      icon: Globe,
      color: 'bg-blue-500/10 border-blue-500/30 text-blue-600',
      hoverBorder: 'group-hover:border-blue-500/50',
    },
    {
      title: 'Mobile Applications',
      description: 'Custom mobile apps for iOS and Android that deliver seamless and engaging user experiences.',
      icon: Smartphone,
      color: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600',
      hoverBorder: 'group-hover:border-emerald-500/50',
    },
    {
      title: 'Custom Software',
      description: 'Tailored software solutions to streamline your operations and meet unique business needs.',
      icon: Code2,
      color: 'bg-sky-500/10 border-sky-500/30 text-sky-600',
      hoverBorder: 'group-hover:border-sky-500/50',
    },
    {
      title: 'AI-Powered Solutions',
      description: 'Intelligent solutions that automate, analyze and create new possibilities for your business.',
      icon: Brain,
      color: 'bg-blue-600/15 border-blue-500/40 text-electric-400',
      hoverBorder: 'group-hover:border-electric-500/50',
    },
    {
      title: 'Learning & Skill Development',
      description: 'Practical learning and industry-oriented training to build future-ready skills and career growth.',
      icon: GraduationCap,
      color: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600',
      hoverBorder: 'group-hover:border-emerald-500/50',
    },
    {
      title: 'Business Growth',
      description: 'Technology-driven solutions that improve efficiency, solve real-world problems and accelerate your success.',
      icon: TrendingUp,
      color: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-600',
      hoverBorder: 'group-hover:border-cyan-500/50',
    },
  ]

  // 4 Vision Pillars harmonized with site template
  const visionPillars = [
    {
      title: 'Trusted Globally',
      icon: Shield,
      color: 'text-blue-600 bg-blue-500/10 border-blue-500/30',
    },
    {
      title: 'Innovative Solutions',
      icon: Lightbulb,
      color: 'text-emerald-600 bg-emerald-500/10 border-emerald-500/30',
    },
    {
      title: 'AI for a Better Tomorrow',
      icon: Brain,
      color: 'text-sky-600 bg-sky-500/10 border-sky-500/30',
    },
    {
      title: 'Education for All',
      icon: Users,
      color: 'text-emerald-600 bg-emerald-500/10 border-emerald-500/30',
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      
      {/* Top Header Banner */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-300 shadow-inner mb-4">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono tracking-wider font-semibold text-slate-600 uppercase">
            About Genoid Tech
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Innovating Today for a{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-emerald-600">
            Smarter Future
          </span>
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
          {BRAND.description}
        </p>
      </div>

      {/* 1. OUR MISSION CONTAINER */}
      <div className="rounded-3xl bg-gradient-to-b from-white to-slate-50 border border-slate-200 p-6 sm:p-10 lg:p-12 relative overflow-hidden backdrop-blur-md shadow-lg shadow-slate-900/5">
        {/* Subtle decorative grid dots on top right */}
        <div className="absolute top-6 right-6 grid grid-cols-5 gap-1.5 opacity-20 pointer-events-none">
          {[...Array(25)].map((_, i) => (
            <div key={i} className="w-1 h-1 rounded-full bg-electric-400" />
          ))}
        </div>

        {/* Ambient background glow matching site hero */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 blur-[100px] pointer-events-none" />

        {/* Mission Header */}
        <div className="max-w-4xl mb-8 sm:mb-10 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[11px] font-mono font-semibold tracking-wider uppercase text-emerald-700 bg-emerald-50 border border-emerald-200 mb-3.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>OUR MISSION</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Turning Ideas Into{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-emerald-600">
              Digital Success
            </span>
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed font-normal">
            To deliver innovative, reliable, and scalable IT solutions that help businesses transform their ideas into powerful digital experiences. We specialize in designing and developing professional websites, web applications, mobile applications, customized software, and AI-powered solutions that solve real-world problems, improve business efficiency, and accelerate digital growth. Alongside our technology services, we empower individuals through practical learning and industry-oriented skill development.
          </p>
        </div>

        {/* 6 Mission Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
          {missionCards.map((card, idx) => {
            const Icon = card.icon
            return (
              <div
                key={idx}
                className={`group rounded-2xl bg-slate-50/70 border border-slate-200 p-5 hover:bg-slate-50/80 transition-all duration-300 hover:shadow-card-hover flex flex-col justify-between ${card.hoverBorder}`}
              >
                <div>
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-300 ${card.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 mb-2 leading-snug group-hover:text-blue-600 transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-[12px] text-slate-500 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 2. OUR VISION CONTAINER */}
      <div className="rounded-3xl bg-gradient-to-b from-white to-slate-50 border border-slate-200 p-6 sm:p-10 lg:p-12 relative overflow-hidden backdrop-blur-md shadow-lg shadow-slate-900/5">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-emerald-500/5 blur-[100px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          
          {/* Left Column: Vision Details & 4 Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[11px] font-mono font-semibold tracking-wider uppercase text-emerald-700 bg-emerald-50 border border-emerald-200 mb-3.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>OUR VISION</span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
                Building a Smarter{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-emerald-600">
                  Digital Future
                </span>
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed font-normal">
                To become a trusted and globally recognized IT solutions company, known for building innovative digital products, delivering impactful software solutions, and helping businesses of all sizes succeed through technology. We aspire to shape the future through artificial intelligence, continuous innovation, and technology-driven education.
              </p>
            </div>

            {/* 4 Pillars Horizontal Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-200">
              {visionPillars.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={idx} className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 ${item.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold text-slate-800 leading-snug">
                      {item.title}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Column: Visual Showcase Box with Globe Arc */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-gradient-to-b from-slate-50 via-white to-slate-50 border border-slate-200 hover:border-slate-300 p-6 sm:p-8 text-center relative overflow-hidden shadow-lg shadow-slate-900/5 flex flex-col justify-between min-h-[340px] group transition-all duration-300">
              
              {/* Brand Monogram & Title */}
              <div className="relative z-10 pt-2">
                <div className="relative inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white border border-slate-300 shadow-lg mx-auto mb-2 group-hover:border-electric-500/50 transition-colors">
                  <span className="font-mono font-extrabold text-transparent bg-clip-text bg-gradient-to-tr from-blue-700 via-blue-600 to-emerald-600 text-base">
                    GT
                  </span>
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white animate-pulse" />
                </div>
                <div className="text-sm font-bold text-slate-900 tracking-wide">
                  <span>GENOID</span>{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-400 to-blue-500">
                    TECH
                  </span>
                </div>
              </div>

              {/* Quote */}
              <div className="relative z-10 my-auto py-4">
                <p className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 leading-snug">
                  <span className="text-emerald-700 text-2xl font-serif mr-1">“</span>
                  <span>Innovate Today,</span><br />
                  <span className="text-slate-900">Build a </span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">
                    Better Tomorrow
                  </span>
                  <span className="text-emerald-700 text-2xl font-serif ml-1">”</span>
                </p>
              </div>

              {/* Digital Globe / Cyber Earth Horizon Graphic */}
              <div className="relative w-full h-32 mt-auto overflow-hidden">
                {/* Glow behind curvature */}
                <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[340px] h-[160px] bg-gradient-to-t from-emerald-500/20 via-blue-500/20 to-transparent blur-2xl rounded-full pointer-events-none" />

                {/* SVG Earth Arc & Network Mesh */}
                <svg
                  viewBox="0 0 400 160"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full object-cover"
                >
                  <defs>
                    <linearGradient id="arcGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#0066FF" stopOpacity="0.3" />
                      <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0.95" />
                    </linearGradient>
                  </defs>

                  {/* Horizon Arc */}
                  <path
                    d="M 10 160 Q 200 60 390 160"
                    stroke="url(#arcGlow)"
                    strokeWidth="2.5"
                    fill="none"
                  />

                  {/* Secondary subtle orbital rings */}
                  <path
                    d="M 30 160 Q 200 80 370 160"
                    stroke="#0066FF"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    opacity="0.4"
                    fill="none"
                  />
                  <path
                    d="M 50 160 Q 200 100 350 160"
                    stroke="#10B981"
                    strokeWidth="0.8"
                    strokeDasharray="3 3"
                    opacity="0.3"
                    fill="none"
                  />

                  {/* Radiating Longitude Lines */}
                  <line x1="200" y1="60" x2="200" y2="160" stroke="#38BDF8" strokeWidth="0.8" opacity="0.35" />
                  <line x1="200" y1="60" x2="140" y2="160" stroke="#38BDF8" strokeWidth="0.6" opacity="0.25" />
                  <line x1="200" y1="60" x2="260" y2="160" stroke="#38BDF8" strokeWidth="0.6" opacity="0.25" />
                  <line x1="200" y1="60" x2="80" y2="160" stroke="#0066FF" strokeWidth="0.5" opacity="0.2" />
                  <line x1="200" y1="60" x2="320" y2="160" stroke="#10B981" strokeWidth="0.5" opacity="0.2" />

                  {/* Network Nodes */}
                  <circle cx="200" cy="60" r="3.5" fill="#10B981" className="animate-pulse" />
                  <circle cx="160" cy="72" r="2.5" fill="#38BDF8" />
                  <circle cx="240" cy="72" r="2.5" fill="#34D399" />
                  <circle cx="120" cy="94" r="2" fill="#0066FF" />
                  <circle cx="280" cy="94" r="2" fill="#10B981" />
                  <circle cx="80" cy="120" r="1.5" fill="#38BDF8" />
                  <circle cx="320" cy="120" r="1.5" fill="#38BDF8" />

                  {/* Cross-linking network segments */}
                  <line x1="160" y1="72" x2="200" y2="60" stroke="#38BDF8" strokeWidth="0.8" opacity="0.6" />
                  <line x1="240" y1="72" x2="200" y2="60" stroke="#10B981" strokeWidth="0.8" opacity="0.6" />
                  <line x1="120" y1="94" x2="160" y2="72" stroke="#38BDF8" strokeWidth="0.6" opacity="0.5" />
                  <line x1="280" y1="94" x2="240" y2="72" stroke="#10B981" strokeWidth="0.6" opacity="0.5" />
                  <line x1="160" y1="72" x2="240" y2="72" stroke="#38BDF8" strokeWidth="0.5" opacity="0.4" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

