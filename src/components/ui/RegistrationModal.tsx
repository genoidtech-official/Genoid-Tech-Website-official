import React, { useState } from 'react'
import { X, CheckCircle2, AlertCircle, ArrowRight, Loader2, Sparkles, MessageSquare } from 'lucide-react'
import { Program } from '../../types'
import { useData } from '../../context/DataContext'
import { BRAND } from '../../data/constants'

interface RegistrationModalProps {
  program: Program | null
  isOpen: boolean
  onClose: () => void
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  program,
  isOpen,
  onClose,
}) => {
  const { submitRegistration } = useData()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [profession, setProfession] = useState('')
  const [experienceLevel, setExperienceLevel] = useState('Beginner')
  const [notes, setNotes] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  if (!isOpen || !program) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')

    if (!fullName.trim() || !email.trim() || !phone.trim() || !profession.trim()) {
      setErrorMessage('Please fill in all compulsory fields: Full Name, Email, Phone Number, and Profession.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.')
      return
    }

    const cleanPhone = phone.replace(/[^0-9+]/g, '')
    if (cleanPhone.length < 10) {
      setErrorMessage('Please enter a valid phone or WhatsApp number (minimum 10 digits).')
      return
    }

    setIsSubmitting(true)
    try {
      const res = await submitRegistration({
        programId: program.id,
        programTitle: program.title,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        profession: profession.trim(),
        experienceLevel,
        notes: notes.trim(),
      })

      if (res.success) {
        setIsSuccess(true)
      } else {
        setErrorMessage(res.message || 'Registration failed. Please try again.')
      }
    } catch {
      setErrorMessage('A network error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setFullName('')
    setEmail('')
    setPhone('')
    setProfession('')
    setExperienceLevel('Beginner')
    setNotes('')
    setIsSuccess(false)
    setErrorMessage('')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white border border-slate-300 rounded-2xl shadow-lg shadow-slate-900/5 overflow-hidden p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-700">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Application Received!</h3>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
              You have successfully registered interest for <span className="text-slate-900 font-medium">{program.title}</span>. Our admissions team will reach out to you at <span className="text-emerald-700 font-mono">{email}</span> with cohort details.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={program.registrationUrl || BRAND.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 shadow-md shadow-emerald-600/30 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Join Official WhatsApp Channel</span>
              </a>

              <button
                onClick={handleReset}
                className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs uppercase font-mono tracking-wider text-blue-600 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-200">
                Cohort Registration
              </span>
              {program.isSampleData && (
                <span className="text-[10px] font-mono text-amber-700 px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-200">
                  Sample Offering
                </span>
              )}
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-2">{program.title}</h3>
            <p className="text-xs text-slate-500 mb-6">
              Mode: <span className="text-slate-800">{program.deliveryMode}</span> • Duration: <span className="text-slate-800">{program.duration}</span> • Pricing: <span className="text-emerald-700 font-semibold">{program.isFree ? 'Free' : program.buddyPrice !== undefined && program.buddyPrice > 0 ? `1 Person: ₹${program.price.toLocaleString('en-IN')} | Buddy Offer: ₹${program.buddyPrice.toLocaleString('en-IN')}` : `₹${program.price.toLocaleString('en-IN')}`}</span>
            </p>

            {errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Alex Johnson"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 placeholder-slate-400 text-sm transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 placeholder-slate-400 text-sm transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Phone / WhatsApp Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 placeholder-slate-400 text-sm transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Profession / Occupation <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    placeholder="e.g. Student, Developer, Freelancer"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 placeholder-slate-400 text-sm transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">
                    Experience Level
                  </label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 text-sm transition-colors"
                  >
                    <option value="Beginner">Beginner (Little or no coding experience)</option>
                    <option value="Intermediate">Intermediate (Know programming basics / syntax)</option>
                    <option value="Advanced">Advanced (Working professional / builder)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">
                  What do you hope to build? (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your learning goals or project ideas..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 placeholder-slate-400 text-sm transition-colors"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 hover:to-electric-400 shadow-lg shadow-blue-600/30 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Registration...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm Registration</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <p className="text-[11px] text-slate-500 text-center">
                Registration details are submitted directly to Genoid Tech. We respect your privacy.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
