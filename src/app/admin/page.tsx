"use client";

import React, { useState } from "react";
import Link from "next/link";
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
  AlertOctagon,
  ArrowLeft,
  BadgeCheck,
  Bell,
  CreditCard,
  FileText,
  Flag,
  LayoutDashboard,
  RefreshCcw,
  ScrollText,
  Settings,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import {
  ADMIN_REVENUE_SERIES,
  AUDIT_LOGS,
  COMMUNITY_SPACES,
  CREATORS,
  MODERATION_QUEUE,
  PLATFORM_COMMISSION_PERCENT,
  formatInr,
} from "@/mocks/afterdark-data";
import type { AuditLogEntry, ModerationQueueItem } from "@/types/afterdark";
import { useAfterdark } from "@/context/AfterdarkContext";
import {
  Badge,
  Button,
  DevSampleBanner,
  cn,
} from "@/components/ui/Primitives";

type AdminSection =
  | "Overview"
  | "Users"
  | "Creators"
  | "Verification"
  | "Content Moderation"
  | "Subscriptions"
  | "Payments"
  | "Payouts"
  | "Refunds"
  | "Reports"
  | "Communities"
  | "Notifications"
  | "Platform Settings"
  | "Audit Logs";

const ADMIN_NAV: { id: AdminSection; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "Overview", icon: LayoutDashboard },
  { id: "Users", icon: Users },
  { id: "Creators", icon: UserCheck },
  { id: "Verification", icon: BadgeCheck },
  { id: "Content Moderation", icon: AlertOctagon },
  { id: "Subscriptions", icon: CreditCard },
  { id: "Payments", icon: Wallet },
  { id: "Payouts", icon: RefreshCcw },
  { id: "Refunds", icon: FileText },
  { id: "Reports", icon: Flag },
  { id: "Communities", icon: Users },
  { id: "Notifications", icon: Bell },
  { id: "Platform Settings", icon: Settings },
  { id: "Audit Logs", icon: ScrollText },
];

