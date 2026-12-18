"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Ban,
  Check,
  ExternalLink,
  Flag,
  Lock,
  MapPin,
  MessageSquare,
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
} from "@/components/ui/Primitives";
import { EditorialMedia } from "@/components/ui/EditorialMedia";

export function CreatorProfileClient({ username }: { username: string }) {
  const {
    followedUsernames,
    toggleFollow,
    subscribedCreatorUsernames,
    openSubscriptionModal,
    pushToast,
  } = useAfterdark();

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
    "POSTS" | "EXCLUSIVE" | "COMMUNITY" | "LIVE"
  >("POSTS");

  const isFollowing = followedUsernames.includes(creator.username);
  const isSubscribed = subscribedCreatorUsernames.includes(creator.username);

  const displayedPosts =
    activeTab === "EXCLUSIVE"
      ? creatorPosts.filter((p) => p.accessLevel !== "PUBLIC")
      : creatorPosts;

  return (
    <div className="space-y-8">
      {/* Cover & Identity Hero */}
      <section className="surface-card rounded-3xl overflow-hidden">
        <EditorialMedia
          variant={creator.artVariant}
          className="h-56 sm:h-72 w-full"
          sublabel={creator.accentLabel}
        >
          <div className="absolute top-4 right-4 flex items-center gap-2">
            {creator.isLive && <Badge variant="live">Live Salon Active</Badge>}
            <Badge variant="gold">18+ KYC Verified</Badge>
          </div>
        </EditorialMedia>

        <div className="px-5 sm:px-8 pb-7">
          <div className="-mt-12 sm:-mt-14 flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="rounded-full bg-[#080808] p-1.5 w-fit">
                <Avatar
                  name={creator.displayName}
                  artVariant={creator.artVariant}
                  size="xl"
                  isLive={creator.isLive}
                  verified={creator.verified}
                />
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-editorial text-3xl sm:text-4xl text-white">
                    {creator.displayName}
                  </h1>
                  {creator.verified && <VerifiedCrest size="md" />}
                  {isSubscribed && (
                    <Badge variant="emerald">Active Member</Badge>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#969696]">
                  <span>@{creator.username}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-white/80">
                    <MapPin className="h-3.5 w-3.5 text-[#C6A66B]" />
                    {creator.city}
                  </span>
                  <span>·</span>
                  <span>{creator.category}</span>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant={isFollowing ? "outline-gold" : "surface"}
                size="md"
                onClick={() =>
                  toggleFollow(creator.username, creator.displayName)
                }
              >
                {isFollowing ? (
                  <>
                    <UserCheck className="h-4 w-4" />
                    <span>Following</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="h-4 w-4" />
                    <span>Follow</span>
                  </>
                )}
              </Button>

              <Link href="/messages">
                <Button variant="surface" size="md">
                  <MessageSquare className="h-4 w-4 text-[#C6A66B]" />
                  <span>Message</span>
                </Button>
              </Link>

              <Button
                variant="gold"
                size="md"
                onClick={() => openSubscriptionModal(creator)}
              >
                {isSubscribed
                  ? "Manage Tier"
                  : `Subscribe · From ${formatInr(creator.tiers[0].priceInr)}`}
              </Button>

              <button
                type="button"
                aria-label="Share profile"
                onClick={() =>
                  pushToast("Profile Link Copied", `@${creator.username}`)
                }
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#0B0B0B] text-[#969696] hover:text-white cursor-pointer"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-sm leading-relaxed text-white/85 max-w-2xl">
                {creator.bio}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#969696]">
                {creator.socialLinks.instagram && (
                  <span className="inline-flex items-center gap-1.5 text-white/80">
                    <ExternalLink className="h-3.5 w-3.5 text-[#C6A66B]" />
                    Instagram {creator.socialLinks.instagram}
                  </span>
                )}
                {creator.socialLinks.website && (
                  <span className="inline-flex items-center gap-1.5 text-white/80">
                    <ExternalLink className="h-3.5 w-3.5 text-[#C6A66B]" />
                    {creator.socialLinks.website}
                  </span>
                )}
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0B] p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#969696]">
                  Followers
                </p>
                <p className="mt-1 font-editorial text-3xl text-white tabular-nums">
                  {formatCompactNumber(creator.followerCount)}
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0B] p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#969696]">
                  Subscribers
                </p>
                <p className="mt-1 font-editorial text-3xl text-[#C6A66B] tabular-nums">
                  {formatCompactNumber(creator.subscriberCount)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-4 border-t border-white/[0.06] pt-4 text-xs text-[#969696]">
            <button
              type="button"
              onClick={() =>
                pushToast(
                  "Report Submitted",
                  `Flagged @${creator.username} for moderator review`
                )
              }
              className="inline-flex items-center gap-1.5 hover:text-white cursor-pointer"
            >
              <Flag className="h-3.5 w-3.5" />
              Report Profile
            </button>
            <button
              type="button"
              onClick={() =>
                pushToast(
                  "Block Controls",
                  `You can mute or block @${creator.username} anytime.`
                )
              }
              className="inline-flex items-center gap-1.5 hover:text-white cursor-pointer"
            >
              <Ban className="h-3.5 w-3.5" />
              Block User
            </button>
          </div>
        </div>
      </section>

      {/* Membership Tier Cards */}
      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A66B]">
              Membership Plans
            </p>
            <h2 className="font-editorial text-3xl text-white mt-1">
              Choose Your Access Tier
            </h2>
          </div>
          <span className="text-xs text-[#969696]">
            INR monthly billing · Upgrade or cancel anytime
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {creator.tiers.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-3xl p-6 flex flex-col justify-between gap-6 border transition-all ${
                tier.featured
                  ? "bg-[#16130E] border-[#C6A66B]/60 shadow-[0_0_32px_rgba(198,166,107,0.1)]"
                  : "bg-[#141414] border-white/[0.08]"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A66B]">
                    {tier.name}
                  </span>
                  {tier.featured && <Badge variant="gold">Most Popular</Badge>}
                </div>

                <div>
                  <p className="font-editorial text-4xl text-white tabular-nums">
                    {formatInr(tier.priceInr)}
                    <span className="font-sans text-xs text-[#969696]">
                      {" "}
                      / month
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-white/85">{tier.tagline}</p>
                </div>

                <ul className="space-y-2.5 border-t border-white/[0.08] pt-4">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2.5 text-xs text-[#969696]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#C6A66B] mt-0.5 shrink-0" />
                      <span className="text-white/85">{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant={tier.featured ? "gold" : "surface"}
                size="lg"
                className="w-full"
                onClick={() => openSubscriptionModal(creator, tier.id)}
              >
                Select {tier.name}
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Content Vault Tabs */}
      <section className="space-y-5">
        <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-3">
          {(
            [
              { id: "POSTS", label: `Posts (${creatorPosts.length})` },
              { id: "EXCLUSIVE", label: "Exclusive Previews" },
              { id: "COMMUNITY", label: "Private Community" },
              { id: "LIVE", label: `Live Sessions (${creatorLives.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#C6A66B] text-[#080808]"
                  : "bg-[#141414] text-[#969696] hover:text-white border border-white/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {(activeTab === "POSTS" || activeTab === "EXCLUSIVE") && (
          <div className="grid gap-5 md:grid-cols-2">
            {displayedPosts.length === 0 ? (
              <div className="surface-card rounded-2xl p-8 text-center md:col-span-2 text-sm text-[#969696]">
                No posts published in this filter yet.
              </div>
            ) : (
              displayedPosts.map((post) => {
                const locked =
                  post.accessLevel !== "PUBLIC" &&
                  post.accessLevel !== "FOLLOWERS" &&
                  !isSubscribed;
                return (
                  <div
                    key={post.id}
                    className="surface-card rounded-2xl overflow-hidden flex flex-col"
                  >
                    <EditorialMedia
                      variant={post.artVariant}
                      blurred={locked}
                      className="h-56"
                      sublabel={post.mediaKind}
                      label={!locked ? post.title : undefined}
                    >
                      {locked && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center bg-black/45">
                          <Lock className="h-6 w-6 text-[#C6A66B] mb-2" />
                          <p className="font-editorial text-xl text-white">
                            {post.requiredTierName} Exclusive
                          </p>
                          <Button
                            variant="gold"
                            size="sm"
                            className="mt-3"
                            onClick={() => openSubscriptionModal(creator)}
                          >
                            Unlock · {formatInr(post.requiredPriceInr ?? 499)}
                          </Button>
                        </div>
                      )}
                    </EditorialMedia>
                    <div className="p-4 space-y-1.5">
                      <h3 className="font-editorial text-xl text-white">
                        {post.title}
                      </h3>
                      <p className="text-xs text-[#969696] line-clamp-2">
                        {post.caption}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === "COMMUNITY" && (
          <div className="surface-card rounded-3xl p-6 space-y-4">
            {creatorCommunity ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <Badge variant="gold">
                      {creatorCommunity.requiredTier} Tier Lounge
                    </Badge>
                    <h3 className="mt-2 font-editorial text-2xl text-white">
                      {creatorCommunity.name}
                    </h3>
                    <p className="text-xs text-[#969696]">
                      {creatorCommunity.description}
                    </p>
                  </div>
                  <Link href="/communities">
                    <Button variant="gold" size="sm">
                      Open Community Lounge
                    </Button>
                  </Link>
                </div>
                <div className="rounded-2xl border border-[#C6A66B]/25 bg-[#0B0B0B] p-4 text-xs text-white/85">
                  <span className="text-[#C6A66B] font-semibold uppercase tracking-wider mr-2">
                    Pinned:
                  </span>
                  {creatorCommunity.pinnedAnnouncement}
                </div>
              </>
            ) : (
              <p className="text-sm text-[#969696]">
                This creator has not opened a private community lounge yet.
              </p>
            )}
          </div>
        )}

        {activeTab === "LIVE" && (
          <div className="grid gap-4 md:grid-cols-2">
            {creatorLives.length === 0 ? (
              <div className="surface-card rounded-2xl p-8 text-sm text-[#969696]">
                No upcoming live sessions scheduled.
              </div>
            ) : (
              creatorLives.map((session) => (
                <div
                  key={session.id}
                  className="surface-card rounded-2xl p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <Badge
                      variant={
                        session.status === "LIVE_NOW" ? "live" : "gold"
                      }
                    >
                      {session.startsLabel}
                    </Badge>
                    <span className="text-xs text-[#969696]">
                      {session.accessLevel}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl text-white">
                    {session.title}
                  </h3>
                  <p className="text-xs text-[#969696]">
                    {session.description}
                  </p>
                  <Link href="/live">
                    <Button variant="outline-gold" size="sm">
                      Enter Live Stage
                    </Button>
                  </Link>
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </div>
  );
}
