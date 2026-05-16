"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart,
  Star,
  Bell,
  Globe,
  DollarSign,
  ChevronRight,
  MapPin,
  CalendarDays,
  Users,
  Clock,
} from "lucide-react";
import {
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardSidebar } from "./dashboard-sidebar";
import { PhotoPlaceholder } from "@/components/shared/photo-placeholder";
import { StarRow } from "@/components/shared/star-row";
import { useApp } from "@/lib/context/app-context";
import { t } from "@/lib/i18n";
import { fmtIDR, fmtUSD } from "@/lib/formatters/currency";
import { destinations, pastBookings } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Lang, Currency } from "@/types/wandera";

type Tab = "trips" | "wishlist" | "profile" | "settings";

const UPCOMING = {
  id: "WND-2501",
  trip: { en: "Raja Ampat Liveaboard", id: "Liveaboard Raja Ampat" },
  date: new Date("2026-08-14T06:00:00"),
  duration: { en: "7 days · 6 nights", id: "7 hari · 6 malam" },
  guide: "Pak Yan Mambrasar",
  meetPoint: { en: "Sorong Airport, Terminal 2", id: "Bandara Sorong, Terminal 2" },
  swatch: ["#0B3556", "#2A86B0", "#9FD8D0"] as [string, string, string],
  total: 18900000,
};

