import { createUserScopedServerSupabaseClient } from '../supabase/server'

export async function getSession() {
  const supabase = createUserScopedServerSupabaseClient()
  const { data, error } = await supabase.auth.getSession()
  if (error) return null
  return data.session
}

export async function getUser() {
  const supabase = createUserScopedServerSupabaseClient()
  const { data, error } = await supabase.auth.getUser()

  if (error?.name === 'AuthSessionMissingError') return null
  if (error) throw error

  return data.user
}

export async function signOut() {
  const supabase = createUserScopedServerSupabaseClient()
  const { error } = await supabase.auth.signOut({ scope: 'local' })
  if (error) throw error
}