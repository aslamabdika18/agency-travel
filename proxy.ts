import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

// Next.js 16 renamed middleware.ts → proxy.ts and defaults to Node.js runtime.
// Node.js runtime lets us call auth.api.getSession() directly. Combined with
// cookieCache (lib/auth.ts), this validates the signed cookie without a DB
// round-trip for the first 5 minutes after each session refresh.
//
// Role checks (ADMIN / SUPER_ADMIN) are intentionally NOT done here — they
// belong in each Server Component and Server Action. Never rely solely on
// proxy for authorization.
export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    const signInUrl = new URL("/sign-in", request.url);
    signInUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};
