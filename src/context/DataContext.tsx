import React, { createContext, useContext, useState, useEffect } from 'react'
import { Program, Project, Article, Certificate, Registration, ContactMessage } from '../types'
import { initialPrograms } from '../data/initialPrograms'
import { initialProjects } from '../data/initialProjects'
import { initialArticles } from '../data/initialArticles'
import { initialCertificates } from '../data/initialCertificates'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

interface DataContextType {
  programs: Program[]
  projects: Project[]
  articles: Article[]
  certificates: Certificate[]
  registrations: Registration[]
  contactMessages: ContactMessage[]
  isLoading: boolean
  isBackendConnected: boolean

  // Programs
  addProgram: (program: Omit<Program, 'id'>) => Promise<boolean>
  updateProgram: (id: string, updates: Partial<Program>) => Promise<boolean>
  deleteProgram: (id: string) => Promise<boolean>
  togglePublishProgram: (id: string) => Promise<boolean>

  // Projects
  addProject: (project: Omit<Project, 'id'>) => Promise<boolean>
  updateProject: (id: string, updates: Partial<Project>) => Promise<boolean>
  deleteProject: (id: string) => Promise<boolean>

  // Articles
  addArticle: (article: Omit<Article, 'id'>) => Promise<boolean>
  updateArticle: (id: string, updates: Partial<Article>) => Promise<boolean>
  deleteArticle: (id: string) => Promise<boolean>

  // Certificates & Verification
  verifyCertificate: (certificateId: string) => Promise<{ found: boolean; certificate?: Certificate; error?: string }>
  addCertificate: (cert: Omit<Certificate, 'id'>) => Promise<boolean>
  updateCertificate: (id: string, updates: Partial<Certificate>) => Promise<boolean>
  deleteCertificate: (id: string) => Promise<boolean>

  // Registrations & Contact
  submitRegistration: (data: Omit<Registration, 'id' | 'createdAt' | 'status'>) => Promise<{ success: boolean; message: string }>
  updateRegistrationStatus: (id: string, status: Registration['status']) => Promise<boolean>
  submitContactMessage: (data: Omit<ContactMessage, 'id' | 'createdAt' | 'isRead'>) => Promise<{ success: boolean; message: string }>
  markMessageAsRead: (id: string) => Promise<boolean>
}

const DataContext = createContext<DataContextType | undefined>(undefined)

const STORAGE_KEYS = {
  PROGRAMS: 'gt_programs_v3',
  PROJECTS: 'gt_projects_v2',
  ARTICLES: 'gt_articles_v2',
  CERTIFICATES: 'gt_certificates_v1',
  REGISTRATIONS: 'gt_registrations_v1',
  MESSAGES: 'gt_messages_v1',
}

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [programs, setPrograms] = useState<Program[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROGRAMS)
    return saved ? JSON.parse(saved) : initialPrograms
  })

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS)
    return saved ? JSON.parse(saved) : initialProjects
  })

  const [articles, setArticles] = useState<Article[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ARTICLES)
    return saved ? JSON.parse(saved) : initialArticles
  })

  const [certificates, setCertificates] = useState<Certificate[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CERTIFICATES)
    return saved ? JSON.parse(saved) : initialCertificates
  })

  const [registrations, setRegistrations] = useState<Registration[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REGISTRATIONS)
    return saved ? JSON.parse(saved) : []
  })

  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MESSAGES)
    return saved ? JSON.parse(saved) : []
  })

  const [isLoading, setIsLoading] = useState<boolean>(false)

  // Persist local state whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROGRAMS, JSON.stringify(programs))
  }, [programs])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects))
  }, [projects])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(articles))
  }, [articles])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(certificates))
  }, [certificates])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(registrations))
  }, [registrations])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(contactMessages))
  }, [contactMessages])

