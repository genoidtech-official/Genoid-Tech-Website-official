import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { 
  LayoutDashboard, 
  BookOpen, 
  FolderGit2, 
  FileText, 
  ShieldCheck, 
  Users, 
  Mail, 
  Settings, 
  LogOut, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  ExternalLink,
  Search,
  Database,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  XCircle
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { Program, Project, Article, Certificate, Registration, ContactMessage } from '../../types'
import { formatDate } from '../../lib/utils'
import { BRAND } from '../../data/constants'
import { isKeyValidFormat, rawAnonKey, supabase, cleanSupabaseUrl } from '../../lib/supabase'
import logoImg from '../../assets/logo.png'

export const AdminDashboard: React.FC = () => {
  const { isAdmin, logout, adminEmail } = useAuth()
  const { 
    programs, 
    projects, 
    articles, 
    certificates, 
    registrations, 
    contactMessages,
    isBackendConnected,
    addProgram,
    updateProgram,
    deleteProgram,
    togglePublishProgram,
    addProject,
    deleteProject,
    addArticle,
    deleteArticle,
    addCertificate,
    deleteCertificate,
    updateRegistrationStatus,
    markMessageAsRead
  } = useData()

  const navigate = useNavigate()

  // Protect route
  React.useEffect(() => {
    if (!isAdmin) {
      navigate('/admin/login')
    }
  }, [isAdmin, navigate])

  const [activeTab, setActiveTab] = useState<'overview' | 'programs' | 'projects' | 'articles' | 'certificates' | 'registrations' | 'messages' | 'backend'>('overview')

  // Program Modal State
  const [isAddProgramOpen, setIsAddProgramOpen] = useState(false)
  const [newProgTitle, setNewProgTitle] = useState('')
  const [newProgTopic, setNewProgTopic] = useState('')
  const [newProgLevel, setNewProgLevel] = useState('')
  const [newProgMode, setNewProgMode] = useState('')
  const [newProgDuration, setNewProgDuration] = useState('')
  const [newProgPrice, setNewProgPrice] = useState('')
  const [newProgBuddyPrice, setNewProgBuddyPrice] = useState('')
  const [newProgIsFree, setNewProgIsFree] = useState(false)
  const [newProgDesc, setNewProgDesc] = useState('')
  const [newProgRegUrl, setNewProgRegUrl] = useState('')

  // Certificate Modal State
  const [isAddCertOpen, setIsAddCertOpen] = useState(false)
  const [newCertId, setNewCertId] = useState(`GT-AI-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`)
  const [newCertRecipient, setNewCertRecipient] = useState('')
  const [newCertProgram, setNewCertProgram] = useState('Applied AI & Autonomous Agents')
  const [newCertSkills, setNewCertSkills] = useState('LangChain, Vector Databases, Python 3')
  const [newCertDate, setNewCertDate] = useState(new Date().toISOString().split('T')[0])

  // Project Modal State
  const [isAddProjectOpen, setIsAddProjectOpen] = useState(false)
  const [newProjTitle, setNewProjTitle] = useState('')
  const [newProjCategory, setNewProjCategory] = useState<'AI Tools' | 'AI Automation' | 'Python Development' | 'Full-Stack Web'>('AI Tools')
  const [newProjDesc, setNewProjDesc] = useState('')
  const [newProjStack, setNewProjStack] = useState('Python, FastAPI, React')
  const [newProjGithub, setNewProjGithub] = useState('https://github.com/genoidtech')
  const [newProjLive, setNewProjLive] = useState('')
  const [newProjImg, setNewProjImg] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80')

  // Article Modal State
  const [isAddArticleOpen, setIsAddArticleOpen] = useState(false)
  const [newArtTitle, setNewArtTitle] = useState('')
  const [newArtCategory, setNewArtCategory] = useState<'AI Tools' | 'Python Tutorials' | 'Automation Workflows' | 'Full-Stack Dev' | 'Programming Tips'>('AI Tools')
  const [newArtExcerpt, setNewArtExcerpt] = useState('')
  const [newArtContent, setNewArtContent] = useState('')
  const [newArtTags, setNewArtTags] = useState('AI, Python, Tutorials')
  const [newArtReadTime, setNewArtReadTime] = useState('5 min read')

  // Live Database Diagnostics State
  const [dbDiag, setDbDiag] = useState<{
    running: boolean
    tested: boolean
    authStatus: string
    latencyMs?: number
    tables: { name: string; ok: boolean; count?: number; error?: string }[]
  }>({
    running: false,
    tested: false,
    authStatus: '',
    tables: []
  })

  const runLiveDbCheck = async () => {
    if (!supabase) return
    setDbDiag({ running: true, tested: false, authStatus: 'Testing Auth...', tables: [] })
    const t0 = performance.now()

    let authMsg = 'Connected (Active)'
    try {
      const { error } = await supabase.auth.getSession()
      if (error) authMsg = error.message
    } catch {
      authMsg = 'Auth service unreachable'
    }

    const tableList = [
      'programs',
      'projects',
      'articles',
      'certificates',
      'registrations',
      'contact_messages',
      'profiles'
    ]
    const results: { name: string; ok: boolean; count?: number; error?: string }[] = []

    for (const tbl of tableList) {
      try {
        const { count, error } = await supabase.from(tbl).select('*', { count: 'exact', head: true })
        if (error) {
          results.push({ name: tbl, ok: false, error: error.message })
        } else {
          results.push({ name: tbl, ok: true, count: count ?? 0 })
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Query failed'
        results.push({ name: tbl, ok: false, error: msg })
      }
    }

    const latency = Math.round(performance.now() - t0)
    setDbDiag({
      running: false,
      tested: true,
      authStatus: authMsg,
      latencyMs: latency,
      tables: results
    })
  }

  const handleCreateProgram = async (e: React.FormEvent) => {
    e.preventDefault()
    const slug = newProgTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    const parsedPrice = newProgIsFree ? 0 : (Number(newProgPrice) || 0)
    const parsedBuddyPrice = newProgIsFree ? 0 : (newProgBuddyPrice.trim() !== '' ? Number(newProgBuddyPrice) : undefined)
    await addProgram({
      slug,
      title: newProgTitle.trim(),
      topic: newProgTopic.trim(),
      level: newProgLevel.trim(),
      deliveryMode: newProgMode.trim(),
      duration: newProgDuration.trim(),
      language: 'English',
      price: parsedPrice,
      buddyPrice: parsedBuddyPrice,
      isFree: newProgIsFree,
      status: 'Upcoming',
      isPublished: true,
      isSampleData: false,
      shortDescription: newProgDesc.trim(),
      fullDescription: newProgDesc.trim(),
      registrationUrl: newProgRegUrl.trim(),
      prerequisites: ['Basic programming fundamentals'],
      curriculum: [
        { week: 'Module 1', title: 'Core Foundations & Architecture', topics: ['Syntax and Setup', 'Core Principles'] },
        { week: 'Module 2', title: 'Hands-on Implementation', topics: ['Building real-world project', 'Review and Deployment'] }
      ],
      learningOutcomes: ['Build and deploy real project from scratch', 'Master modern practical workflows']
    })
    setIsAddProgramOpen(false)
    setNewProgTitle('')
    setNewProgTopic('')
    setNewProgLevel('')
    setNewProgMode('')
    setNewProgDuration('')
    setNewProgPrice('')
    setNewProgBuddyPrice('')
    setNewProgIsFree(false)
    setNewProgDesc('')
    setNewProgRegUrl('')
  }

  const handleCreateCertificate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCertRecipient.trim()) return

    const skillsArray = newCertSkills.split(',').map(s => s.trim()).filter(Boolean)

    await addCertificate({
      certificateId: newCertId.trim().toUpperCase(),
      recipientName: newCertRecipient.trim(),
      programName: newCertProgram,
      issueDate: newCertDate,
      status: 'Verified',
      skillsCovered: skillsArray,
      issuer: 'Genoid Tech Educational Services'
    })

    setIsAddCertOpen(false)
    setNewCertRecipient('')
    setNewCertId(`GT-AI-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`)
  }

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newProjTitle.trim() || !newProjDesc.trim()) return

    const stackArray = newProjStack.split(',').map(s => s.trim()).filter(Boolean)

    await addProject({
      title: newProjTitle.trim(),
      category: newProjCategory,
      description: newProjDesc.trim(),
      techStack: stackArray,
      githubUrl: newProjGithub.trim() || undefined,
      liveUrl: newProjLive.trim() || undefined,
      imageUrl: newProjImg.trim(),
      isFeatured: false
    })

    setIsAddProjectOpen(false)
    setNewProjTitle('')
    setNewProjDesc('')
  }

  const handleCreateArticle = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newArtTitle.trim() || !newArtExcerpt.trim()) return

    const slug = newArtTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    const tagsArray = newArtTags.split(',').map(t => t.trim()).filter(Boolean)

    await addArticle({
      slug,
      title: newArtTitle.trim(),
      category: newArtCategory,
      excerpt: newArtExcerpt.trim(),
      content: newArtContent.trim(),
      readTime: newArtReadTime,
      author: 'Genoid Tech Editorial',
      tags: tagsArray,
      isPublished: true,
      publishedAt: new Date().toISOString().split('T')[0]
    })

    setIsAddArticleOpen(false)
    setNewArtTitle('')
    setNewArtExcerpt('')
    setNewArtContent('')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      
      {/* Top Admin Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-navy-900 border border-slate-800 shadow-xl">
        <div className="flex items-center gap-3">
          <img
            src={logoImg}
            alt="Genoid Tech Logo"
            className="w-10 h-10 rounded-full object-contain ring-1 ring-white/10 shadow-md shadow-blue-500/20"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">Genoid Tech Administration</h1>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                PROD ACCESS
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Authenticated session: <span className="text-slate-200 font-mono">{adminEmail || 'genoidtechofficial@gmail.com'}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            <span>Live Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={() => {
              logout()
              navigate('/admin/login')
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-red-400 hover:text-red-300 bg-red-950/30 hover:bg-red-950/60 border border-red-800/40 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-800">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'overview'
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>Overview</span>
        </button>

        <button
          onClick={() => setActiveTab('programs')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'programs'
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Programs ({programs.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('projects')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'projects'
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <FolderGit2 className="w-4 h-4" />
          <span>Projects ({projects.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('articles')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'articles'
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Articles ({articles.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('certificates')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'certificates'
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Certificates ({certificates.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('registrations')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'registrations'
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Registrations ({registrations.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('messages')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'messages'
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>Inquiries ({contactMessages.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('backend')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTab === 'backend'
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Backend & Database</span>
        </button>
      </div>

      {/* 1. OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-8 animate-in fade-in">
          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="p-5 rounded-2xl bg-navy-900/70 border border-slate-800">
              <span className="text-xs text-slate-400 font-mono">Programs</span>
              <div className="text-2xl font-extrabold text-white mt-1 font-mono">{programs.length}</div>
              <span className="text-[10px] text-emerald-400 mt-1 block">Active cohorts</span>
            </div>

            <div className="p-5 rounded-2xl bg-navy-900/70 border border-slate-800">
              <span className="text-xs text-slate-400 font-mono">Projects</span>
              <div className="text-2xl font-extrabold text-white mt-1 font-mono">{projects.length}</div>
              <span className="text-[10px] text-blue-400 mt-1 block">Showcased labs</span>
            </div>

            <div className="p-5 rounded-2xl bg-navy-900/70 border border-slate-800">
              <span className="text-xs text-slate-400 font-mono">Articles</span>
              <div className="text-2xl font-extrabold text-white mt-1 font-mono">{articles.length}</div>
              <span className="text-[10px] text-sky-400 mt-1 block">Published guides</span>
            </div>

            <div className="p-5 rounded-2xl bg-navy-900/70 border border-slate-800">
              <span className="text-xs text-slate-400 font-mono">Certificates</span>
              <div className="text-2xl font-extrabold text-white mt-1 font-mono">{certificates.length}</div>
              <span className="text-[10px] text-emerald-400 mt-1 block">Verifiable records</span>
            </div>

            <div className="p-5 rounded-2xl bg-navy-900/70 border border-slate-800">
              <span className="text-xs text-slate-400 font-mono">Applications</span>
              <div className="text-2xl font-extrabold text-white mt-1 font-mono">{registrations.length}</div>
              <span className="text-[10px] text-purple-400 mt-1 block">Student signups</span>
            </div>

            <div className="p-5 rounded-2xl bg-navy-900/70 border border-slate-800">
              <span className="text-xs text-slate-400 font-mono">Inquiries</span>
              <div className="text-2xl font-extrabold text-white mt-1 font-mono">{contactMessages.length}</div>
              <span className="text-[10px] text-amber-400 mt-1 block">Messages received</span>
            </div>
          </div>

          {/* Quick Actions & Recent Registrations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Quick Actions */}
            <div className="p-6 sm:p-7 rounded-2xl bg-navy-900/60 border border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-white">Administrative Actions</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <button
                  onClick={() => setIsAddProgramOpen(true)}
                  className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-left transition-colors flex items-center gap-3"
                >
                  <Plus className="w-5 h-5 text-blue-400" />
                  <div>
                    <strong className="text-white block">Add Program</strong>
                    <span className="text-slate-400 text-[11px]">Publish a new learning cohort</span>
                  </div>
                </button>

                <button
                  onClick={() => setIsAddCertOpen(true)}
                  className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-left transition-colors flex items-center gap-3"
                >
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <div>
                    <strong className="text-white block">Issue Certificate</strong>
                    <span className="text-slate-400 text-[11px]">Create verifiable credential</span>
                  </div>
                </button>

                <button
                  onClick={() => setIsAddProjectOpen(true)}
                  className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-left transition-colors flex items-center gap-3"
                >
                  <FolderGit2 className="w-5 h-5 text-sky-400" />
                  <div>
                    <strong className="text-white block">Add Project</strong>
                    <span className="text-slate-400 text-[11px]">Feature a tech showcase</span>
                  </div>
                </button>

                <button
                  onClick={() => setIsAddArticleOpen(true)}
                  className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-left transition-colors flex items-center gap-3"
                >
                  <FileText className="w-5 h-5 text-purple-400" />
                  <div>
                    <strong className="text-white block">Publish Article</strong>
                    <span className="text-slate-400 text-[11px]">Write tutorial or insight</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Backend Connectivity Status */}
            <div className="p-6 sm:p-7 rounded-2xl bg-navy-900/60 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Database Engine</h3>
                <span className={`text-xs font-mono px-2.5 py-1 rounded-full flex items-center gap-1.5 ${
                  isBackendConnected 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                    : 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                }`}>
                  <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                  {isBackendConnected ? 'Supabase Connected' : 'Local Storage Engine'}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {isBackendConnected 
                  ? 'The platform is connected to a remote Supabase PostgreSQL cluster with Row Level Security (RLS) enforcement.'
                  : 'The platform is running smoothly with persistent local database storage. All program modifications, certificate records, and registrations are stored locally.'}
              </p>
              <div className="pt-2">
                <button
                  onClick={() => setActiveTab('backend')}
                  className="text-xs font-semibold text-electric-400 hover:text-electric-300 flex items-center gap-1"
                >
                  <span>View Database Schema & Settings</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. PROGRAMS TAB */}
      {activeTab === 'programs' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white">Manage Learning Programs</h2>
              <p className="text-xs text-slate-400">Add, edit, publish, or archive learning cohorts and registration links.</p>
            </div>
            <button
              onClick={() => setIsAddProgramOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Program</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-navy-900 border border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-navy-950 text-slate-400 uppercase font-mono tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Title & Topic</th>
                  <th className="px-5 py-3.5">Level & Mode</th>
                  <th className="px-5 py-3.5">Pricing</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Visibility</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {programs.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-5 py-4">
                      <div className="font-semibold text-white text-sm">{p.title}</div>
                      <span className="text-[11px] text-blue-400 font-mono">{p.topic}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div>{p.level}</div>
                      <div className="text-[11px] text-slate-400">{p.deliveryMode} ({p.duration})</div>
                    </td>
                    <td className="px-5 py-4 font-mono">
                      {p.isFree ? (
                        <span className="text-emerald-400 font-semibold">Free</span>
                      ) : (
                        <div className="space-y-0.5">
                          <div>
                            <span className="text-[10px] text-slate-400 mr-1">1 Person:</span>
                            ₹{p.price.toLocaleString('en-IN')}
                          </div>
                          {p.buddyPrice !== undefined && p.buddyPrice > 0 && (
                            <div className="text-emerald-400">
                              <span className="text-[10px] text-emerald-500/80 mr-1">Buddy:</span>
                              ₹{p.buddyPrice.toLocaleString('en-IN')}
                            </div>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {p.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => togglePublishProgram(p.id)}
                        className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                          p.isPublished
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/50'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}
                      >
                        {p.isPublished ? 'Published' : 'Hidden'}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => deleteProgram(p.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-950/40 transition-colors"
                        title="Delete Program"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. PROJECTS TAB */}
      {activeTab === 'projects' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white">Manage Project Portfolio</h2>
              <p className="text-xs text-slate-400">Showcase software products, automation scrapers, and open-source tools.</p>
            </div>
            <button
              onClick={() => setIsAddProjectOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Project</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-navy-900 border border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-navy-950 text-slate-400 uppercase font-mono tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Project</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Tech Stack</th>
                  <th className="px-5 py-3.5">Links</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {projects.map((proj) => (
                  <tr key={proj.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-5 py-4">
                      <div className="font-semibold text-white text-sm">{proj.title}</div>
                      <div className="text-slate-400 line-clamp-1 max-w-sm text-[11px]">{proj.description}</div>
                    </td>
                    <td className="px-5 py-4 font-mono text-electric-400">
                      {proj.category}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {proj.techStack.map(t => (
                          <span key={t} className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4 font-mono text-[11px]">
                      {proj.githubUrl && <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-blue-400 underline mr-2">GitHub</a>}
                      {proj.liveUrl && <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="text-emerald-400 underline">Demo</a>}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => deleteProject(proj.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-950/40 transition-colors"
                        title="Delete Project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. ARTICLES TAB */}
      {activeTab === 'articles' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white">Manage Blog & Tech Resources</h2>
              <p className="text-xs text-slate-400">Publish guides, tutorials, and technology updates.</p>
            </div>
            <button
              onClick={() => setIsAddArticleOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Create Article</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-navy-900 border border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-navy-950 text-slate-400 uppercase font-mono tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Title</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Read Time</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {articles.map((art) => (
                  <tr key={art.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-5 py-4">
                      <div className="font-semibold text-white text-sm">{art.title}</div>
                      <div className="text-slate-400 text-[11px] font-mono">/resources/{art.slug}</div>
                    </td>
                    <td className="px-5 py-4 font-mono text-electric-400">
                      {art.category}
                    </td>
                    <td className="px-5 py-4 font-mono text-slate-300">
                      {art.readTime}
                    </td>
                    <td className="px-5 py-4 text-slate-400">
                      {formatDate(art.publishedAt)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => deleteArticle(art.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-950/40 transition-colors"
                        title="Delete Article"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. CERTIFICATES TAB */}
      {activeTab === 'certificates' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white">Certificate Management & Issuance</h2>
              <p className="text-xs text-slate-400">Generate authentic, digitally verifiable certificates verifiable on /verify.</p>
            </div>
            <button
              onClick={() => setIsAddCertOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors self-start sm:self-auto"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Issue New Certificate</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-navy-900 border border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-navy-950 text-slate-400 uppercase font-mono tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Certificate ID</th>
                  <th className="px-5 py-3.5">Recipient Name</th>
                  <th className="px-5 py-3.5">Program Completed</th>
                  <th className="px-5 py-3.5">Issue Date</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {certificates.map((cert) => (
                  <tr key={cert.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-5 py-4 font-mono font-bold text-electric-400">
                      {cert.certificateId}
                    </td>
                    <td className="px-5 py-4 font-semibold text-white">
                      {cert.recipientName}
                    </td>
                    <td className="px-5 py-4 text-slate-300">
                      {cert.programName}
                    </td>
                    <td className="px-5 py-4 font-mono text-slate-400">
                      {formatDate(cert.issueDate)}
                    </td>
                    <td className="px-5 py-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        {cert.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => deleteCertificate(cert.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-950/40 transition-colors"
                        title="Delete Certificate"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 6. REGISTRATIONS TAB */}
      {activeTab === 'registrations' && (
        <div className="space-y-6 animate-in fade-in">
          <div>
            <h2 className="text-xl font-bold text-white">Cohort Registrations & Applications</h2>
            <p className="text-xs text-slate-400">Real-time applications submitted by students via program enrollment modals.</p>
          </div>

          {registrations.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-navy-900 border border-slate-800">
              <Users className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-semibold text-white mb-1">No Applications Yet</h3>
              <p className="text-xs text-slate-400">When visitors register for programs on the website, their details appear here.</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl bg-navy-900 border border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-navy-950 text-slate-400 uppercase font-mono tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="px-5 py-3.5">Applicant</th>
                    <th className="px-5 py-3.5">Contact</th>
                    <th className="px-5 py-3.5">Profession</th>
                    <th className="px-5 py-3.5">Program</th>
                    <th className="px-5 py-3.5">Experience</th>
                    <th className="px-5 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {registrations.map((reg) => (
                    <tr key={reg.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-5 py-4">
                        <div className="font-semibold text-white">{reg.fullName}</div>
                        <div className="text-[11px] text-slate-400 font-mono">{formatDate(reg.createdAt)}</div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-electric-400 font-mono">{reg.email}</div>
                        <div className="text-slate-300 font-mono text-[11px]">{reg.phone}</div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="px-2 py-0.5 rounded bg-blue-950/60 text-blue-400 border border-blue-800/40 text-[11px] font-medium">
                          {reg.profession || 'Not specified'}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-medium text-slate-200">
                        {reg.programTitle}
                      </td>
                      <td className="px-5 py-4">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px]">
                          {reg.experienceLevel}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <select
                          value={reg.status}
                          onChange={(e) => updateRegistrationStatus(reg.id, e.target.value as any)}
                          className="px-2 py-1 rounded bg-navy-950 border border-slate-700 text-xs text-white"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Approved">Approved</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 7. INQUIRIES TAB */}
      {activeTab === 'messages' && (
        <div className="space-y-6 animate-in fade-in">
          <div>
            <h2 className="text-xl font-bold text-white">Contact Form Inquiries</h2>
            <p className="text-xs text-slate-400">Inbound inquiries received through the website contact page.</p>
          </div>

          {contactMessages.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-navy-900 border border-slate-800">
              <Mail className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-semibold text-white mb-1">Inbox Zero</h3>
              <p className="text-xs text-slate-400">No contact inquiries have been received yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {contactMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-5 rounded-2xl border transition-all ${
                    msg.isRead ? 'bg-navy-900/60 border-slate-800' : 'bg-navy-900 border-blue-500/50 shadow-md shadow-blue-500/5'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <strong className="text-white text-sm">{msg.name}</strong>
                      <span className="text-xs text-electric-400 font-mono">({msg.email})</span>
                      {!msg.isRead && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-500/20 text-blue-300">
                          NEW
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-slate-400 font-mono">{formatDate(msg.createdAt)}</span>
                  </div>

                  <div className="font-semibold text-sm text-slate-200 mb-1">{msg.subject}</div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line mb-3">
                    {msg.message}
                  </p>

                  {!msg.isRead && (
                    <button
                      onClick={() => markMessageAsRead(msg.id)}
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-medium"
                    >
                      Mark as Read
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 8. BACKEND & SUPABASE TAB */}
      {activeTab === 'backend' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="p-6 sm:p-8 rounded-2xl bg-navy-900 border border-slate-800 space-y-4">
            <div className="flex items-center gap-3">
              <Database className="w-6 h-6 text-emerald-400" />
              <div>
                <h3 className="text-lg font-bold text-white">Database & Supabase Integration</h3>
                <p className="text-xs text-slate-400">Overview of persistence and live backend connectivity status.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-navy-950 border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Current Status:</span>
                <span className={`font-mono font-bold ${isBackendConnected ? 'text-emerald-400' : (!isKeyValidFormat && rawAnonKey) ? 'text-amber-400' : 'text-slate-300'}`}>
                  {isBackendConnected 
                    ? 'Active Supabase Connection' 
                    : (!isKeyValidFormat && rawAnonKey)
                    ? 'Attention: Invalid Anon Key Format'
                    : 'Persistent Local Storage Engine (Ready to connect)'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Project Endpoint:</span>
                <span className="font-mono text-slate-300 truncate max-w-xs">{cleanSupabaseUrl || 'Not configured'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">SQL Schema File:</span>
                <span className="font-mono text-slate-300">/supabase-schema.sql</span>
              </div>
            </div>

            {/* LIVE DIAGNOSTICS RUNNER */}
            <div className="p-5 rounded-xl bg-navy-950/80 border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Database className="w-4 h-4 text-blue-400" />
                    Live Database Health Check
                  </h4>
                  <p className="text-xs text-slate-400">
                    Test live queries against your PostgreSQL tables and Auth endpoint in real-time.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={runLiveDbCheck}
                  disabled={dbDiag.running || !supabase}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors shadow-md shadow-blue-600/20 disabled:opacity-50"
                >
                  {dbDiag.running ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Testing Tables...</span>
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Run Live Test Now</span>
                    </>
                  )}
                </button>
              </div>

              {dbDiag.tested && (
                <div className="space-y-3 pt-2 border-t border-slate-800/80 animate-in fade-in">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Response Latency:</span>
                    <span className="font-mono text-emerald-400 font-bold">{dbDiag.latencyMs} ms</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Supabase Auth Service:</span>
                    <span className="font-mono text-emerald-400 font-bold">{dbDiag.authStatus}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {dbDiag.tables.map((tbl) => (
                      <div
                        key={tbl.name}
                        className={`p-2.5 rounded-lg border flex items-center justify-between text-xs font-mono ${
                          tbl.ok
                            ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300'
                            : 'bg-red-950/20 border-red-800/40 text-red-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {tbl.ok ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                          )}
                          <span className="font-semibold">{tbl.name}</span>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {tbl.ok ? `Connected (${tbl.count} rows)` : tbl.error}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {!isKeyValidFormat && rawAnonKey && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-2">
                <div className="font-semibold flex items-center gap-2 text-amber-300">
                  <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>Supabase API Key Notice</span>
                </div>
                <p className="text-amber-200/90 leading-relaxed">
                  The value in <code className="text-white px-1.5 py-0.5 rounded bg-amber-950/60 font-mono text-[11px]">VITE_SUPABASE_ANON_KEY</code> is your database/account password, not the public API key.
                </p>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Go to <strong>Supabase Dashboard → Project Settings (Gear icon) → API</strong>, find <strong>Project API Keys</strong>, and copy the <strong className="text-emerald-300 font-mono">anon public</strong> key (it starts with <code className="text-emerald-300 font-mono">ey...</code>).
                </p>
              </div>
            )}

            <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <p>
                To connect Genoid Tech directly to a remote Supabase project:
              </p>
              <ol className="list-decimal pl-5 space-y-1 text-slate-400">
                <li>Create a Supabase project at <a href="https://supabase.com" target="_blank" rel="noreferrer" className="text-electric-400 underline">supabase.com</a></li>
                <li>Run the provided schema in your Supabase SQL Editor from <code className="text-white">supabase-schema.sql</code></li>
                <li>Add your credentials in <code className="text-white">.env</code>:
                  <div className="p-2 rounded bg-navy-950 font-mono text-[11px] text-emerald-400 mt-1">
                    VITE_SUPABASE_URL=https://your-project.supabase.co<br />
                    VITE_SUPABASE_ANON_KEY=your-anon-key
                  </div>
                </li>
                <li>The website automatically detects the credentials and switches to remote live syncing with complete Row Level Security!</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ADD PROGRAM */}
      {isAddProgramOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-navy-900 border border-slate-700 rounded-2xl p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Add New Learning Program</h3>
              <button onClick={() => setIsAddProgramOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProgram} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Program Title</label>
                <input
                  type="text"
                  required
                  value={newProgTitle}
                  onChange={(e) => setNewProgTitle(e.target.value)}
                  placeholder="e.g. Masterclass: AI Engineering"
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Topic</label>
                  <input
                    type="text"
                    required
                    value={newProgTopic}
                    onChange={(e) => setNewProgTopic(e.target.value)}
                    placeholder="e.g. Artificial Intelligence"
                    className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white placeholder-slate-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Level</label>
                  <input
                    type="text"
                    required
                    value={newProgLevel}
                    onChange={(e) => setNewProgLevel(e.target.value)}
                    placeholder="e.g. Beginner"
                    className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white placeholder-slate-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Mode</label>
                  <input
                    type="text"
                    required
                    value={newProgMode}
                    onChange={(e) => setNewProgMode(e.target.value)}
                    placeholder="e.g. Online Live"
                    className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white placeholder-slate-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Duration</label>
                  <input
                    type="text"
                    required
                    value={newProgDuration}
                    onChange={(e) => setNewProgDuration(e.target.value)}
                    placeholder="e.g. 6 Weeks"
                    className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white placeholder-slate-500"
                  />
                </div>
              </div>

              <div className="space-y-2.5 p-3.5 rounded-xl bg-navy-950/60 border border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-slate-200 font-medium">Price (₹)</span>
                  <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                    <input
                      type="checkbox"
                      checked={newProgIsFree}
                      onChange={(e) => setNewProgIsFree(e.target.checked)}
                      className="rounded bg-navy-950 border-slate-700"
                    />
                    <span>100% Free Workshop</span>
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">1 Person (₹)</label>
                    <input
                      type="number"
                      min="0"
                      required={!newProgIsFree}
                      disabled={newProgIsFree}
                      value={newProgPrice}
                      onChange={(e) => setNewProgPrice(e.target.value)}
                      placeholder="e.g. 4999"
                      className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white placeholder-slate-500 disabled:opacity-40"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Buddy Offer (₹)</label>
                    <input
                      type="number"
                      min="0"
                      disabled={newProgIsFree}
                      value={newProgBuddyPrice}
                      onChange={(e) => setNewProgBuddyPrice(e.target.value)}
                      placeholder="e.g. 7999"
                      className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white placeholder-slate-500 disabled:opacity-40"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  value={newProgDesc}
                  onChange={(e) => setNewProgDesc(e.target.value)}
                  placeholder="Summary of what students will build..."
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white placeholder-slate-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Registration Channel URL</label>
                <input
                  type="text"
                  value={newProgRegUrl}
                  onChange={(e) => setNewProgRegUrl(e.target.value)}
                  placeholder="e.g. https://whatsapp.com/channel/..."
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white placeholder-slate-500 font-mono text-[11px]"
                />
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddProgramOpen(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-white shadow-md shadow-blue-600/30"
                >
                  Save & Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ISSUE CERTIFICATE */}
      {isAddCertOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-navy-900 border border-slate-700 rounded-2xl p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Issue Verifiable Certificate</h3>
              <button onClick={() => setIsAddCertOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCertificate} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Certificate ID</label>
                <input
                  type="text"
                  required
                  value={newCertId}
                  onChange={(e) => setNewCertId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-emerald-400 font-mono text-sm font-bold uppercase"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Recipient Full Name</label>
                <input
                  type="text"
                  required
                  value={newCertRecipient}
                  onChange={(e) => setNewCertRecipient(e.target.value)}
                  placeholder="e.g. Maya Patel"
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Program Completed</label>
                <input
                  type="text"
                  required
                  value={newCertProgram}
                  onChange={(e) => setNewCertProgram(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Skills Verified (comma-separated)</label>
                <input
                  type="text"
                  value={newCertSkills}
                  onChange={(e) => setNewCertSkills(e.target.value)}
                  placeholder="e.g. LangChain, Python, Vector Search"
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Issue Date</label>
                <input
                  type="date"
                  required
                  value={newCertDate}
                  onChange={(e) => setNewCertDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white"
                />
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddCertOpen(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-semibold text-white shadow-md shadow-emerald-600/30"
                >
                  Issue & Store
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD PROJECT */}
      {isAddProjectOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-navy-900 border border-slate-700 rounded-2xl p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Add Project to Portfolio</h3>
              <button onClick={() => setIsAddProjectOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Project Title</label>
                <input
                  type="text"
                  required
                  value={newProjTitle}
                  onChange={(e) => setNewProjTitle(e.target.value)}
                  placeholder="e.g. Genoid AutoFlow"
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Category</label>
                <select
                  value={newProjCategory}
                  onChange={(e) => setNewProjCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white"
                >
                  <option value="AI Tools">AI Tools</option>
                  <option value="AI Automation">AI Automation</option>
                  <option value="Python Development">Python Development</option>
                  <option value="Full-Stack Web">Full-Stack Web</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  required
                  value={newProjDesc}
                  onChange={(e) => setNewProjDesc(e.target.value)}
                  placeholder="What does this project do?"
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Tech Stack (comma-separated)</label>
                <input
                  type="text"
                  required
                  value={newProjStack}
                  onChange={(e) => setNewProjStack(e.target.value)}
                  placeholder="Python, FastAPI, React, Tailwind"
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">GitHub URL (Optional)</label>
                  <input
                    type="url"
                    value={newProjGithub}
                    onChange={(e) => setNewProjGithub(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white font-mono text-[11px]"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Live Demo URL (Optional)</label>
                  <input
                    type="url"
                    value={newProjLive}
                    onChange={(e) => setNewProjLive(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white font-mono text-[11px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Image URL</label>
                <input
                  type="text"
                  value={newProjImg}
                  onChange={(e) => setNewProjImg(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white font-mono text-[11px]"
                />
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddProjectOpen(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-white shadow-md shadow-blue-600/30"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD ARTICLE */}
      {isAddArticleOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-navy-900 border border-slate-700 rounded-2xl p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Create New Article</h3>
              <button onClick={() => setIsAddArticleOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateArticle} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Article Title</label>
                <input
                  type="text"
                  required
                  value={newArtTitle}
                  onChange={(e) => setNewArtTitle(e.target.value)}
                  placeholder="e.g. Master LangGraph in 30 Minutes"
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Category</label>
                  <select
                    value={newArtCategory}
                    onChange={(e) => setNewArtCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white"
                  >
                    <option value="AI Tools">AI Tools</option>
                    <option value="Python Tutorials">Python Tutorials</option>
                    <option value="Automation Workflows">Automation Workflows</option>
                    <option value="Full-Stack Dev">Full-Stack Dev</option>
                    <option value="Programming Tips">Programming Tips</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Read Time</label>
                  <input
                    type="text"
                    value={newArtReadTime}
                    onChange={(e) => setNewArtReadTime(e.target.value)}
                    placeholder="e.g. 6 min read"
                    className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Excerpt / Summary</label>
                <textarea
                  rows={2}
                  required
                  value={newArtExcerpt}
                  onChange={(e) => setNewArtExcerpt(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Markdown Body Content</label>
                <textarea
                  rows={5}
                  required
                  value={newArtContent}
                  onChange={(e) => setNewArtContent(e.target.value)}
                  placeholder="Write tutorial content, code blocks, and insights..."
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={newArtTags}
                  onChange={(e) => setNewArtTags(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-navy-950 border border-slate-700 text-white"
                />
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddArticleOpen(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-white shadow-md shadow-blue-600/30"
                >
                  Publish Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
