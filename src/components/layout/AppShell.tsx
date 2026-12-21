"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Compass,
  CreditCard,
  Crown,
  EyeOff,
  HelpCircle,
  Home,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  MessageSquare,
  Monitor,
  Moon,
  MoreHorizontal,
  Palette,
  Play,
  Plus,
  Radio,
  RefreshCw,
  Search,
  Settings,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Sun,
  User,
  UserCheck,
  Users,
  Wallet,
  X,
} from "lucide-react";
import {
  PALETTE_OPTIONS,
  hydrateAppearanceFromStorage,
  useAfterdark,
} from "@/context/AfterdarkContext";
import { CREATORS, formatInr } from "@/mocks/afterdark-data";
import type { UserRole } from "@/types/afterdark";
import { SubscriptionModal } from "@/components/modals/SubscriptionModal";
import { EditorialMedia } from "@/components/ui/EditorialMedia";
import { Avatar, Badge, Button, VerifiedCrest, cn } from "@/components/ui/Primitives";

const LEFT_NAV = [
  { href: "/", label: "Home", icon: Home },
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/messages", label: "Messages", icon: MessageSquare, badge: "2" },
  { href: "/collections", label: "Collections", icon: Bookmark },
  { href: "/subscriptions", label: "Subscriptions", icon: Users },
  { href: "/billing", label: "Add card", icon: CreditCard },
  { href: "/creator/aanya.atelier", label: "My profile", icon: User },
];

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: "SUBSCRIBER", label: "Subscriber" },
  { value: "CREATOR", label: "Creator" },
  { value: "MODERATOR", label: "Moderator" },
  { value: "SUPPORT_FINANCE", label: "Support / Finance" },
  { value: "SUPER_ADMIN", label: "Super Admin" },
];

