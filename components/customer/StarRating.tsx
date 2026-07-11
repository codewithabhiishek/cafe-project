'use client'

import { useState } from 'react'

interface StarRatingProps {
  onRatingSelect: (rating: number) => void
}

export default function StarRating({ onRatingSelect }: StarRatingProps) {
  const [selected, setSelected] = useState<number>(0)
  const [hovered, setHovered] = useState<number>(0)

  const handleClick = (value: number) => {
    setSelected(value)
    onRatingSelect(value)
  }

  return (
    <div className="flex justify-center gap-3 my-6">
      {[1, 2, 3, 4, 5].map((value) => {
        const isActive = value <= (hovered || selected)
        return (
          <button
            key={value}
            type="button"
            onClick={() => handleClick(value)}
            onMouseEnter={() => setHovered(value)}
            onMouseLeave={() => setHovered(0)}
            className={`
              text-5xl cursor-pointer transition-all duration-300 select-none
              -webkit-tap-highlight-color-transparent
              ${isActive 
                ? 'text-cafe-accent scale-110 drop-shadow-[0_0_8px_rgba(212,165,116,0.5)]' 
                : 'text-cafe-border hover:text-cafe-accent/60'
              }
            `}
            aria-label={`Rate ${value} star${value > 1 ? 's' : ''}`}
          >
            ★
          </button>
        )
      })}
    </div>
  )
}