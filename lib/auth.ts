import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import prisma from "@/lib/prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  emailAndPassword: {
    enabled: true,
  },

  session: {
    expiresIn: 60 * 60 * 24 * 3, // 3 days
    updateAge: 60 * 60 * 6, // refresh session token every 6 hours
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5, // signed cookie valid for 5 minutes (middleware fast-path)
    },
  },

  user: {
    // Map Better Auth's built-in "image" field to our "avatarUrl" column.
    // This ensures OAuth profile pictures and manual avatar updates write to
    // the correct column without adding a duplicate "image" field to the schema.
    fields: {
      image: "avatarUrl",
    },
    additionalFields: {
      // role is server-assigned only — never exposed as a signup input.
      // Admins update it via Prisma directly in Server Actions.
      role: {
        type: "string",
        required: true,
        defaultValue: "USER",
        input: false,
      },
      phone: {
        type: "string",
        required: false,
        input: true,
      },
    },
  },

  trustedOrigins: process.env.NEXT_PUBLIC_APP_URL
    ? [process.env.NEXT_PUBLIC_APP_URL]
    : [],

  secret: process.env.BETTER_AUTH_SECRET,

  // Required for Server Actions that call auth.api.* functions —
  // allows Better Auth to set cookies via Next.js headers() API.
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