function SuggestionsRail() {
  const router = useRouter();
  const { openSubscriptionModal } = useAfterdark();
  const [searchTerm, setSearchTerm] = useState("");
  const [pageIdx, setPageIdx] = useState(0);
  const [hidden, setHidden] = useState(false);

  const pairs = [
    [CREATORS[0], CREATORS[1]],
    [CREATORS[2], CREATORS[3]],
    [CREATORS[4], CREATORS[5]],
  ];
  const currentPair = pairs[pageIdx % pairs.length];

  return (
    <aside className="hidden xl:flex xl:w-[330px] xl:shrink-0 xl:flex-col xl:sticky xl:top-0 xl:h-screen xl:overflow-y-auto px-5 py-5 border-l border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-5">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          router.push(`/discover?q=${encodeURIComponent(searchTerm)}`);
        }}
        className="relative"
      >
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search posts"
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] pl-4 pr-10 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--color-primary)] focus:outline-none"
        />
        <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ink-muted)]" />
      </form>

      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
          Suggestions
        </span>
        <div className="flex items-center gap-2 text-[var(--ink-muted)]">
          <button
            type="button"
            aria-label="Toggle suggestions visibility"
            onClick={() => setHidden((v) => !v)}
            className="p-1 hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <EyeOff className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Shuffle suggestions"
            onClick={() => setPageIdx((i) => (i + 1) % pairs.length)}
            className="p-1 hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Previous suggestions"
            onClick={() =>
              setPageIdx((i) => (i - 1 + pairs.length) % pairs.length)
            }
            className="p-1 hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Next suggestions"
            onClick={() => setPageIdx((i) => (i + 1) % pairs.length)}
            className="p-1 hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {!hidden && (
        <>
          <Link
            href="/discover"
            className="group relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-gradient-to-br from-[#25131E] via-[#171019] to-[#3B1A2B] p-5 flex items-center justify-between"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#DFB9C7]">
                Afterdark Curated
              </p>
              <p className="mt-1 font-editorial text-2xl tracking-[0.08em] text-[#F5EFF2]">
                DISCOVERY
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/20 text-white group-hover:scale-105 transition-transform">
              <Play className="h-4 w-4 fill-white ml-0.5" />
            </span>
          </Link>

          <div className="space-y-3">
            {currentPair.map((creator) => (
              <div
                key={creator.id}
                className="relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)] group"
              >
                <Link href={`/creator/${creator.username}`} className="block">
                  <EditorialMedia
                    variant={creator.artVariant}
                    imageUrl={creator.coverUrl}
                    alt={creator.displayName}
                    className="h-28 w-full"
                  >
                    <div className="absolute top-2.5 left-2.5">
                      <span className="rounded-md bg-[#100B12]/75 border border-[#F1B9CB]/25 px-2 py-0.5 text-[10px] font-medium text-[#F1B9CB]">
                        From {formatInr(creator.tiers[0].priceInr)}
                      </span>
                    </div>
                  </EditorialMedia>
                </Link>

                <div className="px-3.5 pb-3.5 -mt-8 relative z-10 flex items-end gap-3">
                  <div className="rounded-full bg-[var(--bg-card)] p-0.5">
                    <Avatar
                      name={creator.displayName}
                      artVariant={creator.artVariant}
                      imageUrl={creator.avatarUrl}
                      size="md"
                      isLive={creator.isLive}
                    />
                  </div>
                  <div className="min-w-0 flex-1 pb-0.5">
                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/creator/${creator.username}`}
                        className="text-sm font-semibold text-[var(--ink-primary)] truncate hover:text-[var(--color-primary)]"
                      >
                        {creator.displayName}
                      </Link>
                      {creator.verified && <VerifiedCrest />}
                    </div>
                    <p className="text-xs text-[var(--ink-secondary)] truncate">
                      @{creator.username} · {creator.city}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openSubscriptionModal(creator)}
                    className="rounded-full bg-[var(--color-primary)] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[var(--color-primary-hover)] cursor-pointer shrink-0"
                  >
                    Join
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-1.5 py-1">
            {pairs.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Suggestions page ${idx + 1}`}
                onClick={() => setPageIdx(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all cursor-pointer",
                  idx === pageIdx
                    ? "w-5 bg-[var(--color-primary)]"
                    : "w-1.5 bg-[var(--border-strong)]"
                )}
              />
            ))}
          </div>

          <Link href="/discover" className="block">
            <Button variant="gold" size="md" className="w-full uppercase text-xs tracking-wider">
              Discover More
            </Button>
          </Link>
        </>
      )}

      <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[var(--ink-muted)]">
        <Link href="/welcome" className="hover:text-[var(--ink-primary)]">
          18+ Policy
        </Link>
        <span>·</span>
        <Link href="/auth" className="hover:text-[var(--ink-primary)]">
          Privacy
        </Link>
        <span>·</span>
        <Link href="/admin" className="hover:text-[var(--ink-primary)]">
          Admin Trust
        </Link>
      </div>
    </aside>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    theme,
    toggleTheme,
    palette,
    setPalette,
    viewMode,
    setViewMode,
    role,
    setRole,
    toasts,
    dismissToast,
    pushToast,
    followedUsernames,
  } = useAfterdark();
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    hydrateAppearanceFromStorage();
  }, []);

  const isPublicMarketing =
    pathname.startsWith("/welcome") || pathname.startsWith("/auth");
  const isAdminRoute = pathname.startsWith("/admin");
  const isMobileView = viewMode === "mobile";

  const hideRightRail =
    isMobileView ||
    pathname.startsWith("/discover") ||
    pathname.startsWith("/collections") ||
    pathname.startsWith("/messages") ||
    pathname.startsWith("/creator") ||
    pathname.startsWith("/billing") ||
    pathname.startsWith("/studio");

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] flex flex-col">
      {isPublicMarketing || isAdminRoute ? (
        <main className="flex-1">{children}</main>
      ) : (
        <div
          className={cn(
            "flex flex-1 w-full mx-auto",
            isMobileView
              ? "max-w-[460px] lg:border-x lg:border-[var(--border-subtle)] lg:shadow-2xl min-h-screen bg-[var(--bg-canvas)]"
              : "max-w-[1440px]"
          )}
        >
          {/* LEFT NAVIGATION RAIL (only in Desktop View on lg+) */}
          {!isMobileView && (
            <aside className="hidden lg:flex lg:w-[248px] lg:shrink-0 lg:flex-col lg:sticky lg:top-0 lg:h-screen border-r border-[var(--border-subtle)] bg-[var(--bg-rail)] px-4 py-5 justify-between z-30">
              <div className="space-y-4">
                <div className="flex items-center justify-between px-2">
                  <Link href="/" className="flex items-center gap-2.5 group">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-elevated)] border border-[var(--border-strong)] text-xs font-bold text-[var(--color-primary)]">
                      AD
                    </span>
                    <div>
                      <span className="font-editorial text-lg tracking-[0.14em] text-[var(--ink-primary)] group-hover:text-[var(--color-primary)] transition-colors block leading-none">
                        AFTERDARK
                      </span>
                      <span className="text-[9px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                        18+ Editorial
                      </span>
                    </div>
                  </Link>

                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Toggle light or dark theme"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:text-[var(--color-primary)] cursor-pointer"
                  >
                    {theme === "dark" ? (
                      <Sun className="h-3.5 w-3.5" />
                    ) : (
                      <Moon className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <nav aria-label="Main navigation" className="space-y-0.5">
                  {LEFT_NAV.map((item) => {
                    const Icon = item.icon;
                    const active =
                      item.href === "/"
                        ? pathname === "/" || pathname === "/feed"
                        : pathname === item.href ||
                          (item.href.startsWith("/creator") &&
                            pathname.startsWith("/creator"));
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "flex items-center justify-between rounded-full px-3.5 py-2.5 text-sm transition-all",
                          active
                            ? "bg-[var(--bg-elevated)] text-[var(--ink-primary)] font-semibold"
                            : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]/60"
                        )}
                      >
                        <span className="flex items-center gap-3.5">
                          <Icon
                            className={cn(
                              "h-[18px] w-[18px]",
                              active && "text-[var(--color-primary)]"
                            )}
                          />
                          <span>{item.label}</span>
                        </span>
                        {item.badge && (
                          <span className="rounded-full bg-[var(--color-primary)] px-2 py-0.5 text-[10px] font-bold text-white">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setMoreOpen(true)}
                    className="w-full flex items-center gap-3.5 rounded-full px-3.5 py-2.5 text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]/60 transition-all cursor-pointer"
                  >
                    <MoreHorizontal className="h-[18px] w-[18px]" />
                    <span>More</span>
                  </button>
                </nav>

                <Link href="/compose" className="block pt-2">
                  <Button
                    variant="gold"
                    size="lg"
                    className="w-full uppercase tracking-wider text-xs"
                  >
                    <Plus className="h-4 w-4" />
                    <span>New Post</span>
                  </Button>
                </Link>
              </div>

              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
                <Link
                  href="/studio"
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-2 text-xs transition-colors",
                    pathname === "/studio"
                      ? "bg-[var(--color-secondary)] text-white"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                    <span>Creator Studio</span>
                  </span>
                  <Badge variant="gold">85%</Badge>
                </Link>
                <div className="flex items-center justify-between px-3 text-[11px] text-[var(--ink-muted)]">
                  <Link href="/communities" className="hover:text-[var(--color-primary)]">
                    Communities
                  </Link>
                  <span>·</span>
                  <Link href="/live" className="hover:text-[var(--color-primary)]">
                    Live ({CREATORS.filter((c) => c.isLive).length})
                  </Link>
                  <span>·</span>
                  <Link href="/admin" className="hover:text-[var(--color-primary)]">
                    Admin
                  </Link>
                </div>
              </div>
            </aside>
          )}

          {/* CENTER WORKSPACE */}
          <div
            className={cn(
              "flex-1 min-w-0 flex flex-col",
              isMobileView ? "pb-20" : "pb-20 lg:pb-0"
            )}
          >
            {/* Mobile View Header (Instagram-inspired: visible on ALL viewports when Mobile View is active!) */}
            {isMobileView ? (
              <header className="sticky top-0 z-20 glass-panel border-b border-[var(--border-subtle)] border-t-0 border-x-0 px-3.5 h-14 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => setMoreOpen(true)}
                    aria-label="Open menu and settings"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                  >
                    <Menu className="h-5 w-5" />
                  </button>
                  <Link
                    href="/"
                    className="font-editorial text-xl tracking-[0.12em] text-[var(--ink-primary)] truncate"
                  >
                    AFTERDARK
                  </Link>
                </div>

                {/* Top-right: Switch to Desktop, Create (+), Notifications, Profile */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setViewMode("desktop")}
                    title="Switch to Desktop View"
                    aria-label="Switch to Desktop View"
                    className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    <Monitor className="h-3.5 w-3.5" />
                  </button>
                  <Link
                    href="/compose"
                    aria-label="New post"
                    className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]"
                  >
                    <Plus className="h-5 w-5" />
                  </Link>
                  <Link
                    href="/notifications"
                    aria-label="Notifications"
                    className={cn(
                      "relative flex h-9 w-9 items-center justify-center rounded-full transition-colors",
                      pathname === "/notifications"
                        ? "bg-[var(--bg-elevated)] text-[var(--color-primary)]"
                        : "text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]"
                    )}
                  >
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[var(--color-primary)] ring-2 ring-[var(--bg-canvas)]" />
                  </Link>
                  <Link
                    href="/creator/aanya.atelier"
                    aria-label="My profile"
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-bold transition-all",
                      pathname.startsWith("/creator")
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                        : "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                    )}
                  >
                    AD
                  </Link>
                </div>
              </header>
            ) : (
              <header className="lg:hidden sticky top-0 z-20 glass-panel border-b border-[var(--border-subtle)] border-t-0 border-x-0 px-3 sm:px-4 h-14 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <button
                    type="button"
                    onClick={() => setMoreOpen(true)}
                    aria-label="Open navigation menu"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--color-primary)] cursor-pointer"
                  >
                    AD
                  </button>
                  <Link
                    href="/"
                    className="font-editorial text-lg tracking-[0.12em] text-[var(--ink-primary)] truncate"
                  >
                    AFTERDARK
                  </Link>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Link
                    href="/discover"
                    aria-label="Search creators"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    <Search className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/notifications"
                    aria-label="Notifications"
                    className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    <Bell className="h-3.5 w-3.5" />
                    <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
                  </Link>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--ink-secondary)] cursor-pointer"
                  >
                    {theme === "dark" ? (
                      <Sun className="h-3.5 w-3.5" />
                    ) : (
                      <Moon className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <Link href="/compose">
                    <Button variant="gold" size="sm" className="px-3 min-h-8">
                      <Plus className="h-3.5 w-3.5" />
                      <span className="hidden xs:inline">Post</span>
                    </Button>
                  </Link>
                </div>
              </header>
            )}

            <main
              className={cn(
                "flex-1 max-w-full overflow-x-hidden",
                isMobileView ? "px-3 py-4" : "px-3 sm:px-6 py-4 sm:py-6"
              )}
            >
              {children}
            </main>
          </div>

          {/* RIGHT STICKY SUGGESTIONS RAIL */}
          {!hideRightRail && <SuggestionsRail />}

          {/* MOBILE STICKY BOTTOM NAV */}
          {isMobileView ? (
            <nav
              aria-label="Mobile View bottom navigation"
              className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[460px] z-30 glass-panel border-t border-[var(--border-subtle)] border-x-0 border-b-0 px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center justify-around"
            >
              {[
                { href: "/", label: "Home", icon: Home },
                { href: "/discover", label: "Discover", icon: Compass },
                { href: "/subscriptions", label: "Subscriptions", icon: Crown },
                {
                  href: "/messages",
                  label: "Messages",
                  icon: MessageSquare,
                  hasDot: true,
                },
              ].map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/"
                    ? pathname === "/" || pathname === "/feed"
                    : pathname === item.href || pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-label={item.label}
                    className={cn(
                      "relative flex flex-1 min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 transition-colors",
                      active
                        ? "text-[var(--color-primary)] font-semibold"
                        : "text-[var(--ink-secondary)]"
                    )}
                  >
                    <div className="relative">
                      <Icon
                        className={cn(
                          "h-5 w-5 transition-transform",
                          active && "scale-105 stroke-[2.3]"
                        )}
                      />
                      {item.hasDot && (
                        <span className="absolute -top-0.5 -right-1 h-2 w-2 rounded-full bg-[var(--color-primary)]" />
                      )}
                    </div>
                    <span className="text-[10px] truncate">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          ) : (
            <nav
              aria-label="Desktop responsive bottom navigation"
              className="lg:hidden fixed bottom-0 inset-x-0 z-30 glass-panel border-t border-[var(--border-subtle)] border-x-0 border-b-0 px-1.5 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] flex items-center justify-around"
            >
              {[
                { href: "/", label: "Home", icon: Home },
                { href: "/discover", label: "Discover", icon: Compass },
                { href: "/collections", label: "Lists", icon: Bookmark },
                { href: "/messages", label: "Messages", icon: MessageSquare },
                { href: "/creator/aanya.atelier", label: "Profile", icon: User },
              ].map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/"
                    ? pathname === "/" || pathname === "/feed"
                    : pathname === item.href ||
                      (item.href.startsWith("/creator") &&
                        pathname.startsWith("/creator"));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex flex-1 min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] transition-colors",
                      active
                        ? "bg-[var(--bg-elevated)] text-[var(--color-primary)] font-semibold"
                        : "text-[var(--ink-secondary)]"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          )}
        </div>
      )}

      {/* MORE DRAWER / POPOVER */}
      {moreOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#100B12]/70 backdrop-blur-sm flex"
          onClick={() => setMoreOpen(false)}
        >
          <div
            className="w-80 max-w-[88vw] h-full bg-[var(--bg-card)] border-r border-[var(--border-strong)] p-5 flex flex-col justify-between overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-elevated)] border border-[var(--border-strong)] font-semibold text-sm text-[var(--color-primary)]">
                    AD
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--ink-primary)]">
                      Aanya Deshmukh
                    </p>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      @aanya.atelier
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  aria-label="Close menu"
                  className="p-1.5 rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-4 text-xs border-b border-[var(--border-subtle)] pb-4">
                <span>
                  <strong className="text-[var(--ink-primary)]">4.1K</strong>{" "}
                  <span className="text-[var(--ink-secondary)]">Fans</span>
                </span>
                <span>·</span>
                <span>
                  <strong className="text-[var(--ink-primary)]">
                    {followedUsernames.length}
                  </strong>{" "}
                  <span className="text-[var(--ink-secondary)]">Following</span>
                </span>
              </div>

              <div className="space-y-1 text-sm">
                {[
                  { href: "/creator/aanya.atelier", label: "My profile", icon: User },
                  { href: "/discover", label: "Discover", icon: Compass },
                  { href: "/collections", label: "Collections", icon: Bookmark },
                  { href: "/communities", label: "Communities", icon: Users },
                  { href: "/live", label: "Live Experiences", icon: Radio },
                  { href: "/billing", label: "Your cards (to subscribe)", icon: Wallet },
                  { href: "/studio", label: "Creator Studio (to earn)", icon: Sparkles },
                  { href: "/settings", label: "Settings & View Mode", icon: Settings },
                  { href: "/auth", label: "Security & KYC", icon: Lock },
                  { href: "/admin", label: "Admin Control Panel", icon: LayoutDashboard },
                ].map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)] transition-colors"
                    >
                      <Icon className="h-4 w-4 text-[var(--color-primary)]" />
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-between rounded-xl px-3 py-2.5 bg-[var(--bg-elevated)] border border-[var(--border-primary)] text-sm font-medium text-[var(--color-primary)] cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    {theme === "dark" ? (
                      <Sun className="h-4 w-4" />
                    ) : (
                      <Moon className="h-4 w-4" />
                    )}
                    <span>
                      {theme === "dark" ? "Light mode" : "Dark mode"}
                    </span>
                  </span>
                  <span className="text-[11px] uppercase tracking-wider">
                    {theme}
                  </span>
                </button>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
                  <span className="block text-[11px] text-[var(--ink-secondary)]">
                    Layout Mode
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setViewMode("mobile")}
                      className={cn(
                        "flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] border cursor-pointer",
                        viewMode === "mobile"
                          ? "border-[var(--color-primary)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] font-semibold"
                          : "border-[var(--border-subtle)] text-[var(--ink-secondary)]"
                      )}
                    >
                      <Smartphone className="h-3 w-3" />
                      <span>Mobile View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("desktop")}
                      className={cn(
                        "flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] border cursor-pointer",
                        viewMode === "desktop"
                          ? "border-[var(--color-primary)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] font-semibold"
                          : "border-[var(--border-subtle)] text-[var(--ink-secondary)]"
                      )}
                    >
                      <Monitor className="h-3 w-3" />
                      <span>Desktop View</span>
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[var(--ink-secondary)]">
                    <span className="flex items-center gap-1.5">
                      <Palette className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                      Palette
                    </span>
                    <Link
                      href="/settings"
                      onClick={() => setMoreOpen(false)}
                      className="text-[var(--color-primary)] hover:underline"
                    >
                      All settings
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {PALETTE_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPalette(opt.id)}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] border cursor-pointer truncate",
                          palette === opt.id
                            ? "border-[var(--color-primary)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] font-semibold"
                            : "border-[var(--border-subtle)] text-[var(--ink-secondary)]"
                        )}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: opt.swatches[3] }}
                        />
                        <span className="truncate">{opt.name.split(" ")[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-[var(--ink-secondary)]">
                    <span className="flex items-center gap-1.5">
                      <UserCheck className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                      Preview Role
                    </span>
                    <Lock className="h-3 w-3" />
                  </div>
                  <select
                    aria-label="Preview User Role"
                    value={role}
                    onChange={(e) => {
                      const next = e.target.value as UserRole;
                      setRole(next);
                      pushToast(`Switched preview role to ${next}`);
                    }}
                    className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                  >
                    {ROLE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-3 space-y-1 text-xs text-[var(--ink-secondary)]">
              <button
                type="button"
                onClick={() => {
                  setMoreOpen(false);
                  pushToast("Help & Safety", "24/7 Trust & Support desk ready.");
                }}
                className="w-full flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                <HelpCircle className="h-4 w-4" />
                <span>Help and support</span>
              </button>
              <Link
                href="/auth"
                onClick={() => setMoreOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-[var(--bg-elevated)]"
              >
                <LogOut className="h-4 w-4" />
                <span>Log out / Switch account</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      <SubscriptionModal />

      <div
        aria-live="polite"
        className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start justify-between gap-3 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-card)]/95 backdrop-blur-md p-4 shadow-2xl"
          >
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="h-4 w-4 text-[var(--color-primary)] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-[var(--ink-primary)]">
                  {toast.title}
                </p>
                {toast.detail && (
                  <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                    {toast.detail}
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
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
