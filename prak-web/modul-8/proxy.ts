
import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const session = request.cookies.get("praktikum_session");
  const pathname = request.nextUrl.pathname;

  // Halaman dashboard hanya dapat diakses jika sudah login
  if (pathname.startsWith("/dashboard") && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Pengguna yang sudah login tidak perlu kembali ke login/register
  if (
    (pathname === "/login" || pathname === "/register") &&
    session
  ) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register"],
};
