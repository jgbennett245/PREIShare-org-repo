import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { createClientOnlyFn } from '@tanstack/react-start'

const signOutWithBrowserClient = createClientOnlyFn(async () => {
  const { createBrowserSupabaseClient } = await import('../../lib/supabase.client')
  const { error } = await createBrowserSupabaseClient().auth.signOut()

  if (error) {
    throw error
  }
})

export function SignOutButton() {
  const navigate = useNavigate()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSigningOut, setIsSigningOut] = useState(false)

  async function handleSignOut() {
    setErrorMessage(null)
    setIsSigningOut(true)

    try {
      await signOutWithBrowserClient()
      await navigate({ to: '/login', replace: true })
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to sign out. Please try again.'
      )
    } finally {
      setIsSigningOut(false)
    }
  }

  return (
    <div className="flex items-center gap-2">
      {errorMessage && (
        <p className="text-xs text-red-700" role="alert">
          {errorMessage}
        </p>
      )}
      <button
        className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSigningOut}
        onClick={handleSignOut}
        type="button"
      >
        {isSigningOut ? 'Signing out...' : 'Sign out'}
      </button>
    </div>
  )
}
