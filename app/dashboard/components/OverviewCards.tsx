import React from 'react'

type Props = {
  transactions?: any[]
  budgets?: any[]
  loading?: boolean
}

export default function OverviewCards({ transactions = [], budgets = [], loading = false }: Props) {
  // compute simple totals
  const income = transactions
    .filter((t) => Number(t.amount) > 0)
    .reduce((s, t) => s + Number(t.amount), 0)
  const expenses = transactions
    .filter((t) => Number(t.amount) < 0)
    .reduce((s, t) => s + Math.abs(Number(t.amount)), 0)
  const balance = income - expenses

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow ft-card">Loading…</div>
        <div className="p-4 bg-white rounded shadow ft-card">&nbsp;</div>
        <div className="p-4 bg-white rounded shadow ft-card">&nbsp;</div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="p-4 bg-white rounded shadow ft-card">
        <div className="text-sm text-gray-500">Income</div>
        <div className="text-2xl font-semibold text-black">{income.toLocaleString()}</div>
        <div className="text-sm text-green-600">{transactions.length ? '+5% vs last month' : ''}</div>
      </div>

      <div className="p-4 bg-white rounded shadow ft-card">
        <div className="text-sm text-gray-500">Expenses</div>
        <div className="text-2xl font-semibold text-black">{expenses.toLocaleString()}</div>
        <div className="text-sm text-red-600">{transactions.length ? '-2% vs last month' : ''}</div>
      </div>

      <div className="p-4 bg-white rounded shadow ft-card">
        <div className="text-sm text-gray-500">Balance</div>
        <div className="text-2xl font-semibold text-black">{balance.toLocaleString()}</div>
        <div className="text-sm text-gray-600">Available this month</div>
      </div>
    </div>
  )
}
