"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Ban,
  Flag,
  Paperclip,
  Plus,
  Search,
  Send,
  ShieldAlert,
} from "lucide-react";
import { MESSAGE_THREADS } from "@/mocks/afterdark-data";
import { useAfterdark } from "@/context/AfterdarkContext";
import {
  Avatar,
  Button,
  VerifiedCrest,
  cn,
} from "@/components/ui/Primitives";

export default function MessagesPage() {
  const { viewMode, pushToast } = useAfterdark();
  const isMobileView = viewMode === "mobile";
  const [threads, setThreads] = useState(MESSAGE_THREADS);
  const [boxTab, setBoxTab] = useState<"INBOX" | "REQUESTS">("INBOX");
  const [activeId, setActiveId] = useState(MESSAGE_THREADS[0].id);
  const [mobilePane, setMobilePane] = useState<"LIST" | "CHAT">("LIST");
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");

  const visibleThreads = useMemo(
    () =>
      threads.filter((t) => {
        const matchTab =
          boxTab === "REQUESTS" ? Boolean(t.isRequest) : !t.isRequest;
        const matchQ =
          !search.trim() ||
          t.participantName.toLowerCase().includes(search.toLowerCase());
        return matchTab && matchQ;
      }),
    [threads, boxTab, search]
  );

  const activeThread =
    threads.find((t) => t.id === activeId) ?? visibleThreads[0] ?? threads[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !activeThread) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              lastTimestamp: "Just now",
              messages: [
                ...t.messages,
                {
                  id: `local-${Date.now()}`,
                  sender: "me",
                  text: draft.trim(),
                  timestamp: "Just now",
                },
              ],
            }
          : t
      )
    );
    setDraft("");
  };

  return (
    <div
      className={cn(
        "surface-card rounded-2xl overflow-hidden",
        isMobileView
          ? "flex flex-col h-[calc(100dvh-10rem)] min-h-[520px]"
          : "grid lg:grid-cols-12 h-[calc(100dvh-10rem)] min-h-[520px] lg:h-[640px]"
      )}
    >
      {/* Left Conversations List */}
      <div
        className={cn(
          "flex-col min-h-0",
          isMobileView
            ? mobilePane === "LIST"
              ? "flex flex-1"
              : "hidden"
            : cn(
                "lg:col-span-4 lg:border-r border-[var(--border-subtle)]",
                mobilePane === "LIST" ? "flex" : "hidden lg:flex"
              )
        )}
      >
        <div className="px-4 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <Link
              href="/feed"
              className="p-1 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <h1 className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--ink-primary)]">
              Messages
            </h1>
          </div>
          <Plus className="h-4 w-4 text-[var(--ink-secondary)]" />
        </div>

        <div className="p-3 border-b border-[var(--border-subtle)] space-y-2.5 shrink-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--ink-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations…"
              className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] pl-8 pr-3 py-2 text-xs text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
            />
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                setBoxTab("INBOX");
                const firstInbox = threads.find((t) => !t.isRequest);
                if (firstInbox) setActiveId(firstInbox.id);
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer ${
                boxTab === "INBOX"
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-[var(--bg-canvas)] text-[var(--ink-secondary)]"
              }`}
            >
              All ({threads.filter((t) => !t.isRequest).length})
            </button>
            <button
              type="button"
              onClick={() => {
                setBoxTab("REQUESTS");
                const firstReq = threads.find((t) => t.isRequest);
                if (firstReq) setActiveId(firstReq.id);
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer ${
                boxTab === "REQUESTS"
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-[var(--bg-canvas)] text-[var(--ink-secondary)]"
              }`}
            >
              Requests ({threads.filter((t) => t.isRequest).length})
            </button>
          </div>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] overflow-y-auto flex-1">
          {visibleThreads.map((thread) => {
            const selected = thread.id === activeThread?.id;
            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => {
                  setActiveId(thread.id);
                  setMobilePane("CHAT");
                }}
                className={`w-full text-left p-3.5 flex items-start gap-3 transition-colors cursor-pointer ${
                  selected
                    ? "bg-[var(--bg-elevated)] border-l-2 border-l-[var(--color-primary)]"
                    : "hover:bg-[var(--bg-elevated)]/40"
                }`}
              >
                <Avatar
                  name={thread.participantName}
                  artVariant={thread.participantArt}
                  imageUrl={thread.participantAvatarUrl}
                  verified={thread.verified}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                      {thread.participantName}
                    </span>
                    <span className="text-[11px] text-[var(--ink-muted)] shrink-0">
                      {thread.lastTimestamp}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-secondary)] truncate mt-0.5">
                    {thread.messages[thread.messages.length - 1]?.text}
                  </p>
                </div>
                {thread.unreadCount > 0 && (
                  <span className="h-2 w-2 rounded-full bg-[var(--color-primary)] mt-2 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Chat Thread */}
      <div
        className={cn(
          "flex-col justify-between bg-[var(--bg-canvas)]/45 min-h-0",
          isMobileView
            ? mobilePane === "CHAT"
              ? "flex flex-1"
              : "hidden"
            : cn(
                "lg:col-span-8",
                mobilePane === "CHAT" ? "flex" : "hidden lg:flex"
              )
        )}
      >
        {activeThread && (
          <>
            <div className="px-3.5 sm:px-5 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  aria-label="Back to conversations"
                  onClick={() => setMobilePane("LIST")}
                  className={cn(
                    "p-1.5 rounded-full hover:bg-[var(--bg-elevated)] text-[var(--ink-primary)] cursor-pointer shrink-0",
                    !isMobileView && "lg:hidden"
                  )}
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <Avatar
                  name={activeThread.participantName}
                  artVariant={activeThread.participantArt}
                  imageUrl={activeThread.participantAvatarUrl}
                  size="sm"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-[var(--ink-primary)] truncate">
                      {activeThread.participantName}
                    </span>
                    {activeThread.verified && <VerifiedCrest />}
                  </div>
                  <p className="text-[11px] text-[var(--ink-secondary)] truncate">
                    {activeThread.permissionNote}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    pushToast("Reported Thread", activeThread.participantHandle)
                  }
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Report</span>
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() =>
                    pushToast("User Blocked (UI Preview)", activeThread.participantHandle)
                  }
                >
                  <Ban className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Block</span>
                </Button>
              </div>
            </div>

            {activeThread.isRequest && (
              <div className="mx-4 mt-3 rounded-2xl border border-[var(--color-primary)]/40 bg-[var(--color-primary)]/10 p-3 flex flex-wrap items-center justify-between gap-2 shrink-0">
                <p className="text-xs text-[var(--ink-primary)]">
                  Message request from {activeThread.participantHandle}.
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="gold"
                    size="sm"
                    onClick={() => {
                      setThreads((prev) =>
                        prev.map((t) =>
                          t.id === activeThread.id
                            ? { ...t, isRequest: false }
                            : t
                        )
                      );
                      setBoxTab("INBOX");
                      pushToast("Message Request Accepted");
                    }}
                  >
                    Accept
                  </Button>
                  <Button
                    variant="surface"
                    size="sm"
                    onClick={() => {
                      setThreads((prev) =>
                        prev.filter((t) => t.id !== activeThread.id)
                      );
                      setMobilePane("LIST");
                      pushToast("Request Declined");
                    }}
                  >
                    Decline
                  </Button>
                </div>
              </div>
            )}

            <div className="flex-1 p-4 sm:p-5 space-y-4 overflow-y-auto min-h-0">
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--ink-muted)] text-center">
                <ShieldAlert className="h-3.5 w-3.5 text-[var(--color-primary)] shrink-0" />
                <span>
                  Rate-limited & transparent · Paid access never guarantees SLA
                </span>
              </div>

              {activeThread.messages.map((msg) => {
                const mine = msg.sender === "me";
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      mine ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] sm:max-w-md rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                        mine
                          ? "bg-[var(--color-primary)] text-white font-medium"
                          : "bg-[var(--bg-card)] text-[var(--ink-primary)] border border-[var(--border-subtle)]"
                      }`}
                    >
                      <p>{msg.text}</p>
                      {msg.attachmentLabel && (
                        <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-black/20 px-2.5 py-1 text-[11px]">
                          <Paperclip className="h-3 w-3" />
                          <span className="truncate">{msg.attachmentLabel}</span>
                        </div>
                      )}
                    </div>
                    <span className="mt-1 text-[10px] text-[var(--ink-muted)]">
                      {msg.timestamp}
                    </span>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleSend}
              className="p-3 sm:p-4 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center gap-2 shrink-0"
            >
              <button
                type="button"
                aria-label="Attach media"
                onClick={() =>
                  pushToast(
                    "Media Attachment",
                    "Validated upload connects to signed object storage."
                  )
                }
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <Paperclip className="h-4 w-4" />
              </button>
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Write a message…"
                className="flex-1 min-w-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
              />
              <Button variant="gold" size="sm" type="submit" className="px-4 min-h-10 shrink-0">
                <Send className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Send</span>
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
