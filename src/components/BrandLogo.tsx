import React from 'react'
import { Link } from 'react-router-dom'
import logoImg from '../assets/logo.png'

interface BrandLogoProps {
  className?: string
  showTagline?: boolean
  showWordmark?: boolean
  size?: 'sm' | 'md' | 'lg'
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ 
  className = '', 
  showTagline = false,
  showWordmark = true,
  size = 'md',
  onClick
}) => {
  const sizeClasses = {
    sm: {
      img: 'w-8 h-8',
      text: 'text-lg',
      tagline: 'text-[9px]'
    },
    md: {
      img: 'w-10 h-10',
      text: 'text-xl',
      tagline: 'text-[10px]'
    },
    lg: {
      img: 'w-12 h-12 sm:w-14 sm:h-14',
      text: 'text-2xl sm:text-3xl',
      tagline: 'text-xs'
    }
  }

  const current = sizeClasses[size]

  return (
    <Link 
      to="/" 
      onClick={onClick} 
      className={`group inline-flex items-center gap-3 focus:outline-none ${className}`}
    >
      {/* Official Genoid Tech Logo Badge */}
      <div className="relative flex-shrink-0">
        <img
          src={logoImg}
          alt="Genoid Tech Logo"
          className={`${current.img} rounded-full object-contain ring-1 ring-white/10 group-hover:ring-blue-400/50 group-hover:scale-105 transition-all duration-300 shadow-md shadow-blue-500/10`}
        />
      </div>

      {/* Text-based Genoid Tech brand wordmark */}
      {showWordmark && (
        <div className="flex flex-col">
          <div className={`font-bold tracking-tight text-white flex items-center gap-1.5 ${current.text}`}>
            <span>GENOID</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-400 to-blue-500">
              TECH
            </span>
          </div>
          {showTagline && (
            <span className={`uppercase font-mono tracking-widest text-slate-400 -mt-0.5 group-hover:text-slate-300 transition-colors ${current.tagline}`}>
              Learn • Build • Grow
            </span>
          )}
        </div>
      )}
    </Link>
  )
}
