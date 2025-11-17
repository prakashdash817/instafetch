export interface Feature {
  id: number;
  title: string;
  icon: React.ReactNode;
  isAI?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export enum AiTone {
  CASUAL = "Casual",
  PROFESSIONAL = "Professional",
  HUMOROUS = "Humorous",
  INSPIRATIONAL = "Inspirational"
}

export enum AiLength {
  SHORT = "Short",
  MEDIUM = "Medium",
  LONG = "Long"
}

// Types for the Instagram Downloader Engine
export type LinkType = 'reel' | 'post' | 'carousel' | 'story' | 'highlight' | 'profile' | 'unknown';

export interface MediaFile {
  url: string;
  type: 'jpg' | 'png' | 'mp4';
  thumbnail: string;
}

export interface MediaData {
  id: string;
  type: LinkType;
  files: MediaFile[];
  username: string;
caption: string;
  timestamp: string;
  is_private: false;
}

export interface MediaError {
  url: string;
  error: string;
  is_private?: boolean;
}

export type MediaItem = MediaData | MediaError;
