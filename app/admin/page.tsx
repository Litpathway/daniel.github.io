// Server component — sets force-dynamic so Next.js never pre-renders this
// at build time (env vars won't be present). The heavy lifting is in the
// client component below.
export const dynamic = 'force-dynamic'

import AdminDashboardClient from '@/components/admin/AdminDashboardClient'

export default function AdminPage() {
  return <AdminDashboardClient />
}
