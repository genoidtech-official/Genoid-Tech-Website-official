import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Globe,
  Smartphone,
  Code2,
  Cpu,
  GraduationCap,
  TrendingUp,
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Code, 
  Workflow, 
  Users, 
  Compass, 
  ShieldCheck, 
  ExternalLink,
  MessageSquare,
  Bot, 
  Terminal, 
  Layers, 
  Rocket, 
  Presentation
} from 'lucide-react'
import { YoutubeIcon, InstagramIcon, LinkedinIcon } from '../components/icons/SocialIcons'
import { useData } from '../context/DataContext'
import { ProgramCard } from '../components/ui/ProgramCard'
import { ProjectCard } from '../components/ui/ProjectCard'
import { RegistrationModal } from '../components/ui/RegistrationModal'
import { Program } from '../types'
import { BRAND } from '../data/constants'

export const Home: React.FC = () => {
  const { programs, projects } = useData()
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleOpenRegister = (prog: Program) => {
    setSelectedProgram(prog)
    setIsModalOpen(true)
  }

  // 6 Services for "What We Do"
  const services = [
    {
      icon: Globe,
      title: 'Web Solutions',
      description: 'Professional websites and web applications that strengthen your online presence and drive business growth.',
      iconBoxClass: 'bg-blue-950/60 border border-blue-500/40 text-blue-400',
      link: '/projects'
    },
    {
      icon: Smartphone,
      title: 'Mobile Applications',
      description: 'Custom mobile apps for iOS and Android that deliver seamless and engaging user experiences.',
      iconBoxClass: 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-400',
      link: '/projects'
    },
    {
      icon: Code2,
      title: 'Custom Software',
      description: 'Tailored software solutions designed to streamline operations and meet unique business needs.',
      iconBoxClass: 'bg-sky-950/60 border border-sky-500/40 text-sky-400',
      link: '/projects'
    },
    {
      icon: Cpu,
      title: 'AI-Powered Solutions',
      description: 'Intelligent solutions that automate tasks, analyze data, and create new possibilities for businesses.',
      iconBoxClass: 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-400',
      link: '/projects'
    },
    {
      icon: GraduationCap,
      title: 'Learning & Skill Development',
      description: 'Practical learning and industry-oriented training to build future-ready skills and support career growth.',
      iconBoxClass: 'bg-blue-950/60 border border-blue-500/40 text-blue-400',
      link: '/programs'
    },
    {
      icon: TrendingUp,
      title: 'Business Growth',
      description: 'Technology-driven solutions that improve efficiency, solve real-world problems, and accelerate business success.',
      iconBoxClass: 'bg-cyan-950/60 border border-cyan-500/40 text-cyan-400',
      link: '/contact'
    }
  ]

  // Filter featured programs (published)
  const featuredPrograms = programs.filter(p => p.isPublished).slice(0, 4)

  // Filter featured projects
  const featuredProjects = projects.slice(0, 6)

  return (
    <div className="space-y-24 sm:space-y-32 pb-20">
      
      {/* 1. HERO SECTION */}
      <section id="home" className="relative pt-12 sm:pt-20 lg:pt-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Tagline Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-900 border border-slate-700/80 shadow-inner mb-6 sm:mb-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs sm:text-sm font-mono tracking-wider font-semibold text-slate-300">
              {BRAND.pillLabel}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.1] mb-6">
            Build Your Future with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400">
              AI & Technology.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
            {BRAND.heroSubheadline}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
            <Link
              to="/programs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-electric-500 to-blue-600 hover:from-blue-500 hover:to-electric-400 shadow-xl shadow-blue-600/30 hover:shadow-blue-500/40 transition-all duration-300 group"
            >
              <span>Explore Programs</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-base font-medium text-slate-200 bg-navy-900/80 hover:bg-slate-800/80 border border-slate-700/80 hover:border-slate-600 transition-all duration-300 shadow-sm"
            >
              <span>Discover Our Projects</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE DO (OUR SERVICES) */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <span className="text-xs font-mono font-medium tracking-widest text-sky-400 px-4 py-1.5 rounded-full bg-sky-950/40 border border-sky-500/30 inline-block mb-4 shadow-sm">
            OUR SERVICES
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            What We <span className="text-emerald-400">Do</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
            We deliver innovative technology solutions and learning opportunities to help businesses grow and individuals build future-ready skills. From idea to execution, we turn your vision into powerful digital experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {services.map((item, index) => {
            const Icon = item.icon
            return (
              <Link
                key={index}
                to={item.link}
                className="group relative p-7 sm:p-8 rounded-2xl bg-navy-900/60 border border-slate-800 hover:border-slate-700 hover:bg-navy-850/70 transition-all duration-300 flex flex-col justify-between hover:shadow-card-hover hover:-translate-y-1 backdrop-blur-sm"
              >
                <div>
                  <div className={`w-11 h-11 rounded-xl ${item.iconBoxClass} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300 shadow-sm`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-electric-400 transition-colors mb-3 tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/70 flex items-center gap-2 text-xs font-semibold text-slate-300 group-hover:text-electric-400 transition-colors">
                  <span>Explore More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 3. FEATURED PROGRAMS */}
      <section id="programs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs uppercase font-mono tracking-widest text-emerald-400 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20">
              Skill Development
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-4">
              Featured Programs & Workshops
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              Cohort-based learning, practical mentorship, and hands-on capstone builds.
            </p>
          </div>

          <Link
            to="/programs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-electric-400 hover:text-electric-300 transition-colors self-start sm:self-auto"
          >
            <span>View All Programs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {featuredPrograms.map((prog) => (
            <ProgramCard
              key={prog.id}
              program={prog}
              showRegister={false}
            />
          ))}
        </div>
      </section>

      {/* 4. PROJECTS & INNOVATION */}
      <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs uppercase font-mono tracking-widest text-electric-400 px-3 py-1 rounded-md bg-blue-500/10 border border-blue-500/20">
              Build & Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-4">
              Projects & Innovation
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2">
              Practical applications, open-source utilities, and AI pipelines developed by Genoid Tech.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-electric-400 hover:text-electric-300 transition-colors self-start sm:self-auto"
          >
            <span>Explore All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredProjects.map((proj) => (
            <ProjectCard key={proj.id} project={proj} />
          ))}
        </div>
      </section>

      {/* 5. WHY GENOID TECH? (Learning Philosophy) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-b from-navy-900/90 to-navy-950/90 border border-slate-800/90 p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 blur-[100px] pointer-events-none" />

          <div className="max-w-3xl mb-12">
            <span className="text-xs uppercase font-mono tracking-widest text-emerald-400 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20">
              Our Educational Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-4 mb-4">
              Why Genoid Tech?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We reject shallow tutorials and passive video lectures. We focus on real engineering rigor, clean programming principles, and building tools people actually use.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="p-6 rounded-2xl bg-navy-950/60 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-4">
                <Code className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Practical, Project-Oriented Learning</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Every concept is taught alongside working code. You learn by building production-ready apps and software utilities.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-navy-950/60 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Emerging AI Technologies</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Stay at the forefront with modern LLM workflows, autonomous agents, vector embeddings, and RAG architectures.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-navy-950/60 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                <Terminal className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Programming Fundamentals</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Syntax fades, fundamentals endure. We ensure you master data structures, OOP, clean design, and modular logic.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-navy-950/60 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-4">
                <Workflow className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Real-World Application Development</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Connect backends, frontends, and cloud databases. Deploy working URLs that recruiters and clients can test live.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-navy-950/60 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Community & Technical Exploration</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Learn alongside other builders. Share questions, collaborate on open-source code, and grow together.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-navy-950/60 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Verifiable Credentials</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Earn authentic, digitally verified certificates with verifiable IDs directly accessible on our verification portal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. COMMUNITY SECTION */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-mono tracking-widest text-electric-400 px-3 py-1 rounded-md bg-blue-500/10 border border-blue-500/20">
            Join Our Network
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-4 mb-4">
            Learn Together. Build Together.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Follow Genoid Tech for daily tech content, programming tutorials, AI updates, code snippets, and learning opportunities across our official platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* YouTube */}
          <a
            href={BRAND.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl bg-navy-900/60 border border-slate-800 hover:border-red-500/50 hover:bg-navy-850/70 transition-all flex flex-col items-center text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mb-4 group-hover:scale-110 transition-transform">
              <YoutubeIcon className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-red-400 transition-colors">
              YouTube Channel
            </h3>
            <p className="text-xs text-slate-400 mt-2 mb-4">
              Watch step-by-step programming tutorials, AI tool walkthroughs, and project builds.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-mono text-red-400 mt-auto">
              <span>@genoidtech</span>
              <ExternalLink className="w-3 h-3" />
            </span>
          </a>

          {/* WhatsApp Channel */}
          <a
            href={BRAND.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl bg-navy-900/60 border border-slate-800 hover:border-emerald-500/50 hover:bg-navy-850/70 transition-all flex flex-col items-center text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
              WhatsApp Channel
            </h3>
            <p className="text-xs text-slate-400 mt-2 mb-4">
              Get instant alerts for upcoming workshops, free resources, and cohort announcements.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 mt-auto">
              <span>Join Channel</span>
              <ExternalLink className="w-3 h-3" />
            </span>
          </a>

          {/* Instagram */}
          <a
            href={BRAND.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl bg-navy-900/60 border border-slate-800 hover:border-pink-500/50 hover:bg-navy-850/70 transition-all flex flex-col items-center text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 mb-4 group-hover:scale-110 transition-transform">
              <InstagramIcon className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-pink-400 transition-colors">
              Instagram
            </h3>
            <p className="text-xs text-slate-400 mt-2 mb-4">
              Daily tech tips, developer carousels, coding bite-sized lessons, and brand updates.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-mono text-pink-400 mt-auto">
              <span>@genoidtechofficial</span>
              <ExternalLink className="w-3 h-3" />
            </span>
          </a>

          {/* LinkedIn */}
          <a
            href={BRAND.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl bg-navy-900/60 border border-slate-800 hover:border-blue-500/50 hover:bg-navy-850/70 transition-all flex flex-col items-center text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform">
              <LinkedinIcon className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">
              LinkedIn
            </h3>
            <p className="text-xs text-slate-400 mt-2 mb-4">
              Connect with our professional network, career discussions, and technology insights.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-mono text-blue-400 mt-auto">
              <span>Genoid Tech</span>
              <ExternalLink className="w-3 h-3" />
            </span>
          </a>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-blue-900/40 via-navy-900 to-indigo-900/40 border border-blue-500/30 p-8 sm:p-14 text-center overflow-hidden shadow-2xl">
          <div className="max-w-2xl mx-auto relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Your Next Big Idea Starts Here.
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
              Start learning, experiment with new technologies, and turn your ideas into real projects.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/programs"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 hover:to-electric-400 shadow-lg shadow-blue-600/30 transition-all active:scale-95"
              >
                <span>Explore Programs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={BRAND.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-medium text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 transition-colors"
              >
                <span>Join Our Community</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Modal */}
      <RegistrationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        program={selectedProgram}
      />
    </div>
  )
}
