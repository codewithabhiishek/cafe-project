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

export default function FeedbackPage() {
  const [feedback, setFeedback] = useState<FeedbackEntry[]>([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('reviewqr_feedback') || '[]')
    const negative = stored.filter((f: FeedbackEntry) => f.rating <= 3)
    setFeedback(negative.sort(
      (a: FeedbackEntry, b: FeedbackEntry) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ))
  }, [])

  const clearAll = () => {
    if (confirm('Delete all private feedback? This cannot be undone.')) {
      const all = JSON.parse(localStorage.getItem('reviewqr_feedback') || '[]')
      const positive = all.filter((f: FeedbackEntry) => f.rating >= 4)
      localStorage.setItem('reviewqr_feedback', JSON.stringify(positive))
      setFeedback([])
    }
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-cafe-text">Private Feedback</h1>
          <p className="text-cafe-muted text-sm mt-1">{feedback.length} entry{feedback.length !== 1 ? 'ies' : 'y'} — 1 to 3 star reviews</p>
        </div>
        {feedback.length > 0 && (
          <button
            onClick={clearAll}
            className="text-xs text-cafe-chip-active border border-cafe-chip-active/30 px-3 py-2 rounded-xl hover:bg-cafe-chip-active hover:text-white transition-all"
          >
            Clear All
          </button>
        )}
      </div>

      {feedback.length > 0 ? (
        <div className="flex flex-col gap-4">
          {feedback.map((entry) => (
            <div
              key={entry.id}
              className="bg-cafe-card rounded-2xl p-5 border border-cafe-border shadow-[0_2px_12px_rgba(61,44,30,0.05)]"
              style={{ animation: 'slideUp 0.3s ease both' }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-cafe-accent">
                    {'★'.repeat(entry.rating)}
                    <span className="text-cafe-border">{'★'.repeat(5 - entry.rating)}</span>
                  </span>
                  <span className="text-cafe-muted text-xs">
                    {entry.rating === 1 ? 'Poor' : entry.rating === 2 ? 'Fair' : 'Good'}
                  </span>
                </div>
                <span className="text-cafe-muted text-xs">
                  {new Date(entry.createdAt).toLocaleDateString('en-GB', {
                    weekday: 'short', day: 'numeric', month: 'short',
                    hour: '2-digit', minute: '2-digit',
                  })}
                </span>
              </div>

              {entry.selectedKeywords.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {entry.selectedKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-orange-50 text-cafe-chip-active border border-cafe-chip-active/30"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              )}

              {entry.feedbackText ? (
                <p className="text-cafe-text text-sm leading-relaxed">{entry.feedbackText}</p>
              ) : (
                <p className="text-cafe-muted text-sm italic">No written feedback provided.</p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-cafe-card rounded-2xl p-12 border border-cafe-border text-center">
          <div className="text-4xl mb-3">🎉</div>
          <p className="font-serif text-xl text-cafe-text">No complaints!</p>
          <p className="text-cafe-muted text-sm mt-2">All feedback so far has been positive.</p>
        </div>
      )}
    </div>
  )
}
