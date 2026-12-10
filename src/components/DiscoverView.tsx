import React, { useState } from 'react';
import { Search, Flame, Hash, Music, Play, Sparkles } from 'lucide-react';
import { LanguageCode, ShortVideo } from '../types';
import { translations } from '../utils/i18n';
import { sampleAudioTracks } from '../utils/mockData';

interface DiscoverViewProps {
  language: LanguageCode;
  videos: ShortVideo[];
  onSelectVideo: (video: ShortVideo) => void;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  language,
  videos,
  onSelectVideo,
}) => {
  const t = translations[language];
  const [searchTerm, setSearchTerm] = useState('');

  const hashtags = [
    { name: 'ZippyAI', count: '2.4M videos', color: 'from-amber-500 to-rose-500' },
    { name: 'ImageToVideo', count: '1.8M videos', color: 'from-rose-500 to-fuchsia-600' },
    { name: 'Shorts', count: '5.2M videos', color: 'from-fuchsia-500 to-indigo-600' },
    { name: 'BollywoodBeat', count: '890K videos', color: 'from-amber-500 to-emerald-500' },
    { name: 'LoFiVibes', count: '1.2M videos', color: 'from-indigo-500 to-rose-500' },
  ];

  const filteredVideos = videos.filter(
    (v) =>
      v.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.creator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.hashtags.some((h) => h.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="w-full max-w-md mx-auto p-4 pb-24 space-y-6 text-white animate-fade-in">
      {/* Search Input Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-11 pr-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 transition shadow-inner"
        />
      </div>

      {/* Trending Hashtags Horizontal Scroll */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Flame className="w-5 h-5 text-amber-400" />
            <h3 className="font-extrabold text-sm text-white">{t.trendingHashtags}</h3>
          </div>
        </div>

        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-none">
          {hashtags.map((tag) => (
            <div
              key={tag.name}
              onClick={() => setSearchTerm(tag.name)}
              className="flex-shrink-0 p-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 cursor-pointer transition shadow-md w-36 space-y-2 group"
            >
              <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${tag.color} flex items-center justify-center text-slate-950 font-black shadow-md`}>
                <Hash className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-xs text-white group-hover:text-amber-400 transition">
                  #{tag.name}
                </h4>
                <p className="text-[10px] text-slate-400 mt-0.5">{tag.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Short Videos Grid */}
      <div className="space-y-3">
        <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
          <span>Popular Short Videos</span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400">
            8s - 60s
          </span>
        </h3>

        <div className="grid grid-cols-2 gap-3">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              onClick={() => onSelectVideo(video)}
              className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 group cursor-pointer shadow-lg hover:scale-[1.02] transition-all"
            >
              <img
                src={video.coverUrl}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-black/30 p-3 flex flex-col justify-between">
                {/* Duration Tag */}
                <div className="self-end px-2 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-md text-[9px] font-bold text-amber-400 border border-slate-700/80">
                  {video.duration}s
                </div>

                {/* Bottom Title & Creator */}
                <div className="space-y-1">
                  <p className="text-xs font-bold text-white line-clamp-2 leading-snug drop-shadow-md">
                    {video.title}
                  </p>
                  <div className="flex items-center space-x-1.5">
                    <img
                      src={video.creator.avatar}
                      alt={video.creator.name}
                      className="w-4 h-4 rounded-full object-cover"
                    />
                    <span className="text-[10px] text-slate-300 font-medium truncate">
                      @{video.creator.username}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Sound Beats */}
      <div className="space-y-3 bg-slate-900 border border-slate-800 rounded-3xl p-4 shadow-xl">
        <div className="flex items-center space-x-2 border-b border-slate-800 pb-2">
          <Music className="w-5 h-5 text-rose-400" />
          <h3 className="font-extrabold text-sm text-white">{t.trendingSounds}</h3>
        </div>

        <div className="space-y-2">
          {sampleAudioTracks.map((audio) => (
            <div
              key={audio.id}
              className="p-3 rounded-2xl bg-slate-950 border border-slate-800/80 flex items-center justify-between hover:border-slate-700 transition"
            >
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-500 to-fuchsia-600 flex items-center justify-center text-white shadow-md">
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white">{audio.title}</h4>
                  <p className="text-[10px] text-slate-400">{audio.author}</p>
                </div>
              </div>
              <span className="text-xs font-bold text-amber-400">{audio.durationSec}s</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
