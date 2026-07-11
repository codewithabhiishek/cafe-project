'use client'

import { useState } from 'react'
import StarRating from './StarRating'
import KeywordChips from './KeywordChips'

interface Keyword {
  id: string
  text: string
}

interface ReviewCardProps {
  businessName: string
  businessId: string
  googlePlaceId: string | null
  keywords: Keyword[]
}

export default function ReviewCard({ businessName, businessId, googlePlaceId, keywords }: ReviewCardProps) {
  const [rating, setRating] = useState<number>(0)
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([])
  const [feedbackText, setFeedbackText] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleContinueToGoogle = () => {
    console.log('--- SIMULATING GOOGLE REDIRECT ---')
    console.log('Business:', businessName)
    console.log('Rating:', rating)
    console.log('Keywords:', selectedKeywords)

    if (googlePlaceId) {
      alert(`Simulated redirect to Google Review!\nPlace ID: ${googlePlaceId}\n(Check console)`)
    } else {
      alert('Google Place ID not configured yet.')
    }
  }

  const handleSubmitFeedback = () => {
    if (!feedbackText.trim()) {
      setError('Please tell us what went wrong.')
      return
    }

    setError('')

    // Save to localStorage instead of Supabase
    const feedbackEntry = {
      id: crypto.randomUUID(),
      businessId,
      rating,
      selectedKeywords,
      feedbackText,
      createdAt: new Date().toISOString(),
    }

    const existing = JSON.parse(localStorage.getItem('reviewqr_feedback') || '[]')
    localStorage.setItem('reviewqr_feedback', JSON.stringify([...existing, feedbackEntry]))

    console.log('--- FEEDBACK SAVED TO LOCALSTORAGE ---')
    console.log(feedbackEntry)

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-cafe-card rounded-3xl p-8 w-full max-w-[380px] shadow-[0_20px_60px_rgba(61,44,30,0.08)] text-center animate-[fadeIn_0.5s_ease-out]">
        <div className="text-4xl mb-4">💚</div>
        <h2 className="font-serif text-2xl text-cafe-text mb-2">Thank You!</h2>
        <p className="text-cafe-muted text-sm leading-relaxed">
          Your feedback has been received. We appreciate you helping us improve.
        </p>
        {googlePlaceId && (
          <button
            onClick={handleContinueToGoogle}
            className="mt-6 w-full py-4 rounded-2xl bg-cafe-btn text-white font-bold text-sm tracking-wide transition-all active:scale-[0.98]"
          >
            Leave a Public Review
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="bg-cafe-card rounded-3xl p-8 w-full max-w-[380px] shadow-[0_20px_60px_rgba(61,44,30,0.08)] flex flex-col gap-6 animate-[slideUp_0.6s_cubic-bezier(0.16,1,0.3,1)]">
      {/* Header */}
      <header className="text-center">
        <div className="text-4xl mb-3 animate-[float_3s_ease-in-out_infinite]">☕️</div>
        <h1 className="font-serif text-3xl text-cafe-text">{businessName}</h1>
        <p className="text-cafe-muted text-sm mt-2 font-medium">How was your visit today?</p>
      </header>

      {/* Star Rating */}
      <StarRating onRatingSelect={setRating} />

      {/* Keywords (only visible after rating selected) */}
      <KeywordChips
        keywords={keywords}
        visible={rating > 0}
        onSelectionChange={setSelectedKeywords}
      />

      {/* Action Area (only visible after rating selected) */}
      {rating > 0 && (
        <div className="flex flex-col gap-4 animate-[slideUp_0.4s_ease-out]">
          {rating <= 3 ? (
            <>
              <label className="text-cafe-muted text-sm text-center leading-relaxed font-medium">
                Sorry to hear that. Please tell us what went wrong so we can improve.
              </label>
              <textarea
                value={feedbackText}
                onChange={(e) => {
                  setFeedbackText(e.target.value)
                  if (error) setError('')
                }}
                placeholder="Type your feedback here..."
                className={`
                  w-full h-28 bg-cafe-bg rounded-2xl p-4 text-sm resize-none outline-none
                  border-2 transition-all duration-300 font-sans
                  focus:border-cafe-accent focus:shadow-[0_0_0_4px_rgba(212,165,116,0.2)]
                  ${error ? 'border-cafe-chip-active' : 'border-cafe-border'}
                `}
              />
              {error && <p className="text-cafe-chip-active text-xs text-center">{error}</p>}
              <button
                onClick={handleSubmitFeedback}
                className="w-full py-4 rounded-2xl bg-cafe-btn text-white font-bold text-sm tracking-wide transition-all active:scale-[0.98] shadow-[0_6px_20px_rgba(74,55,40,0.2)]"
              >
                Submit Feedback
              </button>
            </>
          ) : (
            <button
              onClick={handleContinueToGoogle}
              className="w-full py-4 rounded-2xl bg-cafe-btn text-white font-bold text-sm tracking-wide transition-all active:scale-[0.98] shadow-[0_6px_20px_rgba(74,55,40,0.2)]"
            >
              Continue to Google
            </button>
          )}
        </div>
      )}
    </div>
  )
}