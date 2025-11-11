/**
 * Supabase client helper.
 *
 * Note: this file uses a dynamic import so your project doesn't fail to build
 * when `@supabase/supabase-js` is not yet installed. To use Supabase features
 * install the package and set the environment variables in `.env.local`:
 *
 * NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
 * NEXT_PUBLIC_SUPABASE_ANON_KEY=your-public-anon-key
 *
 * Example usage:
 * const supabase = await getSupabaseClient()
 * if (supabase) { const { data } = await supabase.from('transactions').select('*') }
 */

export async function getSupabaseClient() {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (!url || !key) return null

    // cache client on global to avoid recreating
    const globalObj = (globalThis as any)
    if (globalObj.__supabase) return globalObj.__supabase

    const { createClient } = await import('@supabase/supabase-js')
    const supabase = createClient(url, key)
    globalObj.__supabase = supabase
    return supabase
  } catch (err) {
    // If the package isn't installed or import fails, return null so callers can fallback
    // and we avoid crashing the app during development.
    // eslint-disable-next-line no-console
    console.warn('Supabase client not available:', err)
    return null
  }
}

export default getSupabaseClient
