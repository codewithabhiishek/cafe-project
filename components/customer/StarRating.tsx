'use client'

import { useState, useRef } from 'react'

interface StarRatingProps {
  onRatingSelect: (rating: number) => void
  disabled?: boolean
}

const ratingLabels = ['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent!']
const ratingColors = ['', '#E89B7B', '#E89B7B', '#D4A574', '#D4A574', '#C8934A']

export default function StarRating({ onRatingSelect, disabled = false }: StarRatingProps) {
  const [selected, setSelected] = useState(0)
  const [hovered, setHovered] = useState(0)
  const [ripple, setRipple] = useState<number | null>(null)
  const rippleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const active = hovered || selected

  const handleClick = (value: number) => {
    if (disabled) return
    setSelected(value)
    onRatingSelect(value)

    // Trigger ripple burst
    if (rippleTimerRef.current) clearTimeout(rippleTimerRef.current)
    setRipple(value)
    rippleTimerRef.current = setTimeout(() => setRipple(null), 600)
  }

  return (
    <div className="flex flex-col items-center gap-3 py-2" role="group" aria-label="Star rating">
      <div className="flex gap-3">
        {[1, 2, 3, 4, 5].map((value) => {
          const isActive = value <= active
          const isSelected = value <= selected
          const isHov = value <= hovered && !disabled
          const isRippling = ripple !== null && value <= ripple

          return (
            <div key={value} className="relative flex items-center justify-center">
              {/* Ripple ring */}
              {isRippling && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    animation: 'rippleStar 0.6s ease-out forwards',
                    background: `radial-gradient(circle, ${ratingColors[selected]}44 0%, transparent 70%)`,
                  }}
                />
              )}

              <button
                type="button"
                disabled={disabled}
                onClick={() => handleClick(value)}
                onMouseEnter={() => !disabled && setHovered(value)}
                onMouseLeave={() => !disabled && setHovered(0)}
                aria-label={`Rate ${value} star${value > 1 ? 's' : ''}`}
                aria-pressed={value === selected}
                className="relative text-[52px] leading-none select-none outline-none focus-visible:ring-2 focus-visible:ring-cafe-accent focus-visible:ring-offset-2 rounded-sm"
                style={{
                  color: isActive ? ratingColors[active] : '#E8DFD3',
                  transform: isHov
                    ? 'scale(1.32) translateY(-3px)'
                    : isSelected
                    ? 'scale(1.14) translateY(-2px)'
                    : 'scale(1)',
                  filter: isActive
                    ? `drop-shadow(0 0 ${isHov ? '14px' : '7px'} ${ratingColors[active]}80)`
                    : 'none',
                  transition: `
                    transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1),
                    color 0.15s ease,
                    filter 0.2s ease
                  `,
                  transitionDelay: isSelected && !hovered ? `${(value - 1) * 35}ms` : '0ms',
                  cursor: disabled ? 'default' : 'pointer',
                }}
              >
                ★
              </button>
            </div>
          )
        })}
      </div>

      {/* Rating label */}
      <div
        className="h-5 text-[13px] font-semibold tracking-wide transition-all duration-250"
        style={{
          opacity: active > 0 ? 1 : 0,
          transform: active > 0 ? 'translateY(0)' : 'translateY(4px)',
          color: ratingColors[active] || '#D4A574',
        }}
        aria-live="polite"
      >
        {ratingLabels[active]}
      </div>
    </div>
  )
}