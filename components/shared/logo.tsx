"use client";

interface LogoProps {
  size?: number;
  mono?: boolean;
  color?: string;
}

export function Logo({ size = 28, mono = false, color }: LogoProps) {
  const c = color || (mono ? "currentColor" : "var(--ink)");
  const gold = mono ? "currentColor" : "var(--gold)";
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="13" r="3.5" fill={gold} />
      <path d="M3 22 Q 16 14 29 22" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M3 26 Q 16 19 29 26" fill="none" stroke={c} strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

interface WordmarkProps {
  size?: number;
  color?: string;
}

export function Wordmark({ size = 16, color }: WordmarkProps) {
  return (
    <span
      style={{
        fontFamily: "var(--display)",
        fontWeight: 500,
        fontSize: size,
        letterSpacing: "0.22em",
        color: color || "var(--ink)",
        textTransform: "uppercase",
      }}
    >
      Wandera
    </span>
  );
}

interface LogoLockupProps {
  size?: number;
  type?: number;
  color?: string;
  gap?: number;
}

export function LogoLockup({ size = 28, type = 14, color, gap = 10 }: LogoLockupProps) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap }}>
      <Logo size={size} color={color} />
      <Wordmark size={type} color={color} />
    </span>
  );
}
