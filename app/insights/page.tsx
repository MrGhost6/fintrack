"use client"
import React, { useEffect, useState } from 'react'
import InsightList from './components/InsightList'
import { fetchTransactions } from '../transactions/hooks/useTransactions'
import useAuth from '../hooks/useAuth'

export default function InsightsPage() {
  const { user } = useAuth()
  const [transactions, setTransactions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const txs = await fetchTransactions()
      const uid = user?.id ?? user?.user?.id ?? null
      const filtered = Array.isArray(txs) && uid ? txs.filter((t: any) => t.user_id === uid) : (Array.isArray(txs) ? txs : [])
      setTransactions(filtered)
    } catch (err: any) {
      setError(err?.message ?? String(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [user])

  return (
    <section>
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-black">Insights</h1>
        <div className="text-sm text-gray-600">AI-driven suggestions</div>
      </header>

      {error && <div className="text-red-600">{error}</div>}

      <div className="bg-white p-6 rounded-lg card-hover ft-card">
        <InsightList transactions={transactions} />
      </div>
    </section>
  )
}
