import React from 'react'

type Props = {
  budgets?: any[]
  transactions?: any[]
}

function BudgetLine({ name, percent, spent }: { name: string; percent: number; spent?: number }) {
  return (
    <div className="mb-4 text-black">
      <div className="flex justify-between mb-1 text-sm">
        <div>{name}</div>
        <div>{percent}%</div>
      </div>
      <div className="w-full bg-gray-100 rounded h-3 overflow-hidden">
        <div className="h-full bg-blue-500" style={{ width: `${percent}%` }} />
      </div>
      {typeof spent === 'number' && <div className="text-xs text-gray-600 mt-1">Spent: {spent.toLocaleString()}</div>}
    </div>
  )
}

export default function BudgetProgress({ budgets = [], transactions = [] }: Props) {
  // budgets expected shape: { id, name, amount }
  // compute spent per budget name by summing transactions with category === budget.name
  const spentBy: Record<string, number> = {}
  for (const t of transactions) {
    const cat = t.category ?? 'Other'
    const amt = Number(t.amount) || 0
    if (amt < 0) spentBy[cat] = (spentBy[cat] || 0) + Math.abs(amt)
  }

  const normalized = (budgets.length ? budgets : []).map((b: any) => {
    const amount = Number(b.amount ?? 0)
    const spent = spentBy[b.name] ?? 0
    const percent = amount > 0 ? Math.min(100, Math.round((spent / amount) * 100)) : 0
    return { name: b.name ?? b.title ?? 'Budget', percent, spent }
  })

  if (!normalized.length) {
    return <div className="text-sm text-gray-500">No budgets set yet</div>
  }

  return (
    <div>
      {normalized.map((b) => (
        <BudgetLine key={b.name} name={b.name} percent={b.percent} spent={b.spent} />
      ))}
    </div>
  )
}
