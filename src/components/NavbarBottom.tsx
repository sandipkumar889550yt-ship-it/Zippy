import React from 'react';
import { Home, Compass, Plus, MessageSquare, User } from 'lucide-react';
import { ActiveTab, LanguageCode } from '../types';
import { translations } from '../utils/i18n';

interface NavbarBottomProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  language: LanguageCode;
  unreadCount?: number;
}

export const NavbarBottom: React.FC<NavbarBottomProps> = ({
  activeTab,
  onTabChange,
  language,
  unreadCount = 3,
}) => {
  const t = translations[language];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 text-slate-300 px-2 py-2 flex items-center justify-around max-w-md mx-auto shadow-2xl">
      {/* Feed Tab */}
      <button
        id="nav-tab-feed"
        onClick={() => onTabChange('feed')}
        className={`flex flex-col items-center justify-center w-16 py-1 rounded-xl transition ${
          activeTab === 'feed'
            ? 'text-rose-400 font-bold scale-105'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        <Home className={`w-5 h-5 ${activeTab === 'feed' ? 'stroke-[2.5px]' : 'stroke-2'}`} />
        <span className="text-[10px] mt-1 tracking-tight">{t.feed}</span>
      </button>

      {/* Discover Tab */}
      <button
        id="nav-tab-discover"
        onClick={() => onTabChange('discover')}
        className={`flex flex-col items-center justify-center w-16 py-1 rounded-xl transition ${
          activeTab === 'discover'
            ? 'text-rose-400 font-bold scale-105'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        <Compass className={`w-5 h-5 ${activeTab === 'discover' ? 'stroke-[2.5px]' : 'stroke-2'}`} />
        <span className="text-[10px] mt-1 tracking-tight">{t.discover}</span>
      </button>

      {/* AI Studio / Create Button (Highlighted Center Action) */}
      <button
        id="nav-tab-create-ai"
        onClick={() => onTabChange('ai')}
        className="flex flex-col items-center justify-center -mt-4"
        title={t.imageToVideo}
      >
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600 p-[3px] shadow-lg shadow-rose-500/40 hover:scale-110 active:scale-95 transition-all">
          <div className="w-full h-full bg-slate-950 rounded-[13px] flex items-center justify-center">
            <Plus className="w-6 h-6 text-amber-300 stroke-[3px]" />
          </div>
        </div>
        <span className="text-[9px] font-extrabold tracking-tight text-amber-400 mt-0.5 uppercase">
          AI Create
        </span>
      </button>

      {/* Inbox Tab */}
      <button
        id="nav-tab-inbox"
        onClick={() => onTabChange('inbox')}
        className={`relative flex flex-col items-center justify-center w-16 py-1 rounded-xl transition ${
          activeTab === 'inbox'
            ? 'text-rose-400 font-bold scale-105'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        <div className="relative">
          <MessageSquare className={`w-5 h-5 ${activeTab === 'inbox' ? 'stroke-[2.5px]' : 'stroke-2'}`} />
          {unreadCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white font-extrabold text-[9px] w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
              {unreadCount}
            </span>
          )}
        </div>
        <span className="text-[10px] mt-1 tracking-tight">{t.inbox}</span>
      </button>

      {/* Profile Tab */}
      <button
        id="nav-tab-profile"
        onClick={() => onTabChange('profile')}
        className={`flex flex-col items-center justify-center w-16 py-1 rounded-xl transition ${
          activeTab === 'profile'
            ? 'text-rose-400 font-bold scale-105'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        <User className={`w-5 h-5 ${activeTab === 'profile' ? 'stroke-[2.5px]' : 'stroke-2'}`} />
        <span className="text-[10px] mt-1 tracking-tight">{t.profile}</span>
      </button>
    </nav>
  );
};
