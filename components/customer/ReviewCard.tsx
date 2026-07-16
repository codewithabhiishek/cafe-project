'use client'

import { useState, useRef, useCallback } from 'react'
import StarRating from './StarRating'
import KeywordChips from './KeywordChips'

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
interface Keyword {
  id: string
  text: string
  icon: string
}

interface ReviewCardProps {
  businessName: string
  businessId: string
  googlePlaceId: string | null
  positiveKeywords: Keyword[]
  negativeKeywords: Keyword[]
}

type FlowStep =
  | 'rating'
  | 'positive'
  | 'generating'
  | 'generated'
  | 'negative'
  | 'submitted'

// Step metadata for progress indicator
const STEPS: Record<FlowStep, number> = {
  rating: 1, positive: 2, generating: 3, generated: 3, negative: 2, submitted: 3,
}
const MAX_STEPS = 3

// ─────────────────────────────────────────────
// Toast
// ─────────────────────────────────────────────
function Toast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className={`
        fixed bottom-8 left-1/2 z-50 flex items-center gap-2.5
        bg-[#2C1F14] text-white text-[13px] font-semibold
        px-5 py-3.5 rounded-2xl
        shadow-[0_16px_48px_rgba(0,0,0,0.28),0_4px_12px_rgba(0,0,0,0.15)]
        transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]
        ${visible
          ? 'opacity-100 -translate-x-1/2 translate-y-0 scale-100'
          : 'opacity-0 -translate-x-1/2 translate-y-4 scale-95 pointer-events-none'
        }
      `}
    >
      {message}
    </div>
  )
}

// ─────────────────────────────────────────────
// Progress dots
// ─────────────────────────────────────────────
function ProgressDots({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-2" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => {
        const step = i + 1
        const isActive = step === current
        const isDone = step < current
        return (
          <div
            key={i}
            className={`
              rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
              ${isActive ? 'w-6 h-2 bg-cafe-accent' : isDone ? 'w-2 h-2 bg-cafe-accent/40' : 'w-2 h-2 bg-cafe-border'}
            `}
          />
        )
      })}
    </div>
  )
}

// ─────────────────────────────────────────────
// Section fade-up wrapper (stagger children)
// ─────────────────────────────────────────────
function Section({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <div
      className={className}
      style={{
        animation: `fadeUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms both`,
      }}
    >
      {children}
    </div>
  )
}

