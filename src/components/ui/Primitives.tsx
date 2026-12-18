"use client";

import React, { useEffect } from "react";
import { Check, Sparkles, X } from "lucide-react";
import type { ArtVariant } from "@/types/afterdark";

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "ghost" | "surface" | "danger" | "outline-gold" | "secondary";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "surface",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    gold: "bg-[var(--color-primary)] text-white font-semibold hover:bg-[var(--color-primary-hover)] active:scale-[0.99] shadow-[0_6px_22px_rgba(192,46,98,0.28)]",
    secondary:
      "bg-[var(--color-secondary)] text-[#FFF7FA] font-medium hover:opacity-90",
    "outline-gold":
      "border border-[var(--color-primary)]/50 bg-[var(--color-primary)]/10 text-[var(--color-primary)] hover:bg-[var(--color-primary)]/18 hover:border-[var(--color-primary)]",
    surface:
      "bg-[var(--bg-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-primary)] hover:bg-[var(--bg-elevated)]",
    ghost:
      "bg-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]",
    danger:
      "bg-[#C02E62]/15 text-[#C02E62] border border-[#C02E62]/40 hover:bg-[#C02E62]/25",
  };

  const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
    sm: "min-h-9 px-3.5 text-xs rounded-full",
    md: "min-h-10 px-5 text-sm rounded-full",
    lg: "min-h-12 px-7 text-sm rounded-full",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap tracking-wide transition-all duration-200 cursor-pointer disabled:opacity-45 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

interface BadgeProps {
  variant?: "gold" | "neutral" | "live" | "emerald" | "danger" | "amber";
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = "neutral", children, className }: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps["variant"]>, string> = {
    gold: "bg-[var(--color-primary)]/16 text-[var(--color-primary)] border border-[var(--color-primary)]/35",
    neutral:
      "bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border border-[var(--border-subtle)]",
    live: "bg-[#C02E62] text-white border border-[#F1B9CB]/40",
    emerald:
      "bg-[#3D9970]/16 text-[#3D9970] border border-[#3D9970]/35",
    amber:
      "bg-[#671E3C]/25 text-[var(--color-accent)] border border-[#671E3C]/50",
    danger:
      "bg-[#C02E62]/15 text-[#C02E62] border border-[#C02E62]/35",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wider uppercase",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function VerifiedCrest({ size = "sm" }: { size?: "sm" | "md" }) {
  const dim = size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <span
      title="Identity & 18+ Verified Creator"
      aria-label="Verified Creator"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-[#C02E62] text-white",
        dim
      )}
    >
      <Check className="h-2.5 w-2.5 stroke-[3]" />
    </span>
  );
}

const AVATAR_GRADIENTS: Record<ArtVariant, string> = {
  "obsidian-gold": "from-[#671E3C] via-[#24101D] to-[#C02E62]",
  "velvet-silhouette": "from-[#4E1630] via-[#1B0D17] to-[#C02E62]",
  "architectural-amber": "from-[#671E3C] via-[#24101D] to-[#F1B9CB]/70",
  "monochrome-studio": "from-[#3E2434] via-[#1B0E17] to-[#96687D]",
  "noir-emerald": "from-[#2D1A2B] via-[#140B16] to-[#671E3C]",
  "crimson-dusk": "from-[#C02E62] via-[#671E3C] to-[#24101D]",
  "champagne-prism": "from-[#671E3C] via-[#2E1324] to-[#C02E62]",
};

export function Avatar({
  name,
  artVariant = "obsidian-gold",
  size = "md",
  isLive,
  verified,
}: {
  name: string;
  artVariant?: ArtVariant;
  size?: "sm" | "md" | "lg" | "xl";
  isLive?: boolean;
  verified?: boolean;
}) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const sizes = {
    sm: "h-9 w-9 text-xs",
    md: "h-11 w-11 text-sm",
    lg: "h-16 w-16 text-lg",
    xl: "h-24 w-24 text-2xl",
  };

  return (
    <div className="relative inline-flex shrink-0">
      <div
        className={cn(
          "flex items-center justify-center rounded-full bg-gradient-to-br font-editorial font-semibold tracking-wider text-white border",
          AVATAR_GRADIENTS[artVariant],
          isLive
            ? "border-[#C02E62] ring-2 ring-[#F1B9CB]/50"
            : "border-[#F1B9CB]/30",
          sizes[size]
        )}
      >
        {initials}
      </div>
      {isLive && (
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#C02E62] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white">
          Live
        </span>
      )}
      {!isLive && verified && size !== "sm" && (
        <span className="absolute -bottom-0.5 -right-0.5 rounded-full bg-[var(--bg-card)] p-0.5">
          <VerifiedCrest size="sm" />
        </span>
      )}
    </div>
  );
}

export function ModalShell({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = "max-w-xl",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#100B12]/80 backdrop-blur-md p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={cn(
          "w-full rounded-t-3xl sm:rounded-3xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-2xl overflow-hidden max-h-[90dvh] flex flex-col text-[var(--ink-primary)]",
          maxWidth
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden flex justify-center pt-2.5 pb-1">
          <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
        </div>
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-5 sm:px-6 py-4 sm:py-5">
          <div>
            <h2 className="font-editorial text-2xl font-medium text-[var(--ink-primary)]">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-primary)] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto p-5 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-4">
      <div className="h-44 w-full rounded-xl skeleton-pulse" />
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full skeleton-pulse" />
        <div className="flex-1 space-y-2">
          <div className="h-3.5 w-1/2 rounded skeleton-pulse" />
          <div className="h-3 w-1/3 rounded skeleton-pulse" />
        </div>
      </div>
      <div className="h-9 w-full rounded-full skeleton-pulse" />
    </div>
  );
}

export function DevSampleBanner({
  label = "Midnight Seduction UI",
}: {
  label?: string;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 px-3 py-1 text-[11px] text-[var(--color-primary)]">
      <Sparkles className="h-3 w-3" />
      <span>{label} · Sample Data</span>
    </div>
  );
}
