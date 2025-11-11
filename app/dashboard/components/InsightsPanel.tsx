import React from 'react'

type Props = {
  transactions?: any[]
}

export default function InsightsPanel({ transactions = [] }: Props) {
  if (!transactions.length) {
    return <div className="text-sm text-gray-500">No insights available yet</div>
  }

  // Simple insight examples derived from transactions
  const totalSpent = transactions
    .filter((t) => Number(t.amount) < 0)
    .reduce((s, t) => s + Math.abs(Number(t.amount)), 0)

  const byCategory: Record<string, number> = {}
  for (const t of transactions) {
    const cat = t.category ?? 'Other'
    const amt = Number(t.amount) || 0
    if (amt < 0) byCategory[cat] = (byCategory[cat] || 0) + Math.abs(amt)
  }

  const topCat = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]

  const insights: string[] = []
  insights.push(`Total spending in dataset: ${totalSpent.toLocaleString()}`)
  if (topCat) insights.push(`Top spending category: ${topCat[0]} (${topCat[1].toLocaleString()})`)

  return (
    <div className="space-y-3">
      {insights.map((s, i) => (
        <div key={i} className="p-3 border rounded bg-gray-50">
          <div className="text-sm text-gray-700">{s}</div>
        </div>
      ))}
    </div>
  )
}
