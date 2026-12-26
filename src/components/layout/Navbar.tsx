import React, { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRight, ShieldCheck, Sparkles, User, LogOut, ChevronDown, BookOpen } from 'lucide-react'
import { BrandLogo } from '../BrandLogo'
import { useAuth } from '../../context/AuthContext'

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('home')
  const location = useLocation()
  const { user, isAdmin, logout } = useAuth()

  const navLinks = [
    { name: 'Home', path: '/', sectionId: 'home' },
    { name: 'Programs', path: '/programs', sectionId: 'programs' },
    { name: 'About', path: '/about', sectionId: 'about' },
    { name: 'Projects', path: '/projects', sectionId: 'projects' },
    { name: 'Resources', path: '/resources' },
    { name: 'Verify', path: '/verify', icon: ShieldCheck },
    { name: 'Contact', path: '/contact', sectionId: 'contact' },
  ]

  // Track scroll position to update header styling & active section on Home page
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)

      // Only perform section-based scrollspy on the homepage
      if (location.pathname !== '/') {
        return
      }

      // If user reached the very bottom of the page, activate Contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        setActiveSection('contact')
        return
      }

      // Detection threshold: offset for fixed header
      const scrollPosition = window.scrollY + 220

      const sections = [
        { id: 'contact', el: document.getElementById('contact') },
        { id: 'projects', el: document.getElementById('projects') },
        { id: 'about', el: document.getElementById('about') },
        { id: 'programs', el: document.getElementById('programs') },
        { id: 'home', el: document.getElementById('home') },
      ]

      for (const section of sections) {
        if (section.el) {
          const top = section.el.offsetTop
          if (scrollPosition >= top) {
            setActiveSection(section.id)
            return
          }
        }
      }

      setActiveSection('home')
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  // Handle direct hash navigation if visiting e.g. /#programs
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const id = location.hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' })
          setActiveSection(id)
        }, 150)
      }
    }
  }, [location])

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  // Helper to determine active state (scrollspy on '/' or route on other pages)
  const isItemActive = (item: typeof navLinks[0]) => {
    if (location.pathname === '/') {
      if (item.sectionId) {
        return activeSection === item.sectionId
      }
      return false
    }
    return location.pathname === item.path
  }

  // Smooth scroll to section when clicked on homepage
  const handleNavClick = (e: React.MouseEvent, item: typeof navLinks[0]) => {
    if (location.pathname === '/' && item.sectionId) {
      e.preventDefault()
      if (item.sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        setActiveSection('home')
      } else {
        const el = document.getElementById(item.sectionId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
          setActiveSection(item.sectionId)
        }
      }
      setIsOpen(false)
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm shadow-slate-900/5 py-3'
          : 'bg-white/70 backdrop-blur-sm border-b border-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo with smooth scroll to top on Home */}
          <BrandLogo 
            size="md" 
            showTagline={false}
            onClick={(e) => {
              if (location.pathname === '/') {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
                setActiveSection('home')
              }
            }}
          />

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1.5">
            {navLinks.map((item) => {
              const active = isItemActive(item)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`whitespace-nowrap px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                    active
                      ? 'text-blue-700 bg-blue-50 border border-blue-200 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
                  }`}
                >
                  {item.icon && <item.icon className="w-3.5 h-3.5 text-emerald-700" />}
                  {item.name}
                </Link>
              )
            })}

            {isAdmin && (
              <Link
                to="/admin"
                className="whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors ml-1"
              >
                Admin Area
              </Link>
            )}
          </nav>

          {/* Action Buttons: Sign In / User Dropdown & Explore Programs */}
          <div className="hidden xl:flex items-center gap-3">
            {user ? (
              <div className="relative group">
                <button
                  type="button"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50/90 hover:bg-slate-100 border border-slate-300 text-xs font-medium text-slate-800 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center text-white text-[11px] font-bold">
                    {user.fullName ? user.fullName[0].toUpperCase() : user.email[0].toUpperCase()}
                  </div>
                  <span className="max-w-[110px] truncate">{user.fullName || user.email.split('@')[0]}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 group-hover:rotate-180 transition-transform duration-200" />
                </button>

                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-1 w-56 rounded-2xl bg-white/95 border border-slate-300 shadow-lg shadow-slate-900/5 p-2 hidden group-hover:block animate-in fade-in duration-150 z-50 backdrop-blur-xl">
                  <div className="px-3 py-2 border-b border-slate-200 mb-1">
                    <p className="text-xs font-semibold text-slate-900 truncate">{user.fullName || 'Student'}</p>
                    <p className="text-[11px] font-mono text-slate-500 truncate">{user.email}</p>
                  </div>
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-slate-800 hover:text-slate-900 hover:bg-slate-100/80 transition-colors font-medium"
                  >
                    <User className="w-4 h-4 text-blue-600" />
                    <span>My Profile</span>
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-emerald-700 hover:bg-emerald-50 transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>Admin Dashboard</span>
                    </Link>
                  )}
                  <Link
                    to="/programs"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Browse Programs</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => logout()}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-red-600 hover:bg-red-50 transition-colors text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/signin"
                className="whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100/60 border border-slate-300 transition-colors"
              >
                Sign In
              </Link>
            )}

            <Link
              to="/programs"
              className="whitespace-nowrap group relative inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-medium text-sm text-white bg-gradient-to-r from-blue-600 to-electric-500 hover:from-blue-500 hover:to-electric-400 shadow-md shadow-blue-600/20 hover:shadow-blue-500/30 transition-all duration-300 active:scale-95"
            >
              <span>Explore Programs</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden items-center gap-2">
            {!user && (
              <Link
                to="/signin"
                className="text-xs px-2.5 py-1.5 rounded-lg font-medium text-slate-600 hover:text-slate-900 bg-slate-100 border border-slate-300"
              >
                Sign In
              </Link>
            )}
            <Link
              to="/programs"
              className="text-xs px-3 py-1.5 rounded-lg font-medium text-white bg-electric-600/80 hover:bg-electric-500"
            >
              Programs
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 focus:outline-none focus:ring-2 focus:ring-electric-500"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="xl:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-4 pt-3 pb-6 animate-in slide-in-from-top-2 duration-200 shadow-lg shadow-slate-900/5">
          <nav className="flex flex-col gap-1.5">
            {navLinks.map((item) => {
              const active = isItemActive(item)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`px-4 py-2.5 rounded-lg text-base font-medium transition-colors flex items-center justify-between ${
                    active
                      ? 'text-slate-900 bg-slate-100/90 border border-blue-300 shadow-sm shadow-blue-500/25 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {item.icon && <item.icon className="w-4 h-4 text-emerald-700" />}
                    {item.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </Link>
              )
            })}

            {isAdmin && (
              <Link
                to="/admin"
                className="px-4 py-2.5 rounded-lg text-sm font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 mt-1 flex items-center justify-between"
              >
                <span>Admin Management Area</span>
                <Sparkles className="w-4 h-4" />
              </Link>
            )}

            {/* User Profile or Sign In / Sign Up */}
            <div className="pt-3 pb-2 border-t border-slate-200 flex flex-col gap-2">
              {user ? (
                <>
                  <Link
                    to="/profile"
                    onClick={() => setIsOpen(false)}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 flex items-center justify-between transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {user.fullName ? user.fullName[0].toUpperCase() : user.email[0].toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 truncate">{user.fullName || 'Student'}</p>
                        <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-blue-600 flex items-center gap-1">
                      <span>My Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout()
                      setIsOpen(false)
                    }}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-50 border border-red-200 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/signin"
                    onClick={() => setIsOpen(false)}
                    className="py-2.5 text-center rounded-xl text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setIsOpen(false)}
                    className="py-2.5 text-center rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            <div className="pt-1 mt-1">
              <Link
                to="/programs"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-blue-600 to-electric-500 shadow-lg shadow-blue-600/30"
              >
                <span>Explore All Programs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
