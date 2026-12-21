"use client";

import React, { useState } from "react";
import {
  Calendar,
  Eye,
  Lock,
  Radio,
  Send,
  ShieldCheck,
  VideoOff,
} from "lucide-react";
import { LIVE_SESSIONS } from "@/mocks/afterdark-data";
import { useAfterdark } from "@/context/AfterdarkContext";
import { Badge, Button } from "@/components/ui/Primitives";
import { EditorialMedia } from "@/components/ui/EditorialMedia";

export default function LivePage() {
  const { pushToast } = useAfterdark();
  const [registeredIds, setRegisteredIds] = useState<string[]>(["live-1"]);
  const [chatMessages, setChatMessages] = useState([
    {
      id: "lc1",
      user: "@devon.noir",
      text: "The drape on the second look under 2700K is extraordinary.",
    },
    {
      id: "lc2",
      user: "@zoya.kinetic",
      text: "Will the silhouette notes be pinned in Midnight Atelier?",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [slowMode, setSlowMode] = useState(true);

  const liveNow =
    LIVE_SESSIONS.find((l) => l.status === "LIVE_NOW") ?? LIVE_SESSIONS[0];
  const upcoming = LIVE_SESSIONS.filter((l) => l.id !== liveNow.id);

  const sendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      { id: `lc-${Date.now()}`, user: "@you", text: chatInput.trim() },
    ]);
    setChatInput("");
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[var(--border-subtle)] pb-3">
        <h1 className="text-base font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
          Live Experiences
        </h1>
        <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
          Subscriber-only salons, acoustic sets, and scheduled studio sessions
        </p>
      </div>

      <section className="surface-card rounded-2xl overflow-hidden grid lg:grid-cols-12">
        <div className="lg:col-span-8 relative">
          <EditorialMedia
            variant={liveNow.artVariant}
            imageUrl={liveNow.coverUrl}
            alt={liveNow.title}
            className="aspect-video w-full h-full min-h-[300px]"
            sublabel={`${liveNow.city} · ${liveNow.category}`}
            label={liveNow.title}
          >
            <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="live">
                  <Radio className="h-3 w-3 animate-pulse" />
                  Live Now
                </Badge>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#100B12]/75 border border-[#F1B9CB]/25 px-3 py-1 text-xs text-white tabular-nums">
                  <Eye className="h-3.5 w-3.5 text-[#F1B9CB]" />
                  {liveNow.viewerCount} watching
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#100B12]/75 border border-[#F1B9CB]/25 px-3 py-1 text-[11px] text-[#F1B9CB]">
                <VideoOff className="h-3 w-3" />
                {liveNow.recordingAllowed
                  ? "VOD Replay Enabled"
                  : "No Recording · Ephemeral Salon"}
              </span>
            </div>

            <div className="absolute bottom-14 left-4 right-4 rounded-2xl glass-panel p-4 max-w-lg">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#F1B9CB]">
                Streaming Container Ready
              </p>
              <p className="mt-1 text-xs text-white/85">
                Hosted by {liveNow.creatorName} (@{liveNow.creatorUsername}).
                Approved streaming provider SDK mounts here.
              </p>
            </div>
          </EditorialMedia>
        </div>

        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] bg-[var(--bg-canvas)]/50 flex flex-col justify-between min-h-[340px]">
          <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-primary)]">
              Moderated Chat
            </span>
            <button
              type="button"
              onClick={() => setSlowMode((v) => !v)}
              className="inline-flex items-center gap-1 text-[11px] text-[var(--color-primary)] cursor-pointer"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {slowMode ? "Slow Mode On" : "Slow Mode Off"}
            </button>
          </div>

          <div className="flex-1 p-4 space-y-2.5 overflow-y-auto max-h-[300px]">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-xs"
              >
                <span className="text-[var(--color-primary)] font-semibold mr-2">
                  {msg.user}
                </span>
                <span className="text-[var(--ink-primary)]">{msg.text}</span>
              </div>
            ))}
          </div>

          <form
            onSubmit={sendChat}
            className="p-3 border-t border-[var(--border-subtle)] flex gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Send a live comment…"
              className="flex-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs text-[var(--ink-primary)] focus:border-[var(--color-primary)] focus:outline-none"
            />
            <Button variant="gold" size="sm" type="submit" aria-label="Send chat">
              <Send className="h-3.5 w-3.5" />
            </Button>
          </form>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
          Upcoming Scheduled Sessions
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {upcoming.map((session) => {
            const registered = registeredIds.includes(session.id);
            return (
              <div
                key={session.id}
                className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="gold">
                      <Calendar className="h-3 w-3" />
                      {session.startsLabel}
                    </Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-[var(--ink-secondary)]">
                      <Lock className="h-3 w-3 text-[var(--color-primary)]" />
                      {session.accessLevel}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl text-[var(--ink-primary)]">
                    {session.title}
                  </h3>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {session.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5">
                  <span className="text-xs text-[var(--ink-muted)] tabular-nums">
                    {session.registeredCount} registered · {session.city}
                  </span>
                  <Button
                    variant={registered ? "outline-gold" : "gold"}
                    size="sm"
                    onClick={() => {
                      setRegisteredIds((prev) =>
                        prev.includes(session.id)
                          ? prev.filter((id) => id !== session.id)
                          : [...prev, session.id]
                      );
                      pushToast(
                        registered
                          ? "Registration Cancelled"
                          : "Registered for Live Reminder",
                        session.title
                      );
                    }}
                  >
                    {registered ? "Registered ✓" : "Register / Remind Me"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
