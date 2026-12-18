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
  Menu,
  Moon,
  RefreshCcw,
  ScrollText,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCheck,
  Users,
  Wallet,
  X,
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

const ADMIN_NAV: {
  id: AdminSection;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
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
  const { theme, toggleTheme, role, pushToast } = useAfterdark();
  const [section, setSection] = useState<AdminSection>("Overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] flex flex-col lg:flex-row">
      {/* Mobile Sticky Admin Bar */}
      <header className="lg:hidden sticky top-0 z-30 glass-panel border-b border-[var(--border-subtle)] border-t-0 border-x-0 px-3.5 py-2.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              aria-label="Open admin navigation"
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-primary)] cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <p className="font-editorial text-lg leading-none text-[var(--ink-primary)] truncate">
                AFTERDARK Admin
              </p>
              <p className="text-[10px] uppercase tracking-wider text-[var(--color-primary)]">
                {role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-secondary)] cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>
            <Link
              href="/feed"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-2.5 py-1.5 text-[11px] text-[var(--ink-secondary)]"
            >
              <ArrowLeft className="h-3 w-3" />
              App
            </Link>
          </div>
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {ADMIN_NAV.map((item) => (
            <button
              key={`mob-${item.id}`}
              type="button"
              onClick={() => setSection(item.id)}
              className={cn(
                "rounded-full px-3 py-1.5 text-[11px] whitespace-nowrap shrink-0 border cursor-pointer",
                section === item.id
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white font-semibold"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-secondary)]"
              )}
            >
              {item.id}
            </button>
          ))}
        </div>
      </header>

      {/* Mobile Slide-over Admin Drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-[#100B12]/70 backdrop-blur-sm flex"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] h-full bg-[var(--bg-rail)] border-r border-[var(--border-strong)] p-4 overflow-y-auto space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-editorial text-xl text-[var(--ink-primary)]">
                Admin Sections
              </span>
              <button
                type="button"
                aria-label="Close admin drawer"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-full text-[var(--ink-secondary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-1">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={`drw-${item.id}`}
                    type="button"
                    onClick={() => {
                      setSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs cursor-pointer text-left",
                      active
                        ? "bg-[var(--color-primary)] text-white font-semibold"
                        : "text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)]"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.id}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <aside className="hidden lg:flex lg:w-72 border-r border-[var(--border-subtle)] bg-[var(--bg-rail)] p-5 flex-col justify-between gap-6">
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-editorial text-2xl tracking-[0.14em] text-[var(--ink-primary)]">
                AFTERDARK
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-primary)]">
                Control & Trust Panel
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-secondary)] cursor-pointer"
              >
                {theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
              </button>
              <Link
                href="/feed"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-2.5 py-1 text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                <ArrowLeft className="h-3 w-3" />
                App
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--color-primary)]/35 bg-[var(--color-primary)]/10 p-3 flex items-center justify-between">
            <span className="text-[11px] text-[var(--ink-primary)]">
              Active RBAC Role
            </span>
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
                      ? "bg-[var(--color-primary)] text-white font-semibold"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)]"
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
                          ? "bg-white/20 text-white"
                          : "bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                      )}
                    >
                      {
                        queue.filter(
                          (q) =>
                            q.status === "PENDING" || q.status === "ESCALATED"
                        ).length
                      }
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <p className="text-[11px] text-[var(--ink-muted)] hidden lg:block">
          All administrative actions are permission-checked and written to an
          immutable audit log.
        </p>
      </aside>

      <main className="flex-1 p-5 sm:p-8 space-y-6 max-w-[1360px] w-full">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <DevSampleBanner label="Separate Admin Panel UI" />
            <h1 className="mt-2 font-editorial text-3xl sm:text-4xl text-[var(--ink-primary)]">
              {section}
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)]">
            <ShieldCheck className="h-4 w-4 text-[var(--color-primary)]" />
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
                  <p className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    {stat.label}
                  </p>
                  <p className="font-editorial text-3xl text-[var(--ink-primary)] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[var(--color-primary)]">{stat.note}</p>
                </div>
              ))}
            </div>

            <div className="surface-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
                  GTV vs Platform Revenue (₹ INR)
                </h2>
                <Badge variant="gold">6-Month Overview</Badge>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={ADMIN_REVENUE_SERIES}>
                    <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="month" stroke="#9E8F97" fontSize={11} />
                    <YAxis
                      stroke="#9E8F97"
                      fontSize={11}
                      tickFormatter={(v) => `₹${Math.round(Number(v) / 100000)}L`}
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
                      dataKey="gtv"
                      stroke="#593A48"
                      fill="rgba(89,58,72,0.14)"
                    />
                    <Area
                      type="monotone"
                      dataKey="platformRev"
                      stroke="#A63D62"
                      fill="rgba(166,61,98,0.18)"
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
            <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)]">
              <Sparkles className="h-4 w-4 text-[var(--color-primary)]" />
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
                      <span className="text-xs text-[var(--ink-muted)]">
                        {item.submittedAt} · {item.city}
                      </span>
                    </div>
                    <h3 className="text-base font-medium text-[var(--ink-primary)]">
                      {item.subject} ({item.handle})
                    </h3>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      <strong className="text-[var(--color-primary)]">
                        AI Summary:
                      </strong>{" "}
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
          <div className="surface-card rounded-2xl p-6 max-w-2xl space-y-6">
            <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
              Commission & Compliance Configuration
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[var(--ink-secondary)]">
                  Global Platform Commission
                </span>
                <span className="text-[var(--color-primary)] font-semibold tabular-nums">
                  {commissionPct}%
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                value={commissionPct}
                onChange={(e) => setCommissionPct(Number(e.target.value))}
                className="w-full accent-[#C02E62]"
              />
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-2 text-xs text-[var(--ink-secondary)]">
              <p className="text-[var(--ink-primary)] font-medium">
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
          <div className="surface-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-xs">
              <thead className="bg-[var(--bg-canvas)] text-[var(--ink-muted)] uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Actor</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5">Action</th>
                  <th className="px-5 py-3.5">Target</th>
                  <th className="px-5 py-3.5">Timestamp & IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {auditLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="px-5 py-3.5 text-[var(--ink-primary)]">
                      {log.actor}
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge variant="gold">{log.role}</Badge>
                    </td>
                    <td className="px-5 py-3.5 text-[var(--color-primary)] font-mono">
                      {log.action}
                    </td>
                    <td className="px-5 py-3.5 text-[var(--ink-primary)]">
                      {log.target}
                    </td>
                    <td className="px-5 py-3.5 text-[var(--ink-secondary)]">
                      {log.timestamp} · {log.ipMask}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        )}

        {(section === "Users" ||
          section === "Creators" ||
          section === "Subscriptions" ||
          section === "Payments" ||
          section === "Communities" ||
          section === "Notifications") && (
          <div className="surface-card rounded-2xl p-6 space-y-4">
            <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
              {section} Directory & Controls
            </h2>
            <div className="divide-y divide-[var(--border-subtle)] text-xs">
              {section === "Communities"
                ? COMMUNITY_SPACES.map((space) => (
                    <div
                      key={space.id}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-[var(--ink-primary)]">
                          {space.name}
                        </p>
                        <p className="text-[var(--ink-secondary)]">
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
                        <p className="text-sm font-medium text-[var(--ink-primary)]">
                          {cr.displayName} (@{cr.username})
                        </p>
                        <p className="text-[var(--ink-secondary)]">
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
