"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { PhotoPlaceholder } from "@/components/shared/photo-placeholder";
import { Tag, tagKindFor } from "@/components/shared/tag";
import { DestinationCard } from "@/features/destinations/destination-card";
import { SectionHeader } from "@/features/destinations/section-header";
import { useApp } from "@/lib/context/app-context";
import { t, COPY } from "@/lib/i18n";
import { fmtPrice } from "@/lib/formatters/currency";
import { destinations, featuredPackages, reviews, pillars } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Lang, Currency } from "@/types/wandera";

export function LandingPage() {
  const { lang, currency, wishlist, toggleWishlist } = useApp();
  const router = useRouter();
  return (
    <main>
      <Hero lang={lang} onSearch={() => router.push("/destinations")} />
      <PopularDestinations
        lang={lang}
        currency={currency}
        wishlist={wishlist}
        onWish={toggleWishlist}
        onSelect={(id) => router.push(`/destinations/${id}`)}
      />
      <WhyUs lang={lang} />
      <FeaturedJourneys
        lang={lang}
        currency={currency}
        onSelect={(id) => router.push(`/destinations/${id}`)}
      />
      <Testimonials lang={lang} />
      <Newsletter lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}

// ── Hero ─────────────────────────────────────────────────────

function HeroSearch({ lang, onSearch }: { lang: Lang; onSearch?: () => void }) {
  const [activeField, setActiveField] = useState<string | null>(null);
  const fields = [
    { key: "where", label: t(COPY.whereTo, lang), value: "Bali, Indonesia" },
    { key: "in", label: t(COPY.checkIn, lang), value: "Jul 14, 2026" },
    { key: "out", label: t(COPY.checkOut, lang), value: "Jul 21, 2026" },
    { key: "who", label: t(COPY.travelers, lang), value: lang === "id" ? "2 dewasa" : "2 adults" },
  ];

  return (
    <div
      className="w-full max-w-[920px] rounded-[20px] bg-white/96 p-2 shadow-[0_30px_60px_-20px_rgba(10,22,40,0.45)] backdrop-blur-[20px] transition-all duration-350 ease-[cubic-bezier(.2,.7,.2,1)]"
      style={{ transform: activeField ? "translateY(-2px) scale(1.005)" : "translateY(0)" }}
    >
      {/* Stack vertically on mobile, horizontal on sm+ */}
      <div className="flex flex-col sm:flex-row sm:items-stretch">
        {fields.map((f, i) => (
          <button
            key={f.key}
            onClick={() => setActiveField(activeField === f.key ? null : f.key)}
            className={cn(
              "relative flex flex-1 cursor-pointer flex-col justify-center gap-1 rounded-[14px] border-none px-4 py-3 text-left transition-colors duration-200 sm:px-5 sm:py-4",
              activeField === f.key ? "bg-gold/8" : "bg-transparent"
            )}
          >
            <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-soft">
              {f.label}
            </div>
            <div className="font-body text-[15px] font-medium text-ink">
              {f.value}
            </div>
            {/* Divider — vertical on sm+, horizontal on mobile */}
            {i < fields.length - 1 && (
              <>
                <div className="absolute bottom-0 left-4 right-4 h-px bg-rule sm:hidden" />
                <div className="absolute right-0 top-[20%] bottom-[20%] hidden w-px bg-rule sm:block" />
              </>
            )}
          </button>
        ))}
        <div className="p-1 sm:p-0 sm:flex sm:items-stretch">
          <button
            onClick={onSearch}
            className="font-body w-full inline-flex items-center justify-center gap-2.5 rounded-[14px] border-none bg-ink px-7 py-4 text-[14px] font-medium tracking-[0.01em] text-bg transition-colors duration-200 hover:bg-gold sm:w-auto sm:shrink-0 sm:rounded-l-none"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
            {t(COPY.search, lang)}
          </button>
        </div>
      </div>
    </div>
  );
}

function Hero({ lang, onSearch }: { lang: Lang; onSearch?: () => void }) {
  const heroBg =
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=2400&q=85&auto=format&fit=crop";
  const fallback = "linear-gradient(135deg, #0A1628 0%, #1F4860 50%, #0F3D2E 100%)";

  return (
    <section className="relative h-[min(100vh,920px)] min-h-[580px] w-full overflow-hidden text-white md:min-h-[720px]">
      {/* Background image */}
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroBg}), ${fallback}`,
          backgroundPosition: "center 30%",
        }}
      />
      {/* Overlay gradient */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,22,40,0.55) 0%, rgba(10,22,40,0.18) 35%, rgba(10,22,40,0.18) 60%, rgba(10,22,40,0.85) 100%)",
        }}
      />

      <div className="absolute inset-0 flex flex-col px-4 pt-28 pb-8 md:px-10 md:pt-[120px] md:pb-10">
        <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-end">
          {/* Edition label */}
          <div className="absolute top-0 left-0 flex items-center gap-3.5">
            <div className="h-px w-8 bg-white/60" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/85">
              {lang === "id" ? "Edisi 04 · Pelayaran Nusantara" : "Edition 04 · Indonesian Archipelago"}
            </span>
          </div>

          {/* Headline */}
          <div className="max-w-[920px]">
            <h1
              className="font-display m-0 font-normal leading-[0.94] tracking-[-0.02em] text-white"
              style={{ fontSize: "clamp(44px, 8vw, 124px)" }}
            >
              {lang === "id" ? (
                <>
                  Perjalanan
                  <br />
                  <em className="italic font-light text-gold">Anda,</em>{" "}
                  kisah <em className="italic font-light text-gold">kami.</em>
                </>
              ) : (
                <>
                  Your
                  <br />
                  <em className="italic font-light text-gold">journey,</em>{" "}
                  our <em className="italic font-light text-gold">story.</em>
                </>
              )}
            </h1>
            <p className="mt-6 max-w-[540px] text-[15px] leading-[1.55] text-white/88 md:mt-7 md:text-[17px]">
              {lang === "id"
                ? "Wandera merancang perjalanan kecil dan disengaja di seluruh Nusantara — pulau demi pulau, dengan pemandu yang menyebutnya rumah."
                : "Wandera crafts small, deliberate journeys across the Indonesian archipelago — island by island, with guides who call it home."}
            </p>
          </div>

          {/* Search widget */}
          <div className="mt-10 mb-6 md:mt-14 md:mb-7">
            <HeroSearch lang={lang} onSearch={onSearch} />
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/18 pt-5">
            <div className="flex flex-wrap gap-6 md:gap-12">
              {[
                { k: "12,400+", v: lang === "id" ? "tamu sejak 2017" : "guests since 2017" },
                { k: "4.94 / 5", v: lang === "id" ? "rata-rata ulasan" : "average rating" },
                { k: "92%", v: lang === "id" ? "pemandu lokal" : "local guides" },
              ].map((s) => (
                <div key={s.k}>
                  <div className="font-display text-2xl font-normal md:text-[28px]">{s.k}</div>
                  <div className="font-mono mt-1 text-[10px] uppercase tracking-[0.16em] text-white/70">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
            <div className="font-mono hidden text-[10px] uppercase tracking-[0.18em] text-white/60 sm:block">
              {lang === "id" ? "↓ gulir untuk menjelajah" : "↓ scroll to explore"}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Popular Destinations ──────────────────────────────────────

const navBtnCls =
  "inline-flex size-11 items-center justify-center rounded-full border border-rule bg-bg text-ink transition-all duration-200 hover:bg-surface-alt cursor-pointer";

function PopularDestinations({
  lang,
  currency,
  wishlist,
  onWish,
  onSelect,
}: {
  lang: Lang;
  currency: Currency;
  wishlist: string[];
  onWish: (id: string) => void;
  onSelect: (id: string) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <section className="bg-bg px-4 py-16 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader
          eyebrow={lang === "id" ? "01 — Tujuan" : "01 — Destinations"}
          title={
            lang === "id" ? (
              <>
                Pulau yang akan <em className="italic text-gold">memanggil</em> Anda kembali.
              </>
            ) : (
              <>
                Islands that will <em className="italic text-gold">call you</em> back.
              </>
            )
          }
          action={
            <div className="flex gap-2">
              <button onClick={() => scroll(-1)} className={navBtnCls}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </button>
              <button onClick={() => scroll(1)} className={navBtnCls}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          }
        />
      </div>
      <div
        ref={scrollRef}
        className="hide-scroll mx-auto mt-0 flex gap-5 overflow-x-auto scroll-snap-type-x-mandatory px-4 pb-6 pt-2 md:px-10"
        style={{ maxWidth: 1280 + 80, scrollSnapType: "x mandatory" }}
      >
        {destinations.map((d) => (
          <div key={d.id} className="w-[280px] shrink-0 scroll-snap-align-start sm:w-[320px]">
            <DestinationCard
              dest={d}
              lang={lang}
              currency={currency}
              wished={wishlist.includes(d.id)}
              onWish={onWish}
              onClick={() => onSelect(d.id)}
              layout="compact"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Why Us ────────────────────────────────────────────────────

function WhyUs({ lang }: { lang: Lang }) {
  return (
    <section className="relative bg-surface-alt px-4 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader
          eyebrow={lang === "id" ? "02 — Alasan" : "02 — Why us"}
          title={
            lang === "id" ? (
              <>
                Kemewahan yang tidak terlihat{" "}
                <em className="italic text-gold">di brosur.</em>
              </>
            ) : (
              <>
                The luxury you <em className="italic text-gold">can&apos;t see</em> in a brochure.
              </>
            )
          }
        />
        <div className="mt-6 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <div key={i} className="relative border-t border-ink pt-7">
              <div className="font-mono mb-8 text-[11px] uppercase tracking-[0.18em] text-gold">
                0{i + 1}
              </div>
              <h3 className="font-display m-0 text-[22px] font-normal leading-[1.15] tracking-[-0.01em] text-ink md:text-[26px]">
                {t(p.title, lang)}
              </h3>
              <p className="mt-3.5 text-[14px] leading-[1.55] text-ink-soft">
                {t(p.body, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Featured Journeys ─────────────────────────────────────────

function FeaturedJourneys({
  lang,
  currency,
  onSelect,
}: {
  lang: Lang;
  currency: Currency;
  onSelect: (id: string) => void;
}) {
  return (
    <section className="bg-bg px-4 py-16 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader
          eyebrow={lang === "id" ? "03 — Unggulan" : "03 — Featured"}
          title={
            lang === "id" ? (
              <>
                Perjalanan yang{" "}
                <em className="italic text-gold">dirancang tangan</em> musim ini.
              </>
            ) : (
              <>
                Journeys we <em className="italic text-gold">handcrafted</em> this season.
              </>
            )
          }
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredPackages.map((pkg, i) => (
            <article
              key={pkg.id}
              onClick={() => onSelect("raja-ampat")}
              className={cn(
                "relative cursor-pointer overflow-hidden rounded-2xl bg-ink text-white transition-transform duration-400 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-1",
                i === 1 ? "md:-translate-y-8" : ""
              )}
              style={{ aspectRatio: i === 1 ? "3/4" : "3/4.2" }}
            >
              <PhotoPlaceholder
                swatch={pkg.swatch}
                aspect="auto"
                style={{ position: "absolute", inset: 0, height: "100%", aspectRatio: "auto" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 to-ink/5" />
              <div className="absolute top-5 left-5 right-5 flex items-start justify-between">
                {pkg.tag ? <Tag kind={tagKindFor(pkg.tag)}>{pkg.tag}</Tag> : <span />}
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/85">
                  0{i + 1} / 03
                </span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
                  {t(pkg.sub, lang)} · {pkg.nights} {lang === "id" ? "malam" : "nights"}
                </div>
                <h3 className="font-display m-0 mt-2.5 mb-[18px] text-[28px] font-normal leading-[1.05] tracking-[-0.01em] md:text-[32px]">
                  {t(pkg.title, lang)}
                </h3>
                <div className="flex items-center justify-between border-t border-white/25 pt-4">
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/65">
                      {t(COPY.startingFrom, lang)}
                    </div>
                    <div className="font-display mt-0.5 text-[22px]">
                      {fmtPrice(pkg.priceIDR, pkg.priceUSD, currency)}
                    </div>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                    {lang === "id" ? "Lihat →" : "View →"}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ──────────────────────────────────────────────

function Testimonials({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const r = reviews[active];

  return (
    <section className="relative overflow-hidden bg-ink px-4 py-16 text-white md:px-10 md:py-28">
      {/* Decorative radial */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[120px] -top-[80px] size-[480px] rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(245,166,35,0.18), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-[1280px]">
        {/* Eyebrow */}
        <div className="mb-10 flex items-center gap-3">
          <div className="h-px w-6 bg-gold" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
            {lang === "id" ? "04 — Surat" : "04 — Letters"}
          </span>
        </div>

        {/* Quote */}
        <blockquote className="m-0 p-0">
          <span
            className="font-display inline-block align-top text-gold"
            style={{ fontSize: "clamp(80px, 15vw, 240px)", lineHeight: 0.6, marginRight: 24, marginTop: 32 }}
          >
            &ldquo;
          </span>
          <p
            className="font-display inline font-light italic text-white"
            style={{ fontSize: "clamp(22px, 3.5vw, 48px)", lineHeight: 1.25, letterSpacing: "-0.005em", maxWidth: 1100 }}
          >
            {t(r.text, lang)}
          </p>
        </blockquote>

        {/* Attribution + nav */}
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="inline-flex size-14 shrink-0 items-center justify-center rounded-full font-display text-[20px] font-medium text-ink"
              style={{ background: "linear-gradient(135deg, var(--wandera-gold), #C2855A)" }}>
              {r.avatar}
            </div>
            <div>
              <div className="font-display text-[20px] font-medium">{r.name}</div>
              <div className="font-mono mt-1 text-[11px] uppercase tracking-[0.14em] text-white/65">
                {r.location} · {r.trip}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
              {String(active + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}
            </div>
            <div className="flex gap-1.5">
              <button
                onClick={() => setActive((active - 1 + reviews.length) % reviews.length)}
                className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-transparent text-white transition-colors hover:bg-white/10"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
                </svg>
              </button>
              <button
                onClick={() => setActive((active + 1) % reviews.length)}
                className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-transparent text-white transition-colors hover:bg-white/10"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Newsletter ────────────────────────────────────────────────

function Newsletter({ lang }: { lang: Lang }) {
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);

  return (
    <section className="bg-bg px-4 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1180px] overflow-hidden rounded-3xl border border-rule bg-surface p-6 sm:p-10 md:p-[72px_60px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-6 bg-gold" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-soft">
                {lang === "id" ? "Buletin" : "Newsletter"}
              </span>
            </div>
            <h2
              className="font-display m-0 font-normal leading-none tracking-[-0.015em] text-ink"
              style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
            >
              {t(COPY.newsletter, lang)}
            </h2>
            <p className="mt-4 max-w-[460px] text-[15px] leading-[1.6] text-ink-soft">
              {t(COPY.newsletterSub, lang)}
            </p>
          </div>

          <div>
            {!subbed ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubbed(true);
                }}
                className="flex flex-col gap-2 rounded-[14px] border border-rule bg-bg p-1.5 sm:flex-row"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t(COPY.yourEmail, lang)}
                  className="font-body min-w-0 flex-1 border-none bg-transparent px-4 py-4 text-[15px] text-ink outline-none placeholder:text-ink-soft"
                />
                <button
                  type="submit"
                  className="font-body rounded-[10px] border-none bg-ink px-6 py-3.5 text-[13px] font-medium tracking-[0.02em] text-bg transition-colors hover:bg-gold hover:text-ink"
                >
                  {t(COPY.subscribe, lang)}
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-3.5 rounded-[14px] border border-gold bg-bg px-5 py-5">
                <div className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <div className="font-display text-[18px] text-ink">
                    {lang === "id" ? "Selamat datang." : "You're in."}
                  </div>
                  <div className="mt-0.5 text-[13px] text-ink-soft">
                    {lang === "id"
                      ? "Catatan Minggu pertama tiba minggu ini."
                      : "Your first Sunday letter lands this week."}
                  </div>
                </div>
              </div>
            )}
            <div className="font-mono mt-3.5 text-[10px] uppercase tracking-[0.14em] text-ink-soft">
              {lang === "id" ? "32.000+ pembaca · berhenti kapan saja" : "32,000+ readers · unsubscribe anytime"}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
