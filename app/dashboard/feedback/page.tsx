import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

export default async function FeedbackPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) redirect('/login')

  // Fetch owner's businesses
  const { data: businesses } = await supabase
    .from('businesses')
    .select('id, name')
    .eq('owner_id', user.id)

  let allFeedback: any[] = []

  if (businesses && businesses.length > 0) {
    const businessIds = businesses.map(b => b.id)
    
    const { data: feedback } = await supabase
      .from('feedback')
      .select(`
        id,
        rating,
        selected_keywords,
        feedback_text,
        created_at,
        business_id
      `)
      .in('business_id', businessIds)
      .order('created_at', { ascending: false })

    if (feedback) {
      allFeedback = feedback.map(f => ({
        ...f,
        businessName: businesses.find(b => b.id === f.business_id)?.name || 'Unknown'
      }))
    }
  }

  return (
    <div className="max-w-5xl">
      <h1 className="font-serif text-3xl text-cafe-text mb-8">Private Feedback</h1>

      {allFeedback.filter(f => f.feedback_text).length > 0 ? (
        <div className="flex flex-col gap-4">
          {allFeedback
            .filter(f => f.feedback_text)
            .map((entry) => (
              <div key={entry.id} className="bg-cafe-card rounded-xl p-6 border border-cafe-border">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-cafe-accent font-bold text-lg">{'★'.repeat(entry.rating)}</span>
                    <span className="text-cafe-muted text-xs font-semibold">{entry.businessName}</span>
                  </div>
                  <span className="text-cafe-muted text-xs">
                    {new Date(entry.created_at).toLocaleDateString()}
                  </span>
                </div>
                {entry.selected_keywords && entry.selected_keywords.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {entry.selected_keywords.map((kw: string) => (
                      <span key={kw} className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-cafe-chip-bg text-cafe-text">
                        {kw}
                      </span>
                    ))}
                  </div>
                )}
                <p className="text-cafe-text text-sm leading-relaxed">{entry.feedback_text}</p>
              </div>
            ))}
        </div>
      ) : (
        <div className="bg-cafe-card rounded-xl p-8 border border-cafe-border text-center">
          <p className="text-cafe-muted text-sm">No private feedback yet.</p>
        </div>
      )}
    </div>
  )
}
