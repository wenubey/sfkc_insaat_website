import { NextRequest, NextResponse } from "next/server";
import { isAuthenticatedFromCookieHeader } from "@/lib/auth";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/admin/login") return NextResponse.next();

  const authed = await isAuthenticatedFromCookieHeader(req.headers.get("cookie"));
  if (authed) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = "/admin/login";
  url.searchParams.set("next", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*"],
};
