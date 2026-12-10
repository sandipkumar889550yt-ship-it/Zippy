export type LanguageCode = 'en' | 'hi' | 'zh' | 'ru';

export type ActiveTab = 'feed' | 'discover' | 'ai' | 'inbox' | 'profile';

export interface Creator {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  verified: boolean;
  isFollowing: boolean;
  followers: number;
  following: number;
  totalLikes: number;
}

export interface AudioTrack {
  id: string;
  title: string;
  author: string;
  coverUrl?: string;
  durationSec: number;
}

export interface ShortVideo {
  id: string;
  title: string;
  captions: Record<LanguageCode, string>;
  duration: number; // 8 to 60 seconds
  videoUrl: string; // MP4 or canvas generative spec
  coverUrl: string;
  creator: Creator;
  audio: AudioTrack;
  likes: number;
  commentsCount: number;
  sharesCount: number;
  isLiked: boolean;
  isBookmarked: boolean;
  hashtags: string[];
  createdAt: string;
  views: number;
  type?: 'video' | 'ai_generated';
  aiMotionStyle?: string;
}

export interface VideoComment {
  id: string;
  videoId: string;
  user: {
    name: string;
    username: string;
    avatar: string;
  };
  text: string;
  createdAt: string;
  likes: number;
  isLiked: boolean;
}

export interface AiVideoParams {
  imageUrl: string;
  prompt: string;
  motionStyle: 'cinematic_zoom' | 'cyber_pulse' | 'neon_drift' | 'glitch_wave' | 'slow_pan';
  duration: number; // 8, 15, 30, 60
  audioTrackId: string;
  targetLanguage: LanguageCode;
}
