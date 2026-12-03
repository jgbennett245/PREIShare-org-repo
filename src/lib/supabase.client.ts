import '@tanstack/react-start/client-only'
import { createBrowserClient } from '@supabase/ssr'
import type { Database } from './supabase/types'

export function createBrowserSupabaseClient() {
  const url = import.meta.env.VITE_SUPABASE_URL
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

  if (!url || !anonKey) {
    throw new Error(
      'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. See docs/env-var-checklist.md and .env.example.'
    )
  }

  return createBrowserClient<Database>(url, anonKey)
}