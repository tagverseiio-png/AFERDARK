"use client";

import React, { useEffect } from "react";
import { Check, Sparkles, X } from "lucide-react";
import type { ArtVariant } from "@/types/afterdark";

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "ghost" | "surface" | "danger" | "outline-gold";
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
    gold: "bg-[#C6A66B] text-[#080808] font-semibold hover:bg-[#d3b67f] active:scale-[0.99] shadow-[0_0_24px_rgba(198,166,107,0.18)]",
    "outline-gold":
      "border border-[#C6A66B]/45 bg-[#C6A66B]/10 text-[#C6A66B] hover:bg-[#C6A66B]/18 hover:border-[#C6A66B]",
    surface:
      "bg-[#141414] text-white border border-white/10 hover:border-white/25 hover:bg-[#1B1B1B]",
    ghost: "bg-transparent text-[#969696] hover:text-white hover:bg-white/[0.05]",
    danger:
      "bg-[#C25450]/15 text-[#F08A86] border border-[#C25450]/40 hover:bg-[#C25450]/25",
  };

  const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
    sm: "min-h-9 px-3.5 text-xs rounded-full",
    md: "min-h-11 px-5 text-sm rounded-full",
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
    gold: "bg-[#C6A66B]/15 text-[#C6A66B] border border-[#C6A66B]/35",
    neutral: "bg-white/[0.05] text-[#969696] border border-white/10",
    live: "bg-[#C25450]/20 text-[#FF8C87] border border-[#C25450]/45",
    emerald: "bg-[#3D9970]/15 text-[#6CD4A4] border border-[#3D9970]/35",
    amber: "bg-[#D4A359]/15 text-[#E8BC78] border border-[#D4A359]/35",
    danger: "bg-[#C25450]/15 text-[#F08A86] border border-[#C25450]/35",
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
        "inline-flex shrink-0 items-center justify-center rounded-full bg-[#C6A66B] text-[#080808]",
        dim
      )}
    >
      <Check className="h-2.5 w-2.5 stroke-[3]" />
    </span>
  );
}

const AVATAR_GRADIENTS: Record<ArtVariant, string> = {
  "obsidian-gold": "from-[#2B2214] via-[#141414] to-[#C6A66B]/40",
  "velvet-silhouette": "from-[#271821] via-[#141414] to-[#6E3B4E]/45",
  "architectural-amber": "from-[#2E2216] via-[#141414] to-[#A67843]/45",
  "monochrome-studio": "from-[#2B2B2B] via-[#141414] to-[#6E6E6E]/40",
  "noir-emerald": "from-[#122620] via-[#141414] to-[#3B7A62]/45",
  "crimson-dusk": "from-[#2D1517] via-[#141414] to-[#8C3B3E]/45",
  "champagne-prism": "from-[#2B261C] via-[#141414] to-[#C6A66B]/50",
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
            ? "border-[#C6A66B] ring-2 ring-[#C6A66B]/30"
            : "border-white/15",
          sizes[size]
        )}
      >
        {initials}
      </div>
      {isLive && (
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#C6A66B] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#080808]">
          Live
        </span>
      )}
      {!isLive && verified && size !== "sm" && (
        <span className="absolute -bottom-0.5 -right-0.5 rounded-full bg-[#080808] p-0.5">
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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-md p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={cn(
          "w-full rounded-t-3xl sm:rounded-3xl bg-[#141414] border border-white/12 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col",
          maxWidth
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5">
          <div>
            <h2 className="font-editorial text-2xl font-medium text-white">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 text-xs text-[#969696]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#969696] hover:text-white hover:border-white/25 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#141414] p-4 space-y-4">
      <div className="h-48 w-full rounded-xl skeleton-pulse" />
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

export function DevSampleBanner({ label = "Development Preview UI" }: { label?: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/30 bg-[#C6A66B]/8 px-3 py-1 text-[11px] text-[#C6A66B]">
      <Sparkles className="h-3 w-3" />
      <span>{label} · Sample Environment Data</span>
    </div>
  );
}
