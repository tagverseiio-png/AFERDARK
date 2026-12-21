"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  CalendarClock,
  Flag,
  Heart,
  Image as ImageIcon,
  ListChecks,
  Lock,
  Maximize2,
  MessageCircle,
  MoreHorizontal,
  Play,
  Plus,
  Sparkles,
  Type,
  Volume2,
} from "lucide-react";
import {
  CREATORS,
  FEED_POSTS,
  formatInr,
} from "@/mocks/afterdark-data";
import type { FeedPost, MediaKind } from "@/types/afterdark";
import { useAfterdark } from "@/context/AfterdarkContext";
import {
  Avatar,
  Badge,
  Button,
  ModalShell,
  VerifiedCrest,
} from "@/components/ui/Primitives";
import { EditorialMedia } from "@/components/ui/EditorialMedia";

export default function FeedPage() {
  const {
    viewMode,
    likedPostIds,
    toggleLike,
    savedPostIds,
    toggleSave,
    subscribedCreatorUsernames,
    openSubscriptionModal,
    pushToast,
  } = useAfterdark();
  const isMobileView = viewMode === "mobile";

  const [kindFilter, setKindFilter] = useState<"ALL" | MediaKind>("ALL");
  const [inlineDraft, setInlineDraft] = useState("");
  const [viewerPost, setViewerPost] = useState<FeedPost | null>(null);
  const [reportPost, setReportPost] = useState<FeedPost | null>(null);
  const [tipPost, setTipPost] = useState<FeedPost | null>(null);
  const [commentInput, setCommentInput] = useState("");

  const posts = useMemo(() => {
    return FEED_POSTS.filter(
      (p) => kindFilter === "ALL" || p.mediaKind === kindFilter
    );
  }, [kindFilter]);

  const isPostUnlocked = (post: FeedPost) => {
    if (post.accessLevel === "PUBLIC" || post.accessLevel === "FOLLOWERS") {
      return true;
    }
    return subscribedCreatorUsernames.includes(post.creatorUsername);
  };

  return (
    <div className="space-y-4">
      {/* Instagram-style Mobile Stories / Live Creator Rings */}
      {isMobileView && (
        <section
          aria-label="Creator stories and live circles"
          className="-mx-3 px-3 pb-2.5 border-b border-[var(--border-subtle)] flex items-center gap-3.5 overflow-x-auto no-scrollbar"
        >
          <Link
            href="/compose"
            className="flex flex-col items-center gap-1.5 shrink-0"
          >
            <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-[var(--color-primary)] bg-[var(--bg-card)] text-[var(--ink-primary)]">
              <Plus className="h-5 w-5 text-[var(--color-primary)]" />
            </div>
            <span className="text-[11px] text-[var(--ink-secondary)]">
              Your Post
            </span>
          </Link>

          {CREATORS.map((creator) => (
            <Link
              key={`story-${creator.id}`}
              href={creator.isLive ? "/live" : `/creator/${creator.username}`}
              className="flex flex-col items-center gap-1.5 shrink-0 max-w-[66px]"
            >
              <div
                className={`rounded-full p-[2px] ${
                  creator.isLive
                    ? "bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-accent)]"
                    : "bg-[var(--border-strong)]"
                }`}
              >
                <div className="rounded-full bg-[var(--bg-canvas)] p-[2px]">
                  <Avatar
                    name={creator.displayName}
                    artVariant={creator.artVariant}
                    imageUrl={creator.avatarUrl}
                    size="md"
                    isLive={creator.isLive}
                  />
                </div>
              </div>
              <span className="text-[11px] text-[var(--ink-primary)] truncate w-full text-center">
                {creator.displayName.split(" ")[0]}
              </span>
            </Link>
          ))}
        </section>
      )}

      {/* Top Sticky Header + Inline Compose (Desktop View) */}
      <div
        className={`surface-card rounded-2xl overflow-hidden ${
          isMobileView ? "hidden" : ""
        }`}
      >
        <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between">
          <h1 className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
            Home
          </h1>
          <Link
            href="/studio"
            className="text-xs text-[var(--color-primary)] hover:underline"
          >
            Creator Studio
          </Link>
        </div>

        <div className="p-4 space-y-3">
          <div className="flex items-start gap-3">
            <textarea
              rows={2}
              value={inlineDraft}
              onChange={(e) => setInlineDraft(e.target.value)}
              placeholder="Compose new post…"
              className="w-full resize-none bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
            />
          </div>
          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
            <div className="flex items-center gap-3 text-[var(--ink-secondary)]">
              <Link href="/compose" title="Add Media" className="hover:text-[var(--color-primary)]">
                <ImageIcon className="h-4 w-4" />
              </Link>
              <Link href="/compose" title="Schedule" className="hover:text-[var(--color-primary)]">
                <CalendarClock className="h-4 w-4" />
              </Link>
              <Link href="/compose" title="Poll" className="hover:text-[var(--color-primary)]">
                <ListChecks className="h-4 w-4" />
              </Link>
              <Link href="/compose" title="Text Formatting" className="hover:text-[var(--color-primary)]">
                <Type className="h-4 w-4" />
              </Link>
            </div>

            {inlineDraft.trim() ? (
              <Button
                variant="gold"
                size="sm"
                onClick={() => {
                  pushToast("Post Staged (UI Preview)", inlineDraft.trim());
                  setInlineDraft("");
                }}
              >
                Post
              </Button>
            ) : (
              <Link href="/compose">
                <Button variant="outline-gold" size="sm">
                  Full Composer
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Filter Pills (horizontal scroll on mobile) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(["ALL", "IMAGE", "VIDEO", "REEL", "AUDIO", "TEXT"] as const).map(
          (kind) => (
            <button
              key={kind}
              type="button"
              onClick={() => setKindFilter(kind)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                kindFilter === kind
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {kind === "ALL" ? "All" : kind}
            </button>
          )
        )}
      </div>

      {/* Mobile & Tablet Horizontal Creator Suggestions */}
      <section className={`${isMobileView ? "block" : "xl:hidden"} space-y-2.5`}>
        <div className="flex items-center justify-between px-0.5">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
            Suggested Creators
          </span>
          <Link
            href="/discover"
            className="text-xs font-medium text-[var(--color-primary)]"
          >
            Discover all →
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-3 px-3 sm:mx-0 sm:px-0">
          {CREATORS.slice(0, 4).map((creator) => (
            <div
              key={`mob-sug-${creator.id}`}
              className="w-64 shrink-0 rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)]"
            >
              <Link href={`/creator/${creator.username}`} className="block">
                <EditorialMedia
                  variant={creator.artVariant}
                  imageUrl={creator.coverUrl}
                  alt={creator.displayName}
                  className="h-24"
                >
                  <div className="absolute top-2 left-2">
                    <span className="rounded-md bg-[#100B12]/75 border border-[#F1B9CB]/25 px-2 py-0.5 text-[10px] font-medium text-[#F1B9CB]">
                      From {formatInr(creator.tiers[0].priceInr)}
                    </span>
                  </div>
                </EditorialMedia>
              </Link>
              <div className="px-3 pb-3 -mt-6 relative z-10 flex items-end gap-2.5">
                <div className="rounded-full bg-[var(--bg-card)] p-0.5">
                  <Avatar
                    name={creator.displayName}
                    artVariant={creator.artVariant}
                    imageUrl={creator.avatarUrl}
                    size="sm"
                    isLive={creator.isLive}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <Link
                      href={`/creator/${creator.username}`}
                      className="text-xs font-semibold text-[var(--ink-primary)] truncate"
                    >
                      {creator.displayName}
                    </Link>
                    {creator.verified && <VerifiedCrest />}
                  </div>
                  <p className="text-[11px] text-[var(--ink-secondary)] truncate">
                    @{creator.username}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openSubscriptionModal(creator)}
                  className="rounded-full bg-[var(--color-primary)] px-2.5 py-1 text-[10px] font-semibold text-white shrink-0 cursor-pointer"
                >
                  Join
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Feed Cards */}
      <div className="space-y-4">
        {posts.map((post) => {
          const unlocked = isPostUnlocked(post);
          const liked = likedPostIds.includes(post.id);
          const saved = savedPostIds.includes(post.id);
          const creator = CREATORS.find((c) => c.id === post.creatorId);

          return (
            <article
              key={post.id}
              className={`surface-card overflow-hidden ${
                isMobileView
                  ? "-mx-3 rounded-none border-x-0"
                  : "rounded-2xl"
              }`}
            >
              <div className="flex items-start sm:items-center justify-between gap-2 px-3.5 sm:px-4 py-3.5">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <Avatar
                    name={post.creatorName}
                    artVariant={post.creatorArt}
                    imageUrl={post.creatorAvatarUrl}
                    verified={post.creatorVerified}
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/creator/${post.creatorUsername}`}
                        className="font-semibold text-sm text-[var(--ink-primary)] hover:text-[var(--color-primary)] transition-colors truncate"
                      >
                        {post.creatorName}
                      </Link>
                      {post.creatorVerified && <VerifiedCrest />}
                    </div>
                    <p className="text-xs text-[var(--ink-secondary)] truncate">
                      @{post.creatorUsername} · {post.creatorCity} · {post.publishedAt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-[var(--ink-muted)] shrink-0">
                  <Badge
                    variant={
                      post.accessLevel === "PUBLIC"
                        ? "neutral"
                        : unlocked
                        ? "emerald"
                        : "gold"
                    }
                    className="hidden sm:inline-flex"
                  >
                    {post.accessLevel === "PUBLIC"
                      ? "Public"
                      : post.accessLevel === "FOLLOWERS"
                      ? "Followers"
                      : unlocked
                      ? `${post.requiredTierName}`
                      : `${post.requiredTierName} · ₹${post.requiredPriceInr}`}
                  </Badge>
                  <button
                    type="button"
                    aria-label="Report or options"
                    onClick={() => setReportPost(post)}
                    className="p-1.5 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--ink-secondary)] cursor-pointer"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="px-4 pb-3 space-y-1.5">
                <h2 className="font-editorial text-2xl text-[var(--ink-primary)]">
                  {post.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {post.caption}
                </p>
              </div>

              <div className="relative">
                <EditorialMedia
                  variant={post.artVariant}
                  imageUrl={post.imageUrl}
                  alt={post.title}
                  blurred={!unlocked}
                  className={`${post.aspectClass ?? "aspect-video"} w-full max-h-[480px]`}
                  sublabel={`${post.mediaKind}${post.durationLabel ? ` · ${post.durationLabel}` : ""}`}
                >
                  {unlocked && (
                    <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
                      {post.mediaKind === "AUDIO" && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#100B12]/80 border border-[#F1B9CB]/25 px-3 py-1 text-xs text-white">
                          <Volume2 className="h-3.5 w-3.5 text-[#F1B9CB]" />
                          {post.durationLabel}
                        </span>
                      )}
                      {(post.mediaKind === "VIDEO" ||
                        post.mediaKind === "REEL") && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#100B12]/80 border border-[#F1B9CB]/25 px-3 py-1 text-xs text-white">
                          <Play className="h-3.5 w-3.5 text-[#F1B9CB]" />
                          {post.durationLabel}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setViewerPost(post)}
                        aria-label="Open full-screen viewer"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#100B12]/80 border border-[#F1B9CB]/25 text-white hover:border-[#C02E62] cursor-pointer"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {unlocked && post.mediaKind === "AUDIO" && (
                    <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 flex items-center justify-center gap-1.5 pointer-events-none">
                      {[28, 52, 36, 74, 48, 86, 62, 42, 70, 50, 34, 60, 44].map(
                        (h, i) => (
                          <span
                            key={i}
                            className="w-1.5 rounded-full bg-[#F1B9CB]/75"
                            style={{ height: `${h}px` }}
                          />
                        )
                      )}
                    </div>
                  )}

                  {!unlocked && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#100B12]/55 backdrop-blur-sm">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F1B9CB]/40 bg-[#24101D] text-[#F1B9CB] mb-3">
                        <Lock className="h-5 w-5" />
                      </div>
                      <h3 className="font-editorial text-2xl text-white max-w-md">
                        {post.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#F1B9CB]/85 max-w-sm">
                        Subscribe to {post.creatorName}’s {post.requiredTierName}{" "}
                        tier to unlock signed media access.
                      </p>
                      {creator && (
                        <Button
                          variant="gold"
                          size="md"
                          className="mt-4"
                          onClick={() => openSubscriptionModal(creator)}
                        >
                          Unlock · {formatInr(post.requiredPriceInr ?? 499)}/mo
                        </Button>
                      )}
                    </div>
                  )}
                </EditorialMedia>
              </div>

              {/* Action Bar */}
              <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleLike(post.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                      liked
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)]/14 text-[var(--color-primary)]"
                        : "border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${liked ? "fill-[#C02E62]" : ""}`}
                    />
                    <span className="tabular-nums">
                      {post.likes + (liked ? 1 : 0)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setViewerPost(post)}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span className="tabular-nums">{post.comments}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTipPost(post)}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--color-primary)] cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                    <span>Send Tip</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Report post"
                    onClick={() => setReportPost(post)}
                    className="p-2 rounded-full text-[var(--ink-muted)] hover:text-[var(--color-primary)] cursor-pointer"
                  >
                    <Flag className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSave(post.id)}
                    aria-label="Bookmark post"
                    className={`p-2 rounded-full transition-colors cursor-pointer ${
                      saved
                        ? "text-[var(--color-primary)]"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    <Bookmark
                      className={`h-4 w-4 ${saved ? "fill-[#C02E62]" : ""}`}
                    />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Full-Screen Content Viewer */}
      <ModalShell
        open={Boolean(viewerPost)}
        onClose={() => setViewerPost(null)}
        title={viewerPost?.title ?? ""}
        subtitle={
          viewerPost
            ? `@${viewerPost.creatorUsername} · ${viewerPost.mediaKind}`
            : ""
        }
        maxWidth="max-w-4xl"
      >
        {viewerPost && (
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <EditorialMedia
                variant={viewerPost.artVariant}
                imageUrl={viewerPost.imageUrl}
                alt={viewerPost.title}
                className="aspect-[4/5] rounded-2xl w-full"
                sublabel={viewerPost.creatorCity}
                label={viewerPost.creatorName}
              />
            </div>
            <div className="md:col-span-5 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {viewerPost.caption}
                </p>
                <div className="border-t border-[var(--border-subtle)] pt-4 space-y-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-primary)]">
                    Member Comments
                  </p>
                  <div className="rounded-xl bg-[var(--bg-canvas)] p-3 border border-[var(--border-subtle)] text-xs space-y-1">
                    <p className="text-[var(--ink-primary)] font-medium">
                      @rohan.sound
                    </p>
                    <p className="text-[var(--ink-secondary)]">
                      The lighting discipline on this shoot is immaculate.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  placeholder="Add an editorial note…"
                  className="flex-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                />
                <Button
                  variant="gold"
                  size="sm"
                  onClick={() => {
                    if (!commentInput.trim()) return;
                    pushToast("Comment Posted (UI Preview)", commentInput);
                    setCommentInput("");
                  }}
                >
                  Post
                </Button>
              </div>
            </div>
          </div>
        )}
      </ModalShell>

      {/* Permitted Tip Modal */}
      <ModalShell
        open={Boolean(tipPost)}
        onClose={() => setTipPost(null)}
        title="Send Permitted Tip"
        subtitle={
          tipPost
            ? `Supporting ${tipPost.creatorName} · Transparent appreciation`
            : ""
        }
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
            Tips are voluntary appreciation for published work and do not imply
            guaranteed personal attention. Gateway settlement activates after
            payment-provider approval.
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {[100, 250, 500].map((amt) => (
              <Button
                key={amt}
                variant="surface"
                onClick={() => {
                  pushToast(
                    `Tip Preview · ${formatInr(amt)}`,
                    `Prepared for ${tipPost?.creatorName}`
                  );
                  setTipPost(null);
                }}
              >
                {formatInr(amt)}
              </Button>
            ))}
          </div>
        </div>
      </ModalShell>

      {/* Report / Copyright Modal */}
      <ModalShell
        open={Boolean(reportPost)}
        onClose={() => setReportPost(null)}
        title="Report Content or Copyright"
        subtitle="Trust & Safety Review Queue"
        maxWidth="max-w-md"
      >
        <div className="space-y-2.5">
          {[
            "Non-consensual or policy violation",
            "Copyright / DMCA ownership complaint",
            "Impersonation or misleading identity",
            "Spam or prohibited solicitation",
          ].map((reason) => (
            <button
              key={reason}
              type="button"
              onClick={() => {
                pushToast("Report Queued for Moderator Review", reason);
                setReportPost(null);
              }}
              className="w-full text-left rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-xs text-[var(--ink-primary)] hover:border-[var(--color-primary)] transition-colors cursor-pointer"
            >
              {reason}
            </button>
          ))}
        </div>
      </ModalShell>
    </div>
  );
}
