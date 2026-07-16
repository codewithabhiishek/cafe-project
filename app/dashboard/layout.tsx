import Link from 'next/link'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-cafe-bg">
      {/* Sidebar */}
      <aside className="bg-cafe-card border-r border-cafe-border p-6 md:w-60 flex-shrink-0 shadow-[2px_0_12px_rgba(61,44,30,0.04)]">
        {/* Logo */}
        <div className="mb-10">
          <h2 className="font-serif text-xl text-cafe-text">ReviewQR</h2>
          <p className="text-cafe-muted text-xs mt-1">Owner Dashboard</p>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1">
          {[
            { href: '/dashboard', label: 'Overview', icon: '📊' },
            { href: '/dashboard/feedback', label: 'Private Feedback', icon: '🔒' },
            { href: '/dashboard/settings', label: 'Settings & QR', icon: '⚙️' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-cafe-text hover:bg-cafe-chip-bg transition-all duration-150"
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Preview link */}
        <div className="mt-auto pt-8 border-t border-cafe-border mt-10">
          <Link
            href="/r/cafe-mocha"
            target="_blank"
            className="flex items-center gap-2 text-cafe-muted text-xs hover:text-cafe-accent transition-colors"
          >
            <span>☕</span>
            <span>Preview Customer Page</span>
            <span className="ml-auto">↗</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}