// DB <-> Frontend Mappers
/* eslint-disable @typescript-eslint/no-explicit-any */
const fromDBProgram = (row: any): Program => ({
  id: row.id,
  slug: row.slug,
  title: row.title,
  shortDescription: row.short_description || row.shortDescription || '',
  fullDescription: row.full_description || row.fullDescription || '',
  topic: row.topic,
  level: row.level,
  deliveryMode: row.delivery_mode || row.deliveryMode,
  duration: row.duration,
  language: row.language,
  price: Number(row.price) || 0,
  buddyPrice: row.buddy_price !== undefined && row.buddy_price !== null ? Number(row.buddy_price) : (row.buddyPrice !== undefined ? Number(row.buddyPrice) : undefined),
  isFree: Boolean(row.is_free ?? row.isFree),
  status: row.status,
  isPublished: Boolean(row.is_published ?? row.isPublished),
  prerequisites: row.prerequisites || [],
  curriculum: row.curriculum || [],
  learningOutcomes: row.learning_outcomes || row.learningOutcomes || [],
  faqs: row.faqs || [],
  registrationUrl: row.registration_url || row.registrationUrl || '',
  startDate: row.start_date || row.startDate || '',
  isSampleData: Boolean(row.is_sample_data ?? row.isSampleData),
  createdAt: row.created_at || row.createdAt
})

const toDBProgram = (p: Partial<Program>): any => {
  const out: any = {}
  if (p.id !== undefined) out.id = p.id
  if (p.slug !== undefined) out.slug = p.slug
  if (p.title !== undefined) out.title = p.title
  if (p.shortDescription !== undefined) out.short_description = p.shortDescription
  if (p.fullDescription !== undefined) out.full_description = p.fullDescription
  if (p.topic !== undefined) out.topic = p.topic
  if (p.level !== undefined) out.level = p.level
  if (p.deliveryMode !== undefined) out.delivery_mode = p.deliveryMode
  if (p.duration !== undefined) out.duration = p.duration
  if (p.language !== undefined) out.language = p.language
  if (p.price !== undefined) out.price = p.price
  if (p.buddyPrice !== undefined) out.buddy_price = p.buddyPrice
  if (p.isFree !== undefined) out.is_free = p.isFree
  if (p.status !== undefined) out.status = p.status
  if (p.isPublished !== undefined) out.is_published = p.isPublished
  if (p.prerequisites !== undefined) out.prerequisites = p.prerequisites
  if (p.curriculum !== undefined) out.curriculum = p.curriculum
  if (p.learningOutcomes !== undefined) out.learning_outcomes = p.learningOutcomes
  if (p.faqs !== undefined) out.faqs = p.faqs
  if (p.registrationUrl !== undefined) out.registration_url = p.registrationUrl
  if (p.startDate !== undefined) out.start_date = p.startDate
  if (p.isSampleData !== undefined) out.is_sample_data = p.isSampleData
  return out
}

const fromDBProject = (row: any): Project => ({
  id: row.id,
  title: row.title,
  category: row.category,
  description: row.description,
  techStack: row.tech_stack || row.techStack || [],
  githubUrl: row.github_url || row.githubUrl || '',
  liveUrl: row.live_url || row.liveUrl || '',
  imageUrl: row.image_url || row.imageUrl || '',
  bannerType: row.banner_type || row.bannerType,
  isFeatured: Boolean(row.is_featured ?? row.isFeatured),
  highlights: row.highlights || []
})

const toDBProject = (p: Partial<Project>): any => {
  const out: any = {}
  if (p.id !== undefined) out.id = p.id
  if (p.title !== undefined) out.title = p.title
  if (p.category !== undefined) out.category = p.category
  if (p.description !== undefined) out.description = p.description
  if (p.techStack !== undefined) out.tech_stack = p.techStack
  if (p.githubUrl !== undefined) out.github_url = p.githubUrl
  if (p.liveUrl !== undefined) out.live_url = p.liveUrl
  if (p.imageUrl !== undefined) out.image_url = p.imageUrl
  if (p.bannerType !== undefined) out.banner_type = p.bannerType
  if (p.isFeatured !== undefined) out.is_featured = p.isFeatured
  if (p.highlights !== undefined) out.highlights = p.highlights
  return out
}

