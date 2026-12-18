"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Crown,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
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

export default function LandingPage() {
  const { ageConfirmed, confirmAge, openSubscriptionModal } = useAfterdark();
  const [gateOpen, setGateOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState<string>("Mumbai");

  const featuredCreators = CREATORS.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      {/* Subtle Ambient Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 40% at 50% -8%, rgba(198,166,107,0.14), transparent 70%)",
        }}
      />

      {/* Editorial Top Nav */}
      <header className="relative z-20 border-b border-white/[0.08] bg-[#080808]/85 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#C6A66B] shadow-[0_0_12px_#C6A66B]" />
            <span className="font-editorial text-2xl sm:text-3xl tracking-[0.16em] text-white">
              AFTERDARK
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-[#969696]">
            <Link href="/discover" className="hover:text-white transition-colors">
              Discover
            </Link>
            <Link href="/feed" className="hover:text-white transition-colors">
              Editorial Feed
            </Link>
            <Link href="/studio" className="hover:text-white transition-colors">
              Creator Studio
            </Link>
            <Link href="/admin" className="hover:text-white transition-colors">
              Admin Panel
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setGateOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-2 text-[11px] uppercase tracking-wider text-[#969696] hover:text-white hover:border-[#C6A66B]/40 transition-colors cursor-pointer"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#C6A66B]" />
              <span>{ageConfirmed ? "18+ Verified Entry" : "Confirm 18+"}</span>
            </button>
            <Link href="/auth">
              <Button variant="surface" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/discover">
              <Button variant="gold" size="sm">
                Enter Platform
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-14 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="gold">
                <Sparkles className="h-3 w-3" />
                India Launch · Invite & Verified Access
              </Badge>
              <span className="text-xs uppercase tracking-[0.2em] text-[#969696]">
                18+ Adult Platform
              </span>
            </div>

            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.02] tracking-tight text-white">
              Access Beyond
              <span className="block text-[#C6A66B] italic font-normal">
                the Ordinary.
              </span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#969696]">
              AFTERDARK unites editorial social discovery, private subscriber
              communities, and structured recurring creator monetisation —
              crafted in India for Mumbai, Delhi, Bengaluru, Hyderabad, and
              Chennai before scaling globally.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link href="/discover">
                <Button variant="gold" size="lg">
                  <span>Explore Creators</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/auth">
                <Button variant="outline-gold" size="lg">
                  Apply as a Creator
                </Button>
              </Link>
              <Link href="/studio">
                <Button variant="ghost" size="lg">
                  Preview Creator Studio
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t border-white/[0.08] pt-8 max-w-lg">
              <div>
                <p className="font-editorial text-3xl text-white tabular-nums">
                  ₹199+
                </p>
                <p className="mt-1 text-xs text-[#969696]">
                  Flexible INR tiers
                </p>
              </div>
              <div>
                <p className="font-editorial text-3xl text-white tabular-nums">
                  85%
                </p>
                <p className="mt-1 text-xs text-[#969696]">
                  Creator net share
                </p>
              </div>
              <div>
                <p className="font-editorial text-3xl text-white tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-xs text-[#969696]">
                  KYC verified hosts
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Preview Deck */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-white/12 bg-[#141414] p-4 shadow-2xl">
              <EditorialMedia
                variant="obsidian-gold"
                className="h-80 sm:h-96 rounded-2xl"
                sublabel="Mumbai · Fashion & Editorial"
                label="Aanya Deshmukh"
              >
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <Badge variant="live">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF8C87] animate-pulse" />
                    Live Salon · 418 Watching
                  </Badge>
                  <VerifiedCrest size="md" />
                </div>
              </EditorialMedia>

              <div className="mt-4 flex items-center justify-between gap-4 px-1">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C6A66B]">
                    Featured Membership
                  </p>
                  <p className="mt-0.5 text-sm text-white">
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

      {/* Launch Cities & Verticals */}
      <section className="relative z-10 border-y border-white/[0.08] bg-[#0B0B0B] py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#C6A66B]">
                Launch Markets
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl text-white">
                Curated across India’s cultural capitals
              </h2>
            </div>
            <p className="text-xs text-[#969696] max-w-sm">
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
                      ? "border-[#C6A66B] bg-[#C6A66B]/15 text-[#C6A66B]"
                      : "border-white/10 bg-[#141414] text-[#969696] hover:text-white"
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
                  className="h-44"
                  sublabel={`${creator.city} · ${creator.category}`}
                />
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3">
                      <Avatar
                        name={creator.displayName}
                        artVariant={creator.artVariant}
                        verified={creator.verified}
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-editorial text-xl text-white">
                            {creator.displayName}
                          </h3>
                          {creator.verified && <VerifiedCrest />}
                        </div>
                        <p className="text-xs text-[#969696]">
                          @{creator.username} ·{" "}
                          {formatCompactNumber(creator.followerCount)} followers
                        </p>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-[#969696] line-clamp-2">
                      {creator.bio}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/[0.08] pt-3.5">
                    <span className="text-xs text-[#969696]">
                      From{" "}
                      <strong className="text-white tabular-nums">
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
                className="rounded-full border border-white/[0.08] bg-[#141414] px-3.5 py-1.5 text-xs text-[#969696] hover:border-[#C6A66B]/40 hover:text-white transition-colors"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Three Pillars Bento */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 py-20 space-y-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C6A66B]">
            Platform Architecture
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-5xl text-white">
            Built like a luxury atelier, engineered for trust.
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
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#C6A66B]/30 bg-[#C6A66B]/10 text-[#C6A66B]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-editorial text-2xl text-white">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#969696]">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Surface Navigation Footer */}
      <footer className="relative z-10 border-t border-white/[0.08] bg-[#060606] py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-editorial text-xl tracking-[0.16em] text-white">
              AFTERDARK
            </p>
            <p className="mt-1 text-xs text-[#969696]">
              Access Beyond the Ordinary · 18+ Adult Creator Platform
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs text-[#969696]">
            <Link href="/discover" className="hover:text-white">
              Discover
            </Link>
            <Link href="/feed" className="hover:text-white">
              Feed
            </Link>
            <Link href="/messages" className="hover:text-white">
              Messages
            </Link>
            <Link href="/communities" className="hover:text-white">
              Communities
            </Link>
            <Link href="/live" className="hover:text-white">
              Live
            </Link>
            <Link href="/studio" className="hover:text-white">
              Creator Studio
            </Link>
            <Link href="/admin" className="hover:text-[#C6A66B]">
              Admin Panel
            </Link>
          </div>
        </div>
      </footer>

      {/* 18+ Age Assurance Modal */}
      <ModalShell
        open={gateOpen}
        onClose={() => setGateOpen(false)}
        title="18+ Age Assurance & Terms"
        subtitle="Mandatory adult-only access verification"
        maxWidth="max-w-md"
      >
        <div className="space-y-5 text-sm text-[#969696]">
          <p className="leading-relaxed">
            AFTERDARK is strictly reserved for adults aged{" "}
            <strong className="text-white">18 years or older</strong>. By
            continuing, you confirm that you meet the legal age requirement in
            your jurisdiction and agree to our lawful, consensual creator
            content policy.
          </p>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center gap-2 text-white/85">
              <Check className="h-3.5 w-3.5 text-[#C6A66B]" />
              Zero tolerance for non-consensual or minor-related content
            </li>
            <li className="flex items-center gap-2 text-white/85">
              <Check className="h-3.5 w-3.5 text-[#C6A66B]" />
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
            <Button
              variant="surface"
              onClick={() => setGateOpen(false)}
            >
              Close
            </Button>
          </div>
        </div>
      </ModalShell>
    </div>
  );
}
