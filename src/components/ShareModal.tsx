import React, { useState } from 'react';
import { X, Copy, Check, Download, QrCode, Share2, MessageCircle, Send } from 'lucide-react';
import { ShortVideo, LanguageCode } from '../types';
import { translations } from '../utils/i18n';

interface ShareModalProps {
  video: ShortVideo;
  language: LanguageCode;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ video, language, onClose }) => {
  const t = translations[language];
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);

  const videoShareUrl = `${window.location.origin}/#video-${video.id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(videoShareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = video.videoUrl;
    a.download = `Zippy_${video.id}.mp4`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Share2 className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-white text-sm">{t.share}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video Preview Snippet */}
        <div className="flex items-center space-x-3 bg-slate-950 p-2.5 rounded-2xl border border-slate-800">
          <img
            src={video.coverUrl}
            alt={video.title}
            className="w-12 h-16 rounded-xl object-cover border border-slate-700"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-xs text-white truncate">{video.title}</h4>
            <p className="text-[10px] text-slate-400 mt-0.5">@{video.creator.username}</p>
            <span className="inline-block mt-1 px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-400 text-[9px] font-bold">
              {video.duration}s
            </span>
          </div>
        </div>

        {/* QR Code Section */}
        {showQr && (
          <div className="flex flex-col items-center justify-center bg-slate-950 p-4 rounded-2xl border border-slate-800 animate-fade-in">
            <div className="w-32 h-32 bg-white p-2 rounded-xl flex items-center justify-center shadow-lg">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(videoShareUrl)}`}
                alt="QR Code"
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-2">Scan QR code to watch on mobile</p>
          </div>
        )}

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-4 gap-2 text-center text-xs">
          <button
            onClick={handleCopy}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
          >
            {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5 text-amber-400" />}
            <span className="text-[10px] font-semibold mt-1.5">{copied ? t.linkCopied : t.copyLink}</span>
          </button>

          <button
            onClick={() => setShowQr(!showQr)}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
          >
            <QrCode className="w-5 h-5 text-fuchsia-400" />
            <span className="text-[10px] font-semibold mt-1.5">QR Code</span>
          </button>

          <button
            onClick={handleDownload}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
          >
            <Download className="w-5 h-5 text-rose-400" />
            <span className="text-[10px] font-semibold mt-1.5">{t.downloadVideo}</span>
          </button>

          <button
            onClick={() => {
              window.open(`https://wa.me/?text=${encodeURIComponent(videoShareUrl)}`, '_blank');
            }}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
          >
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            <span className="text-[10px] font-semibold mt-1.5">WhatsApp</span>
          </button>
        </div>

        {/* Quick Link Field */}
        <div className="flex items-center space-x-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
          <input
            type="text"
            readOnly
            value={videoShareUrl}
            className="flex-1 bg-transparent text-xs text-slate-400 focus:outline-none px-2"
          />
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 font-bold text-xs rounded-lg hover:brightness-110 transition"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  );
};
