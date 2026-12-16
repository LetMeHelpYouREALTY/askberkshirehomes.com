import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const hostname = request.headers.get("host") || "";
  const pathname = request.nextUrl.pathname;

  // Forward pathname on the *request* so root generateMetadata can read it via headers().
  // Response-only headers are not visible to Server Components.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-domain", hostname);
  requestHeaders.set("x-pathname", pathname);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  response.headers.set("x-domain", hostname);
  response.headers.set("x-pathname", pathname);

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|opengraph-image|twitter-image|favicon|images|videos|robots|sitemap).*)",
  ],
};
