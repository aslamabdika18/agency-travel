"use client";

import { useMemo } from "react";
import type { CSSProperties } from "react";

interface PhotoPlaceholderProps {
  swatch?: [string, string, string];
  label?: string;
  sub?: string;
  aspect?: string;
  style?: CSSProperties;
}

export function PhotoPlaceholder({
  swatch = ["#0F2E3D", "#7AB6C4", "#E8C77F"],
  label = "",
  sub = "",
  aspect = "4/3",
  style = {},
}: PhotoPlaceholderProps) {
  const [a, b, c] = swatch;
  const id = useMemo(() => "g" + Math.random().toString(36).slice(2, 8), []);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: aspect,
        borderRadius: "inherit",
        overflow: "hidden",
        background: a,
        ...style,
      }}
    >
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
      >
        <defs>
          <linearGradient id={id + "sky"} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={a} />
            <stop offset="100%" stopColor={b} stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id={id + "sun"} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c} stopOpacity="0.9" />
            <stop offset="100%" stopColor={c} stopOpacity="0" />
          </linearGradient>
          <pattern id={id + "stripe"} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill={a} />
            <rect width="3" height="6" fill={b} fillOpacity="0.06" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#${id}sky)`} />
        <circle cx="280" cy="120" r="44" fill={c} fillOpacity="0.85" />
        <rect width="400" height="300" fill={`url(#${id}stripe)`} fillOpacity="0.35" />
        <path d="M0 220 Q 80 180 160 200 T 320 195 T 400 210 L 400 300 L 0 300 Z" fill={a} fillOpacity="0.88" />
        <path d="M0 245 Q 100 220 200 235 T 400 240 L 400 300 L 0 300 Z" fill={b} fillOpacity="0.45" />
        <path d="M0 270 Q 120 255 240 265 T 400 268 L 400 300 L 0 300 Z" fill={c} fillOpacity="0.18" />
      </svg>
      {label && (
        <div
          style={{
            position: "absolute",
            left: 12,
            bottom: 10,
            fontFamily: "var(--mono)",
            fontSize: 9,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.8)",
            mixBlendMode: "screen",
          }}
        >
          {label}
          {sub && <> · {sub}</>}
        </div>
      )}
    </div>
  );
}
