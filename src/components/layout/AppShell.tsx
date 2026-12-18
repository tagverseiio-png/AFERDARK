"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Compass,
  CreditCard,
  Flame,
  LayoutDashboard,
  Lock,
  MessageSquare,
  Radio,
  Search,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { useAfterdark } from "@/context/AfterdarkContext";
import type { UserRole } from "@/types/afterdark";
import { SubscriptionModal } from "@/components/modals/SubscriptionModal";
import { Badge, Button, cn } from "@/components/ui/Primitives";

const PRIMARY_NAV = [
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/feed", label: "Feed", icon: Flame },
  { href: "/messages", label: "Messages", icon: MessageSquare, badge: "2" },
  { href: "/communities", label: "Communities", icon: Users },
  { href: "/live", label: "Live", icon: Radio },
  { href: "/subscriptions", label: "Memberships", icon: CreditCard },
  { href: "/studio", label: "Creator Studio", icon: Sparkles },
];

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: "SUBSCRIBER", label: "Subscriber" },
  { value: "CREATOR", label: "Creator" },
  { value: "MODERATOR", label: "Moderator" },
  { value: "SUPPORT_FINANCE", label: "Support / Finance" },
  { value: "SUPER_ADMIN", label: "Super Admin" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { role, setRole, toasts, dismissToast, pushToast } = useAfterdark();
  const [notifOpen, setNotifOpen] = useState(false);

  const isPublicMarketing = pathname === "/" || pathname.startsWith("/auth");
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col">
      {isPublicMarketing ? (
        <main className="flex-1">{children}</main>
      ) : isAdminRoute ? (
        <div className="flex-1 flex flex-col">{children}</div>
      ) : (
        <div className="flex flex-1 min-h-screen">
          {/* Desktop Left Rail */}
          <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-white/[0.08] bg-[#0A0A0A] px-4 py-6 justify-between z-30">
            <div className="space-y-7">
              <Link href="/" className="block px-2 group">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C6A66B] shadow-[0_0_12px_#C6A66B]" />
                  <span className="font-editorial text-2xl tracking-[0.14em] text-white group-hover:text-[#C6A66B] transition-colors">
                    AFTERDARK
                  </span>
                </div>
                <p className="mt-1 pl-5 text-[10px] uppercase tracking-[0.22em] text-[#969696]">
                  Access Beyond
                </p>
              </Link>

              <nav aria-label="Main navigation" className="space-y-1">
                {PRIMARY_NAV.map((item) => {
                  const Icon = item.icon;
                  const active =
                    pathname === item.href ||
                    (item.href !== "/discover" &&
                      pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-all",
                        active
                          ? "bg-[#C6A66B]/12 text-[#C6A66B] border border-[#C6A66B]/30 font-medium"
                          : "text-[#969696] hover:text-white hover:bg-white/[0.04] border border-transparent"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </span>
                      {item.badge && (
                        <span className="rounded-full bg-[#C6A66B] px-1.5 py-0.5 text-[10px] font-bold text-[#080808]">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="border-t border-white/[0.08] pt-4 space-y-1.5">
                <Link
                  href="/admin"
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs text-[#969696] hover:text-white hover:bg-white/[0.04] transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <LayoutDashboard className="h-4 w-4 text-[#C6A66B]" />
                    <span>Admin Control Panel</span>
                  </span>
                  <Lock className="h-3 w-3 opacity-60" />
                </Link>
                <Link
                  href="/auth"
                  className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs text-[#969696] hover:text-white hover:bg-white/[0.04] transition-colors"
                >
                  <UserCheck className="h-4 w-4 text-[#C6A66B]" />
                  <span>Auth & KYC Onboarding</span>
                </Link>
              </div>
            </div>

            {/* Dev Role Switcher + Compliance Badge */}
            <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-[#141414] p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#969696]">
                  Preview Role
                </span>
                <Badge variant="gold">18+ UI</Badge>
              </div>
              <select
                aria-label="Preview User Role"
                value={role}
                onChange={(e) => {
                  const next = e.target.value as UserRole;
                  setRole(next);
                  pushToast(`Switched preview role to ${next}`);
                }}
                className="w-full rounded-lg border border-white/10 bg-[#080808] px-2.5 py-2 text-xs text-white focus:border-[#C6A66B] focus:outline-none"
              >
                {ROLE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </aside>

          {/* Main Column */}
          <div className="flex-1 lg:pl-64 flex flex-col min-w-0 pb-20 lg:pb-0">
            {/* Top Header */}
            <header className="sticky top-0 z-20 glass-panel border-b border-white/[0.08] border-t-0 border-x-0 px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 lg:hidden">
                <Link
                  href="/"
                  className="font-editorial text-xl tracking-[0.14em] text-white"
                >
                  AFTERDARK
                </Link>
              </div>

              <div className="hidden sm:flex items-center gap-2.5 flex-1 max-w-md">
                <Link
                  href="/discover"
                  className="flex items-center gap-2.5 w-full rounded-full border border-white/10 bg-[#0D0D0D] px-4 py-2 text-xs text-[#969696] hover:border-white/25 transition-colors"
                >
                  <Search className="h-3.5 w-3.5 text-[#C6A66B]" />
                  <span>Search creators, Mumbai, Bengaluru, tags…</span>
                </Link>
              </div>

              <div className="flex items-center gap-2.5 ml-auto">
                <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#141414] px-3 py-1.5 text-[11px] text-[#969696]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3D9970]" />
                  Launch Hubs: IN · ₹ INR
                </span>

                <div className="relative">
                  <button
                    type="button"
                    aria-label="Notifications"
                    onClick={() => setNotifOpen((v) => !v)}
                    className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#141414] text-[#969696] hover:text-white hover:border-[#C6A66B]/40 transition-colors cursor-pointer"
                  >
                    <Bell className="h-4 w-4" />
                    <span className="absolute top-2 right-2.5 h-1.5 w-1.5 rounded-full bg-[#C6A66B]" />
                  </button>

                  {notifOpen && (
                    <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-white/12 bg-[#141414] p-4 shadow-2xl z-40 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-widest text-[#C6A66B]">
                          Alerts
                        </span>
                        <button
                          type="button"
                          onClick={() => setNotifOpen(false)}
                          className="text-[#969696] hover:text-white cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="space-y-2.5 text-xs">
                        <div className="rounded-xl bg-[#0B0B0B] p-3 border border-white/[0.06]">
                          <p className="text-white font-medium">
                            Aanya Deshmukh is Live Now
                          </p>
                          <p className="text-[#969696] mt-0.5">
                            After Hours Styling Salon · Mumbai
                          </p>
                        </div>
                        <div className="rounded-xl bg-[#0B0B0B] p-3 border border-white/[0.06]">
                          <p className="text-white font-medium">
                            Renewal reminder · Zoya Nair
                          </p>
                          <p className="text-[#969696] mt-0.5">
                            Basic tier (₹199/mo) renews on 28 Dec
                          </p>
                        </div>
                        <div className="rounded-xl bg-[#0B0B0B] p-3 border border-white/[0.06]">
                          <p className="text-white font-medium">
                            Security alert · New sign-in
                          </p>
                          <p className="text-[#969696] mt-0.5">
                            Manage sessions inside Auth & Security
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <Link href="/creator/aanya.atelier">
                  <Button variant="outline-gold" size="sm">
                    View Featured
                  </Button>
                </Link>
              </div>
            </header>

            <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8 max-w-[1440px] w-full mx-auto">
              {children}
            </main>
          </div>

          {/* Mobile Sticky Bottom Navigation */}
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden fixed bottom-0 inset-x-0 z-30 glass-panel border-t border-white/10 border-x-0 border-b-0 px-2 py-1.5 flex items-center justify-around"
          >
            {[
              { href: "/discover", label: "Discover", icon: Compass },
              { href: "/feed", label: "Feed", icon: Flame },
              { href: "/messages", label: "Messages", icon: MessageSquare },
              { href: "/communities", label: "Clubs", icon: Users },
              { href: "/studio", label: "Studio", icon: Sparkles },
            ].map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 rounded-xl px-3 py-1.5 min-w-[58px] text-[10px] transition-colors",
                    active ? "text-[#C6A66B]" : "text-[#969696]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}

      {/* Global Subscription Checkout Modal */}
      <SubscriptionModal />

      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start justify-between gap-3 rounded-2xl border border-[#C6A66B]/35 bg-[#141414]/95 backdrop-blur-md p-4 shadow-2xl"
          >
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="h-4 w-4 text-[#C6A66B] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-white">{toast.title}</p>
                {toast.detail && (
                  <p className="mt-0.5 text-[11px] text-[#969696]">
                    {toast.detail}
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-[#969696] hover:text-white cursor-pointer"
              aria-label="Dismiss alert"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
