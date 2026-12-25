import { NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME, verifySessionToken } from './lib/auth';

export async function middleware(request) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);
  const isAdmin = Boolean(session && session.user?.role === 'admin');
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    if (!isAdmin) {
      const response = NextResponse.redirect(new URL('/admin/login', request.url));
      if (token) {
        response.cookies.delete(SESSION_COOKIE_NAME);
      }
      return response;
    }
  }

  if (pathname.startsWith('/admin/login') && isAdmin) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
