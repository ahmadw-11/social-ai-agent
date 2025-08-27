export type UserType = 'individual' | 'agency';

export interface User {
  id: string;
  email: string;
  name: string;
  userType?: UserType;
  createdAt: string;
  brands?: Brand[];
}

export interface Brand {
  id: string;
  name: string;
  industry: string;
  timezone: string;
  country?: string;
  about?: string;
  logoUrl?: string;
  hashtags?: string[];
  socialAccounts: SocialAccount[];
  strategy?: Strategy;
  activeStrategy?: Strategy;
  pastStrategies?: Strategy[];
  createdAt: string;
}

export interface SocialAccount {
  id: string;
  platform: 'facebook' | 'instagram' | 'tiktok';
  accountName: string;
  isConnected: boolean;
  tokenStatus: 'valid' | 'expired' | 'invalid';
}

export interface Strategy {
  id: string;
  strategyMonth: string; // Format: "2025-07" (YYYY-MM)
  startDate: string;
  endDate: string;
  goals: string[];
  tone: string;
  targetAudience: string;
  platforms: string[];
  postingFrequency: number;
  weeklyThemes: string[];
  hashtags: string[];
  status: 'active' | 'completed' | 'draft';
  createdAt: string;
}

export interface Post {
  id: string;
  caption: string;
  hashtags: string[];
  platforms: string[];
  mediaUrl?: string;
  scheduledDate: string;
  status: 'draft' | 'ready' | 'scheduled' | 'published';
  brandId: string;
  strategyId: string;
}
