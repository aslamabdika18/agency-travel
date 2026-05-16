import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export type Session = typeof auth.$Infer.Session;
export type SessionUser = Session["user"];

// Use in async Server Components and Server Actions to read the current session.
// Returns null when unauthenticated — caller decides whether to redirect.
export async function getSession(): Promise<Session | null> {
  return auth.api.getSession({ headers: await headers() });
}

// Use in protected Server Components that require authentication.
// Redirects to /sign-in (with callbackUrl) instead of returning null.
export async function requireSession(callbackPath?: string): Promise<Session> {
  const session = await getSession();
  if (!session) {
    const url = callbackPath
      ? `/sign-in?callbackUrl=${encodeURIComponent(callbackPath)}`
      : "/sign-in";
    redirect(url);
  }
  return session;
}

// Use in Server Components / Actions that require ADMIN or SUPER_ADMIN role.
// Redirects to /unauthorized if the role check fails.
export async function requireAdminSession(): Promise<Session> {
  const session = await requireSession();
  if (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN") {
    redirect("/unauthorized");
  }
  return session;
}
