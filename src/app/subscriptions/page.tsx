"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Bookmark,
  CreditCard,
  Download,
  RefreshCw,
} from "lucide-react";
import {
  ACTIVE_SUBSCRIPTIONS,
  CREATORS,
  FEED_POSTS,
  formatInr,
} from "@/mocks/afterdark-data";
import { useAfterdark } from "@/context/AfterdarkContext";
import {
  Avatar,
  Badge,
  Button,
  ModalShell,
} from "@/components/ui/Primitives";
import { EditorialMedia } from "@/components/ui/EditorialMedia";

export default function SubscriptionsPage() {
  const { viewMode, savedPostIds, openSubscriptionModal, pushToast } =
    useAfterdark();
  const isMobileView = viewMode === "mobile";
  const [subscriptions, setSubscriptions] = useState(ACTIVE_SUBSCRIPTIONS);
  const [cancelTargetId, setCancelTargetId] = useState<string | null>(null);

  const savedPosts = FEED_POSTS.filter((p) => savedPostIds.includes(p.id));
  const pastDue = subscriptions.filter((s) => s.status === "PAST_DUE");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <h1 className="text-base font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
            Subscriptions
          </h1>
          <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
            Active renewals, upgrades, failed-mandate retries, and payment history
          </p>
        </div>

        <div className="flex gap-2">
          <Link href="/billing">
            <Button variant="surface" size="sm">
              Add Card / Wallet
            </Button>
          </Link>
          <Link href="/discover">
            <Button variant="gold" size="sm">
              Discover More
            </Button>
          </Link>
        </div>
      </div>

      {pastDue.map((item) => (
        <div
          key={`alert-${item.id}`}
          className="rounded-2xl border border-[var(--color-primary)]/45 bg-[var(--color-primary)]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-[var(--ink-primary)]">
                Payment Mandate Failed · {item.creatorName} ({item.tierName})
              </p>
              <p className="text-xs text-[var(--ink-secondary)]">
                Update your {item.paymentMethodLabel} mandate within 48 hours to
                retain VIP archive access.
              </p>
            </div>
          </div>
          <Button
            variant="gold"
            size="sm"
            onClick={() => {
              setSubscriptions((prev) =>
                prev.map((s) =>
                  s.id === item.id
                    ? { ...s, status: "ACTIVE", renewalDate: "19 Jan 2027" }
                    : s
                )
              );
              pushToast(
                "Retry UI Completed",
                `${item.creatorName} status set to Active in preview.`
              );
            }}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry Payment
          </Button>
        </div>
      ))}

      <section
        className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "md:grid-cols-2"}`}
      >
        {subscriptions.map((sub) => {
          const creator = CREATORS.find(
            (c) => c.username === sub.creatorUsername
          );
          return (
            <div
              key={sub.id}
              className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar
                      name={sub.creatorName}
                      artVariant={sub.creatorArt}
                      imageUrl={sub.creatorAvatarUrl}
                      verified
                    />
                    <div>
                      <Link
                        href={`/creator/${sub.creatorUsername}`}
                        className="font-editorial text-xl text-[var(--ink-primary)] hover:text-[var(--color-primary)]"
                      >
                        {sub.creatorName}
                      </Link>
                      <p className="text-xs text-[var(--ink-secondary)]">
                        {sub.creatorCategory}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={
                      sub.status === "ACTIVE"
                        ? "emerald"
                        : sub.status === "EXPIRING"
                        ? "amber"
                        : sub.status === "PAST_DUE"
                        ? "danger"
                        : "neutral"
                    }
                  >
                    {sub.status.replace("_", " ")}
                  </Badge>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[var(--ink-secondary)]">Current Tier</span>
                    <span className="text-[var(--color-primary)] font-semibold">
                      {sub.tierName} · {formatInr(sub.priceInr)}/mo
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--ink-secondary)]">Next Cycle</span>
                    <span className="text-[var(--ink-primary)]">
                      {sub.renewalDate}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--ink-secondary)]">Method</span>
                    <span className="text-[var(--ink-primary)]">
                      {sub.paymentMethodLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                {creator && (
                  <Button
                    variant="surface"
                    size="sm"
                    className="flex-1"
                    onClick={() => openSubscriptionModal(creator)}
                  >
                    Upgrade / Switch
                  </Button>
                )}
                {sub.status !== "CANCELLED" && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCancelTargetId(sub.id)}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </section>

      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Bookmark className="h-4 w-4 text-[var(--color-primary)]" />
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
            Saved Vault ({savedPosts.length})
          </h2>
        </div>

        <div
          className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "sm:grid-cols-2"}`}
        >
          {savedPosts.map((post) => (
            <Link
              key={post.id}
              href="/feed"
              className="surface-card surface-card-hover rounded-2xl overflow-hidden block"
            >
              <EditorialMedia
                variant={post.artVariant}
                imageUrl={post.imageUrl}
                alt={post.title}
                className="h-32"
                sublabel={post.creatorName}
              />
              <div className="p-3.5">
                <p className="font-editorial text-lg text-[var(--ink-primary)] line-clamp-1">
                  {post.title}
                </p>
                <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                  @{post.creatorUsername} · {post.mediaKind}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="surface-card rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-[var(--color-primary)]" />
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
              Payment History
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              pushToast("Statement Export", "PDF invoice download ready in Phase 2.")
            }
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[var(--bg-canvas)] text-[var(--ink-muted)] uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Creator & Tier</th>
                <th className="px-5 py-3">Method</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {[
                {
                  date: "14 Dec 2026",
                  item: "Aanya Deshmukh · Premium",
                  method: "UPI AutoPay",
                  amount: 499,
                  status: "Settled",
                },
                {
                  date: "28 Nov 2026",
                  item: "Zoya Nair · Basic",
                  method: "Visa •••• 4821",
                  amount: 199,
                  status: "Settled",
                },
                {
                  date: "18 Dec 2026",
                  item: "Kabir Malhotra · VIP",
                  method: "HDFC NetBanking",
                  amount: 999,
                  status: "Retry Needed",
                },
              ].map((row, idx) => (
                <tr key={idx}>
                  <td className="px-5 py-3.5 text-[var(--ink-secondary)]">
                    {row.date}
                  </td>
                  <td className="px-5 py-3.5 text-[var(--ink-primary)] font-medium">
                    {row.item}
                  </td>
                  <td className="px-5 py-3.5 text-[var(--ink-secondary)]">
                    {row.method}
                  </td>
                  <td className="px-5 py-3.5 text-[var(--ink-primary)] tabular-nums">
                    {formatInr(row.amount)}
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge
                      variant={row.status === "Settled" ? "emerald" : "danger"}
                    >
                      {row.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ModalShell
        open={Boolean(cancelTargetId)}
        onClose={() => setCancelTargetId(null)}
        title="Cancel Membership?"
        subtitle="Access continues until the end of the current billing period"
        maxWidth="max-w-md"
      >
        <div className="space-y-4 text-xs text-[var(--ink-secondary)]">
          <p>
            Cancelling stops automatic renewal. You can re-subscribe or switch
            to a lower tier at any time.
          </p>
          <div className="flex gap-3">
            <Button
              variant="danger"
              className="flex-1"
              onClick={() => {
                setSubscriptions((prev) =>
                  prev.map((s) =>
                    s.id === cancelTargetId
                      ? { ...s, status: "CANCELLED" }
                      : s
                  )
                );
                setCancelTargetId(null);
                pushToast("Membership Cancelled (UI Preview)");
              }}
            >
              Confirm Cancellation
            </Button>
            <Button variant="surface" onClick={() => setCancelTargetId(null)}>
              Keep Tier
            </Button>
          </div>
        </div>
      </ModalShell>
    </div>
  );
}
