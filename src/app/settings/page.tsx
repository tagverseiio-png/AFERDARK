"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  Check,
  CreditCard,
  Moon,
  Palette,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { PALETTE_OPTIONS, useAfterdark } from "@/context/AfterdarkContext";
import { Badge, Button, cn } from "@/components/ui/Primitives";

export default function SettingsPage() {
  const { theme, setTheme, palette, setPalette, role } = useAfterdark();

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
              Customize light/dark mode, color palette, security, and billing
            </p>
          </div>
        </div>
        <Badge variant="gold">Role: {role}</Badge>
      </div>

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
        <div className="flex items-center justify-between gap-3">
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
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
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

                {/* 5-swatch strip */}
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

      {/* Account, Billing & Notifications Shortcuts */}
      <section className="grid gap-3 sm:grid-cols-3">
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
          href="/notifications"
          className="surface-card surface-card-hover rounded-2xl p-4 flex items-start gap-3"
        >
          <Bell className="h-5 w-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-[var(--ink-primary)]">
              Alert Filters
            </p>
            <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
              Manage creator & renewal alerts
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
