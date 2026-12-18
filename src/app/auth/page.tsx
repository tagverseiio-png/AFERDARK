"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  FileCheck2,
  KeyRound,
  Laptop,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Smartphone,
  Upload,
} from "lucide-react";
import { useAfterdark } from "@/context/AfterdarkContext";
import { CREATOR_CATEGORIES, LAUNCH_CITIES } from "@/mocks/afterdark-data";
import {
  Badge,
  Button,
  DevSampleBanner,
} from "@/components/ui/Primitives";
import { EditorialMedia } from "@/components/ui/EditorialMedia";

type AuthTab = "SIGNIN" | "OTP" | "KYC" | "DEVICES";

export default function AuthPage() {
  const { pushToast } = useAfterdark();
  const [tab, setTab] = useState<AuthTab>("SIGNIN");
  const [channel, setChannel] = useState<"MOBILE" | "EMAIL">("MOBILE");
  const [accountType, setAccountType] = useState<"SUBSCRIBER" | "CREATOR">(
    "CREATOR"
  );
  const [otpDigits, setOtpDigits] = useState(["4", "8", "2", "9", "1", "0"]);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [ageChecked, setAgeChecked] = useState(true);
  const [selectedCity, setSelectedCity] = useState("Mumbai");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Fashion & Editorial",
    "Photography & Film",
  ]);
  const [sessions, setSessions] = useState([
    {
      id: "s1",
      device: "iPhone 16 Pro · iOS App",
      location: "Mumbai, India",
      lastActive: "Active now",
      current: true,
    },
    {
      id: "s2",
      device: "MacBook Pro · Chrome 131",
      location: "Bengaluru, India",
      lastActive: "Yesterday · 11:20 PM IST",
      current: false,
    },
  ]);

  const toggleInterest = (cat: string) => {
    setSelectedInterests((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white grid lg:grid-cols-12">
      {/* Left Editorial Panel */}
      <div className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-10 border-r border-white/[0.08] overflow-hidden">
        <EditorialMedia
          variant="obsidian-gold"
          className="absolute inset-0 h-full w-full"
        />
        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/80 hover:text-[#C6A66B] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
          <Badge variant="gold">18+ Verified Access</Badge>
        </div>

        <div className="relative z-10 space-y-5 max-w-md">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C6A66B]">
            AFTERDARK · INDIA LAUNCH
          </p>
          <h1 className="font-editorial text-5xl leading-[1.05] text-white">
            Private access, verified identity.
          </h1>
          <p className="text-sm leading-relaxed text-white/75">
            Every creator undergoes mandatory 18+ age and KYC verification before
            publishing or monetising. Subscribers enjoy 2FA protection and full
            session control.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div className="glass-panel rounded-2xl p-3.5">
              <p className="text-[#C6A66B] font-medium">OTP & 2FA Ready</p>
              <p className="text-[#969696] mt-1">
                +91 Mobile, Email & Authenticator support
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-3.5">
              <p className="text-[#C6A66B] font-medium">Creator KYC</p>
              <p className="text-[#969696] mt-1">
                Consent-first verification & audit trail
              </p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-[11px] text-[#969696]">
          Compliance-first architecture · Lawful consensual creator content only
        </p>
      </div>

      {/* Right Interactive Auth & Onboarding Flow */}
      <div className="lg:col-span-7 flex flex-col justify-center px-5 py-10 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-xl space-y-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="lg:hidden inline-flex items-center gap-2 text-xs text-[#969696] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>AFTERDARK</span>
            </Link>
            <DevSampleBanner label="Auth & KYC UI Flow" />
          </div>

          {/* Flow Switcher Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-4">
            {[
              { id: "SIGNIN" as const, label: "1. Sign In / Register" },
              { id: "OTP" as const, label: "2. OTP & 2FA" },
              { id: "KYC" as const, label: "3. 18+ & Creator KYC" },
              { id: "DEVICES" as const, label: "4. Sessions & Devices" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                  tab === item.id
                    ? "bg-[#C6A66B] text-[#080808]"
                    : "bg-[#141414] text-[#969696] hover:text-white border border-white/10"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab === "SIGNIN" && (
            <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-editorial text-3xl text-white">
                  Enter AFTERDARK
                </h2>
                <p className="mt-1 text-xs text-[#969696]">
                  Choose your onboarding path and preferred verification channel.
                </p>
              </div>

              {/* Account Role Selector */}
              <div className="grid grid-cols-2 gap-3">
                {(["SUBSCRIBER", "CREATOR"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setAccountType(type)}
                    className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      accountType === type
                        ? "border-[#C6A66B] bg-[#C6A66B]/10"
                        : "border-white/10 bg-[#0D0D0D] hover:border-white/25"
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#C6A66B]">
                      {type === "CREATOR" ? "Creator Account" : "Member Account"}
                    </p>
                    <p className="mt-1 text-xs text-[#969696]">
                      {type === "CREATOR"
                        ? "Requires 18+ KYC identity verification"
                        : "Discover, follow & subscribe"}
                    </p>
                  </button>
                ))}
              </div>

              {/* Channel Toggle */}
              <div className="inline-flex rounded-full border border-white/10 bg-[#0B0B0B] p-1">
                <button
                  type="button"
                  onClick={() => setChannel("MOBILE")}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs transition-all cursor-pointer ${
                    channel === "MOBILE"
                      ? "bg-[#1B1B1B] text-white"
                      : "text-[#969696]"
                  }`}
                >
                  <Phone className="h-3.5 w-3.5 text-[#C6A66B]" />
                  <span>Mobile (+91)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setChannel("EMAIL")}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs transition-all cursor-pointer ${
                    channel === "EMAIL"
                      ? "bg-[#1B1B1B] text-white"
                      : "text-[#969696]"
                  }`}
                >
                  <Mail className="h-3.5 w-3.5 text-[#C6A66B]" />
                  <span>Email & Password</span>
                </button>
              </div>

              {channel === "MOBILE" ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs text-[#969696] mb-1.5">
                      Mobile Number
                    </label>
                    <div className="flex gap-2">
                      <span className="flex items-center rounded-xl border border-white/10 bg-[#0B0B0B] px-3.5 text-sm text-[#C6A66B]">
                        +91
                      </span>
                      <input
                        type="tel"
                        defaultValue="98204 51190"
                        className="flex-1 rounded-xl border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm text-white focus:border-[#C6A66B] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs text-[#969696] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      defaultValue="aanya@atelier.in"
                      className="w-full rounded-xl border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm text-white focus:border-[#C6A66B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1.5">
                      <label className="text-xs text-[#969696]">Password</label>
                      <button
                        type="button"
                        onClick={() =>
                          pushToast(
                            "Password Reset UI",
                            "Reset link flow will dispatch via email/OTP once backend auth is connected."
                          )
                        }
                        className="text-xs text-[#C6A66B] hover:underline cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <input
                      type="password"
                      defaultValue="••••••••••••"
                      className="w-full rounded-xl border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm text-white focus:border-[#C6A66B] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <label className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-[#0B0B0B] p-3.5 text-xs text-[#969696] cursor-pointer">
                <input
                  type="checkbox"
                  checked={ageChecked}
                  onChange={(e) => setAgeChecked(e.target.checked)}
                  className="mt-0.5 accent-[#C6A66B]"
                />
                <span>
                  I confirm I am <strong className="text-white">18+ years old</strong>{" "}
                  and accept AFTERDARK’s Privacy, Content & Community Standards.
                </span>
              </label>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="gold"
                  size="lg"
                  className="flex-1"
                  disabled={!ageChecked}
                  onClick={() => {
                    setTab("OTP");
                    pushToast("OTP Preview Ready", "Proceeding to Step 2 verification.");
                  }}
                >
                  Continue to OTP Verification
                </Button>
                <Button
                  variant="surface"
                  size="lg"
                  onClick={() =>
                    pushToast("Social Sign-In", "OAuth provider connects in Auth Milestone.")
                  }
                >
                  Continue with Google
                </Button>
              </div>
            </div>
          )}

          {tab === "OTP" && (
            <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C6A66B]/12 border border-[#C6A66B]/30 text-[#C6A66B]">
                  <KeyRound className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-editorial text-3xl text-white">
                    Verify 6-Digit OTP
                  </h2>
                  <p className="text-xs text-[#969696]">
                    Enter code sent to +91 ••••• 51190
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-6 gap-2.5">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    type="text"
                    maxLength={1}
                    aria-label={`OTP digit ${idx + 1}`}
                    value={digit}
                    onChange={(e) => {
                      const next = [...otpDigits];
                      next[idx] = e.target.value.slice(-1);
                      setOtpDigits(next);
                    }}
                    className="h-14 rounded-xl border border-white/15 bg-[#0B0B0B] text-center font-editorial text-2xl text-white focus:border-[#C6A66B] focus:outline-none tabular-nums"
                  />
                ))}
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0B0B0B] p-4">
                <div>
                  <p className="text-xs font-medium text-white">
                    Two-Factor Authentication (2FA)
                  </p>
                  <p className="text-[11px] text-[#969696]">
                    Require authenticator or SMS challenge on new devices
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTwoFactorEnabled((v) => !v)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium border cursor-pointer ${
                    twoFactorEnabled
                      ? "border-[#C6A66B] bg-[#C6A66B]/15 text-[#C6A66B]"
                      : "border-white/15 text-[#969696]"
                  }`}
                >
                  {twoFactorEnabled ? "Enabled" : "Disabled"}
                </button>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="gold"
                  size="lg"
                  className="flex-1"
                  onClick={() => setTab("KYC")}
                >
                  Verify & Continue to Onboarding
                </Button>
              </div>
            </div>
          )}

          {tab === "KYC" && (
            <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-editorial text-3xl text-white">
                    Age & Creator Identity KYC
                  </h2>
                  <p className="text-xs text-[#969696]">
                    Required before creator publishing, subscriptions, or payouts.
                  </p>
                </div>
                <Badge variant="amber">Review Required</Badge>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-dashed border-[#C6A66B]/40 bg-[#0B0B0B] p-5 text-center space-y-2">
                  <Upload className="h-5 w-5 text-[#C6A66B] mx-auto" />
                  <p className="text-xs font-medium text-white">
                    Government Photo ID
                  </p>
                  <p className="text-[11px] text-[#969696]">
                    Passport, Driving Licence or Aadhaar mask
                  </p>
                  <Button
                    variant="surface"
                    size="sm"
                    onClick={() =>
                      pushToast("Document UI Selected", "Encrypted upload connects to KYC provider.")
                    }
                  >
                    Upload ID Front/Back
                  </Button>
                </div>

                <div className="rounded-2xl border border-dashed border-white/15 bg-[#0B0B0B] p-5 text-center space-y-2">
                  <FileCheck2 className="h-5 w-5 text-[#C6A66B] mx-auto" />
                  <p className="text-xs font-medium text-white">
                    Live 18+ Selfie Check
                  </p>
                  <p className="text-[11px] text-[#969696]">
                    Confirms consent & anti-impersonation match
                  </p>
                  <Button
                    variant="surface"
                    size="sm"
                    onClick={() =>
                      pushToast("Liveness Prompt", "Camera liveness UI triggered.")
                    }
                  >
                    Start Liveness Check
                  </Button>
                </div>
              </div>

              {/* City Consent & Interest Calibration */}
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.18em] text-[#969696]">
                  Primary Launch Hub (Consent-Based Discovery)
                </p>
                <div className="flex flex-wrap gap-2">
                  {LAUNCH_CITIES.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setSelectedCity(city)}
                      className={`rounded-full px-3.5 py-1.5 text-xs border cursor-pointer ${
                        selectedCity === city
                          ? "border-[#C6A66B] bg-[#C6A66B]/15 text-[#C6A66B]"
                          : "border-white/10 bg-[#0B0B0B] text-[#969696]"
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs uppercase tracking-[0.18em] text-[#969696]">
                  Personalised Discovery Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {CREATOR_CATEGORIES.map((cat) => {
                    const active = selectedInterests.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleInterest(cat)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs border cursor-pointer ${
                          active
                            ? "border-[#C6A66B] bg-[#C6A66B]/12 text-white"
                            : "border-white/10 bg-[#0B0B0B] text-[#969696]"
                        }`}
                      >
                        {active && <Check className="h-3 w-3 text-[#C6A66B]" />}
                        <span>{cat}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/discover" className="flex-1">
                  <Button variant="gold" size="lg" className="w-full">
                    Enter Discovery Hub
                  </Button>
                </Link>
                <Link href="/studio">
                  <Button variant="outline-gold" size="lg">
                    Open Creator Studio
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {tab === "DEVICES" && (
            <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-editorial text-3xl text-white">
                    Active Sessions & Devices
                  </h2>
                  <p className="text-xs text-[#969696]">
                    Review and revoke active logins across devices.
                  </p>
                </div>
                <ShieldCheck className="h-5 w-5 text-[#C6A66B]" />
              </div>

              <div className="space-y-3">
                {sessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0B0B0B] p-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#141414] border border-white/10 text-[#C6A66B]">
                        {session.device.includes("iPhone") ? (
                          <Smartphone className="h-4 w-4" />
                        ) : (
                          <Laptop className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">
                          {session.device}
                        </p>
                        <p className="text-xs text-[#969696]">
                          {session.location} · {session.lastActive}
                        </p>
                      </div>
                    </div>

                    {session.current ? (
                      <Badge variant="emerald">This Device</Badge>
                    ) : (
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => {
                          setSessions((prev) =>
                            prev.filter((s) => s.id !== session.id)
                          );
                          pushToast("Session Revoked", session.device);
                        }}
                      >
                        <Lock className="h-3.5 w-3.5" />
                        Revoke
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
