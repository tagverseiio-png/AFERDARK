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
    bg: "#0D0B08",
    glow1: "rgba(198, 166, 107, 0.34)",
    glow2: "rgba(120, 88, 40, 0.22)",
    stroke: "rgba(198, 166, 107, 0.4)",
  },
  "velvet-silhouette": {
    bg: "#10090D",
    glow1: "rgba(176, 98, 126, 0.28)",
    glow2: "rgba(198, 166, 107, 0.22)",
    stroke: "rgba(255, 255, 255, 0.16)",
  },
  "architectural-amber": {
    bg: "#110D08",
    glow1: "rgba(212, 163, 89, 0.32)",
    glow2: "rgba(92, 60, 28, 0.26)",
    stroke: "rgba(212, 163, 89, 0.32)",
  },
  "monochrome-studio": {
    bg: "#0C0C0C",
    glow1: "rgba(255, 255, 255, 0.16)",
    glow2: "rgba(140, 140, 140, 0.14)",
    stroke: "rgba(255, 255, 255, 0.2)",
  },
  "noir-emerald": {
    bg: "#08100D",
    glow1: "rgba(61, 153, 112, 0.28)",
    glow2: "rgba(198, 166, 107, 0.18)",
    stroke: "rgba(108, 212, 164, 0.24)",
  },
  "crimson-dusk": {
    bg: "#12090A",
    glow1: "rgba(194, 84, 80, 0.26)",
    glow2: "rgba(198, 166, 107, 0.2)",
    stroke: "rgba(198, 166, 107, 0.25)",
  },
  "champagne-prism": {
    bg: "#0E0D0A",
    glow1: "rgba(198, 166, 107, 0.36)",
    glow2: "rgba(255, 255, 255, 0.12)",
    stroke: "rgba(198, 166, 107, 0.42)",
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
      {/* Atmospheric studio light layer */}
      <div
        className={`absolute inset-0 transition-transform duration-700 ${
          blurred ? "scale-110 blur-xl opacity-65" : ""
        }`}
        style={{
          backgroundImage: `
            radial-gradient(circle at 72% 24%, ${palette.glow1}, transparent 54%),
            radial-gradient(circle at 22% 82%, ${palette.glow2}, transparent 58%)
          `,
        }}
      />

      {/* Minimalist architectural geometry */}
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
        <line
          x1="28"
          y1="28"
          x2="28"
          y2="272"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="0.7"
        />
      </svg>

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/25" />

      {(label || sublabel) && !blurred && (
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between pointer-events-none">
          <div>
            {sublabel && (
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#C6A66B]">
                {sublabel}
              </p>
            )}
            {label && (
              <p className="font-editorial text-lg text-white/90 leading-tight">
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
