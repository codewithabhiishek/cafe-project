'use client'

import { useEffect, useState } from 'react'

interface FeedbackEntry {
  id: string
  businessId: string
  rating: number
  selectedKeywords: string[]
  feedbackText: string | null
  createdAt: string
}

export default function DashboardPage() {
  const [feedback, setFeedback] = useState<FeedbackEntry[]>([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('reviewqr_feedback') || '[]')
    setFeedback(stored)
  }, [])

  const totalFeedback = feedback.length
  const avgRating = totalFeedback > 0
    ? feedback.reduce((sum, f) => sum + f.rating, 0) / totalFeedback
    : 0
  const privateCount = feedback.filter(f => f.feedbackText !== null).length

  return (
    <div className="max-w-4xl">
      <h1 className="font-serif text-3xl text-cafe-text mb-8">Dashboard Overview</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="bg-cafe-card rounded-2xl p-6 border border-cafe-border shadow-sm">
          <p className="text-cafe-muted text-xs font-semibold uppercase tracking-wide mb-2">Total Reviews</p>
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

      {/* Recent Private Feedback */}
      <h2 className="font-serif text-xl text-cafe-text mb-4">Recent Private Feedback</h2>
      {feedback.filter(f => f.feedbackText).length > 0 ? (
        <div className="flex flex-col gap-3">
          {feedback
            .filter(f => f.feedbackText)
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .map((entry) => (
              <div key={entry.id} className="bg-cafe-card rounded-xl p-5 border border-cafe-border">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-cafe-accent font-bold text-sm">{'★'.repeat(entry.rating)}</span>
                  <span className="text-cafe-muted text-xs">
                    {new Date(entry.createdAt).toLocaleDateString()}
                  </span>
                </div>
                {entry.selectedKeywords.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {entry.selectedKeywords.map(kw => (
                      <span key={kw} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cafe-chip-bg text-cafe-text">
                        {kw}
                      </span>
                    ))}
                  </div>
                )}
                <p className="text-cafe-text text-sm leading-relaxed">{entry.feedbackText}</p>
              </div>
            ))}
        </div>
      ) : (
        <div className="bg-cafe-card rounded-xl p-8 border border-cafe-border text-center">
          <p className="text-cafe-muted text-sm">No private feedback yet. Test the customer page to see data here.</p>
        </div>
      )}
    </div>
  )
}