import React, { useState } from 'react';
import { X, Send, Heart, MessageSquare } from 'lucide-react';
import { ShortVideo, VideoComment, LanguageCode } from '../types';
import { translations } from '../utils/i18n';

interface CommentDrawerProps {
  video: ShortVideo;
  comments: VideoComment[];
  language: LanguageCode;
  onClose: () => void;
  onAddComment: (videoId: string, text: string) => void;
}

export const CommentDrawer: React.FC<CommentDrawerProps> = ({
  video,
  comments,
  language,
  onClose,
  onAddComment,
}) => {
  const t = translations[language];
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onAddComment(video.id, inputText.trim());
    setInputText('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex flex-col justify-end">
      <div className="w-full max-w-md mx-auto h-[60vh] bg-slate-900 border-t border-slate-800 rounded-t-3xl flex flex-col shadow-2xl overflow-hidden animate-slide-up">
        {/* Drawer Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-rose-400" />
            <h3 className="font-bold text-white text-sm">
              {comments.length} {t.comments}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Comment List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {comments.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 py-10">
              <MessageSquare className="w-10 h-10 mb-2 stroke-1 text-slate-600" />
              <p className="text-xs">{t.noComments}</p>
            </div>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="flex items-start space-x-3 text-xs">
                <img
                  src={comment.user.avatar}
                  alt={comment.user.name}
                  className="w-8 h-8 rounded-full object-cover border border-slate-700 flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">@{comment.user.username}</span>
                    <span className="text-[10px] text-slate-500">{comment.createdAt}</span>
                  </div>
                  <p className="text-slate-300 mt-0.5 leading-normal">{comment.text}</p>
                </div>
                <button className="flex flex-col items-center text-slate-500 hover:text-rose-400 transition">
                  <Heart className="w-3.5 h-3.5" />
                  <span className="text-[9px] mt-0.5">{comment.likes}</span>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Comment Input Form */}
        <form
          onSubmit={handleSubmit}
          className="p-3 bg-slate-950 border-t border-slate-800 flex items-center space-x-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t.writeComment}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-full px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 transition"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="p-2.5 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 font-bold disabled:opacity-40 hover:brightness-110 active:scale-95 transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
