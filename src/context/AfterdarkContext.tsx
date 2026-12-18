"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import type { CreatorProfile, MembershipTier, UserRole } from "@/types/afterdark";

export type ThemeMode = "dark" | "light";
export type PaletteId =
  | "midnight-seduction"
  | "obsidian-gold"
  | "dark-amethyst"
  | "crimson-desire";
export type ViewMode = "mobile" | "desktop";

export interface PaletteMeta {
  id: PaletteId;
  name: string;
  mood: string;
  swatches: [string, string, string, string, string];
}

export const PALETTE_OPTIONS: PaletteMeta[] = [
  {
    id: "midnight-seduction",
    name: "Midnight Seduction",
    mood: "Dark • Sensual • Mysterious",
    swatches: ["#0E0B10", "#171119", "#4E1E34", "#A63D62", "#DFB9C7"],
  },
  {
    id: "obsidian-gold",
    name: "Obsidian Gold",
    mood: "Exclusive • Wealth • Luxury",
    swatches: ["#090A0B", "#191A1D", "#35302A", "#B18A4A", "#E7D5AD"],
  },
  {
    id: "dark-amethyst",
    name: "Dark Amethyst",
    mood: "Mysterious • Modern • Futuristic",
    swatches: ["#0C0914", "#1C1530", "#42265F", "#9256C7", "#D2B5F1"],
  },
  {
    id: "crimson-desire",
    name: "Crimson Desire",
    mood: "Passionate • Dramatic • Edgy",
    swatches: ["#0B0809", "#201012", "#5B111A", "#B51F32", "#F05A66"],
  },
];

const THEME_KEY = "afterdark-theme";
const PALETTE_KEY = "afterdark-palette";
const VIEW_MODE_KEY = "afterdark-view-mode";

const appearanceStore: {
  initialized: boolean;
  theme: ThemeMode;
  palette: PaletteId;
  viewMode: ViewMode;
} = {
  initialized: false,
  theme: "dark",
  palette: "midnight-seduction",
  viewMode: "desktop",
};

const appearanceListeners = new Set<() => void>();

function emitAppearanceChange() {
  appearanceListeners.forEach((listener) => listener());
}

function subscribeAppearance(listener: () => void) {
  appearanceListeners.add(listener);
  return () => {
    appearanceListeners.delete(listener);
  };
}

export function hydrateAppearanceFromStorage() {
  if (appearanceStore.initialized || typeof window === "undefined") return;
  appearanceStore.initialized = true;
  let changed = false;

  try {
    const savedTheme = window.localStorage.getItem(THEME_KEY);
    if (
      (savedTheme === "dark" || savedTheme === "light") &&
      savedTheme !== appearanceStore.theme
    ) {
      appearanceStore.theme = savedTheme;
      changed = true;
    }

    const savedPalette = window.localStorage.getItem(PALETTE_KEY);
    if (
      (savedPalette === "midnight-seduction" ||
        savedPalette === "obsidian-gold" ||
        savedPalette === "dark-amethyst" ||
        savedPalette === "crimson-desire") &&
      savedPalette !== appearanceStore.palette
    ) {
      appearanceStore.palette = savedPalette;
      changed = true;
    }

    const savedView = window.localStorage.getItem(VIEW_MODE_KEY);
    if (
      (savedView === "mobile" || savedView === "desktop") &&
      savedView !== appearanceStore.viewMode
    ) {
      appearanceStore.viewMode = savedView;
      changed = true;
    }
  } catch {
    // Ignore storage read errors
  }

  if (changed) {
    emitAppearanceChange();
  }
}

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
  palette: PaletteId;
  setPalette: (palette: PaletteId) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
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
  const theme = useSyncExternalStore<ThemeMode>(
    subscribeAppearance,
    () => appearanceStore.theme,
    () => "dark"
  );
  const palette = useSyncExternalStore<PaletteId>(
    subscribeAppearance,
    () => appearanceStore.palette,
    () => "midnight-seduction"
  );
  const viewMode = useSyncExternalStore<ViewMode>(
    subscribeAppearance,
    () => appearanceStore.viewMode,
    () => "desktop"
  );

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
    document.documentElement.setAttribute("data-palette", palette);
  }, [theme, palette]);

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
      appearanceStore.theme = mode;
      emitAppearanceChange();
      try {
        window.localStorage.setItem(THEME_KEY, mode);
      } catch {
        // Ignore storage write errors
      }
      pushToast(mode === "dark" ? "Dark Mode Enabled" : "Light Mode Enabled");
    },
    [pushToast]
  );

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(next);
  }, [theme, setTheme]);

  const setPalette = useCallback(
    (nextPalette: PaletteId) => {
      appearanceStore.palette = nextPalette;
      emitAppearanceChange();
      try {
        window.localStorage.setItem(PALETTE_KEY, nextPalette);
      } catch {
        // Ignore storage write errors
      }
      const meta = PALETTE_OPTIONS.find((p) => p.id === nextPalette);
      if (meta) {
        pushToast(`Palette: ${meta.name}`, meta.mood);
      }
    },
    [pushToast]
  );

  const setViewMode = useCallback(
    (mode: ViewMode) => {
      appearanceStore.viewMode = mode;
      emitAppearanceChange();
      try {
        window.localStorage.setItem(VIEW_MODE_KEY, mode);
      } catch {
        // Ignore storage write errors
      }
      pushToast(
        mode === "mobile" ? "Switched to Mobile View" : "Switched to Desktop View"
      );
    },
    [pushToast]
  );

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
        palette,
        setPalette,
        viewMode,
        setViewMode,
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
