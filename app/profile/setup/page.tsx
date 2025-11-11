"use client"
import React from 'react'
import ProfileForm from '../components/ProfileForm'

export default function ProfileSetupPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-12">
      <div className="w-full max-w-3xl">
        <ProfileForm />
      </div>
    </div>
  )
}
