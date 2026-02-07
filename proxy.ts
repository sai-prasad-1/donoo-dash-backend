import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import type { NextRequest } from 'next/server';

async function proxyHandler(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = request.nextUrl;

  // Redirect root to appropriate page based on role
  if (pathname === '/') {
    if (token) {
      if (token.role === 'admin') {
        return NextResponse.redirect(new URL('/dashboard/admin', request.url));
      } else if (token.role === 'kitchen') {
        return NextResponse.redirect(new URL('/dashboard/kitchen', request.url));
      }
      return NextResponse.redirect(new URL('/home', request.url));
    }
    return NextResponse.redirect(new URL('/home', request.url));
  }

  // Protect dashboard routes
  if (pathname.startsWith('/dashboard/admin')) {
    if (!token || token.role !== 'admin') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }
  }

  if (pathname.startsWith('/dashboard/kitchen')) {
    if (!token || token.role !== 'kitchen') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }
  }

  // Redirect authenticated users away from auth pages
  if (token && (pathname === '/login' || pathname === '/register')) {
    if (token.role === 'admin') {
      return NextResponse.redirect(new URL('/dashboard/admin', request.url));
    } else if (token.role === 'kitchen') {
      return NextResponse.redirect(new URL('/dashboard/kitchen', request.url));
    }
    return NextResponse.redirect(new URL('/home', request.url));
  }

  return NextResponse.next();
}

// Export as both named and default for compatibility
export const proxy = proxyHandler;
export default proxyHandler;

export const config = {
  matcher: [
    '/',
    '/login',
    '/register',
    '/dashboard/admin/:path*',
    '/dashboard/kitchen/:path*',
  ],
};
