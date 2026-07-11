import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <main className="max-w-2xl text-center">
        <div className="text-6xl mb-6">☕️</div>
        <h1 className="font-serif text-5xl text-cafe-text mb-4">ReviewQR</h1>
        <p className="text-cafe-muted text-lg mb-8 max-w-md mx-auto">
          Smart review routing for cafes and restaurants. 
          Turn happy customers into Google reviews, capture private feedback from unhappy ones.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/login"
            className="px-8 py-4 rounded-2xl bg-cafe-btn text-white font-bold text-sm tracking-wide transition-all active:scale-[0.98] shadow-[0_6px_20px_rgba(74,55,40,0.2)]"
          >
            Owner Login
          </Link>
          <Link
            href="/r/cafe-mocha"
            className="px-8 py-4 rounded-2xl bg-cafe-chip-bg text-cafe-text font-bold text-sm tracking-wide transition-all hover:bg-cafe-border"
          >
            Try Demo (Customer View)
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-cafe-card rounded-xl p-5 border border-cafe-border">
            <div className="text-2xl mb-2">⭐</div>
            <h3 className="font-serif text-cafe-text font-semibold mb-1">5-Star Experience</h3>
            <p className="text-cafe-muted text-xs leading-relaxed">Customers rate 4-5 stars → redirected to leave a Google Review</p>
          </div>
          <div className="bg-cafe-card rounded-xl p-5 border border-cafe-border">
            <div className="text-2xl mb-2">💬</div>
            <h3 className="font-serif text-cafe-text font-semibold mb-1">Private Feedback</h3>
            <p className="text-cafe-muted text-xs leading-relaxed">Customers rate 1-3 stars → private feedback sent to your dashboard</p>
          </div>
          <div className="bg-cafe-card rounded-xl p-5 border border-cafe-border">
            <div className="text-2xl mb-2">📊</div>
            <h3 className="font-serif text-cafe-text font-semibold mb-1">Analytics</h3>
            <p className="text-cafe-muted text-xs leading-relaxed">Track ratings, feedback trends, and manage multiple locations</p>
          </div>
        </div>
      </main>

      <footer className="mt-16 text-cafe-muted text-xs">
        Powered by ReviewQR
      </footer>
    </div>
  )
}
