import React, { useState, useRef, useEffect } from 'react';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Music,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Check,
  Sparkles,
  Clock,
  UserPlus,
  UserCheck,
} from 'lucide-react';
import { ShortVideo, LanguageCode } from '../types';
import { translations, formatCompactNumber } from '../utils/i18n';
import { GenerativeCanvasVideo } from './GenerativeCanvasVideo';

interface VideoPlayerProps {
  video: ShortVideo;
  language: LanguageCode;
  isActive: boolean;
  onLikeToggle: (id: string) => void;
  onFollowToggle: (creatorId: string) => void;
  onOpenComments: (video: ShortVideo) => void;
  onOpenShare: (video: ShortVideo) => void;
  onOpenProfile: (creatorId: string) => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  video,
  language,
  isActive,
  onLikeToggle,
  onFollowToggle,
  onOpenComments,
  onOpenShare,
  onOpenProfile,
}) => {
  const t = translations[language];
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(isActive);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [showHeartAnim, setShowHeartAnim] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);

  // Auto play/pause based on activity
  useEffect(() => {
    setIsPlaying(isActive);
    if (videoRef.current) {
      if (isActive) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {
          // Autoplay fallback with mute
          if (videoRef.current) {
            videoRef.current.muted = true;
            setIsMuted(true);
            videoRef.current.play().catch(() => {});
          }
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isActive]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const cur = videoRef.current.currentTime;
      const dur = videoRef.current.duration || video.duration;
      setCurrentTime(cur);
      setProgress((cur / dur) * 100);
    }
  };

  const handleDoubleTapLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!video.isLiked) {
      onLikeToggle(video.id);
    }
    setShowHeartAnim(true);
    setTimeout(() => setShowHeartAnim(false), 800);
  };

  const currentCaption = video.captions[language] || video.captions.en;

  return (
    <div className="relative w-full h-[calc(100vh-120px)] max-h-[780px] bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-slate-800/80 flex flex-col justify-between select-none">
      {/* Background Media: Canvas AI motion or HTML5 Video */}
      <div
        className="absolute inset-0 w-full h-full cursor-pointer flex items-center justify-center bg-slate-950"
        onClick={togglePlay}
        onDoubleClick={handleDoubleTapLike}
      >
        {video.type === 'ai_generated' || videoError ? (
          <GenerativeCanvasVideo
            imageUrl={video.coverUrl}
            motionStyle={video.aiMotionStyle || 'cyber_pulse'}
            isPlaying={isPlaying}
          />
        ) : (
          <video
            ref={videoRef}
            src={video.videoUrl}
            poster={video.coverUrl}
            loop
            playsInline
            muted={isMuted}
            onTimeUpdate={handleTimeUpdate}
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover"
          />
        )}

        {/* Double Tap Heart Animation Overlay */}
        {showHeartAnim && (
          <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none animate-ping">
            <Heart className="w-24 h-24 text-rose-500 fill-rose-500 drop-shadow-lg" />
          </div>
        )}

        {/* Center Pause/Play Indicator */}
        {!isPlaying && (
          <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center z-20 pointer-events-none">
            <div className="w-16 h-16 rounded-full bg-slate-900/80 border border-slate-700/80 backdrop-blur-md flex items-center justify-center shadow-2xl">
              <Play className="w-8 h-8 text-white fill-white ml-1" />
            </div>
          </div>
        )}
      </div>

      {/* Top Video Overlay Bar */}
      <div className="relative z-20 p-4 flex items-center justify-between bg-gradient-to-b from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none">
        {/* Video Duration Badge (8s - 60s) */}
        <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-slate-200 text-xs font-bold shadow-md pointer-events-auto">
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          <span>
            {video.duration} {t.seconds}
          </span>
          {video.type === 'ai_generated' && (
            <span className="ml-1 px-1.5 py-0.2 rounded-md bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 text-[9px] font-black uppercase">
              AI
            </span>
          )}
        </div>

        {/* Audio Mute/Unmute Toggle Button */}
        <button
          id={`mute-btn-${video.id}`}
          onClick={toggleMute}
          className="p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700/80 backdrop-blur-md transition shadow-md pointer-events-auto"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
        </button>
      </div>

      {/* Right Side Interaction Action Bar (Like, Comment, Share, Audio) */}
      <div className="absolute right-3 bottom-20 z-30 flex flex-col items-center space-y-4 pointer-events-auto">
        {/* Creator Avatar & Follow Button */}
        <div className="relative mb-2">
          <button
            onClick={() => onOpenProfile(video.creator.id)}
            className="w-11 h-11 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 to-rose-500 shadow-lg"
          >
            <img
              src={video.creator.avatar}
              alt={video.creator.name}
              className="w-full h-full rounded-full object-cover"
            />
          </button>
          <button
            onClick={() => onFollowToggle(video.creator.id)}
            className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold shadow-md transition ${
              video.creator.isFollowing ? 'bg-slate-700 text-slate-300' : 'bg-rose-500 hover:bg-rose-600'
            }`}
            title={video.creator.isFollowing ? t.following : t.follow}
          >
            {video.creator.isFollowing ? <Check className="w-3 h-3 text-emerald-400" /> : <UserPlus className="w-3 h-3" />}
          </button>
        </div>

        {/* Like Button */}
        <button
          id={`like-btn-${video.id}`}
          onClick={() => onLikeToggle(video.id)}
          className="flex flex-col items-center group"
        >
          <div className={`p-3 rounded-full backdrop-blur-md transition-all shadow-lg ${
            video.isLiked
              ? 'bg-rose-500/20 border border-rose-500/40 text-rose-500 scale-110'
              : 'bg-slate-900/70 border border-slate-700/60 text-slate-200 group-hover:text-rose-400'
          }`}>
            <Heart className={`w-6 h-6 ${video.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
          </div>
          <span className="text-[11px] font-bold text-white mt-1 shadow-sm">
            {formatCompactNumber(video.likes + (video.isLiked ? 1 : 0))}
          </span>
        </button>

        {/* Comment Button */}
        <button
          id={`comment-btn-${video.id}`}
          onClick={() => onOpenComments(video)}
          className="flex flex-col items-center group"
        >
          <div className="p-3 rounded-full bg-slate-900/70 border border-slate-700/60 text-slate-200 backdrop-blur-md group-hover:text-amber-400 transition shadow-lg">
            <MessageCircle className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold text-white mt-1 shadow-sm">
            {formatCompactNumber(video.commentsCount)}
          </span>
        </button>

        {/* Share Button */}
        <button
          id={`share-btn-${video.id}`}
          onClick={() => onOpenShare(video)}
          className="flex flex-col items-center group"
        >
          <div className="p-3 rounded-full bg-slate-900/70 border border-slate-700/60 text-slate-200 backdrop-blur-md group-hover:text-fuchsia-400 transition shadow-lg">
            <Share2 className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold text-white mt-1 shadow-sm">
            {formatCompactNumber(video.sharesCount)}
          </span>
        </button>

        {/* Spinning Music Vinyl Avatar */}
        <div className="pt-2">
          <div className={`w-9 h-9 rounded-full bg-slate-900 border-2 border-slate-700 p-1 flex items-center justify-center shadow-xl ${isPlaying ? 'animate-spin' : ''}`}>
            <Music className="w-4 h-4 text-amber-400" />
          </div>
        </div>
      </div>

      {/* Bottom Creator Info & Captions Overlay */}
      <div className="relative z-20 p-4 pb-5 pr-16 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent pointer-events-auto">
        {/* Creator Username & Verified Badge */}
        <div className="flex items-center space-x-2 mb-1.5">
          <button
            onClick={() => onOpenProfile(video.creator.id)}
            className="font-extrabold text-sm text-white hover:text-amber-300 transition flex items-center gap-1"
          >
            @{video.creator.username}
            {video.creator.verified && (
              <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-black inline-flex items-center justify-center">
                ✓
              </span>
            )}
          </button>

          <span className="text-xs text-slate-400">· {video.createdAt}</span>
        </div>

        {/* Multilingual Caption Text */}
        <p className="text-xs text-slate-100 font-normal leading-relaxed line-clamp-3 mb-2 drop-shadow-md">
          {currentCaption}
        </p>

        {/* Hashtags */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          {video.hashtags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-bold text-amber-400 hover:text-amber-300 transition cursor-pointer"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Audio Track Ticker */}
        <div className="flex items-center space-x-2 text-slate-300 text-xs font-medium">
          <Music className="w-3.5 h-3.5 text-rose-400 flex-shrink-0 animate-pulse" />
          <div className="overflow-hidden whitespace-nowrap w-48">
            <span className="inline-block tracking-tight text-[11px]">
              {video.audio.title} — {video.audio.author}
            </span>
          </div>
        </div>
      </div>

      {/* Video Progress Bar */}
      <div className="relative z-30 w-full h-1 bg-slate-800">
        <div
          className="h-full bg-gradient-to-r from-amber-400 via-rose-500 to-fuchsia-500 transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
