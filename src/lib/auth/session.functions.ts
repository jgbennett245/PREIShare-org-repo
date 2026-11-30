import { createServerFn } from '@tanstack/react-start'
import { getUser as getSessionUser, signOut as signOutSession } from './session'

export const getUser = createServerFn({ method: 'GET' }).handler(async () => {
  const user = await getSessionUser()
  return user ? { id: user.id } : null
})

export const signOut = createServerFn({ method: 'POST' }).handler(async () => {
  await signOutSession()
})
