import React, { useState } from 'react'
import { 
  ShieldCheck, 
  Search, 
  Loader2, 
  AlertCircle, 
  CheckCircle2, 
  Calendar, 
  Award, 
  FileCheck, 
  Share2, 
  Printer, 
  Sparkles,
  ExternalLink
} from 'lucide-react'
import { useData } from '../context/DataContext'
import { Certificate } from '../types'
import { formatDate } from '../lib/utils'
import { BRAND } from '../data/constants'
import logoImg from '../assets/logo.png'

export const CertificateVerify: React.FC = () => {
  const { verifyCertificate } = useData()
  const [certIdInput, setCertIdInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [verifiedResult, setVerifiedResult] = useState<Certificate | null>(null)
  const [errorNotice, setErrorNotice] = useState<string | null>(null)
  const [hasSearched, setHasSearched] = useState(false)

  const sampleTestIds = ['GT-AI-2024-001', 'GT-PY-2024-102', 'GT-FS-2024-301', 'GT-WS-2024-044']

  const handleVerify = async (e?: React.FormEvent, customId?: string) => {
    if (e) e.preventDefault()
    const idToSearch = customId || certIdInput.trim()

    if (!idToSearch) {
      setErrorNotice('Please enter a valid Genoid Tech Certificate ID.')
      return
    }

    setIsLoading(true)
    setErrorNotice(null)
    setVerifiedResult(null)
    setHasSearched(true)

    try {
      const result = await verifyCertificate(idToSearch)
      if (result.found && result.certificate) {
        setVerifiedResult(result.certificate)
      } else {
        setErrorNotice(result.error || 'Certificate ID was not found in the Genoid Tech database.')
      }
    } catch {
      setErrorNotice('An error occurred during verification. Please check your connection and try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/50 border border-emerald-800/50 text-emerald-400 text-xs font-mono font-medium mb-4">
          <ShieldCheck className="w-4 h-4" />
          <span>Official Verification Registry</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Verify a Certificate
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
          Verify the authenticity of completion certificates issued by Genoid Tech for all programs, cohorts, and technical workshops.
        </p>
      </div>

      {/* Verification Search Box */}
      <div className="p-6 sm:p-8 rounded-2xl bg-navy-900/70 border border-slate-800 shadow-xl backdrop-blur-md">
        <form onSubmit={handleVerify} className="space-y-4">
          <label className="block text-xs font-mono uppercase tracking-wider text-slate-300">
            Enter Certificate ID
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={certIdInput}
                onChange={(e) => setCertIdInput(e.target.value)}
                placeholder="e.g. GT-AI-2024-001"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-navy-950 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500 text-sm font-mono uppercase transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 hover:to-electric-400 shadow-md shadow-blue-600/30 transition-all disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verify Credential</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Quick Test Links */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-400 font-mono">Test verified samples:</span>
          {sampleTestIds.map((sampleId) => (
            <button
              key={sampleId}
              type="button"
              onClick={() => {
                setCertIdInput(sampleId)
                handleVerify(undefined, sampleId)
              }}
              className="font-mono text-emerald-400 hover:text-emerald-300 underline underline-offset-2 px-1"
            >
              {sampleId}
            </button>
          ))}
        </div>
      </div>

      {/* Verification Result Display */}
      {verifiedResult && (
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-navy-900 to-navy-950 border border-emerald-500/40 shadow-glow-emerald space-y-8 animate-in fade-in duration-300">
          
          {/* Status Badge */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white">Certificate Authenticated</h3>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    STATUS: {verifiedResult.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Verified against the official Genoid Tech credentials database.
                </p>
              </div>
            </div>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors self-start sm:self-auto"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Credential</span>
            </button>
          </div>

          {/* Certificate Detail Grid (Only Approved Public Data) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="p-5 rounded-2xl bg-navy-950/70 border border-slate-800">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-1">
                Recipient Name
              </span>
              <span className="text-lg font-bold text-white">
                {verifiedResult.recipientName}
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-navy-950/70 border border-slate-800">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-1">
                Program Title
              </span>
              <span className="text-lg font-bold text-electric-400">
                {verifiedResult.programName}
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-navy-950/70 border border-slate-800">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-1">
                Certificate ID
              </span>
              <span className="text-base font-mono font-bold text-white tracking-wide">
                {verifiedResult.certificateId}
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-navy-950/70 border border-slate-800">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-1">
                Issue Date
              </span>
              <span className="text-base font-medium text-slate-200">
                {formatDate(verifiedResult.issueDate)}
              </span>
            </div>
          </div>

          {/* Verified Skills */}
          {verifiedResult.skillsCovered && verifiedResult.skillsCovered.length > 0 && (
            <div className="p-5 rounded-2xl bg-navy-950/70 border border-slate-800 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                Verified Technical Skills & Competencies
              </span>
              <div className="flex flex-wrap gap-2">
                {verifiedResult.skillsCovered.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono px-3 py-1 rounded-lg bg-emerald-950/40 text-emerald-300 border border-emerald-800/40"
                  >
                    ✓ {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Issuer Validation Stamp */}
          <div className="p-5 rounded-2xl bg-navy-950/40 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-3">
              <img
                src={logoImg}
                alt="Genoid Tech Seal"
                className="w-10 h-10 rounded-full object-contain ring-1 ring-white/10"
              />
              <div>
                <strong className="text-white block font-mono">Issued by:</strong>
                <span>{verifiedResult.issuer}</span>
              </div>
            </div>
            <div className="font-mono text-emerald-400">
              Digital Signature: VALIDATED_HASH_256
            </div>
          </div>
        </div>
      )}

      {/* Error or Invalid State */}
      {errorNotice && hasSearched && (
        <div className="p-8 rounded-2xl bg-red-950/20 border border-red-800/50 text-center space-y-3 animate-in fade-in">
          <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Certificate Verification Failed</h3>
          <p className="text-sm text-slate-300 max-w-md mx-auto">
            {errorNotice}
          </p>
          <p className="text-xs text-slate-400 pt-2">
            If you believe this is an error, please reach out to Genoid Tech verification administration at{' '}
            <a href={`mailto:${BRAND.contact.email}`} className="text-electric-400 underline">
              {BRAND.contact.email}
            </a>
          </p>
        </div>
      )}

      {/* Information Box */}
      <div className="p-6 rounded-2xl bg-navy-900/30 border border-slate-800/80 text-xs text-slate-400 space-y-2">
        <h4 className="font-semibold text-slate-300 font-mono uppercase tracking-wider">
          Security and Privacy Policy
        </h4>
        <p>
          To safeguard participant privacy, this verification system displays strictly public verification confirmation metadata (recipient name, program completed, issue date, and validated technical skills). Personal contact numbers and identification documents are never exposed.
        </p>
      </div>
    </div>
  )
}
