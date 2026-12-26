import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, 
  Clock, 
  Calendar, 
  User, 
  Share2, 
  Check, 
  Tag, 
  ArrowRight,
  BookOpen,
  MessageSquare
} from 'lucide-react'
import { useData } from '../context/DataContext'
import { formatDate } from '../lib/utils'

export const ResourceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { articles } = useData()
  const [copied, setCopied] = useState(false)

  const article = articles.find((a) => a.slug === slug || a.id === slug)

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Article Not Found</h2>
        <p className="text-slate-500 mb-8">The requested article could not be found or has been moved.</p>
        <Link
          to="/resources"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Resources</span>
        </Link>
      </div>
    )
  }

  // Related articles (same category or general)
  const related = articles
    .filter((a) => a.id !== article.id && a.isPublished)
    .slice(0, 3)

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const shareToWhatsApp = () => {
    const url = encodeURIComponent(window.location.href)
    const text = encodeURIComponent(`Read this article on Genoid Tech: ${article.title}`)
    window.open(`https://api.whatsapp.com/send?text=${text}%20${url}`, '_blank')
  }

  const shareToLinkedIn = () => {
    const url = encodeURIComponent(window.location.href)
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Resources</span>
        </button>
      </div>

      {/* Article Header */}
      <div className="space-y-4 border-b border-slate-200 pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono font-medium px-3 py-1 rounded-md bg-blue-500/10 text-blue-600 border border-blue-200">
            {article.category}
          </span>
          <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
          <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {formatDate(article.publishedAt)}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-600">
              <User className="w-3.5 h-3.5" />
            </div>
            <span>Written by <strong className="text-slate-900">{article.author}</strong></span>
          </div>

          {/* Social Share Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-slate-300 text-slate-600 hover:text-slate-900 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Link'}</span>
            </button>

            <button
              onClick={shareToWhatsApp}
              className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 hover:border-emerald-200 text-emerald-700 hover:text-emerald-700 transition-colors"
              title="Share on WhatsApp"
            >
              <MessageSquare className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={shareToLinkedIn}
              className="px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200 hover:border-blue-200 text-blue-600 hover:text-blue-700 transition-colors"
              title="Share on LinkedIn"
            >
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Article Markdown Body */}
      <article className="prose prose-invert prose-blue max-w-none space-y-6 text-slate-600 leading-relaxed text-base sm:text-lg">
        <p className="text-lg sm:text-xl text-slate-800 font-medium leading-relaxed italic border-l-2 border-electric-500 pl-4 py-1">
          {article.excerpt}
        </p>

        <div className="whitespace-pre-line font-sans">
          {article.content}
        </div>
      </article>

      {/* Tags */}
      <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-2">
        <Tag className="w-4 h-4 text-slate-500" />
        <span className="text-xs font-mono text-slate-500 mr-2">Tags:</span>
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono px-2.5 py-1 rounded bg-white text-slate-600 border border-slate-200"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Related Articles */}
      {related.length > 0 && (
        <div className="pt-10 border-t border-slate-200 space-y-6">
          <h3 className="text-xl font-bold text-slate-900">Recommended Reading</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.id}
                to={`/resources/${rel.slug}`}
                className="p-5 rounded-2xl bg-white/60 border border-slate-200 hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono text-blue-600 block mb-2">
                    {rel.category}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                    {rel.title}
                  </h4>
                </div>
                <span className="text-xs text-blue-600 font-mono mt-4 flex items-center justify-end gap-1">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
