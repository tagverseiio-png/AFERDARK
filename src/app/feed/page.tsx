"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  Flag,
  Heart,
  Lock,
  Maximize2,
  MessageCircle,
  Play,
  Sparkles,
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
  DevSampleBanner,
  ModalShell,
  VerifiedCrest,
} from "@/components/ui/Primitives";
import { EditorialMedia } from "@/components/ui/EditorialMedia";

export default function FeedPage() {
  const {
    likedPostIds,
    toggleLike,
    savedPostIds,
    toggleSave,
    subscribedCreatorUsernames,
    openSubscriptionModal,
    pushToast,
  } = useAfterdark();

  const [kindFilter, setKindFilter] = useState<"ALL" | MediaKind>("ALL");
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
    <div className="space-y-7 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="mb-2">
            <DevSampleBanner label="Content Publishing & Access UI" />
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl text-white">
            Editorial Feed
          </h1>
          <p className="mt-1 text-sm text-[#969696]">
            Multi-format creator dispatches with tier-gated previews and
            full-screen viewing.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["ALL", "IMAGE", "VIDEO", "REEL", "AUDIO", "TEXT"] as const).map(
            (kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => setKindFilter(kind)}
                className={`rounded-full px-3.5 py-1.5 text-xs border cursor-pointer transition-colors ${
                  kindFilter === kind
                    ? "border-[#C6A66B] bg-[#C6A66B] text-[#080808] font-medium"
                    : "border-white/10 bg-[#141414] text-[#969696] hover:text-white"
                }`}
              >
                {kind === "ALL" ? "All Formats" : kind}
              </button>
            )
          )}
        </div>
      </div>

      {/* Posts Stack */}
      <div className="space-y-6">
        {posts.map((post) => {
          const unlocked = isPostUnlocked(post);
          const liked = likedPostIds.includes(post.id);
          const saved = savedPostIds.includes(post.id);
          const creator = CREATORS.find((c) => c.id === post.creatorId);

          return (
            <article
              key={post.id}
              className="surface-card rounded-3xl overflow-hidden"
            >
              {/* Post Header */}
              <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <Avatar
                    name={post.creatorName}
                    artVariant={post.creatorArt}
                    verified={post.creatorVerified}
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/creator/${post.creatorUsername}`}
                        className="font-medium text-sm text-white hover:text-[#C6A66B] transition-colors"
                      >
                        {post.creatorName}
                      </Link>
                      {post.creatorVerified && <VerifiedCrest />}
                    </div>
                    <p className="text-xs text-[#969696]">
                      @{post.creatorUsername} · {post.creatorCity} ·{" "}
                      {post.publishedAt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      post.accessLevel === "PUBLIC"
                        ? "neutral"
                        : unlocked
                        ? "emerald"
                        : "gold"
                    }
                  >
                    {post.accessLevel === "PUBLIC"
                      ? "Public"
                      : post.accessLevel === "FOLLOWERS"
                      ? "Followers"
                      : unlocked
                      ? `${post.requiredTierName} Unlocked`
                      : `${post.requiredTierName} · ₹${post.requiredPriceInr}`}
                  </Badge>
                  <button
                    type="button"
                    aria-label="Report content"
                    onClick={() => setReportPost(post)}
                    className="p-2 text-[#969696] hover:text-white cursor-pointer"
                  >
                    <Flag className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Media Frame */}
              <div className="relative">
                <EditorialMedia
                  variant={post.artVariant}
                  blurred={!unlocked}
                  className={`${post.aspectClass ?? "aspect-video"} w-full max-h-[520px]`}
                  sublabel={`${post.mediaKind}${post.durationLabel ? ` · ${post.durationLabel}` : ""}`}
                  label={unlocked ? post.title : undefined}
                >
                  {/* Media Type Indicator */}
                  {unlocked && (
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      {post.mediaKind === "AUDIO" && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 border border-white/15 px-3 py-1 text-xs text-white">
                          <Volume2 className="h-3.5 w-3.5 text-[#C6A66B]" />
                          Lossless Audio · {post.durationLabel}
                        </span>
                      )}
                      {(post.mediaKind === "VIDEO" ||
                        post.mediaKind === "REEL") && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 border border-white/15 px-3 py-1 text-xs text-white">
                          <Play className="h-3.5 w-3.5 text-[#C6A66B]" />
                          {post.durationLabel}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setViewerPost(post)}
                        aria-label="Open full-screen viewer"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-black/70 border border-white/15 text-white hover:border-[#C6A66B] cursor-pointer"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {/* Audio Waveform Visual */}
                  {unlocked && post.mediaKind === "AUDIO" && (
                    <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 flex items-center justify-center gap-1.5 pointer-events-none">
                      {[28, 52, 36, 74, 48, 86, 62, 42, 70, 50, 34, 60, 44].map(
                        (h, i) => (
                          <span
                            key={i}
                            className="w-1.5 rounded-full bg-[#C6A66B]/70"
                            style={{ height: `${h}px` }}
                          />
                        )
                      )}
                    </div>
                  )}

                  {/* Locked Overlay */}
                  {!unlocked && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-black/45 backdrop-blur-sm">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A66B]/50 bg-[#080808]/90 text-[#C6A66B] mb-3">
                        <Lock className="h-5 w-5" />
                      </div>
                      <h3 className="font-editorial text-2xl text-white max-w-md">
                        {post.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#969696] max-w-sm">
                        Exclusive to {post.requiredTierName} subscribers of{" "}
                        {post.creatorName}. Signed media URLs unlock upon
                        membership verification.
                      </p>
                      {creator && (
                        <Button
                          variant="gold"
                          size="md"
                          className="mt-5"
                          onClick={() => openSubscriptionModal(creator)}
                        >
                          Unlock with {post.requiredTierName} ·{" "}
                          {formatInr(post.requiredPriceInr ?? 499)}/mo
                        </Button>
                      )}
                    </div>
                  )}
                </EditorialMedia>
              </div>

              {/* Caption & Actions */}
              <div className="p-5 space-y-4">
                <div className="space-y-1.5">
                  <h2 className="font-editorial text-2xl text-white">
                    {post.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#969696]">
                    {post.caption}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/[0.04] border border-white/[0.06] px-3 py-1 text-[11px] text-[#969696]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-3.5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleLike(post.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                        liked
                          ? "border-[#C6A66B]/45 bg-[#C6A66B]/12 text-[#C6A66B]"
                          : "border-white/10 text-[#969696] hover:text-white"
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${liked ? "fill-[#C6A66B]" : ""}`}
                      />
                      <span className="tabular-nums">
                        {post.likes + (liked ? 1 : 0)}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setViewerPost(post)}
                      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs border border-white/10 text-[#969696] hover:text-white cursor-pointer"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span className="tabular-nums">{post.comments}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleSave(post.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                        saved
                          ? "border-[#C6A66B]/45 bg-[#C6A66B]/12 text-[#C6A66B]"
                          : "border-white/10 text-[#969696] hover:text-white"
                      }`}
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${saved ? "fill-[#C6A66B]" : ""}`}
                      />
                      <span>{saved ? "Saved" : "Save"}</span>
                    </button>
                  </div>

                  <Button
                    variant="outline-gold"
                    size="sm"
                    onClick={() => setTipPost(post)}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Send Tip
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Full-Screen Content Viewer Modal */}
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
                className="aspect-[4/5] rounded-2xl w-full"
                sublabel={viewerPost.creatorCity}
                label={viewerPost.creatorName}
              />
            </div>
            <div className="md:col-span-5 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-[#969696]">
                  {viewerPost.caption}
                </p>
                <div className="border-t border-white/[0.08] pt-4 space-y-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#C6A66B]">
                    Member Comments
                  </p>
                  <div className="rounded-xl bg-[#0B0B0B] p-3 border border-white/[0.06] text-xs space-y-1">
                    <p className="text-white font-medium">@rohan.sound</p>
                    <p className="text-[#969696]">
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
                  className="flex-1 rounded-full border border-white/10 bg-[#0B0B0B] px-4 py-2.5 text-xs text-white focus:border-[#C6A66B] focus:outline-none"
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
            ? `Supporting ${tipPost.creatorName} · Transparent creator appreciation`
            : ""
        }
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs text-[#969696] leading-relaxed">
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
        <div className="space-y-3">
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
              className="w-full text-left rounded-xl border border-white/10 bg-[#0B0B0B] px-4 py-3 text-xs text-white hover:border-[#C6A66B] transition-colors cursor-pointer"
            >
              {reason}
            </button>
          ))}
        </div>
      </ModalShell>
    </div>
  );
}
