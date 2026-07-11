'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
      router.refresh()
    }
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-5">
      <div className="bg-cafe-card rounded-3xl p-8 w-full max-w-[400px] shadow-[0_20px_60px_rgba(61,44,30,0.08)] flex flex-col gap-6">
        <header className="text-center">
          <h1 className="font-serif text-2xl text-cafe-text">Owner Login</h1>
          <p className="text-cafe-muted text-sm mt-2">Access your ReviewQR dashboard</p>
        </header>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-cafe-muted text-xs font-semibold uppercase tracking-wide">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-cafe-bg rounded-xl p-3.5 text-sm outline-none border-2 border-cafe-border focus:border-cafe-accent transition-all"
              placeholder="you@cafemocha.com"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-cafe-muted text-xs font-semibold uppercase tracking-wide">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-cafe-bg rounded-xl p-3.5 text-sm outline-none border-2 border-cafe-border focus:border-cafe-accent transition-all"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-cafe-chip-active text-xs text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-cafe-btn text-white font-bold text-sm tracking-wide transition-all active:scale-[0.98] shadow-[0_6px_20px_rgba(74,55,40,0.2)] disabled:opacity-60 disabled:cursor-not-allowed mt-2"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </main>
  )
}