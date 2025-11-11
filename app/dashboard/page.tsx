"use client"
import React, { useEffect, useState } from 'react'
import OverviewCards from './components/OverviewCards'
import SpendingChart from './components/SpendingChart'
import BudgetProgress from './components/BudgetProgress'
import InsightsPanel from './components/InsightsPanel'
import { fetchTransactions } from '../transactions/hooks/useTransactions'
import { fetchBudgets } from '../budgets/hooks/useBudgets'
import useAuth from '../hooks/useAuth'

export default function DashboardPage() {
  const { user } = useAuth()
  const [transactions, setTransactions] = useState<any[]>([])
  const [budgets, setBudgets] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const [txs, bgs] = await Promise.all([fetchTransactions(), fetchBudgets()])
        if (!mounted) return
        // If backend returns global rows, try to filter by user id if possible
        const uid = user?.id ?? user?.user?.id ?? null
        const txsFiltered = Array.isArray(txs) && uid ? txs.filter((t: any) => t.user_id === uid) : (Array.isArray(txs) ? txs : [])
        const bgsFiltered = Array.isArray(bgs) && uid ? bgs.filter((b: any) => b.user_id === uid) : (Array.isArray(bgs) ? bgs : [])
        setTransactions(txsFiltered)
        setBudgets(bgsFiltered)
      } catch (err: any) {
        setError(err?.message ?? String(err))
      } finally {
        if (mounted) setLoading(false)
      }
    }

    load()
    return () => { mounted = false }
  }, [user])

  return (
    <section className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-black">Dashboard</h1>
          <div className="text-sm text-gray-600">Overview • November 2025</div>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-sm px-3 py-1 rounded border text-black">This month</button>
          <button className="text-sm px-3 py-1 rounded border text-black">Last 3 months</button>
        </div>
      </header>

      {error && <div className="text-red-600">{error}</div>}

      <OverviewCards transactions={transactions} budgets={budgets} loading={loading} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg card-hover ft-card">
          <h2 className="text-lg font-semibold mb-4 text-black">Spending</h2>
          <SpendingChart transactions={transactions} />
        </div>

        <div className="bg-white p-6 rounded-lg card-hover ft-card">
          <h2 className="text-lg font-semibold mb-4 text-black">Budgets</h2>
          <BudgetProgress budgets={budgets} transactions={transactions} />
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg card-hover ft-card">
        <h2 className="text-lg font-semibold mb-4">AI Insights</h2>
        <InsightsPanel transactions={transactions} />
      </div>
    </section>
  )
}
