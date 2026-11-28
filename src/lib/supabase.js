import { createClient } from '@supabase/supabase-js'

// Supabase's newer dashboard calls this a "Publishable key".
// Keep the original ANON_KEY name working for existing Vercel setups.
const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim()
const supabaseKey = (
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  ''
).trim()

const hasValidUrl = (() => {
  if (!supabaseUrl) return false
  try {
    const parsed = new URL(supabaseUrl)
    return parsed.protocol === 'https:' || parsed.hostname === 'localhost'
  } catch {
    return false
  }
})()

export const supabaseConfigReady = Boolean(hasValidUrl && supabaseKey)

export const supabase = supabaseConfigReady
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null
