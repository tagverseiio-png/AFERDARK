"use client";

import React from "react";
import type { ArtVariant } from "@/types/afterdark";

interface EditorialMediaProps {
  variant: ArtVariant;
  imageUrl?: string;
  alt?: string;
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
    bg: "#130E15",
    glow1: "rgba(166, 61, 98, 0.16)",
    glow2: "rgba(78, 30, 52, 0.18)",
    stroke: "rgba(223, 185, 199, 0.18)",
  },
  "velvet-silhouette": {
    bg: "#150F16",
    glow1: "rgba(223, 185, 199, 0.11)",
    glow2: "rgba(166, 61, 98, 0.14)",
    stroke: "rgba(223, 185, 199, 0.14)",
  },
  "architectural-amber": {
    bg: "#161017",
    glow1: "rgba(166, 61, 98, 0.15)",
    glow2: "rgba(223, 185, 199, 0.1)",
    stroke: "rgba(223, 185, 199, 0.16)",
  },
  "monochrome-studio": {
    bg: "#120F14",
    glow1: "rgba(223, 185, 199, 0.1)",
    glow2: "rgba(78, 30, 52, 0.14)",
    stroke: "rgba(255, 255, 255, 0.12)",
  },
  "noir-emerald": {
    bg: "#110D14",
    glow1: "rgba(78, 30, 52, 0.2)",
    glow2: "rgba(166, 61, 98, 0.12)",
    stroke: "rgba(223, 185, 199, 0.14)",
  },
  "crimson-dusk": {
    bg: "#170F16",
    glow1: "rgba(166, 61, 98, 0.18)",
    glow2: "rgba(78, 30, 52, 0.16)",
    stroke: "rgba(223, 185, 199, 0.18)",
  },
  "champagne-prism": {
    bg: "#140F16",
    glow1: "rgba(223, 185, 199, 0.14)",
    glow2: "rgba(166, 61, 98, 0.15)",
    stroke: "rgba(223, 185, 199, 0.18)",
  },
};

export function EditorialMedia({
  variant,
  imageUrl,
  alt,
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
      {imageUrl ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={imageUrl}
          alt={alt ?? label ?? sublabel ?? "AFTERDARK editorial visual"}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ${
            blurred ? "scale-110 blur-xl opacity-65" : ""
          }`}
        />
      ) : (
        <>
          <div
            className={`absolute inset-0 transition-transform duration-700 ${
              blurred ? "scale-110 blur-xl opacity-65" : ""
            }`}
            style={{
              backgroundImage: `
                radial-gradient(circle at 72% 24%, ${palette.glow1}, transparent 58%),
                radial-gradient(circle at 22% 82%, ${palette.glow2}, transparent 62%)
              `,
            }}
          />

          <svg
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
            className={`absolute inset-0 h-full w-full opacity-40 ${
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
              strokeWidth="0.7"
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
              strokeWidth="0.7"
            />
          </svg>
        </>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B10]/85 via-black/10 to-[#0E0B10]/25" />

      {(label || sublabel) && !blurred && (
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between pointer-events-none">
          <div>
            {sublabel && (
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#DFB9C7] drop-shadow">
                {sublabel}
              </p>
            )}
            {label && (
              <p className="font-editorial text-lg text-[#F5EFF2] leading-tight drop-shadow">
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
