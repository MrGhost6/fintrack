import React from 'react'

export default function BudgetCard({ name, limit, spent }: { name: string; limit: number; spent: number }) {
  const percent = Math.round((spent / limit) * 100)
  return (
  <div className="p-4 bg-white rounded-lg shadow-sm ft-card">
      <div className="flex items-center justify-between mb-2">
        <div className="font-medium">{name}</div>
        <div className="text-sm text-gray-600">{percent}%</div>
      </div>
      <div className="w-full bg-gray-100 rounded h-3 overflow-hidden">
        <div className="h-full bg-blue-500" style={{ width: `${percent}%` }} />
      </div>
      <div className="mt-2 text-sm text-gray-600">Spent ${spent} of ${limit}</div>
    </div>
  )
}
