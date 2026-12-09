import { NextRequest, NextResponse } from 'next/server';
import { checkSession } from '@/lib/api/serverApi';

const privateRoutes = ['/profile', '/notes'];
const publicRoutes = ['/sign-in', '/sign-up'];

function matchesRoute(pathname: string, routes: string[]) {
  return routes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  let isAuthenticated = false;

  try {
    isAuthenticated = await checkSession();
  } catch {
    isAuthenticated = false;
  }

  if (!isAuthenticated && matchesRoute(pathname, privateRoutes)) {
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  if (isAuthenticated && matchesRoute(pathname, publicRoutes)) {
    return NextResponse.redirect(new URL('/profile', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/profile/:path*', '/notes/:path*', '/sign-in', '/sign-up'],
};
