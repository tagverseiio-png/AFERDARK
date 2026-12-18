"use client";

import React, { useState } from "react";
import { Lock, Pin, Shield, Users } from "lucide-react";
import {
  COMMUNITY_SPACES,
  CREATORS,
  formatCompactNumber,
} from "@/mocks/afterdark-data";
import { useAfterdark } from "@/context/AfterdarkContext";
import {
  Badge,
  Button,
  DevSampleBanner,
} from "@/components/ui/Primitives";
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
    <div className="space-y-7">
      <div>
        <div className="mb-2">
          <DevSampleBanner label="Private Creator Communities UI" />
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl text-white">
          Private Communities
        </h1>
        <p className="mt-1 text-sm text-[#969696]">
          Subscriber-only salons, creator announcements, and moderated member
          threads.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Space Selector */}
        <div className="lg:col-span-4 space-y-3">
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
                    ? "border-[#C6A66B] bg-[#C6A66B]/10"
                    : "border-white/[0.08] bg-[#141414] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={unlocked ? "emerald" : "gold"}>
                    {unlocked ? "Joined" : `${space.requiredTier} Tier`}
                  </Badge>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#969696] tabular-nums">
                    <Users className="h-3 w-3" />
                    {formatCompactNumber(space.memberCount)}
                  </span>
                </div>
                <h2 className="mt-2.5 font-editorial text-2xl text-white">
                  {space.name}
                </h2>
                <p className="text-xs text-[#969696]">
                  Hosted by {space.creatorName}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Lounge */}
        <div className="lg:col-span-8 space-y-5">
          <div className="surface-card rounded-3xl overflow-hidden">
            <EditorialMedia
              variant={active.artVariant}
              className="h-44"
              sublabel={`${active.requiredTier} Membership Lounge`}
              label={active.name}
            />
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[#969696] max-w-xl">
                  {active.description}
                </p>
                <div className="flex items-center gap-2 text-xs text-[#969696]">
                  <Shield className="h-3.5 w-3.5 text-[#C6A66B]" />
                  <span>Moderated Lounge</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#C6A66B]/30 bg-[#0B0B0B] p-4 flex items-start gap-3">
                <Pin className="h-4 w-4 text-[#C6A66B] shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="uppercase tracking-wider text-[#C6A66B] font-semibold">
                    Creator Announcement
                  </p>
                  <p className="mt-1 text-white/85">
                    {active.pinnedAnnouncement}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {!hasAccess ? (
            <div className="surface-card rounded-3xl p-8 text-center space-y-4">
              <Lock className="h-7 w-7 text-[#C6A66B] mx-auto" />
              <h3 className="font-editorial text-2xl text-white">
                {active.requiredTier} Membership Required
              </h3>
              <p className="text-xs text-[#969696] max-w-md mx-auto">
                Join {active.creatorName}’s {active.requiredTier} tier to read
                discussions, RSVP for salons, and post inside {active.name}.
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
            <div className="space-y-4">
              <form
                onSubmit={submitCommunityPost}
                className="surface-card rounded-2xl p-4 flex gap-3"
              >
                <input
                  type="text"
                  value={postText}
                  onChange={(e) => setPostText(e.target.value)}
                  placeholder={`Share an update in ${active.name}…`}
                  className="flex-1 rounded-full border border-white/10 bg-[#080808] px-4 py-2.5 text-xs text-white focus:border-[#C6A66B] focus:outline-none"
                />
                <Button variant="gold" size="md" type="submit">
                  Post
                </Button>
              </form>

              {active.recentPosts.map((item) => (
                <div
                  key={item.id}
                  className="surface-card rounded-2xl p-5 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white">
                        {item.author}
                      </span>
                      <Badge variant="gold">{item.roleBadge}</Badge>
                    </div>
                    <span className="text-xs text-[#969696]">
                      {item.timestamp}
                    </span>
                  </div>
                  <p className="text-sm text-white/85 leading-relaxed">
                    {item.content}
                  </p>
                  <p className="text-xs text-[#969696]">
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
