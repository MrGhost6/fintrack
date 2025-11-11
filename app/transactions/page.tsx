"use client"
import React, { useEffect, useState } from 'react'
import TransactionForm from './components/TransactionForm'
import TransactionTable from './components/TransactionTable'
import { fetchTransactions } from './hooks/useTransactions'
import useAuth from '../hooks/useAuth'

export default function TransactionsPage() {
  const { user } = useAuth()
  const [transactions, setTransactions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchTransactions()
      const uid = user?.id ?? user?.user?.id ?? null
      const filtered = Array.isArray(data) && uid ? data.filter((t: any) => t.user_id === uid) : (Array.isArray(data) ? data : [])
      setTransactions(filtered)
    } catch (err: any) {
      setError(err?.message ?? String(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [user])
  useEffect(() => {
    function onUpdated() { load() }
    window.addEventListener('transactions:updated', onUpdated as EventListener)
    return () => window.removeEventListener('transactions:updated', onUpdated as EventListener)
  }, [])

  return (
    <section className="space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-black">Transactions</h1>
        <div className="text-sm text-gray-600">Manage your income and expenses</div>
      </header>

      {error && <div className="text-red-600">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white p-6 rounded-lg card-hover ft-card">
          <h2 className="text-lg font-semibold mb-4">Add Transaction</h2>
          <TransactionForm />
        </div>

        <div className="lg:col-span-2 bg-white p-6 rounded-lg card-hover ft-card">
          <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
          <TransactionTable transactions={transactions} />
        </div>
      </div>
    </section>
  )
}
