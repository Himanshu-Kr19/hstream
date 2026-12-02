export const CATEGORIES = [
  'News',
  'Devotional & Spiritual',
  'Music',
  'Entertainment & Movies',
  'Kids & Education',
  'Sports & Infotainment',
] as const;

export type ChannelCategory = (typeof CATEGORIES)[number];

export type StreamType = 'youtube' | 'hls';

export type ThemeMode = 'dark' | 'light';

export interface Channel {
  id: string;
  name: string;
  category: ChannelCategory;
  language: string;
  type: StreamType;
  sourceUrl: string;
  logoText: string;
  accentColor: string;
}
