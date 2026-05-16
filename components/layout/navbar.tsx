"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { LogoLockup } from "@/components/shared/logo";
import { useApp } from "@/lib/context/app-context";
import { t, COPY } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Lang, Currency } from "@/types/wandera";

interface NavbarProps {
  route?: string;
  transparent?: boolean;
}

const NAV_LINKS: { key: keyof typeof COPY; href: string }[] = [
  { key: "destinations", href: "/destinations" },
  { key: "experiences", href: "#" },
  { key: "journal", href: "#" },
  { key: "about", href: "#" },
];

export function Navbar({ route, transparent = false }: NavbarProps) {
  const { lang, currency, setLang, setCurrency } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = transparent && !scrolled;

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 flex items-center justify-between gap-6 px-4 py-4 transition-all duration-300 sm:px-6 lg:px-10",
        isTransparent
          ? "border-b border-white/12 bg-transparent text-white"
          : "border-b border-[color:var(--wandera-rule)] bg-[color:var(--wandera-bg)] text-[color:var(--wandera-ink)]"
      )}
    >
      {/* Left: Logo + Desktop nav */}
      <div className="flex min-w-0 items-center gap-6 lg:gap-9">
        <Link href="/" className="shrink-0">
          <LogoLockup size={26} type={14} color={isTransparent ? "#fff" : "var(--wandera-ink)"} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className={cn(
                "border-b pb-0.5 font-body text-[13px] tracking-[0.01em] transition-opacity",
                route === key ? "border-current opacity-100" : "border-transparent opacity-70 hover:opacity-100",
                isTransparent ? "text-white" : "text-[color:var(--wandera-ink)]"
              )}
            >
              {t(COPY[key], lang)}
            </Link>
          ))}
        </nav>
      </div>

      {/* Right: toggles + actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Lang + Currency toggles — hidden on mobile */}
        <div className="hidden items-center gap-2 sm:flex">
          <NavToggle
            current={lang.toUpperCase()}
            options={["EN", "ID"]}
            onChange={(v) => setLang(v.toLowerCase() as Lang)}
            transparent={isTransparent}
          />
          <NavToggle
            current={currency}
            options={["IDR", "USD"]}
            onChange={(v) => setCurrency(v as Currency)}
            transparent={isTransparent}
          />
        </div>

        {/* Search */}
        <button
          aria-label="Search"
          onClick={() => router.push("/destinations")}
          className={cn(
            "inline-flex size-9 items-center justify-center rounded-full transition-colors",
            isTransparent
              ? "text-white hover:bg-white/10"
              : "text-[color:var(--wandera-ink)] hover:bg-[color:var(--wandera-surface-alt)]"
          )}
        >
          <Search className="size-[17px]" strokeWidth={1.6} />
        </button>

        {/* Sign in — desktop */}
        <Link
          href="/dashboard"
          className={cn(
            "hidden items-center rounded-full px-4 py-2 font-body text-[13px] font-medium tracking-[0.01em] transition-all sm:inline-flex",
            isTransparent
              ? "border border-white/40 bg-white/14 text-white backdrop-blur hover:bg-white/25"
              : "bg-[color:var(--wandera-ink)] text-white hover:bg-[color:var(--wandera-ink)]/90"
          )}
        >
          {t(COPY.signIn, lang)}
        </Link>

        {/* Mobile menu */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button
              aria-label="Open menu"
              className={cn(
                "inline-flex size-9 items-center justify-center rounded-full transition-colors lg:hidden",
                isTransparent
                  ? "text-white hover:bg-white/10"
                  : "text-[color:var(--wandera-ink)] hover:bg-[color:var(--wandera-surface-alt)]"
              )}
            >
              <Menu className="size-5" strokeWidth={1.6} />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 p-6">
            <div className="mb-6 flex items-center justify-between">
              <LogoLockup size={22} type={12} color="var(--wandera-ink)" />
            </div>

            <Separator className="mb-6" />

            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map(({ key, href }) => (
                <Link
                  key={key}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 font-body text-[15px] transition-colors",
                    route === key
                      ? "bg-[color:var(--wandera-surface-alt)] font-medium text-[color:var(--wandera-ink)]"
                      : "text-[color:var(--wandera-ink-soft)] hover:bg-[color:var(--wandera-surface-alt)] hover:text-[color:var(--wandera-ink)]"
                  )}
                >
                  {t(COPY[key], lang)}
                </Link>
              ))}
            </nav>

            <Separator className="my-6" />

            {/* Mobile toggles */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[color:var(--wandera-ink-soft)]">
                  Language
                </p>
                <div className="flex gap-2">
                  {(["EN", "ID"] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => setLang(l.toLowerCase() as Lang)}
                      className={cn(
                        "flex-1 rounded-lg border py-2 font-mono text-xs transition-colors",
                        lang.toUpperCase() === l
                          ? "border-[color:var(--wandera-gold)] bg-[color:var(--wandera-gold)]/10 text-[color:var(--wandera-gold)]"
                          : "border-[color:var(--wandera-rule)] text-[color:var(--wandera-ink-soft)]"
                      )}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[color:var(--wandera-ink-soft)]">
                  Currency
                </p>
                <div className="flex gap-2">
                  {(["IDR", "USD"] as const).map((c) => (
                    <button
                      key={c}
                      onClick={() => setCurrency(c)}
                      className={cn(
                        "flex-1 rounded-lg border py-2 font-mono text-xs transition-colors",
                        currency === c
                          ? "border-[color:var(--wandera-gold)] bg-[color:var(--wandera-gold)]/10 text-[color:var(--wandera-gold)]"
                          : "border-[color:var(--wandera-rule)] text-[color:var(--wandera-ink-soft)]"
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-[color:var(--wandera-ink)] py-3 font-body text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                {t(COPY.signIn, lang)}
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

// ── NavToggle ─────────────────────────────────────────────────

interface NavToggleProps {
  current: string;
  options: string[];
  onChange: (v: string) => void;
  transparent: boolean;
}

export function NavToggle({ current, options, onChange, transparent }: NavToggleProps) {
  return (
    <div
      className={cn(
        "inline-flex rounded-full border p-0.5",
        transparent
          ? "border-white/18 bg-white/10 backdrop-blur-sm"
          : "border-[color:var(--wandera-rule)] bg-[color:var(--wandera-ink)]/4"
      )}
    >
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={cn(
            "rounded-full px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] transition-all",
            current.toUpperCase() === o
              ? transparent
                ? "bg-white/92 text-[color:var(--wandera-ink)]"
                : "bg-[color:var(--wandera-ink)] text-white"
              : transparent
                ? "text-white"
                : "text-[color:var(--wandera-ink)]"
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
