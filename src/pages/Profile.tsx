import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  User,
  Mail,
  Phone,
  BookOpen,
  Award,
  Globe,
  LogOut,
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Calendar,
  ShieldCheck,
  ExternalLink,
  Sparkles,
  ArrowRight,
  Database
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/icons/SocialIcons'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'

const INTEREST_OPTIONS = [
  'Artificial Intelligence',
  'Deep Learning & LLMs',
  'Full-Stack Web Development',
  'Python Automation & Scripting',
  'Voice & Conversational AI',
  'Semiconductor & Embedded AI',
  'Data Science & Analytics',
  'Cloud Architecture & DevOps'
]

export const Profile: React.FC = () => {
  const { user, isAuthenticated, isLoading, updateProfile, logout, isAdmin } = useAuth()
  const { registrations, certificates, isBackendConnected } = useData()
  const navigate = useNavigate()

  // Form State
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [interest, setInterest] = useState('Artificial Intelligence')
  const [bio, setBio] = useState('')
  const [githubUrl, setGithubUrl] = useState('')
  const [linkedinUrl, setLinkedinUrl] = useState('')

  // UI state
  const [activeTab, setActiveTab] = useState<'profile' | 'cohorts' | 'certificates'>('profile')
  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [isSigningOut, setIsSigningOut] = useState(false)

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/signin', { replace: true, state: { from: { pathname: '/profile' } } })
    }
  }, [isAuthenticated, isLoading, navigate])

  // Populate user data into state
  useEffect(() => {
    if (user) {
      setFullName(user.fullName || '')
      setPhone(user.phone || '')
      setInterest(user.interest || 'Artificial Intelligence')
      setBio(user.bio || '')
      setGithubUrl(user.githubUrl || '')
      setLinkedinUrl(user.linkedinUrl || '')
    }
  }, [user])

  if (isLoading && !user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
        <p className="text-sm text-slate-400 font-mono">Loading your Genoid Tech profile...</p>
      </div>
    )
  }

  if (!user) {
    return null
  }

  // Filter registrations for this user
  const userRegistrations = registrations.filter(
    (r) => r.email.toLowerCase() === user.email.toLowerCase()
  )

  // Filter certificates for this user
  const userCertificates = certificates.filter(
    (c) =>
      c.recipientName.trim().toLowerCase() === user.fullName.trim().toLowerCase() ||
      (user.email && c.recipientName.toLowerCase().includes(user.email.split('@')[0].toLowerCase()))
  )

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaveError(null)
    setSaveSuccess(false)

    if (!fullName.trim()) {
      setSaveError('Full Name cannot be empty.')
      return
    }

    setIsSaving(true)
    try {
      const res = await updateProfile({
        fullName: fullName.trim(),
        phone: phone.trim(),
        interest: interest,
        bio: bio.trim(),
        githubUrl: githubUrl.trim(),
        linkedinUrl: linkedinUrl.trim()
      })

      if (res.success) {
        setSaveSuccess(true)
        setTimeout(() => setSaveSuccess(false), 4000)
      } else {
        setSaveError(res.error || 'Failed to update profile. Please try again.')
      }
    } catch {
      setSaveError('An unexpected error occurred while saving your profile.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleSignOut = async () => {
    setIsSigningOut(true)
    try {
      await logout()
      navigate('/signin', { replace: true })
    } finally {
      setIsSigningOut(false)
    }
  }

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 relative">
      {/* Background ambient accents */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-blue-600/10 via-electric-500/5 to-emerald-500/10 blur-[140px] pointer-events-none" />

      {/* Header Profile Card */}
      <div className="relative rounded-2xl bg-gradient-to-br from-navy-900/90 via-slate-900/90 to-navy-950/90 border border-slate-800 p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Avatar and basic info */}
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-blue-600 via-electric-500 to-emerald-400 flex items-center justify-center text-white text-2xl sm:text-3xl font-extrabold shadow-lg shadow-blue-500/25 flex-shrink-0">
              {user.fullName ? user.fullName[0].toUpperCase() : user.email[0].toUpperCase()}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {user.fullName || 'Genoid Tech Learner'}
                </h1>
                {isAdmin ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Administrator
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-400 border border-blue-500/30">
                    <Sparkles className="w-3.5 h-3.5" />
                    Verified Student
                  </span>
                )}
              </div>
              <p className="text-sm font-mono text-slate-400">{user.email}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <Database className="w-3.5 h-3.5 text-emerald-400" />
                  {isBackendConnected ? 'Supabase DB Connected' : 'Local Storage Mode'}
                </span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  Member since {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '2026'}
                </span>
              </div>
            </div>
          </div>

          {/* Action buttons (Sign Out & Admin Dashboard) */}
          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            {isAdmin && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-700/60 transition-colors shadow-sm"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </Link>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 bg-red-950/30 hover:bg-red-950/60 border border-red-800/40 hover:border-red-700/60 transition-colors shadow-sm"
            >
              {isSigningOut ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-red-400" />
                  <span>Signing out...</span>
                </>
              ) : (
                <>
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mt-6 pt-6 border-t border-slate-800/80">
          <div className="bg-slate-900/50 rounded-xl p-3.5 border border-slate-800/60 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Enrolled Programs</p>
              <p className="text-lg font-bold text-white font-mono">{userRegistrations.length}</p>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-xl p-3.5 border border-slate-800/60 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Verified Credentials</p>
              <p className="text-lg font-bold text-white font-mono">{userCertificates.length}</p>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 bg-slate-900/50 rounded-xl p-3.5 border border-slate-800/60 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Primary Focus</p>
              <p className="text-xs font-semibold text-white truncate max-w-[140px]">
                {user.interest || 'AI & Engineering'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-slate-800 gap-2 sm:gap-6 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 pb-3 px-2 text-sm font-semibold border-b-2 transition-all duration-200 whitespace-nowrap ${
            activeTab === 'profile'
              ? 'text-white border-blue-500'
              : 'text-slate-400 border-transparent hover:text-slate-200 hover:border-slate-700'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Profile Details</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('cohorts')}
          className={`flex items-center gap-2 pb-3 px-2 text-sm font-semibold border-b-2 transition-all duration-200 whitespace-nowrap ${
            activeTab === 'cohorts'
              ? 'text-white border-blue-500'
              : 'text-slate-400 border-transparent hover:text-slate-200 hover:border-slate-700'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>My Cohorts ({userRegistrations.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('certificates')}
          className={`flex items-center gap-2 pb-3 px-2 text-sm font-semibold border-b-2 transition-all duration-200 whitespace-nowrap ${
            activeTab === 'certificates'
              ? 'text-white border-blue-500'
              : 'text-slate-400 border-transparent hover:text-slate-200 hover:border-slate-700'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Credentials & Certificates ({userCertificates.length})</span>
        </button>
      </div>

      {/* TAB 1: Edit Profile Details */}
      {activeTab === 'profile' && (
        <div className="bg-navy-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-sm space-y-6">
          <div>
            <h2 className="text-lg font-bold text-white">Personal & Learning Information</h2>
            <p className="text-xs text-slate-400 mt-1">
              Updates made here are permanently stored in your Supabase database account and synced across your sessions.
            </p>
          </div>

          {/* Feedback Banners */}
          {saveSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-700/60 text-emerald-300 text-xs flex items-center gap-2 animate-in fade-in duration-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Your profile changes have been successfully saved to the database.</span>
            </div>
          )}

          {saveError && (
            <div className="p-4 rounded-xl bg-red-950/40 border border-red-700/60 text-red-300 text-xs flex items-center gap-2 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
              <span>{saveError}</span>
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-400" />
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Alex Mercer"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>

              {/* Email Address (Read Only) */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-blue-400" />
                    Email Address
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono">Primary ID</span>
                </label>
                <input
                  type="email"
                  readOnly
                  disabled
                  value={user.email}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-slate-400 cursor-not-allowed select-none font-mono"
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-blue-400" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>

              {/* Primary Area of Interest */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  Primary Area of Interest
                </label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                >
                  {INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-slate-900 text-white">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* GitHub Profile */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <GithubIcon className="w-3.5 h-3.5 text-blue-400" />
                  GitHub URL
                </label>
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/yourusername"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>

              {/* LinkedIn Profile */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <LinkedinIcon className="w-3.5 h-3.5 text-blue-400" />
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/yourusername"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>
            </div>

            {/* Bio / Career Goal */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                Bio & Learning Goals
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Share your current tech stack, experience, and what you aim to build with Genoid Tech..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
            </div>

            {/* Submit Button */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-500">
                Data is encrypted and stored in PostgreSQL schema.
              </span>
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 hover:to-electric-400 shadow-md shadow-blue-600/20 transition-all active:scale-95 disabled:opacity-50"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving to Database...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Save Profile Changes</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 2: Enrolled Cohorts */}
      {activeTab === 'cohorts' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">Registered Cohorts & Workshops</h2>
              <p className="text-xs text-slate-400 mt-1">
                All training programs you've enrolled in with {user.email}.
              </p>
            </div>
            <Link
              to="/programs"
              className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 font-semibold"
            >
              <span>Browse All Programs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {userRegistrations.length === 0 ? (
            <div className="bg-navy-900/50 border border-slate-800 rounded-2xl p-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mx-auto">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="max-w-md mx-auto space-y-1">
                <h3 className="text-base font-bold text-white">No Cohorts Yet</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  You haven't enrolled in any Genoid Tech programs with this email address yet. Register for our upcoming AI or Full-Stack cohorts to accelerate your engineering career.
                </p>
              </div>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors shadow-md shadow-blue-600/20"
              >
                <span>Explore Upcoming Cohorts</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userRegistrations.map((reg) => (
                <div
                  key={reg.id}
                  className="rounded-2xl bg-navy-900/70 border border-slate-800 hover:border-slate-700 p-5 space-y-3 transition-colors shadow-lg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-bold text-white leading-snug">
                      {reg.programTitle}
                    </h3>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                        reg.status === 'Approved'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : reg.status === 'Contacted'
                          ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                      }`}
                    >
                      {reg.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                    <div>
                      <span className="text-slate-500">Experience:</span>{' '}
                      <span className="text-slate-300 font-medium">{reg.experienceLevel}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Registered:</span>{' '}
                      <span className="text-slate-300 font-mono">
                        {new Date(reg.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {reg.notes && (
                    <p className="text-xs text-slate-400 italic bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                      "{reg.notes}"
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Credentials & Certificates */}
      {activeTab === 'certificates' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">Your Earned Credentials</h2>
              <p className="text-xs text-slate-400 mt-1">
                Verifiable certificates issued to {user.fullName || user.email}.
              </p>
            </div>
            <Link
              to="/verify"
              className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 font-semibold"
            >
              <span>Public Verification Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          {userCertificates.length === 0 ? (
            <div className="bg-navy-900/50 border border-slate-800 rounded-2xl p-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <Award className="w-6 h-6" />
              </div>
              <div className="max-w-md mx-auto space-y-1">
                <h3 className="text-base font-bold text-white">No Certificates Issued Yet</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Upon finishing your capstone projects in any of our technical programs, official cryptographic certificates are minted and linked to your student profile.
                </p>
              </div>
              <Link
                to="/verify"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                <span>Verify An Existing Certificate</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userCertificates.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-2xl bg-navy-900/70 border border-slate-800 hover:border-slate-700 p-5 space-y-3 transition-colors shadow-lg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-white leading-snug">
                        {cert.programName}
                      </h3>
                      <p className="text-xs font-mono text-blue-400 mt-0.5">ID: {cert.certificateId}</p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      {cert.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {cert.skillsCovered.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md bg-slate-800 text-[10px] font-medium text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-800/80">
                    <span>Issued: {cert.issueDate}</span>
                    <Link
                      to={`/verify?id=${cert.certificateId}`}
                      className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 font-semibold"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
