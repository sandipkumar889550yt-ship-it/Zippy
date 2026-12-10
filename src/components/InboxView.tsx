import React from 'react';
import { Bell, Heart, UserPlus, Sparkles, MessageCircle } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations } from '../utils/i18n';

interface InboxViewProps {
  language: LanguageCode;
}

export const InboxView: React.FC<InboxViewProps> = ({ language }) => {
  const t = translations[language];

  const notifications = [
    {
      id: 'n1',
      type: 'like',
      title: 'Elena Rostova liked your 15s AI short video',
      time: '10 mins ago',
      icon: <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />,
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100',
    },
    {
      id: 'n2',
      type: 'follow',
      title: 'Chen Wei started following you',
      time: '1 hour ago',
      icon: <UserPlus className="w-4 h-4 text-emerald-400" />,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    },
    {
      id: 'n3',
      type: 'ai',
      title: 'Zippy AI completed multi-language translations for your new post',
      time: '2 hours ago',
      icon: <Sparkles className="w-4 h-4 text-amber-400" />,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
    },
    {
      id: 'n4',
      type: 'comment',
      title: 'Maya Lin commented: "Love the Himalayan vibes! 🏔️"',
      time: '5 hours ago',
      icon: <MessageCircle className="w-4 h-4 text-fuchsia-400" />,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    },
  ];

  return (
    <div className="w-full max-w-md mx-auto p-4 pb-24 space-y-4 text-white animate-fade-in">
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
        <Bell className="w-5 h-5 text-rose-400" />
        <h2 className="font-extrabold text-base text-white">{t.notifications}</h2>
      </div>

      <div className="space-y-2">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between hover:border-slate-700 transition"
          >
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img
                  src={notif.avatar}
                  alt="avatar"
                  className="w-10 h-10 rounded-full object-cover border border-slate-700"
                />
                <div className="absolute -bottom-1 -right-1 p-1 rounded-full bg-slate-950 border border-slate-800">
                  {notif.icon}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-200 leading-snug">{notif.title}</p>
                <span className="text-[10px] text-slate-500 mt-0.5 block">{notif.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
