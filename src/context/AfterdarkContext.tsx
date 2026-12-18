"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { CreatorProfile, MembershipTier, UserRole } from "@/types/afterdark";

export type ThemeMode = "dark" | "light";

export interface ToastMessage {
  id: string;
  title: string;
  detail?: string;
}

interface SubscriptionTarget {
  creator: CreatorProfile;
  initialTierId?: string;
}

interface AfterdarkContextValue {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  ageConfirmed: boolean;
  confirmAge: () => void;
  followedUsernames: string[];
  toggleFollow: (username: string, displayName?: string) => void;
  likedPostIds: string[];
  toggleLike: (postId: string) => void;
  savedPostIds: string[];
  toggleSave: (postId: string) => void;
  subscribedCreatorUsernames: string[];
  unlockCreatorPreview: (creatorUsername: string, tier: MembershipTier) => void;
  subscriptionTarget: SubscriptionTarget | null;
  openSubscriptionModal: (creator: CreatorProfile, initialTierId?: string) => void;
  closeSubscriptionModal: () => void;
  toasts: ToastMessage[];
  pushToast: (title: string, detail?: string) => void;
  dismissToast: (id: string) => void;
}

const AfterdarkContext = createContext<AfterdarkContextValue | null>(null);

export function AfterdarkProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [role, setRole] = useState<UserRole>("SUBSCRIBER");
  const [ageConfirmed, setAgeConfirmed] = useState<boolean>(true);
  const [followedUsernames, setFollowedUsernames] = useState<string[]>([
    "aanya.atelier",
    "zoya.kinetic",
  ]);
  const [likedPostIds, setLikedPostIds] = useState<string[]>(["post-1"]);
  const [savedPostIds, setSavedPostIds] = useState<string[]>(["post-1", "post-3"]);
  const [subscribedCreatorUsernames, setSubscribedCreatorUsernames] = useState<
    string[]
  >(["aanya.atelier"]);
  const [subscriptionTarget, setSubscriptionTarget] =
    useState<SubscriptionTarget | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, detail?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, detail }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const setTheme = useCallback(
    (mode: ThemeMode) => {
      setThemeState(mode);
      pushToast(mode === "dark" ? "Midnight Dark Theme" : "Rose Editorial Light Theme");
    },
    [pushToast]
  );

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      pushToast(next === "dark" ? "Midnight Dark Theme" : "Rose Editorial Light Theme");
      return next;
    });
  }, [pushToast]);

  const confirmAge = useCallback(() => {
    setAgeConfirmed(true);
    pushToast("18+ Entry Confirmed", "Welcome to AFTERDARK.");
  }, [pushToast]);

  const toggleFollow = useCallback(
    (username: string, displayName?: string) => {
      setFollowedUsernames((prev) => {
        const exists = prev.includes(username);
        const next = exists
          ? prev.filter((u) => u !== username)
          : [...prev, username];
        pushToast(
          exists
            ? `Unfollowed ${displayName ?? username}`
            : `Following ${displayName ?? username}`
        );
        return next;
      });
    },
    [pushToast]
  );

  const toggleLike = useCallback((postId: string) => {
    setLikedPostIds((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  }, []);

  const toggleSave = useCallback(
    (postId: string) => {
      setSavedPostIds((prev) => {
        const exists = prev.includes(postId);
        pushToast(exists ? "Removed from Bookmarks" : "Saved to Collections");
        return exists ? prev.filter((id) => id !== postId) : [...prev, postId];
      });
    },
    [pushToast]
  );

  const openSubscriptionModal = useCallback(
    (creator: CreatorProfile, initialTierId?: string) => {
      setSubscriptionTarget({ creator, initialTierId });
    },
    []
  );

  const closeSubscriptionModal = useCallback(() => {
    setSubscriptionTarget(null);
  }, []);

  const unlockCreatorPreview = useCallback(
    (creatorUsername: string, tier: MembershipTier) => {
      setSubscribedCreatorUsernames((prev) =>
        prev.includes(creatorUsername) ? prev : [...prev, creatorUsername]
      );
      setSubscriptionTarget(null);
      pushToast(
        `Preview Unlocked · ${tier.name}`,
        `UI state updated for @${creatorUsername}. Live billing connects in Payment Milestone.`
      );
    },
    [pushToast]
  );

  return (
    <AfterdarkContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        role,
        setRole,
        ageConfirmed,
        confirmAge,
        followedUsernames,
        toggleFollow,
        likedPostIds,
        toggleLike,
        savedPostIds,
        toggleSave,
        subscribedCreatorUsernames,
        unlockCreatorPreview,
        subscriptionTarget,
        openSubscriptionModal,
        closeSubscriptionModal,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </AfterdarkContext.Provider>
  );
}

export function useAfterdark() {
  const ctx = useContext(AfterdarkContext);
  if (!ctx) {
    throw new Error("useAfterdark must be used inside AfterdarkProvider");
  }
  return ctx;
}
