import React from 'react'
import { Code2, Cpu, BarChart3 } from 'lucide-react'
import { Project } from '../../types'
import { ProjectBanner } from './ProjectBanner'

interface ProjectCardProps {
  project: Project
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative rounded-2xl bg-navy-900/60 border border-slate-800 hover:border-slate-700 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 flex flex-col justify-between overflow-hidden backdrop-blur-sm">
      {/* Top ambient highlight line */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-electric-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div>
        {/* Project Image / Custom Graphic Banner */}
        <div className="relative w-full overflow-hidden">
          <ProjectBanner
            bannerType={project.bannerType}
            title={project.title}
            imageUrl={project.imageUrl}
          />
          
          {/* Top-Left Category Badge matching existing template */}
          <div className="absolute top-3 left-3 z-20">
            {project.category === 'AI Tools' && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-emerald-950/60 backdrop-blur-md text-emerald-400 border border-emerald-800/40 shadow-sm">
                <Cpu className="w-3.5 h-3.5" />
                AI Tools
              </span>
            )}
            {project.category === 'Full-Stack Web' && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-blue-950/60 backdrop-blur-md text-blue-400 border border-blue-800/40 shadow-sm">
                <Code2 className="w-3.5 h-3.5" />
                Full-Stack Web
              </span>
            )}
            {project.category === 'Machine Learning' && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-blue-950/60 backdrop-blur-md text-electric-400 border border-blue-800/40 shadow-sm">
                <Cpu className="w-3.5 h-3.5" />
                Machine Learning
              </span>
            )}
            {project.category === 'Data Analytics' && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-cyan-950/60 backdrop-blur-md text-cyan-400 border border-cyan-800/40 shadow-sm">
                <BarChart3 className="w-3.5 h-3.5" />
                Data Analytics
              </span>
            )}
            {!['AI Tools', 'Full-Stack Web', 'Machine Learning', 'Data Analytics'].includes(project.category) && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-slate-900/90 backdrop-blur-md text-slate-300 border border-slate-700/60 shadow-sm">
                {project.category}
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-electric-400 transition-colors mb-2.5 tracking-tight">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Highlights / Features list */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="mb-5 space-y-1.5">
              {project.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
