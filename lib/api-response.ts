import { NextResponse } from "next/server"
import type { ZodIssue } from "zod"

// ── Route Handler builders ─────────────────────────────────────────────────

export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status })
}

export function apiError(message: string, status = 400) {
  return NextResponse.json({ success: false, message }, { status })
}

export function apiValidationError(issues: ZodIssue[]) {
  return NextResponse.json(
    { success: false, message: "Validasi gagal", errors: issues },
    { status: 422 }
  )
}

// Centralized catch handler: auth → 401/403, Prisma P2002 → 409, P2025 → 404, rest → 500
export function handleRouteError(error: unknown, context: string): NextResponse {
  if (error instanceof Error) {
    if (error.message === "UNAUTHORIZED") return apiError("Sesi tidak valid, silakan login kembali", 401)
    if (error.message === "FORBIDDEN") return apiError("Akses ditolak", 403)
  }
  if (typeof error === "object" && error !== null && "code" in error) {
    const code = (error as { code: unknown }).code
    if (code === "P2002") return apiError("Data sudah ada (duplikat)", 409)
    if (code === "P2025") return apiError("Data tidak ditemukan", 404)
  }
  console.error(`[${context}]`, error)
  return apiError("Terjadi kesalahan internal", 500)
}

// ── Types ──────────────────────────────────────────────────────────────────

export type ApiSuccess<T> = { success: true; data: T }
export type ApiError = { success: false; message: string; errors?: ZodIssue[] }
export type ApiResponse<T> = ApiSuccess<T> | ApiError

// For Server Actions — plain objects, no NextResponse
export type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; message: string }
