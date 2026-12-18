"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CreditCard,
  Lock,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { LAUNCH_CITIES, formatInr } from "@/mocks/afterdark-data";
import { useAfterdark } from "@/context/AfterdarkContext";
import { Badge, Button } from "@/components/ui/Primitives";

export default function BillingPage() {
  const { viewMode, pushToast } = useAfterdark();
  const isMobileView = viewMode === "mobile";
  const [city, setCity] = useState("Chennai");
  const [stateName, setStateName] = useState("Tamil Nadu");
  const [method, setMethod] = useState<"UPI" | "CARD" | "NETBANKING">("UPI");
  const [walletRebill, setWalletRebill] = useState(true);
  const [walletCredits, setWalletCredits] = useState(0);

  return (
    <div
      className={
        isMobileView
          ? "flex flex-col gap-5"
          : "grid gap-6 lg:grid-cols-12 items-start"
      }
    >
      {/* Center Billing Form */}
      <div
        className={`surface-card rounded-2xl overflow-hidden ${
          !isMobileView ? "lg:col-span-8" : ""
        }`}
      >
        <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/subscriptions"
              className="p-1 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <h1 className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--ink-primary)]">
              Add Card & Payment Method
            </h1>
          </div>
          <Badge variant="gold">PCI-DSS Architecture</Badge>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              Billing Details
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              Never stores raw card details. Tokenised mandates connect only to
              approved Indian/global payment providers.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] text-[var(--ink-muted)] mb-1">
                  Country
                </label>
                <input
                  type="text"
                  readOnly
                  value="India (₹ INR)"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)]"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[var(--ink-muted)] mb-1">
                  State / Province
                </label>
                <input
                  type="text"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[var(--ink-muted)] mb-1">
                  City
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                >
                  {LAUNCH_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-[var(--ink-muted)] mb-1">
                  PIN / Postal Code
                </label>
                <input
                  type="text"
                  defaultValue="600018"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-[var(--border-subtle)] pt-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                Payment Mandate
              </p>
              <span className="inline-flex items-center gap-1 text-[11px] text-[var(--ink-muted)]">
                <Lock className="h-3 w-3 text-[var(--color-primary)]" />
                Hosted Gateway Sandbox
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: "UPI" as const, label: "UPI AutoPay", icon: Smartphone },
                { id: "CARD" as const, label: "Cards", icon: CreditCard },
                { id: "NETBANKING" as const, label: "NetBanking", icon: Building2 },
              ].map((m) => {
                const Icon = m.icon;
                const active = method === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-xs font-medium cursor-pointer ${
                      active
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)]/14 text-[var(--ink-primary)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]"
                    }`}
                  >
                    <Icon className="h-4 w-4 text-[var(--color-primary)]" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            {method === "UPI" ? (
              <input
                type="text"
                defaultValue="member@okaxis"
                aria-label="UPI ID"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
              />
            ) : (
              <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)] p-4 text-xs text-[var(--ink-secondary)]">
                Tokenised {method === "CARD" ? "Card" : "NetBanking"} mandate
                container mounts from approved payment provider SDK (no raw card
                input stored in application state).
              </div>
            )}

            <div className="flex justify-end pt-2">
              <Button
                variant="gold"
                onClick={() =>
                  pushToast(
                    "Payment Method Preview Saved",
                    `${method} billing profile staged for gateway connection.`
                  )
                }
              >
                Verify & Save Method
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Wallet & Transactions Column */}
      <div className={`${!isMobileView ? "lg:col-span-4" : ""} space-y-4`}>
        <div className="surface-card rounded-2xl p-5 space-y-4">
          <div>
            <p className="font-editorial text-4xl text-[var(--ink-primary)] tabular-nums">
              {formatInr(walletCredits)}
            </p>
            <p className="text-xs text-[var(--ink-secondary)]">Wallet credits</p>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-4 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Add Funds to Your Wallet
            </p>
            <Button
              variant="gold"
              className="w-full uppercase text-xs tracking-wider"
              onClick={() => {
                setWalletCredits((c) => c + 500);
                pushToast("Sandbox Credits Added (+₹500)", "UI preview only.");
              }}
            >
              Add ₹500 Preview Credit
            </Button>
            <label className="flex items-center justify-between text-xs text-[var(--ink-secondary)] cursor-pointer pt-1">
              <span>Make wallet primary method for rebills</span>
              <input
                type="checkbox"
                checked={walletRebill}
                onChange={(e) => setWalletRebill(e.target.checked)}
                className="accent-[#C02E62]"
              />
            </label>
          </div>
        </div>

        <div className="surface-card rounded-2xl p-5 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Latest Transactions
          </p>
          <div className="py-8 text-center space-y-2">
            <ShoppingBag className="h-6 w-6 mx-auto text-[var(--ink-muted)]" />
            <p className="text-xs text-[var(--ink-muted)]">
              No live gateway charges yet.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
