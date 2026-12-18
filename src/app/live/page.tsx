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
import {
  Badge,
  Button,
  DevSampleBanner,
} from "@/components/ui/Primitives";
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

  const liveNow = LIVE_SESSIONS.find((l) => l.status === "LIVE_NOW") ?? LIVE_SESSIONS[0];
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
    <div className="space-y-8">
      <div>
        <div className="mb-2">
          <DevSampleBanner label="Live Experiences & Moderated Stage UI" />
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl text-white">
          Live Experiences
        </h1>
        <p className="mt-1 text-sm text-[#969696]">
          Subscriber-only salons, acoustic sets, and scheduled studio sessions
          powered by approved low-latency streaming SDK integration.
        </p>
      </div>

      {/* Active Live Stage */}
      <section className="surface-card rounded-3xl overflow-hidden grid lg:grid-cols-12">
        <div className="lg:col-span-8 relative">
          <EditorialMedia
            variant={liveNow.artVariant}
            className="aspect-video w-full h-full min-h-[320px]"
            sublabel={`${liveNow.city} · ${liveNow.category}`}
            label={liveNow.title}
          >
            <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="live">
                  <Radio className="h-3 w-3 animate-pulse" />
                  Live Now
                </Badge>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 border border-white/15 px-3 py-1 text-xs text-white tabular-nums">
                  <Eye className="h-3.5 w-3.5 text-[#C6A66B]" />
                  {liveNow.viewerCount} watching
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 border border-white/15 px-3 py-1 text-[11px] text-[#969696]">
                <VideoOff className="h-3 w-3 text-[#C6A66B]" />
                {liveNow.recordingAllowed
                  ? "VOD Replay Enabled"
                  : "No Recording · Ephemeral Salon"}
              </span>
            </div>

            <div className="absolute bottom-14 left-4 right-4 rounded-2xl glass-panel p-4 max-w-lg">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B]">
                Streaming Container Ready
              </p>
              <p className="mt-1 text-xs text-white/85">
                Hosted by {liveNow.creatorName} (@{liveNow.creatorUsername}).
                Approved streaming provider player mounts here in Phase 3.
              </p>
            </div>
          </EditorialMedia>
        </div>

        {/* Live Moderated Chat */}
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/[0.08] bg-[#0B0B0B] flex flex-col justify-between min-h-[360px]">
          <div className="px-4 py-3.5 border-b border-white/[0.08] flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-white">
              Moderated Live Chat
            </span>
            <button
              type="button"
              onClick={() => setSlowMode((v) => !v)}
              className="inline-flex items-center gap-1 text-[11px] text-[#C6A66B] cursor-pointer"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {slowMode ? "Slow Mode On" : "Slow Mode Off"}
            </button>
          </div>

          <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[320px]">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className="rounded-xl bg-[#141414] border border-white/[0.06] px-3.5 py-2.5 text-xs"
              >
                <span className="text-[#C6A66B] font-medium mr-2">
                  {msg.user}
                </span>
                <span className="text-white/90">{msg.text}</span>
              </div>
            ))}
          </div>

          <form
            onSubmit={sendChat}
            className="p-3.5 border-t border-white/[0.08] flex gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Send a live comment…"
              className="flex-1 rounded-full border border-white/10 bg-[#141414] px-3.5 py-2 text-xs text-white focus:border-[#C6A66B] focus:outline-none"
            />
            <Button variant="gold" size="sm" type="submit" aria-label="Send chat">
              <Send className="h-3.5 w-3.5" />
            </Button>
          </form>
        </div>
      </section>

      {/* Upcoming Sessions */}
      <section className="space-y-4">
        <h2 className="font-editorial text-2xl text-white">
          Upcoming Scheduled Sessions
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {upcoming.map((session) => {
            const registered = registeredIds.includes(session.id);
            return (
              <div
                key={session.id}
                className="surface-card rounded-3xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="gold">
                      <Calendar className="h-3 w-3" />
                      {session.startsLabel}
                    </Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-[#969696]">
                      <Lock className="h-3 w-3 text-[#C6A66B]" />
                      {session.accessLevel} Access
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl text-white">
                    {session.title}
                  </h3>
                  <p className="text-xs text-[#969696]">
                    {session.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <span className="text-xs text-[#969696] tabular-nums">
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