export default function AdminControlPanelPage() {
  const { role, pushToast } = useAfterdark();
  const [section, setSection] = useState<AdminSection>("Overview");
  const [queue, setQueue] = useState<ModerationQueueItem[]>(MODERATION_QUEUE);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(AUDIT_LOGS);
  const [commissionPct, setCommissionPct] = useState(PLATFORM_COMMISSION_PERCENT);

  const handleQueueDecision = (
    item: ModerationQueueItem,
    decision: "APPROVED" | "REJECTED" | "ESCALATED"
  ) => {
    setQueue((prev) =>
      prev.map((q) => (q.id === item.id ? { ...q, status: decision } : q))
    );
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        actor: "admin.console@afterdark.in",
        role,
        action: `QUEUE_${decision}`,
        target: `${item.type} · ${item.handle}`,
        timestamp: "Just now",
        ipMask: "103.21.•••.14",
      },
      ...prev,
    ]);
    pushToast(`${item.handle} marked ${decision}`, "Logged to Admin Audit Trail");
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white flex flex-col lg:flex-row">
      {/* Separate Admin Sidebar */}
      <aside className="lg:w-72 border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#0B0B0B] p-5 flex flex-col justify-between gap-6">
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-editorial text-2xl tracking-[0.14em] text-white">
                AFTERDARK
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#C6A66B]">
                Control & Trust Panel
              </p>
            </div>
            <Link
              href="/discover"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-[#969696] hover:text-white"
            >
              <ArrowLeft className="h-3 w-3" />
              App
            </Link>
          </div>

          <div className="rounded-xl border border-[#C6A66B]/30 bg-[#C6A66B]/10 p-3 flex items-center justify-between">
            <span className="text-[11px] text-white/85">Active RBAC Role</span>
            <Badge variant="gold">{role}</Badge>
          </div>

          <nav
            aria-label="Admin Navigation"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1"
          >
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-2 text-xs transition-colors cursor-pointer text-left",
                    active
                      ? "bg-[#C6A66B] text-[#080808] font-semibold"
                      : "text-[#969696] hover:text-white hover:bg-white/[0.04]"
                  )}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{item.id}</span>
                  </span>
                  {(item.id === "Verification" ||
                    item.id === "Content Moderation") && (
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[10px]",
                        active
                          ? "bg-[#080808]/20 text-[#080808]"
                          : "bg-white/10 text-white"
                      )}
                    >
                      {
                        queue.filter(
                          (q) => q.status === "PENDING" || q.status === "ESCALATED"
                        ).length
                      }
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <p className="text-[11px] text-[#969696] hidden lg:block">
          All administrative actions are permission-checked and written to an
          immutable audit log.
        </p>
      </aside>

      {/* Main Admin Workspace */}
      <main className="flex-1 p-5 sm:p-8 space-y-7 max-w-[1360px] w-full">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <DevSampleBanner label="Separate Admin Panel UI" />
            <h1 className="mt-2 font-editorial text-3xl sm:text-4xl text-white">
              {section}
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#969696]">
            <ShieldCheck className="h-4 w-4 text-[#C6A66B]" />
            <span>Global Commission: {commissionPct}%</span>
          </div>
        </div>

        {section === "Overview" && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Total Registered Users", value: "1,48,290", note: "18+ verified" },
                { label: "Verified Creators", value: "1,842", note: "KYC complete" },
                { label: "Gross Transaction Vol.", value: formatInr(12450000), note: "Dec cycle" },
                { label: "Platform Revenue (15%)", value: formatInr(1867500), note: "Net fee" },
              ].map((stat) => (
                <div key={stat.label} className="surface-card rounded-2xl p-5 space-y-1">
                  <p className="text-[11px] uppercase tracking-wider text-[#969696]">
                    {stat.label}
                  </p>
                  <p className="font-editorial text-3xl text-white tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#C6A66B]">{stat.note}</p>
                </div>
              ))}
            </div>

            <div className="surface-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl text-white">
                  GTV vs Platform Revenue (₹ INR)
                </h2>
                <Badge variant="gold">6-Month Overview</Badge>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={ADMIN_REVENUE_SERIES}>
                    <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="month" stroke="#969696" fontSize={11} />
                    <YAxis
                      stroke="#969696"
                      fontSize={11}
                      tickFormatter={(v) => `₹${Math.round(Number(v) / 100000)}L`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#141414",
                        border: "1px solid rgba(198,166,107,0.35)",
                        borderRadius: "12px",
                        color: "#FFFFFF",
                        fontSize: "12px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="gtv"
                      stroke="#969696"
                      fill="rgba(255,255,255,0.06)"
                    />
                    <Area
                      type="monotone"
                      dataKey="platformRev"
                      stroke="#C6A66B"
                      fill="rgba(198,166,107,0.25)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {(section === "Verification" ||
          section === "Content Moderation" ||
          section === "Reports" ||
          section === "Payouts" ||
          section === "Refunds") && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-[#969696]">
              <Sparkles className="h-4 w-4 text-[#C6A66B]" />
              <span>
                AI Moderation Assistant surfaces risk summaries — final
                decisions always require human review.
              </span>
            </div>

            <div className="space-y-3">
              {queue.map((item) => (
                <div
                  key={item.id}
                  className="surface-card rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant={
                          item.severity === "HIGH"
                            ? "danger"
                            : item.severity === "MEDIUM"
                            ? "amber"
                            : "neutral"
                        }
                      >
                        {item.severity} · {item.type.replace("_", " ")}
                      </Badge>
                      <Badge
                        variant={
                          item.status === "APPROVED"
                            ? "emerald"
                            : item.status === "REJECTED"
                            ? "danger"
                            : "gold"
                        }
                      >
                        {item.status}
                      </Badge>
                      <span className="text-xs text-[#969696]">
                        {item.submittedAt} · {item.city}
                      </span>
                    </div>
                    <h3 className="text-base font-medium text-white">
                      {item.subject} ({item.handle})
                    </h3>
                    <p className="text-xs text-[#969696]">
                      <strong className="text-[#C6A66B]">AI Summary:</strong>{" "}
                      {item.aiFlagSummary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="gold"
                      size="sm"
                      onClick={() => handleQueueDecision(item, "APPROVED")}
                    >
                      Approve
                    </Button>
                    <Button
                      variant="surface"
                      size="sm"
                      onClick={() => handleQueueDecision(item, "ESCALATED")}
                    >
                      Escalate
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleQueueDecision(item, "REJECTED")}
                    >
                      Reject / Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === "Platform Settings" && (
          <div className="surface-card rounded-3xl p-6 max-w-2xl space-y-6">
            <h2 className="font-editorial text-2xl text-white">
              Commission & Compliance Configuration
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[#969696]">Global Platform Commission</span>
                <span className="text-[#C6A66B] font-semibold tabular-nums">
                  {commissionPct}%
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                value={commissionPct}
                onChange={(e) => setCommissionPct(Number(e.target.value))}
                className="w-full accent-[#C6A66B]"
              />
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0B] p-4 space-y-2 text-xs text-[#969696]">
              <p className="text-white font-medium">
                Active Policy Guardrails
              </p>
              <p>• 18+ age verification enforced prior to discovery & checkout</p>
              <p>• Explicit content sales disabled pending legal & gateway approval</p>
              <p>• Creator KYC mandatory prior to payout release</p>
            </div>

            <Button
              variant="gold"
              onClick={() => {
                setAuditLogs((prev) => [
                  {
                    id: `log-${Date.now()}`,
                    actor: "admin.console@afterdark.in",
                    role,
                    action: "UPDATED_PLATFORM_COMMISSION",
                    target: `Global Commission: ${commissionPct}%`,
                    timestamp: "Just now",
                    ipMask: "103.21.•••.14",
                  },
                  ...prev,
                ]);
                pushToast(
                  "Platform Settings Updated",
                  `Commission set to ${commissionPct}% (logged to audit trail)`
                );
              }}
            >
              Save & Log Configuration
            </Button>
          </div>
        )}

        {section === "Audit Logs" && (
          <div className="surface-card rounded-3xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0B0B0B] text-[#969696] uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Actor</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5">Action</th>
                  <th className="px-5 py-3.5">Target</th>
                  <th className="px-5 py-3.5">Timestamp & IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {auditLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="px-5 py-4 text-white">{log.actor}</td>
                    <td className="px-5 py-4">
                      <Badge variant="gold">{log.role}</Badge>
                    </td>
                    <td className="px-5 py-4 text-[#C6A66B] font-mono">
                      {log.action}
                    </td>
                    <td className="px-5 py-4 text-white/85">{log.target}</td>
                    <td className="px-5 py-4 text-[#969696]">
                      {log.timestamp} · {log.ipMask}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {(section === "Users" ||
          section === "Creators" ||
          section === "Subscriptions" ||
          section === "Payments" ||
          section === "Communities" ||
          section === "Notifications") && (
          <div className="surface-card rounded-3xl p-6 space-y-4">
            <h2 className="font-editorial text-2xl text-white">
              {section} Directory & Controls
            </h2>
            <div className="divide-y divide-white/[0.06] text-xs">
              {section === "Communities"
                ? COMMUNITY_SPACES.map((space) => (
                    <div
                      key={space.id}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-white">
                          {space.name}
                        </p>
                        <p className="text-[#969696]">
                          @{space.creatorUsername} · {space.memberCount} members
                        </p>
                      </div>
                      <Badge variant="emerald">Active & Moderated</Badge>
                    </div>
                  ))
                : CREATORS.map((cr) => (
                    <div
                      key={cr.id}
                      className="py-3.5 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-white">
                          {cr.displayName} (@{cr.username})
                        </p>
                        <p className="text-[#969696]">
                          {cr.city} · {cr.category} · {cr.subscriberCount}{" "}
                          subscribers
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="emerald">{cr.kycStatus}</Badge>
                        <Button
                          variant="surface"
                          size="sm"
                          onClick={() =>
                            pushToast(
                              `Inspected ${cr.displayName}`,
                              `${section} ledger opened in preview`
                            )
                          }
                        >
                          Inspect
                        </Button>
                      </div>
                    </div>
                  ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
