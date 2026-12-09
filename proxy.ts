import { NextRequest, NextResponse } from 'next/server';
import { parseSetCookie } from 'cookie';
import { checkSession } from '@/lib/api/serverApi';

const privateRoutes = ['/profile', '/notes'];
const publicRoutes = ['/sign-in', '/sign-up'];

function matchesRoute(pathname: string, routes: string[]) {
  return routes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get('accessToken')?.value;
  const refreshToken = request.cookies.get('refreshToken')?.value;
  let isAuthenticated = Boolean(accessToken);
  let refreshedCookies: string[] = [];

  if (!accessToken && refreshToken) {
    const sessionResponse = await checkSession(request.headers.get('cookie') ?? '');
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
    const cookie = parseSetCookie(cookieString);
    if (cookie.value !== undefined) {
      response.cookies.set(cookie.name, cookie.value, cookie);
    }
  }

  return response;
}

export const config = {
  matcher: ['/profile/:path*', '/notes/:path*', '/sign-in', '/sign-up'],
};
