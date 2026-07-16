import { NextRequest, NextResponse } from 'next/server'

// ====================================================
// AI PROVIDER INTERFACE — swap this implementation to
// use Gemini, OpenAI, Claude, etc. in the future
// ====================================================
interface ReviewGenerationInput {
  businessName: string
  rating: number
  keywords: string[]
  customText?: string
}

// Mock AI generator — produces natural-sounding reviews
// Replace this function with a real AI call when ready
function generateWithMock(input: ReviewGenerationInput): string {
  const { businessName, rating, keywords, customText } = input

  const positiveOpeners = [
    `Just had an amazing time at ${businessName}!`,
    `Visited ${businessName} today and had a wonderful experience.`,
    `Really impressed with ${businessName} — 100% recommend.`,
    `${businessName} exceeded my expectations in every way.`,
    `Can't say enough good things about ${businessName}.`,
  ]

  const keywordPhrases: Record<string, string[]> = {
    Coffee: [
      'The coffee was outstanding — perfectly brewed and full of flavour.',
      'Best coffee I\'ve had in a long time — rich and aromatic.',
      'Their coffee is a must-try — expertly crafted.',
    ],
    Food: [
      'The food was fresh and absolutely delicious.',
      'Every dish was prepared with care and tasted incredible.',
      'The food menu is impressive and everything was cooked to perfection.',
    ],
    Staff: [
      'The staff were incredibly warm and welcoming.',
      'Service was friendly, attentive, and made us feel right at home.',
      'The team went above and beyond to make our visit special.',
    ],
    Ambience: [
      'The atmosphere was cosy and relaxing — perfect for a catch-up.',
      'The vibe was lovely — great music, beautiful interiors.',
      'The ambience was exactly what we needed — calm and inviting.',
    ],
    'Fast Service': [
      'Our order came out quickly without any wait.',
      'The service was super efficient — we were in and out in no time.',
      'Impressed by how fast and smooth everything was.',
    ],
    Value: [
      'Excellent value for money — highly recommend.',
      'Very reasonably priced for the quality you get.',
      'Great bang for your buck — will definitely return.',
    ],
  }

  const closers = [
    `Will definitely be coming back soon!`,
    `Highly recommend to anyone in the area.`,
    `Can\'t wait to visit again — a gem of a place.`,
    `One of my favourite spots now. Don\'t miss it!`,
    `Truly a lovely experience from start to finish.`,
  ]

  const opener = positiveOpeners[Math.floor(Math.random() * positiveOpeners.length)]
  const closer = closers[Math.floor(Math.random() * closers.length)]

  // Build middle sections from selected keywords
  const middle = keywords
    .filter((k) => keywordPhrases[k])
    .map((k) => {
      const phrases = keywordPhrases[k]
      return phrases[Math.floor(Math.random() * phrases.length)]
    })
    .slice(0, 3) // Max 3 keyword mentions to keep it natural

  // If user typed custom text, weave it in naturally
  const customSection = customText?.trim()
    ? ` ${customText.trim()}.`
    : ''

  // If no keywords selected, use a generic glowing paragraph
  if (middle.length === 0) {
    const fiveStarLines = [
      `Everything about the visit was spot on — quality, service, and atmosphere.`,
      `A genuinely excellent experience across the board.`,
      `From the moment we walked in to when we left, everything felt premium.`,
    ]
    const fallback = fiveStarLines[Math.floor(Math.random() * fiveStarLines.length)]
    return `${opener} ${fallback}${customSection} ${closer}`
  }

  return `${opener} ${middle.join(' ')}${customSection} ${closer}`
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { businessName, rating, keywords, customText } = body

    if (!businessName || !rating) {
      return NextResponse.json(
        { error: 'businessName and rating are required' },
        { status: 400 }
      )
    }

    // Simulate network latency for a more realistic feel
    await new Promise((resolve) => setTimeout(resolve, 1200))

    const review = generateWithMock({
      businessName,
      rating: Number(rating),
      keywords: Array.isArray(keywords) ? keywords : [],
      customText: customText || '',
    })

    return NextResponse.json({ review })
  } catch {
    return NextResponse.json(
      { error: 'Failed to generate review. Please try again.' },
      { status: 500 }
    )
  }
}
