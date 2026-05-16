"use client";

import { useState } from "react";
import { Footer } from "@/components/layout/footer";
import { DestinationCard } from "@/features/destinations/destination-card";
import { useApp } from "@/lib/context/app-context";
import { t } from "@/lib/i18n";
import { fmtPrice } from "@/lib/formatters/currency";
import { destinations } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Lang, Currency, Destination } from "@/types/wandera";
import { useRouter } from "next/navigation";

interface Filters {
  categories: string[];
  priceMax: number;
  duration: string;
}

export function SearchPage() {
  const { lang, currency, wishlist, toggleWishlist: onWish } = useApp();
  const router = useRouter();
  const [filters, setFilters] = useState<Filters>({ categories: [], priceMax: 25000000, duration: "any" });
  const [sort, setSort] = useState("popular");
  const [view, setView] = useState("grid");
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = destinations
    .filter((d) => (filters.categories.length === 0 ? true : filters.categories.includes(d.category)))
    .filter((d) => d.priceIDR <= filters.priceMax)
    .filter((d) => {
      if (filters.duration === "any") return true;
      if (filters.duration === "short") return d.days <= 4;
      if (filters.duration === "mid") return d.days >= 5 && d.days <= 6;
      if (filters.duration === "long") return d.days >= 7;
      return true;
    })
    .filter(
      (d) =>
        !query ||
        t(d.name, lang).toLowerCase().includes(query.toLowerCase()) ||
        d.region.toLowerCase().includes(query.toLowerCase())
    );

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price") return a.priceIDR - b.priceIDR;
    if (sort === "rating") return b.rating - a.rating;
    return b.reviews - a.reviews;
  });

  const toggleCat = (c: string) => {
    setFilters((f) => ({
      ...f,
      categories: f.categories.includes(c) ? f.categories.filter((x) => x !== c) : [...f.categories, c],
    }));
  };

  const resetFilters = () => {
    setFilters({ categories: [], priceMax: 25000000, duration: "any" });
    setQuery("");
  };

  return (
    <main className="bg-bg pt-20">
      {/* Header */}
      <section className="border-b border-rule px-4 pt-10 pb-8 md:px-10 md:pt-14">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-6 bg-gold" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink">
                {lang === "id" ? "Hasil pencarian" : "Search results"}
              </span>
            </div>
            <h1
              className="font-display m-0 font-normal leading-none tracking-[-0.015em] text-ink"
              style={{ fontSize: "clamp(36px, 5vw, 56px)" }}
            >
              {sorted.length} {lang === "id" ? "perjalanan menanti" : "journeys await"}
            </h1>
            <div className="mt-3 text-[14px] text-ink-soft">
              {lang === "id" ? "Mei – Oktober 2026 · seluruh Nusantara" : "May – October 2026 · across the archipelago"}
            </div>
          </div>

          <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
            {/* Search input */}
            <div className="relative flex-1 sm:flex-none">
              <svg
                width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft"
              >
                <circle cx="11" cy="11" r="7" /><line x1="16.5" y1="16.5" x2="21" y2="21" />
              </svg>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === "id" ? "Cari pulau, kota..." : "Search islands, cities..."}
                className="font-body w-full rounded-xl border border-rule bg-bg py-3 pl-9 pr-4 text-[13px] text-ink outline-none transition-colors focus:border-ink sm:w-60"
              />
            </div>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowFilters((v) => !v)}
              className={cn(
                "font-mono inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-[11px] uppercase tracking-[0.14em] transition-colors lg:hidden",
                showFilters ? "border-ink bg-ink text-bg" : "border-rule bg-bg text-ink hover:border-ink"
              )}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="11" y1="18" x2="13" y2="18" />
              </svg>
              {lang === "id" ? "Filter" : "Filters"}
            </button>

            <ToggleGroup
              value={view}
              onChange={setView}
              options={[
                { v: "grid", label: "Grid" },
                { v: "map", label: lang === "id" ? "Peta" : "Map" },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="px-4 pt-8 pb-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          {/* Mobile filter panel */}
          {showFilters && (
            <div className="mb-8 rounded-2xl border border-rule bg-surface p-5 lg:hidden">
              <FilterPanelContent
                lang={lang}
                currency={currency}
                filters={filters}
                setFilters={setFilters}
                toggleCat={toggleCat}
                onReset={resetFilters}
              />
            </div>
          )}

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[260px_1fr]">
            {/* Desktop sidebar — always visible on lg */}
            <aside className="hidden lg:sticky lg:top-25 lg:block lg:self-start">
              <FilterPanelContent
                lang={lang}
                currency={currency}
                filters={filters}
                setFilters={setFilters}
                toggleCat={toggleCat}
                onReset={resetFilters}
              />
            </aside>

            {/* Results */}
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
                <div className="text-[13px] text-ink-soft">
                  <span className="font-medium text-ink">{sorted.length}</span>{" "}
                  {lang === "id" ? "perjalanan" : "trips"}
                  {filters.categories.length > 0 && <> · {filters.categories.join(", ")}</>}
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono hidden text-[10px] uppercase tracking-[0.14em] text-ink-soft sm:block">
                    {lang === "id" ? "Urutkan" : "Sort by"}
                  </span>
                  <ToggleGroup
                    value={sort}
                    onChange={setSort}
                    options={[
                      { v: "popular", label: lang === "id" ? "Populer" : "Most popular" },
                      { v: "price", label: lang === "id" ? "Termurah" : "Lowest price" },
                      { v: "rating", label: lang === "id" ? "Tertinggi" : "Highest rated" },
                    ]}
                  />
                </div>
              </div>

              {view === "map" ? (
                <MapView destinations={sorted} lang={lang} currency={currency} onSelect={(id) => router.push(`/destinations/${id}`)} />
              ) : sorted.length === 0 ? (
                <EmptyState lang={lang} />
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {sorted.map((d) => (
                    <DestinationCard
                      key={d.id}
                      dest={d}
                      lang={lang}
                      currency={currency}
                      wished={wishlist.includes(d.id)}
                      onWish={onWish}
                      onClick={() => router.push(`/destinations/${d.id}`)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <Footer lang={lang} />
    </main>
  );
}

// ── Filter panel content (shared between mobile drawer and desktop sidebar) ──

function FilterPanelContent({
  lang,
  currency,
  filters,
  setFilters,
  toggleCat,
  onReset,
}: {
  lang: Lang;
  currency: Currency;
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  toggleCat: (c: string) => void;
  onReset: () => void;
}) {
  return (
    <>
      <FilterSection title={lang === "id" ? "Kategori" : "Category"}>
        <div className="flex flex-wrap gap-1.5">
          {["Beach", "Mountain", "City", "Cultural"].map((c) => (
            <button
              key={c}
              onClick={() => toggleCat(c)}
              className={cn(
                "font-body cursor-pointer rounded-full border px-3.5 py-2 text-[12px] transition-all duration-200",
                filters.categories.includes(c)
                  ? "border-ink bg-ink text-bg"
                  : "border-rule bg-transparent text-ink hover:border-ink-soft"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title={lang === "id" ? "Harga maksimum" : "Max price"}>
        <input
          type="range"
          min="2000000"
          max="25000000"
          step="500000"
          value={filters.priceMax}
          onChange={(e) => setFilters((f) => ({ ...f, priceMax: +e.target.value }))}
          className="w-full"
          style={{ accentColor: "var(--wandera-gold)" }}
        />
        <div className="font-mono mt-2 flex justify-between text-[10px] tracking-[0.12em] text-ink-soft">
          <span>Rp 2 jt</span>
          <span className="text-ink">{fmtPrice(filters.priceMax, Math.round(filters.priceMax / 15900), currency)}</span>
          <span>Rp 25 jt</span>
        </div>
      </FilterSection>

      <FilterSection title={lang === "id" ? "Durasi" : "Duration"}>
        {[
          { v: "any", label: lang === "id" ? "Semua" : "Any" },
          { v: "short", label: "1–4 days" },
          { v: "mid", label: "5–6 days" },
          { v: "long", label: "7+ days" },
        ].map((o) => (
          <label key={o.v} className="flex cursor-pointer items-center gap-2.5 py-2">
            <span
              className={cn(
                "relative inline-flex size-4 shrink-0 rounded-full border border-ink transition-colors",
                filters.duration === o.v ? "bg-ink" : "bg-transparent"
              )}
            >
              {filters.duration === o.v && (
                <span className="absolute inset-1 rounded-full bg-gold" />
              )}
            </span>
            <input
              type="radio"
              checked={filters.duration === o.v}
              onChange={() => setFilters((f) => ({ ...f, duration: o.v }))}
              className="hidden"
            />
            <span className="text-[13px] text-ink">{o.label}</span>
          </label>
        ))}
      </FilterSection>

      <button
        onClick={onReset}
        className="font-mono mt-4 cursor-pointer border-none bg-transparent p-0 text-[11px] uppercase tracking-[0.14em] text-ink-soft hover:text-ink"
      >
        ↻ {lang === "id" ? "Atur ulang filter" : "Reset filters"}
      </button>
    </>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-rule py-6">
      <div className="font-mono mb-4 text-[10px] uppercase tracking-[0.18em] text-ink">
        {title}
      </div>
      {children}
    </div>
  );
}

export function ToggleGroup({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { v: string; label: string }[];
}) {
  return (
    <div className="inline-flex rounded-full border border-rule bg-surface-alt p-0.75">
      {options.map((o) => (
        <button
          key={o.v}
          onClick={() => onChange(o.v)}
          className={cn(
            "font-body cursor-pointer rounded-full border-none px-4 py-2 text-[12px] font-medium transition-all duration-200",
            value === o.v ? "bg-ink text-bg" : "bg-transparent text-ink hover:bg-surface"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function MapView({
  destinations: dests,
  lang,
  currency,
  onSelect,
}: {
  destinations: Destination[];
  lang: Lang;
  currency: Currency;
  onSelect: (id: string) => void;
}) {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-rule"
      style={{ aspectRatio: "16/10", background: "linear-gradient(135deg, #E8EFF2 0%, #D5DEE3 100%)" }}
    >
      <svg viewBox="0 0 100 70" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <g fill="#0A1628" fillOpacity="0.08">
          <path d="M5 38 Q15 32 28 36 Q40 40 52 38 Q64 36 76 40 Q88 44 95 40 L95 50 Q80 52 65 50 Q50 48 35 50 Q20 52 5 50 Z" />
          <ellipse cx="55" cy="62" rx="6" ry="2" />
          <ellipse cx="68" cy="64" rx="5" ry="2" />
          <ellipse cx="74" cy="63" rx="4" ry="1.8" />
          <ellipse cx="86" cy="34" rx="6" ry="3" />
        </g>
        {[20, 35, 50, 65].map((y) => (
          <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#0A1628" strokeOpacity="0.06" strokeDasharray="0.5 1" strokeWidth="0.2" />
        ))}
      </svg>
      {dests.map((d) => (
        <button
          key={d.id}
          onMouseEnter={() => setHover(d.id)}
          onMouseLeave={() => setHover(null)}
          onClick={() => onSelect(d.id)}
          className="absolute cursor-pointer border-none bg-transparent p-0"
          style={{ left: `${d.coords[0]}%`, top: `${d.coords[1]}%`, transform: "translate(-50%, -50%)" }}
        >
          <div
            className="rounded-full border-[3px] border-ink bg-gold shadow-[0_4px_10px_rgba(10,22,40,0.35)] transition-all duration-250"
            style={{ width: hover === d.id ? 18 : 14, height: hover === d.id ? 18 : 14 }}
          />
          {hover === d.id && (
            <div className="font-body absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[10px] bg-ink px-3.5 py-2.5 text-[12px] font-medium text-white">
              <div className="font-display text-[16px]">{t(d.name, lang)}</div>
              <div className="font-mono mt-0.5 text-[10px] tracking-[0.12em] text-gold">
                {fmtPrice(d.priceIDR, d.priceUSD, currency)}
              </div>
            </div>
          )}
        </button>
      ))}
      <div className="font-mono absolute bottom-4 left-4 text-[9px] uppercase tracking-[0.18em] text-ink-soft">
        Indonesian Archipelago · {dests.length} pins
      </div>
    </div>
  );
}

function EmptyState({ lang }: { lang: Lang }) {
  return (
    <div className="rounded-2xl border border-dashed border-rule px-10 py-20 text-center">
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="mx-auto mb-6">
        <circle cx="32" cy="32" r="22" stroke="var(--wandera-ink)" strokeWidth="1.5" />
        <line x1="48" y1="48" x2="62" y2="62" stroke="var(--wandera-ink)" strokeWidth="1.5" />
        <circle cx="32" cy="32" r="10" fill="var(--wandera-gold)" fillOpacity="0.3" />
      </svg>
      <h3 className="font-display m-0 text-[24px] font-normal text-ink md:text-[28px]">
        {lang === "id" ? "Belum ada perjalanan yang cocok" : "No journeys match yet"}
      </h3>
      <p className="mt-2.5 text-[14px] text-ink-soft">
        {lang === "id"
          ? "Coba longgarkan filter atau hubungi concierge untuk paket khusus."
          : "Try loosening filters, or message a concierge for a custom itinerary."}
      </p>
    </div>
  );
}
