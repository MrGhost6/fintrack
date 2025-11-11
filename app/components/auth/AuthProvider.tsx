"use client"
import React, { createContext, useContext, useEffect, useState } from 'react'
import getSupabaseClient from '../../../lib/supabaseClient'

type AuthContextShape = {
  user: any | null
  session: any | null
  loading: boolean
  signUp: (opts: { email: string; password: string; full_name?: string }) => Promise<{ data?: any; error?: any }>
  signIn: (opts: { email: string; password: string }) => Promise<{ data?: any; error?: any }>
  signOut: () => Promise<{ error?: any }>
}

const AuthContext = createContext<AuthContextShape | undefined>(undefined)

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any | null>(null)
  const [session, setSession] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    let subscription: any = null

    async function init() {
      const supabase = await getSupabaseClient()
      if (!supabase) {
        if (mounted) setLoading(false)
        return
      }

      try {
        const { data } = await supabase.auth.getSession()
        if (!mounted) return
        setSession(data?.session ?? null)
        setUser(data?.session?.user ?? null)

        const { data: sub } = supabase.auth.onAuthStateChange((_: any, session: any) => {
          setSession(session ?? null)
          setUser(session?.user ?? null)
        })

        subscription = sub?.subscription
      } catch (err) {
        // eslint-disable-next-line no-console
        console.warn('Auth init failed', err)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    init()

    return () => {
      mounted = false
      try { subscription?.unsubscribe?.() } catch (e) {}
    }
  }, [])

  async function signUp({ email, password, full_name }: { email: string; password: string; full_name?: string }) {
    const supabase = await getSupabaseClient()
    if (!supabase) return { error: new Error('Supabase client not available') }

    try {
      const { data, error } = await supabase.auth.signUp(
        { email, password },
        { data: { full_name } }
      )
      // If a session is returned (depends on your Supabase settings), set a small auth marker cookie
      try {
        if (data?.session) {
          // Set a short-lived cookie so middleware can detect authenticated users server-side.
          // This cookie contains no secrets, it's only a presence marker.
          document.cookie = `ft_auth=1; Path=/; Max-Age=${60 * 60}; SameSite=Lax`
        }
      } catch (e) {
        // ignore in non-browser environments
      }
      return { data, error }
    } catch (err) {
      return { error: err }
    }
  }

  async function signIn({ email, password }: { email: string; password: string }) {
    const supabase = await getSupabaseClient()
    if (!supabase) return { error: new Error('Supabase client not available') }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      try {
        if (data?.session) {
          // set a presence cookie so middleware recognizes logged-in users
          document.cookie = `ft_auth=1; Path=/; Max-Age=${60 * 60}; SameSite=Lax`
        }
      } catch (e) {
        // ignore if not in browser
      }
      return { data, error }
    } catch (err) {
      return { error: err }
    }
  }

  async function signOut() {
    const supabase = await getSupabaseClient()
    if (!supabase) return { error: new Error('Supabase client not available') }
    try {
      const { error } = await supabase.auth.signOut()
      try {
        // clear our presence cookie
        document.cookie = 'ft_auth=; Path=/; Max-Age=0; SameSite=Lax'
      } catch (e) {}
      return { error }
    } catch (err) {
      return { error: err }
    }
  }

  return (
    <AuthContext.Provider value={{ user, session, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuthContext must be used inside AuthProvider')
  return ctx
}
