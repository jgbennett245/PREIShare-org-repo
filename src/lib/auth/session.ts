import { createUserScopedServerSupabaseClient } from '../supabase/server'

export async function getSession() {
  const supabase = createUserScopedServerSupabaseClient()
  const { data, error } = await supabase.auth.getSession()
  if (error) return null
  return data.session
}

export async function getUser() {
  const session = await getSession()
  return session?.user ?? null
}

export async function signOut() {
  const supabase = createUserScopedServerSupabaseClient()
  await supabase.auth.signOut()
}