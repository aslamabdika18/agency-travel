"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PhotoPlaceholder } from "@/components/shared/photo-placeholder";
import { useApp } from "@/lib/context/app-context";
import { t, COPY } from "@/lib/i18n";
import { fmtPrice } from "@/lib/formatters/currency";
import { destinations } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Lang, Currency } from "@/types/wandera";

interface BookingPageProps {
  tripId: string;
}

interface TravelerInfo {
  name: string;
  email: string;
  phone: string;
  passport: string;
  notes: string;
}

const STEPS = [
  { n: 1, en: "Trip details", id: "Detail perjalanan" },
  { n: 2, en: "Traveler info", id: "Info wisatawan" },
  { n: 3, en: "Payment", id: "Pembayaran" },
  { n: 4, en: "Confirmation", id: "Konfirmasi" },
];

export function BookingPage({ tripId }: BookingPageProps) {
  const { lang, currency } = useApp();
  const router = useRouter();
  const dest = destinations.find((d) => d.id === tripId) ?? destinations[1];
  const [step, setStep] = useState(1);
  const [info, setInfo] = useState<TravelerInfo>({ name: "", email: "", phone: "", passport: "", notes: "" });
  const [payment, setPayment] = useState("card");
  const [travelers, setTravelers] = useState(2);

  const total = dest.priceIDR * travelers;
  const totalUSD = dest.priceUSD * travelers;

  const next = () => setStep(Math.min(4, step + 1));
  const prev = () => setStep(Math.max(1, step - 1));

  return (
    <main className="min-h-screen bg-bg pt-20">
      {/* Step indicator */}
      <section className="border-b border-rule px-4 pt-10 pb-8 md:px-10 md:pt-12">
        <div className="mx-auto max-w-[1100px]">
          <div className="mb-5 flex items-center gap-3">
            <div className="h-px w-6 bg-gold" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink">
              {lang === "id" ? "Pemesanan" : "Booking"} · {t(dest.name, lang)}
            </span>
          </div>
          {/* Steps — horizontal scroll on mobile */}
          <div className="hide-scroll overflow-x-auto">
            <div className="flex min-w-max items-center gap-0">
              {STEPS.map((s, i) => {
                const active = step === s.n;
                const done = step > s.n;
                return (
                  <div key={s.n} className={cn("flex items-center", i < STEPS.length - 1 ? "flex-1" : "")}>
                    <div className="flex shrink-0 items-center gap-3">
                      <div
                        className={cn(
                          "font-mono inline-flex size-10 items-center justify-center rounded-full text-[12px] tracking-[0.1em] transition-all duration-350",
                          done ? "border border-gold bg-gold text-ink" :
                          active ? "border border-ink bg-ink text-bg" :
                          "border border-rule text-ink-soft"
                        )}
                      >
                        {done ? (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        ) : `0${s.n}`}
                      </div>
                      <div className="hidden sm:block">
                        <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft">
                          Step 0{s.n}
                        </div>
                        <div className={cn("font-display text-[16px] mt-0.5", active || done ? "text-ink" : "text-ink-soft")}>
                          {s[lang]}
                        </div>
                      </div>
                    </div>
                    {i < STEPS.length - 1 && (
                      <div
                        className={cn("mx-4 h-px flex-1 transition-colors duration-350", done ? "bg-gold" : "bg-rule")}
                        style={{ minWidth: 32 }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Content + sidebar — stacked on mobile, 2-col on lg */}
      <section className="px-4 pt-10 pb-20 md:px-10">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-start gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            {step === 1 && <StepTrip dest={dest} lang={lang} currency={currency} travelers={travelers} setTravelers={setTravelers} />}
            {step === 2 && <StepTraveler info={info} setInfo={setInfo} lang={lang} />}
            {step === 3 && <StepPayment payment={payment} setPayment={setPayment} lang={lang} />}
            {step === 4 && <StepConfirm dest={dest} lang={lang} currency={currency} info={info} total={total} totalUSD={totalUSD} />}

            {step < 4 && (
              <div className="mt-10 flex justify-between border-t border-rule pt-7">
                <button onClick={step === 1 ? () => router.back() : prev} className={ghostBtnCls}>
                  ← {step === 1 ? (lang === "id" ? "Batal" : "Cancel") : (lang === "id" ? "Kembali" : "Back")}
                </button>
                <button onClick={step === 3 ? () => setStep(4) : next} className={primaryBtnCls}>
                  {step === 3
                    ? `${lang === "id" ? "Bayar" : "Pay"} ${fmtPrice(total, totalUSD, currency)}`
                    : (lang === "id" ? "Lanjut" : "Continue")} →
                </button>
              </div>
            )}
            {step === 4 && (
              <div className="mt-10 flex justify-center">
                <button onClick={() => router.push("/dashboard")} className={primaryBtnCls}>
                  {lang === "id" ? "Ke Dasbor" : "Go to dashboard"} →
                </button>
              </div>
            )}
          </div>

          {/* Order summary — full width card on mobile, sticky sidebar on lg */}
          <aside className="lg:sticky lg:top-[100px]">
            <div className="overflow-hidden rounded-[20px] border border-rule bg-surface shadow-[0_20px_40px_-20px_rgba(10,22,40,0.18)]">
              <div className="relative h-[140px] sm:h-[160px]">
                <PhotoPlaceholder swatch={dest.swatch} aspect="auto" style={{ height: "100%", aspectRatio: "auto" }} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="font-mono text-[9px] uppercase tracking-[0.18em] opacity-80">{dest.region}</div>
                  <div className="font-display mt-0.5 text-[20px]">{t(dest.name, lang)}</div>
                </div>
              </div>
              <div className="p-5 sm:p-[22px]">
                <div className="font-mono mb-3.5 text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                  {lang === "id" ? "Ringkasan pesanan" : "Order summary"}
                </div>
                {[
                  { k: lang === "id" ? "Tanggal" : "Date", v: "Jul 14 – Jul 21, 2026" },
                  { k: lang === "id" ? "Durasi" : "Duration", v: t(dest.duration, lang) },
                  { k: t(COPY.travelers, lang), v: `${travelers} ${lang === "id" ? "orang" : "people"}` },
                  { k: lang === "id" ? "Per orang" : "Per person", v: fmtPrice(dest.priceIDR, dest.priceUSD, currency) },
                ].map((r) => (
                  <div key={r.k} className="flex justify-between border-b border-rule py-2.5 text-[13px] text-ink">
                    <span className="text-ink-soft">{r.k}</span>
                    <span className="font-medium">{r.v}</span>
                  </div>
                ))}
                <div className="flex items-baseline justify-between py-4 pb-1">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">Total</span>
                  <span className="font-display text-[24px] text-ink md:text-[26px]">{fmtPrice(total, totalUSD, currency)}</span>
                </div>
              </div>
            </div>
            <div className="mt-3.5 rounded-xl border border-rule bg-surface-alt px-4 py-4 text-[12px] leading-[1.5] text-ink-soft">
              <strong className="mb-1 block text-ink">
                {lang === "id" ? "Pembatalan gratis" : "Free cancellation"}
              </strong>
              {lang === "id" ? "Sampai 30 hari sebelum keberangkatan." : "Up to 30 days before departure."}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

// ── Step 1 ────────────────────────────────────────────────────

function StepTrip({ dest, lang, currency, travelers, setTravelers }: {
  dest: (typeof destinations)[number];
  lang: Lang; currency: Currency; travelers: number; setTravelers: (n: number) => void;
}) {
  return (
    <div>
      <h2 className={stepTitleCls}>{lang === "id" ? "Konfirmasi detail" : "Confirm your details"}</h2>
      <p className={stepIntroCls}>{lang === "id" ? "Tinjau pilihan tanggal dan jumlah wisatawan sebelum melanjutkan." : "Review your dates and party size before we hold your spots."}</p>

      <FormBlock label={lang === "id" ? "Tanggal keberangkatan" : "Departure date"}>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {["Jul 14, 2026", "Aug 18, 2026", "Sep 22, 2026"].map((date, i) => (
            <button
              key={date}
              className={cn(
                "font-body cursor-pointer rounded-xl border py-4 px-3.5 text-left transition-colors",
                i === 0 ? "border-ink bg-ink text-bg" : "border-rule bg-bg text-ink hover:border-ink-soft"
              )}
            >
              <div className="font-mono text-[9px] uppercase tracking-[0.16em] opacity-70">{date.split(",")[0]}</div>
              <div className="font-display mt-1 text-[20px]">2026</div>
              <div className={cn("font-mono mt-1.5 text-[10px]", i === 0 ? "text-gold" : "text-ink-soft")}>
                {i === 0 ? "4 spots left" : "Available"}
              </div>
            </button>
          ))}
        </div>
      </FormBlock>

      <FormBlock label={t(COPY.travelers, lang)}>
        <div className="flex items-center justify-between rounded-xl border border-rule px-5 py-4">
          <div>
            <div className="text-[14px] text-ink">
              {travelers} {lang === "id" ? "wisatawan" : travelers === 1 ? "traveler" : "travelers"}
            </div>
            <div className="mt-0.5 text-[12px] text-ink-soft">
              {fmtPrice(dest.priceIDR, dest.priceUSD, currency)} × {travelers}
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setTravelers(Math.max(1, travelers - 1))} className={smallStepBtnCls}>−</button>
            <button onClick={() => setTravelers(Math.min(14, travelers + 1))} className={smallStepBtnCls}>+</button>
          </div>
        </div>
      </FormBlock>

      <FormBlock label={lang === "id" ? "Tambahan opsional" : "Optional add-ons"}>
        {[
          { en: "Private airport transfer", id: "Transfer bandara pribadi", price: "+ Rp 850.000" },
          { en: "Underwater photographer", id: "Fotografer bawah air", price: "+ Rp 2.400.000" },
          { en: "Carbon offset (already 100%, top-up)", id: "Offset karbon (sudah 100%, tambahan)", price: "+ Rp 250.000" },
        ].map((a, i) => (
          <label key={i} className="mb-2 flex cursor-pointer items-center gap-3.5 rounded-xl border border-rule px-5 py-4">
            <input type="checkbox" defaultChecked={i === 0} style={{ accentColor: "var(--wandera-gold)" }} />
            <div className="flex-1">
              <div className="text-[14px] text-ink">{lang === "id" ? a.id : a.en}</div>
            </div>
            <div className="font-mono text-[11px] tracking-[0.06em] text-ink-soft">{a.price}</div>
          </label>
        ))}
      </FormBlock>
    </div>
  );
}

// ── Step 2 ────────────────────────────────────────────────────

function StepTraveler({ info, setInfo, lang }: { info: TravelerInfo; setInfo: (i: TravelerInfo) => void; lang: Lang }) {
  const upd = (k: keyof TravelerInfo) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setInfo({ ...info, [k]: e.target.value });
  return (
    <div>
      <h2 className={stepTitleCls}>{lang === "id" ? "Wisatawan utama" : "Lead traveler"}</h2>
      <p className={stepIntroCls}>{lang === "id" ? "Persis seperti tertera di paspor." : "Exactly as it appears on the passport."}</p>
      <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 sm:gap-4">
        <FormInput label={lang === "id" ? "Nama lengkap" : "Full name"} value={info.name} onChange={upd("name")} placeholder="Amara Putri" />
        <FormInput label="Email" value={info.email} onChange={upd("email")} placeholder="amara@email.com" type="email" />
        <FormInput label={lang === "id" ? "Telepon" : "Phone"} value={info.phone} onChange={upd("phone")} placeholder="+62 812 3456 7890" />
        <FormInput label={lang === "id" ? "Nomor paspor" : "Passport number"} value={info.passport} onChange={upd("passport")} placeholder="A 9876543" />
      </div>
      <div className="mt-4">
        <FormBlock label={lang === "id" ? "Permintaan khusus" : "Special requests"}>
          <textarea
            value={info.notes}
            onChange={upd("notes")}
            placeholder={lang === "id" ? "Diet, alergi, perayaan..." : "Dietary, allergies, celebrations..."}
            rows={4}
            className="font-body w-full resize-y rounded-xl border border-rule bg-bg px-5 py-4 text-[14px] text-ink outline-none transition-colors focus:border-ink"
          />
        </FormBlock>
      </div>
      <div className="mt-6 flex gap-3.5 rounded-xl bg-surface-alt px-5 py-5 text-[13px] leading-[1.5] text-ink-soft">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mt-0.5 shrink-0 text-gold">
          <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <div>
          {lang === "id"
            ? "Wandera tidak menyimpan nomor paspor lebih dari 90 hari setelah perjalanan. Data dienkripsi sesuai UU No. 27/2022."
            : "Wandera retains passport numbers for no more than 90 days post-travel. All data is encrypted at rest."}
        </div>
      </div>
    </div>
  );
}

// ── Step 3 ────────────────────────────────────────────────────

function StepPayment({ payment, setPayment, lang }: { payment: string; setPayment: (p: string) => void; lang: Lang }) {
  const methods = [
    { v: "card", en: "Credit / debit card", id: "Kartu kredit / debit", sub: "Visa, Mastercard, Amex" },
    { v: "bank", en: "Bank transfer", id: "Transfer bank", sub: "BCA, Mandiri, BNI · 1×24 hours" },
    { v: "ewallet", en: "E-Wallet", id: "Dompet digital", sub: "GoPay, OVO, DANA, ShopeePay" },
  ];
  return (
    <div>
      <h2 className={stepTitleCls}>{lang === "id" ? "Cara pembayaran" : "How would you like to pay?"}</h2>
      <p className={stepIntroCls}>{lang === "id" ? "Bayar penuh, atau setor 30% sekarang." : "Pay in full, or hold your spot with 30% now."}</p>
      <div className="flex flex-col gap-2.5">
        {methods.map((m) => (
          <button
            key={m.v}
            onClick={() => setPayment(m.v)}
            className={cn(
              "flex cursor-pointer items-center gap-4 rounded-[14px] border px-5 py-5 text-left transition-all duration-200",
              payment === m.v ? "border-ink bg-surface-alt" : "border-rule bg-bg hover:border-ink-soft"
            )}
          >
            <div className={cn(
              "relative size-[22px] shrink-0 rounded-full border border-ink",
              payment === m.v ? "bg-ink" : "bg-transparent"
            )}>
              {payment === m.v && <div className="absolute inset-[5px] rounded-full bg-gold" />}
            </div>
            <div className="flex-1">
              <div className="font-display text-[18px] text-ink">{m[lang]}</div>
              <div className="font-mono mt-1 text-[11px] tracking-[0.08em] text-ink-soft">{m.sub}</div>
            </div>
          </button>
        ))}
      </div>
      {payment === "card" && (
        <div className="mt-6 rounded-2xl bg-surface-alt p-5 sm:p-6">
          <FormInput label={lang === "id" ? "Nomor kartu" : "Card number"} placeholder="•••• •••• •••• ••••" />
          <div className="grid grid-cols-1 gap-0 sm:grid-cols-3 sm:gap-3">
            <FormInput label={lang === "id" ? "Berlaku" : "Expiry"} placeholder="MM / YY" />
            <FormInput label="CVC" placeholder="•••" />
            <FormInput label={lang === "id" ? "Kode pos" : "Postal code"} placeholder="80361" />
          </div>
        </div>
      )}
    </div>
  );
}

// ── Step 4 ────────────────────────────────────────────────────

function StepConfirm({ dest, lang, currency, info, total, totalUSD }: {
  dest: (typeof destinations)[number]; lang: Lang; currency: Currency;
  info: TravelerInfo; total: number; totalUSD: number;
}) {
  const code = `WND-26${Math.floor(Math.random() * 900 + 100)}`;
  return (
    <div>
      <div className="mb-6 inline-flex size-[88px] items-center justify-center rounded-full bg-gold text-ink">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <h2 className={cn(stepTitleCls, "text-[44px] sm:text-[56px]")}>
        {lang === "id" ? "Anda terkonfirmasi." : "You're confirmed."}
      </h2>
      <p className={stepIntroCls}>
        {lang === "id"
          ? `Selamat, ${info.name || "petualang"}. Itinerari dan tanda terima dikirim ke ${info.email || "email Anda"}.`
          : `Congratulations, ${info.name || "traveler"}. Your itinerary and receipt are on the way to ${info.email || "your inbox"}.`}
      </p>
      <div className="mt-8 rounded-[20px] bg-ink p-6 text-white sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/15 pb-[18px]">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
              {lang === "id" ? "Kode pemesanan" : "Booking code"}
            </div>
            <div className="font-display mt-1 text-[24px] sm:text-[28px]">{code}</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
              {lang === "id" ? "Total dibayar" : "Total paid"}
            </div>
            <div className="font-display mt-1 text-[24px] text-gold sm:text-[28px]">
              {fmtPrice(total, totalUSD, currency)}
            </div>
          </div>
        </div>
        <div className="pt-[18px] text-[14px] leading-[1.7]">
          <strong className="font-display text-[20px] font-normal sm:text-[22px]">
            {t(dest.name, lang)} · {t(dest.duration, lang)}
          </strong>
          <br />
          <span className="text-white/70">
            Jul 14 – Jul 21, 2026 · {info.name || "Lead traveler"}
          </span>
        </div>
      </div>
      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { en: "Add to calendar", id: "Tambah kalender" },
          { en: "Download itinerary", id: "Unduh rencana" },
          { en: "Message concierge", id: "Hubungi concierge" },
        ].map((a, i) => (
          <button key={i} className={cn(ghostBtnCls, "justify-center py-3.5")}>
            {lang === "id" ? a.id : a.en}
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Shared helpers ────────────────────────────────────────────

function FormBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-[22px]">
      <div className="font-mono mb-3 text-[10px] uppercase tracking-[0.16em] text-ink">{label}</div>
      {children}
    </div>
  );
}

function FormInput({ label, value = "", onChange, placeholder, type = "text" }: {
  label?: string; value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string; type?: string;
}) {
  return (
    <div className="mt-3.5">
      {label && (
        <div className="font-mono mb-2 text-[10px] uppercase tracking-[0.16em] text-ink-soft">{label}</div>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="font-body w-full rounded-xl border border-rule bg-bg px-[18px] py-3.5 text-[14px] text-ink outline-none transition-colors focus:border-ink"
      />
    </div>
  );
}

const stepTitleCls = "font-display m-0 text-[36px] font-normal leading-[1.05] tracking-[-0.015em] text-ink sm:text-[44px]";
const stepIntroCls = "mt-3.5 mb-9 max-w-[560px] text-[15px] leading-[1.55] text-ink-soft";
const primaryBtnCls = "inline-flex cursor-pointer items-center gap-2.5 rounded-[14px] border-none bg-ink px-7 py-4 text-[13px] font-medium uppercase tracking-[0.04em] text-bg transition-colors hover:bg-gold hover:text-ink";
const ghostBtnCls = "inline-flex cursor-pointer items-center gap-2.5 rounded-[14px] border border-rule bg-transparent px-6 py-4 text-[13px] font-medium uppercase tracking-[0.04em] text-ink transition-colors hover:border-ink";
const smallStepBtnCls = "inline-flex size-7 cursor-pointer items-center justify-center rounded-full border border-rule bg-bg text-[14px] text-ink hover:bg-surface-alt";
