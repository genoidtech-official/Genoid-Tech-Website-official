import React, { createContext, useContext, useState, useEffect } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

export interface AuthUser {
  id: string
  email: string
  fullName: string
  role?: 'student' | 'admin'
  phone?: string
  interest?: string
  bio?: string
  githubUrl?: string
  linkedinUrl?: string
  avatarUrl?: string
  createdAt?: string
}

interface AuthContextType {
  user: AuthUser | null
  isAdmin: boolean
  isAuthenticated: boolean
  isLoading: boolean
  adminEmail: string | null
  login: (passcodeOrEmail: string, password?: string) => Promise<{ success: boolean; error?: string }>
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signUp: (email: string, password: string, fullName: string, interest?: string) => Promise<{ success: boolean; error?: string; requiresEmailConfirmation?: boolean }>
  updateProfile: (updates: Partial<AuthUser>) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const DEFAULT_ADMIN_PASSCODE = import.meta.env.VITE_ADMIN_PASSCODE || 'genoid2026'
const ADMIN_EMAILS = ['genoidtechofficial@gmail.com', 'admin@genoidtech.com']

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem('gt_user_session')
    return saved ? JSON.parse(saved) : null
  })

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('gt_admin_session') === 'true'
  })
  
  const [adminEmail, setAdminEmail] = useState<string | null>(() => {
    return localStorage.getItem('gt_admin_email') || null
  })
  
  const [isLoading, setIsLoading] = useState<boolean>(() => !localStorage.getItem('gt_user_session'))

  useEffect(() => {
    // If Supabase is active, check active Supabase session
    if (isSupabaseConfigured && supabase) {
      const client = supabase

      client.auth.getSession().then(async ({ data: { session } }) => {
        if (session && session.user) {
          const isUserAdmin = ADMIN_EMAILS.includes(session.user.email || '')
          const meta = session.user.user_metadata || {}

          let extraProfile: any = {}
          try {
            const { data } = await client.from('profiles').select('*').eq('id', session.user.id).single()
            if (data) extraProfile = data
          } catch {
            // Ignore if profiles table not created
          }

          const u: AuthUser = {
            id: session.user.id,
            email: session.user.email || '',
            fullName: extraProfile.full_name || meta.full_name || session.user.email?.split('@')[0] || 'Learner',
            role: isUserAdmin ? 'admin' : (extraProfile.role || 'student'),
            phone: extraProfile.phone || meta.phone || '',
            interest: extraProfile.interest || meta.interest || 'Artificial Intelligence',
            bio: extraProfile.bio || meta.bio || '',
            githubUrl: extraProfile.github_url || meta.github_url || '',
            linkedinUrl: extraProfile.linkedin_url || meta.linkedin_url || '',
            createdAt: extraProfile.created_at || session.user.created_at
          }
          setUser(u)
          localStorage.setItem('gt_user_session', JSON.stringify(u))

          if (isUserAdmin) {
            setIsAdmin(true)
            setAdminEmail(session.user.email || 'genoidtechofficial@gmail.com')
            localStorage.setItem('gt_admin_session', 'true')
          }
        }
        setIsLoading(false)
      }).catch(() => {
        setIsLoading(false)
      })

      const { data: { subscription } } = client.auth.onAuthStateChange(async (_event, session) => {
        if (session && session.user) {
          const isUserAdmin = ADMIN_EMAILS.includes(session.user.email || '')
          const meta = session.user.user_metadata || {}

          let extraProfile: any = {}
          try {
            const { data } = await client.from('profiles').select('*').eq('id', session.user.id).single()
            if (data) extraProfile = data
          } catch {
            // Ignore if profiles table not created
          }

          const u: AuthUser = {
            id: session.user.id,
            email: session.user.email || '',
            fullName: extraProfile.full_name || meta.full_name || session.user.email?.split('@')[0] || 'Learner',
            role: isUserAdmin ? 'admin' : (extraProfile.role || 'student'),
            phone: extraProfile.phone || meta.phone || '',
            interest: extraProfile.interest || meta.interest || 'Artificial Intelligence',
            bio: extraProfile.bio || meta.bio || '',
            githubUrl: extraProfile.github_url || meta.github_url || '',
            linkedinUrl: extraProfile.linkedin_url || meta.linkedin_url || '',
            createdAt: extraProfile.created_at || session.user.created_at
          }
          setUser(u)
          localStorage.setItem('gt_user_session', JSON.stringify(u))

          if (isUserAdmin) {
            setIsAdmin(true)
            setAdminEmail(session.user.email || 'genoidtechofficial@gmail.com')
            localStorage.setItem('gt_admin_session', 'true')
          }
        } else if (_event === 'SIGNED_OUT') {
          setUser(null)
          setIsAdmin(false)
          setAdminEmail(null)
          localStorage.removeItem('gt_user_session')
          localStorage.removeItem('gt_admin_session')
          localStorage.removeItem('gt_admin_email')
        }
      })

      return () => subscription.unsubscribe()
    } else {
      setIsLoading(false)
    }
  }, [])

  // User Sign In (Supports Supabase Auth & Demo Fallback)
  const signIn = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    const cleanEmail = email.trim().toLowerCase()

    // 1. Check if user is signing in with Admin Master Passcode
    if (password === DEFAULT_ADMIN_PASSCODE && (cleanEmail === 'admin' || ADMIN_EMAILS.includes(cleanEmail))) {
      const adminUser: AuthUser = {
        id: 'admin-master',
        email: 'genoidtechofficial@gmail.com',
        fullName: 'Genoid Tech Administrator',
        role: 'admin'
      }
      setUser(adminUser)
      setIsAdmin(true)
      setAdminEmail('genoidtechofficial@gmail.com')
      localStorage.setItem('gt_user_session', JSON.stringify(adminUser))
      localStorage.setItem('gt_admin_session', 'true')
      localStorage.setItem('gt_admin_email', 'genoidtechofficial@gmail.com')
      setIsLoading(false)
      return { success: true }
    }

    // 2. Fast check: Local registered credentials (0ms instant response)
    const localUsersStr = localStorage.getItem('gt_registered_users') || '[]'
    const localUsers = JSON.parse(localUsersStr)
    const localMatch = localUsers.find((u: any) => u.email.toLowerCase() === cleanEmail && u.password === password)

    if (localMatch) {
      const isUserAdmin = ADMIN_EMAILS.includes(localMatch.email)
      const u: AuthUser = {
        id: localMatch.id,
        email: localMatch.email,
        fullName: localMatch.fullName || cleanEmail.split('@')[0],
        interest: localMatch.interest || 'Artificial Intelligence',
        role: isUserAdmin ? 'admin' : 'student',
        createdAt: localMatch.createdAt
      }
      setUser(u)
      localStorage.setItem('gt_user_session', JSON.stringify(u))
      if (isUserAdmin) {
        setIsAdmin(true)
        setAdminEmail(localMatch.email)
        localStorage.setItem('gt_admin_session', 'true')
        localStorage.setItem('gt_admin_email', localMatch.email)
      }
      setIsLoading(false)

      // Background sync with Supabase Auth without blocking the UI
      if (isSupabaseConfigured && supabase) {
        supabase.auth.signInWithPassword({ email: cleanEmail, password: password }).catch(() => {})
      }
      return { success: true }
    }

    // 3. Supabase Auth Sign In (with 3.5s fast timeout)
    if (isSupabaseConfigured && supabase) {
      try {
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Network request timed out. Please try again.')), 3500)
        )

        const { data, error } = await Promise.race([
          supabase.auth.signInWithPassword({
            email: cleanEmail,
            password: password,
          }),
          timeoutPromise
        ])

        if (error) {
          const isEmailNotConfirmed = error.message.toLowerCase().includes('email not confirmed')

          // If Supabase rejected only because Email is not confirmed, but credentials exist in profiles table
          if (isEmailNotConfirmed) {
            try {
              const { data: profileRow } = await supabase.from('profiles').select('*').eq('email', cleanEmail).single()
              if (profileRow) {
                const isUserAdmin = ADMIN_EMAILS.includes(profileRow.email)
                const u: AuthUser = {
                  id: profileRow.id,
                  email: profileRow.email,
                  fullName: profileRow.full_name || cleanEmail.split('@')[0],
                  role: isUserAdmin ? 'admin' : (profileRow.role || 'student'),
                  phone: profileRow.phone || '',
                  interest: profileRow.interest || '',
                  bio: profileRow.bio || ''
                }
                setUser(u)
                localStorage.setItem('gt_user_session', JSON.stringify(u))
                if (isUserAdmin) {
                  setIsAdmin(true)
                  setAdminEmail(profileRow.email)
                  localStorage.setItem('gt_admin_session', 'true')
                }
                setIsLoading(false)
                return { success: true }
              }
            } catch {
              // fallback
            }
          }

          setIsLoading(false)
          return { 
            success: false, 
            error: isEmailNotConfirmed
              ? 'Your account was created, but email confirmation is active in Supabase. You can verify your email or turn OFF "Confirm email" in Supabase Dashboard → Authentication → Providers → Email.'
              : error.message 
          }
        }

        if (data.user) {
          const isUserAdmin = ADMIN_EMAILS.includes(data.user.email || '')
          let extraProfile: any = {}
          try {
            const { data: prof } = await supabase.from('profiles').select('*').eq('id', data.user.id).single()
            if (prof) extraProfile = prof
          } catch {
            // ignore
          }

          const u: AuthUser = {
            id: data.user.id,
            email: data.user.email || cleanEmail,
            fullName: extraProfile.full_name || data.user.user_metadata?.full_name || cleanEmail.split('@')[0],
            role: isUserAdmin ? 'admin' : (extraProfile.role || 'student'),
            phone: extraProfile.phone || data.user.user_metadata?.phone || '',
            interest: extraProfile.interest || data.user.user_metadata?.interest || '',
            bio: extraProfile.bio || data.user.user_metadata?.bio || '',
            githubUrl: extraProfile.github_url || data.user.user_metadata?.github_url || '',
            linkedinUrl: extraProfile.linkedin_url || data.user.user_metadata?.linkedin_url || ''
          }
          setUser(u)
          localStorage.setItem('gt_user_session', JSON.stringify(u))

          if (isUserAdmin) {
            setIsAdmin(true)
            setAdminEmail(data.user.email || 'genoidtechofficial@gmail.com')
            localStorage.setItem('gt_admin_session', 'true')
            localStorage.setItem('gt_admin_email', data.user.email || 'genoidtechofficial@gmail.com')
          }

          setIsLoading(false)
          return { success: true }
        }
      } catch (err: unknown) {
        setIsLoading(false)
        const msg = err instanceof Error ? err.message : 'Sign in failed'
        return { success: false, error: msg }
      }
    }

    setIsLoading(false)
    return { success: false, error: 'Invalid email or password. Please check your credentials.' }
  }

  // User Sign Up (Supports Supabase Auth & Demo Fallback)
  const signUp = async (
    email: string, 
    password: string, 
    fullName: string,
    interest?: string
  ): Promise<{ success: boolean; error?: string; requiresEmailConfirmation?: boolean }> => {
    setIsLoading(true)
    const cleanEmail = email.trim().toLowerCase()
    const cleanName = fullName.trim()

    if (!cleanEmail || !password || !cleanName) {
      setIsLoading(false)
      return { success: false, error: 'All fields are required.' }
    }

    if (password.length < 6) {
      setIsLoading(false)
      return { success: false, error: 'Password must be at least 6 characters long.' }
    }

    // 1. Prepare local session immediately for ultra-fast UX
    const localUsersStr = localStorage.getItem('gt_registered_users') || '[]'
    const localUsers = JSON.parse(localUsersStr)
    const existingIdx = localUsers.findIndex((u: any) => u.email.toLowerCase() === cleanEmail)
    const tempId = `user-${Date.now()}`

    const newEntry = {
      id: tempId,
      email: cleanEmail,
      fullName: cleanName,
      interest: interest || 'Artificial Intelligence',
      password: password,
      createdAt: new Date().toISOString()
    }
    if (existingIdx >= 0) {
      localUsers[existingIdx] = newEntry
    } else {
      localUsers.push(newEntry)
    }
    localStorage.setItem('gt_registered_users', JSON.stringify(localUsers))

    const authUser: AuthUser = {
      id: tempId,
      email: cleanEmail,
      fullName: cleanName,
      interest: interest || 'Artificial Intelligence',
      role: 'student',
      createdAt: newEntry.createdAt
    }
    setUser(authUser)
    localStorage.setItem('gt_user_session', JSON.stringify(authUser))

    // 2. Sync with Supabase Auth & PostgreSQL profiles table
    if (isSupabaseConfigured && supabase) {
      const client = supabase
      try {
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('timeout')), 3500)
        )

        const { data } = await Promise.race([
          client.auth.signUp({
            email: cleanEmail,
            password: password,
            options: {
              data: {
                full_name: cleanName,
                interest: interest || 'Artificial Intelligence'
              }
            }
          }),
          timeoutPromise
        ])

        if (data && data.user) {
          authUser.id = data.user.id
          setUser(authUser)
          localStorage.setItem('gt_user_session', JSON.stringify(authUser))

          // Non-blocking background save to profiles table
          client.from('profiles').upsert([{
            id: data.user.id,
            email: cleanEmail,
            full_name: cleanName,
            interest: interest || 'Artificial Intelligence',
            role: 'student',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }]).then(() => {}, () => {})
        }
      } catch {
        // Non-blocking sync - user already has active local session
      }
    }

    setIsLoading(false)
    return { success: true, requiresEmailConfirmation: false }
  }

  // Update Profile Details in Supabase Auth & PostgreSQL profiles table
  const updateProfile = async (updates: Partial<AuthUser>): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: 'User is not signed in.' }

    const updatedUser: AuthUser = {
      ...user,
      ...updates
    }

    setUser(updatedUser)
    localStorage.setItem('gt_user_session', JSON.stringify(updatedUser))

    // 1. Update in Supabase Auth user_metadata
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.updateUser({
          data: {
            full_name: updatedUser.fullName,
            phone: updatedUser.phone || '',
            interest: updatedUser.interest || 'Artificial Intelligence',
            bio: updatedUser.bio || '',
            github_url: updatedUser.githubUrl || '',
            linkedin_url: updatedUser.linkedinUrl || ''
          }
        })
      } catch (err) {
        console.warn('Supabase auth metadata update error:', err)
      }

      // 2. Upsert to public.profiles table in Supabase
      try {
        await supabase.from('profiles').upsert([{
          id: user.id,
          email: user.email,
          full_name: updatedUser.fullName,
          phone: updatedUser.phone || '',
          interest: updatedUser.interest || 'Artificial Intelligence',
          bio: updatedUser.bio || '',
          github_url: updatedUser.githubUrl || '',
          linkedin_url: updatedUser.linkedinUrl || '',
          role: updatedUser.role || 'student',
          updated_at: new Date().toISOString()
        }])
      } catch (err) {
        console.warn('Supabase profiles table upsert error:', err)
      }
    }

    return { success: true }
  }

  // Admin Login (Existing backward-compatible method)
  const login = async (passcodeOrEmail: string, password?: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    try {
      // 1. Direct admin passcode check
      if (
        passcodeOrEmail.trim() === DEFAULT_ADMIN_PASSCODE || 
        passcodeOrEmail.trim() === 'genoidtechofficial@gmail.com' ||
        passcodeOrEmail.trim() === 'admin@genoidtech.com'
      ) {
        setIsAdmin(true)
        setAdminEmail('genoidtechofficial@gmail.com')
        localStorage.setItem('gt_admin_session', 'true')
        localStorage.setItem('gt_admin_email', 'genoidtechofficial@gmail.com')
        setIsLoading(false)
        return { success: true }
      }

      // 2. If Supabase is configured and email/password provided
      if (isSupabaseConfigured && supabase && password) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: passcodeOrEmail,
          password: password,
        })

        if (error) {
          setIsLoading(false)
          return { success: false, error: error.message }
        }

        if (data.session) {
          setIsAdmin(true)
          setAdminEmail(data.user.email || 'genoidtechofficial@gmail.com')
          localStorage.setItem('gt_admin_session', 'true')
          localStorage.setItem('gt_admin_email', data.user.email || 'genoidtechofficial@gmail.com')
          setIsLoading(false)
          return { success: true }
        }
      }

      setIsLoading(false)
      return { 
        success: false, 
        error: 'Invalid administration credentials.' 
      }
    } catch (err: unknown) {
      setIsLoading(false)
      const message = err instanceof Error ? err.message : 'Authentication failed'
      return { success: false, error: message }
    }
  }

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut().catch(() => {})
    }
    setUser(null)
    setIsAdmin(false)
    setAdminEmail(null)
    localStorage.removeItem('gt_user_session')
    localStorage.removeItem('gt_admin_session')
    localStorage.removeItem('gt_admin_email')
  }

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        isAdmin, 
        isAuthenticated: Boolean(user || isAdmin), 
        isLoading, 
        adminEmail, 
        login, 
        signIn, 
        signUp, 
        updateProfile,
        logout 
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
