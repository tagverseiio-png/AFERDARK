"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  Flame,
  Heart,
  MapPin,
  Play,
  Search,
  Sparkles,
  UserCheck,
  UserPlus,
  Video,
} from "lucide-react";
import {
  CREATORS,
  CREATOR_CATEGORIES,
  FEED_POSTS,
  LAUNCH_CITIES,
  formatCompactNumber,
  formatInr,
} from "@/mocks/afterdark-data";
import { useAfterdark } from "@/context/AfterdarkContext";
import {
  Avatar,
  Badge,
  Button,
  SkeletonCard,
  VerifiedCrest,
} from "@/components/ui/Primitives";
import { EditorialMedia } from "@/components/ui/EditorialMedia";

export default function DiscoverPage() {
  const {
    viewMode,
    followedUsernames,
    toggleFollow,
    savedPostIds,
    toggleSave,
    openSubscriptionModal,
  } = useAfterdark();
  const isMobileView = viewMode === "mobile";

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedCity, setSelectedCity] = useState<string>("ALL");
  const [locationConsent, setLocationConsent] = useState(true);
  const [activeTab, setActiveTab] = useState<"ALL" | "TRENDING" | "NEW">("ALL");
  const [previewSkeleton, setPreviewSkeleton] = useState(false);

  const filteredCreators = useMemo(() => {
    return CREATORS.filter((c) => {
      const matchesQuery =
        !query.trim() ||
        c.displayName.toLowerCase().includes(query.toLowerCase()) ||
        c.username.toLowerCase().includes(query.toLowerCase()) ||
        c.category.toLowerCase().includes(query.toLowerCase()) ||
        c.city.toLowerCase().includes(query.toLowerCase());
      const matchesCat =
        selectedCategory === "ALL" || c.category === selectedCategory;
      const matchesCity =
        !locationConsent ||
        selectedCity === "ALL" ||
        c.city === selectedCity;
      const matchesTab =
        activeTab === "ALL" ||
        (activeTab === "TRENDING" && c.isTrending) ||
        (activeTab === "NEW" && c.isNew);
      return matchesQuery && matchesCat && matchesCity && matchesTab;
    });
  }, [query, selectedCategory, selectedCity, locationConsent, activeTab]);

  return (
    <div className="space-y-6">
      {/* Header bar matching Screenshot 2 */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-3">
          <Link
            href="/feed"
            aria-label="Back to Home"
            className="p-1.5 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <h1 className="text-base font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
            Discover
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewSkeleton((v) => !v)}
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            {previewSkeleton ? "Show Live" : "Skeletons"}
          </button>
        </div>
      </div>

      {/* Search & Consent Filters */}
      <div className="surface-card rounded-2xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-primary)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search creators, @handles, Mumbai, film, styling…"
              className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] pl-10 pr-4 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(["ALL", "TRENDING", "NEW"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTab(t)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium border cursor-pointer ${
                  activeTab === t
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]"
                }`}
              >
                {t === "TRENDING" && <Flame className="h-3.5 w-3.5" />}
                {t === "ALL" ? "All" : t === "TRENDING" ? "Trending" : "New"}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setLocationConsent((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs border cursor-pointer ${
                locationConsent
                  ? "border-[var(--color-primary)]/45 bg-[var(--color-primary)]/12 text-[var(--color-primary)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]"
              }`}
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>City: {locationConsent ? "Consent On" : "Off"}</span>
            </button>
          </div>
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar sm:flex-wrap pb-0.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("ALL")}
            className={`rounded-full px-3 py-1.5 text-xs border whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === "ALL"
                ? "border-[var(--color-primary)] bg-[var(--color-primary)]/14 text-[var(--color-primary)] font-medium"
                : "border-[var(--border-subtle)] text-[var(--ink-secondary)]"
            }`}
          >
            All Categories
          </button>
          {CREATOR_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3 py-1.5 text-xs border whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)]/14 text-[var(--color-primary)] font-medium"
                  : "border-[var(--border-subtle)] text-[var(--ink-secondary)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {locationConsent && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar sm:flex-wrap border-t border-[var(--border-subtle)] pt-2.5">
            <span className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mr-1 whitespace-nowrap shrink-0">
              Cities:
            </span>
            <button
              type="button"
              onClick={() => setSelectedCity("ALL")}
              className={`rounded-full px-2.5 py-1 text-xs whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCity === "ALL"
                  ? "bg-[var(--bg-elevated)] text-[var(--ink-primary)] font-medium"
                  : "text-[var(--ink-secondary)]"
              }`}
            >
              All India
            </button>
            {LAUNCH_CITIES.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setSelectedCity(city)}
                className={`rounded-full px-2.5 py-1 text-xs whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCity === city
                    ? "bg-[var(--color-primary)]/16 text-[var(--color-primary)] font-medium"
                    : "text-[var(--ink-secondary)]"
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3-Column Visual Discovery Media Grid (Screenshot 2) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
            Popular & Featured Media
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-primary)]">
            <Sparkles className="h-3.5 w-3.5" />
            AI Curated Highlights
          </span>
        </div>

        <div
          className={`grid gap-3 ${
            isMobileView ? "grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {FEED_POSTS.map((post) => {
            const saved = savedPostIds.includes(post.id);
            return (
              <div
                key={`tile-${post.id}`}
                className="group relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)]"
              >
                <Link href={`/creator/${post.creatorUsername}`} className="block">
                  <EditorialMedia
                    variant={post.artVariant}
                    imageUrl={post.imageUrl}
                    alt={post.title}
                    className="aspect-[16/10] w-full"
                  >
                    {/* Top overlay: Avatar + Name + Time */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <Avatar
                          name={post.creatorName}
                          artVariant={post.creatorArt}
                          imageUrl={post.creatorAvatarUrl}
                          size="sm"
                        />
                        <span className="text-xs font-semibold text-white truncate drop-shadow">
                          {post.creatorName}
                        </span>
                      </div>
                      <span className="text-[11px] text-white/80 shrink-0">
                        {post.publishedAt}
                      </span>
                    </div>

                    {/* Center Play / Format Icon */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#100B12]/65 border border-[#F1B9CB]/35 text-white group-hover:scale-110 transition-transform">
                        <Play className="h-4 w-4 fill-white ml-0.5" />
                      </span>
                    </div>

                    {/* Bottom overlay: Duration + Likes + Bookmark */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-xs text-white/90">
                      <div className="flex items-center gap-3 tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Video className="h-3.5 w-3.5 text-[#F1B9CB]" />
                          {post.durationLabel ?? post.mediaKind}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Heart className="h-3.5 w-3.5 text-[#C02E62]" />
                          {post.likes}
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label="Save post"
                        onClick={(e) => {
                          e.preventDefault();
                          toggleSave(post.id);
                        }}
                        className="p-1 rounded-full hover:bg-black/40 cursor-pointer"
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${
                            saved ? "fill-[#C02E62] text-[#C02E62]" : "text-white"
                          }`}
                        />
                      </button>
                    </div>
                  </EditorialMedia>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Creator Directory */}
      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
          Verified Creators ({filteredCreators.length})
        </h2>

        {previewSkeleton ? (
          <div
            className={`grid gap-4 ${
              isMobileView ? "grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {[1, 2, 3].map((n) => (
              <SkeletonCard key={n} />
            ))}
          </div>
        ) : (
          <div
            className={`grid gap-4 ${
              isMobileView ? "grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {filteredCreators.map((creator) => {
              const isFollowing = followedUsernames.includes(creator.username);
              return (
                <article
                  key={creator.id}
                  className="surface-card surface-card-hover rounded-2xl overflow-hidden flex flex-col"
                >
                  <Link href={`/creator/${creator.username}`} className="block">
                    <EditorialMedia
                      variant={creator.artVariant}
                      imageUrl={creator.coverUrl}
                      alt={creator.displayName}
                      className="h-32"
                      sublabel={`${creator.city} · ${creator.category}`}
                    >
                      <div className="absolute top-2.5 right-2.5">
                        {creator.isLive ? (
                          <Badge variant="live">Live</Badge>
                        ) : creator.isNew ? (
                          <Badge variant="gold">New</Badge>
                        ) : null}
                      </div>
                    </EditorialMedia>
                  </Link>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Avatar
                          name={creator.displayName}
                          artVariant={creator.artVariant}
                          imageUrl={creator.avatarUrl}
                          isLive={creator.isLive}
                          verified={creator.verified}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <Link
                              href={`/creator/${creator.username}`}
                              className="font-semibold text-sm text-[var(--ink-primary)] truncate hover:text-[var(--color-primary)]"
                            >
                              {creator.displayName}
                            </Link>
                            {creator.verified && <VerifiedCrest />}
                          </div>
                          <p className="text-xs text-[var(--ink-secondary)] truncate">
                            @{creator.username} ·{" "}
                            {formatCompactNumber(creator.followerCount)}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          toggleFollow(creator.username, creator.displayName)
                        }
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] border cursor-pointer shrink-0 ${
                          isFollowing
                            ? "border-[var(--color-primary)]/40 bg-[var(--color-primary)]/12 text-[var(--color-primary)]"
                            : "border-[var(--border-subtle)] text-[var(--ink-secondary)]"
                        }`}
                      >
                        {isFollowing ? (
                          <UserCheck className="h-3 w-3" />
                        ) : (
                          <UserPlus className="h-3 w-3" />
                        )}
                        <span>{isFollowing ? "Following" : "Follow"}</span>
                      </button>
                    </div>

                    <p className="text-xs text-[var(--ink-secondary)] line-clamp-2">
                      {creator.bio}
                    </p>

                    <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                      <span className="text-xs text-[var(--ink-muted)] tabular-nums">
                        From{" "}
                        <strong className="text-[var(--ink-primary)]">
                          {formatInr(creator.tiers[0].priceInr)}/mo
                        </strong>
                      </span>
                      <Button
                        variant="gold"
                        size="sm"
                        onClick={() => openSubscriptionModal(creator)}
                      >
                        Subscribe
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
