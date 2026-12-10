import React from 'react';
import { Sparkles, Globe, Search } from 'lucide-react';
import { LanguageCode } from '../types';
import { translations, languageNames } from '../utils/i18n';

interface HeaderTopProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onOpenAiStudio: () => void;
  onOpenSearch: () => void;
}

export const HeaderTop: React.FC<HeaderTopProps> = ({
  language,
  onLanguageChange,
  onOpenAiStudio,
  onOpenSearch,
}) => {
  const t = translations[language];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 text-white px-4 py-3 flex items-center justify-between shadow-md">
      {/* Brand Logo & Name */}
      <div className="flex items-center space-x-2">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 via-rose-500 to-fuchsia-600 p-[2px] shadow-lg shadow-rose-500/20">
          <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
            <span className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-400 to-fuchsia-400">
              ⚡
            </span>
          </div>
        </div>
        <div>
          <h1 className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1.5">
            Zippy
            <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950">
              AI
            </span>
          </h1>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-2">
        {/* Language Selector Dropdown */}
        <div className="relative group">
          <button
            id="header-lang-btn"
            className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
            title={t.selectLanguage}
          >
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <span className="uppercase">{language}</span>
          </button>
          
          <div className="absolute right-0 top-full mt-1 w-44 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1.5 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50">
            <p className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1">
              {t.selectLanguage}
            </p>
            {(Object.keys(languageNames) as LanguageCode[]).map((lang) => (
              <button
                key={lang}
                onClick={() => onLanguageChange(lang)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition ${
                  language === lang
                    ? 'bg-rose-500/20 text-rose-300 font-semibold border border-rose-500/30'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>{languageNames[lang]}</span>
                {language === lang && <span className="text-rose-400 text-xs">✓</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Search Icon */}
        <button
          id="header-search-btn"
          onClick={onOpenSearch}
          className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition"
          title={t.searchPlaceholder}
        >
          <Search className="w-4 h-4" />
        </button>

        {/* AI Studio Trigger Button */}
        <button
          id="header-aistudio-btn"
          onClick={onOpenAiStudio}
          className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 via-rose-500 to-fuchsia-600 text-slate-950 font-bold text-xs shadow-md shadow-rose-500/25 hover:brightness-110 active:scale-95 transition"
        >
          <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
          <span>AI Studio</span>
        </button>
      </div>
    </header>
  );
};
