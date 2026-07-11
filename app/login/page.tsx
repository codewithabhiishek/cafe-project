'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Mock login for local testing - will be replaced with Supabase auth
    if (email && password) {
      // Simulate successful login
      console.log('Login attempt:', email)
      router.push('/dashboard')
    } else {
      setError('Please enter email and password')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-cafe-card rounded-3xl p-8 w-full max-w-md shadow-[0_20px_60px_rgba(61,44,30,0.08)]">
        <header className="text-center mb-8">
          <div className="text-5xl mb-4">☕️</div>
          <h1 className="font-serif text-3xl text-cafe-text">ReviewQR</h1>
          <p className="text-cafe-muted text-sm mt-2">Sign in to manage your business</p>
        </header>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label htmlFor="email" className="block text-cafe-muted text-sm font-semibold mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-cafe-bg border-2 border-cafe-border text-cafe-text outline-none focus:border-cafe-accent transition-colors"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-cafe-muted text-sm font-semibold mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-cafe-bg border-2 border-cafe-border text-cafe-text outline-none focus:border-cafe-accent transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <p className="text-cafe-chip-active text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-cafe-btn text-white font-bold text-sm tracking-wide transition-all active:scale-[0.98] shadow-[0_6px_20px_rgba(74,55,40,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-cafe-muted text-xs text-center mt-6">
          For local testing, use any email/password combination.
        </p>
      </div>
    </div>
  )
}
