"use client"
import React from 'react'
import ProfileForm from './components/ProfileForm'

export default function ProfilePage() {
  return (
    <section>
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-black">Profile</h1>
        <div className="text-sm text-gray-600">Manage your account settings</div>
      </header>

      <div className="bg-white p-6 rounded-lg card-hover ft-card">
        <ProfileForm />
      </div>
    </section>
  )
}
