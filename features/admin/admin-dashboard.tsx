"use client";

import Link from "next/link";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Map,
  CalendarCheck,
  DollarSign,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  MoreHorizontal,
} from "lucide-react";
import {
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

// ── Mock data ─────────────────────────────────────────────────

const stats = [
  {
    label: "Total Revenue",
    value: "Rp 847.2M",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    sub: "this month",
  },
  {
    label: "Active Bookings",
    value: "124",
    change: "+8",
    trend: "up",
    icon: CalendarCheck,
    sub: "vs last month",
  },
  {
    label: "Total Destinations",
    value: "48",
    change: "+3",
    trend: "up",
    icon: Map,
    sub: "published",
  },
  {
    label: "Registered Users",
    value: "3,842",
    change: "+231",
    trend: "up",
    icon: Users,
    sub: "this month",
  },
];

const recentBookings = [
  { id: "WND-2601", traveler: "Amara Putri", trip: "Raja Ampat Liveaboard", date: "Aug 14, 2026", total: "Rp 18.9M", status: "confirmed", avatar: "AP" },
  { id: "WND-2598", traveler: "Budi Santoso", trip: "Komodo Island Trek", date: "Aug 20, 2026", total: "Rp 12.4M", status: "pending", avatar: "BS" },
  { id: "WND-2595", traveler: "Clara Wijaya", trip: "Bali Spiritual Journey", date: "Sep 2, 2026", total: "Rp 9.8M", status: "confirmed", avatar: "CW" },
  { id: "WND-2591", traveler: "Dimas Prasetyo", trip: "Lombok Surf Camp", date: "Sep 10, 2026", total: "Rp 6.5M", status: "cancelled", avatar: "DP" },
  { id: "WND-2589", traveler: "Eva Kusuma", trip: "Sumba Savannah Ride", date: "Sep 18, 2026", total: "Rp 14.2M", status: "pending", avatar: "EK" },
];

const topDestinations = [
  { name: "Raja Ampat", region: "Papua Barat", bookings: 48, revenue: "Rp 245M", trend: "up" },
  { name: "Komodo Island", region: "NTT", bookings: 36, revenue: "Rp 178M", trend: "up" },
  { name: "Bali Heritage", region: "Bali", bookings: 29, revenue: "Rp 134M", trend: "down" },
  { name: "Lombok Surf", region: "NTB", bookings: 22, revenue: "Rp 89M", trend: "up" },
  { name: "Sumba Savannah", region: "NTT", bookings: 18, revenue: "Rp 76M", trend: "up" },
];

const statusConfig = {
  confirmed: { label: "Confirmed", color: "bg-emerald-50 text-emerald-700 border-emerald-200", icon: CheckCircle2, dot: "bg-emerald-500" },
  pending: { label: "Pending", color: "bg-amber-50 text-amber-700 border-amber-200", icon: Clock, dot: "bg-amber-500" },
  cancelled: { label: "Cancelled", color: "bg-red-50 text-red-700 border-red-200", icon: XCircle, dot: "bg-red-500" },
};

// ── Stat Card ─────────────────────────────────────────────────

function StatCard({
  label,
  value,
  change,
  trend,
  icon: Icon,
  sub,
}: (typeof stats)[number]) {
  return (
    <Card>
      <CardContent className="p-5 sm:p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--wandera-ink-soft)]">
              {label}
            </p>
            <p className="mt-2 font-display text-3xl font-normal text-[color:var(--wandera-ink)]">
              {value}
            </p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-[color:var(--wandera-surface-alt)]">
            <Icon className="size-5 text-[color:var(--wandera-ink-soft)]" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] font-medium",
              trend === "up"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-700"
            )}
          >
            {trend === "up" ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
            {change}
          </span>
          <span className="text-xs text-[color:var(--wandera-ink-soft)]">{sub}</span>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Admin Dashboard ───────────────────────────────────────────

export function AdminDashboard() {
  return (
    <SidebarInset>
        {/* Top bar */}
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4 sm:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[color:var(--wandera-ink-soft)]">
              Admin
            </span>
            <span className="text-[color:var(--wandera-rule)]">/</span>
            <span className="text-sm font-medium text-[color:var(--wandera-ink)]">Overview</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Badge className="bg-[color:var(--wandera-gold)]/15 font-mono text-[10px] text-[color:var(--wandera-gold)]">
              <AlertCircle className="mr-1 size-2.5" />
              12 pending
            </Badge>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl space-y-8">

            {/* Page header */}
            <div>
              <h1 className="font-display text-3xl font-normal tracking-tight text-[color:var(--wandera-ink)] sm:text-4xl">
                Good morning, <em className="italic text-[color:var(--wandera-gold)]">Admin.</em>
              </h1>
              <p className="mt-2 text-sm text-[color:var(--wandera-ink-soft)]">
                Here's what's happening with Wandera today.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <StatCard key={s.label} {...s} />
              ))}
            </div>

            {/* Main content grid */}
            <div className="grid gap-6 lg:grid-cols-[1fr_380px]">

              {/* Recent bookings */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <div>
                    <CardTitle className="font-display text-xl font-normal">Recent Bookings</CardTitle>
                    <CardDescription className="mt-1 font-mono text-[10px] uppercase tracking-wider">
                      Latest 5 reservations
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/admin/bookings">
                      View all <ArrowUpRight className="ml-1 size-3.5" />
                    </Link>
                  </Button>
                </CardHeader>
                <CardContent className="p-0">
                  <ScrollArea className="w-full">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b bg-[color:var(--wandera-surface-alt)]">
                          {["Booking", "Traveler", "Date", "Amount", "Status", ""].map((h, i) => (
                            <th
                              key={i}
                              className={cn(
                                "px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[color:var(--wandera-ink-soft)]",
                                i === 5 ? "text-right" : "text-left"
                              )}
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {recentBookings.map((b, i) => {
                          const s = statusConfig[b.status as keyof typeof statusConfig];
                          return (
                            <tr
                              key={b.id}
                              className={cn(
                                "transition-colors hover:bg-[color:var(--wandera-surface-alt)]/40",
                                i < recentBookings.length - 1 && "border-b border-[color:var(--wandera-rule)]"
                              )}
                            >
                              <td className="px-4 py-3">
                                <span className="font-mono text-xs text-[color:var(--wandera-ink-soft)]">
                                  {b.id}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2.5">
                                  <Avatar className="size-7">
                                    <AvatarFallback className="bg-[color:var(--wandera-surface-alt)] text-[10px]">
                                      {b.avatar}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="text-sm font-medium text-[color:var(--wandera-ink)]">
                                      {b.traveler}
                                    </p>
                                    <p className="text-xs text-[color:var(--wandera-ink-soft)] line-clamp-1">
                                      {b.trip}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-xs text-[color:var(--wandera-ink-soft)]">
                                {b.date}
                              </td>
                              <td className="px-4 py-3">
                                <span className="font-display text-base text-[color:var(--wandera-ink)]">
                                  {b.total}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide", s.color)}>
                                  <span className={cn("size-1.5 rounded-full", s.dot)} />
                                  {s.label}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon-xs">
                                      <MoreHorizontal className="size-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem>View details</DropdownMenuItem>
                                    <DropdownMenuItem>Confirm booking</DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive">Cancel booking</DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Top destinations */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="font-display text-xl font-normal">Top Destinations</CardTitle>
                  <CardDescription className="font-mono text-[10px] uppercase tracking-wider">
                    By booking volume
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {topDestinations.map((d, i) => (
                    <div key={d.name} className="flex items-center gap-3">
                      <span className="w-5 shrink-0 font-mono text-xs text-[color:var(--wandera-ink-soft)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[color:var(--wandera-ink)]">
                          {d.name}
                        </p>
                        <p className="text-xs text-[color:var(--wandera-ink-soft)]">{d.region}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-sm text-[color:var(--wandera-ink)]">
                          {d.revenue}
                        </p>
                        <div className="flex items-center justify-end gap-1">
                          {d.trend === "up" ? (
                            <TrendingUp className="size-3 text-emerald-500" />
                          ) : (
                            <TrendingDown className="size-3 text-red-500" />
                          )}
                          <span className="font-mono text-[10px] text-[color:var(--wandera-ink-soft)]">
                            {d.bookings} trips
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Quick actions */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display text-xl font-normal">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: "Add Destination", href: "/admin/destinations/new", icon: Map },
                    { label: "Write Article", href: "/admin/articles/new", icon: BookOpen },
                    { label: "Upload Media", href: "/admin/media", icon: ImageIcon },
                    { label: "Manage Users", href: "/admin/users", icon: Users },
                  ].map(({ label, href, icon: Icon }) => (
                    <Button
                      key={label}
                      variant="outline"
                      asChild
                      className="h-auto flex-col gap-2 py-5"
                    >
                      <Link href={href}>
                        <Icon className="size-5 text-[color:var(--wandera-gold)]" />
                        <span className="text-sm">{label}</span>
                      </Link>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </SidebarInset>
  );
}

// Re-export missing icon (used in quick actions)
function BookOpen(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
function ImageIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
  );
}
