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

// ─── Helpers ─────────────────────────────────
function avg(nums: number[]) {
  return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0
}

function isToday(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  return d.toDateString() === now.toDateString()
}

function isThisWeek(iso: string) {
  const d = new Date(iso)
  const now = new Date()
  const weekAgo = new Date(now.getTime() - 7 * 86400000)
  return d >= weekAgo
}

function getTopKeywords(entries: FeedbackEntry[], topN = 5): { name: string; count: number }[] {
  const counts: Record<string, number> = {}
  entries.forEach((e) => e.selectedKeywords.forEach((k) => { counts[k] = (counts[k] || 0) + 1 }))
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([name, count]) => ({ name, count }))
}

function getWeeklyTrend(entries: FeedbackEntry[]) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const today = new Date()
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() - (6 - i))
    const dayEntries = entries.filter((e) => {
      const ed = new Date(e.createdAt)
      return ed.toDateString() === d.toDateString()
    })
    return {
      label: days[d.getDay()],
      count: dayEntries.length,
    }
  })
}

// ─── Sub-components ───────────────────────────
function KPICard({
  label, value, sub, icon, accent = false
}: {
  label: string; value: string | number; sub?: string; icon: string; accent?: boolean
}) {
  return (
    <div
      className={`rounded-2xl p-5 border flex flex-col gap-2 shadow-[0_2px_12px_rgba(61,44,30,0.06)] ${
        accent ? 'bg-cafe-btn text-white border-cafe-btn' : 'bg-cafe-card border-cafe-border'
      }`}
      style={{ animation: 'slideUp 0.4s cubic-bezier(0.16,1,0.3,1) both' }}
    >
      <div className="text-2xl">{icon}</div>
      <p className={`text-xs font-semibold uppercase tracking-wide ${accent ? 'text-white/70' : 'text-cafe-muted'}`}>{label}</p>
      <p className={`font-serif text-3xl font-bold ${accent ? 'text-white' : 'text-cafe-text'}`}>{value}</p>
      {sub && <p className={`text-xs ${accent ? 'text-white/60' : 'text-cafe-muted'}`}>{sub}</p>}
    </div>
  )
}

function BarChart({ data, maxCount }: { data: { label: string; count: number }[]; maxCount: number }) {
  return (
    <div className="flex items-end gap-2 h-32">
      {data.map((d, i) => {
        const pct = maxCount > 0 ? (d.count / maxCount) * 100 : 0
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full flex flex-col justify-end" style={{ height: '100px' }}>
              <div
                className="w-full rounded-t-lg bg-cafe-accent/70 transition-all duration-700"
                style={{ height: `${pct}%`, minHeight: d.count > 0 ? '4px' : '0' }}
                title={`${d.count} review${d.count !== 1 ? 's' : ''}`}
              />
            </div>
            <span className="text-cafe-muted text-[10px] font-medium">{d.label}</span>
            {d.count > 0 && <span className="text-cafe-accent text-[10px] font-bold">{d.count}</span>}
          </div>
        )
      })}
    </div>
  )
}

function KeywordBar({ name, count, max, positive }: { name: string; count: number; max: number; positive: boolean }) {
  const pct = max > 0 ? (count / max) * 100 : 0
  return (
    <div className="flex items-center gap-3">
      <span className="text-cafe-text text-sm font-medium w-28 truncate">{name}</span>
      <div className="flex-1 bg-cafe-chip-bg rounded-full h-2 overflow-hidden">
        <div
          className={`h-full rounded-full ${positive ? 'bg-cafe-accent' : 'bg-cafe-chip-active'}`}
          style={{ width: `${pct}%`, transition: 'width 0.7s ease' }}
        />
      </div>
      <span className="text-cafe-muted text-xs w-5 text-right">{count}</span>
    </div>
  )
}

