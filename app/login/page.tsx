"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import useAuth from '../hooks/useAuth'

export default function LoginPage() {
  const router = useRouter()
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const { data, error } = await signIn({ email, password })
    setLoading(false)
    if (error) return setError(error.message ?? String(error))
    // on success, navigate to dashboard
    router.push('/dashboard')
  }

  return (
    <div className="min-h-[72vh] flex items-center justify-center py-12">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* left: welcome / illustration */}
        <div className="hidden md:flex flex-col justify-center px-6">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-black">Welcome back 👋</h2>
            <p className="text-sm text-gray-600 mt-2">Sign in to manage your budgets, track transactions and view AI insights.</p>
          </div>
        </div>

        {/* right: form */}
        <div className="px-6">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg card-hover animate-fade-up ft-card">
            <h2 className="text-2xl font-semibold mb-2 text-black">Sign in to FinTrack</h2>
            <p className="text-sm text-gray-500 mb-6">Use your account to continue</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700">Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} name="email" type="email" required className="mt-1 w-full border rounded px-3 py-2 ft-input" />
              </div>

              <div>
                <label className="block text-sm text-gray-700">Password</label>
                <input value={password} onChange={(e) => setPassword(e.target.value)} name="password" type="password" required className="mt-1 w-full border rounded px-3 py-2 ft-input" />
              </div>

              {error && <div className="text-sm text-red-600">{error}</div>}

              <div className="flex items-center justify-between">
                <button disabled={loading} type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-sm hover:brightness-95 transition">{loading ? 'Signing in…' : 'Sign in'}</button>
                <Link href="/register" className="text-sm text-gray-600 hover:underline">Create an account</Link>
              </div>
            </form>

            <div className="mt-6 text-center text-sm text-gray-500">or continue with</div>
            <div className="mt-3 flex gap-3">
              <button type="button" className="flex-1 border rounded px-3 py-2 text-sm text-black">Google</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

