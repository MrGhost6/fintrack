"use client"
import React, { useState } from 'react'
import { addTransaction } from '../hooks/useTransactions'
import useAuth from '../../hooks/useAuth'

export default function TransactionForm() {
  const { user } = useAuth()
  const [type, setType] = useState<'income' | 'expense'>('expense')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [date, setDate] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const payload: any = { type, amount: parseFloat(amount), category, date }
      // attach user id when available
      const uid = user?.id ?? user?.user?.id ?? null
      if (uid) payload.user_id = uid
      await addTransaction(payload)
      // lightweight success UX; in a full app we'd refresh the list
      alert('Transaction added')
      setAmount('')
      setCategory('')
      setDate('')
      // notify other parts of the app to refresh transactions
      try {
        window.dispatchEvent(new CustomEvent('transactions:updated'))
      } catch (e) {}
    } catch (err: any) {
      console.error(err)
      alert('Failed to add transaction: ' + (err.message || err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-700">Amount</label>
        <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" step="0.01" required className="mt-1 w-full border rounded px-3 py-2 ft-input" />
      </div>

      <div>
        <label className="block text-sm text-gray-700">Category</label>
        <input value={category} onChange={(e) => setCategory(e.target.value)} type="text" required className="mt-1 w-full border rounded px-3 py-2 ft-input" />
      </div>

      <div>
        <label className="block text-sm text-gray-700">Type</label>
        <select value={type} onChange={(e) => setType(e.target.value as any)} className="mt-1 w-full border rounded px-3 py-2">
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>

      <div>
        <label className="block text-sm text-gray-700">Date</label>
        <input value={date} onChange={(e) => setDate(e.target.value)} type="date" required className="mt-1 w-full border rounded px-3 py-2 ft-input" />
      </div>

      <div className="flex justify-end">
        <button disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">{loading ? 'Adding…' : 'Add'}</button>
      </div>
    </form>
  )
}
