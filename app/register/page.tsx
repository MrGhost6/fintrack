"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import useAuth from '../hooks/useAuth'

export default function RegisterPage() {
  const router = useRouter()
  const { signUp } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (password !== confirm) return setError('Passwords do not match')
    setLoading(true)
    const { data, error } = await signUp({ email, password, full_name: name })
  setLoading(false)
  if (error) return setError(error.message ?? String(error))
  // on success, redirect new users to profile setup so we capture their financial profile
  router.push('/profile/setup')
  }

  return (
    <div className="min-h-[72vh] flex items-center justify-center py-12">
      <div className="w-full max-w-2xl bg-white p-8 rounded-2xl border border-gray-100 shadow-lg card-hover animate-fade-up ft-card">
        <h2 className="text-2xl font-semibold mb-2">Create your FinTrack account</h2>
        <p className="text-sm text-gray-500 mb-6">Quickly get started and take control of your finances.</p>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm text-gray-700">Full name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} name="name" type="text" required className="mt-1 w-full border rounded px-3 py-2 ft-input" />
          </div>

          <div>
            <label className="block text-sm text-gray-700">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} name="email" type="email" required className="mt-1 w-full border rounded px-3 py-2 ft-input" />
          </div>

          <div>
            <label className="block text-sm text-gray-700">Phone (optional)</label>
            <input name="phone" type="tel" className="mt-1 w-full border rounded px-3 py-2 ft-input" />
          </div>

          <div>
            <label className="block text-sm text-gray-700">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} name="password" type="password" required className="mt-1 w-full border rounded px-3 py-2 ft-input" />
          </div>

          <div>
            <label className="block text-sm text-gray-700">Confirm password</label>
            <input value={confirm} onChange={(e) => setConfirm(e.target.value)} name="confirm" type="password" required className="mt-1 w-full border rounded px-3 py-2 ft-input" />
          </div>

          {error && <div className="md:col-span-2 text-sm text-red-600">{error}</div>}

          <div className="md:col-span-2 flex items-center justify-between mt-2">
            <button disabled={loading} type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-sm">{loading ? 'Creating…' : 'Create account'}</button>
            <Link href="/login" className="text-sm text-gray-600 hover:underline">Already have an account? Sign in</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
