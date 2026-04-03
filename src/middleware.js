import { NextResponse } from 'next/server'
import { verifyToken } from './lib/jwt'

export async function middleware(request) {
  const token = request.cookies.get('jobify_session')?.value
  const { pathname } = request.nextUrl

  const PUBLIC_ROUTES = ['/', '/login', '/register', '/jobs']
  const isPublicRoute = PUBLIC_ROUTES.some(route => pathname === route || pathname.startsWith('/jobs'))

  // If there's no token and trying to access a protected route
  if (!token && !isPublicRoute && !pathname.startsWith('/api') && !pathname.startsWith('/_next')) {
    const loginUrl = new URL('/login', request.url)
    return NextResponse.redirect(loginUrl)
  }

  // If there is a token, decode it
  let payload = null;
  if (token) {
    payload = await verifyToken(token)
  }

  // If token is invalid and going to protected route
  if (!payload && !isPublicRoute && !pathname.startsWith('/api') && !pathname.startsWith('/_next')) {
    const response = NextResponse.redirect(new URL('/login', request.url))
    response.cookies.delete('jobify_session')
    return response
  }

  // Role Based Route Protection
  if (payload) {
    const role = payload.role

    // Redirect authenticated users away from login/register pages
    if (pathname === '/login' || pathname === '/register') {
      if (role === 'STUDENT') return NextResponse.redirect(new URL('/dashboard/student', request.url))
      if (role === 'RECRUITER') return NextResponse.redirect(new URL('/dashboard/recruiter', request.url))
      if (role === 'ADMIN') return NextResponse.redirect(new URL('/admin/dashboard', request.url))
    }

    if (pathname.startsWith('/dashboard/student') && role !== 'STUDENT') {
      return NextResponse.redirect(new URL('/login', request.url))
    }
    if (pathname.startsWith('/dashboard/recruiter') && role !== 'RECRUITER') {
      return NextResponse.redirect(new URL('/login', request.url))
    }
    if (pathname.startsWith('/admin') && role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
