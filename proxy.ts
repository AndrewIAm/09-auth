import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { parseSetCookie } from 'cookie';
import { checkSession } from '@/lib/api/serverApi';

const privateRoutes = ['/profile', '/notes'];
const publicRoutes = ['/sign-in', '/sign-up'];

function matchesRoute(pathname: string, routes: string[]) {
  return routes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;
  const refreshToken = cookieStore.get('refreshToken')?.value;
  let isAuthenticated = Boolean(accessToken);
  let refreshedCookies: string[] = [];

  if (!accessToken && refreshToken) {
    const sessionResponse = await checkSession(cookieStore.toString());
    isAuthenticated = sessionResponse.data.success;
    const setCookie = sessionResponse.headers['set-cookie'];
    refreshedCookies = Array.isArray(setCookie) ? setCookie : setCookie ? [setCookie] : [];
  }

  let response: NextResponse;

  if (!isAuthenticated && matchesRoute(pathname, privateRoutes)) {
    response = NextResponse.redirect(new URL('/sign-in', request.url));
  } else if (isAuthenticated && matchesRoute(pathname, publicRoutes)) {
    response = NextResponse.redirect(new URL('/', request.url));
  } else {
    response = NextResponse.next();
  }

  for (const cookieString of refreshedCookies) {
    const { name, value, ...options } = parseSetCookie(cookieString);
    if (value !== undefined) {
      response.cookies.set(name, value, options);
    }
  }

  return response;
}

export const config = {
  matcher: ['/profile/:path*', '/notes/:path*', '/sign-in', '/sign-up'],
};
