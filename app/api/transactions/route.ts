import { NextResponse } from 'next/server'

export async function GET() {
  // stubbed response — replace with Supabase or DB access
  const sample = [
    { id: 1, date: '2025-11-05', category: 'Groceries', amount: -72.5 },
    { id: 2, date: '2025-11-02', category: 'Salary', amount: 3000 },
  ]
  return NextResponse.json(sample)
}

export async function POST(req: Request) {
  // accept and echo back; validation and DB save will be added later
  const body = await req.json()
  return NextResponse.json({ ok: true, data: body })
}
