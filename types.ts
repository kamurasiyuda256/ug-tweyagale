export type VideoTier = 'ORDINARY' | 'VIP';

export interface VideoContent {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl?: string; // In a real app, this would be the secure URL
  isLocked: boolean;
  tier: VideoTier;
  price: number;
  author: string;
  tags: string[];
  views: number;
  sales: number;
  uploadDate: string;
}

export type UserRole = 'ADMIN' | 'GUEST';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  balance: number;
  unlockedTiers: VideoTier[];
}

export enum AppView {
  LANDING = 'LANDING',
  FEED = 'FEED',
  UPLOAD = 'UPLOAD',
  PLAYER = 'PLAYER',
  STUDIO = 'STUDIO',
}