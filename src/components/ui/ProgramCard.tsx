import React from 'react'
import { Link } from 'react-router-dom'
import { Clock, Globe, Laptop, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import { Program } from '../../types'

interface ProgramCardProps {
  program: Program
  onRegister?: (program: Program) => void
  showRegister?: boolean
}

export const ProgramCard: React.FC<ProgramCardProps> = ({ 
  program, 
  onRegister,
  showRegister = true 
}) => {
  const isFree = program.isFree || program.price === 0
  const isUpcomingOrEnrolling = program.status === 'Upcoming' || program.status === 'Enrolling'
  const canRegister = Boolean(showRegister && onRegister && isUpcomingOrEnrolling)

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl bg-navy-900/60 border border-slate-800 hover:border-slate-700 backdrop-blur-sm transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 overflow-hidden">
      {/* Top ambient highlight line */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-electric-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="p-6 sm:p-7 flex-grow">
        {/* Badges row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-blue-950/60 text-blue-400 border border-blue-800/40">
              {program.topic}
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/50">
              {program.level}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {program.isSampleData && (
              <span className="text-[11px] font-mono text-amber-400/90 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                Sample Cohort
              </span>
            )}
            <span
              className={`text-xs font-mono px-2 py-0.5 rounded-full flex items-center gap-1 ${
                program.status === 'Upcoming'
                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                  : program.status === 'Enrolling'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                  : program.status === 'Completed'
                  ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/40'
                  : 'bg-slate-800 text-slate-400 border border-slate-700'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              {program.status}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white group-hover:text-electric-400 transition-colors mb-3 leading-snug">
          <Link to={`/programs/${program.slug}`}>
            {program.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-400 leading-relaxed mb-6 line-clamp-3">
          {program.shortDescription}
        </p>

        {/* Metadata info grid */}
        <div className="grid grid-cols-2 gap-y-2.5 gap-x-2 text-xs text-slate-300 py-4 border-t border-b border-slate-800/80 mb-6">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span>{program.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Laptop className="w-3.5 h-3.5 text-slate-500" />
            <span>{program.deliveryMode}</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-slate-500" />
            <span>{program.language}</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Verified Certificate</span>
          </div>
        </div>
      </div>

      {/* Card Footer: Price & CTAs */}
      <div className="p-6 sm:p-7 pt-0 bg-navy-900/40">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-mono block">
              Investment
            </span>
            <div className="flex flex-wrap items-baseline gap-3">
              {isFree ? (
                <span className="text-xl font-bold text-emerald-400 font-mono">FREE</span>
              ) : program.buddyPrice !== undefined && program.buddyPrice > 0 ? (
                <>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-mono block">1 Person</span>
                    <span className="text-lg font-bold text-white font-mono">
                      ₹{program.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="pl-3 border-l border-slate-800">
                    <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-mono block">Buddy Offer</span>
                    <span className="text-lg font-bold text-emerald-400 font-mono">
                      ₹{program.buddyPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </>
              ) : (
                <span className="text-xl font-bold text-white font-mono">
                  ₹{program.price.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>

          {program.startDate && (
            <div className="text-right">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-mono block">
                Start Date
              </span>
              <span className="text-xs text-slate-300 font-medium">
                {program.startDate}
              </span>
            </div>
          )}
        </div>

        <div className={canRegister ? "grid grid-cols-2 gap-3" : "w-full"}>
          <Link
            to={`/programs/${program.slug}`}
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700/80 border border-slate-700 transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          </Link>

          {canRegister && (
            <button
              onClick={() => onRegister?.(program)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 hover:to-electric-400 shadow-sm shadow-blue-500/20 transition-all active:scale-95"
            >
              <span>Register Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
