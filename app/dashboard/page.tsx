export default function DashboardPage() {
  // Mock data for local testing - will be replaced with Supabase data when credentials are added
  const businesses = [
    { id: '1', name: 'Cafe Mocha', slug: 'cafe-mocha' },
  ]

  const totalFeedback = 12
  const avgRating = 4.3
  const privateCount = 3

  return (
    <div className="max-w-4xl">
      <h1 className="font-serif text-3xl text-cafe-text mb-8">Dashboard Overview</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="bg-cafe-card rounded-2xl p-6 border border-cafe-border shadow-sm">
          <p className="text-cafe-muted text-xs font-semibold uppercase tracking-wide mb-2">Reviews (7d)</p>
          <p className="font-serif text-4xl text-cafe-text">{totalFeedback}</p>
        </div>
        <div className="bg-cafe-card rounded-2xl p-6 border border-cafe-border shadow-sm">
          <p className="text-cafe-muted text-xs font-semibold uppercase tracking-wide mb-2">Avg Rating</p>
          <p className="font-serif text-4xl text-cafe-accent">{avgRating.toFixed(1)} ★</p>
        </div>
        <div className="bg-cafe-card rounded-2xl p-6 border border-cafe-border shadow-sm">
          <p className="text-cafe-muted text-xs font-semibold uppercase tracking-wide mb-2">Private Feedback</p>
          <p className="font-serif text-4xl text-cafe-chip-active">{privateCount}</p>
        </div>
      </div>

      {/* Businesses List */}
      <h2 className="font-serif text-xl text-cafe-text mb-4">Your Businesses</h2>
      {businesses && businesses.length > 0 ? (
        <div className="flex flex-col gap-3">
          {businesses.map((biz) => (
            <div key={biz.id} className="bg-cafe-card rounded-xl p-5 border border-cafe-border flex justify-between items-center">
              <div>
                <p className="font-semibold text-cafe-text">{biz.name}</p>
                <p className="text-cafe-muted text-xs mt-1">/r/{biz.slug}</p>
              </div>
              <a
                href={`/r/${biz.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-cafe-btn hover:text-cafe-accent transition-colors"
              >
                View Public Page →
              </a>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-cafe-card rounded-xl p-8 border border-cafe-border text-center">
          <p className="text-cafe-muted text-sm">No businesses yet. Create one in Settings.</p>
        </div>
      )}

      {/* Info banner for local testing */}
      <div className="mt-8 bg-cafe-chip-bg rounded-xl p-5 border border-cafe-border">
        <p className="text-cafe-muted text-sm">
          <strong>Note:</strong> This is using mock data for local testing. 
          Add your Supabase credentials to <code className="bg-cafe-card px-2 py-0.5 rounded text-xs">.env.local</code> to connect to the database.
        </p>
      </div>
    </div>
  )
}
