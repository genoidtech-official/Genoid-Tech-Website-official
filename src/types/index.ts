export type ProgramLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels' | (string & {})
export type DeliveryMode = 'Online Live' | 'Self-Paced' | 'Hybrid' | 'Workshop' | (string & {})
export type ProgramStatus = 'Upcoming' | 'Enrolling' | 'In Progress' | 'Archived' | 'Completed'

export interface CurriculumModule {
  week: string
  title: string
  topics: string[]
}

export interface ProgramFAQ {
  question: string
  answer: string
}

export interface Program {
  id: string
  slug: string
  title: string
  shortDescription: string
  fullDescription: string
  topic: string // e.g. 'Artificial Intelligence', 'Python Programming', 'AI Automation', 'Full-Stack Development'
  level: ProgramLevel
  deliveryMode: DeliveryMode
  duration: string // e.g. '8 Weeks', '4 Weeks', 'Weekend Intensive'
  language: string
  price: number
  buddyPrice?: number
  isFree: boolean
  status: ProgramStatus
  isPublished: boolean
  prerequisites: string[]
  curriculum: CurriculumModule[]
  learningOutcomes: string[]
  faqs?: ProgramFAQ[]
  registrationUrl: string
  startDate?: string
  isSampleData?: boolean // Clearly marked as sample data per brand specification
  createdAt?: string
}

export interface Project {
  id: string
  title: string
  category: 'AI Tools' | 'Full-Stack Web' | 'Data Analytics' | 'Machine Learning' | 'Other' | string
  description: string
  techStack: string[]
  githubUrl?: string
  liveUrl?: string
  imageUrl: string
  bannerType?: 'speak-karo' | 'voxcart' | 'semiconductor' | 'sales-analytics' | 'handwritten-recognition' | 'genoid-platform' | string
  isFeatured: boolean
  highlights?: string[]
}

export interface Article {
  id: string
  slug: string
  title: string
  category: 'AI & Automation' | 'Python Tutorials' | 'Web Development' | 'Full-Stack Dev' | 'Tools & Resources' | 'Tech News' | string
  excerpt: string
  content: string
  readTime: string
  author: string
  publishedAt: string
  tags: string[]
  isPublished: boolean
  isFeatured?: boolean
}

export interface Certificate {
  id: string
  certificateId: string
  recipientName: string
  programName: string
  issueDate: string
  status: 'Verified' | 'Revoked' | 'Pending'
  skillsCovered: string[]
  issuer: string
}

export interface Registration {
  id: string
  programId: string
  programTitle: string
  fullName: string
  email: string
  phone: string
  profession: string
  experienceLevel: string
  notes?: string
  status: 'Pending' | 'Approved' | 'Contacted' | 'Cancelled'
  createdAt: string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string
  message: string
  isRead: boolean
  createdAt: string
}
