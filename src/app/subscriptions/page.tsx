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
  DevSampleBanner,
  ModalShell,
} from "@/components/ui/Primitives";
import { EditorialMedia } from "@/components/ui/EditorialMedia";

export default function SubscriptionsPage() {
  const { savedPostIds, openSubscriptionModal, pushToast } = useAfterdark();
  const [subscriptions, setSubscriptions] = useState(ACTIVE_SUBSCRIPTIONS);
  const [cancelTargetId, setCancelTargetId] = useState<string | null>(null);

  const savedPosts = FEED_POSTS.filter((p) => savedPostIds.includes(p.id));
  const pastDue = subscriptions.filter((s) => s.status === "PAST_DUE");

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="mb-2">
            <DevSampleBanner label="Subscription Engine & Saved Vault UI" />
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl text-white">
            Your Memberships
          </h1>
          <p className="mt-1 text-sm text-[#969696]">
            Manage renewals, upgrade or downgrade tiers, retry failed mandates,
            and browse saved dispatches.
          </p>
        </div>

        <Link href="/discover">
          <Button variant="outline-gold" size="md">
            Discover More Creators
          </Button>
        </Link>
      </div>

      {/* Failed Payment Retry Alert */}
      {pastDue.map((item) => (
        <div
          key={`alert-${item.id}`}
          className="rounded-2xl border border-[#C25450]/45 bg-[#C25450]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-[#FF8C87] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-white">
                Payment Mandate Failed · {item.creatorName} ({item.tierName})
              </p>
              <p className="text-xs text-[#969696]">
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
                `${item.creatorName} subscription status set to Active in preview.`
              );
            }}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry Payment
          </Button>
        </div>
      ))}

      {/* Subscriptions Grid */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {subscriptions.map((sub) => {
          const creator = CREATORS.find(
            (c) => c.username === sub.creatorUsername
          );
          return (
            <div
              key={sub.id}
              className="surface-card rounded-3xl p-5 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar
                      name={sub.creatorName}
                      artVariant={sub.creatorArt}
                      verified
                    />
                    <div>
                      <Link
                        href={`/creator/${sub.creatorUsername}`}
                        className="font-editorial text-xl text-white hover:text-[#C6A66B]"
                      >
                        {sub.creatorName}
                      </Link>
                      <p className="text-xs text-[#969696]">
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

                <div className="rounded-2xl border border-white/[0.06] bg-[#0B0B0B] p-3.5 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#969696]">Current Tier</span>
                    <span className="text-[#C6A66B] font-semibold">
                      {sub.tierName} · {formatInr(sub.priceInr)}/mo
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#969696]">Next Cycle</span>
                    <span className="text-white">{sub.renewalDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#969696]">Method</span>
                    <span className="text-white/80">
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

      {/* Saved Content Vault */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Bookmark className="h-4 w-4 text-[#C6A66B]" />
          <h2 className="font-editorial text-2xl text-white">
            Saved Vault ({savedPosts.length})
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {savedPosts.map((post) => (
            <Link
              key={post.id}
              href="/feed"
              className="surface-card surface-card-hover rounded-2xl overflow-hidden block"
            >
              <EditorialMedia
                variant={post.artVariant}
                className="h-36"
                sublabel={post.creatorName}
              />
              <div className="p-4">
                <p className="font-editorial text-lg text-white line-clamp-1">
                  {post.title}
                </p>
                <p className="text-xs text-[#969696] mt-0.5">
                  @{post.creatorUsername} · {post.mediaKind}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Payment History Table */}
      <section className="surface-card rounded-3xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-[#C6A66B]" />
            <h2 className="font-editorial text-2xl text-white">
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
            <thead className="bg-[#0B0B0B] text-[#969696] uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3.5">Date</th>
                <th className="px-6 py-3.5">Creator & Tier</th>
                <th className="px-6 py-3.5">Method</th>
                <th className="px-6 py-3.5">Amount</th>
                <th className="px-6 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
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
                <tr key={idx} className="hover:bg-white/[0.02]">
                  <td className="px-6 py-4 text-[#969696]">{row.date}</td>
                  <td className="px-6 py-4 text-white font-medium">
                    {row.item}
                  </td>
                  <td className="px-6 py-4 text-[#969696]">{row.method}</td>
                  <td className="px-6 py-4 text-white tabular-nums">
                    {formatInr(row.amount)}
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        row.status === "Settled" ? "emerald" : "danger"
                      }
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

      {/* Cancel Confirmation Modal */}
      <ModalShell
        open={Boolean(cancelTargetId)}
        onClose={() => setCancelTargetId(null)}
        title="Cancel Membership?"
        subtitle="You will keep access until the end of the current billing period"
        maxWidth="max-w-md"
      >
        <div className="space-y-4 text-xs text-[#969696]">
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
