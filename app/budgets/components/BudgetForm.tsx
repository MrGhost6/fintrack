"use client"
import React, { useState } from 'react'
import { addBudget } from '../hooks/useBudgets'

export default function BudgetForm() {
  const [category, setCategory] = useState('')
  const [limit, setLimit] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      await addBudget({ category, limit: parseFloat(limit) })
      alert('Budget saved')
      setCategory('')
      setLimit('')
    } catch (err: any) {
      console.error(err)
      alert('Failed to save budget: ' + (err.message || err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-700">Category</label>
        <input value={category} onChange={(e) => setCategory(e.target.value)} name="category" type="text" required className="mt-1 w-full border rounded px-3 py-2 ft-input" />
      </div>

      <div>
        <label className="block text-sm text-gray-700">Monthly limit</label>
        <input value={limit} onChange={(e) => setLimit(e.target.value)} name="limit" type="number" step="0.01" required className="mt-1 w-full border rounded px-3 py-2 ft-input" />
      </div>

      <div className="flex justify-end">
        <button disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">{loading ? 'Saving…' : 'Save'}</button>
      </div>
    </form>
  )
}
