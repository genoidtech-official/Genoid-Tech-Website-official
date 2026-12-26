/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060911',
          900: '#0A0E1A',
          850: '#0D1322',
          800: '#121B2F',
          700: '#1B2744',
          600: '#26375E',
        },
        electric: {
          400: '#2563EB',
          500: '#0066FF',
          600: '#0052CC',
          glow: 'rgba(0, 102, 255, 0.14)',
        },
        emerald: {
          400: '#059669',
          500: '#10B981',
          600: '#047857',
          glow: 'rgba(16, 185, 129, 0.14)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'radial-gradient(circle at 50% 0%, rgba(0, 102, 255, 0.08) 0%, rgba(255, 255, 255, 0) 70%)',
      },
      boxShadow: {
        'glow-blue': '0 10px 30px -10px rgba(0, 102, 255, 0.22)',
        'glow-emerald': '0 10px 30px -10px rgba(16, 185, 129, 0.22)',
        'card-hover': '0 14px 36px -12px rgba(15, 23, 42, 0.12)',
        'card-soft': '0 1px 3px rgba(15, 23, 42, 0.04), 0 6px 20px -8px rgba(15, 23, 42, 0.06)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
