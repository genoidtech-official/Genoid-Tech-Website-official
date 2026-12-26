import React, { useState, useMemo } from 'react'
import { useData } from '../context/DataContext'
import { ProjectCard } from '../components/ui/ProjectCard'

export const Projects: React.FC = () => {
  const { projects } = useData()
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const categories = [
    'All',
    'AI Tools',
    'Full-Stack Web',
    'Data Analytics',
    'Machine Learning',
  ]

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects
    return projects.filter((p) => p.category === selectedCategory)
  }, [projects, selectedCategory])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      
      {/* Page Header matching existing site template */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-900 border border-slate-700/80 shadow-inner mb-4">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono tracking-wider font-semibold text-slate-300 uppercase">
            Build & Innovation Showcase
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Projects & Innovation <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400">Portfolio</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
          Explore real-world projects built with modern technologies, AI solutions, and creative problem-solving. Each project reflects our passion for building impactful and user-focused digital systems.
        </p>
      </div>

      {/* Category Filter Pills Container matching existing pages */}
      <div className="p-4 sm:p-5 rounded-2xl bg-navy-900/60 border border-slate-800 backdrop-blur-sm flex items-center justify-center gap-2 overflow-x-auto scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30 font-bold'
                : 'bg-navy-950/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredProjects.map((proj) => (
          <ProjectCard key={proj.id} project={proj} />
        ))}
      </div>
    </div>
  )
}
