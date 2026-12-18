"use client";

import React, { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BarChart3,
  CalendarClock,
  Check,
  IndianRupee,
  Megaphone,
  PenSquare,
  Sliders,
  Sparkles,
  UploadCloud,
  Users,
} from "lucide-react";
import {
  CREATORS,
  CREATOR_ANALYTICS_SERIES,
  FEED_POSTS,
  PLATFORM_COMMISSION_PERCENT,
  formatCompactNumber,
  formatInr,
} from "@/mocks/afterdark-data";
import type { AccessLevel, MediaKind } from "@/types/afterdark";
import { useAfterdark } from "@/context/AfterdarkContext";
import { Badge, Button, DevSampleBanner } from "@/components/ui/Primitives";

type StudioTab =
  | "ANALYTICS"
  | "COMPOSER"
  | "PROFILE_TIERS"
  | "PAYOUTS"
  | "FANS_PROMOS";

export default function CreatorStudioPage() {
  const { pushToast } = useAfterdark();
  const creator = CREATORS[0];

  const [tab, setTab] = useState<StudioTab>("ANALYTICS");
  const [postTitle, setPostTitle] = useState("");
  const [postCaption, setPostCaption] = useState("");
  const [mediaKind, setMediaKind] = useState<MediaKind>("IMAGE");
  const [accessLevel, setAccessLevel] = useState<AccessLevel>("PREMIUM");
  const [scheduleDate, setScheduleDate] = useState("2026-12-22T22:00");
  const [consentChecked, setConsentChecked] = useState(true);

  const [bioDraft, setBioDraft] = useState(creator.bio);
  const [tiers, setTiers] = useState(creator.tiers);
  const [payoutRequested, setPayoutRequested] = useState(false);
  const [promoCode, setPromoCode] = useState("ATELIER20");

  const grossMonthly = 846000;
  const commissionAmt = Math.round(
    (grossMonthly * PLATFORM_COMMISSION_PERCENT) / 100
  );
  const netBalance = grossMonthly - commissionAmt;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <div className="mb-2">
            <DevSampleBanner label="Creator Studio & Analytics UI" />
          </div>
          <h1 className="font-editorial text-4xl text-[var(--ink-primary)]">
            Creator Studio
          </h1>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            {creator.displayName} (@{creator.username}) · {creator.city} ·{" "}
            {PLATFORM_COMMISSION_PERCENT}% Platform Commission Tier
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar sm:flex-wrap pb-0.5">
          {(
            [
              { id: "ANALYTICS", label: "Analytics", icon: BarChart3 },
              { id: "COMPOSER", label: "Publish & Schedule", icon: PenSquare },
              { id: "PROFILE_TIERS", label: "Profile & Tiers", icon: Sliders },
              { id: "PAYOUTS", label: "Earnings & Payouts", icon: IndianRupee },
              { id: "FANS_PROMOS", label: "Fans & Promos", icon: Megaphone },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  tab === item.id
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {tab === "ANALYTICS" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
            {[
              { label: "Total Followers", value: formatCompactNumber(creator.followerCount), delta: "+8.4%" },
              { label: "Active Subscribers", value: formatCompactNumber(creator.subscriberCount), delta: "+14.2%" },
              { label: "Monthly Recurring", value: formatInr(grossMonthly), delta: "+24.0%" },
              { label: "Total Earnings (YTD)", value: formatInr(4820000), delta: "Net 85%" },
              { label: "Monthly Churn", value: "2.4%", delta: "-0.6%" },
              { label: "Conversion", value: "6.8%", delta: "+1.1%" },
            ].map((kpi) => (
              <div key={kpi.label} className="surface-card rounded-2xl p-4 space-y-1">
                <p className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  {kpi.label}
                </p>
                <p className="font-editorial text-2xl sm:text-3xl text-[var(--ink-primary)] tabular-nums">
                  {kpi.value}
                </p>
                <span className="inline-block text-[11px] text-[var(--color-primary)] font-medium">
                  {kpi.delta} vs last month
                </span>
              </div>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8 surface-card rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
                    Recurring Revenue Growth (₹ INR)
                  </h2>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    Last 6 months sample subscription trajectory
                  </p>
                </div>
                <Badge variant="gold">MRR Trajectory</Badge>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CREATOR_ANALYTICS_SERIES}>
                    <defs>
                      <linearGradient id="crimsonFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#A63D62" stopOpacity={0.28} />
                        <stop offset="100%" stopColor="#A63D62" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="month" stroke="#9E8F97" fontSize={11} />
                    <YAxis
                      stroke="#9E8F97"
                      fontSize={11}
                      tickFormatter={(v) => `₹${Math.round(Number(v) / 1000)}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#171119",
                        border: "1px solid rgba(223,185,199,0.2)",
                        borderRadius: "12px",
                        color: "#F5EFF2",
                        fontSize: "12px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="mrr"
                      stroke="#A63D62"
                      strokeWidth={2}
                      fill="url(#crimsonFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-4 surface-card rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[var(--color-primary)]" />
                  <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
                    AI Analytics Assistant
                  </h2>
                </div>
                <div className="space-y-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                    <p className="text-[var(--ink-primary)] font-semibold mb-1">
                      Top Conversion Driver
                    </p>
                    <p>
                      Editorial lookbooks published between 9:30 PM – 11:30 PM
                      IST convert 1.9× more Basic members into Premium (₹499/mo).
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                    <p className="text-[var(--ink-primary)] font-semibold mb-1">
                      Retention Opportunity
                    </p>
                    <p>
                      Live Salon attendees show 94% 60-day retention. Scheduling
                      2 Mumbai/Bengaluru previews next month could reduce churn
                      below 2%.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                variant="outline-gold"
                size="md"
                onClick={() =>
                  pushToast(
                    "AI Summary Refreshed",
                    "Powered by Vertex AI in Analytics Milestone."
                  )
                }
              >
                <Sparkles className="h-3.5 w-3.5" />
                Generate Fresh Brief
              </Button>
            </div>
          </div>

          <div className="surface-card rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[var(--border-subtle)]">
              <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
                Best-Performing Dispatches
              </h2>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              {FEED_POSTS.slice(0, 3).map((post) => (
                <div
                  key={post.id}
                  className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs"
                >
                  <div>
                    <p className="text-sm font-medium text-[var(--ink-primary)]">
                      {post.title}
                    </p>
                    <p className="text-[var(--ink-secondary)] mt-0.5">
                      {post.mediaKind} · {post.accessLevel} · {post.publishedAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-5 tabular-nums text-[var(--ink-secondary)]">
                    <span>
                      <strong className="text-[var(--ink-primary)]">{post.likes}</strong>{" "}
                      likes
                    </span>
                    <span>
                      <strong className="text-[var(--ink-primary)]">{post.saves}</strong>{" "}
                      saves
                    </span>
                    <Badge variant="gold">High Engagement</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "COMPOSER" && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-8 surface-card rounded-2xl p-5 space-y-4">
            <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
              Publish & Schedule Dispatch
            </h2>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {(["IMAGE", "VIDEO", "REEL", "AUDIO", "TEXT"] as const).map(
                (kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => setMediaKind(kind)}
                    className={`rounded-xl py-2.5 text-xs font-medium border cursor-pointer ${
                      mediaKind === kind
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                        : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]"
                    }`}
                  >
                    {kind}
                  </button>
                )
              )}
            </div>

            <div className="rounded-2xl border border-dashed border-[var(--color-primary)]/45 bg-[var(--bg-canvas)] p-7 text-center space-y-2">
              <UploadCloud className="h-6 w-6 text-[var(--color-primary)] mx-auto" />
              <p className="text-sm text-[var(--ink-primary)]">
                Drop {mediaKind.toLowerCase()} assets here
              </p>
              <p className="text-xs text-[var(--ink-secondary)]">
                Validated upload · Signed media URLs generated per access tier
              </p>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                placeholder="Editorial dispatch title…"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
              />
              <textarea
                rows={4}
                value={postCaption}
                onChange={(e) => setPostCaption(e.target.value)}
                placeholder="Write notes, lighting setup, or story behind this release…"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs text-[var(--ink-secondary)] mb-1.5">
                  Access Visibility
                </label>
                <select
                  value={accessLevel}
                  onChange={(e) => setAccessLevel(e.target.value as AccessLevel)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                >
                  <option value="PUBLIC">Public Discovery</option>
                  <option value="FOLLOWERS">Followers Only</option>
                  <option value="BASIC">Basic Subscribers (₹199+)</option>
                  <option value="PREMIUM">Premium Subscribers (₹499+)</option>
                  <option value="VIP">VIP Circle (₹999)</option>
                  <option value="COMMUNITY">Private Community Only</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-[var(--ink-secondary)] mb-1.5">
                  Schedule Publish (IST)
                </label>
                <div className="relative">
                  <CalendarClock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-primary)]" />
                  <input
                    type="datetime-local"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] pl-10 pr-3 py-2 text-xs text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[var(--ink-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-0.5 accent-[#C02E62]"
              />
              <span>
                I confirm all participants are verified adults (18+) with
                documented consent and this release complies with AFTERDARK
                non-explicit editorial policy.
              </span>
            </label>

            <div className="flex gap-3">
              <Button
                variant="gold"
                size="lg"
                disabled={!consentChecked}
                onClick={() =>
                  pushToast(
                    "Post Scheduled (UI Preview)",
                    `${mediaKind} · ${accessLevel} set for ${scheduleDate}`
                  )
                }
              >
                Schedule Dispatch
              </Button>
              <Button
                variant="surface"
                size="lg"
                onClick={() =>
                  pushToast("Draft Saved", "Stored locally in composer preview.")
                }
              >
                Save Draft
              </Button>
            </div>
          </div>

          <div className="lg:col-span-4 surface-card rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[var(--color-primary)]" />
              <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
                AI Creator Assistant
              </h2>
            </div>
            <p className="text-xs text-[var(--ink-secondary)]">
              Draft editorial titles, member teasers, and optimal Indian prime-time
              release slots.
            </p>
            <div className="space-y-2.5">
              {[
                {
                  title: "Ballard Estate After Hours: Tungsten & Silk",
                  caption:
                    "Captured at 02:30 IST on medium format. Unlock the full 24-frame monograph and textile sourcing notes inside Premium.",
                },
                {
                  title: "Winter Salon Preview — Mumbai Member Dispatch",
                  caption:
                    "First look at our limited monochrome eveningwear capsule before Friday's closed-door viewing.",
                },
              ].map((idea, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setPostTitle(idea.title);
                    setPostCaption(idea.caption);
                    pushToast("AI Caption Applied");
                  }}
                  className="w-full text-left rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 hover:border-[var(--color-primary)] transition-colors cursor-pointer space-y-1"
                >
                  <p className="text-xs font-semibold text-[var(--color-primary)]">
                    Use Idea {idx + 1}
                  </p>
                  <p className="text-xs text-[var(--ink-primary)] font-medium">
                    {idea.title}
                  </p>
                  <p className="text-[11px] text-[var(--ink-secondary)] line-clamp-2">
                    {idea.caption}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "PROFILE_TIERS" && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-5 surface-card rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
                Profile & AI Bio Assistant
              </h2>
              <Button
                variant="outline-gold"
                size="sm"
                onClick={() => {
                  setBioDraft(
                    "Couture creative director & stylist curating nocturnal editorial monographs, private Mumbai styling salons, and textile sourcing archives."
                  );
                  pushToast("AI Profile Assistant Updated Bio");
                }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Polish Bio
              </Button>
            </div>
            <textarea
              rows={5}
              value={bioDraft}
              onChange={(e) => setBioDraft(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-sm text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
            />
            <Button
              variant="gold"
              size="md"
              onClick={() => pushToast("Profile Preview Saved")}
            >
              Save Profile Changes
            </Button>
          </div>

          <div className="lg:col-span-7 surface-card rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
                Configurable Membership Tiers
              </h2>
              <span className="text-xs text-[var(--ink-secondary)]">
                Platform limits: ₹99 – ₹9,999/mo
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {tiers.map((tier, idx) => (
                <div
                  key={tier.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-3"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
                    {tier.name}
                  </p>
                  <div>
                    <label className="text-[11px] text-[var(--ink-secondary)]">
                      Price (₹ INR)
                    </label>
                    <input
                      type="number"
                      min={99}
                      max={9999}
                      value={tier.priceInr}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 99;
                        setTiers((prev) =>
                          prev.map((t, i) =>
                            i === idx ? { ...t, priceInr: val } : t
                          )
                        );
                      }}
                      className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-sm text-[var(--ink-primary)] tabular-nums focus:border-[var(--color-primary)] focus:outline-none"
                    />
                  </div>
                  <p className="text-[11px] text-[var(--ink-muted)] tabular-nums">
                    {tier.subscriberCount} active members
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "PAYOUTS" && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7 surface-card rounded-2xl p-5 space-y-4">
            <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
              Creator Earnings Ledger (December Cycle)
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between rounded-xl bg-[var(--bg-canvas)] p-4 border border-[var(--border-subtle)]">
                <span className="text-[var(--ink-secondary)]">
                  Gross Subscription Volume
                </span>
                <span className="text-[var(--ink-primary)] font-medium tabular-nums">
                  {formatInr(grossMonthly)}
                </span>
              </div>
              <div className="flex justify-between rounded-xl bg-[var(--bg-canvas)] p-4 border border-[var(--border-subtle)]">
                <span className="text-[var(--ink-secondary)]">
                  Platform Commission ({PLATFORM_COMMISSION_PERCENT}%)
                </span>
                <span className="text-[var(--color-primary)] tabular-nums">
                  -{formatInr(commissionAmt)}
                </span>
              </div>
              <div className="flex justify-between rounded-xl bg-[var(--color-primary)]/12 p-4 border border-[var(--color-primary)]/40">
                <span className="text-[var(--ink-primary)] font-semibold">
                  Net Available for Payout
                </span>
                <span className="font-editorial text-2xl text-[var(--color-primary)] tabular-nums">
                  {formatInr(netBalance)}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 surface-card rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <Badge variant="emerald">Bank IFSC Verified</Badge>
              <h3 className="font-editorial text-2xl text-[var(--ink-primary)]">
                Payout Destination
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                HDFC Bank Ltd · A/C •••• 7842 · Bandra West Branch (Reconciled
                by Finance Ops)
              </p>
            </div>
            <Button
              variant={payoutRequested ? "outline-gold" : "gold"}
              size="lg"
              disabled={payoutRequested}
              onClick={() => {
                setPayoutRequested(true);
                pushToast(
                  "Payout Request Queued (UI Preview)",
                  `${formatInr(netBalance)} submitted for Finance review.`
                );
              }}
            >
              {payoutRequested ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Payout Request Submitted</span>
                </>
              ) : (
                <span>Request Payout · {formatInr(netBalance)}</span>
              )}
            </Button>
          </div>
        </div>
      )}

      {tab === "FANS_PROMOS" && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7 surface-card rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[var(--color-primary)]" />
              <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
                Top Subscribers
              </h2>
            </div>
            <div className="divide-y divide-[var(--border-subtle)] text-xs">
              {[
                { name: "Devon Kapoor", tier: "VIP · ₹999", months: "11 mo" },
                { name: "Meera Krishnan", tier: "Premium · ₹499", months: "8 mo" },
                { name: "Rohan Varma", tier: "Premium · ₹499", months: "6 mo" },
              ].map((fan) => (
                <div
                  key={fan.name}
                  className="py-3.5 flex items-center justify-between"
                >
                  <span className="text-[var(--ink-primary)] font-medium">
                    {fan.name}
                  </span>
                  <div className="flex items-center gap-3">
                    <Badge variant="gold">{fan.tier}</Badge>
                    <span className="text-[var(--ink-muted)]">{fan.months}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 surface-card rounded-2xl p-5 space-y-4">
            <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
              Promotional Campaign
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              Offer first-month incentives to convert followers during launches.
            </p>
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--ink-primary)] tracking-widest focus:border-[var(--color-primary)] focus:outline-none"
            />
            <Button
              variant="gold"
              className="w-full"
              onClick={() =>
                pushToast("Campaign Preview Active", `Code ${promoCode} · 20% off first month`)
              }
            >
              Launch Campaign
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
