import getSupabaseClient from '../../../lib/supabaseClient'

export async function fetchTransactions() {
  const supabase = await getSupabaseClient()
  if (supabase) {
    const { data, error } = await supabase.from('transactions').select('*').order('date', { ascending: false })
    if (error) throw error
    return data
  }

  // fallback to local API
  const res = await fetch('/api/transactions')
  if (!res.ok) throw new Error('Failed to fetch transactions')
  return res.json()
}

export async function addTransaction(payload: any) {
  const supabase = await getSupabaseClient()
  if (supabase) {
    const { data, error } = await supabase.from('transactions').insert(payload).select()
    if (error) throw error
    return data
  }

  // fallback to local API
  const res = await fetch('/api/transactions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Failed to add transaction')
  return res.json()
}
