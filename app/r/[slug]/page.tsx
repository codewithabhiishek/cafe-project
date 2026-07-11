import ReviewCard from '@/components/customer/ReviewCard'
import { notFound } from 'next/navigation'

// Mock data - replace with real DB call later
const MOCK_BUSINESSES: Record<string, {
  name: string
  googlePlaceId: string | null
  keywords: { id: string; text: string }[]
}> = {
  'cafe-mocha': {
    name: 'Cafe Mocha',
    googlePlaceId: 'ChIJN1t_tDeuEmsRUsoyG83frY4',
    keywords: [
      { id: '1', text: 'the coffee' },
      { id: '2', text: 'the service' },
      { id: '3', text: 'the ambience' },
      { id: '4', text: 'quick service' },
    ],
  },
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function PublicReviewPage({ params }: PageProps) {
  const { slug } = await params
  const business = MOCK_BUSINESSES[slug]

  if (!business) {
    notFound()
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-5">
      <ReviewCard
        businessName={business.name}
        businessId={slug}
        googlePlaceId={business.googlePlaceId}
        keywords={business.keywords}
      />

      <footer className="mt-8 text-cafe-muted text-xs opacity-60">
        Powered by ReviewQR
      </footer>
    </main>
  )
}