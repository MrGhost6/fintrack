"use client"
import React from 'react'
import Link from 'next/link'
import useAuth from '../../hooks/useAuth'

export default function Navbar() {
  const { user, signOut } = useAuth()

  async function handleSignOut() {
    await signOut()
    // page refresh or navigation could be added, but supabase listener will update state
  }

  return (
    <header className="bg-white/90 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg tracking-tight text-black">FinTrack</Link>

        <nav className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm text-gray-700 hover:text-black transition">Dashboard</Link>
          <Link href="/transactions" className="text-sm text-gray-700 hover:text-black transition">Transactions</Link>
          <Link href="/budgets" className="text-sm text-gray-700 hover:text-black transition">Budgets</Link>
          <Link href="/insights" className="text-sm text-gray-700 hover:text-black transition">Insights</Link>
          <Link href="/profile" className="text-sm text-gray-700 hover:text-black transition">Profile</Link>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-700">{user.email}</span>
              <button onClick={handleSignOut} className="text-sm text-gray-600 px-3 py-1 rounded hover:bg-gray-100 transition">Sign out</button>
            </div>
          ) : (
            <>
              <Link href="/login" className="text-sm text-gray-700 px-3 py-1 rounded hover:bg-gray-100 transition">Login</Link>
              <Link href="/register" className="text-sm bg-blue-600 text-white px-3 py-1 rounded shadow-sm hover:brightness-95 transition">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
