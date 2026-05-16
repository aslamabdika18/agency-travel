"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { PhotoPlaceholder } from "@/components/shared/photo-placeholder";
import { StarRow } from "@/components/shared/star-row";
import { Tag, tagKindFor } from "@/components/shared/tag";
import { useApp } from "@/lib/context/app-context";
import { t, COPY } from "@/lib/i18n";
import { fmtPrice } from "@/lib/formatters/currency";
import { destinations, sampleItinerary, sampleIncludes, sampleExcludes, reviews } from "@/lib/data";
import type { Lang, Currency } from "@/types/wandera";

interface DetailPageProps {
  tripId: string;
}

export function DetailPage({ tripId }: DetailPageProps) {
  const { lang, currency, wishlist, toggleWishlist: onWish } = useApp();
  const router = useRouter();
  const dest = destinations.find((d) => d.id === tripId) ?? destinations[1];
  const [openDay, setOpenDay] = useState<number | null>(1);
  const [travelers, setTravelers] = useState(2);
  const [startDate, setStartDate] = useState("Jul 14, 2026");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const total = dest.priceIDR * travelers;
  const totalUSD = dest.priceUSD * travelers;

  const galleryShots: { swatch: [string, string, string]; label: string }[] = [
    { swatch: dest.swatch, label: "01 · Hero" },
    { swatch: [dest.swatch[1], dest.swatch[2], dest.swatch[0]], label: "02 · Reef" },
    { swatch: [dest.swatch[2], dest.swatch[0], dest.swatch[1]], label: "03 · Village" },
    { swatch: [dest.swatch[0], dest.swatch[2], dest.swatch[1]], label: "04 · Sunset" },
  ];

  return (
    <main className="bg-bg pt-20">
      {/* Breadcrumbs */}
      <div className="mx-auto max-w-[1280px] px-4 pt-8 md:px-10">
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
          {lang === "id" ? "Destinasi" : "Destinations"} → {dest.region} →{" "}
          <span className="text-ink">{t(dest.name, lang)}</span>
        </div>
      </div>

      {/* Title block */}
      <section className="px-4 pt-8 pb-6 md:px-10">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-8">
          <div>
            <div className="mb-4 flex flex-wrap gap-2">
              {dest.tag && <Tag kind={tagKindFor(dest.tag)}>{dest.tag}</Tag>}
              <Tag>{dest.category}</Tag>
              <Tag>{t(dest.difficulty, lang)}</Tag>
            </div>
            <h1
              className="font-display m-0 font-normal leading-[0.95] tracking-[-0.02em] text-ink"
              style={{ fontSize: "clamp(40px, 7vw, 96px)", maxWidth: 920 }}
            >
              {t(dest.name, lang)},{" "}
              <em className="italic text-gold">{t(dest.keyLine, lang)}</em>
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-5 text-[14px] text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <StarRow rating={dest.rating} size={14} />
                <strong className="font-mono tracking-[0.08em] text-ink">{dest.rating}</strong>
                <span>({dest.reviews} {t(COPY.reviews, lang)})</span>
              </span>
              <span>· {dest.region}, {dest.country}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className={iconBtnCls()}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                <polyline points="16 6 12 2 8 6" /><line x1="12" y1="2" x2="12" y2="15" />
              </svg>
            </button>
            <button onClick={() => onWish(dest.id)} className={iconBtnCls(wishlist.includes(dest.id))}>
              <svg width="16" height="16" viewBox="0 0 24 24"
                fill={wishlist.includes(dest.id) ? "currentColor" : "none"}
                stroke="currentColor" strokeWidth="1.6">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Gallery — stacked on mobile, 2-col on lg */}
      <section className="px-4 pb-16 pt-4 md:px-10">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1.6fr_1fr] lg:h-[520px]">
            <div
              onClick={() => setLightbox(0)}
              className="min-h-[240px] cursor-pointer overflow-hidden rounded-2xl sm:min-h-[360px] lg:min-h-0"
            >
              <PhotoPlaceholder
                swatch={dest.swatch}
                label={t(dest.name, lang)}
                sub={t(dest.keyLine, lang)}
                aspect="auto"
                style={{ height: "100%", aspectRatio: "auto", minHeight: "inherit" }}
              />
            </div>
            <div className="grid grid-cols-2 grid-rows-2 gap-3">
              {galleryShots.slice(0, 4).map((g, i) => (
                <div
                  key={i}
                  onClick={() => setLightbox(i)}
                  className="relative min-h-[120px] cursor-pointer overflow-hidden rounded-2xl"
                >
                  <PhotoPlaceholder
                    swatch={g.swatch}
                    label={g.label}
                    aspect="auto"
                    style={{ height: "100%", aspectRatio: "auto", minHeight: "inherit" }}
                  />
                  {i === 3 && (
                    <button
                      onClick={(e) => { e.stopPropagation(); setLightbox(0); }}
                      className="font-mono absolute right-3.5 bottom-3.5 cursor-pointer rounded-full border-none bg-white/95 px-4 py-2.5 text-[10px] uppercase tracking-[0.16em] text-ink backdrop-blur-[10px]"
                    >
                      + 24 {lang === "id" ? "foto" : "photos"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Body — stacked on mobile, sidebar on lg */}
      <section className="px-4 pb-20 md:px-10">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
          <div>
            {/* Overview */}
            <div className="border-b border-rule pb-10">
              <div className="mb-4 flex items-center gap-3">
                <div className="h-px w-6 bg-gold" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink">
                  {lang === "id" ? "Ringkasan" : "Overview"}
                </span>
              </div>
              <p className="font-display m-0 text-[24px] italic font-light leading-[1.35] text-ink md:text-[28px]">
                {t(dest.blurb, lang)}
              </p>
              <div className="mt-9 grid grid-cols-2 gap-6 lg:grid-cols-4">
                {[
                  { k: lang === "id" ? "Durasi" : "Duration", v: t(dest.duration, lang) },
                  { k: lang === "id" ? "Grup" : "Group size", v: dest.groupSize },
                  { k: lang === "id" ? "Tingkat" : "Difficulty", v: t(dest.difficulty, lang) },
                  { k: lang === "id" ? "Mulai dari" : "From", v: fmtPrice(dest.priceIDR, dest.priceUSD, currency) },
                ].map((s) => (
                  <div key={s.k}>
                    <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-soft">{s.k}</div>
                    <div className="font-display mt-1 text-[20px] text-ink md:text-[22px]">{s.v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Itinerary */}
            <div className="border-b border-rule py-12">
              <div className="mb-6 flex items-center gap-3">
                <div className="h-px w-6 bg-gold" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink">
                  {lang === "id" ? "Rencana harian" : "Day-by-day"}
                </span>
              </div>
              <div>
                {sampleItinerary.map((day) => {
                  const open = openDay === day.day;
                  return (
                    <div key={day.day} className="border-t border-ink">
                      <button
                        onClick={() => setOpenDay(open ? null : day.day)}
                        className="flex w-full cursor-pointer items-center justify-between gap-6 border-none bg-none py-[22px] text-left"
                      >
                        <div className="flex items-baseline gap-6 sm:gap-8">
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">
                            DAY {String(day.day).padStart(2, "0")}
                          </span>
                          <span className="font-display text-[22px] font-normal text-ink md:text-[26px]">
                            {t(day.title, lang)}
                          </span>
                        </div>
                        <span
                          className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-ink text-ink transition-transform duration-300"
                          style={{ transform: open ? "rotate(45deg)" : "rotate(0)" }}
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                          </svg>
                        </span>
                      </button>
                      <div
                        className="overflow-hidden transition-[max-height] duration-400 ease-[cubic-bezier(.2,.7,.2,1)]"
                        style={{ maxHeight: open ? 200 : 0 }}
                      >
                        <div className="max-w-[720px] pb-7 pl-4 text-[15px] leading-[1.6] text-ink-soft sm:pl-24">
                          {t(day.summary, lang)}
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div className="border-t border-ink" />
              </div>
            </div>

            {/* Includes / Excludes */}
            <div className="grid grid-cols-1 gap-10 border-b border-rule py-12 md:grid-cols-2 md:gap-14">
              <div>
                <div className="font-mono mb-5 text-[10px] uppercase tracking-[0.18em] text-ink">
                  ✓ {lang === "id" ? "Termasuk" : "Includes"}
                </div>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {sampleIncludes[lang].map((it, i) => (
                    <li key={i} className="flex gap-3 text-[14px] leading-[1.5] text-ink">
                      <span className="shrink-0 text-gold">+</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-mono mb-5 text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                  − {lang === "id" ? "Tidak termasuk" : "Excludes"}
                </div>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {sampleExcludes[lang].map((it, i) => (
                    <li key={i} className="flex gap-3 text-[14px] leading-[1.5] text-ink-soft">
                      <span className="shrink-0">—</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Reviews */}
            <div className="pt-12">
              <div className="mb-6 flex items-center gap-3">
                <div className="h-px w-6 bg-gold" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink">
                  {lang === "id" ? "Ulasan" : "Reviews"} · {dest.reviews}
                </span>
              </div>
              <div className="mb-8 flex items-baseline gap-6">
                <span className="font-display text-[64px] leading-none text-ink md:text-[80px]">{dest.rating}</span>
                <div>
                  <StarRow rating={dest.rating} size={16} />
                  <div className="font-mono mt-1.5 text-[11px] tracking-[0.12em] text-ink-soft">
                    {lang === "id" ? "berdasarkan" : "based on"} {dest.reviews} {t(COPY.reviews, lang)}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {reviews.slice(0, 2).map((r) => (
                  <div key={r.id} className="rounded-2xl border border-rule bg-surface p-6">
                    <StarRow rating={r.rating} size={12} />
                    <p className="mt-3.5 text-[14px] leading-[1.6] text-ink">
                      &ldquo;{t(r.text, lang)}&rdquo;
                    </p>
                    <div className="mt-4 flex items-center gap-3 border-t border-rule pt-3.5">
                      <div className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-ink font-display text-[14px] text-bg">
                        {r.avatar}
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-ink">{r.name}</div>
                        <div className="font-mono mt-0.5 text-[10px] tracking-[0.12em] text-ink-soft">
                          {r.location} · {r.trip}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking sidebar — sticky on lg, full-width card on mobile */}
          <aside className="lg:sticky lg:top-[100px] lg:self-start">
            <div className="rounded-[20px] border border-rule bg-surface p-6 shadow-[0_20px_40px_-20px_rgba(10,22,40,0.18)] sm:p-7">
              <div className="flex items-baseline justify-between border-b border-rule pb-[18px]">
                <div>
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-soft">
                    {t(COPY.startingFrom, lang)}
                  </div>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="font-display text-[32px] text-ink md:text-[36px]">
                      {fmtPrice(dest.priceIDR, dest.priceUSD, currency)}
                    </span>
                    <span className="text-[12px] text-ink-soft"> / {t(COPY.perPerson, lang)}</span>
                  </div>
                </div>
                <div className="text-right">
                  <StarRow rating={dest.rating} />
                  <div className="font-mono mt-1 text-[10px] tracking-[0.12em] text-ink-soft">
                    {dest.rating} · {dest.reviews}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <div className="font-mono mb-2 text-[9.5px] uppercase tracking-[0.16em] text-ink-soft">
                  {lang === "id" ? "Tanggal mulai" : "Departure date"}
                </div>
                <button className="font-body flex w-full cursor-pointer items-center justify-between rounded-xl border border-rule bg-bg px-3.5 py-3 text-[14px] text-ink transition-colors hover:border-ink">
                  <span>{startDate}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </button>
              </div>

              <div className="mt-4">
                <div className="font-mono mb-2 text-[9.5px] uppercase tracking-[0.16em] text-ink-soft">
                  {t(COPY.travelers, lang)}
                </div>
                <div className="flex items-center justify-between rounded-xl border border-rule px-3.5 py-2">
                  <span className="text-[14px] text-ink">
                    {travelers} {lang === "id" ? "wisatawan" : travelers === 1 ? "traveler" : "travelers"}
                  </span>
                  <div className="flex gap-1.5">
                    <button onClick={() => setTravelers(Math.max(1, travelers - 1))} className={stepBtnCls}>−</button>
                    <button onClick={() => setTravelers(Math.min(14, travelers + 1))} className={stepBtnCls}>+</button>
                  </div>
                </div>
              </div>

              <div className="my-6 border-y border-rule py-[18px]">
                <div className="flex justify-between text-[13px] text-ink-soft">
                  <span>{fmtPrice(dest.priceIDR, dest.priceUSD, currency)} × {travelers}</span>
                  <span>{fmtPrice(total, totalUSD, currency)}</span>
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">Total</span>
                  <span className="font-display text-[26px] text-ink md:text-[28px]">
                    {fmtPrice(total, totalUSD, currency)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => router.push(`/booking/${dest.id}`)}
                className="font-body w-full cursor-pointer rounded-[14px] border-none bg-ink px-6 py-[18px] text-[14px] font-medium uppercase tracking-[0.04em] text-bg transition-colors hover:bg-gold hover:text-ink"
              >
                {t(COPY.bookNow, lang)} →
              </button>
              <div className="font-mono mt-3.5 text-center text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                {lang === "id" ? "Pembatalan gratis hingga 30 hari sebelum" : "Free cancellation up to 30 days prior"}
              </div>
            </div>

            <div className="mt-3.5 rounded-2xl border border-rule bg-surface-alt p-4 text-[13px] leading-[1.5] text-ink">
              <strong className="font-mono mb-1.5 block text-[10px] uppercase tracking-[0.18em] text-gold">
                {lang === "id" ? "Slot terbatas" : "Limited slots"}
              </strong>
              {lang === "id" ? "Hanya 4 kamar tersisa untuk keberangkatan ini." : "Only 4 cabins left for this departure."}
            </div>
          </aside>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/92 p-6 sm:p-10"
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-[20px] text-white"
          >
            ×
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-[min(90vw,1100px)] overflow-hidden rounded-2xl"
            style={{ aspectRatio: "16/9" }}
          >
            <PhotoPlaceholder
              swatch={galleryShots[lightbox].swatch}
              label={galleryShots[lightbox].label}
              aspect="auto"
              style={{ height: "100%", aspectRatio: "auto" }}
            />
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + galleryShots.length) % galleryShots.length); }}
            className="absolute left-6 top-1/2 -translate-y-1/2 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white"
          >‹</button>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % galleryShots.length); }}
            className="absolute right-6 top-1/2 -translate-y-1/2 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white"
          >›</button>
        </div>
      )}

      <Footer lang={lang} />
    </main>
  );
}

const iconBtnCls = (active?: boolean) =>
  `inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-rule transition-all duration-200 ${active ? "bg-gold text-ink" : "bg-bg text-ink hover:bg-surface-alt"}`;

const stepBtnCls =
  "inline-flex size-7 cursor-pointer items-center justify-center rounded-full border border-rule bg-bg text-[14px] text-ink hover:bg-surface-alt";