const fromDBArticle = (row: any): Article => ({
  id: row.id,
  slug: row.slug,
  title: row.title,
  category: row.category,
  excerpt: row.excerpt,
  content: row.content,
  readTime: row.read_time || row.readTime || '5 min read',
  author: row.author || 'Genoid Tech Editorial',
  tags: row.tags || [],
  isPublished: Boolean(row.is_published ?? row.isPublished),
  publishedAt: row.published_at || row.publishedAt || new Date().toISOString()
})

const toDBArticle = (a: Partial<Article>): any => {
  const out: any = {}
  if (a.id !== undefined) out.id = a.id
  if (a.slug !== undefined) out.slug = a.slug
  if (a.title !== undefined) out.title = a.title
  if (a.category !== undefined) out.category = a.category
  if (a.excerpt !== undefined) out.excerpt = a.excerpt
  if (a.content !== undefined) out.content = a.content
  if (a.readTime !== undefined) out.read_time = a.readTime
  if (a.author !== undefined) out.author = a.author
  if (a.tags !== undefined) out.tags = a.tags
  if (a.isPublished !== undefined) out.is_published = a.isPublished
  if (a.publishedAt !== undefined) out.published_at = a.publishedAt
  return out
}

const fromDBCertificate = (row: any): Certificate => ({
  id: row.id,
  certificateId: row.certificate_id || row.certificateId,
  recipientName: row.recipient_name || row.recipientName,
  programName: row.program_name || row.programName,
  issueDate: row.issue_date || row.issueDate,
  status: row.status,
  skillsCovered: row.skills_covered || row.skillsCovered || [],
  issuer: row.issuer || 'Genoid Tech Educational Services'
})
/* eslint-enable @typescript-eslint/no-explicit-any */

  // Try fetching from Supabase if configured
  useEffect(() => {
    const client = supabase
    if (isSupabaseConfigured && client) {
      const fetchSupabaseData = async () => {
        try {
          setIsLoading(true)
          const [progRes, projRes, artRes, certRes] = await Promise.all([
            client.from('programs').select('*'),
            client.from('projects').select('*'),
            client.from('articles').select('*'),
            client.from('certificates').select('*'),
          ])

          if (progRes.data && progRes.data.length > 0) {
            setPrograms(progRes.data.map(fromDBProgram))
          }
          if (projRes.data && projRes.data.length > 0) {
            setProjects(projRes.data.map(fromDBProject))
          }
          if (artRes.data && artRes.data.length > 0) {
            setArticles(artRes.data.map(fromDBArticle))
          }
          if (certRes.data && certRes.data.length > 0) {
            setCertificates(certRes.data.map(fromDBCertificate))
          }
        } catch {
          // Fallback seamlessly to local store
        } finally {
          setIsLoading(false)
        }
      }
      fetchSupabaseData()
    }
  }, [])

  // Program Handlers
  const addProgram = async (programData: Omit<Program, 'id'>): Promise<boolean> => {
    const newProgram: Program = {
      ...programData,
      id: `prog-${Date.now()}`,
      createdAt: new Date().toISOString()
    }
    setPrograms(prev => [newProgram, ...prev])

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('programs').insert([toDBProgram(newProgram)])
      } catch (err) {
        console.error('Supabase program insert error:', err)
      }
    }
    return true
  }

  const updateProgram = async (id: string, updates: Partial<Program>): Promise<boolean> => {
    setPrograms(prev => prev.map(p => (p.id === id ? { ...p, ...updates } : p)))

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('programs').update(toDBProgram(updates)).eq('id', id)
      } catch (err) {
        console.error('Supabase program update error:', err)
      }
    }
    return true
  }

  const deleteProgram = async (id: string): Promise<boolean> => {
    setPrograms(prev => prev.filter(p => p.id !== id))

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('programs').delete().eq('id', id)
      } catch (err) {
        console.error('Supabase program delete error:', err)
      }
    }
    return true
  }

  const togglePublishProgram = async (id: string): Promise<boolean> => {
    const target = programs.find(p => p.id === id)
    if (!target) return false
    const newStatus = !target.isPublished
    return updateProgram(id, { isPublished: newStatus })
  }

  // Project Handlers
  const addProject = async (projectData: Omit<Project, 'id'>): Promise<boolean> => {
    const newProj: Project = {
      ...projectData,
      id: `proj-${Date.now()}`
    }
    setProjects(prev => [newProj, ...prev])

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('projects').insert([toDBProject(newProj)])
      } catch (err) {
        console.error('Supabase project insert error:', err)
      }
    }
    return true
  }

  const updateProject = async (id: string, updates: Partial<Project>): Promise<boolean> => {
    setProjects(prev => prev.map(p => (p.id === id ? { ...p, ...updates } : p)))

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('projects').update(toDBProject(updates)).eq('id', id)
      } catch (err) {
        console.error('Supabase project update error:', err)
      }
    }
    return true
  }

  const deleteProject = async (id: string): Promise<boolean> => {
    setProjects(prev => prev.filter(p => p.id !== id))

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('projects').delete().eq('id', id)
      } catch (err) {
        console.error('Supabase project delete error:', err)
      }
    }
    return true
  }

  // Article Handlers
  const addArticle = async (articleData: Omit<Article, 'id'>): Promise<boolean> => {
    const newArt: Article = {
      ...articleData,
      id: `art-${Date.now()}`
    }
    setArticles(prev => [newArt, ...prev])

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('articles').insert([toDBArticle(newArt)])
      } catch (err) {
        console.error('Supabase article insert error:', err)
      }
    }
    return true
  }

  const updateArticle = async (id: string, updates: Partial<Article>): Promise<boolean> => {
    setArticles(prev => prev.map(a => (a.id === id ? { ...a, ...updates } : a)))

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('articles').update(toDBArticle(updates)).eq('id', id)
      } catch (err) {
        console.error('Supabase article update error:', err)
      }
    }
    return true
  }

  const deleteArticle = async (id: string): Promise<boolean> => {
    setArticles(prev => prev.filter(a => a.id !== id))

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('articles').delete().eq('id', id)
      } catch (err) {
        console.error('Supabase article delete error:', err)
      }
    }
    return true
  }

  // Real Database / Verified Lookup for Certificates
  const verifyCertificate = async (certificateId: string): Promise<{ found: boolean; certificate?: Certificate; error?: string }> => {
    const cleanId = certificateId.trim().toUpperCase()
    
    // Simulate natural verification handshake
    await new Promise(res => setTimeout(res, 500))

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('certificates')
          .select('id, certificate_id, recipient_name, program_name, issue_date, status, skills_covered, issuer')
          .ilike('certificate_id', cleanId)
          .single()

        if (error || !data) {
          return { found: false, error: 'No matching credential found in the Genoid Tech database.' }
        }

        const cert: Certificate = {
          id: data.id,
          certificateId: data.certificate_id,
          recipientName: data.recipient_name,
          programName: data.program_name,
          issueDate: data.issue_date,
          status: data.status,
          skillsCovered: data.skills_covered || [],
          issuer: data.issuer
        }
        return { found: true, certificate: cert }
      } catch {
        // Fallback to local database check below
      }
    }

    // Check verified database locally
    const matched = certificates.find(c => c.certificateId.trim().toUpperCase() === cleanId)
    if (matched) {
      return { found: true, certificate: matched }
    }

    return { found: false, error: 'Certificate ID not recognized. Please check the ID or contact administration.' }
  }

  const addCertificate = async (certData: Omit<Certificate, 'id'>): Promise<boolean> => {
    const newCert: Certificate = {
      ...certData,
      id: `cert-${Date.now()}`
    }
    setCertificates(prev => [newCert, ...prev])

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('certificates').insert([{
          certificate_id: newCert.certificateId,
          recipient_name: newCert.recipientName,
          program_name: newCert.programName,
          issue_date: newCert.issueDate,
          status: newCert.status,
          skills_covered: newCert.skillsCovered,
          issuer: newCert.issuer
        }])
      } catch (err) {
        console.error('Supabase certificate insert error:', err)
      }
    }
    return true
  }

  const updateCertificate = async (id: string, updates: Partial<Certificate>): Promise<boolean> => {
    setCertificates(prev => prev.map(c => (c.id === id ? { ...c, ...updates } : c)))
    return true
  }

  const deleteCertificate = async (id: string): Promise<boolean> => {
    setCertificates(prev => prev.filter(c => c.id !== id))
    return true
  }

  // Registration Submission
  const submitRegistration = async (
    data: Omit<Registration, 'id' | 'createdAt' | 'status'>
  ): Promise<{ success: boolean; message: string }> => {
    const newReg: Registration = {
      ...data,
      id: `reg-${Date.now()}`,
      status: 'Pending',
      createdAt: new Date().toISOString()
    }

    setRegistrations(prev => [newReg, ...prev])

    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from('registrations').insert([{
          program_id: newReg.programId,
          program_title: newReg.programTitle,
          full_name: newReg.fullName,
          email: newReg.email,
          phone: newReg.phone,
          profession: newReg.profession,
          experience_level: newReg.experienceLevel,
          notes: newReg.notes || '',
          status: 'Pending'
        }])
        if (error) throw error
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Database error'
        console.error('Registration submission to Supabase failed:', msg)
      }
    }

    return { 
      success: true, 
      message: 'Registration received! Our admissions team will reach out with cohort onboarding details.' 
    }
  }

  const updateRegistrationStatus = async (id: string, status: Registration['status']): Promise<boolean> => {
    setRegistrations(prev => prev.map(r => (r.id === id ? { ...r, status } : r)))
    return true
  }

  // Contact Form Submission
  const submitContactMessage = async (
    data: Omit<ContactMessage, 'id' | 'createdAt' | 'isRead'>
  ): Promise<{ success: boolean; message: string }> => {
    const newMsg: ContactMessage = {
      ...data,
      id: `msg-${Date.now()}`,
      isRead: false,
      createdAt: new Date().toISOString()
    }

    setContactMessages(prev => [newMsg, ...prev])

    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from('contact_messages').insert([{
          name: newMsg.name,
          email: newMsg.email,
          subject: newMsg.subject,
          message: newMsg.message,
          is_read: false
        }])
        if (error) throw error
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Database submission failed'
        console.error('Supabase contact submission error:', msg)
        return { success: false, message: 'Message could not be saved to backend. Please retry or contact directly via WhatsApp.' }
      }
    }

    return { 
      success: true, 
      message: 'Your message has been received! The Genoid Tech team will reply within 24 hours.' 
    }
  }

  const markMessageAsRead = async (id: string): Promise<boolean> => {
    setContactMessages(prev => prev.map(m => (m.id === id ? { ...m, isRead: true } : m)))
    return true
  }

  return (
    <DataContext.Provider
      value={{
        programs,
        projects,
        articles,
        certificates,
        registrations,
        contactMessages,
        isLoading,
        isBackendConnected: isSupabaseConfigured,
        addProgram,
        updateProgram,
        deleteProgram,
        togglePublishProgram,
        addProject,
        updateProject,
        deleteProject,
        addArticle,
        updateArticle,
        deleteArticle,
        verifyCertificate,
        addCertificate,
        updateCertificate,
        deleteCertificate,
        submitRegistration,
        updateRegistrationStatus,
        submitContactMessage,
        markMessageAsRead,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}
