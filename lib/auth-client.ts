import { createAuthClient } from "better-auth/react";

// Used exclusively in Client Components ("use client").
// Server Components must use auth.api.getSession() from @/lib/auth instead.
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL,
});

export const { signIn, signUp, signOut, useSession, getSession } = authClient;
