import React from 'react';
import type { Suggestion } from '../types';

interface SuggestionChipsProps {
  suggestions: Suggestion[];
  onSelectSuggestion: (prompt: string) => void;
}

export const SuggestionChips: React.FC<SuggestionChipsProps> = ({ suggestions, onSelectSuggestion }) => {
  return (
    <div className="px-4 pb-2 pt-1 flex flex-wrap justify-center gap-2 animate-fade-in-up">
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          onClick={() => onSelectSuggestion(suggestion.prompt)}
          className="px-3 py-1.5 bg-slate-700/60 border border-slate-600 rounded-full text-sm text-slate-200 hover:bg-slate-600/80 transition-all duration-200 ease-in-out"
        >
          {suggestion.label}
        </button>
      ))}
    </div>
  );
};