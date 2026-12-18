"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Flame,
  MapPin,
  Search,
  Sparkles,
  UserCheck,
  UserPlus,
} from "lucide-react";
import {
  CREATORS,
  CREATOR_CATEGORIES,
  LAUNCH_CITIES,
  formatCompactNumber,
  formatInr,
} from "@/mocks/afterdark-data";
import { useAfterdark } from "@/context/AfterdarkContext";
import {
  Avatar,
  Badge,
  Button,
  DevSampleBanner,
  SkeletonCard,
  VerifiedCrest,
} from "@/components/ui/Primitives";
import { EditorialMedia } from "@/components/ui/EditorialMedia";

export default function DiscoverPage() {
  const { followedUsernames, toggleFollow, openSubscriptionModal } =
    useAfterdark();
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
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <DevSampleBanner label="Social Discovery Engine UI" />
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl text-white">
            Discover Creators
          </h1>
          <p className="mt-1.5 text-sm text-[#969696] max-w-2xl">
            Curated across Fashion, Movement, 35mm Film, Visual Art, and Sound
            — tailored by legitimate interest signals and consent-based city
            discovery.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPreviewSkeleton((v) => !v)}
          className="self-start md:self-auto rounded-full border border-white/10 bg-[#141414] px-3.5 py-2 text-xs text-[#969696] hover:text-white cursor-pointer"
        >
          {previewSkeleton ? "Show Live Cards" : "Preview Skeleton State"}
        </button>
      </div>

      {/* Search & Controls */}
      <div className="surface-card rounded-3xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#C6A66B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by creator name, @handle, Mumbai, cinematography…"
              className="w-full rounded-full border border-white/10 bg-[#080808] pl-11 pr-4 py-3 text-sm text-white placeholder:text-[#969696]/70 focus:border-[#C6A66B] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["ALL", "TRENDING", "NEW"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTab(t)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium border transition-all cursor-pointer ${
                  activeTab === t
                    ? "border-[#C6A66B] bg-[#C6A66B] text-[#080808]"
                    : "border-white/10 bg-[#0B0B0B] text-[#969696] hover:text-white"
                }`}
              >
                {t === "TRENDING" && <Flame className="h-3.5 w-3.5" />}
                {t === "ALL" ? "All Curated" : t === "TRENDING" ? "Trending" : "New Voices"}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setLocationConsent((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs border transition-all cursor-pointer ${
                locationConsent
                  ? "border-[#C6A66B]/45 bg-[#C6A66B]/10 text-[#C6A66B]"
                  : "border-white/10 bg-[#0B0B0B] text-[#969696]"
              }`}
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>City Filter: {locationConsent ? "On (Consent)" : "Off"}</span>
            </button>
          </div>
        </div>

        {/* Category + City Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("ALL")}
            className={`rounded-full px-3.5 py-1.5 text-xs border cursor-pointer ${
              selectedCategory === "ALL"
                ? "border-white/30 bg-white/10 text-white"
                : "border-white/[0.06] text-[#969696] hover:text-white"
            }`}
          >
            All Categories
          </button>
          {CREATOR_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs border cursor-pointer ${
                selectedCategory === cat
                  ? "border-[#C6A66B] bg-[#C6A66B]/12 text-[#C6A66B]"
                  : "border-white/[0.06] text-[#969696] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {locationConsent && (
          <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#969696] mr-1">
              Cities:
            </span>
            <button
              type="button"
              onClick={() => setSelectedCity("ALL")}
              className={`rounded-full px-3 py-1 text-xs cursor-pointer ${
                selectedCity === "ALL"
                  ? "bg-white/10 text-white"
                  : "text-[#969696] hover:text-white"
              }`}
            >
              All India Hubs
            </button>
            {LAUNCH_CITIES.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setSelectedCity(city)}
                className={`rounded-full px-3 py-1 text-xs cursor-pointer ${
                  selectedCity === city
                    ? "bg-[#C6A66B]/20 text-[#C6A66B]"
                    : "text-[#969696] hover:text-white"
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* AI Recommended Spotlight Strip */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#C6A66B]" />
            <h2 className="font-editorial text-2xl text-white">
              AI Recommended For You
            </h2>
          </div>
          <span className="text-xs text-[#969696]">
            Based on engagement & city preferences
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {CREATORS.slice(0, 2).map((creator) => (
            <div
              key={`ai-${creator.id}`}
              className="surface-card surface-card-hover rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-stretch"
            >
              <EditorialMedia
                variant={creator.artVariant}
                className="h-36 sm:h-auto sm:w-44 rounded-xl shrink-0"
                sublabel={creator.city}
              />
              <div className="flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/creator/${creator.username}`}
                        className="font-editorial text-xl text-white hover:text-[#C6A66B] transition-colors"
                      >
                        {creator.displayName}
                      </Link>
                      {creator.verified && <VerifiedCrest />}
                    </div>
                    {creator.isLive && <Badge variant="live">Live</Badge>}
                  </div>
                  <p className="text-xs text-[#C6A66B] mt-0.5">
                    {creator.aiMatchReason}
                  </p>
                  <p className="mt-2 text-xs text-[#969696] line-clamp-2">
                    {creator.bio}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-[#969696] tabular-nums">
                    {formatCompactNumber(creator.subscriberCount)} members
                  </span>
                  <div className="flex gap-2">
                    <Link href={`/creator/${creator.username}`}>
                      <Button variant="surface" size="sm">
                        Profile
                      </Button>
                    </Link>
                    <Button
                      variant="gold"
                      size="sm"
                      onClick={() => openSubscriptionModal(creator)}
                    >
                      Join · {formatInr(creator.tiers[0].priceInr)}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Creator Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-2xl text-white">
            Creator Directory ({filteredCreators.length})
          </h2>
        </div>

        {previewSkeleton ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <SkeletonCard key={n} />
            ))}
          </div>
        ) : filteredCreators.length === 0 ? (
          <div className="surface-card rounded-3xl p-12 text-center space-y-3">
            <p className="font-editorial text-2xl text-white">
              No creators match those filters
            </p>
            <p className="text-xs text-[#969696]">
              Reset your city or category chips to explore all verified creators.
            </p>
            <Button
              variant="outline-gold"
              size="sm"
              onClick={() => {
                setQuery("");
                setSelectedCategory("ALL");
                setSelectedCity("ALL");
                setActiveTab("ALL");
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredCreators.map((creator) => {
              const isFollowing = followedUsernames.includes(creator.username);
              return (
                <article
                  key={creator.id}
                  className="surface-card surface-card-hover rounded-3xl overflow-hidden flex flex-col"
                >
                  <Link href={`/creator/${creator.username}`} className="block">
                    <EditorialMedia
                      variant={creator.artVariant}
                      className="h-48"
                      sublabel={`${creator.city} · ${creator.category}`}
                    >
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                        {creator.isLive ? (
                          <Badge variant="live">Live Now</Badge>
                        ) : creator.isNew ? (
                          <Badge variant="gold">New Creator</Badge>
                        ) : (
                          <Badge variant="neutral">Verified</Badge>
                        )}
                      </div>
                    </EditorialMedia>
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <Avatar
                            name={creator.displayName}
                            artVariant={creator.artVariant}
                            isLive={creator.isLive}
                            verified={creator.verified}
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <Link
                                href={`/creator/${creator.username}`}
                                className="font-editorial text-xl text-white hover:text-[#C6A66B] transition-colors"
                              >
                                {creator.displayName}
                              </Link>
                              {creator.verified && <VerifiedCrest />}
                            </div>
                            <p className="text-xs text-[#969696]">
                              @{creator.username}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            toggleFollow(creator.username, creator.displayName)
                          }
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                            isFollowing
                              ? "border-[#C6A66B]/40 bg-[#C6A66B]/12 text-[#C6A66B]"
                              : "border-white/15 text-white hover:border-white/35"
                          }`}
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
                        </button>
                      </div>

                      <p className="text-xs leading-relaxed text-[#969696] line-clamp-2">
                        {creator.bio}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.08] pt-3.5">
                      <div className="text-xs text-[#969696] tabular-nums">
                        <span className="text-white font-medium">
                          {formatCompactNumber(creator.followerCount)}
                        </span>{" "}
                        followers · From{" "}
                        <span className="text-[#C6A66B] font-medium">
                          {formatInr(creator.tiers[0].priceInr)}/mo
                        </span>
                      </div>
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
