import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Public routes that don't require auth
const PUBLIC_PATHS = ['/', '/login', '/register']

/**
 * Check for possible Supabase auth cookies. Supabase stores session info in
 * client-side storage by default, but projects often configure cookies.
 * We check a small set of common cookie names; if you use a different name,
 * add it to the COOKIE_NAMES array.
 */
const COOKIE_NAMES = [
  'sb',
  'sb-access-token',
  'sb-refresh-token',
  'sb:token',
  'sb:session',
  'supabase-auth-token',
  'supabase-session',
  // local marker we set after sign-in so middleware can detect auth when Supabase
  // stores session in localStorage instead of cookies
  'ft_auth',
]

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // allow public paths and Next.js internals/_next/static assets
  if (
    PUBLIC_PATHS.includes(pathname) ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/static') ||
    pathname === '/favicon.ico' ||
    pathname.includes('.')) {
    return NextResponse.next()
  }

  // check cookies for any auth token-like cookie
  const cookies = req.cookies
  let hasAuth = false
  for (const name of COOKIE_NAMES) {
    const c = cookies.get(name)
    if (c && c.value) {
      hasAuth = true
      break
    }
  }

  if (!hasAuth) {
    // redirect to login and preserve original url
    const loginUrl = new URL('/login', req.nextUrl.origin)
    loginUrl.searchParams.set('returnTo', pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

// Run middleware for all routes except files and next/static/api
export const config = {
  matcher: ['/((?!_next/static|_next/image|_next|favicon.ico|api|static).*)'],
}
