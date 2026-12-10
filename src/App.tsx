import React, { useState, useEffect } from 'react';
import { ActiveTab, LanguageCode, ShortVideo, VideoComment } from './types';
import { initialVideos, initialComments } from './utils/mockData';
import { HeaderTop } from './components/HeaderTop';
import { NavbarBottom } from './components/NavbarBottom';
import { VideoPlayer } from './components/VideoPlayer';
import { CommentDrawer } from './components/CommentDrawer';
import { ShareModal } from './components/ShareModal';
import { AiStudio } from './components/AiStudio';
import { DiscoverView } from './components/DiscoverView';
import { CreatorProfileView } from './components/CreatorProfileView';
import { InboxView } from './components/InboxView';
import { ChevronUp, ChevronDown } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('feed');
  const [language, setLanguage] = useState<LanguageCode>('en');

  // Video State
  const [videos, setVideos] = useState<ShortVideo[]>(initialVideos);
  const [currentVideoIndex, setCurrentVideoIndex] = useState<number>(0);

  // Social States
  const [commentsMap, setCommentsMap] = useState<Record<string, VideoComment[]>>(initialComments);
  const [activeCommentVideo, setActiveCommentVideo] = useState<ShortVideo | null>(null);
  const [activeShareVideo, setActiveShareVideo] = useState<ShortVideo | null>(null);

  // Keyboard navigation for video feed
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeTab === 'feed') {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          handleNextVideo();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          handlePrevVideo();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, currentVideoIndex, videos.length]);

  const handleNextVideo = () => {
    if (currentVideoIndex < videos.length - 1) {
      setCurrentVideoIndex((prev) => prev + 1);
    }
  };

  const handlePrevVideo = () => {
    if (currentVideoIndex > 0) {
      setCurrentVideoIndex((prev) => prev - 1);
    }
  };

  const handleLikeToggle = (videoId: string) => {
    setVideos((prev) =>
      prev.map((v) => {
        if (v.id === videoId) {
          return {
            ...v,
            isLiked: !v.isLiked,
            likes: v.isLiked ? v.likes - 1 : v.likes + 1,
          };
        }
        return v;
      })
    );
  };

  const handleFollowToggle = (creatorId: string) => {
    setVideos((prev) =>
      prev.map((v) => {
        if (v.creator.id === creatorId) {
          return {
            ...v,
            creator: {
              ...v.creator,
              isFollowing: !v.creator.isFollowing,
            },
          };
        }
        return v;
      })
    );
  };

  const handleAddComment = (videoId: string, text: string) => {
    const newComment: VideoComment = {
      id: `comment_${Date.now()}`,
      videoId,
      user: {
        name: 'My Creator Studio',
        username: 'zippy_creator',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      },
      text,
      createdAt: 'Just now',
      likes: 0,
      isLiked: false,
    };

    setCommentsMap((prev) => ({
      ...prev,
      [videoId]: [newComment, ...(prev[videoId] || [])],
    }));

    setVideos((prev) =>
      prev.map((v) => (v.id === videoId ? { ...v, commentsCount: v.commentsCount + 1 } : v))
    );
  };

  const handlePublishVideo = (newVideo: ShortVideo) => {
    setVideos((prev) => [newVideo, ...prev]);
    setCurrentVideoIndex(0);
    setActiveTab('feed');
  };

  const currentVideo = videos[currentVideoIndex] || videos[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-start font-sans selection:bg-rose-500 selection:text-white">
      {/* Mobile Frame Container (Responsive Centered Viewport on Desktop, Full on Mobile) */}
      <div className="w-full max-w-md min-h-screen bg-slate-950 shadow-2xl flex flex-col relative border-x border-slate-900 overflow-x-hidden">
        {/* Top Header */}
        <HeaderTop
          language={language}
          onLanguageChange={setLanguage}
          onOpenAiStudio={() => setActiveTab('ai')}
          onOpenSearch={() => setActiveTab('discover')}
        />

        {/* Main Screen Content View */}
        <main className="flex-1 relative flex flex-col">
          {/* 1. FEED VIEW */}
          {activeTab === 'feed' && currentVideo && (
            <div className="relative flex-1 p-2 flex flex-col items-center justify-center">
              <VideoPlayer
                key={currentVideo.id}
                video={currentVideo}
                language={language}
                isActive={activeTab === 'feed'}
                onLikeToggle={handleLikeToggle}
                onFollowToggle={handleFollowToggle}
                onOpenComments={(vid) => setActiveCommentVideo(vid)}
                onOpenShare={(vid) => setActiveShareVideo(vid)}
                onOpenProfile={() => setActiveTab('profile')}
              />

              {/* Next/Prev Video Floating Swipe Controls */}
              <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col space-y-3 z-30 pointer-events-auto">
                <button
                  onClick={handlePrevVideo}
                  disabled={currentVideoIndex === 0}
                  className="p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700/80 backdrop-blur-md shadow-lg disabled:opacity-30 transition"
                  title="Previous Video (Up Arrow)"
                >
                  <ChevronUp className="w-5 h-5 text-amber-400" />
                </button>
                <button
                  onClick={handleNextVideo}
                  disabled={currentVideoIndex === videos.length - 1}
                  className="p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700/80 backdrop-blur-md shadow-lg disabled:opacity-30 transition"
                  title="Next Video (Down Arrow)"
                >
                  <ChevronDown className="w-5 h-5 text-rose-400" />
                </button>
              </div>
            </div>
          )}

          {/* 2. DISCOVER VIEW */}
          {activeTab === 'discover' && (
            <DiscoverView
              language={language}
              videos={videos}
              onSelectVideo={(vid) => {
                const idx = videos.findIndex((v) => v.id === vid.id);
                if (idx !== -1) setCurrentVideoIndex(idx);
                setActiveTab('feed');
              }}
            />
          )}

          {/* 3. AI STUDIO VIEW */}
          {activeTab === 'ai' && (
            <AiStudio language={language} onPublishVideo={handlePublishVideo} />
          )}

          {/* 4. INBOX VIEW */}
          {activeTab === 'inbox' && <InboxView language={language} />}

          {/* 5. CREATOR PROFILE VIEW */}
          {activeTab === 'profile' && (
            <CreatorProfileView
              language={language}
              onLanguageChange={setLanguage}
              myVideos={videos.filter((v) => v.creator.id === 'user_me' || v.type === 'ai_generated')}
              likedVideos={videos.filter((v) => v.isLiked)}
              onSelectVideo={(vid) => {
                const idx = videos.findIndex((v) => v.id === vid.id);
                if (idx !== -1) setCurrentVideoIndex(idx);
                setActiveTab('feed');
              }}
            />
          )}
        </main>

        {/* Bottom Navigation */}
        <NavbarBottom
          activeTab={activeTab}
          onTabChange={setActiveTab}
          language={language}
          unreadCount={3}
        />

        {/* Slide-Up Comments Drawer */}
        {activeCommentVideo && (
          <CommentDrawer
            video={activeCommentVideo}
            comments={commentsMap[activeCommentVideo.id] || []}
            language={language}
            onClose={() => setActiveCommentVideo(null)}
            onAddComment={handleAddComment}
          />
        )}

        {/* Share Video Modal */}
        {activeShareVideo && (
          <ShareModal
            video={activeShareVideo}
            language={language}
            onClose={() => setActiveShareVideo(null)}
          />
        )}
      </div>
    </div>
  );
}
