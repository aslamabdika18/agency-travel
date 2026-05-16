import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  action?: ReactNode;
}

export function SectionHeader({ eyebrow, title, action }: SectionHeaderProps) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        gap: 24,
        marginBottom: 40,
        flexWrap: "wrap",
      }}
    >
      <div>
        {eyebrow && (
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 24, height: 1, background: "var(--gold)" }} />
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: 10,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--ink)",
              }}
            >
              {eyebrow}
            </span>
          </div>
        )}
        <h2
          style={{
            fontFamily: "var(--display)",
            fontWeight: 400,
            fontSize: "clamp(36px, 5vw, 64px)",
            lineHeight: 1,
            letterSpacing: "-0.015em",
            margin: 0,
            color: "var(--ink)",
            maxWidth: 720,
          }}
        >
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}
