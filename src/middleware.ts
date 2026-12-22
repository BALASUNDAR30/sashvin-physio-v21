import { jwtVerify } from "jose";
import { NextResponse, type NextRequest } from "next/server";

// Gate everything under /admin except the login page. (Pages & actions re-verify the session too.)
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/admin/login")) return NextResponse.next();

  const token = req.cookies.get("sp_admin")?.value;
  const secret = process.env.AUTH_SECRET;
  if (token && secret) {
    try {
      await jwtVerify(token, new TextEncoder().encode(secret));
      const res = NextResponse.next();
      res.headers.set("Cache-Control", "no-store");
      return res;
    } catch {
      /* fall through */
    }
  }
  return NextResponse.redirect(new URL("/admin/login/", req.url));
}

export const config = { matcher: ["/admin/:path*"] };
