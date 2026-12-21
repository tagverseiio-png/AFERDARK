"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Search, SlidersHorizontal, Users } from "lucide-react";
import { CREATORS, FEED_POSTS } from "@/mocks/afterdark-data";
import { useAfterdark } from "@/context/AfterdarkContext";
import { Avatar, Button, VerifiedCrest, cn } from "@/components/ui/Primitives";
import { EditorialMedia } from "@/components/ui/EditorialMedia";

type ListKey = "Fans" | "Following" | "Purchased" | "Restricted" | "Blocked";
type StatusFilter = "All" | "Active" | "Expired" | "Restricted" | "Blocked";

export default function CollectionsPage() {
  const {
    viewMode,
    followedUsernames,
    savedPostIds,
    subscribedCreatorUsernames,
    pushToast,
  } = useAfterdark();
  const isMobileView = viewMode === "mobile";

  const [leftTab, setLeftTab] = useState<"LISTS" | "BOOKMARKS">("LISTS");
  const [selectedList, setSelectedList] = useState<ListKey>("Following");
  const [rightTab, setRightTab] = useState<"USERS" | "POSTS">("USERS");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [mobilePane, setMobilePane] = useState<"LISTS" | "DETAIL">("LISTS");

  const listMeta: { key: ListKey; count: number; emptyLabel: string }[] = [
    { key: "Fans", count: 4, emptyLabel: "4 fans" },
    {
      key: "Following",
      count: followedUsernames.length,
      emptyLabel: `${followedUsernames.length} creators`,
    },
    {
      key: "Purchased",
      count: subscribedCreatorUsernames.length,
      emptyLabel: `${subscribedCreatorUsernames.length} memberships`,
    },
    { key: "Restricted", count: 0, emptyLabel: "empty" },
    { key: "Blocked", count: 0, emptyLabel: "empty" },
  ];

  const listCreators = useMemo(() => {
    if (selectedList === "Following") {
      return CREATORS.filter((c) => followedUsernames.includes(c.username));
    }
    if (selectedList === "Purchased") {
      return CREATORS.filter((c) =>
        subscribedCreatorUsernames.includes(c.username)
      );
    }
    if (selectedList === "Fans") {
      return CREATORS.slice(2, 6);
    }
    return [];
  }, [selectedList, followedUsernames, subscribedCreatorUsernames]);

  const savedPosts = useMemo(
    () => FEED_POSTS.filter((p) => savedPostIds.includes(p.id)),
    [savedPostIds]
  );

  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden min-h-[540px]",
        isMobileView ? "flex flex-col" : "grid lg:grid-cols-12 lg:min-h-[620px]"
      )}
    >
      {/* Middle Pane: Collections & Lists */}
      <div
        className={cn(
          "flex-col",
          isMobileView
            ? mobilePane === "LISTS"
              ? "flex flex-1"
              : "hidden"
            : cn(
                "lg:col-span-4 lg:border-r border-[var(--border-subtle)]",
                mobilePane === "LISTS" ? "flex" : "hidden lg:flex"
              )
        )}
      >
        <div className="px-4 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Link
              href="/feed"
              className="p-1 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <h1 className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--ink-primary)]">
              Collections
            </h1>
          </div>
          <button
            type="button"
            onClick={() =>
              pushToast(
                "Create Custom List",
                "Custom list dialog ready in Phase 2."
              )
            }
            aria-label="New collection list"
            className="p-1.5 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--ink-secondary)] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 border-b border-[var(--border-subtle)] text-xs font-semibold uppercase tracking-wider">
          <button
            type="button"
            onClick={() => setLeftTab("LISTS")}
            className={cn(
              "py-3 border-b-2 transition-colors cursor-pointer",
              leftTab === "LISTS"
                ? "border-[var(--color-primary)] text-[var(--ink-primary)]"
                : "border-transparent text-[var(--ink-muted)]"
            )}
          >
            User Lists
          </button>
          <button
            type="button"
            onClick={() => {
              setLeftTab("BOOKMARKS");
              setRightTab("POSTS");
              setMobilePane("DETAIL");
            }}
            className={cn(
              "py-3 border-b-2 transition-colors cursor-pointer",
              leftTab === "BOOKMARKS"
                ? "border-[var(--color-primary)] text-[var(--ink-primary)]"
                : "border-transparent text-[var(--ink-muted)]"
            )}
          >
            Bookmarks ({savedPosts.length})
          </button>
        </div>

        <div className="px-4 py-2.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] border-b border-[var(--border-subtle)]">
          <span>Custom Order</span>
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </div>

        <div className="divide-y divide-[var(--border-subtle)]">
          {listMeta.map((item) => {
            const active = selectedList === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setSelectedList(item.key);
                  setLeftTab("LISTS");
                  setRightTab("USERS");
                  setMobilePane("DETAIL");
                }}
                className={cn(
                  "w-full text-left px-4 py-3.5 transition-colors cursor-pointer flex items-center justify-between",
                  active
                    ? "bg-[var(--bg-elevated)] border-l-2 border-l-[var(--color-primary)]"
                    : "hover:bg-[var(--bg-elevated)]/40"
                )}
              >
                <div>
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    {item.key}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    {item.emptyLabel}
                  </p>
                </div>
                <span
                  className={cn(
                    "text-xs text-[var(--color-primary)]",
                    !isMobileView && "lg:hidden"
                  )}
                >
                  Open →
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Pane: Selected List Users / Bookmarked Posts */}
      <div
        className={cn(
          "flex-col bg-[var(--bg-canvas)]/40",
          isMobileView
            ? mobilePane === "DETAIL"
              ? "flex flex-1"
              : "hidden"
            : cn(
                "lg:col-span-8",
                mobilePane === "DETAIL" ? "flex" : "hidden lg:flex"
              )
        )}
      >
        <div className="px-4 sm:px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Back to lists"
              onClick={() => setMobilePane("LISTS")}
              className={cn(
                "p-1.5 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--ink-primary)] cursor-pointer",
                !isMobileView && "lg:hidden"
              )}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--ink-primary)]">
              {leftTab === "BOOKMARKS" ? "Saved Bookmarks" : selectedList}
            </h2>
          </div>
          <Search className="h-4 w-4 text-[var(--ink-muted)]" />
        </div>

        <div className="grid grid-cols-2 border-b border-[var(--border-subtle)] text-xs font-semibold uppercase tracking-wider">
          <button
            type="button"
            onClick={() => setRightTab("USERS")}
            className={cn(
              "py-3 border-b-2 transition-colors cursor-pointer",
              rightTab === "USERS"
                ? "border-[var(--color-primary)] text-[var(--ink-primary)]"
                : "border-transparent text-[var(--ink-muted)]"
            )}
          >
            Users
          </button>
          <button
            type="button"
            onClick={() => setRightTab("POSTS")}
            className={cn(
              "py-3 border-b-2 transition-colors cursor-pointer",
              rightTab === "POSTS"
                ? "border-[var(--color-primary)] text-[var(--ink-primary)]"
                : "border-transparent text-[var(--ink-muted)]"
            )}
          >
            Posts ({savedPosts.length})
          </button>
        </div>

        <div className="px-4 sm:px-5 py-3 flex gap-2 overflow-x-auto no-scrollbar border-b border-[var(--border-subtle)]">
          {(["All", "Active", "Expired", "Restricted", "Blocked"] as const).map(
            (filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setStatusFilter(filter)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer",
                  statusFilter === filter
                    ? "bg-[var(--color-primary)]/18 text-[var(--color-primary)] font-semibold border border-[var(--color-primary)]/40"
                    : "bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--ink-secondary)]"
                )}
              >
                {filter}
              </button>
            )
          )}
        </div>

        <div className="p-4 sm:p-5 flex-1">
          {rightTab === "POSTS" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {savedPosts.map((post) => (
                <Link
                  key={post.id}
                  href="/feed"
                  className="surface-card surface-card-hover rounded-2xl overflow-hidden block"
                >
                  <EditorialMedia
                    variant={post.artVariant}
                    imageUrl={post.imageUrl}
                    alt={post.title}
                    className="h-36"
                    sublabel={post.creatorName}
                  />
                  <div className="p-3.5">
                    <p className="font-editorial text-lg text-[var(--ink-primary)] line-clamp-1">
                      {post.title}
                    </p>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      @{post.creatorUsername} · {post.mediaKind}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : listCreators.length === 0 ? (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center gap-2">
              <Users className="h-8 w-8 text-[var(--ink-muted)]" />
              <p className="text-sm text-[var(--ink-secondary)]">
                No users in {selectedList} yet
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {listCreators.map((creator) => (
                <div
                  key={creator.id}
                  className="surface-card rounded-2xl p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar
                      name={creator.displayName}
                      artVariant={creator.artVariant}
                      imageUrl={creator.avatarUrl}
                      verified={creator.verified}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <Link
                          href={`/creator/${creator.username}`}
                          className="text-sm font-semibold text-[var(--ink-primary)] truncate hover:text-[var(--color-primary)]"
                        >
                          {creator.displayName}
                        </Link>
                        {creator.verified && <VerifiedCrest />}
                      </div>
                      <p className="text-xs text-[var(--ink-secondary)] truncate">
                        @{creator.username} · {creator.city}
                      </p>
                    </div>
                  </div>
                  <Link href={`/creator/${creator.username}`}>
                    <Button variant="surface" size="sm">
                      View
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
