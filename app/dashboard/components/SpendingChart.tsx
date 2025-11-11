import React from 'react'

type Props = {
  transactions?: any[]
}

export default function SpendingChart({ transactions = [] }: Props) {
  // simple aggregate by category (assumes transactions have category and amount)
  const byCategory: Record<string, number> = {}
  for (const t of transactions) {
    const cat = t.category ?? 'Other'
    const amt = Number(t.amount) || 0
    // treat positive as income, negative as spend; we want spend
    byCategory[cat] = (byCategory[cat] || 0) + (amt < 0 ? Math.abs(amt) : 0)
  }

  const entries = Object.entries(byCategory).sort((a, b) => b[1] - a[1])

  if (!transactions.length) {
    return (
      <div className="h-64 flex items-center justify-center border border-dashed border-gray-200 rounded">
        <div className="text-center text-gray-500">No spending data yet</div>
      </div>
    )
  }

  return (
    <div>
      <div className="h-64 border rounded overflow-auto p-2">
        {entries.map(([cat, amt]) => (
          <div key={cat} className="flex justify-between py-1">
            <div className="text-sm text-gray-700">{cat}</div>
            <div className="text-sm font-medium">{amt.toLocaleString()}</div>
          </div>
        ))}
      </div>
      <div className="text-xs text-gray-500 mt-2">Showing spending per category</div>
    </div>
  )
}
