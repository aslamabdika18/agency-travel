"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Map,
  BookOpen,
  CalendarCheck,
  ImageIcon,
  Users,
  Settings,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { LogoLockup } from "@/components/shared/logo";

const contentItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/destinations", label: "Destinations", icon: Map },
  { href: "/admin/articles", label: "Articles", icon: BookOpen },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
];

const operationsItems = [
  { href: "/admin/bookings", label: "Bookings", icon: CalendarCheck, badge: "12" },
  { href: "/admin/users", label: "Users", icon: Users },
];

const systemItems = [
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href) && pathname !== "/admin";

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2 text-[color:var(--wandera-ink)]">
          <LogoLockup size={22} type={12} color="currentColor" />
        </Link>
      </SidebarHeader>

      <SidebarSeparator />

      {/* Admin badge */}
      <div className="px-3 py-3">
        <div className="flex items-center gap-3 rounded-xl border border-[#F5A623]/25 bg-[#F5A623]/8 p-3">
          <Avatar className="size-9 shrink-0">
            <AvatarFallback className="bg-[#0A1628] font-display text-sm font-bold text-[#F5A623]">
              SA
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-sm font-semibold text-[color:var(--wandera-ink)]">Super Admin</p>
            <div className="mt-0.5 flex items-center gap-1">
              <ShieldCheck className="size-2.5 text-[#F5A623]" />
              <span className="text-[10px] font-semibold tracking-wider text-[#F5A623]">
                SUPER ADMIN
              </span>
            </div>
          </div>
        </div>
      </div>

      <SidebarContent>
        {/* Content */}
        <SidebarGroup>
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">
            Content
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {contentItems.map(({ href, label, icon: Icon, exact }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(href, exact)}
                    tooltip={label}
                  >
                    <Link href={href}>
                      <Icon className="size-4" />
                      <span>{label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        {/* Operations */}
        <SidebarGroup>
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">
            Operations
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {operationsItems.map(({ href, label, icon: Icon, badge }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(href)}
                    tooltip={label}
                  >
                    <Link href={href} className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Icon className="size-4" />
                        <span>{label}</span>
                      </span>
                      {badge && (
                        <Badge className="ml-auto h-5 min-w-5 bg-[color:var(--wandera-gold)] px-1 text-[10px] text-[color:var(--wandera-ink)] group-data-[collapsible=icon]:hidden">
                          {badge}
                        </Badge>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        {/* System */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {systemItems.map(({ href, label, icon: Icon }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton asChild isActive={isActive(href)} tooltip={label}>
                    <Link href={href}>
                      <Icon className="size-4" />
                      <span>{label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Back to site">
              <Link href="/">
                <LogOut className="size-4" />
                <span>Back to site</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