function useCountdown(target: Date) {
  const [diff, setDiff] = useState(() => target.getTime() - Date.now());
  useEffect(() => {
    const id = setInterval(() => setDiff(target.getTime() - Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);
  const total = Math.max(0, diff);
  const days = Math.floor(total / 86400000);
  const hours = Math.floor((total % 86400000) / 3600000);
  const mins = Math.floor((total % 3600000) / 60000);
  const secs = Math.floor((total % 60000) / 1000);
  return { days, hours, mins, secs };
}

// ── Trips Section ─────────────────────────────────────────────

function TripsSection({ lang, currency }: { lang: Lang; currency: Currency }) {
  const { days, hours, mins, secs } = useCountdown(UPCOMING.date);
  const upcoming = destinations[1];

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div>
        <h1 className="font-display text-3xl font-normal tracking-tight text-[color:var(--wandera-ink)] sm:text-4xl lg:text-5xl">
          {lang === "id" ? "Selamat datang kembali, " : "Welcome back, "}
          <em className="italic text-[color:var(--wandera-gold)]">Amara.</em>
        </h1>
        <p className="mt-3 text-sm text-[color:var(--wandera-ink-soft)] sm:text-base">
          {lang === "id"
            ? "Petualangan Anda berikutnya semakin dekat."
            : "Your next adventure is getting closer."}
        </p>
      </div>

      {/* Upcoming trip card */}
      <div className="relative overflow-hidden rounded-2xl bg-[color:var(--wandera-ink)] text-white">
        <div className="absolute inset-0">
          <PhotoPlaceholder swatch={upcoming.swatch} style={{ width: "100%", height: "100%" }} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A1628]/90 via-[#0A1628]/70 to-[#0A1628]/40" />

        <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          {/* Left */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-6 bg-[color:var(--wandera-gold)]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/70">
                {lang === "id" ? "Berikutnya" : "Up next"} · {UPCOMING.id}
              </span>
            </div>
            <h2 className="font-display text-2xl font-normal leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              {t(upcoming.name, lang)},{" "}
              <em className="italic text-[color:var(--wandera-gold)]">{t(upcoming.keyLine, lang)}</em>
            </h2>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-white/80">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-3.5" />
                {UPCOMING.date.toLocaleDateString(lang === "id" ? "id-ID" : "en-GB", {
                  month: "short",
                  day: "numeric",
                })}
                {" – "}
                {new Date(UPCOMING.date.getTime() + 6 * 86400000).toLocaleDateString(
                  lang === "id" ? "id-ID" : "en-GB",
                  { month: "short", day: "numeric", year: "numeric" }
                )}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="size-3.5" />
                {upcoming.region}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="size-3.5" />
                {UPCOMING.guide}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className="bg-[color:var(--wandera-gold)] text-[color:var(--wandera-ink)] hover:bg-[color:var(--wandera-gold)]/90">
                <Link href={`/destinations/${upcoming.id}`}>
                  {lang === "id" ? "Buka rencana" : "Open itinerary"} →
                </Link>
              </Button>
              <Button variant="outline" className="border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white">
                {lang === "id" ? "Hubungi concierge" : "Message concierge"}
              </Button>
            </div>
          </div>

          {/* Countdown glass card */}
          <div className="rounded-2xl border border-white/16 bg-white/6 p-6 backdrop-blur-xl">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
              {lang === "id" ? "Hitung mundur" : "Departing in"}
            </p>
            <div className="grid grid-cols-4 gap-3">
              {[
                { v: days, l: lang === "id" ? "hari" : "days" },
                { v: hours, l: lang === "id" ? "jam" : "hrs" },
                { v: mins, l: lang === "id" ? "mnt" : "min" },
                { v: secs, l: lang === "id" ? "dtk" : "sec" },
              ].map((x, i) => (
                <div key={i} className="text-center">
                  <div
                    className={cn(
                      "font-display text-4xl leading-none tabular-nums",
                      i === 0 ? "text-[color:var(--wandera-gold)]" : "text-white"
                    )}
                  >
                    {String(x.v).padStart(2, "0")}
                  </div>
                  <div className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">
                    {x.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Trip history */}
      <div>
        <div className="mb-5 flex items-baseline justify-between">
          <h3 className="font-display text-2xl font-normal text-[color:var(--wandera-ink)]">
            {lang === "id" ? "Riwayat perjalanan" : "Trip history"}
          </h3>
          <span className="font-mono text-xs tracking-[0.14em] text-[color:var(--wandera-ink-soft)]">
            {pastBookings.length} {lang === "id" ? "perjalanan" : "trips"}
          </span>
        </div>
        <Card>
          <ScrollArea className="w-full">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-[color:var(--wandera-surface-alt)]">
                  {[
                    lang === "id" ? "Kode" : "Code",
                    lang === "id" ? "Perjalanan" : "Trip",
                    lang === "id" ? "Tanggal" : "Date",
                    "Status",
                    "Total",
                    "",
                  ].map((h, i) => (
                    <th
                      key={i}
                      className={cn(
                        "px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--wandera-ink-soft)] font-medium",
                        i === 5 ? "text-right" : "text-left"
                      )}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pastBookings.map((b, i) => (
                  <tr
                    key={b.id}
                    className={cn(
                      "transition-colors hover:bg-[color:var(--wandera-surface-alt)]/50",
                      i < pastBookings.length - 1 && "border-b border-[color:var(--wandera-rule)]"
                    )}
                  >
                    <td className="px-4 py-3 font-mono text-xs text-[color:var(--wandera-ink-soft)]">
                      {b.id}
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-display text-base text-[color:var(--wandera-ink)]">
                        {t(b.trip, lang)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[color:var(--wandera-ink-soft)]">
                      {b.date}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary" className="gap-1.5 bg-emerald-50 font-mono text-[10px] uppercase tracking-wider text-emerald-800">
                        <span className="size-1.5 rounded-full bg-emerald-600" />
                        {b.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-display text-base text-[color:var(--wandera-ink)]">
                        {currency === "IDR" ? fmtIDR(b.total) : fmtUSD(Math.round(b.total / 15900))}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="outline" size="xs">
                        {lang === "id" ? "Lihat" : "View"}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollArea>
        </Card>
      </div>
    </div>
  );
}

// ── Wishlist Section ──────────────────────────────────────────

function WishlistSection({ lang, currency }: { lang: Lang; currency: Currency }) {
  const { wishlist, toggleWishlist } = useApp();
  const router = useRouter();
  const saved = destinations.filter((d) => wishlist.includes(d.id));

  if (saved.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-20 text-center">
          <Heart className="mb-4 size-10 text-[color:var(--wandera-rule)]" />
          <h3 className="font-display text-xl font-normal text-[color:var(--wandera-ink)]">
            {lang === "id" ? "Belum ada favorit" : "No saved destinations"}
          </h3>
          <p className="mt-2 max-w-[280px] text-sm text-[color:var(--wandera-ink-soft)]">
            {lang === "id"
              ? "Tap ikon hati di halaman tujuan untuk menyimpan favorit."
              : "Tap the heart icon on any destination to save it here."}
          </p>
          <Button asChild className="mt-6 bg-[color:var(--wandera-ink)] hover:bg-[color:var(--wandera-ink)]/90">
            <Link href="/destinations">
              {lang === "id" ? "Jelajahi Tujuan" : "Explore Destinations"}
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {saved.map((d) => {
        const price = currency === "IDR" ? fmtIDR(d.priceIDR) : fmtUSD(d.priceUSD);
        return (
          <Card
            key={d.id}
            className="cursor-pointer overflow-hidden transition-shadow hover:shadow-lg"
            onClick={() => router.push(`/destinations/${d.id}`)}
          >
            <div className="relative h-44">
              <PhotoPlaceholder swatch={d.swatch} label={d.name.en} style={{ width: "100%", height: "100%" }} />
              <button
                onClick={(e) => { e.stopPropagation(); toggleWishlist(d.id); }}
                className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-black/40 text-red-500 backdrop-blur-sm transition-colors hover:bg-black/60"
              >
                <Heart className="size-4" fill="currentColor" />
              </button>
            </div>
            <CardContent className="p-4">
              <h4 className="font-display text-base font-normal text-[color:var(--wandera-ink)]">
                {t(d.name, lang)}
              </h4>
              <p className="mt-0.5 text-xs text-[color:var(--wandera-ink-soft)]">
                {t(d.duration, lang)} · {d.region}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <StarRow rating={d.rating} reviews={d.reviews} small />
                <span className="text-sm font-bold text-[color:var(--wandera-ink)]">{price}</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

// ── Profile Section ───────────────────────────────────────────

function ProfileSection({ lang }: { lang: Lang }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: "Amara Putri",
    email: "amara.putri@example.com",
    phone: "+62 812 3456 7890",
    passport: "A1234567",
    nationality: "Indonesian",
    dob: "1992-04-15",
  });

  const fields: { key: keyof typeof form; label: { en: string; id: string }; type?: string }[] = [
    { key: "name", label: { en: "Full Name", id: "Nama Lengkap" } },
    { key: "email", label: { en: "Email Address", id: "Alamat Email" }, type: "email" },
    { key: "phone", label: { en: "Phone Number", id: "Nomor Telepon" }, type: "tel" },
    { key: "passport", label: { en: "Passport Number", id: "Nomor Paspor" } },
    { key: "nationality", label: { en: "Nationality", id: "Kewarganegaraan" } },
    { key: "dob", label: { en: "Date of Birth", id: "Tanggal Lahir" }, type: "date" },
  ];

  return (
    <Card className="overflow-hidden">
      {/* Avatar header */}
      <div className="flex items-center gap-5 bg-gradient-to-br from-[#0A1628] to-[#1a2d4a] p-6 sm:p-8">
        <Avatar className="size-16 shrink-0 sm:size-20">
          <AvatarFallback className="bg-gradient-to-br from-[#F5A623] to-[#c4842b] font-display text-2xl font-bold text-[#0A1628]">
            AP
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-display text-xl font-normal text-white sm:text-2xl">Amara Putri</h3>
          <p className="mt-1 text-sm text-white/50">amara.putri@example.com</p>
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#F5A623]/30 bg-[#F5A623]/15 px-2.5 py-1">
            <Star className="size-3 fill-[#F5A623] text-[#F5A623]" />
            <span className="text-[10px] font-semibold tracking-wider text-[#F5A623]">GOLD MEMBER · 3 Trips</span>
          </div>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map(({ key, label, type }) => (
            <div key={key} className="space-y-1.5">
              <Label className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[color:var(--wandera-ink-soft)]">
                {t(label, lang)}
              </Label>
              <Input
                type={type ?? "text"}
                value={form[key]}
                disabled={!editing}
                onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                className={cn(!editing && "bg-[color:var(--wandera-surface-alt)] text-[color:var(--wandera-ink-soft)]")}
              />
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {editing ? (
            <>
              <Button
                onClick={() => setEditing(false)}
                className="bg-[color:var(--wandera-ink)] hover:bg-[color:var(--wandera-ink)]/90"
              >
                {lang === "id" ? "Simpan Perubahan" : "Save Changes"}
              </Button>
              <Button variant="outline" onClick={() => setEditing(false)}>
                {lang === "id" ? "Batal" : "Cancel"}
              </Button>
            </>
          ) : (
            <Button variant="outline" onClick={() => setEditing(true)}>
              {lang === "id" ? "Edit Profil" : "Edit Profile"}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// ── Settings Section ──────────────────────────────────────────

function SettingsSection({ lang, currency }: { lang: Lang; currency: Currency }) {
  const { setLang, setCurrency } = useApp();
  const [notifs, setNotifs] = useState({
    booking: true,
    promotions: false,
    newsletter: true,
    reminders: true,
  });

  const notifItems: {
    key: keyof typeof notifs;
    label: { en: string; id: string };
    desc: { en: string; id: string };
  }[] = [
    {
      key: "booking",
      label: { en: "Booking Updates", id: "Update Pemesanan" },
      desc: { en: "Confirmation, payment, and status changes", id: "Konfirmasi, pembayaran, dan perubahan status" },
    },
    {
      key: "reminders",
      label: { en: "Trip Reminders", id: "Pengingat Perjalanan" },
      desc: { en: "Countdown alerts 7 days and 1 day before departure", id: "Pengingat 7 hari dan 1 hari sebelum keberangkatan" },
    },
    {
      key: "newsletter",
      label: { en: "Editorial Newsletter", id: "Newsletter Editorial" },
      desc: { en: "New articles, destination spotlights, travel stories", id: "Artikel baru, sorotan tujuan, cerita perjalanan" },
    },
    {
      key: "promotions",
      label: { en: "Promotions & Offers", id: "Promosi & Penawaran" },
      desc: { en: "Early-bird pricing and limited-slot alerts", id: "Harga early-bird dan slot terbatas" },
    },
  ];

  return (
    <div className="space-y-5">
      {/* Display preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="font-display text-base font-normal">
            {lang === "id" ? "Preferensi Tampilan" : "Display Preferences"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[color:var(--wandera-ink-soft)]">
              <Globe className="size-3" /> {lang === "id" ? "Bahasa" : "Language"}
            </Label>
            <div className="flex gap-2">
              {(["en", "id"] as Lang[]).map((l) => (
                <Button
                  key={l}
                  variant={lang === l ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLang(l)}
                  className={cn(
                    lang === l && "border-[color:var(--wandera-gold)] bg-[color:var(--wandera-gold)]/10 text-[color:var(--wandera-gold)] hover:bg-[color:var(--wandera-gold)]/20"
                  )}
                >
                  {l === "en" ? "English" : "Bahasa"}
                </Button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[color:var(--wandera-ink-soft)]">
              <DollarSign className="size-3" /> {lang === "id" ? "Mata Uang" : "Currency"}
            </Label>
            <div className="flex gap-2">
              {(["IDR", "USD"] as Currency[]).map((c) => (
                <Button
                  key={c}
                  variant={currency === c ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrency(c)}
                  className={cn(
                    currency === c && "border-[color:var(--wandera-gold)] bg-[color:var(--wandera-gold)]/10 text-[color:var(--wandera-gold)] hover:bg-[color:var(--wandera-gold)]/20"
                  )}
                >
                  {c}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-display text-base font-normal">
            <Bell className="size-4" />
            {lang === "id" ? "Notifikasi" : "Notifications"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {notifItems.map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[color:var(--wandera-ink)]">
                  {t(label, lang)}
                </p>
                <p className="text-xs text-[color:var(--wandera-ink-soft)]">{t(desc, lang)}</p>
              </div>
              <Switch
                checked={notifs[key]}
                onCheckedChange={(v) => setNotifs((n) => ({ ...n, [key]: v }))}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Danger zone */}
      <Card className="border-destructive/30">
        <CardContent className="flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <p className="text-sm font-semibold text-destructive">
              {lang === "id" ? "Hapus Akun" : "Delete Account"}
            </p>
            <p className="text-xs text-[color:var(--wandera-ink-soft)]">
              {lang === "id" ? "Tindakan ini tidak dapat diurungkan." : "This action cannot be undone."}
            </p>
          </div>
          <Button variant="destructive" size="sm">
            {lang === "id" ? "Hapus Akun" : "Delete Account"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

// ── Dashboard Page ────────────────────────────────────────────

const tabTitles: Record<Tab, { en: string; id: string }> = {
  trips: { en: "My Trips", id: "Perjalanan Saya" },
  wishlist: { en: "Wishlist", id: "Favorit" },
  profile: { en: "Profile", id: "Profil" },
  settings: { en: "Settings", id: "Pengaturan" },
};

export function DashboardPage() {
  const { lang, currency } = useApp();
  const [tab, setTab] = useState<Tab>("trips");

  return (
    <div className="flex min-h-svh w-full">
      <DashboardSidebar activeTab={tab} onTabChange={setTab} />

      <SidebarInset>
        {/* Top bar */}
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4 sm:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <nav className="flex items-center gap-1 text-sm text-[color:var(--wandera-ink-soft)]">
            <span>{lang === "id" ? "Dashboard" : "Dashboard"}</span>
            <ChevronRight className="size-3.5" />
            <span className="text-[color:var(--wandera-ink)]">{t(tabTitles[tab], lang)}</span>
          </nav>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-5xl">
            {tab !== "trips" && (
              <div className="mb-8">
                <h1 className="font-display text-3xl font-normal tracking-tight text-[color:var(--wandera-ink)] sm:text-4xl">
                  {t(tabTitles[tab], lang)}
                </h1>
                <div className="mt-2 h-0.5 w-8 rounded-full bg-[color:var(--wandera-gold)]" />
              </div>
            )}
            {tab === "trips" && <TripsSection lang={lang} currency={currency} />}
            {tab === "wishlist" && <WishlistSection lang={lang} currency={currency} />}
            {tab === "profile" && <ProfileSection lang={lang} />}
            {tab === "settings" && <SettingsSection lang={lang} currency={currency} />}
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
