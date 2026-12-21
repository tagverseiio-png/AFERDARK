"use client";

import React, { useState } from "react";
import {
  Building2,
  Check,
  CreditCard,
  Lock,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useAfterdark } from "@/context/AfterdarkContext";
import { formatInr } from "@/mocks/afterdark-data";
import type { CreatorProfile, MembershipTier } from "@/types/afterdark";
import {
  Avatar,
  Badge,
  Button,
  ModalShell,
  VerifiedCrest,
} from "@/components/ui/Primitives";

type PaymentMethod = "UPI" | "CARD" | "NETBANKING";

function SubscriptionModalContent({
  creator,
  initialTierId,
  onUnlock,
}: {
  creator: CreatorProfile;
  initialTierId?: string;
  onUnlock: (creatorUsername: string, tier: MembershipTier) => void;
}) {
  const defaultTier =
    initialTierId ??
    creator.tiers.find((t) => t.featured)?.id ??
    creator.tiers[0]?.id ??
    "";

  const [selectedTierId, setSelectedTierId] = useState<string>(defaultTier);
  const [method, setMethod] = useState<PaymentMethod>("UPI");
  const [upiId, setUpiId] = useState("member@okaxis");

  const activeTier =
    creator.tiers.find((t) => t.id === selectedTierId) ?? creator.tiers[0];
  const gstEstimate = Math.round(activeTier.priceInr * 0.18);
  const totalInr = activeTier.priceInr + gstEstimate;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
        <div className="flex items-center gap-3.5">
          <Avatar
            name={creator.displayName}
            artVariant={creator.artVariant}
            imageUrl={creator.avatarUrl}
            size="md"
            verified={creator.verified}
          />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-editorial text-xl text-[var(--ink-primary)]">
                {creator.displayName}
              </span>
              {creator.verified && <VerifiedCrest />}
            </div>
            <p className="text-xs text-[var(--ink-secondary)]">
              @{creator.username} · {creator.city}
            </p>
          </div>
        </div>
        <Badge variant="gold">18+ Verified</Badge>
      </div>

      <div className="space-y-2.5">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--ink-secondary)]">
          Select Membership Tier
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {creator.tiers.map((tier) => {
            const selected = tier.id === activeTier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTierId(tier.id)}
                className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                  selected
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)]/12"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
                    {tier.name}
                  </span>
                  {tier.featured && (
                    <span className="text-[10px] text-[var(--ink-secondary)]">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-2 font-editorial text-2xl text-[var(--ink-primary)] tabular-nums">
                  {formatInr(tier.priceInr)}
                  <span className="font-sans text-xs text-[var(--ink-secondary)]">
                    /mo
                  </span>
                </p>
                <p className="mt-1 text-xs text-[var(--ink-secondary)] line-clamp-2">
                  {tier.tagline}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-2">
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--ink-secondary)]">
          Included in {activeTier.name}
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {activeTier.perks.map((perk) => (
            <li
              key={perk}
              className="flex items-start gap-2 text-xs text-[var(--ink-primary)]"
            >
              <Check className="h-3.5 w-3.5 text-[var(--color-primary)] mt-0.5 shrink-0" />
              <span>{perk}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--ink-secondary)]">
            Payment Method (Sandbox UI)
          </p>
          <span className="inline-flex items-center gap-1 text-[11px] text-[var(--ink-secondary)]">
            <Lock className="h-3 w-3 text-[var(--color-primary)]" />
            Zero raw card storage
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {[
            { id: "UPI" as const, label: "UPI AutoPay", icon: Smartphone },
            { id: "CARD" as const, label: "Cards", icon: CreditCard },
            { id: "NETBANKING" as const, label: "NetBanking", icon: Building2 },
          ].map((item) => {
            const Icon = item.icon;
            const active = method === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMethod(item.id)}
                className={`flex items-center justify-center gap-2 rounded-xl border py-3 px-3 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)]/14 text-[var(--ink-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <Icon className="h-4 w-4 text-[var(--color-primary)]" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {method === "UPI" && (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
            <label className="block text-[11px] uppercase tracking-wider text-[var(--ink-secondary)] mb-1.5">
              UPI ID (GPay · PhonePe · Paytm · BHIM)
            </label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="yourname@okaxis"
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>
        )}

        {method === "CARD" && (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs text-[var(--ink-secondary)]">
            Hosted payment gateway iframe will mount here upon approved provider
            onboarding (tokenised recurring mandate — raw card numbers never
            touch AFTERDARK servers).
          </div>
        )}

        {method === "NETBANKING" && (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs text-[var(--ink-secondary)]">
            Supports HDFC, ICICI, SBI, Axis, and Kotak via RBI-compliant
            e-mandate gateway once sandbox keys are connected.
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-2 text-xs">
        <div className="flex justify-between text-[var(--ink-secondary)]">
          <span>{activeTier.name} Membership (Monthly)</span>
          <span className="tabular-nums text-[var(--ink-primary)]">
            {formatInr(activeTier.priceInr)}
          </span>
        </div>
        <div className="flex justify-between text-[var(--ink-secondary)]">
          <span>Estimated GST (18%)</span>
          <span className="tabular-nums text-[var(--ink-primary)]">
            {formatInr(gstEstimate)}
          </span>
        </div>
        <div className="border-t border-[var(--border-subtle)] pt-2 flex justify-between text-sm font-semibold text-[var(--ink-primary)]">
          <span>Total Due at Checkout</span>
          <span className="tabular-nums text-[var(--color-primary)]">
            {formatInr(totalInr)}/mo
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="inline-flex items-center gap-1.5 text-[11px] text-[var(--ink-secondary)]">
          <ShieldCheck className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
          UI Preview only — no real charge is processed in this milestone.
        </p>
        <Button
          variant="gold"
          size="lg"
          onClick={() => onUnlock(creator.username, activeTier)}
        >
          Preview Unlock · {formatInr(totalInr)}/mo
        </Button>
      </div>
    </div>
  );
}

export function SubscriptionModal() {
  const { subscriptionTarget, closeSubscriptionModal, unlockCreatorPreview } =
    useAfterdark();

  return (
    <ModalShell
      open={Boolean(subscriptionTarget)}
      onClose={closeSubscriptionModal}
      title="Membership Access"
      subtitle="Monthly recurring membership · Cancel anytime"
      maxWidth="max-w-2xl"
    >
      {subscriptionTarget && (
        <SubscriptionModalContent
          key={`${subscriptionTarget.creator.id}-${subscriptionTarget.initialTierId ?? "default"}`}
          creator={subscriptionTarget.creator}
          initialTierId={subscriptionTarget.initialTierId}
          onUnlock={unlockCreatorPreview}
        />
      )}
    </ModalShell>
  );
}
