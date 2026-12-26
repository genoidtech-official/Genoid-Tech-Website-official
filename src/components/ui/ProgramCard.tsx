import React from 'react'
import { Link } from 'react-router-dom'
import { Clock, Globe, Laptop, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import { Program } from '../../types'
import { getSafeRegistrationUrl } from '../../lib/utils'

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
  const registrationLink = getSafeRegistrationUrl(program.registrationUrl)
  const canRegister = Boolean(showRegister && isUpcomingOrEnrolling && (registrationLink || onRegister))

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl bg-white/60 border border-slate-200 hover:border-slate-300 backdrop-blur-sm transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 overflow-hidden">
      {/* Top ambient highlight line */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-electric-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="p-6 sm:p-7 flex-grow">
        {/* Badges row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-blue-50 text-blue-600 border border-blue-200">
              {program.topic}
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-300">
              {program.level}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {program.isSampleData && (
              <span className="text-[11px] font-mono text-amber-700 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-200">
                Sample Cohort
              </span>
            )}
            <span
              className={`text-xs font-mono px-2 py-0.5 rounded-full flex items-center gap-1 ${
                program.status === 'Upcoming'
                  ? 'bg-blue-500/10 text-blue-600 border border-blue-200'
                  : program.status === 'Enrolling'
                  ? 'bg-emerald-500/10 text-emerald-700 border border-emerald-200'
                  : program.status === 'Completed'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-slate-100 text-slate-500 border border-slate-300'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              {program.status}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-3 leading-snug">
          <Link to={`/programs/${program.slug}`}>
            {program.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-500 leading-relaxed mb-6 line-clamp-3">
          {program.shortDescription}
        </p>

        {/* Metadata info grid */}
        <div className="grid grid-cols-2 gap-y-2.5 gap-x-2 text-xs text-slate-600 py-4 border-t border-b border-slate-200 mb-6">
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
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
            <span>Verified Certificate</span>
          </div>
        </div>
      </div>

      {/* Card Footer: Price & CTAs */}
      <div className="p-6 sm:p-7 pt-0 bg-white/40">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-slate-500 font-mono block">
              Investment
            </span>
            <div className="flex flex-wrap items-baseline gap-3">
              {isFree ? (
                <span className="text-xl font-bold text-emerald-700 font-mono">FREE</span>
              ) : program.buddyPrice !== undefined && program.buddyPrice > 0 ? (
                <>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 font-mono block">1 Person</span>
                    <span className="text-lg font-bold text-slate-900 font-mono">
                      ₹{program.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="pl-3 border-l border-slate-200">
                    <span className="text-[10px] uppercase tracking-wider text-emerald-700 font-mono block">Buddy Offer</span>
                    <span className="text-lg font-bold text-emerald-700 font-mono">
                      ₹{program.buddyPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </>
              ) : (
                <span className="text-xl font-bold text-slate-900 font-mono">
                  ₹{program.price.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>

          {program.startDate && (
            <div className="text-right">
              <span className="text-[11px] uppercase tracking-wider text-slate-500 font-mono block">
                Start Date
              </span>
              <span className="text-xs text-slate-600 font-medium">
                {program.startDate}
              </span>
            </div>
          )}
        </div>

        <div className={canRegister ? "grid grid-cols-2 gap-3" : "w-full"}>
          <Link
            to={`/programs/${program.slug}`}
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
          </Link>

          {canRegister && (
            registrationLink ? (
              <a
                href={registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 hover:to-electric-400 shadow-sm shadow-blue-500/20 transition-all active:scale-95"
              >
                <span>Register Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <button
                onClick={() => onRegister?.(program)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 hover:to-electric-400 shadow-sm shadow-blue-500/20 transition-all active:scale-95"
              >
                <span>Register Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )
          )}
        </div>
      </div>
    </div>
  )
}
