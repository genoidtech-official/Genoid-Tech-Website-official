import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, Clock, Calendar, ArrowRight, BookOpen } from 'lucide-react'
import { useData } from '../context/DataContext'
import { formatDate } from '../lib/utils'
import { FeaturedArticleBanner } from '../components/ui/FeaturedArticleBanner'

export const Resources: React.FC = () => {
  const { articles } = useData()
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState<string>('')

  const categories = [
    'All',
    'AI & Automation',
    'Python Tutorials',
    'Web Development',
    'Full-Stack Dev',
    'Tools & Resources',
    'Tech News',
  ]

  const filteredArticles = useMemo(() => {
    return articles.filter((art) => {
      if (!art.isPublished) return false

      if (selectedCategory !== 'All' && art.category !== selectedCategory) {
        return false
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchesTitle = art.title.toLowerCase().includes(q)
        const matchesExcerpt = art.excerpt.toLowerCase().includes(q)
        const matchesTags = art.tags.some((t) => t.toLowerCase().includes(q))
        if (!matchesTitle && !matchesExcerpt && !matchesTags) return false
      }

      return true
    })
  }, [articles, selectedCategory, searchQuery])

  // Identify featured article (either marked isFeatured or first article)
  const featuredArticle = articles.find((a) => a.isFeatured) || articles[0]
  const otherArticles = filteredArticles.filter((a) => a.id !== featuredArticle?.id)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      
      {/* 1. Header Section matching existing site template */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-900 border border-slate-700/80 shadow-inner mb-4">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono tracking-wider font-semibold text-slate-300 uppercase">
            Genoid Tech Blog
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Learn • Build • <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400">Grow</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
          Tech insights, practical tutorials, and real-world guides on AI, web development, automation, and more — all in one place.
        </p>
      </div>

      {/* 2. Search & Category Filter Bar matching Programs.tsx */}
      <div className="p-6 rounded-2xl bg-navy-900/60 border border-slate-800 backdrop-blur-sm space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search articles by keyword, topic, or technology..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-950 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-slate-500 text-sm transition-colors"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs font-mono text-slate-400 whitespace-nowrap mr-2">Category:</span>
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
      </div>

      {/* 3. Featured Big Card matching existing card styling */}
      {featuredArticle && !searchQuery && (selectedCategory === 'All' || selectedCategory === featuredArticle.category) && (
        <div className="group relative rounded-2xl bg-navy-900/60 border border-slate-800 hover:border-slate-700 p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:shadow-card-hover backdrop-blur-sm overflow-hidden">
          {/* Top ambient highlight line */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-electric-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
            {/* Left Content */}
            <div className="flex-1 space-y-4">
              {/* Metadata Badges */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-emerald-950/60 text-emerald-400 border border-emerald-800/40">
                  Featured Article
                </span>
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(featuredArticle.publishedAt)}
                </span>
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {featuredArticle.readTime}
                </span>
              </div>

              {/* Title with "Python for AI" colored in emerald */}
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white group-hover:text-electric-400 transition-colors tracking-tight leading-tight">
                <Link to={`/resources/${featuredArticle.slug}`}>
                  Getting Started with <span className="text-emerald-400">Python for AI</span>
                </Link>
              </h2>

              {/* Excerpt */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
                {featuredArticle.excerpt}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {featuredArticle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Graphic Banner */}
            <div className="w-full lg:w-auto flex justify-center flex-shrink-0">
              <FeaturedArticleBanner />
            </div>
          </div>
        </div>
      )}

      {/* 4. Bottom 3 Articles Grid matching existing page cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {(selectedCategory === 'All' && !searchQuery ? otherArticles : filteredArticles).map((art) => {
          // Dynamic category badge colors matching design system
          const isAI = art.category === 'AI & Automation'
          const isFullStack = art.category === 'Full-Stack Dev'

          const badgeClass = isAI
            ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/40'
            : isFullStack
            ? 'bg-blue-950/60 text-blue-400 border-blue-800/40'
            : 'bg-blue-950/60 text-electric-400 border-blue-800/40'

          return (
            <div
              key={art.id}
              className="group relative p-6 sm:p-7 rounded-2xl bg-navy-900/60 border border-slate-800 hover:border-slate-700 hover:bg-navy-850/70 transition-all duration-300 flex flex-col justify-between hover:shadow-card-hover hover:-translate-y-1 backdrop-blur-sm overflow-hidden"
            >
              {/* Top ambient highlight line */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-electric-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Header row: Category on left, Date & Time on right */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`text-[11px] font-mono font-medium px-2.5 py-1 rounded-md border ${badgeClass}`}>
                    {art.category}
                  </span>
                  
                  <div className="flex items-center gap-2.5 text-[11px] font-mono text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(art.publishedAt)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {art.readTime}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-electric-400 transition-colors mb-2.5 leading-snug">
                  <Link to={`/resources/${art.slug}`}>
                    {art.title}
                  </Link>
                </h3>

                {/* Excerpt */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-5 font-normal line-clamp-3">
                  {art.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {art.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-16 px-4 rounded-2xl bg-navy-900/40 border border-slate-800">
          <BookOpen className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white mb-1">No articles found</h3>
          <p className="text-xs text-slate-400">
            Try adjusting your search terms or selecting a different category.
          </p>
        </div>
      )}
    </div>
  )
}
