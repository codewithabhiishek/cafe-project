'use server'

import { createClient } from './supabase-server'
import { revalidatePath } from 'next/cache'

// Called by the customer-facing QR page (no auth required)
export async function submitFeedback(formData: FormData) {
  const supabase = await createClient()
  
  const businessId = formData.get('businessId') as string
  const rating = parseInt(formData.get('rating') as string)
  const selectedKeywords = JSON.parse(formData.get('selectedKeywords') as string || '[]')
  const feedbackText = formData.get('feedbackText') as string | null

  if (!businessId || !rating) {
    return { error: 'Missing required fields' }
  }

  const { error } = await supabase.from('feedback').insert({
    business_id: businessId,
    rating,
    selected_keywords: selectedKeywords,
    feedback_text: feedbackText || null,
  })

  if (error) {
    console.error('Feedback submission error:', error)
    return { error: 'Failed to submit feedback' }
  }

  return { success: true }
}

// Called by the admin dashboard (auth protected via RLS)
export async function updateKeywords(businessId: string, keywords: { text: string; sort_order: number }[]) {
  const supabase = await createClient()

  // Delete existing keywords for this business
  await supabase.from('keywords').delete().eq('business_id', businessId)

  // Insert new keywords
  if (keywords.length > 0) {
    const rows = keywords.map((k) => ({
      business_id: businessId,
      text: k.text,
      sort_order: k.sort_order,
      is_active: true,
    }))

    const { error } = await supabase.from('keywords').insert(rows)
    if (error) {
      console.error('Keyword update error:', error)
      return { error: 'Failed to update keywords' }
    }
  }

  revalidatePath('/dashboard/settings')
  return { success: true }
}