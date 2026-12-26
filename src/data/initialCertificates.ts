import { Certificate } from '../types'

export const initialCertificates: Certificate[] = [
  {
    id: 'cert-1',
    certificateId: 'GT-AI-2024-001',
    recipientName: 'Aditya Verma',
    programName: 'Applied AI & Autonomous Agents',
    issueDate: '2024-08-15',
    status: 'Verified',
    skillsCovered: ['LangChain', 'Vector Databases (ChromaDB)', 'Prompt Engineering', 'Autonomous Agents', 'FastAPI'],
    issuer: 'Genoid Tech Educational Services'
  },
  {
    id: 'cert-2',
    certificateId: 'GT-PY-2024-102',
    recipientName: 'Priya Sharma',
    programName: 'Python Programming & Practical Automation',
    issueDate: '2024-09-20',
    status: 'Verified',
    skillsCovered: ['Python 3 Fundamentals', 'Object-Oriented Programming', 'BeautifulSoup Web Scraping', 'File & Task Automation'],
    issuer: 'Genoid Tech Educational Services'
  },
  {
    id: 'cert-3',
    certificateId: 'GT-FS-2024-301',
    recipientName: 'Rohan Kulkarni',
    programName: 'Full-Stack Web Development with React & Node',
    issueDate: '2024-10-01',
    status: 'Verified',
    skillsCovered: ['React 18', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL / Supabase', 'REST API Architecture'],
    issuer: 'Genoid Tech Educational Services'
  },
  {
    id: 'cert-4',
    certificateId: 'GT-WS-2024-044',
    recipientName: 'Ananya Rao',
    programName: 'Weekend Intensive: Building AI Automation Workflows',
    issueDate: '2024-10-10',
    status: 'Verified',
    skillsCovered: ['AI Automation', 'API Integration', 'Webhook Pipelines', 'Workflow Optimization'],
    issuer: 'Genoid Tech Educational Services'
  }
]
