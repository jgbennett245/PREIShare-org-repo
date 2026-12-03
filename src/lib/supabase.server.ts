/// <reference types="node" />
import '@tanstack/react-start/server-only'
import { createServerClient } from '@supabase/ssr'
import { createClient } from '@supabase/supabase-js'
import { getCookies, setCookie } from '@tanstack/react-start/server'
import { env } from 'node:process'
import type { Database } from './supabase/types'

function requireEnv(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `Missing ${name}. See docs/env-var-checklist.md and .env.example.`
    )
  }
  return value
}

function getSupabaseUrl(): string {
  return requireEnv(
    'SUPABASE_URL or VITE_SUPABASE_URL',
    env.SUPABASE_URL ?? import.meta.env.VITE_SUPABASE_URL
  )
}

/** Use this session-aware client for sponsor dashboard reads and writes so RLS applies. */
export function createSupabaseServerClient() {
  const url = getSupabaseUrl()
  const anonKey = requireEnv(
    'VITE_SUPABASE_ANON_KEY',
    import.meta.env.VITE_SUPABASE_ANON_KEY
  )

  return createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return Object.entries(getCookies()).map(([name, value]) => ({
          name,
          value,
        }))
      },
      setAll(cookiesToSet) {
        for (const { name, value, options } of cookiesToSet) {
          setCookie(name, value, options)
        }
      },
    },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  })
}

/**
 * Use only for reviewed, privileged server-side admin operations. This client
 * bypasses RLS; sponsor dashboard reads and writes must use the session client.
 */
export function createSupabaseServiceRoleClient() {
  const url = getSupabaseUrl()
  const serviceRoleKey = requireEnv(
    'SUPABASE_SERVICE_ROLE_KEY',
    env.SUPABASE_SERVICE_ROLE_KEY
  )

  return createClient<Database>(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  })
}
