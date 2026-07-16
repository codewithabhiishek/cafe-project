import ReviewCard from '@/components/customer/ReviewCard'
import { notFound } from 'next/navigation'

const MOCK_BUSINESSES: Record<string, {
  name: string
  googlePlaceId: string | null
  positiveKeywords: { id: string; text: string; icon: string }[]
  negativeKeywords: { id: string; text: string; icon: string }[]
}> = {
  'cafe-mocha': {
    name: 'Cafe Mocha',
    googlePlaceId: 'ChIJN1t_tDeuEmsRUsoyG83frY4',
    positiveKeywords: [
      { id: 'p1', text: 'Coffee', icon: '☕' },
      { id: 'p2', text: 'Food', icon: '🍰' },
      { id: 'p3', text: 'Staff', icon: '😊' },
      { id: 'p4', text: 'Ambience', icon: '🎵' },
      { id: 'p5', text: 'Fast Service', icon: '⚡' },
      { id: 'p6', text: 'Value', icon: '💰' },
    ],
    negativeKeywords: [
      { id: 'n1', text: 'Coffee', icon: '☕' },
      { id: 'n2', text: 'Food', icon: '🍽' },
      { id: 'n3', text: 'Staff', icon: '🙍' },
      { id: 'n4', text: 'Cleanliness', icon: '🧹' },
      { id: 'n5', text: 'Waiting Time', icon: '⏳' },
      { id: 'n6', text: 'Price', icon: '💰' },
      { id: 'n7', text: 'Order', icon: '📦' },
      { id: 'n8', text: 'Other', icon: '❓' },
    ],
  },
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function PublicReviewPage({ params }: PageProps) {
  const { slug } = await params
  const business = MOCK_BUSINESSES[slug]

  if (!business) notFound()

  return (
    <>
      {/* Atmospheric background */}
      <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {/* Warm radial glow — top */}
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full opacity-60"
          style={{
            background: 'radial-gradient(ellipse at center, #F5E6D0 0%, #FAF7F2 55%, transparent 80%)',
          }}
        />
        {/* Subtle grain texture via CSS — adds tactile warmth */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '180px',
          }}
        />
        {/* Solid background */}
        <div className="absolute inset-0 bg-[#FAF7F2] -z-10" />
      </div>

      <main className="flex flex-col items-center justify-center min-h-screen px-4 py-14">
        <ReviewCard
          businessName={business.name}
          businessId={slug}
          googlePlaceId={business.googlePlaceId}
          positiveKeywords={business.positiveKeywords}
          negativeKeywords={business.negativeKeywords}
        />
        <footer className="mt-10 text-cafe-border text-[11px] tracking-wide" aria-label="Powered by ReviewQR">
          Powered by ReviewQR
        </footer>
      </main>
    </>
  )
}