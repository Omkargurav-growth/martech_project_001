import { NextRequest, NextResponse } from "next/server";

const AUTH_PAGES = ["/login"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = request.cookies.get("appwrite-session");
  const mockSession = request.cookies.get("mock-session");
  const isAuthenticated = !!session || !!mockSession;

  // If user is not logged in and trying to access a protected page
  if (!isAuthenticated && !AUTH_PAGES.includes(pathname)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // If user is logged in and trying to access an auth page (like login)
  if (isAuthenticated && AUTH_PAGES.includes(pathname)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