// ─────────────────────────────────────────────
// AI Typing dots
// ─────────────────────────────────────────────
function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 justify-center py-8">
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2.5 h-2.5 rounded-full bg-cafe-accent"
            style={{
              animation: `typingDot 1.4s ease infinite`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
      <span className="text-cafe-muted text-sm font-medium ml-2">Writing your review…</span>
    </div>
  )
}

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────
export default function ReviewCard({
  businessName,
  businessId,
  googlePlaceId,
  positiveKeywords,
  negativeKeywords,
}: ReviewCardProps) {
  const [step, setStep] = useState<FlowStep>('rating')
  const [rating, setRating] = useState(0)
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([])
  const [customText, setCustomText] = useState('')
  const [generatedReview, setGeneratedReview] = useState('')
  const [error, setError] = useState('')
  const [toastVisible, setToastVisible] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  // ── View Transition helper ────────────────────
  const transitionTo = useCallback((newStep: FlowStep, update?: () => void) => {
    if (!document.startViewTransition) {
      update?.()
      setStep(newStep)
      return
    }
    document.startViewTransition(() => {
      update?.()
      setStep(newStep)
    })
  }, [])

  // ── Toast ─────────────────────────────────────
  const showToast = (msg: string) => {
    setToastMessage(msg)
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 3200)
  }

  // ── Rating select ─────────────────────────────
  const handleRatingSelect = (r: number) => {
    setRating(r)
    setTimeout(() => {
      transitionTo(r >= 4 ? 'positive' : 'negative')
    }, 380)
  }

  // ── AI Generate ───────────────────────────────
  const generateReview = useCallback(async (forceNew = false) => {
    transitionTo('generating', () => {
      setError('')
      if (!forceNew) setGeneratedReview('')
    })

    try {
      const res = await fetch('/api/generate-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessName, rating, keywords: selectedKeywords, customText }),
      })
      if (!res.ok) throw new Error('Generation failed')
      const data = await res.json()
      transitionTo('generated', () => setGeneratedReview(data.review))
    } catch {
      setError('Something went wrong. Please try again.')
      transitionTo('positive')
    }
  }, [businessName, rating, selectedKeywords, customText, transitionTo])

  // ── Copy + Google ─────────────────────────────
  const handleContinueToGoogle = async () => {
    if (generatedReview) {
      try {
        await navigator.clipboard.writeText(generatedReview)
        setCopied(true)
        showToast('✅ Copied! Just paste it into Google.')
      } catch {
        showToast('📋 Please copy the review, then paste into Google.')
      }
    }
    if (googlePlaceId) {
      setTimeout(() => {
        window.open(
          `https://search.google.com/local/writereview?placeid=${googlePlaceId}`,
          '_blank', 'noopener,noreferrer'
        )
      }, 500)
    }
  }

  const handleCopyReview = async () => {
    try {
      await navigator.clipboard.writeText(generatedReview)
      setCopied(true)
      showToast('✅ Review copied to clipboard!')
      setTimeout(() => setCopied(false), 3000)
    } catch {
      showToast('Please select and copy the text manually.')
    }
  }

  // ── Negative submit ───────────────────────────
  const handleSubmitFeedback = () => {
    if (!customText.trim() && selectedKeywords.length === 0) {
      setError('Please select an issue or describe what went wrong.')
      return
    }
    setError('')
    const entry = {
      id: crypto.randomUUID(),
      businessId,
      rating,
      selectedKeywords,
      feedbackText: customText || null,
      createdAt: new Date().toISOString(),
    }
    const existing = JSON.parse(localStorage.getItem('reviewqr_feedback') || '[]')
    localStorage.setItem('reviewqr_feedback', JSON.stringify([...existing, entry]))
    transitionTo('submitted')
  }

  const currentStep = STEPS[step]

  // ─────────────────────────────────────────────
  // Shared card shell
  // ─────────────────────────────────────────────
  const Shell = ({ children }: { children: React.ReactNode }) => (
    <div
      ref={cardRef}
      className="w-full max-w-[400px] will-change-transform"
      style={{ viewTransitionName: 'review-card' }}
    >
      {/* Card */}
      <div
        className="
          bg-white rounded-[28px] p-7
          shadow-[0_24px_64px_rgba(61,44,30,0.12),0_4px_16px_rgba(61,44,30,0.06)]
          flex flex-col gap-5
          border border-white/60
        "
        style={{ animation: 'cardEntrance 0.55s cubic-bezier(0.16, 1, 0.3, 1) both' }}
      >
        {/* Progress */}
        {step !== 'submitted' && (
          <ProgressDots current={currentStep} total={MAX_STEPS} />
        )}
        {children}
      </div>
    </div>
  )

  // ─────────────────────────────────────────────
  // STEP 1: Rating
  // ─────────────────────────────────────────────
  if (step === 'rating') {
    return (
      <>
        <Shell>
          <Section delay={0} className="text-center flex flex-col items-center gap-1">
            <div
              className="text-5xl mb-2"
              style={{ animation: 'float 3.5s ease-in-out infinite' }}
              aria-hidden="true"
            >
              ☕
            </div>
            <h1 className="font-serif text-[28px] leading-snug text-cafe-text">{businessName}</h1>
            <p className="text-cafe-muted text-[15px] font-medium mt-1">How was your visit today?</p>
            <p className="text-cafe-border text-xs">We&apos;d love your honest feedback.</p>
          </Section>

          <Section delay={80}>
            <StarRating onRatingSelect={handleRatingSelect} />
          </Section>
        </Shell>
        <Toast message={toastMessage} visible={toastVisible} />
      </>
    )
  }

  // ─────────────────────────────────────────────
  // STEP 2a: Positive
  // ─────────────────────────────────────────────
  if (step === 'positive') {
    return (
      <>
        <Shell>
          <Section delay={0} className="text-center flex flex-col items-center gap-2">
            <div className="flex gap-0.5">
              {'★★★★★'.split('').map((_, i) => (
                <span
                  key={i}
                  className="text-2xl"
                  style={{
                    color: i < rating ? '#D4A574' : '#E8DFD3',
                    animation: `starPop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 70}ms both`,
                  }}
                >★</span>
              ))}
            </div>
            <h2 className="font-serif text-[22px] leading-snug text-cafe-text">
              We&apos;re glad you enjoyed it!
            </h2>
            <p className="text-cafe-muted text-sm">Share what made it special.</p>
          </Section>

          <Section delay={120}>
            <p className="text-cafe-muted text-[11px] font-semibold uppercase tracking-widest mb-3 text-center">
              What stood out?
            </p>
            <KeywordChips keywords={positiveKeywords} onSelectionChange={setSelectedKeywords} />
          </Section>

          <Section delay={200} className="flex flex-col gap-2">
            <label className="text-cafe-muted text-[11px] font-semibold uppercase tracking-widest">
              Anything else to add? <span className="normal-case font-normal opacity-60">(optional)</span>
            </label>
            <textarea
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Great coffee, friendly staff…"
              rows={3}
              className="textarea-field"
            />
          </Section>

          {error && (
            <p className="text-red-400 text-xs text-center" role="alert">{error}</p>
          )}

          <Section delay={260} className="flex flex-col gap-3">
            <button onClick={() => generateReview()} className="btn-primary flex items-center justify-center gap-2">
              <span aria-hidden="true">✨</span> Generate AI Review
            </button>
            <button onClick={handleContinueToGoogle} className="btn-ghost">
              Continue to Google →
            </button>
          </Section>
        </Shell>
        <Toast message={toastMessage} visible={toastVisible} />
      </>
    )
  }

  // ─────────────────────────────────────────────
  // STEP 2b: Generating
  // ─────────────────────────────────────────────
  if (step === 'generating') {
    return (
      <>
        <Shell>
          <Section delay={0} className="text-center flex flex-col items-center gap-1">
            <h2 className="font-serif text-[22px] text-cafe-text">Crafting your review…</h2>
            <p className="text-cafe-muted text-sm">Our AI is writing something just for you.</p>
          </Section>
          <TypingDots />
        </Shell>
        <Toast message={toastMessage} visible={toastVisible} />
      </>
    )
  }

  // ─────────────────────────────────────────────
  // STEP 3: Generated
  // ─────────────────────────────────────────────
  if (step === 'generated') {
    return (
      <>
        <Shell>
          <Section delay={0} className="text-center">
            <h2 className="font-serif text-[22px] text-cafe-text">Your review is ready</h2>
            <p className="text-cafe-muted text-xs mt-1">Copy it, then paste into Google Reviews.</p>
          </Section>

          {/* Review text — click to copy */}
          <Section delay={80}>
            <div
              role="button"
              tabIndex={0}
              aria-label="Click to copy review"
              onClick={handleCopyReview}
              onKeyDown={(e) => e.key === 'Enter' && handleCopyReview()}
              className="
                relative group cursor-pointer
                bg-cafe-bg rounded-2xl p-5
                border-2 border-cafe-border
                hover:border-cafe-accent/50 transition-colors duration-200
              "
              style={{ animation: 'textReveal 0.5s ease 100ms both' }}
            >
              <p className="text-cafe-text text-[14px] leading-[1.7]">{generatedReview}</p>
              {/* Hover badge */}
              <div className="
                absolute top-3 right-3
                opacity-0 group-hover:opacity-100 group-focus:opacity-100
                transition-opacity duration-150
              ">
                <span className="text-[11px] text-cafe-muted bg-white border border-cafe-border px-2 py-1 rounded-lg shadow-sm">
                  click to copy
                </span>
              </div>
            </div>
          </Section>

          <Section delay={160} className="flex gap-2.5">
            <button
              onClick={handleCopyReview}
              className={`
                flex-1 py-3.5 rounded-2xl font-bold text-sm tracking-wide
                transition-all duration-200 active:scale-[0.97] border-2
                ${copied
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-cafe-chip-bg text-cafe-btn border-cafe-border hover:border-cafe-accent'
                }
              `}
            >
              {copied
                ? <span className="flex items-center justify-center gap-1.5">
                    <CheckIcon /> Copied!
                  </span>
                : '📋 Copy Review'
              }
            </button>
            <button
              onClick={() => { setCopied(false); generateReview(true) }}
              aria-label="Regenerate review"
              className="
                px-4 rounded-2xl border-2 border-cafe-border text-cafe-muted
                font-semibold text-sm hover:border-cafe-accent hover:text-cafe-accent
                transition-all duration-150 active:scale-95
              "
              title="Regenerate"
            >
              ↺
            </button>
          </Section>

          <Section delay={220}>
            <button onClick={handleContinueToGoogle} className="btn-primary flex items-center justify-center gap-2">
              <span aria-hidden="true">⭐</span> Continue to Google
            </button>
          </Section>

          <Section delay={280}>
            <p className="text-center text-cafe-muted text-[11px] leading-relaxed">
              Google opens in a new tab — paste your review and submit.
            </p>
          </Section>
        </Shell>
        <Toast message={toastMessage} visible={toastVisible} />
      </>
    )
  }

  // ─────────────────────────────────────────────
  // STEP 4: Negative
  // ─────────────────────────────────────────────
  if (step === 'negative') {
    return (
      <>
        <Shell>
          <Section delay={0} className="text-center flex flex-col items-center gap-2">
            <div className="flex gap-0.5">
              {'★★★★★'.split('').map((_, i) => (
                <span key={i} className={`text-xl ${i < rating ? 'text-cafe-accent' : 'text-cafe-border'}`}>★</span>
              ))}
            </div>
            <h2 className="font-serif text-[22px] leading-snug text-cafe-text">
              Sorry it wasn&apos;t perfect.
            </h2>
            <p className="text-cafe-muted text-sm">Your feedback helps us do better.</p>
          </Section>

          <Section delay={120}>
            <p className="text-cafe-muted text-[11px] font-semibold uppercase tracking-widest mb-3 text-center">
              What went wrong?
            </p>
            <KeywordChips keywords={negativeKeywords} onSelectionChange={setSelectedKeywords} />
          </Section>

          <Section delay={200} className="flex flex-col gap-2">
            <label className="text-cafe-muted text-[11px] font-semibold uppercase tracking-widest">
              Tell us more
            </label>
            <textarea
              value={customText}
              onChange={(e) => { setCustomText(e.target.value); if (error) setError('') }}
              placeholder="What happened? Any details help…"
              rows={3}
              className={`textarea-field ${error ? '!border-red-300 focus:!border-red-400 focus:!shadow-[0_0_0_4px_rgba(252,165,165,0.2)]' : ''}`}
            />
          </Section>

          {error && (
            <p className="text-red-400 text-xs text-center" role="alert">{error}</p>
          )}

          <Section delay={260}>
            <button onClick={handleSubmitFeedback} className="btn-primary">
              Submit Feedback
            </button>
          </Section>
        </Shell>
        <Toast message={toastMessage} visible={toastVisible} />
      </>
    )
  }

  // ─────────────────────────────────────────────
  // STEP 5: Submitted
  // ─────────────────────────────────────────────
  if (step === 'submitted') {
    return (
      <>
        <div
          className="w-full max-w-[400px]"
          style={{ viewTransitionName: 'review-card' }}
        >
          <div
            className="
              bg-white rounded-[28px] p-10
              shadow-[0_24px_64px_rgba(61,44,30,0.12),0_4px_16px_rgba(61,44,30,0.06)]
              flex flex-col items-center gap-5 text-center
              border border-white/60
            "
            style={{ animation: 'cardEntrance 0.55s cubic-bezier(0.16, 1, 0.3, 1) both' }}
          >
            <div style={{ animation: 'bounceIn 0.65s cubic-bezier(0.34, 1.56, 0.64, 1) 150ms both' }}>
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-2">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path
                    d="M7 16.5l6 6 12-12"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      strokeDasharray: 28,
                      strokeDashoffset: 0,
                      animation: 'checkDraw 0.5s ease 0.6s both',
                    }}
                  />
                </svg>
              </div>
            </div>
            <Section delay={300}>
              <h2 className="font-serif text-[24px] text-cafe-text">Thank you.</h2>
              <p className="text-cafe-muted text-sm leading-relaxed mt-2 max-w-[260px]">
                Your feedback helps us improve. We&apos;ll take it seriously.
              </p>
            </Section>
            <Section delay={450}>
              <div className="w-12 h-px bg-cafe-border mx-auto" />
              <p className="text-cafe-border text-xs mt-4">Powered by ReviewQR</p>
            </Section>
          </div>
        </div>
        <Toast message={toastMessage} visible={toastVisible} />
      </>
    )
  }

  return null
}

// ── Inline check icon ─────────────────────────
function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2.5 7.5l3 3 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}