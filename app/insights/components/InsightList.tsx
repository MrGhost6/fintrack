import React from 'react'

export default function InsightList({ transactions = [] as any[] }: { transactions?: any[] }) {
  if (!transactions.length) return <div className="text-sm text-gray-500">No insights available</div>

  const totalSpent = transactions.filter(t => Number(t.amount) < 0).reduce((s, t) => s + Math.abs(Number(t.amount)), 0)
  const byCategory: Record<string, number> = {}
  for (const t of transactions) {
    const cat = t.category ?? 'Other'
    const amt = Number(t.amount) || 0
    if (amt < 0) byCategory[cat] = (byCategory[cat] || 0) + Math.abs(amt)
  }
  const top = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]
  const insights = [
    `Total spending: ${totalSpent.toLocaleString()}`,
    top ? `Top category: ${top[0]} (${top[1].toLocaleString()})` : null,
  ].filter(Boolean)

  return (
    <div className="space-y-3">
      {insights.map((s, i) => (
        <div key={i} className="p-3 border rounded bg-gray-50">
          {s}
        </div>
      ))}
    </div>
  )
}
