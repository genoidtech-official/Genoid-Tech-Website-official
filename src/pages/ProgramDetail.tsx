import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, 
  Clock, 
  Laptop, 
  Globe, 
  Calendar, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Share2, 
  ArrowRight,
  ShieldCheck,
  Sparkles,
  BookOpen
} from 'lucide-react'
import { useData } from '../context/DataContext'
import { getSafeRegistrationUrl } from '../lib/utils'
import { RegistrationModal } from '../components/ui/RegistrationModal'
import { BRAND } from '../data/constants'

export const ProgramDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { programs } = useData()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)
  const [copied, setCopied] = useState(false)

  // Find program by slug or id
  const program = programs.find((p) => p.slug === slug || p.id === slug)

  if (!program) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Program Not Found</h2>
        <p className="text-slate-500 mb-8">The requested learning program could not be located or has been archived.</p>
        <Link
          to="/programs"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Programs</span>
        </Link>
      </div>
    )
  }

  const isFree = program.isFree || program.price === 0
  const isUpcomingOrEnrolling = program.status === 'Upcoming' || program.status === 'Enrolling'
  const registrationLink = getSafeRegistrationUrl(program.registrationUrl)

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      
      {/* Back Button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Programs</span>
        </button>
      </div>

      {/* Program Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        <div className="lg:col-span-2 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-medium px-3 py-1 rounded-md bg-blue-500/10 text-blue-600 border border-blue-200">
              {program.topic}
            </span>
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 text-slate-600 border border-slate-300">
              {program.level}
            </span>
            {program.isSampleData && (
              <span className="text-xs font-mono text-amber-700 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-200">
                Sample Cohort Offering
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {program.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            {program.fullDescription}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-t border-b border-slate-200 text-xs">
            <div>
              <span className="text-slate-500 block mb-1">Duration</span>
              <span className="font-semibold text-slate-900 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-slate-500" />
                {program.duration}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Delivery</span>
              <span className="font-semibold text-slate-900 flex items-center gap-1.5">
                <Laptop className="w-4 h-4 text-slate-500" />
                {program.deliveryMode}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Language</span>
              <span className="font-semibold text-slate-900 flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-slate-500" />
                {program.language}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block mb-1">Status</span>
              <span className="font-semibold text-emerald-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {program.status}
              </span>
            </div>
          </div>
        </div>

        {/* Sticky Enrollment Card */}
        <div className="lg:col-span-1 p-6 sm:p-8 rounded-2xl bg-white/90 border border-slate-300 shadow-lg shadow-slate-900/5 backdrop-blur-md space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500 block mb-2">
              Program Fee
            </span>
            {isFree ? (
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-emerald-700 font-mono">100% Free</span>
              </div>
            ) : program.buddyPrice !== undefined && program.buddyPrice > 0 ? (
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50/70 border border-slate-200">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-0.5">
                    1 Person
                  </span>
                  <span className="text-2xl font-extrabold text-slate-900 font-mono">
                    ₹{program.price.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 block mb-0.5">
                    Buddy Offer
                  </span>
                  <span className="text-2xl font-extrabold text-emerald-700 font-mono">
                    ₹{program.buddyPrice.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-slate-900 font-mono">
                  ₹{program.price.toLocaleString('en-IN')}
                </span>
              </div>
            )}
            <p className="text-xs text-slate-500 mt-2">Includes live mentorship, assignments, and verifiable certificate.</p>
          </div>

          <div className="space-y-3">
            {isUpcomingOrEnrolling ? (
              registrationLink ? (
                <a
                  href={registrationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 hover:to-electric-400 shadow-lg shadow-blue-600/30 transition-all active:scale-95"
                >
                  <span>Register Now</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 hover:to-electric-400 shadow-lg shadow-blue-600/30 transition-all active:scale-95"
                >
                  <span>Register Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )
            ) : (
              <div className="p-3.5 rounded-xl text-center bg-slate-100/80 border border-slate-300 text-xs text-slate-600">
                <span className="font-semibold text-slate-800 block mb-0.5">Cohort Concluded</span>
                <span>Registration is closed for this batch</span>
              </div>
            )}

            <button
              onClick={handleShare}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copied ? 'Link Copied to Clipboard!' : 'Share Program'}</span>
            </button>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-2.5 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
              <span>Verified Certificate with Unique Credential ID</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
              <span>Access to Genoid Tech developer community</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
              <span>Full source code & architecture templates</span>
            </div>
          </div>
        </div>
      </div>

      {/* Curriculum Breakdown */}
      <div className="space-y-6 pt-6">
        <div className="max-w-2xl">
          <span className="text-xs uppercase font-mono tracking-widest text-blue-600 px-3 py-1 rounded-md bg-blue-500/10 border border-blue-200">
            Syllabus
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-3 mb-2">
            Detailed Curriculum Modules
          </h2>
          <p className="text-sm text-slate-500">
            Built from scratch to prioritize implementation and deployment rather than passive reading.
          </p>
        </div>

        <div className="space-y-4">
          {program.curriculum.map((mod, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white/50 border border-slate-200 hover:border-slate-300 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono font-semibold text-emerald-700 px-2.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-200 self-start">
                  {mod.week}
                </span>
                <h3 className="text-lg font-bold text-slate-900 flex-1 sm:ml-4">
                  {mod.title}
                </h3>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4 text-xs sm:text-sm text-slate-600">
                {mod.topics.map((t, tIdx) => (
                  <li key={tIdx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-electric-400 mt-2 flex-shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Outcomes & Prerequisites */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
        {/* Learning Outcomes */}
        <div className="p-7 sm:p-8 rounded-2xl bg-white/40 border border-slate-200 space-y-4">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-700" />
            <span>What You Will Build & Learn</span>
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
            {program.learningOutcomes.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Prerequisites */}
        <div className="p-7 sm:p-8 rounded-2xl bg-white/40 border border-slate-200 space-y-4">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <span>Prerequisites</span>
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
            {program.prerequisites.map((req, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      {program.faqs && program.faqs.length > 0 && (
        <div className="space-y-6 pt-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase font-mono tracking-widest text-emerald-700 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-200">
              Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-3 mb-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {program.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/60 border border-slate-200 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-500 leading-relaxed border-t border-slate-200 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Bottom Registration Card */}
      {isUpcomingOrEnrolling ? (
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-50 via-white to-emerald-50 border border-blue-200 text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Ready to join {program.title}?
          </h3>
          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            Reserve your place or reach out directly to the admissions team with any syllabus questions.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
            {registrationLink ? (
              <a
                href={registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 shadow-lg shadow-blue-500/30 transition-all"
              >
                <span>Register for this Cohort</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            ) : (
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 shadow-lg shadow-blue-500/30 transition-all"
              >
                Register for this Cohort
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="p-8 sm:p-12 rounded-3xl bg-white/60 border border-slate-200 text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Looking for Active Cohorts?
          </h3>
          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            This cohort has concluded. Explore our programs catalog to discover upcoming cohorts and hands-on workshops.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/programs"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 shadow-lg shadow-blue-500/30 transition-all"
            >
              <span>Explore Programs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      <RegistrationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        program={program}
      />
    </div>
  )
}
