"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Map as MapIcon,
  Heart,
  User,
  Settings,
  LogOut,
  Star,
  Compass,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { LogoLockup } from "@/components/shared/logo";
import { useApp } from "@/lib/context/app-context";
import { t } from "@/lib/i18n";
import type { Lang } from "@/types/wandera";

type Tab = "trips" | "wishlist" | "profile" | "settings";

interface DashboardSidebarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

function navItems(lang: Lang): { tab: Tab; label: string; icon: React.ReactNode }[] {
  return [
    { tab: "trips", label: lang === "id" ? "Perjalanan Saya" : "My Trips", icon: <MapIcon className="size-4" /> },
    { tab: "wishlist", label: lang === "id" ? "Favorit" : "Wishlist", icon: <Heart className="size-4" /> },
    { tab: "profile", label: lang === "id" ? "Profil" : "Profile", icon: <User className="size-4" /> },
    { tab: "settings", label: lang === "id" ? "Pengaturan" : "Settings", icon: <Settings className="size-4" /> },
  ];
}

export function DashboardSidebar({ activeTab, onTabChange }: DashboardSidebarProps) {
  const { lang } = useApp();
  const router = useRouter();

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2 text-[color:var(--wandera-ink)]">
          <LogoLockup size={22} type={12} color="currentColor" />
        </Link>
      </SidebarHeader>

      <SidebarSeparator />

      {/* User card */}
      <div className="px-3 py-4">
        <div className="flex items-center gap-3 rounded-xl bg-[color:var(--wandera-surface-alt)] p-3">
          <Avatar className="size-10 shrink-0">
            <AvatarFallback className="bg-gradient-to-br from-[#F5A623] to-[#c4842b] font-display text-sm font-bold text-[#0A1628]">
              AP
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-sm font-semibold text-[color:var(--wandera-ink)]">Amara Putri</p>
            <div className="mt-0.5 flex items-center gap-1">
              <Star className="size-2.5 fill-[color:var(--wandera-gold)] text-[color:var(--wandera-gold)]" />
              <span className="text-[10px] font-semibold tracking-wider text-[color:var(--wandera-gold)]">
                GOLD MEMBER
              </span>
            </div>
          </div>
        </div>
      </div>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems(lang).map(({ tab, label, icon }) => (
                <SidebarMenuItem key={tab}>
                  <SidebarMenuButton
                    isActive={activeTab === tab}
                    onClick={() => onTabChange(tab)}
                    className="cursor-pointer"
                    tooltip={label}
                  >
                    {icon}
                    <span>{label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={lang === "id" ? "Jelajahi" : "Explore"}>
                  <Link href="/destinations">
                    <Compass className="size-4" />
                    <span>{lang === "id" ? "Jelajahi Destinasi" : "Explore Destinations"}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => router.push("/")}
              className="text-destructive hover:text-destructive"
              tooltip={lang === "id" ? "Keluar" : "Sign Out"}
            >
              <LogOut className="size-4" />
              <span>{lang === "id" ? "Keluar" : "Sign Out"}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
