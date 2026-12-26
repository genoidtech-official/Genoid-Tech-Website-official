import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Lock, ShieldAlert, KeyRound, ArrowRight, Loader2, Sparkles, ArrowLeft } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { BrandLogo } from '../components/BrandLogo'

export const AdminLogin: React.FC = () => {
  const { login, isAdmin } = useAuth()
  const navigate = useNavigate()

  const [credential, setCredential] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // If already authenticated, redirect
  React.useEffect(() => {
    if (isAdmin) {
      navigate('/admin')
    }
  }, [isAdmin, navigate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)

    if (!credential.trim()) {
      setErrorMessage('Please enter your administration credentials.')
      return
    }

    setIsSubmitting(true)

    try {
      const res = await login(credential.trim(), password ? password.trim() : undefined)
      if (res.success) {
        navigate('/admin')
      } else {
        setErrorMessage(res.error || 'Invalid administration credentials.')
      }
    } catch {
      setErrorMessage('An unexpected authentication error occurred.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md p-8 sm:p-10 rounded-3xl bg-navy-900/80 border border-slate-800 shadow-2xl backdrop-blur-xl space-y-6">
        
        <div className="text-center space-y-3">
          <div className="flex justify-center pb-1">
            <BrandLogo size="md" showTagline={true} />
          </div>
          <h2 className="text-2xl font-bold text-white">Administrator Access</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Enter authorized master passkey or Supabase administrative credentials to manage programs, certificates, and content.
          </p>
        </div>

        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-800/60 text-red-300 text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1.5">
              Admin Passcode or Email
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={credential}
                onChange={(e) => setCredential(e.target.value)}
                placeholder="Enter access passcode"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-950 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500 text-sm font-mono transition-colors"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 hover:to-electric-400 shadow-md shadow-blue-600/30 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Admin Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        <div className="text-center pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
