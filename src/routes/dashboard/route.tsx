import { Outlet, createFileRoute } from '@tanstack/react-router'
import { AppShell } from '../../components/dashboard/AppShell'

export const Route = createFileRoute('/dashboard')({
  component: DashboardLayout,
})

function DashboardLayout() {
  return <AppShell><Outlet /></AppShell>
}

// --- src/routes/dashboard/route.tsx (scaffold shape) ---
// Layout route for /dashboard/*
// beforeLoad (or server equivalent):
//   const user = await getUser()
//   if (!user) throw redirect({ to: '/auth/login' })
// Render <Outlet /> for child dashboard pages when authenticated.
// Optional: sign-out button that calls signOut() then redirects to /auth/login.