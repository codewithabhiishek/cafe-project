'use client'

import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'

const BASE_URL = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'

export default function SettingsPage() {
  const [slug] = useState('cafe-mocha')
  const reviewUrl = `${BASE_URL}/r/${slug}`
  const [copied, setCopied] = useState(false)

  const copyLink = async () => {
    await navigator.clipboard.writeText(reviewUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="font-serif text-3xl text-cafe-text">Settings & QR Code</h1>
        <p className="text-cafe-muted text-sm mt-1">Manage your review page and download your QR code.</p>
      </div>

      {/* QR Card */}
      <div className="bg-cafe-card rounded-2xl p-8 border border-cafe-border shadow-[0_2px_12px_rgba(61,44,30,0.06)] flex flex-col items-center gap-6">
        <div>
          <h2 className="font-serif text-xl text-cafe-text text-center mb-1">Your QR Code</h2>
          <p className="text-cafe-muted text-xs text-center">Customers scan this to leave a review</p>
        </div>

        {/* QR Code */}
        <div className="bg-white p-5 rounded-2xl shadow-[0_4px_20px_rgba(61,44,30,0.08)] border border-cafe-border">
          <QRCodeSVG
            value={reviewUrl}
            size={200}
            bgColor="#FFFFFF"
            fgColor="#3D2C1E"
            level="H"
          />
        </div>

        {/* URL display */}
        <div className="w-full flex items-center gap-2 bg-cafe-bg rounded-xl border border-cafe-border p-3">
          <span className="text-cafe-text text-sm truncate flex-1">{reviewUrl}</span>
          <button
            onClick={copyLink}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
              copied
                ? 'bg-cafe-success text-white'
                : 'bg-cafe-btn text-white hover:opacity-90'
            }`}
          >
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>

        {/* Instructions */}
        <div className="w-full bg-cafe-chip-bg rounded-xl p-4 border border-cafe-border">
          <h3 className="text-cafe-text text-sm font-semibold mb-2">How to use</h3>
          <ol className="text-cafe-muted text-xs space-y-1.5 list-decimal list-inside">
            <li>Print this QR code and display it on your tables, receipts, or counter.</li>
            <li>Customers scan it with their phone camera.</li>
            <li>They are taken directly to your review page.</li>
            <li>Happy customers are guided to leave a Google review.</li>
            <li>Unhappy customers submit private feedback to you.</li>
          </ol>
        </div>
      </div>

      {/* Business Info (read-only for now) */}
      <div className="bg-cafe-card rounded-2xl p-6 border border-cafe-border shadow-[0_2px_12px_rgba(61,44,30,0.06)]">
        <h2 className="font-serif text-lg text-cafe-text mb-4">Business Info</h2>
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-cafe-muted text-xs font-semibold uppercase tracking-wide block mb-1.5">Business Name</label>
            <input
              readOnly
              defaultValue="Cafe Mocha"
              className="w-full bg-cafe-bg rounded-xl p-3.5 text-sm border-2 border-cafe-border text-cafe-text"
            />
          </div>
          <div>
            <label className="text-cafe-muted text-xs font-semibold uppercase tracking-wide block mb-1.5">Review Page Slug</label>
            <input
              readOnly
              defaultValue="cafe-mocha"
              className="w-full bg-cafe-bg rounded-xl p-3.5 text-sm border-2 border-cafe-border text-cafe-muted font-mono"
            />
          </div>
          <div>
            <label className="text-cafe-muted text-xs font-semibold uppercase tracking-wide block mb-1.5">Google Place ID</label>
            <input
              readOnly
              defaultValue="ChIJN1t_tDeuEmsRUsoyG83frY4"
              className="w-full bg-cafe-bg rounded-xl p-3.5 text-sm border-2 border-cafe-border text-cafe-muted font-mono"
            />
          </div>
        </div>
        <p className="text-cafe-muted text-xs mt-4">Business settings editing will be available when Supabase is connected.</p>
      </div>
    </div>
  )
}
