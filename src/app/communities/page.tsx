"use client";

import React, { useState } from "react";
import { Lock, Pin, Shield, Users } from "lucide-react";
import {
  COMMUNITY_SPACES,
  CREATORS,
  formatCompactNumber,
} from "@/mocks/afterdark-data";
import { useAfterdark } from "@/context/AfterdarkContext";
import { Badge, Button } from "@/components/ui/Primitives";
import { EditorialMedia } from "@/components/ui/EditorialMedia";

export default function CommunitiesPage() {
  const { subscribedCreatorUsernames, openSubscriptionModal, pushToast } =
    useAfterdark();
  const [communities, setCommunities] = useState(COMMUNITY_SPACES);
  const [selectedId, setSelectedId] = useState(COMMUNITY_SPACES[0].id);
  const [postText, setPostText] = useState("");

  const active =
    communities.find((c) => c.id === selectedId) ?? communities[0];
  const hasAccess = subscribedCreatorUsernames.includes(active.creatorUsername);
  const creator = CREATORS.find(
    (c) => c.username === active.creatorUsername
  );

  const submitCommunityPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postText.trim()) return;
    setCommunities((prev) =>
      prev.map((c) =>
        c.id === active.id
          ? {
              ...c,
              recentPosts: [
                {
                  id: `cp-${Date.now()}`,
                  author: "You (Member)",
                  roleBadge: `${active.requiredTier} Member`,
                  timestamp: "Just now",
                  content: postText.trim(),
                  replies: 0,
                },
                ...c.recentPosts,
              ],
            }
          : c
      )
    );
    setPostText("");
    pushToast("Posted to Community Lounge");
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[var(--border-subtle)] pb-3">
        <h1 className="text-base font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
          Private Communities
        </h1>
        <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
          Subscriber-only salons, announcements, and moderated member lounges
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-2.5">
          {communities.map((space) => {
            const selected = space.id === active.id;
            const unlocked = subscribedCreatorUsernames.includes(
              space.creatorUsername
            );
            return (
              <button
                key={space.id}
                type="button"
                onClick={() => setSelectedId(space.id)}
                className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                  selected
                    ? "border-[var(--color-primary)] bg-[var(--bg-elevated)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={unlocked ? "emerald" : "gold"}>
                    {unlocked ? "Joined" : `${space.requiredTier} Tier`}
                  </Badge>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[var(--ink-muted)] tabular-nums">
                    <Users className="h-3 w-3" />
                    {formatCompactNumber(space.memberCount)}
                  </span>
                </div>
                <h2 className="mt-2 font-editorial text-xl text-[var(--ink-primary)]">
                  {space.name}
                </h2>
                <p className="text-xs text-[var(--ink-secondary)]">
                  Hosted by {space.creatorName}
                </p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 space-y-4">
          <div className="surface-card rounded-2xl overflow-hidden">
            <EditorialMedia
              variant={active.artVariant}
              imageUrl={active.coverUrl}
              alt={active.name}
              className="h-40"
              sublabel={`${active.requiredTier} Membership Lounge`}
              label={active.name}
            />
            <div className="p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[var(--ink-secondary)] max-w-xl">
                  {active.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-secondary)]">
                  <Shield className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                  Moderated
                </span>
              </div>

              <div className="rounded-xl border border-[var(--color-primary)]/30 bg-[var(--bg-canvas)] p-3.5 flex items-start gap-2.5">
                <Pin className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="uppercase tracking-wider text-[var(--color-primary)] font-semibold">
                    Creator Announcement
                  </p>
                  <p className="mt-1 text-[var(--ink-primary)]">
                    {active.pinnedAnnouncement}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {!hasAccess ? (
            <div className="surface-card rounded-2xl p-8 text-center space-y-3">
              <Lock className="h-7 w-7 text-[var(--color-primary)] mx-auto" />
              <h3 className="font-editorial text-2xl text-[var(--ink-primary)]">
                {active.requiredTier} Membership Required
              </h3>
              <p className="text-xs text-[var(--ink-secondary)] max-w-md mx-auto">
                Join {active.creatorName}’s {active.requiredTier} tier to read
                discussions and post inside {active.name}.
              </p>
              {creator && (
                <Button
                  variant="gold"
                  onClick={() => openSubscriptionModal(creator)}
                >
                  Unlock Community Access
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <form
                onSubmit={submitCommunityPost}
                className="surface-card rounded-2xl p-3.5 flex gap-2.5"
              >
                <input
                  type="text"
                  value={postText}
                  onChange={(e) => setPostText(e.target.value)}
                  placeholder={`Share an update in ${active.name}…`}
                  className="flex-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2 text-xs text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                />
                <Button variant="gold" size="sm" type="submit">
                  Post
                </Button>
              </form>

              {active.recentPosts.map((item) => (
                <div
                  key={item.id}
                  className="surface-card rounded-2xl p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[var(--ink-primary)]">
                        {item.author}
                      </span>
                      <Badge variant="gold">{item.roleBadge}</Badge>
                    </div>
                    <span className="text-xs text-[var(--ink-muted)]">
                      {item.timestamp}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--ink-primary)]/90 leading-relaxed">
                    {item.content}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)]">
                    {item.replies} replies
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
