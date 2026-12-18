"use client";

import React, { useMemo, useState } from "react";
import {
  Ban,
  Flag,
  Paperclip,
  Send,
  ShieldAlert,
} from "lucide-react";
import { MESSAGE_THREADS } from "@/mocks/afterdark-data";
import { useAfterdark } from "@/context/AfterdarkContext";
import {
  Avatar,
  Button,
  DevSampleBanner,
  VerifiedCrest,
} from "@/components/ui/Primitives";

export default function MessagesPage() {
  const { pushToast } = useAfterdark();
  const [threads, setThreads] = useState(MESSAGE_THREADS);
  const [boxTab, setBoxTab] = useState<"INBOX" | "REQUESTS">("INBOX");
  const [activeId, setActiveId] = useState(MESSAGE_THREADS[0].id);
  const [draft, setDraft] = useState("");

  const visibleThreads = useMemo(
    () =>
      threads.filter((t) =>
        boxTab === "REQUESTS" ? Boolean(t.isRequest) : !t.isRequest
      ),
    [threads, boxTab]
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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="mb-2">
            <DevSampleBanner label="Private Messaging & Safety UI" />
          </div>
          <h1 className="font-editorial text-4xl text-white">
            Private Messages
          </h1>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141414] px-3.5 py-1.5 text-xs text-[#969696]">
          <ShieldAlert className="h-3.5 w-3.5 text-[#C6A66B]" />
          Anti-spam rate limit active · Paid access does not imply guaranteed SLA
        </span>
      </div>

      <div className="surface-card rounded-3xl overflow-hidden grid lg:grid-cols-12 min-h-[580px]">
        {/* Left Thread List */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/[0.08] flex flex-col">
          <div className="p-4 border-b border-white/[0.08] flex gap-2">
            <button
              type="button"
              onClick={() => {
                setBoxTab("INBOX");
                const firstInbox = threads.find((t) => !t.isRequest);
                if (firstInbox) setActiveId(firstInbox.id);
              }}
              className={`flex-1 rounded-full py-2 text-xs font-medium cursor-pointer ${
                boxTab === "INBOX"
                  ? "bg-[#C6A66B] text-[#080808]"
                  : "bg-[#0B0B0B] text-[#969696]"
              }`}
            >
              Inbox ({threads.filter((t) => !t.isRequest).length})
            </button>
            <button
              type="button"
              onClick={() => {
                setBoxTab("REQUESTS");
                const firstReq = threads.find((t) => t.isRequest);
                if (firstReq) setActiveId(firstReq.id);
              }}
              className={`flex-1 rounded-full py-2 text-xs font-medium cursor-pointer ${
                boxTab === "REQUESTS"
                  ? "bg-[#C6A66B] text-[#080808]"
                  : "bg-[#0B0B0B] text-[#969696]"
              }`}
            >
              Requests ({threads.filter((t) => t.isRequest).length})
            </button>
          </div>

          <div className="divide-y divide-white/[0.06] overflow-y-auto">
            {visibleThreads.map((thread) => {
              const selected = thread.id === activeThread?.id;
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => setActiveId(thread.id)}
                  className={`w-full text-left p-4 flex items-start gap-3 transition-colors cursor-pointer ${
                    selected ? "bg-[#C6A66B]/10" : "hover:bg-white/[0.03]"
                  }`}
                >
                  <Avatar
                    name={thread.participantName}
                    artVariant={thread.participantArt}
                    verified={thread.verified}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-white truncate">
                        {thread.participantName}
                      </span>
                      <span className="text-[11px] text-[#969696] shrink-0">
                        {thread.lastTimestamp}
                      </span>
                    </div>
                    <p className="text-xs text-[#969696] truncate mt-0.5">
                      {thread.messages[thread.messages.length - 1]?.text}
                    </p>
                  </div>
                  {thread.unreadCount > 0 && (
                    <span className="h-2 w-2 rounded-full bg-[#C6A66B] mt-2 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Conversation Pane */}
        <div className="lg:col-span-8 flex flex-col justify-between bg-[#0B0B0B]">
          {activeThread && (
            <>
              <div className="px-5 py-4 border-b border-white/[0.08] bg-[#141414] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar
                    name={activeThread.participantName}
                    artVariant={activeThread.participantArt}
                    size="sm"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-medium text-white">
                        {activeThread.participantName}
                      </span>
                      {activeThread.verified && <VerifiedCrest />}
                    </div>
                    <p className="text-[11px] text-[#969696]">
                      {activeThread.permissionNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      pushToast("Reported Thread", activeThread.participantHandle)
                    }
                  >
                    <Flag className="h-3.5 w-3.5" />
                    Report
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() =>
                      pushToast("User Blocked (UI Preview)", activeThread.participantHandle)
                    }
                  >
                    <Ban className="h-3.5 w-3.5" />
                    Block
                  </Button>
                </div>
              </div>

              {activeThread.isRequest && (
                <div className="mx-5 mt-4 rounded-2xl border border-[#C6A66B]/30 bg-[#C6A66B]/10 p-3.5 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-white/90">
                    Message request from {activeThread.participantHandle}. Accept
                    to move to primary inbox.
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
                        pushToast("Request Declined");
                      }}
                    >
                      Decline
                    </Button>
                  </div>
                </div>
              )}

              <div className="flex-1 p-5 space-y-4 overflow-y-auto max-h-[400px]">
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
                        className={`max-w-md rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                          mine
                            ? "bg-[#C6A66B] text-[#080808] font-medium"
                            : "bg-[#141414] text-white border border-white/[0.08]"
                        }`}
                      >
                        <p>{msg.text}</p>
                        {msg.attachmentLabel && (
                          <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-black/25 px-2.5 py-1 text-[11px]">
                            <Paperclip className="h-3 w-3" />
                            <span>{msg.attachmentLabel}</span>
                          </div>
                        )}
                      </div>
                      <span className="mt-1 text-[10px] text-[#969696]">
                        {msg.timestamp}
                      </span>
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={handleSend}
                className="p-4 border-t border-white/[0.08] bg-[#141414] flex items-center gap-2.5"
              >
                <button
                  type="button"
                  aria-label="Attach media"
                  onClick={() =>
                    pushToast(
                      "Media Attachment",
                      "Validated image/audio upload connects to signed storage."
                    )
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#969696] hover:text-white cursor-pointer"
                >
                  <Paperclip className="h-4 w-4" />
                </button>
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Write a message…"
                  className="flex-1 rounded-full border border-white/10 bg-[#080808] px-4 py-2.5 text-xs text-white focus:border-[#C6A66B] focus:outline-none"
                />
                <Button variant="gold" size="md" type="submit">
                  <Send className="h-3.5 w-3.5" />
                  <span>Send</span>
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
