import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  DEFAULT_WORKSPACE_PATH,
  PUBLIC_HOME_PATH,
  getSafeRedirectPath,
} from "@/lib/auth/client-navigation";
import { AUTH_COOKIE_NAME, verifySessionJwt } from "@/lib/auth/jwt";

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Public website home, auth endpoints, and healthcheck are always accessible without login
  if (
    pathname === PUBLIC_HOME_PATH ||
    pathname.startsWith("/api/auth") ||
    pathname === "/api/health"
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  const session = await verifySessionJwt(token);

  // Logged-in users visiting /login are redirected to target or workspace dashboard
  if (pathname === "/login") {
    if (session) {
      const target = getSafeRedirectPath(request.nextUrl.searchParams.get("redirect"));
      return NextResponse.redirect(new URL(target, request.url));
    }
    return NextResponse.next();
  }

  // Protected API routes return 401 JSON when unauthenticated
  if (pathname.startsWith("/api/")) {
    if (!session) {
      return NextResponse.json({ error: "未登录或登录会话已失效，请重新登录" }, { status: 401 });
    }
    return NextResponse.next();
  }

  // Protected workspace routes redirect to /login when unauthenticated
  if (!session) {
    const loginUrl = new URL("/login", request.url);
    const fullPath = `${pathname}${search}`;
    if (fullPath && fullPath !== DEFAULT_WORKSPACE_PATH) {
      loginUrl.searchParams.set("redirect", fullPath);
    }
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|ico|webp|avif|gif|woff|woff2)$).*)",
  ],
};
