import type { ReactNode } from "react";

type TagKind = "default" | "bestseller" | "limited" | "new";

interface TagProps {
  children: ReactNode;
  kind?: TagKind;
}

export function Tag({ children, kind = "default" }: TagProps) {
  const styles: Record<TagKind, { bg: string; color: string; border: string }> = {
    default: { bg: "rgba(255,255,255,0.92)", color: "var(--ink)", border: "1px solid rgba(10,22,40,0.08)" },
    bestseller: { bg: "var(--gold)", color: "var(--ink)", border: "none" },
    limited: { bg: "var(--ink)", color: "#fff", border: "none" },
    new: { bg: "#fff", color: "var(--ink)", border: "1px solid var(--ink)" },
  };
  const s = styles[kind];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "5px 9px",
        background: s.bg,
        color: s.color,
        border: s.border,
        borderRadius: 999,
        fontFamily: "var(--mono)",
        fontSize: 9.5,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        fontWeight: 500,
      }}
    >
      {children}
    </span>
  );
}

export function tagKindFor(label: string | null): TagKind {
  if (!label) return "default";
  const l = label.toLowerCase();
  if (l.includes("best")) return "bestseller";
  if (l.includes("limited")) return "limited";
  if (l.includes("new")) return "new";
  return "default";
}
