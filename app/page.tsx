import React from 'react'
import Link from 'next/link'
import Button from './components/ui/Button'

export default function Home() {
  return (
    <section className="max-w-5xl mx-auto py-20">
      <div className="rounded-2xl bg-gradient-to-r from-white to-gray-50 p-10 shadow-md card-hover animate-fade-up">
        <div className="md:flex md:items-center md:justify-between">
          <div className="md:flex-1 md:pr-8">
            <h1 className="text-4xl text-gray-500 md:text-5xl font-extrabold mb-4">FinTrack — Know Your Money, Own Your Future</h1>
            <p className="text-lg text-gray-900 mb-6">
              Track income & expenses, set budgets, and receive AI-driven insights that help you save smarter and plan better.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/login">
                <Button>Get Started — Login</Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="ghost">View Demo Dashboard</Button>
              </Link>
            </div>
          </div>

          <div className="mt-8 md:mt-0 md:w-80 flex-shrink-0">
            <div className="rounded-lg p-6 bg-white/80 border border-gray-100 shadow-sm animate-float ft-card">
              <div className="text-sm text-gray-900">This month</div>
              <div className="text-2xl text-gray-500 font-semibold mt-2">Balance • $2,420</div>
              <div className="text-sm text-green-600 mt-1">+5% vs last month</div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-lg shadow-sm ft-card">
            <h3 className="font-semibold text-gray-900">Track Transactions</h3>
            <p className="text-sm text-gray-600">Quickly add and categorize income and expenses.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm ft-card">
            <h3 className="font-semibold text-gray-900">Set Budgets</h3>
            <p className="text-sm text-gray-600">Create category budgets and monitor progress.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm ft-card">
            <h3 className="font-semibold text-gray-900">AI Insights</h3>
            <p className="text-sm text-gray-600">Get automated recommendations to optimize spending.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
