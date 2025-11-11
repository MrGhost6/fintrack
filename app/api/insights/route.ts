import { NextResponse } from 'next/server'

export async function GET() {
  const sample = [
    { id: 1, content: 'You spent 22% more on dining out this month.' },
    { id: 2, content: 'Groceries are within budget. Good job!' },
  ]
  return NextResponse.json(sample)
}
