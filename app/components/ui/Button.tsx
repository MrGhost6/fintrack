"use client"
import React from 'react'

type Props = {
  children: React.ReactNode
  variant?: 'default' | 'ghost'
  onClick?: () => void
}

export default function Button({ children, variant = 'default', onClick }: Props) {
  const base = 'px-4 py-2 rounded-lg font-medium transition-transform inline-flex items-center justify-center'
  const primary = `${base} bg-blue-600 text-white shadow-sm hover:translate-y-[-1px] hover:brightness-95`
  const ghost = `${base} border border-gray-200 bg-white text-gray-800 hover:shadow-sm`
  return (
    <button type="button" onClick={onClick} className={variant === 'ghost' ? ghost : primary}>
      {children}
    </button>
  )
}
