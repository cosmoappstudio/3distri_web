import { NextResponse, type NextRequest } from "next/server";

/**
 * Next.js 16+ — önceki `middleware.ts` yerine `proxy.ts`.
 * Edge'de Supabase yok; `x-pathname` güvenilir gerçek URL için (admin layout).
 */
export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
