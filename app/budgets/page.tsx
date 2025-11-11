"use client"
import React, { useEffect, useState } from 'react'
import BudgetCard from './components/BudgetCard'
import BudgetForm from './components/BudgetForm'
import { fetchBudgets } from './hooks/useBudgets'
import { fetchTransactions } from '../transactions/hooks/useTransactions'
import useAuth from '../hooks/useAuth'

export default function BudgetsPage() {
  const { user } = useAuth()
  const [budgets, setBudgets] = useState<any[]>([])
  const [transactions, setTransactions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const [bgs, txs] = await Promise.all([fetchBudgets(), fetchTransactions()])
      const uid = user?.id ?? user?.user?.id ?? null
      const bFiltered = Array.isArray(bgs) && uid ? bgs.filter((b: any) => b.user_id === uid) : (Array.isArray(bgs) ? bgs : [])
      const tFiltered = Array.isArray(txs) && uid ? txs.filter((t: any) => t.user_id === uid) : (Array.isArray(txs) ? txs : [])
      setBudgets(bFiltered)
      setTransactions(tFiltered)
    } catch (err: any) {
      setError(err?.message ?? String(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [user])

  return (
    <section className="space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-black">Budgets</h1>
        <div className="text-sm text-gray-600">Set monthly budgets for categories</div>
      </header>

      {error && <div className="text-red-600">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white p-6 rounded-lg card-hover ft-card">
          <h2 className="text-lg font-semibold mb-4">New Budget</h2>
          <BudgetForm />
        </div>

        <div className="lg:col-span-2 space-y-4">
          {budgets.length ? budgets.map((b) => (
            <BudgetCard key={b.id ?? b.name} name={b.name ?? b.category} limit={Number(b.amount ?? b.limit ?? 0)} spent={Number(b.spent ?? 0)} />
          )) : <div className="text-sm text-gray-500">No budgets set yet</div>}
        </div>
      </div>
    </section>
  )
}
