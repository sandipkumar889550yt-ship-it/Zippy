import React, { useState } from 'react';
import {
  User,
  Heart,
  Grid,
  Bookmark,
  Globe,
  Edit3,
  Check,
  Sparkles,
  Settings,
  Share2,
} from 'lucide-react';
import { Creator, ShortVideo, LanguageCode } from '../types';
import { translations, languageNames, formatCompactNumber } from '../utils/i18n';

interface CreatorProfileViewProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  myVideos: ShortVideo[];
  likedVideos: ShortVideo[];
  onSelectVideo: (video: ShortVideo) => void;
}

export const CreatorProfileView: React.FC<CreatorProfileViewProps> = ({
  language,
  onLanguageChange,
  myVideos,
  likedVideos,
  onSelectVideo,
}) => {
  const t = translations[language];

  const [activeTab, setActiveTab] = useState<'videos' | 'liked' | 'drafts'>('videos');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const [creatorProfile, setCreatorProfile] = useState<Creator>({
    id: 'user_me',
    name: 'Aarav Sharma',
    username: 'aarav_zippy',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    bio: t.bioDefault,
    verified: true,
    isFollowing: false,
    followers: 124500,
    following: 182,
    totalLikes: 3420000,
  });

  const [editName, setEditName] = useState(creatorProfile.name);
  const [editBio, setEditBio] = useState(creatorProfile.bio);

  const handleSaveProfile = () => {
    setCreatorProfile({
      ...creatorProfile,
      name: editName,
      bio: editBio,
    });
    setIsEditingProfile(false);
  };

  const displayedVideos = activeTab === 'videos' ? myVideos : likedVideos;

  return (
    <div className="w-full max-w-md mx-auto p-4 pb-24 space-y-5 text-white animate-fade-in">
      {/* Profile Header & Avatar Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4 text-center relative overflow-hidden">
        {/* Background Accent Banner */}
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-fuchsia-600/20" />

        {/* Avatar */}
        <div className="relative pt-4 flex justify-center">
          <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600 shadow-2xl">
            <img
              src={creatorProfile.avatar}
              alt={creatorProfile.name}
              className="w-full h-full rounded-full object-cover border-2 border-slate-950"
            />
          </div>
        </div>

        {/* Name & Handle */}
        <div>
          <h2 className="font-extrabold text-lg text-white flex items-center justify-center gap-1.5">
            {creatorProfile.name}
            {creatorProfile.verified && (
              <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-black inline-flex items-center justify-center">
                ✓
              </span>
            )}
          </h2>
          <p className="text-xs text-amber-400 font-semibold mt-0.5">@{creatorProfile.username}</p>
          <p className="text-xs text-slate-300 mt-2 max-w-xs mx-auto leading-relaxed">{creatorProfile.bio}</p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-800/80 text-center">
          <div>
            <span className="block font-black text-sm text-white">
              {formatCompactNumber(creatorProfile.following)}
            </span>
            <span className="text-[10px] text-slate-400 font-medium uppercase">{t.following}</span>
          </div>
          <div>
            <span className="block font-black text-sm text-white">
              {formatCompactNumber(creatorProfile.followers)}
            </span>
            <span className="text-[10px] text-slate-400 font-medium uppercase">{t.followers}</span>
          </div>
          <div>
            <span className="block font-black text-sm text-amber-400">
              {formatCompactNumber(creatorProfile.totalLikes)}
            </span>
            <span className="text-[10px] text-slate-400 font-medium uppercase">{t.likes}</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-center space-x-2 pt-1">
          <button
            onClick={() => setIsEditingProfile(true)}
            className="flex-1 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 flex items-center justify-center space-x-1.5 transition"
          >
            <Edit3 className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.editProfile}</span>
          </button>

          {/* Quick Language Toggle */}
          <div className="relative group">
            <button className="px-3 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-amber-400 border border-slate-700 flex items-center space-x-1 transition">
              <Globe className="w-4 h-4" />
              <span className="uppercase">{language}</span>
            </button>

            <div className="absolute right-0 bottom-full mb-2 w-44 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all z-50">
              <p className="text-[10px] font-bold text-slate-400 px-2 py-1 uppercase">{t.selectLanguage}</p>
              {(Object.keys(languageNames) as LanguageCode[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onLanguageChange(lang)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs font-medium flex items-center justify-between ${
                    language === lang ? 'bg-rose-500/20 text-rose-300 font-bold' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>{languageNames[lang]}</span>
                  {language === lang && <Check className="w-3 h-3 text-rose-400" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Profile Video Grid Tabs */}
      <div className="space-y-3">
        <div className="flex border-b border-slate-800 text-xs font-bold text-slate-400">
          <button
            onClick={() => setActiveTab('videos')}
            className={`flex-1 py-3 flex items-center justify-center space-x-2 border-b-2 transition ${
              activeTab === 'videos'
                ? 'border-amber-400 text-amber-400'
                : 'border-transparent hover:text-slate-200'
            }`}
          >
            <Grid className="w-4 h-4" />
            <span>
              {t.myVideos} ({myVideos.length})
            </span>
          </button>

          <button
            onClick={() => setActiveTab('liked')}
            className={`flex-1 py-3 flex items-center justify-center space-x-2 border-b-2 transition ${
              activeTab === 'liked'
                ? 'border-rose-400 text-rose-400'
                : 'border-transparent hover:text-slate-200'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>
              {t.likedVideos} ({likedVideos.length})
            </span>
          </button>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-3 gap-2">
          {displayedVideos.map((vid) => (
            <div
              key={vid.id}
              onClick={() => onSelectVideo(vid)}
              className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 group cursor-pointer shadow-md hover:scale-105 transition-all"
            >
              <img src={vid.coverUrl} alt={vid.title} className="w-full h-full object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-2 flex flex-col justify-between">
                <span className="self-end px-1.5 py-0.5 rounded-md bg-slate-950/80 text-[9px] font-bold text-amber-400 border border-slate-700">
                  {vid.duration}s
                </span>

                <div className="flex items-center space-x-1 text-[10px] font-bold text-white">
                  <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
                  <span>{formatCompactNumber(vid.likes)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditingProfile && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
            <h3 className="font-extrabold text-sm text-white border-b border-slate-800 pb-2">
              {t.editProfile}
            </h3>

            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1">Display Name</label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1">Bio</label>
              <textarea
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            <div className="flex space-x-2 pt-2">
              <button
                onClick={() => setIsEditingProfile(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 text-xs font-bold text-slate-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 text-xs font-bold"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
