
import React, { useState, useRef, useEffect } from 'react';
import type { LanguageOption } from '../types';
import { LanguageCode } from '../types';
import { ChecklistIcon, SpeakerOnIcon, SpeakerOffIcon, GlobeIcon } from './Icons';

interface HeaderProps {
  currentLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  languageOptions: LanguageOption[];
  onToggleTodoList: () => void;
  isVoiceEnabled: boolean;
  onToggleVoice: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  onLanguageChange,
  languageOptions,
  onToggleTodoList,
  isVoiceEnabled,
  onToggleVoice,
}) => {
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLangSelect = (langCode: LanguageCode) => {
    onLanguageChange(langCode);
    setIsLangMenuOpen(false);
  };

  return (
    <header className="bg-slate-900/30 backdrop-blur-lg p-4 border-b border-slate-700 flex justify-between items-center fixed top-0 left-0 right-0 z-10 animate-fade-in-down">
      <div className="flex items-center">
        <div className="text-xl font-bold tracking-wider">
          <span className="bg-gradient-to-r from-emerald-400 to-sky-400 text-transparent bg-clip-text">
            AgriHealth AI Assistant
          </span>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        {/* Language Dropdown */}
        <div className="relative" ref={langMenuRef}>
          <button
            onClick={() => setIsLangMenuOpen((prev) => !prev)}
            aria-label="Select language"
            className="p-2 rounded-full bg-slate-700 hover:bg-slate-500 text-slate-300 transition-all duration-200 ease-in-out hover:scale-110 active:scale-95"
          >
            <GlobeIcon className="w-5 h-5" />
          </button>

          {isLangMenuOpen && (
            <div className="absolute right-0 mt-2 w-36 bg-slate-800/80 backdrop-blur-lg border border-slate-700 rounded-md shadow-lg z-20 animate-fade-in-down" style={{ animationDuration: '0.2s' }}>
              <ul className="py-1">
                {languageOptions.map((lang) => (
                  <li key={lang.code}>
                    <button
                      onClick={() => handleLangSelect(lang.code)}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors duration-200 ${
                        currentLanguage === lang.code
                          ? 'bg-emerald-600 text-white'
                          : 'text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {lang.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="w-px h-6 bg-slate-700 mx-2"></div>

        <button
          onClick={onToggleVoice}
          aria-label={isVoiceEnabled ? 'Mute AI voice' : 'Unmute AI voice'}
          className="p-2 rounded-full bg-slate-700 hover:bg-slate-500 text-slate-300 transition-all duration-200 ease-in-out hover:scale-110 active:scale-95"
        >
          {isVoiceEnabled ? <SpeakerOnIcon className="w-5 h-5" /> : <SpeakerOffIcon className="w-5 h-5" />}
        </button>
        <button
          onClick={onToggleTodoList}
          aria-label="Open to-do list"
          className="p-2 rounded-full bg-slate-700 hover:bg-slate-500 text-slate-300 transition-all duration-200 ease-in-out hover:scale-110 active:scale-95"
        >
          <ChecklistIcon className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
