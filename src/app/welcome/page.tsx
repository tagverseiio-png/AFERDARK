"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Crown,
  Lock,
  MapPin,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";
import {
  CREATORS,
  CREATOR_CATEGORIES,
  LAUNCH_CITIES,
  formatCompactNumber,
  formatInr,
} from "@/mocks/afterdark-data";
import { useAfterdark } from "@/context/AfterdarkContext";
import {
  Avatar,
  Badge,
  Button,
  ModalShell,
  VerifiedCrest,
} from "@/components/ui/Primitives";
import { EditorialMedia } from "@/components/ui/EditorialMedia";

export default function WelcomePage() {
  const {
    theme,
    toggleTheme,
    ageConfirmed,
    confirmAge,
    openSubscriptionModal,
  } = useAfterdark();
  const [gateOpen, setGateOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState<string>("Mumbai");

  const featuredCreators = CREATORS.slice(0, 3);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 42% at 50% -10%, rgba(166, 61, 98, 0.16), transparent 72%)",
        }}
      />

      <header className="relative z-20 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
            <span className="font-editorial text-2xl sm:text-3xl tracking-[0.16em] text-[var(--ink-primary)]">
              AFTERDARK
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-[var(--ink-secondary)]">
            <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">
              Home Feed
            </Link>
            <Link href="/discover" className="hover:text-[var(--color-primary)] transition-colors">
              Discover
            </Link>
            <Link href="/studio" className="hover:text-[var(--color-primary)] transition-colors">
              Creator Studio
            </Link>
            <Link href="/admin" className="hover:text-[var(--color-primary)] transition-colors">
              Admin Panel
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light or dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:text-[var(--color-primary)] cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setGateOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-[11px] uppercase tracking-wider text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-primary)]" />
              <span>{ageConfirmed ? "18+ Verified" : "Confirm 18+"}</span>
            </button>
            <Link href="/auth">
              <Button variant="surface" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/">
              <Button variant="gold" size="sm">
                Enter App
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-14 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="gold">
                <Sparkles className="h-3 w-3" />
                India Launch · Midnight Edition
              </Badge>
              <span className="text-xs uppercase tracking-[0.2em] text-[var(--ink-secondary)]">
                18+ Adult Platform
              </span>
            </div>

            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.02] tracking-tight text-[var(--ink-primary)]">
              Access Beyond
              <span className="block text-[var(--color-primary)] italic font-normal">
                the Ordinary.
              </span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
              AFTERDARK unites sensual editorial discovery, private subscriber
              communities, and structured recurring creator monetisation — built
              for Mumbai, Delhi, Bengaluru, Hyderabad, and Chennai before global
              expansion.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link href="/">
                <Button variant="gold" size="lg">
                  <span>Enter Home Feed</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/discover">
                <Button variant="outline-gold" size="lg">
                  Discover Creators
                </Button>
              </Link>
              <Link href="/auth">
                <Button variant="ghost" size="lg">
                  Creator KYC Onboarding
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t border-[var(--border-subtle)] pt-8 max-w-lg">
              <div>
                <p className="font-editorial text-3xl text-[var(--ink-primary)] tabular-nums">
                  ₹199+
                </p>
                <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                  Flexible INR tiers
                </p>
              </div>
              <div>
                <p className="font-editorial text-3xl text-[var(--ink-primary)] tabular-nums">
                  85%
                </p>
                <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                  Creator net share
                </p>
              </div>
              <div>
                <p className="font-editorial text-3xl text-[var(--ink-primary)] tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                  KYC verified hosts
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="surface-card rounded-3xl p-4 shadow-2xl">
              <EditorialMedia
                variant="obsidian-gold"
                imageUrl={CREATORS[0].coverUrl}
                alt={CREATORS[0].displayName}
                className="h-80 sm:h-96 rounded-2xl"
                sublabel="Mumbai · Fashion & Editorial"
                label="Aanya Deshmukh"
              >
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <Badge variant="live">
                    <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                    Live Salon · 418 Watching
                  </Badge>
                  <VerifiedCrest size="md" />
                </div>
              </EditorialMedia>

              <div className="mt-4 flex items-center justify-between gap-4 px-1">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-primary)]">
                    Featured Membership
                  </p>
                  <p className="mt-0.5 text-sm text-[var(--ink-primary)]">
                    Midnight Atelier · Backstage & Private Club
                  </p>
                </div>
                <Button
                  variant="gold"
                  size="sm"
                  onClick={() => openSubscriptionModal(CREATORS[0])}
                >
                  ₹499/mo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-[var(--border-subtle)] bg-[var(--bg-card)]/40 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-primary)]">
                Launch Markets
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl text-[var(--ink-primary)]">
                Curated across India’s cultural capitals
              </h2>
            </div>
            <p className="text-xs text-[var(--ink-secondary)] max-w-sm">
              Followed by Singapore, UAE, UK, and USA expansion with full local
              currency and regulatory compliance.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {LAUNCH_CITIES.map((city) => {
              const active = selectedCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium border transition-all cursor-pointer ${
                    active
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{city}</span>
                </button>
              );
            })}
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredCreators.map((creator) => (
              <div
                key={creator.id}
                className="surface-card surface-card-hover rounded-2xl overflow-hidden flex flex-col"
              >
                <EditorialMedia
                  variant={creator.artVariant}
                  imageUrl={creator.coverUrl}
                  alt={creator.displayName}
                  className="h-44"
                  sublabel={`${creator.city} · ${creator.category}`}
                />
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3">
                      <Avatar
                        name={creator.displayName}
                        artVariant={creator.artVariant}
                        imageUrl={creator.avatarUrl}
                        verified={creator.verified}
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-editorial text-xl text-[var(--ink-primary)]">
                            {creator.displayName}
                          </h3>
                          {creator.verified && <VerifiedCrest />}
                        </div>
                        <p className="text-xs text-[var(--ink-secondary)]">
                          @{creator.username} ·{" "}
                          {formatCompactNumber(creator.followerCount)} followers
                        </p>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--ink-secondary)] line-clamp-2">
                      {creator.bio}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5">
                    <span className="text-xs text-[var(--ink-secondary)]">
                      From{" "}
                      <strong className="text-[var(--ink-primary)] tabular-nums">
                        {formatInr(creator.tiers[0].priceInr)}/mo
                      </strong>
                    </span>
                    <Link href={`/creator/${creator.username}`}>
                      <Button variant="surface" size="sm">
                        View Profile
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {CREATOR_CATEGORIES.map((category) => (
              <Link
                key={category}
                href="/discover"
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs text-[var(--ink-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 py-20 space-y-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-primary)]">
            Platform Architecture
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-5xl text-[var(--ink-primary)]">
            Sensual editorial craft, engineered for trust.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Crown,
              title: "Structured Tiered Monetisation",
              body: "Launch Basic (₹199), Premium (₹499), and VIP (₹999) recurring tiers with UPI, Card, and NetBanking gateway readiness.",
            },
            {
              icon: Users,
              title: "Private Subscriber Communities",
              body: "Transform passive followers into active inner circles with gated lounges, announcements, and subscriber-only live rooms.",
            },
            {
              icon: Lock,
              title: "Non-Negotiable 18+ Compliance",
              body: "Mandatory adult assurance, KYC creator verification, AI-assisted human moderation, and strict consent-first publishing.",
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="surface-card rounded-3xl p-7 space-y-4"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--color-primary)]/35 bg-[var(--color-primary)]/12 text-[var(--color-primary)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-editorial text-2xl text-[var(--ink-primary)]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/50 py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-editorial text-xl tracking-[0.16em] text-[var(--ink-primary)]">
              AFTERDARK
            </p>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              Access Beyond the Ordinary · 18+ Adult Creator Platform
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs text-[var(--ink-secondary)]">
            <Link href="/" className="hover:text-[var(--color-primary)]">
              Home Feed
            </Link>
            <Link href="/discover" className="hover:text-[var(--color-primary)]">
              Discover
            </Link>
            <Link href="/collections" className="hover:text-[var(--color-primary)]">
              Collections
            </Link>
            <Link href="/messages" className="hover:text-[var(--color-primary)]">
              Messages
            </Link>
            <Link href="/studio" className="hover:text-[var(--color-primary)]">
              Creator Studio
            </Link>
            <Link href="/admin" className="text-[var(--color-primary)]">
              Admin Panel
            </Link>
          </div>
        </div>
      </footer>

      <ModalShell
        open={gateOpen}
        onClose={() => setGateOpen(false)}
        title="18+ Age Assurance & Terms"
        subtitle="Mandatory adult-only access verification"
        maxWidth="max-w-md"
      >
        <div className="space-y-5 text-sm text-[var(--ink-secondary)]">
          <p className="leading-relaxed">
            AFTERDARK is strictly reserved for adults aged{" "}
            <strong className="text-[var(--ink-primary)]">
              18 years or older
            </strong>
            . By continuing, you confirm legal age eligibility and accept our
            lawful, consensual creator content policy.
          </p>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center gap-2 text-[var(--ink-primary)]">
              <Check className="h-3.5 w-3.5 text-[var(--color-primary)]" />
              Zero tolerance for non-consensual or minor-related content
            </li>
            <li className="flex items-center gap-2 text-[var(--ink-primary)]">
              <Check className="h-3.5 w-3.5 text-[var(--color-primary)]" />
              KYC identity verification required for all monetised creators
            </li>
          </ul>
          <div className="flex gap-3 pt-2">
            <Button
              variant="gold"
              className="flex-1"
              onClick={() => {
                confirmAge();
                setGateOpen(false);
              }}
            >
              I am 18 or older
            </Button>
            <Button variant="surface" onClick={() => setGateOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </ModalShell>
    </div>
  );
}
