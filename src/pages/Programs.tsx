import React, { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, Filter, RotateCcw, BookOpen, Sparkles } from 'lucide-react'
import { useData } from '../context/DataContext'
import { ProgramCard } from '../components/ui/ProgramCard'
import { RegistrationModal } from '../components/ui/RegistrationModal'
import { Program } from '../types'

export const Programs: React.FC = () => {
  const { programs } = useData()
  const [searchParams, setSearchParams] = useSearchParams()

  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Filters state from URL or default
  const topicFilter = searchParams.get('topic') || 'All'
  const levelFilter = searchParams.get('level') || 'All'
  const modeFilter = searchParams.get('mode') || 'All'
  const priceFilter = searchParams.get('price') || 'All'
  const searchQuery = searchParams.get('q') || ''

  const setFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams)
    if (value === 'All' || value === '') {
      newParams.delete(key)
    } else {
      newParams.set(key, value)
    }
    setSearchParams(newParams)
  }

  const resetFilters = () => {
    setSearchParams(new URLSearchParams())
  }

  // Filtered Programs
  const filteredPrograms = useMemo(() => {
    return programs.filter((p) => {
      // Must be published for public view
      if (!p.isPublished) return false

      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchesTitle = p.title.toLowerCase().includes(q)
        const matchesDesc = p.shortDescription.toLowerCase().includes(q)
        const matchesTopic = p.topic.toLowerCase().includes(q)
        if (!matchesTitle && !matchesDesc && !matchesTopic) return false
      }

      // Topic match
      if (topicFilter !== 'All' && p.topic !== topicFilter) {
        return false
      }

      // Level match
      if (levelFilter !== 'All' && p.level !== levelFilter) {
        return false
      }

      // Mode match
      if (modeFilter !== 'All' && p.deliveryMode !== modeFilter) {
        return false
      }

      // Price match
      if (priceFilter === 'Free' && !p.isFree && p.price > 0) {
        return false
      }
      if (priceFilter === 'Paid' && (p.isFree || p.price === 0)) {
        return false
      }

      return true
    })
  }, [programs, searchQuery, topicFilter, levelFilter, modeFilter, priceFilter])

  const topics = useMemo(() => ['All', ...Array.from(new Set(programs.map((p) => p.topic)))], [programs])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase font-mono tracking-widest text-electric-400 px-3 py-1 rounded-md bg-blue-500/10 border border-blue-500/20">
          Cohort Programs & Workshops
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
          Master Practical Technology Skills
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
          Explore structured cohorts, weekend intensives, and hands-on workshops in AI, Python, Automation, and Web Development.
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div className="p-6 rounded-2xl bg-navy-900/60 border border-slate-800 backdrop-blur-sm space-y-6">
        
        {/* Top Search Input & Quick Topic Pills */}
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search programs by title, technology, or topic..."
              value={searchQuery}
              onChange={(e) => setFilter('q', e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-950 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500 text-sm transition-colors"
            />
          </div>

          {/* Reset Button */}
          {(topicFilter !== 'All' || levelFilter !== 'All' || modeFilter !== 'All' || priceFilter !== 'All' || searchQuery) && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Topics Row */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs font-mono text-slate-400 whitespace-nowrap mr-2">Topic:</span>
          {topics.map((t) => (
            <button
              key={t}
              onClick={() => setFilter('topic', t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                topicFilter === t
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30 font-semibold'
                  : 'bg-navy-950/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Dropdowns Row: Level, Delivery Mode, Price */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-800/60">
          {/* Level Filter */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider font-mono text-slate-400 mb-1.5">
              Experience Level
            </label>
            <select
              value={levelFilter}
              onChange={(e) => setFilter('level', e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700/80 focus:border-blue-500 text-slate-200 text-xs transition-colors"
            >
              <option value="All">All Experience Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="All Levels">All Levels Welcome</option>
            </select>
          </div>

          {/* Delivery Mode Filter */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider font-mono text-slate-400 mb-1.5">
              Delivery Mode
            </label>
            <select
              value={modeFilter}
              onChange={(e) => setFilter('mode', e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700/80 focus:border-blue-500 text-slate-200 text-xs transition-colors"
            >
              <option value="All">All Delivery Modes</option>
              <option value="Online Live">Online Live Cohort</option>
              <option value="Self-Paced">Self-Paced</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Workshop">Weekend Workshop</option>
            </select>
          </div>

          {/* Pricing Filter */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider font-mono text-slate-400 mb-1.5">
              Pricing
            </label>
            <select
              value={priceFilter}
              onChange={(e) => setFilter('price', e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700/80 focus:border-blue-500 text-slate-200 text-xs transition-colors"
            >
              <option value="All">All Pricing (Free & Paid)</option>
              <option value="Free">Free Workshops</option>
              <option value="Paid">Paid Cohorts</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count & Sample Notice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
        <div>
          Showing <span className="text-white font-mono font-semibold">{filteredPrograms.length}</span> programs matching criteria
        </div>
        {filteredPrograms.some(p => p.isSampleData) && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300/90 text-[11px] font-mono">
            <span>Notice: Program offerings shown are sample curriculum schedules.</span>
          </div>
        )}
      </div>

      {/* Programs Cards Grid */}
      {filteredPrograms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredPrograms.map((prog) => (
            <ProgramCard
              key={prog.id}
              program={prog}
              onRegister={(p) => {
                setSelectedProgram(p)
                setIsModalOpen(true)
              }}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 rounded-2xl bg-navy-900/40 border border-slate-800">
          <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-white mb-2">No matching programs found</h3>
          <p className="text-sm text-slate-400 max-w-sm mx-auto mb-6">
            We couldn't find any learning programs that matched your current search filters.
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Registration Modal */}
      <RegistrationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        program={selectedProgram}
      />
    </div>
  )
}
