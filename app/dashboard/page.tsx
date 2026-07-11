import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  // Fetch owner's businesses
  const { data: businesses } = await supabase
    .from('businesses')
    .select('id, name, slug')
    .eq('owner_id', user.id)

  // Fetch recent feedback count (last 7 days)
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  
  let totalFeedback = 0
  let avgRating = 0
  let privateCount = 0

  if (businesses && businesses.length > 0) {
    const businessIds = businesses.map(b => b.id)
    
    const { data: feedback } = await supabase
      .from('feedback')
      .select('rating, feedback_text')
      .in('business_id', businessIds)
      .gte('created_at', sevenDaysAgo)

    if (feedback) {
      totalFeedback = feedback.length
      avgRating = feedback.reduce((sum, f) => sum + f.rating, 0) / (totalFeedback || 1)
      privateCount = feedback.filter(f => f.feedback_text !== null).length
    }
  }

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
    </div>
  )
}'use client'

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