"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Ban,
  Check,
  ExternalLink,
  Flag,
  Lock,
  MapPin,
  MessageSquare,
  Search,
  Settings,
  Share2,
  UserCheck,
  UserPlus,
} from "lucide-react";
import {
  COMMUNITY_SPACES,
  CREATORS,
  FEED_POSTS,
  LIVE_SESSIONS,
  formatCompactNumber,
  formatInr,
} from "@/mocks/afterdark-data";
import { useAfterdark } from "@/context/AfterdarkContext";
import {
  Avatar,
  Badge,
  Button,
  VerifiedCrest,
  cn,
} from "@/components/ui/Primitives";
import { EditorialMedia } from "@/components/ui/EditorialMedia";

export function CreatorProfileClient({ username }: { username: string }) {
  const {
    viewMode,
    followedUsernames,
    toggleFollow,
    subscribedCreatorUsernames,
    openSubscriptionModal,
    pushToast,
  } = useAfterdark();
  const isMobileView = viewMode === "mobile";

  const creator =
    CREATORS.find((c) => c.username === username) ?? CREATORS[0];
  const creatorPosts = FEED_POSTS.filter(
    (p) => p.creatorUsername === creator.username
  );
  const creatorCommunity = COMMUNITY_SPACES.find(
    (c) => c.creatorUsername === creator.username
  );
  const creatorLives = LIVE_SESSIONS.filter(
    (l) => l.creatorUsername === creator.username
  );

  const [activeTab, setActiveTab] = useState<
    "POSTS" | "EXCLUSIVE" | "TIERS" | "COMMUNITY" | "LIVE"
  >("POSTS");
  const [postQuery, setPostQuery] = useState("");

  const isFollowing = followedUsernames.includes(creator.username);
  const isSubscribed = subscribedCreatorUsernames.includes(creator.username);

  const displayedPosts = (
    activeTab === "EXCLUSIVE"
      ? creatorPosts.filter((p) => p.accessLevel !== "PUBLIC")
      : creatorPosts
  ).filter(
    (p) =>
      !postQuery.trim() ||
      p.title.toLowerCase().includes(postQuery.toLowerCase()) ||
      p.caption.toLowerCase().includes(postQuery.toLowerCase())
  );

  return (
    <div
      className={cn(
        "items-start",
        isMobileView ? "flex flex-col gap-5" : "grid gap-6 xl:grid-cols-12"
      )}
    >
      {/* Main Profile Column */}
      <div
        className={cn(
          "surface-card rounded-2xl overflow-hidden w-full",
          !isMobileView && "xl:col-span-8"
        )}
      >
        <EditorialMedia
          variant={creator.artVariant}
          imageUrl={creator.coverUrl}
          alt={creator.displayName}
          className="h-44 sm:h-52 w-full"
        >
          <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Link
                href="/discover"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#100B12]/60 text-white hover:bg-[#100B12]/80"
              >
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <span className="text-sm font-semibold text-white drop-shadow">
                {creator.displayName}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {creator.isLive && <Badge variant="live">Live</Badge>}
              <Badge variant="gold">18+ KYC</Badge>
            </div>
          </div>
        </EditorialMedia>

        <div className="px-5 pb-5">
          <div className="-mt-11 flex flex-wrap items-end justify-between gap-4">
            <div className="rounded-full bg-[var(--bg-card)] p-1">
              <Avatar
                name={creator.displayName}
                artVariant={creator.artVariant}
                imageUrl={creator.avatarUrl}
                size="xl"
                isLive={creator.isLive}
                verified={creator.verified}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Button
                variant={isFollowing ? "outline-gold" : "surface"}
                size="sm"
                onClick={() =>
                  toggleFollow(creator.username, creator.displayName)
                }
              >
                {isFollowing ? (
                  <>
                    <UserCheck className="h-3.5 w-3.5" />
                    <span>Following</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="h-3.5 w-3.5" />
                    <span>Follow</span>
                  </>
                )}
              </Button>
              <Link href="/studio">
                <Button variant="surface" size="sm">
                  <Settings className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                  <span>Edit Profile</span>
                </Button>
              </Link>
              <Button
                variant="gold"
                size="sm"
                onClick={() => openSubscriptionModal(creator)}
              >
                {isSubscribed
                  ? "Manage Tier"
                  : `Subscribe · ${formatInr(creator.tiers[0].priceInr)}`}
              </Button>
              <button
                type="button"
                aria-label="Share profile"
                onClick={() =>
                  pushToast("Profile Link Copied", `@${creator.username}`)
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-editorial text-3xl text-[var(--ink-primary)]">
                {creator.displayName}
              </h1>
              {creator.verified && <VerifiedCrest size="md" />}
              {isSubscribed && <Badge variant="emerald">Subscribed</Badge>}
            </div>
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--ink-secondary)]">
              <span>@{creator.username}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-[var(--color-primary)]" />
                {creator.city}
              </span>
              <span>·</span>
              <span>{formatCompactNumber(creator.followerCount)} followers</span>
              <span>·</span>
              <span>{formatCompactNumber(creator.subscriberCount)} subscribers</span>
            </div>
            <p className="text-sm text-[var(--ink-primary)]/90 leading-relaxed pt-1">
              {creator.bio}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--ink-secondary)] pt-1">
              {creator.socialLinks.instagram && (
                <span className="inline-flex items-center gap-1">
                  <ExternalLink className="h-3 w-3 text-[var(--color-primary)]" />
                  {creator.socialLinks.instagram}
                </span>
              )}
              <Link
                href="/messages"
                className="inline-flex items-center gap-1 text-[var(--ink-primary)] hover:text-[var(--color-primary)] transition-colors"
              >
                <MessageSquare className="h-3 w-3 text-[var(--color-primary)]" />
                Direct Message
              </Link>
              <button
                type="button"
                onClick={() =>
                  pushToast("Reported Profile", `@${creator.username}`)
                }
                className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <Flag className="h-3 w-3" />
                Report
              </button>
              <button
                type="button"
                onClick={() =>
                  pushToast("Block Options", `@${creator.username}`)
                }
                className="inline-flex items-center gap-1 hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <Ban className="h-3 w-3" />
                Block
              </button>
            </div>
          </div>
        </div>

        {/* Underline Tabs */}
        <div
          className={cn(
            "flex overflow-x-auto no-scrollbar border-y border-[var(--border-subtle)] text-[11px] font-bold uppercase tracking-wider",
            !isMobileView && "sm:grid sm:grid-cols-5"
          )}
        >
          {(
            [
              { id: "POSTS", label: `Posts (${creatorPosts.length})` },
              { id: "EXCLUSIVE", label: "Exclusive" },
              { id: "TIERS", label: "Tiers" },
              { id: "COMMUNITY", label: "Club" },
              { id: "LIVE", label: "Live" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "py-3.5 px-4 sm:px-2 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer",
                activeTab === tab.id
                  ? "border-[var(--color-primary)] text-[var(--ink-primary)]"
                  : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-5">
          {(activeTab === "POSTS" || activeTab === "EXCLUSIVE") && (
            <div className="grid gap-4 sm:grid-cols-2">
              {displayedPosts.length === 0 ? (
                <p className="text-sm text-[var(--ink-secondary)] py-10 text-center sm:col-span-2">
                  No posts match this view.
                </p>
              ) : (
                displayedPosts.map((post) => {
                  const locked =
                    post.accessLevel !== "PUBLIC" &&
                    post.accessLevel !== "FOLLOWERS" &&
                    !isSubscribed;
                  return (
                    <div
                      key={post.id}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-hidden"
                    >
                      <EditorialMedia
                        variant={post.artVariant}
                        imageUrl={post.imageUrl}
                        alt={post.title}
                        blurred={locked}
                        className="h-44"
                        sublabel={post.mediaKind}
                      >
                        {locked && (
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-[#100B12]/55">
                            <Lock className="h-5 w-5 text-[#F1B9CB] mb-1.5" />
                            <Button
                              variant="gold"
                              size="sm"
                              onClick={() => openSubscriptionModal(creator)}
                            >
                              Unlock · {formatInr(post.requiredPriceInr ?? 499)}
                            </Button>
                          </div>
                        )}
                      </EditorialMedia>
                      <div className="p-3.5">
                        <h3 className="font-editorial text-lg text-[var(--ink-primary)] line-clamp-1">
                          {post.title}
                        </h3>
                        <p className="text-xs text-[var(--ink-secondary)] line-clamp-2 mt-0.5">
                          {post.caption}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === "TIERS" && (
            <div className="grid gap-4 md:grid-cols-3">
              {creator.tiers.map((tier) => (
                <div
                  key={tier.id}
                  className={cn(
                    "rounded-2xl p-4 border flex flex-col justify-between gap-4",
                    tier.featured
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10"
                      : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                  )}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                        {tier.name}
                      </span>
                      {tier.featured && <Badge variant="gold">Popular</Badge>}
                    </div>
                    <p className="font-editorial text-3xl text-[var(--ink-primary)] tabular-nums">
                      {formatInr(tier.priceInr)}
                      <span className="font-sans text-xs text-[var(--ink-secondary)]">
                        /mo
                      </span>
                    </p>
                    <ul className="space-y-1.5 text-xs text-[var(--ink-secondary)]">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-1.5">
                          <Check className="h-3.5 w-3.5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button
                    variant={tier.featured ? "gold" : "surface"}
                    size="sm"
                    className="w-full"
                    onClick={() => openSubscriptionModal(creator, tier.id)}
                  >
                    Select {tier.name}
                  </Button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "COMMUNITY" && (
            <div className="space-y-3">
              {creatorCommunity ? (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 space-y-3">
                  <Badge variant="gold">
                    {creatorCommunity.requiredTier} Club
                  </Badge>
                  <h3 className="font-editorial text-2xl text-[var(--ink-primary)]">
                    {creatorCommunity.name}
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {creatorCommunity.description}
                  </p>
                  <Link href="/communities">
                    <Button variant="gold" size="sm">
                      Open Community Lounge
                    </Button>
                  </Link>
                </div>
              ) : (
                <p className="text-xs text-[var(--ink-secondary)]">
                  No community lounge opened yet.
                </p>
              )}
            </div>
          )}

          {activeTab === "LIVE" && (
            <div className="space-y-3">
              {creatorLives.length === 0 ? (
                <p className="text-xs text-[var(--ink-secondary)]">
                  No upcoming live events.
                </p>
              ) : (
                creatorLives.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 flex items-center justify-between gap-3"
                  >
                    <div>
                      <Badge variant={s.status === "LIVE_NOW" ? "live" : "gold"}>
                        {s.startsLabel}
                      </Badge>
                      <h3 className="mt-2 font-editorial text-xl text-[var(--ink-primary)]">
                        {s.title}
                      </h3>
                    </div>
                    <Link href="/live">
                      <Button variant="outline-gold" size="sm">
                        Join Stage
                      </Button>
                    </Link>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Profile Utility Rail */}
      <aside className={cn("space-y-4 w-full", !isMobileView && "xl:col-span-4")}>
        <div className="relative">
          <input
            type="text"
            value={postQuery}
            onChange={(e) => setPostQuery(e.target.value)}
            placeholder="Search user's post"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] pl-4 pr-10 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--color-primary)] focus:outline-none"
          />
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ink-muted)]" />
        </div>

        <div className="surface-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              Membership Spotlight
            </span>
            <Badge variant="gold">INR Tiers</Badge>
          </div>
          <p className="font-editorial text-2xl text-[var(--ink-primary)]">
            {creator.tiers[1]?.name ?? "Premium"} ·{" "}
            {formatInr(creator.tiers[1]?.priceInr ?? 499)}/mo
          </p>
          <p className="text-xs text-[var(--ink-secondary)]">
            {creator.tiers[1]?.tagline}
          </p>
          <Button
            variant="gold"
            className="w-full uppercase text-xs tracking-wider"
            onClick={() =>
              openSubscriptionModal(creator, creator.tiers[1]?.id)
            }
          >
            Unlock Full Access
          </Button>
        </div>
      </aside>
    </div>
  );
}
