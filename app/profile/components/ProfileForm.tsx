"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import getSupabaseClient from '../../../lib/supabaseClient'
import useAuth from '../../hooks/useAuth'

const AGE_RANGES = ['18-25', '26-35', '36-45', '46+']
const CURRENCIES = ['USD', 'MAD', 'EUR']
const EMPLOYMENT = ['Student', 'Employed', 'Freelancer', 'Unemployed']
const SPENDING_PATTERNS = ['Frequent small purchases', 'Big monthly spends', 'Balanced']
const SPENDING_CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Subscriptions', 'Housing', 'Health']
const SAVING_HABITS = ['Never', 'Occasionally', 'Regularly', 'Strictly every month']
const FINANCIAL_GOALS = ['Save for travel', 'Build emergency fund', 'Reduce debt', 'Track expenses']
const GOAL_TIMELINES = ['3 months', '6 months', '1 year', 'More than 1 year']

export default function ProfileForm() {
  const router = useRouter()
  const { user } = useAuth()

  const [fullName, setFullName] = useState(user?.user_metadata?.full_name ?? user?.full_name ?? '')
  const [ageRange, setAgeRange] = useState(AGE_RANGES[0])
  const [currency, setCurrency] = useState(CURRENCIES[0])
  const [monthlyIncome, setMonthlyIncome] = useState<number | ''>('')
  const [employmentStatus, setEmploymentStatus] = useState(EMPLOYMENT[1])
  const [spendingPattern, setSpendingPattern] = useState(SPENDING_PATTERNS[2])
  const [topCategories, setTopCategories] = useState<string[]>([])
  const [savingHabit, setSavingHabit] = useState(SAVING_HABITS[1])
  const [financialGoal, setFinancialGoal] = useState(FINANCIAL_GOALS[0])
  const [targetSavings, setTargetSavings] = useState<number | ''>('')
  const [goalTimeline, setGoalTimeline] = useState(GOAL_TIMELINES[0])
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [aiRecommendations, setAiRecommendations] = useState(true)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function toggleCategory(cat: string) {
    setTopCategories((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const supabase = await getSupabaseClient()
      const payload = {
        user_id: user?.id ?? user?.user?.id ?? null,
        full_name: fullName,
        age_range: ageRange,
        currency,
        monthly_income: monthlyIncome === '' ? null : Number(monthlyIncome),
        employment_status: employmentStatus,
        spending_pattern: spendingPattern,
        top_spending_categories: topCategories,
        saving_habit: savingHabit,
        financial_goal: financialGoal,
        target_savings: targetSavings === '' ? null : Number(targetSavings),
        goal_timeline: goalTimeline,
        notifications_enabled: notificationsEnabled,
        ai_recommendations: aiRecommendations,
      }

      if (supabase) {
        const { data, error } = await supabase.from('user_profiles').upsert(payload, { onConflict: 'user_id' })
        if (error) throw error
      } else {
        // fallback to local API
        await fetch('/api/profile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      }

      // redirect to dashboard after saving
      router.push('/dashboard')
    } catch (err: any) {
      setError(err?.message ?? String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow ft-card space-y-4">
      <h3 className="text-lg font-semibold">Tell us about your finances</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-700">Full name</label>
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1 w-full border rounded px-3 py-2 ft-input" />
        </div>

        <div>
          <label className="block text-sm text-gray-700">Age range</label>
          <select value={ageRange} onChange={(e) => setAgeRange(e.target.value)} className="mt-1 w-full border rounded px-3 py-2 ft-input">
            {AGE_RANGES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-700">Default currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="mt-1 w-full border rounded px-3 py-2 ft-input">
            {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-700">Monthly income</label>
          <input value={monthlyIncome as any} onChange={(e) => setMonthlyIncome(e.target.value === '' ? '' : Number(e.target.value))} type="number" min="0" className="mt-1 w-full border rounded px-3 py-2 ft-input" />
        </div>

        <div>
          <label className="block text-sm text-gray-700">Employment status</label>
          <select value={employmentStatus} onChange={(e) => setEmploymentStatus(e.target.value)} className="mt-1 w-full border rounded px-3 py-2 ft-input">
            {EMPLOYMENT.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-700">Spending pattern</label>
          <select value={spendingPattern} onChange={(e) => setSpendingPattern(e.target.value)} className="mt-1 w-full border rounded px-3 py-2 ft-input">
            {SPENDING_PATTERNS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm text-gray-700">Top spending categories</label>
          <div className="flex flex-wrap gap-2 mt-2">
            {SPENDING_CATEGORIES.map((c) => (
              <button type="button" key={c} onClick={() => toggleCategory(c)} className={`px-3 py-1 rounded border ${topCategories.includes(c) ? 'bg-blue-600 text-white' : 'bg-white'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-700">Saving habit</label>
          <select value={savingHabit} onChange={(e) => setSavingHabit(e.target.value)} className="mt-1 w-full border rounded px-3 py-2 ft-input">
            {SAVING_HABITS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-700">Financial goal</label>
          <select value={financialGoal} onChange={(e) => setFinancialGoal(e.target.value)} className="mt-1 w-full border rounded px-3 py-2 ft-input">
            {FINANCIAL_GOALS.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-700">Target savings</label>
          <input value={targetSavings as any} onChange={(e) => setTargetSavings(e.target.value === '' ? '' : Number(e.target.value))} type="number" min="0" className="mt-1 w-full border rounded px-3 py-2 ft-input" />
        </div>

        <div>
          <label className="block text-sm text-gray-700">Goal timeline</label>
          <select value={goalTimeline} onChange={(e) => setGoalTimeline(e.target.value)} className="mt-1 w-full border rounded px-3 py-2 ft-input">
            {GOAL_TIMELINES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className="md:col-span-2 flex items-center gap-4">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={notificationsEnabled} onChange={(e) => setNotificationsEnabled(e.target.checked)} />
            <span className="text-sm text-gray-700">Receive spending alerts and tips</span>
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" checked={aiRecommendations} onChange={(e) => setAiRecommendations(e.target.checked)} />
            <span className="text-sm text-gray-700">Allow AI recommendations</span>
          </label>
        </div>
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}

      <div className="flex items-center justify-end gap-3">
        <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">{loading ? 'Saving…' : 'Save & continue'}</button>
      </div>
    </form>
  )
}
