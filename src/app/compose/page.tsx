"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarClock,
  Image as ImageIcon,
  ListChecks,
  Lock,
  Sparkles,
  Type,
} from "lucide-react";
import type { AccessLevel, MediaKind } from "@/types/afterdark";
import { useAfterdark } from "@/context/AfterdarkContext";
import { Badge, Button } from "@/components/ui/Primitives";

export default function ComposePage() {
  const { pushToast } = useAfterdark();
  const [body, setBody] = useState("");
  const [mediaKind, setMediaKind] = useState<MediaKind>("IMAGE");
  const [accessLevel, setAccessLevel] = useState<AccessLevel>("PREMIUM");
  const [consentConfirmed, setConsentConfirmed] = useState(true);

  return (
    <div className="surface-card rounded-2xl overflow-hidden min-h-[540px] flex flex-col justify-between">
      <div>
        {/* Header matching Screenshot 10 */}
        <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/feed"
              className="p-1 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <h1 className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--ink-primary)]">
              New Post
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/studio">
              <Button variant="ghost" size="sm">
                Full Studio
              </Button>
            </Link>
            <Button
              variant="gold"
              size="sm"
              disabled={!body.trim() || !consentConfirmed}
              onClick={() => {
                pushToast(
                  "Post Staged (UI Preview)",
                  `${mediaKind} · ${accessLevel} access`
                );
                setBody("");
              }}
            >
              Post
            </Button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <textarea
            rows={8}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Compose new post…"
            className="w-full resize-none bg-transparent text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            <div className="flex items-center gap-2 text-[var(--ink-secondary)]">
              {[
                { kind: "IMAGE" as const, label: "Media", icon: ImageIcon },
                { kind: "TEXT" as const, label: "Poll / Quiz", icon: ListChecks },
                { kind: "VIDEO" as const, label: "Reel / Video", icon: CalendarClock },
                { kind: "AUDIO" as const, label: "Editorial", icon: Type },
              ].map((tool) => {
                const Icon = tool.icon;
                const active = mediaKind === tool.kind;
                return (
                  <button
                    key={tool.label}
                    type="button"
                    onClick={() => setMediaKind(tool.kind)}
                    title={tool.label}
                    className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)]/14 text-[var(--color-primary)]"
                        : "border-transparent hover:bg-[var(--bg-elevated)]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <Lock className="h-3.5 w-3.5 text-[var(--color-primary)]" />
              <select
                aria-label="Access level"
                value={accessLevel}
                onChange={(e) => setAccessLevel(e.target.value as AccessLevel)}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
              >
                <option value="PUBLIC">Public</option>
                <option value="FOLLOWERS">Followers Only</option>
                <option value="BASIC">Basic (₹199+)</option>
                <option value="PREMIUM">Premium (₹499+)</option>
                <option value="VIP">VIP (₹999)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom AI & Consent Bar */}
      <div className="px-5 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/50 flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-xs text-[var(--ink-secondary)] cursor-pointer">
          <input
            type="checkbox"
            checked={consentConfirmed}
            onChange={(e) => setConsentConfirmed(e.target.checked)}
            className="accent-[#C02E62]"
          />
          <span>18+ & consent-verified non-explicit editorial media</span>
        </label>

        <button
          type="button"
          onClick={() =>
            setBody(
              "Midnight Monograph · Captured at Ballard Estate with warm rim lighting. Full 24-frame gallery unlocked for Premium members."
            )
          }
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-primary)] hover:underline cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <Badge variant="gold">AI Caption Assist</Badge>
        </button>
      </div>
    </div>
  );
}
