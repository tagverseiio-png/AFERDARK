"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BellOff, Search, Settings } from "lucide-react";
import { Avatar, Badge } from "@/components/ui/Primitives";
import type { ArtVariant } from "@/types/afterdark";

type NotifCategory =
  | "All"
  | "Tags"
  | "Comments"
  | "Mentions"
  | "Subscriptions"
  | "Promotions";

interface NotifItem {
  id: string;
  category: Exclude<NotifCategory, "All">;
  actor: string;
  handle: string;
  art: ArtVariant;
  message: string;
  time: string;
  unread?: boolean;
}

const SAMPLE_NOTIFICATIONS: NotifItem[] = [
  {
    id: "n1",
    category: "Subscriptions",
    actor: "Aanya Deshmukh",
    handle: "@aanya.atelier",
    art: "obsidian-gold",
    message: "started a Live Salon: After Hours Styling · Mumbai",
    time: "14m ago",
    unread: true,
  },
  {
    id: "n2",
    category: "Comments",
    actor: "Kabir Malhotra",
    handle: "@kabir.frames",
    art: "monochrome-studio",
    message: "replied to your note on 35mm Nocturne Contact Sheets",
    time: "2h ago",
    unread: true,
  },
  {
    id: "n3",
    category: "Promotions",
    actor: "Zoya Nair",
    handle: "@zoya.kinetic",
    art: "architectural-amber",
    message: "shared a 20% first-month invite for Kinetic Studio",
    time: "6h ago",
  },
  {
    id: "n4",
    category: "Mentions",
    actor: "Rohan Varma",
    handle: "@rohan.sound",
    art: "noir-emerald",
    message: "mentioned you in Jubilee Hills Tape Session 09",
    time: "1d ago",
  },
];

const FILTER_TABS: NotifCategory[] = [
  "All",
  "Tags",
  "Comments",
  "Mentions",
  "Subscriptions",
  "Promotions",
];

export default function NotificationsPage() {
  const [activeCat, setActiveCat] = useState<NotifCategory>("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return SAMPLE_NOTIFICATIONS.filter((n) => {
      const matchCat = activeCat === "All" || n.category === activeCat;
      const matchQ =
        !query.trim() ||
        n.actor.toLowerCase().includes(query.toLowerCase()) ||
        n.message.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQ;
    });
  }, [activeCat, query]);

  return (
    <div className="space-y-4">
      {/* Header matching Screenshot 3 */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-3">
          <Link
            href="/feed"
            aria-label="Back to Home"
            className="p-1.5 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <h1 className="text-base font-bold uppercase tracking-[0.12em] text-[var(--ink-primary)]">
            Notifications
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Search notifications"
            onClick={() => setSearchOpen((v) => !v)}
            className="p-2 rounded-full text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>
          <Link
            href="/auth"
            aria-label="Notification preferences"
            className="p-2 rounded-full text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]"
          >
            <Settings className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {searchOpen && (
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter notifications…"
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
        />
      )}

      {/* Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap pb-0.5">
        {FILTER_TABS.map((tab) => {
          const active = activeCat === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveCat(tab)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* List or Empty State */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center space-y-2">
          <BellOff className="h-7 w-7 mx-auto text-[var(--ink-muted)]" />
          <p className="text-sm text-[var(--ink-secondary)]">
            No notifications in {activeCat} currently!
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-4 p-4 hover:bg-[var(--bg-elevated)]/50 transition-colors"
            >
              <div className="flex items-start gap-3">
                <Avatar name={item.actor} artVariant={item.art} size="md" verified />
                <div>
                  <p className="text-sm text-[var(--ink-primary)]">
                    <span className="font-semibold">{item.actor}</span>{" "}
                    <span className="text-[var(--ink-secondary)]">
                      {item.message}
                    </span>
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                    <span>{item.handle}</span>
                    <span>·</span>
                    <span>{item.time}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge variant="neutral">{item.category}</Badge>
                {item.unread && (
                  <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
