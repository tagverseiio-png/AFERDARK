export type UserRole =
  | "SUBSCRIBER"
  | "CREATOR"
  | "MODERATOR"
  | "SUPPORT_FINANCE"
  | "SUPER_ADMIN";

export type LaunchCity =
  | "Mumbai"
  | "Delhi"
  | "Bengaluru"
  | "Hyderabad"
  | "Chennai";

export type CreatorCategory =
  | "Fashion & Editorial"
  | "Fitness & Movement"
  | "Photography & Film"
  | "Visual Art"
  | "Music & Nightlife"
  | "Lifestyle & Luxury"
  | "Design & Culture";

export type AccessLevel =
  | "PUBLIC"
  | "FOLLOWERS"
  | "BASIC"
  | "PREMIUM"
  | "VIP"
  | "COMMUNITY";

export type MediaKind = "IMAGE" | "VIDEO" | "REEL" | "AUDIO" | "TEXT";

export type ArtVariant =
  | "obsidian-gold"
  | "velvet-silhouette"
  | "architectural-amber"
  | "monochrome-studio"
  | "noir-emerald"
  | "crimson-dusk"
  | "champagne-prism";

export interface MembershipTier {
  id: string;
  name: "Basic" | "Premium" | "VIP";
  priceInr: number;
  tagline: string;
  perks: string[];
  subscriberCount: number;
  communityIncluded: boolean;
  featured?: boolean;
}

export interface CreatorProfile {
  id: string;
  username: string;
  displayName: string;
  city: LaunchCity;
  category: CreatorCategory;
  bio: string;
  verified: boolean;
  kycStatus: "VERIFIED" | "PENDING" | "ACTION_REQUIRED";
  followerCount: number;
  subscriberCount: number;
  artVariant: ArtVariant;
  avatarUrl?: string;
  coverUrl?: string;
  accentLabel: string;
  isLive?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  aiMatchReason?: string;
  socialLinks: {
    instagram?: string;
    youtube?: string;
    website?: string;
  };
  tiers: MembershipTier[];
}

export interface FeedPost {
  id: string;
  creatorId: string;
  creatorUsername: string;
  creatorName: string;
  creatorCity: LaunchCity;
  creatorVerified: boolean;
  creatorArt: ArtVariant;
  creatorAvatarUrl?: string;
  title: string;
  caption: string;
  mediaKind: MediaKind;
  artVariant: ArtVariant;
  imageUrl?: string;
  durationLabel?: string;
  aspectClass?: "aspect-[4/5]" | "aspect-video" | "aspect-[9/14]" | "aspect-[16/10]";
  accessLevel: AccessLevel;
  requiredTierName?: "Basic" | "Premium" | "VIP";
  requiredPriceInr?: number;
  publishedAt: string;
  scheduledFor?: string;
  likes: number;
  comments: number;
  saves: number;
  isLiked?: boolean;
  isSaved?: boolean;
  unlockedInPreview?: boolean;
  tags: string[];
}

export interface ActiveSubscription {
  id: string;
  creatorUsername: string;
  creatorName: string;
  creatorCategory: CreatorCategory;
  creatorArt: ArtVariant;
  creatorAvatarUrl?: string;
  tierName: "Basic" | "Premium" | "VIP";
  priceInr: number;
  status: "ACTIVE" | "EXPIRING" | "PAST_DUE" | "CANCELLED";
  renewalDate: string;
  paymentMethodLabel: string;
}

export interface MessageThread {
  id: string;
  participantName: string;
  participantHandle: string;
  participantArt: ArtVariant;
  participantAvatarUrl?: string;
  verified: boolean;
  isRequest?: boolean;
  permissionNote: string;
  unreadCount: number;
  lastTimestamp: string;
  messages: {
    id: string;
    sender: "me" | "them";
    text: string;
    timestamp: string;
    attachmentLabel?: string;
  }[];
}

export interface CommunitySpace {
  id: string;
  creatorUsername: string;
  creatorName: string;
  name: string;
  description: string;
  requiredTier: "Basic" | "Premium" | "VIP";
  memberCount: number;
  artVariant: ArtVariant;
  coverUrl?: string;
  pinnedAnnouncement: string;
  recentPosts: {
    id: string;
    author: string;
    roleBadge: string;
    timestamp: string;
    content: string;
    replies: number;
  }[];
}

export interface LiveSession {
  id: string;
  creatorUsername: string;
  creatorName: string;
  title: string;
  description: string;
  category: CreatorCategory;
  city: LaunchCity;
  status: "LIVE_NOW" | "UPCOMING";
  startsLabel: string;
  viewerCount?: number;
  registeredCount: number;
  accessLevel: "FOLLOWERS" | "PREMIUM" | "VIP";
  artVariant: ArtVariant;
  coverUrl?: string;
  recordingAllowed: boolean;
}

export interface ModerationQueueItem {
  id: string;
  type: "KYC_VERIFICATION" | "CONTENT_REPORT" | "COPYRIGHT_CLAIM" | "PAYOUT_REVIEW";
  subject: string;
  handle: string;
  city: LaunchCity;
  severity: "HIGH" | "MEDIUM" | "LOW";
  aiFlagSummary: string;
  submittedAt: string;
  status: "PENDING" | "ESCALATED" | "APPROVED" | "REJECTED";
  amountInr?: number;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  role: UserRole;
  action: string;
  target: string;
  timestamp: string;
  ipMask: string;
}
