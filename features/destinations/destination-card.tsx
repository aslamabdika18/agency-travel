"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PhotoPlaceholder } from "@/components/shared/photo-placeholder";
import { HeartButton } from "@/components/shared/heart-button";
import { StarRow } from "@/components/shared/star-row";
import { Tag, tagKindFor } from "@/components/shared/tag";
import { t, COPY } from "@/lib/i18n";
import { fmtPrice } from "@/lib/formatters/currency";
import { cn } from "@/lib/utils";
import type { Destination, Lang, Currency } from "@/types/wandera";

interface DestinationCardProps {
  dest: Destination;
  lang: Lang;
  currency: Currency;
  wished?: boolean;
  onWish?: (id: string) => void;
  onClick?: () => void;
  layout?: "default" | "compact";
}

export function DestinationCard({
  dest,
  lang,
  currency,
  wished = false,
  onWish,
  onClick,
  layout = "default",
}: DestinationCardProps) {
  const [hover, setHover] = useState(false);
  const isCompact = layout === "compact";

  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
      className={cn(
        "group relative cursor-pointer overflow-hidden rounded-2xl bg-[color:var(--wandera-surface)] transition-all duration-300",
        hover
          ? "-translate-y-1.5 shadow-[0_28px_48px_-24px_rgba(10,22,40,0.28)]"
          : "shadow-[0_4px_14px_-8px_rgba(10,22,40,0.12)]"
      )}
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <PhotoPlaceholder
          swatch={dest.swatch}
          label={t(dest.name, lang)}
          sub={t(dest.keyLine, lang)}
          aspect={isCompact ? "4/5" : "4/3"}
        />

        {/* Tag */}
        {dest.tag && (
          <div className="absolute left-3 top-3">
            <Tag kind={tagKindFor(dest.tag)}>{dest.tag}</Tag>
          </div>
        )}

        {/* Wishlist */}
        <div className="absolute right-2.5 top-2.5">
          <HeartButton active={wished} onClick={() => onWish?.(dest.id)} />
        </div>

        {/* Quick view overlay */}
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-[rgba(10,22,40,0.55)] to-transparent p-3 transition-opacity duration-200",
            hover ? "opacity-100" : "opacity-0"
          )}
        >
          <span className="rounded-full bg-white/92 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--wandera-ink)] backdrop-blur-sm">
            {t(COPY.quickView, lang)} →
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-baseline justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-[22px] font-medium leading-tight text-[color:var(--wandera-ink)]">
              {t(dest.name, lang)}
            </h3>
            <p className="mt-0.5 text-xs text-[color:var(--wandera-ink-soft)]">
              {dest.region}, {dest.country}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[color:var(--wandera-ink-soft)]">
              {t(COPY.startingFrom, lang)}
            </p>
            <p className="font-display text-lg font-medium text-[color:var(--wandera-ink)]">
              {fmtPrice(dest.priceIDR, dest.priceUSD, currency)}
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[color:var(--wandera-rule)] pt-3">
          <div className="flex items-center gap-1.5">
            <StarRow rating={dest.rating} />
            <span className="font-mono text-[11px] text-[color:var(--wandera-ink)]">{dest.rating}</span>
            <span className="text-[11px] text-[color:var(--wandera-ink-soft)]">· {dest.reviews}</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[color:var(--wandera-ink-soft)]">
            {t(dest.duration, lang)}
          </span>
        </div>
      </div>
    </article>
  );
}
