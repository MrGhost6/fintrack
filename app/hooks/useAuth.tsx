"use client"
import { useAuthContext } from '../components/auth/AuthProvider'

export default function useAuth() {
  return useAuthContext()
}
