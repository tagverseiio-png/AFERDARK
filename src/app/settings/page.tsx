"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  Bookmark,
  Check,
  Compass,
  CreditCard,
  Crown,
  Home,
  MessageSquare,
  Monitor,
  Moon,
  Palette,
  ShieldCheck,
  Smartphone,
  Sun,
  User,
} from "lucide-react";
import { PALETTE_OPTIONS, useAfterdark } from "@/context/AfterdarkContext";
import { Badge, Button, cn } from "@/components/ui/Primitives";

export default function SettingsPage() {
  const {
    theme,
    setTheme,
    palette,
    setPalette,
    viewMode,
    setViewMode,
    role,
  } = useAfterdark();

  const isMobileView = viewMode === "mobile";

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-3">
          <Link
            href="/feed"
            aria-label="Back to Home"
            className="p-1.5 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="text-base font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
              Settings & Appearance
            </h1>
            <p className="text-xs text-[var(--ink-secondary)]">
              Switch between Mobile View and Desktop View, light/dark mode, and
              color palettes
            </p>
          </div>
        </div>
        <Badge variant="gold">Role: {role}</Badge>
      </div>

      {/* View Mode Switcher: Mobile View vs Desktop View */}
      <section className="surface-card rounded-2xl p-5 space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <Smartphone className="h-4 w-4 text-[var(--color-primary)]" />
            <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
              View Mode
            </h2>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
            Switch instantly between the Instagram-inspired Mobile View and the
            3-column Desktop View on any device.
          </p>
        </div>

        <div
          className={cn(
            "grid gap-4",
            isMobileView ? "grid-cols-1" : "sm:grid-cols-2"
          )}
        >
          {/* Option 1: Mobile View */}
          <button
            type="button"
            onClick={() => setViewMode("mobile")}
            className={cn(
              "text-left rounded-2xl border p-4 space-y-3 transition-all cursor-pointer",
              viewMode === "mobile"
                ? "border-[var(--color-primary)] bg-[var(--bg-elevated)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-[var(--color-primary)]" />
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    Mobile View
                  </p>
                  <Badge variant="gold">Insta Style</Badge>
                </div>
                <p className="text-xs text-[var(--ink-secondary)] mt-1">
                  Notifications & Profile top-right · Home, Discover,
                  Subscriptions, Messages bar below
                </p>
              </div>
              {viewMode === "mobile" && (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shrink-0">
                  <Check className="h-3.5 w-3.5" />
                </span>
              )}
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 space-y-2">
              <div className="flex items-center justify-between text-[10px] px-1">
                <span className="font-editorial tracking-wider text-[var(--ink-primary)]">
                  AFTERDARK
                </span>
                <div className="flex items-center gap-1.5 text-[var(--color-primary)]">
                  <Bell className="h-3 w-3" />
                  <User className="h-3 w-3" />
                </div>
              </div>
              <div className="flex gap-1.5 px-1">
                {[1, 2, 3, 4].map((dot) => (
                  <span
                    key={dot}
                    className="h-5 w-5 rounded-full border border-[var(--color-primary)]/60 bg-[var(--bg-card)]"
                  />
                ))}
              </div>
              <div className="border-t border-[var(--border-subtle)] pt-1.5 flex items-center justify-around text-[var(--ink-secondary)]">
                <Home className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                <Compass className="h-3.5 w-3.5" />
                <Crown className="h-3.5 w-3.5" />
                <MessageSquare className="h-3.5 w-3.5" />
              </div>
            </div>
          </button>

          {/* Option 2: Desktop View */}
          <button
            type="button"
            onClick={() => setViewMode("desktop")}
            className={cn(
              "text-left rounded-2xl border p-4 space-y-3 transition-all cursor-pointer",
              viewMode === "desktop"
                ? "border-[var(--color-primary)] bg-[var(--bg-elevated)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <Monitor className="h-4 w-4 text-[var(--color-primary)]" />
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    Desktop View
                  </p>
                  <Badge variant="neutral">3-Column</Badge>
                </div>
                <p className="text-xs text-[var(--ink-secondary)] mt-1">
                  Left navigation rail + Main feed + Right Suggestions &
                  Discovery rail
                </p>
              </div>
              {viewMode === "desktop" && (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shrink-0">
                  <Check className="h-3.5 w-3.5" />
                </span>
              )}
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 grid grid-cols-12 gap-1.5 h-[72px]">
              <div className="col-span-3 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] p-1 flex flex-col justify-between">
                <span className="h-1.5 w-6 rounded bg-[var(--color-primary)]" />
                <span className="h-2.5 w-full rounded-full bg-[var(--color-primary)]/70" />
              </div>
              <div className="col-span-6 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] p-1.5 space-y-1">
                <div className="h-3 rounded bg-[var(--bg-elevated)]" />
                <div className="h-6 rounded bg-[var(--bg-elevated)]" />
              </div>
              <div className="col-span-3 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] p-1 flex flex-col gap-1">
                <div className="h-3 rounded bg-[var(--color-secondary)]/50" />
                <div className="flex-1 rounded bg-[var(--bg-elevated)]" />
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Mode Switcher */}
      <section className="surface-card rounded-2xl p-5 space-y-4">
        <div>
          <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
            Display Mode
          </h2>
          <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
            Every palette adapts automatically for both dark and light viewing.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-md">
          <button
            type="button"
            onClick={() => setTheme("dark")}
            className={cn(
              "flex items-center justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer",
              theme === "dark"
                ? "border-[var(--color-primary)] bg-[var(--bg-elevated)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
            )}
          >
            <div className="flex items-center gap-3">
              <Moon className="h-4 w-4 text-[var(--color-primary)]" />
              <div>
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  Dark
                </p>
                <p className="text-[11px] text-[var(--ink-secondary)]">
                  Nocturnal
                </p>
              </div>
            </div>
            {theme === "dark" && (
              <Check className="h-4 w-4 text-[var(--color-primary)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setTheme("light")}
            className={cn(
              "flex items-center justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer",
              theme === "light"
                ? "border-[var(--color-primary)] bg-[var(--bg-elevated)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
            )}
          >
            <div className="flex items-center gap-3">
              <Sun className="h-4 w-4 text-[var(--color-primary)]" />
              <div>
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  Light
                </p>
                <p className="text-[11px] text-[var(--ink-secondary)]">
                  Editorial
                </p>
              </div>
            </div>
            {theme === "light" && (
              <Check className="h-4 w-4 text-[var(--color-primary)]" />
            )}
          </button>
        </div>
      </section>

      {/* Color Palette Picker */}
      <section className="surface-card rounded-2xl p-5 space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-[var(--color-primary)]" />
            <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
              Color Palette
            </h2>
          </div>
          <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
            Choose your preferred AFTERDARK theme atmosphere. Saved locally in
            your browser.
          </p>
        </div>

        <div
          className={cn(
            "grid gap-4",
            isMobileView ? "grid-cols-1" : "sm:grid-cols-2"
          )}
        >
          {PALETTE_OPTIONS.map((option) => {
            const active = palette === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setPalette(option.id)}
                className={cn(
                  "text-left rounded-2xl border p-4 space-y-3 transition-all cursor-pointer",
                  active
                    ? "border-[var(--color-primary)] bg-[var(--bg-elevated)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[var(--ink-primary)]">
                      {option.name}
                    </p>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      {option.mood}
                    </p>
                  </div>
                  {active && (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shrink-0">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-5 h-9 rounded-xl overflow-hidden border border-[var(--border-subtle)]">
                  {option.swatches.map((hex) => (
                    <div
                      key={hex}
                      title={hex}
                      style={{ backgroundColor: hex }}
                      className="h-full w-full"
                    />
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 text-[10px] font-mono text-[var(--ink-muted)]">
                  {option.swatches.map((hex) => (
                    <span key={hex}>{hex}</span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Account, Billing & Collections Shortcuts */}
      <section
        className={cn(
          "grid gap-3",
          isMobileView ? "grid-cols-1" : "sm:grid-cols-3"
        )}
      >
        <Link
          href="/auth"
          className="surface-card surface-card-hover rounded-2xl p-4 flex items-start gap-3"
        >
          <ShieldCheck className="h-5 w-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-[var(--ink-primary)]">
              Security & 2FA
            </p>
            <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
              Active sessions, OTP & KYC status
            </p>
          </div>
        </Link>

        <Link
          href="/billing"
          className="surface-card surface-card-hover rounded-2xl p-4 flex items-start gap-3"
        >
          <CreditCard className="h-5 w-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-[var(--ink-primary)]">
              Cards & Wallet
            </p>
            <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
              UPI mandates & billing profile
            </p>
          </div>
        </Link>

        <Link
          href="/collections"
          className="surface-card surface-card-hover rounded-2xl p-4 flex items-start gap-3"
        >
          <Bookmark className="h-5 w-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-[var(--ink-primary)]">
              Collections & Lists
            </p>
            <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
              Fans, following & saved posts
            </p>
          </div>
        </Link>
      </section>

      <div className="flex justify-end">
        <Link href="/feed">
          <Button variant="gold">Done · Back to Home</Button>
        </Link>
      </div>
    </div>
  );
}
