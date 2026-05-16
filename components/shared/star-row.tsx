interface StarRowProps {
  rating?: number;
  reviews?: number;
  size?: number;
  color?: string;
  small?: boolean;
}

export function StarRow({ rating = 5, reviews, size, color, small }: StarRowProps) {
  const sz = size ?? (small ? 11 : 12);
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: small ? 2 : 1 }}>
      <span
        style={{ display: "inline-flex", gap: 1, color: color || "var(--gold)" }}
        aria-label={`${rating} stars`}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <svg
            key={n}
            width={sz}
            height={sz}
            viewBox="0 0 24 24"
            fill={n <= Math.round(rating) ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <path d="M12 2 L14.6 8.6 L21.6 9.2 L16.2 13.8 L17.8 20.6 L12 17 L6.2 20.6 L7.8 13.8 L2.4 9.2 L9.4 8.6 Z" />
          </svg>
        ))}
      </span>
      {reviews !== undefined && (
        <span
          style={{
            fontFamily: "var(--body)",
            fontSize: small ? "0.7rem" : "0.75rem",
            color: "var(--ink-soft)",
            marginLeft: 3,
          }}
        >
          {rating.toFixed(1)} ({reviews})
        </span>
      )}
    </span>
  );
}
