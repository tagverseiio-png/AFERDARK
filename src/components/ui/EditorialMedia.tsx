"use client";

import React from "react";
import type { ArtVariant } from "@/types/afterdark";

interface EditorialMediaProps {
  variant: ArtVariant;
  className?: string;
  label?: string;
  sublabel?: string;
  blurred?: boolean;
  children?: React.ReactNode;
}

const PALETTES: Record<
  ArtVariant,
  { bg: string; glow1: string; glow2: string; stroke: string }
> = {
  "obsidian-gold": {
    bg: "#160B14",
    glow1: "rgba(192, 46, 98, 0.38)",
    glow2: "rgba(103, 30, 60, 0.35)",
    stroke: "rgba(241, 185, 203, 0.35)",
  },
  "velvet-silhouette": {
    bg: "#190B16",
    glow1: "rgba(241, 185, 203, 0.24)",
    glow2: "rgba(192, 46, 98, 0.32)",
    stroke: "rgba(241, 185, 203, 0.25)",
  },
  "architectural-amber": {
    bg: "#1D0E18",
    glow1: "rgba(192, 46, 98, 0.32)",
    glow2: "rgba(241, 185, 203, 0.2)",
    stroke: "rgba(241, 185, 203, 0.32)",
  },
  "monochrome-studio": {
    bg: "#130D14",
    glow1: "rgba(241, 185, 203, 0.2)",
    glow2: "rgba(103, 30, 60, 0.28)",
    stroke: "rgba(241, 185, 203, 0.22)",
  },
  "noir-emerald": {
    bg: "#120A14",
    glow1: "rgba(103, 30, 60, 0.42)",
    glow2: "rgba(192, 46, 98, 0.25)",
    stroke: "rgba(241, 185, 203, 0.28)",
  },
  "crimson-dusk": {
    bg: "#1E0B16",
    glow1: "rgba(192, 46, 98, 0.44)",
    glow2: "rgba(103, 30, 60, 0.32)",
    stroke: "rgba(241, 185, 203, 0.36)",
  },
  "champagne-prism": {
    bg: "#1A0D18",
    glow1: "rgba(241, 185, 203, 0.28)",
    glow2: "rgba(192, 46, 98, 0.34)",
    stroke: "rgba(241, 185, 203, 0.4)",
  },
};

export function EditorialMedia({
  variant,
  className = "",
  label,
  sublabel,
  blurred = false,
  children,
}: EditorialMediaProps) {
  const palette = PALETTES[variant];

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ backgroundColor: palette.bg }}
    >
      <div
        className={`absolute inset-0 transition-transform duration-700 ${
          blurred ? "scale-110 blur-xl opacity-65" : ""
        }`}
        style={{
          backgroundImage: `
            radial-gradient(circle at 72% 24%, ${palette.glow1}, transparent 56%),
            radial-gradient(circle at 22% 82%, ${palette.glow2}, transparent 60%)
          `,
        }}
      />

      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 h-full w-full opacity-55 ${
          blurred ? "blur-md" : ""
        }`}
        aria-hidden="true"
      >
        <circle
          cx="285"
          cy="86"
          r="92"
          fill="none"
          stroke={palette.stroke}
          strokeWidth="0.8"
        />
        <circle
          cx="285"
          cy="86"
          r="56"
          fill="none"
          stroke={palette.stroke}
          strokeWidth="0.5"
          strokeDasharray="3 5"
        />
        <path
          d="M 40 260 Q 150 130 340 210"
          fill="none"
          stroke={palette.stroke}
          strokeWidth="0.8"
        />
      </svg>

      <div className="absolute inset-0 bg-gradient-to-t from-[#100B12]/90 via-transparent to-[#100B12]/25" />

      {(label || sublabel) && !blurred && (
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between pointer-events-none">
          <div>
            {sublabel && (
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#F1B9CB]">
                {sublabel}
              </p>
            )}
            {label && (
              <p className="font-editorial text-lg text-white leading-tight">
                {label}
              </p>
            )}
          </div>
        </div>
      )}

      {children}
    </div>
  );
}
