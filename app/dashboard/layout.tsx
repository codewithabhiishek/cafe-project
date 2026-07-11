import Link from 'next/link'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // For local testing without Supabase, we skip auth check
  // When you add Supabase credentials, uncomment the auth logic
  
  /*
  import { createClient } from '@/lib/supabase-server'
  import { redirect } from 'next/navigation'
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')
  */

  const userEmail = "demo@example.com" // Mock user for local testing

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="bg-cafe-card border-r border-cafe-border p-6 md:w-64 flex-shrink-0">
        <h2 className="font-serif text-xl text-cafe-text mb-8">ReviewQR</h2>
        <nav className="flex flex-col gap-2">
          <Link
            href="/dashboard"
            className="px-4 py-3 rounded-xl text-sm font-semibold text-cafe-text hover:bg-cafe-chip-bg transition-colors"
          >
            Overview
          </Link>
          <Link
            href="/dashboard/feedback"
            className="px-4 py-3 rounded-xl text-sm font-semibold text-cafe-text hover:bg-cafe-chip-bg transition-colors"
          >
            Private Feedback
          </Link>
          <Link
            href="/dashboard/settings"
            className="px-4 py-3 rounded-xl text-sm font-semibold text-cafe-text hover:bg-cafe-chip-bg transition-colors"
          >
            Settings & QR
          </Link>
        </nav>
        <div className="mt-auto pt-8 border-t border-cafe-border mt-8">
          <p className="text-cafe-muted text-xs truncate">{userEmail}</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
