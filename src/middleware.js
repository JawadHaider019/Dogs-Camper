import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const lower = pathname.toLowerCase();

  // Redirect any legacy URLs referencing removed vehicles (bulli, pepper, white) to /fahrzeugvorstellung (301)
  if (
    !lower.startsWith('/_next') &&
    !lower.startsWith('/api') &&
    (lower.includes('bulli') || lower.includes('pepper') || lower.includes('white'))
  ) {
    const target = request.nextUrl.clone();
    target.pathname = '/fahrzeugvorstellung';
    target.search = '';
    return NextResponse.redirect(target, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
