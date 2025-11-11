import React from 'react'

export default function TransactionTable({ transactions = [] as any[] }: { transactions?: any[] }) {
  return (
    <div>
      <table className="w-full table-auto text-sm">
        <thead>
          <tr className="text-left text-gray-600">
            <th className="pb-2">Date</th>
            <th className="pb-2">Category</th>
            <th className="pb-2">Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id ?? `${t.date}-${t.category}-${t.amount}`} className="border-t">
              <td className="py-3">{t.date}</td>
              <td className="py-3">{t.category}</td>
              <td className={`py-3 ${Number(t.amount) < 0 ? 'text-red-600' : 'text-green-600'}`}>${Math.abs(Number(t.amount) || 0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
