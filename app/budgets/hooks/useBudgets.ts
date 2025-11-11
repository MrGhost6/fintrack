import getSupabaseClient from '../../../lib/supabaseClient'

export async function fetchBudgets() {
  const supabase = await getSupabaseClient()
  if (supabase) {
    const { data, error } = await supabase.from('budgets').select('*')
    if (error) throw error
    return data
  }

  const res = await fetch('/api/budgets')
  if (!res.ok) throw new Error('Failed to fetch budgets')
  return res.json()
}

export async function addBudget(payload: any) {
  const supabase = await getSupabaseClient()
  if (supabase) {
    const { data, error } = await supabase.from('budgets').insert(payload).select()
    if (error) throw error
    return data
  }

  const res = await fetch('/api/budgets', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Failed to add budget')
  return res.json()
}