// ─── Main ─────────────────────────────────────
export default function DashboardPage() {
  const [feedback, setFeedback] = useState<FeedbackEntry[]>([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('reviewqr_feedback') || '[]')
    setFeedback(stored)
  }, [])

  const positive = feedback.filter((f) => f.rating >= 4)
  const negative = feedback.filter((f) => f.rating <= 3)
  const todayCount = feedback.filter((f) => isToday(f.createdAt)).length
  const weekCount  = feedback.filter((f) => isThisWeek(f.createdAt)).length
  const allRatings = feedback.map((f) => f.rating)
  const avgRating  = avg(allRatings)
  const totalFeedback   = feedback.length
  const positiveCount   = positive.length
  const privateCount    = negative.length
  const conversionRate  = totalFeedback > 0 ? Math.round((positiveCount / totalFeedback) * 100) : 0

  const positiveKws = getTopKeywords(positive)
  const negativeKws = getTopKeywords(negative)
  const weeklyTrend = getWeeklyTrend(feedback)
  const maxWeekly   = Math.max(...weeklyTrend.map((d) => d.count), 1)

  const recent = [...feedback]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8)

  return (
    <div className="max-w-5xl space-y-8">
      <div>
        <h1 className="font-serif text-3xl text-cafe-text">Dashboard Overview</h1>
        <p className="text-cafe-muted text-sm mt-1">Your review performance at a glance.</p>
      </div>

      {/* KPI Row 1 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Today's Reviews" value={todayCount} icon="📅" />
        <KPICard
          label="Avg Rating"
          value={avgRating > 0 ? `${avgRating.toFixed(1)} ★` : '—'}
          sub={totalFeedback > 0 ? `from ${totalFeedback} reviews` : 'No data yet'}
          icon="⭐"
          accent
        />
        <KPICard label="Positive Reviews" value={positiveCount} sub="4–5 star" icon="👍" />
        <KPICard label="Private Feedback" value={privateCount} sub="1–3 star" icon="🔒" />
      </div>

      {/* KPI Row 2 */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <KPICard label="This Week" value={weekCount} icon="📊" />
        <KPICard label="Conversion Rate" value={`${conversionRate}%`} sub="Positive / Total" icon="🎯" />
        <KPICard label="Google Redirects" value={positiveCount} sub="Est. (positive reviews)" icon="🔗" />
      </div>

      {/* Weekly Trend */}
      <div className="bg-cafe-card rounded-2xl p-6 border border-cafe-border shadow-[0_2px_12px_rgba(61,44,30,0.06)]">
        <h2 className="font-serif text-xl text-cafe-text mb-1">Weekly Trend</h2>
        <p className="text-cafe-muted text-xs mb-5">Reviews per day over the last 7 days</p>
        <BarChart data={weeklyTrend} maxCount={maxWeekly} />
      </div>

      {/* Category Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-cafe-card rounded-2xl p-6 border border-cafe-border shadow-[0_2px_12px_rgba(61,44,30,0.06)]">
          <h2 className="font-serif text-lg text-cafe-text mb-4">Top Positive Categories</h2>
          {positiveKws.length > 0 ? (
            <div className="flex flex-col gap-3">
              {positiveKws.map((k) => (
                <KeywordBar key={k.name} name={k.name} count={k.count} max={positiveKws[0]?.count || 1} positive />
              ))}
            </div>
          ) : (
            <p className="text-cafe-muted text-sm text-center py-6">No positive feedback yet</p>
          )}
        </div>

        <div className="bg-cafe-card rounded-2xl p-6 border border-cafe-border shadow-[0_2px_12px_rgba(61,44,30,0.06)]">
          <h2 className="font-serif text-lg text-cafe-text mb-4">Top Complaint Categories</h2>
          {negativeKws.length > 0 ? (
            <div className="flex flex-col gap-3">
              {negativeKws.map((k) => (
                <KeywordBar key={k.name} name={k.name} count={k.count} max={negativeKws[0]?.count || 1} positive={false} />
              ))}
            </div>
          ) : (
            <p className="text-cafe-muted text-sm text-center py-6">No complaints recorded</p>
          )}
        </div>
      </div>

      {/* Recent Feedback */}
      <div className="bg-cafe-card rounded-2xl p-6 border border-cafe-border shadow-[0_2px_12px_rgba(61,44,30,0.06)]">
        <h2 className="font-serif text-xl text-cafe-text mb-4">Recent Feedback</h2>
        {recent.length > 0 ? (
          <div className="flex flex-col gap-3">
            {recent.map((entry) => (
              <div key={entry.id} className="rounded-xl p-4 border border-cafe-border bg-cafe-bg flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-cafe-accent">
                    {'★'.repeat(entry.rating)}
                    <span className="text-cafe-border">{'★'.repeat(5 - entry.rating)}</span>
                  </span>
                  <span className="text-cafe-muted text-xs">
                    {new Date(entry.createdAt).toLocaleDateString('en-GB', {
                      day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
                    })}
                  </span>
                </div>
                {entry.selectedKeywords.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {entry.selectedKeywords.map((kw) => (
                      <span key={kw} className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        entry.rating >= 4
                          ? 'bg-amber-50 text-cafe-accent border-cafe-accent/30'
                          : 'bg-orange-50 text-cafe-chip-active border-cafe-chip-active/30'
                      }`}>{kw}</span>
                    ))}
                  </div>
                )}
                {entry.feedbackText && (
                  <p className="text-cafe-text text-sm leading-relaxed">{entry.feedbackText}</p>
                )}
                <span className={`text-xs font-semibold ${entry.rating >= 4 ? 'text-cafe-success' : 'text-cafe-chip-active'}`}>
                  {entry.rating >= 4 ? '↗ Positive (Google redirect)' : '↘ Private feedback'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <div className="text-4xl mb-3">📭</div>
            <p className="text-cafe-muted text-sm">No feedback yet.</p>
            <p className="text-cafe-muted text-xs mt-1">
              Test the customer flow at{' '}
              <a href="/r/cafe-mocha" className="text-cafe-accent underline" target="_blank" rel="noreferrer">
                /r/cafe-mocha
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}