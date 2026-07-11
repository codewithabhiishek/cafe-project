'use client'

import { useState, useEffect } from 'react'

interface Keyword {
  id: string
  text: string
}

interface KeywordChipsProps {
  keywords: Keyword[]
  visible: boolean
  onSelectionChange: (selected: string[]) => void
}

export default function KeywordChips({ keywords, visible, onSelectionChange }: KeywordChipsProps) {
  const [selected, setSelected] = useState<string[]>([])
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (visible && !animated) {
      setAnimated(true)
    }
  }, [visible, animated])

  const toggleChip = (text: string) => {
    const updated = selected.includes(text)
      ? selected.filter((k) => k !== text)
      : [...selected, text]
    setSelected(updated)
    onSelectionChange(updated)
  }

  if (!visible) return null

  return (
    <div className="flex flex-wrap justify-center gap-2.5 mb-6">
      {keywords.map((keyword, index) => {
        const isSelected = selected.includes(keyword.text)
        return (
          <button
            key={keyword.id}
            type="button"
            onClick={() => toggleChip(keyword.text)}
            className={`
              px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300
              border-2 select-none -webkit-tap-highlight-color-transparent
              ${animated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}
              ${isSelected
                ? 'bg-cafe-chip-active text-white border-cafe-chip-active shadow-[0_4px_12px_rgba(232,155,123,0.3)] scale-105'
                : 'bg-cafe-chip-bg text-cafe-text border-transparent hover:border-cafe-chip-active/40'
              }
            `}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {keyword.text}
          </button>
        )
      })}
    </div>
  )
}