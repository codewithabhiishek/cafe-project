'use client'

import { useState } from 'react'

interface Keyword {
  id: string
  text: string
  icon: string
}

interface KeywordChipsProps {
  keywords: Keyword[]
  onSelectionChange: (selected: string[]) => void
}

export default function KeywordChips({ keywords, onSelectionChange }: KeywordChipsProps) {
  const [selected, setSelected] = useState<string[]>([])

  const toggle = (text: string) => {
    const next = selected.includes(text)
      ? selected.filter((k) => k !== text)
      : [...selected, text]
    setSelected(next)
    onSelectionChange(next)
  }

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {keywords.map((kw, i) => {
        const isOn = selected.includes(kw.text)
        return (
          <button
            key={kw.id}
            type="button"
            onClick={() => toggle(kw.text)}
            aria-pressed={isOn}
            className={`
              chip-enter
              flex items-center gap-1.5
              px-3.5 py-2 rounded-full
              text-[13px] font-semibold
              border select-none
              transition-all duration-200
              ${isOn
                ? 'bg-cafe-chip-active text-white border-cafe-chip-active shadow-[0_4px_14px_rgba(232,155,123,0.35)] scale-105'
                : 'bg-cafe-chip-bg text-cafe-text border-cafe-border hover:border-cafe-chip-active/60 hover:scale-105 hover:shadow-sm'
              }
            `}
            style={{
              animationDelay: `${i * 45}ms`,
            }}
          >
            <span aria-hidden="true">{kw.icon}</span>
            {kw.text}
          </button>
        )
      })}
    </div>
  )
}