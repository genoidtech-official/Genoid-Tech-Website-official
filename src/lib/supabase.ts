import { createClient, SupabaseClient } from '@supabase/supabase-js'

const rawUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim()
// Automatically sanitize any accidental trailing `/rest/v1` or slashes
export const cleanSupabaseUrl = rawUrl.replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '')
export const rawAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim()

// Supabase anon keys are JWT tokens (start with "ey...") or publishable tokens (start with "sb_...")
export const isKeyValidFormat = Boolean(
  rawAnonKey &&
  rawAnonKey !== 'your-anon-public-key-here' &&
  (rawAnonKey.startsWith('ey') || rawAnonKey.startsWith('sb_') || rawAnonKey.length > 50)
)

export const isSupabaseConfigured = Boolean(
  cleanSupabaseUrl && 
  isKeyValidFormat && 
  cleanSupabaseUrl !== 'https://your-project.supabase.co'
)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(cleanSupabaseUrl, rawAnonKey)
  : null
