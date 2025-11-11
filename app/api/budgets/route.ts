import { NextResponse } from 'next/server'

export async function GET() {
  const sample = [
    { id: 1, category: 'Groceries', limit: 400, spent: 216 },
    { id: 2, category: 'Transport', limit: 120, spent: 36 },
  ]
  return NextResponse.json(sample)
}

export async function POST(req: Request) {
  const body = await req.json()
  return NextResponse.json({ ok: true, data: body })
}
