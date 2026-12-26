import React from 'react'
import { Link } from 'react-router-dom'
import { 
  MessageSquare, 
  ShieldCheck, 
  Lock, 
  ArrowUpRight
} from 'lucide-react'
import { YoutubeIcon, InstagramIcon, LinkedinIcon } from '../icons/SocialIcons'
import { BrandLogo } from '../BrandLogo'
import { BRAND } from '../../data/constants'

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-slate-50 border-t border-slate-200 pt-16 pb-12 overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-t from-blue-600/5 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-200">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo size="lg" showTagline={true} />
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm pt-2">
              Empowering learners, developers, and tech enthusiasts to build practical skills in Artificial Intelligence, Python Programming, and Full-Stack Development through real-world applications.
            </p>
            
            {/* Social Channels */}
            <div className="pt-2">
              <span className="text-xs uppercase tracking-wider text-slate-500 font-mono block mb-3">
                Official Channels
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={BRAND.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 hover:border-red-500/50 hover:bg-red-500/10 text-slate-500 hover:text-red-600 flex items-center justify-center transition-colors"
                  aria-label="Genoid Tech on YouTube"
                >
                  <YoutubeIcon className="w-5 h-5" />
                </a>

                <a
                  href={BRAND.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 hover:border-pink-500/50 hover:bg-pink-500/10 text-slate-500 hover:text-pink-400 flex items-center justify-center transition-colors"
                  aria-label="Genoid Tech on Instagram"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>

                <a
                  href={BRAND.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 hover:bg-blue-500/10 text-slate-500 hover:text-blue-600 flex items-center justify-center transition-colors"
                  aria-label="Genoid Tech on LinkedIn"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>

                <a
                  href={BRAND.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500/50 hover:bg-emerald-500/10 text-slate-500 hover:text-emerald-700 flex items-center justify-center transition-colors"
                  aria-label="Genoid Tech WhatsApp Channel"
                >
                  <MessageSquare className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-slate-900 text-sm font-semibold tracking-wider uppercase font-mono mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-500 hover:text-slate-900 transition-colors">
                  About Genoid Tech
                </Link>
              </li>
              <li>
                <Link to="/programs" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Programs & Workshops
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Projects & Innovation
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Resources & Tech Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-500 hover:text-slate-900 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Topics */}
          <div>
            <h4 className="text-slate-900 text-sm font-semibold tracking-wider uppercase font-mono mb-4">
              Core Tracks
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-500">
              <li className="hover:text-slate-800 transition-colors flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                Artificial Intelligence
              </li>
              <li className="hover:text-slate-800 transition-colors flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                Python Programming
              </li>
              <li className="hover:text-slate-800 transition-colors flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                AI Automation & Agents
              </li>
              <li className="hover:text-slate-800 transition-colors flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                Full-Stack Development
              </li>
              <li className="hover:text-slate-800 transition-colors flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                Practical Tech Projects
              </li>
            </ul>
          </div>

          {/* Verification & Trust */}
          <div>
            <h4 className="text-slate-900 text-sm font-semibold tracking-wider uppercase font-mono mb-4">
              Trust & Verification
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Employers and institutions can verify authentic certificates issued by Genoid Tech via our credential portal.
            </p>
            <Link
              to="/verify"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 hover:border-emerald-200 transition-all group"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Verify a Certificate</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-emerald-700/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center gap-2.5 text-xs">
              <Link
                to="/signin"
                className="text-slate-500 hover:text-slate-900 transition-colors"
              >
                Sign In
              </Link>
              <span className="text-slate-600">•</span>
              <Link
                to="/signup"
                className="text-slate-500 hover:text-slate-900 transition-colors"
              >
                Sign Up
              </Link>
              <span className="text-slate-600">•</span>
              <Link
                to="/admin/login"
                className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-600 transition-colors"
              >
                <Lock className="w-3 h-3" />
                <span>Admin</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Genoid Tech. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Learn. Build. Automate. Grow.</span>
            <span className="hidden md:inline text-slate-600">•</span>
            <span className="text-slate-500">Sample program offerings are clearly marked for curriculum planning.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
