import React, { useState } from 'react';
import {
  Sparkles,
  Video,
  Wand2,
  Image as ImageIcon,
  Clock,
  Music,
  Check,
  Send,
  Globe,
  Loader2,
  Play,
  Film,
  Upload,
} from 'lucide-react';
import { ShortVideo, LanguageCode, AudioTrack } from '../types';
import { translations, languageNames } from '../utils/i18n';
import { sampleAudioTracks } from '../utils/mockData';
import { GenerativeCanvasVideo } from './GenerativeCanvasVideo';

interface AiStudioProps {
  language: LanguageCode;
  onPublishVideo: (video: ShortVideo) => void;
}

const samplePhotos = [
  'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
];

export const AiStudio: React.FC<AiStudioProps> = ({ language, onPublishVideo }) => {
  const t = translations[language];

  // Image-to-Video State
  const [selectedImage, setSelectedImage] = useState<string>(samplePhotos[0]);
  const [customImageUrl, setCustomImageUrl] = useState<string>('');
  const [motionStyle, setMotionStyle] = useState<string>('cyber_pulse');
  const [duration, setDuration] = useState<number>(15); // 8, 15, 30, 60
  const [selectedAudio, setSelectedAudio] = useState<AudioTrack>(sampleAudioTracks[0]);

  // AI Captions State
  const [promptTopic, setPromptTopic] = useState<string>('');
  const [isGeneratingCaptions, setIsGeneratingCaptions] = useState<boolean>(false);
  const [captionsResult, setCaptionsResult] = useState<Record<LanguageCode, string>>({
    en: 'Transforming static moments into cinematic AI motion magic! ⚡✨',
    hi: 'स्थिर पलों को सिनेमैटिक एआई मोशन जादू में बदल रहे हैं! ⚡✨',
    zh: '将静态时刻转化为电影级 AI 动态魔法！⚡✨',
    ru: 'Превращаем статичные моменты в кинематографичную ИИ магию! ⚡✨',
  });
  const [hashtagsResult, setHashtagsResult] = useState<string[]>([
    'ZippyAI',
    'AIVideo',
    'ImageToVideo',
    'Shorts',
  ]);

  const [isGeneratingVideo, setIsGeneratingVideo] = useState<boolean>(false);
  const [publishSuccess, setPublishSuccess] = useState<boolean>(false);

  // File upload handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Generate Captions via backend Gemini API
  const handleGenerateCaptions = async () => {
    if (!promptTopic.trim()) return;

    setIsGeneratingCaptions(true);
    try {
      const res = await fetch('/api/ai/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'caption',
          prompt: promptTopic,
          context: `Target language: ${languageNames[language]}. Write a viral short video caption and translate it into English (EN), Hindi (HI), Chinese (ZH), and Russian (RU). Format output as JSON: { "en": "...", "hi": "...", "zh": "...", "ru": "...", "hashtags": ["tag1", "tag2"] }`,
        }),
      });

      const data = await res.json();
      if (data.result) {
        // Parse or extract JSON response
        try {
          const jsonMatch = data.result.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            if (parsed.en && parsed.hi && parsed.zh && parsed.ru) {
              setCaptionsResult({
                en: parsed.en,
                hi: parsed.hi,
                zh: parsed.zh,
                ru: parsed.ru,
              });
              if (Array.isArray(parsed.hashtags)) {
                setHashtagsResult(parsed.hashtags);
              }
            }
          } else {
            setCaptionsResult({
              en: data.result,
              hi: data.result,
              zh: data.result,
              ru: data.result,
            });
          }
        } catch {
          setCaptionsResult({
            en: promptTopic,
            hi: promptTopic,
            zh: promptTopic,
            ru: promptTopic,
          });
        }
      }
    } catch (err) {
      console.error('Caption generation error:', err);
    } finally {
      setIsGeneratingCaptions(false);
    }
  };

  // Create & Publish Video to Zippy Feed
  const handlePublish = () => {
    setIsGeneratingVideo(true);

    setTimeout(() => {
      const newVid: ShortVideo = {
        id: `ai_vid_${Date.now()}`,
        title: promptTopic || 'AI Generated Short Video',
        captions: captionsResult,
        duration: duration,
        videoUrl: selectedImage, // Will render using canvas motion engine
        coverUrl: selectedImage,
        creator: {
          id: 'user_me',
          name: 'My Creator Studio',
          username: 'zippy_creator',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
          bio: t.bioDefault,
          verified: true,
          isFollowing: false,
          followers: 1200,
          following: 45,
          totalLikes: 18400,
        },
        audio: selectedAudio,
        likes: 1,
        commentsCount: 0,
        sharesCount: 0,
        isLiked: true,
        isBookmarked: false,
        hashtags: hashtagsResult,
        createdAt: 'Just now',
        views: 1,
        type: 'ai_generated',
        aiMotionStyle: motionStyle,
      };

      onPublishVideo(newVid);
      setIsGeneratingVideo(false);
      setPublishSuccess(true);

      setTimeout(() => setPublishSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 pb-24 space-y-6 text-white animate-fade-in">
      {/* Studio Header */}
      <div className="flex items-center space-x-3 p-4 rounded-3xl bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-fuchsia-500/20 border border-slate-800">
        <div className="p-3 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-fuchsia-600 text-slate-950 font-black shadow-lg">
          <Wand2 className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-extrabold text-base tracking-tight text-white flex items-center gap-2">
            Zippy {t.aiStudio}
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500 text-white uppercase">
              Pro
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">{t.tagline}</p>
        </div>
      </div>

      {/* 1. IMAGE-TO-VIDEO GENERATOR */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Video className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-sm text-white">{t.imageToVideo}</h3>
          </div>
          <span className="text-xs text-amber-400 font-extrabold px-2 py-0.5 rounded-md bg-amber-500/10">
            {duration}s Video
          </span>
        </div>

        {/* Live Canvas Video Preview */}
        <div className="relative w-full h-72 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-inner flex items-center justify-center">
          <GenerativeCanvasVideo
            imageUrl={selectedImage}
            motionStyle={motionStyle}
            isPlaying={true}
          />

          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700 text-[10px] font-bold text-amber-400 flex items-center gap-1 shadow-md">
            <Sparkles className="w-3 h-3" />
            <span>AI Motion Engine Active</span>
          </div>
        </div>

        {/* Select Image or Upload Custom */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-2">
            Select Base Image or Upload:
          </label>
          <div className="grid grid-cols-5 gap-2">
            {samplePhotos.map((photo, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(photo)}
                className={`h-14 rounded-xl overflow-hidden border-2 transition ${
                  selectedImage === photo
                    ? 'border-rose-500 scale-105 shadow-md shadow-rose-500/20'
                    : 'border-slate-800 hover:border-slate-700 opacity-70'
                }`}
              >
                <img src={photo} alt="sample" className="w-full h-full object-cover" />
              </button>
            ))}

            {/* Custom Upload Button */}
            <label className="h-14 rounded-xl border-2 border-dashed border-slate-700 hover:border-rose-500 bg-slate-950 flex flex-col items-center justify-center cursor-pointer transition">
              <Upload className="w-4 h-4 text-rose-400" />
              <span className="text-[9px] text-slate-400 font-bold mt-1">Upload</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>
        </div>

        {/* Video Duration Selector (8s, 15s, 30s, 60s) */}
        <div>
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-2">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.durationLabel}:</span>
          </label>
          <div className="grid grid-cols-4 gap-2">
            {[8, 15, 30, 60].map((sec) => (
              <button
                key={sec}
                onClick={() => setDuration(sec)}
                className={`py-2 rounded-xl text-xs font-bold transition ${
                  duration === sec
                    ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 shadow-md'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                {sec} {t.seconds}
              </button>
            ))}
          </div>
        </div>

        {/* Motion Style Selector */}
        <div>
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-2">
            <Film className="w-3.5 h-3.5 text-fuchsia-400" />
            <span>{t.motionStyle}:</span>
          </label>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              { id: 'cyber_pulse', name: 'Cyberpunk Pulse ⚡' },
              { id: 'neon_drift', name: 'Neon Drift 🌌' },
              { id: 'cinematic_zoom', name: 'Cinematic Zoom 🎬' },
              { id: 'glitch_wave', name: 'Glitch Wave 👾' },
            ].map((style) => (
              <button
                key={style.id}
                onClick={() => setMotionStyle(style.id)}
                className={`p-2.5 rounded-xl font-medium text-left border transition ${
                  motionStyle === style.id
                    ? 'bg-rose-500/20 border-rose-500 text-rose-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                {style.name}
              </button>
            ))}
          </div>
        </div>

        {/* Audio Track Selector */}
        <div>
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 mb-2">
            <Music className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t.audioTrack}:</span>
          </label>
          <div className="space-y-1.5">
            {sampleAudioTracks.map((track) => (
              <button
                key={track.id}
                onClick={() => setSelectedAudio(track)}
                className={`w-full p-2.5 rounded-xl text-xs flex items-center justify-between border transition ${
                  selectedAudio.id === track.id
                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center space-x-2 truncate">
                  <Music className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="truncate">{track.title}</span>
                </div>
                <span className="text-[10px] text-slate-500">{track.durationSec}s</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. AI MULTILINGUAL CAPTION GENERATOR */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Globe className="w-5 h-5 text-fuchsia-400" />
            <h3 className="font-bold text-sm text-white">{t.aiCaptions}</h3>
          </div>
          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-fuchsia-500/20 text-fuchsia-400 uppercase">
            EN · HI · ZH · RU
          </span>
        </div>

        {/* Topic Input Box */}
        <div className="space-y-2">
          <input
            type="text"
            value={promptTopic}
            onChange={(e) => setPromptTopic(e.target.value)}
            placeholder={t.promptPlaceholder}
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 transition"
          />

          <button
            onClick={handleGenerateCaptions}
            disabled={isGeneratingCaptions || !promptTopic.trim()}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500 text-slate-950 font-black text-xs flex items-center justify-center space-x-2 shadow-lg hover:brightness-110 active:scale-95 disabled:opacity-50 transition"
          >
            {isGeneratingCaptions ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                <span>Generating Captions...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-slate-950 fill-slate-950" />
                <span>{t.generateCaption}</span>
              </>
            )}
          </button>
        </div>

        {/* Captions Display Box in 4 Languages */}
        <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 space-y-3">
          <h4 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>{t.aiCaptionResult}</span>
            <span className="text-amber-400 text-[10px]">Auto-Translated</span>
          </h4>

          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/60">
              <span className="text-[10px] font-bold text-rose-400 block mb-0.5">🇬🇧 English</span>
              <p className="text-slate-200">{captionsResult.en}</p>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/60">
              <span className="text-[10px] font-bold text-amber-400 block mb-0.5">🇮🇳 Hindi (हिंदी)</span>
              <p className="text-slate-200">{captionsResult.hi}</p>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/60">
              <span className="text-[10px] font-bold text-emerald-400 block mb-0.5">🇨🇳 Chinese (中文)</span>
              <p className="text-slate-200">{captionsResult.zh}</p>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/60">
              <span className="text-[10px] font-bold text-fuchsia-400 block mb-0.5">🇷🇺 Russian (Русский)</span>
              <p className="text-slate-200">{captionsResult.ru}</p>
            </div>
          </div>

          {/* Hashtags */}
          <div className="pt-2 border-t border-slate-800 flex flex-wrap gap-1.5">
            {hashtagsResult.map((tag) => (
              <span key={tag} className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 text-[10px] font-bold">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* PUBLISH BUTTON */}
      <div className="pt-2">
        <button
          onClick={handlePublish}
          disabled={isGeneratingVideo}
          className="w-full py-4 rounded-3xl bg-gradient-to-r from-amber-400 via-rose-500 to-fuchsia-600 text-slate-950 font-black text-sm uppercase tracking-wider flex items-center justify-center space-x-2 shadow-2xl shadow-rose-500/30 hover:brightness-110 active:scale-95 transition"
        >
          {isGeneratingVideo ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-slate-950" />
              <span>{t.generating}</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5 text-slate-950" />
              <span>{t.publishVideo}</span>
            </>
          )}
        </button>

        {publishSuccess && (
          <div className="mt-3 p-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold text-center animate-bounce">
            🎉 {t.generatedSuccess}
          </div>
        )}
      </div>
    </div>
  );
};
