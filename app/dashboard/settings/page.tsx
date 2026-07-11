'use client'

import { useState } from 'react'

export default function SettingsPage() {
  const [businessName, setBusinessName] = useState('')
  const [slug, setSlug] = useState('')
  const [googlePlaceId, setGooglePlaceId] = useState('')
  const [message, setMessage] = useState('')

  const handleCreateBusiness = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock implementation for local testing
    console.log('Creating business:', { businessName, slug, googlePlaceId })
    setMessage('Business created! (Mock - connect Supabase to save)')
    setBusinessName('')
    setSlug('')
    setGooglePlaceId('')
  }

  const generateSlug = () => {
    if (businessName) {
      const generated = businessName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
      setSlug(generated)
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-serif text-3xl text-cafe-text mb-8">Settings & QR Code</h1>

      {/* Create Business Form */}
      <div className="bg-cafe-card rounded-xl p-6 border border-cafe-border mb-8">
        <h2 className="font-serif text-xl text-cafe-text mb-4">Add New Business</h2>
        <form onSubmit={handleCreateBusiness} className="flex flex-col gap-4">
          <div>
            <label htmlFor="name" className="block text-cafe-muted text-sm font-semibold mb-2">
              Business Name
            </label>
            <input
              id="name"
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              onBlur={generateSlug}
              className="w-full px-4 py-3 rounded-xl bg-cafe-bg border-2 border-cafe-border text-cafe-text outline-none focus:border-cafe-accent transition-colors"
              placeholder="e.g., Cafe Mocha"
              required
            />
          </div>

          <div>
            <label htmlFor="slug" className="block text-cafe-muted text-sm font-semibold mb-2">
              Public URL Slug
            </label>
            <div className="flex gap-2">
              <input
                id="slug"
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-cafe-bg border-2 border-cafe-border text-cafe-text outline-none focus:border-cafe-accent transition-colors"
                placeholder="cafe-mocha"
                pattern="^[a-z0-9][a-z0-9\-]*[a-z0-9]$"
                required
              />
              <button
                type="button"
                onClick={generateSlug}
                className="px-4 py-3 rounded-xl bg-cafe-chip-bg text-cafe-text font-semibold text-sm hover:bg-cafe-border transition-colors"
              >
                Generate
              </button>
            </div>
            <p className="text-cafe-muted text-xs mt-1">Your review page will be: /r/{slug || 'your-slug'}</p>
          </div>

          <div>
            <label htmlFor="googlePlaceId" className="block text-cafe-muted text-sm font-semibold mb-2">
              Google Place ID (Optional)
            </label>
            <input
              id="googlePlaceId"
              type="text"
              value={googlePlaceId}
              onChange={(e) => setGooglePlaceId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-cafe-bg border-2 border-cafe-border text-cafe-text outline-none focus:border-cafe-accent transition-colors"
              placeholder="ChIJN1t_tDeuEmsRUsoyG83frY4"
            />
            <p className="text-cafe-muted text-xs mt-1">
              Needed to redirect 4-5 star reviews to Google. Find yours on Google Maps.
            </p>
          </div>

          {message && (
            <p className="text-cafe-success text-sm text-center font-semibold">{message}</p>
          )}

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-cafe-btn text-white font-bold text-sm tracking-wide transition-all active:scale-[0.98] shadow-[0_6px_20px_rgba(74,55,40,0.2)]"
          >
            Create Business
          </button>
        </form>
      </div>

      {/* Info Card */}
      <div className="bg-cafe-card rounded-xl p-6 border border-cafe-border">
        <h2 className="font-serif text-lg text-cafe-text mb-3">How it works</h2>
        <ol className="list-decimal list-inside space-y-2 text-cafe-muted text-sm">
          <li>Create your business with a name and slug</li>
          <li>Download or print the QR code for your table tents</li>
          <li>Customers scan and leave feedback</li>
          <li>4-5 stars → Google Review | 1-3 stars → Private feedback to you</li>
        </ol>
      </div>
    </div>
  )
}
