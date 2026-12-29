import { NextResponse } from "next/server";

// Staff routes authenticate inside every handler, including requests that bypass middleware.
export function middleware() {
  const response = NextResponse.next();
  response.headers.set("Cache-Control","private, no-store, max-age=0");
  response.headers.set("X-Robots-Tag","noindex, nofollow, noarchive");
  response.headers.set("Referrer-Policy","no-referrer");
  response.headers.set("Content-Security-Policy","default-src 'self'; script-src 'self' 'unsafe-inline'; connect-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; form-action 'self'; object-src 'none'; base-uri 'none'");
  return response;
}
export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
