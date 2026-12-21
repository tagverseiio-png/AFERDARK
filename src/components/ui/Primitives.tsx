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
    gold: "bg-[var(--color-primary)] text-white font-medium hover:bg-[var(--color-primary-hover)] active:scale-[0.99] shadow-[0_2px_12px_rgba(166,61,98,0.16)]",
    secondary:
      "bg-[var(--color-secondary)] text-[#F5EFF2] font-medium hover:opacity-90",
    "outline-gold":
      "border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--color-primary)]",
    surface:
      "bg-[var(--bg-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]",
    ghost:
      "bg-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]",
    danger:
      "bg-[#A63D62]/10 text-[#C65B7E] border border-[#A63D62]/28 hover:bg-[#A63D62]/18",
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
    gold: "bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/25",
    neutral:
      "bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border border-[var(--border-subtle)]",
    live: "bg-[#983457] text-white border border-white/15",
    emerald:
      "bg-[#3D9970]/12 text-[#5BB68D] border border-[#3D9970]/25",
    amber:
      "bg-[var(--bg-elevated)] text-[var(--ink-secondary)] border border-[var(--border-strong)]",
    danger:
      "bg-[#A63D62]/12 text-[#C65B7E] border border-[#A63D62]/25",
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
        "inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-white",
        dim
      )}
    >
      <Check className="h-2.5 w-2.5 stroke-[3]" />
    </span>
  );
}

const AVATAR_GRADIENTS: Record<ArtVariant, string> = {
  "obsidian-gold": "from-[#3D1C2B] via-[#1A121C] to-[#682C45]",
  "velvet-silhouette": "from-[#341726] via-[#161018] to-[#5B253D]",
  "architectural-amber": "from-[#3D1E2C] via-[#1A121C] to-[#743E54]",
  "monochrome-studio": "from-[#2D222A] via-[#171219] to-[#59444F]",
  "noir-emerald": "from-[#231926] via-[#130E16] to-[#4A2236]",
  "crimson-dusk": "from-[#5A243B] via-[#2B1420] to-[#1A111A]",
  "champagne-prism": "from-[#421F30] via-[#1D121D] to-[#70334C]",
};

export function Avatar({
  name,
  artVariant = "obsidian-gold",
  imageUrl,
  size = "md",
  isLive,
  verified,
}: {
  name: string;
  artVariant?: ArtVariant;
  imageUrl?: string;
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
          "overflow-hidden flex items-center justify-center rounded-full bg-gradient-to-br font-editorial font-semibold tracking-wider text-[#F5EFF2] border",
          AVATAR_GRADIENTS[artVariant],
          isLive
            ? "border-[var(--color-primary)]/80 ring-1 ring-[var(--color-accent)]/25"
            : "border-white/15",
          sizes[size]
        )}
      >
        {imageUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={imageUrl}
            alt={name}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          initials
        )}
      </div>
      {isLive && (
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#983457] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-widest text-white">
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
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0E0B10]/80 backdrop-blur-md p-0 sm:items-center sm:p-4"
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
    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] text-[var(--ink-secondary)]">
      <Sparkles className="h-3 w-3 text-[var(--color-primary)]" />
      <span>{label} · Sample Data</span>
    </div>
  );
}
