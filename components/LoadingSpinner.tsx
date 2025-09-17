
import React from 'react';
import { BotIcon } from './Icons';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex items-start gap-4 my-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-sky-500 flex items-center justify-center shadow-lg">
        <BotIcon className="w-6 h-6 text-white animate-glow" />
      </div>
      <div className="max-w-xl p-4 rounded-2xl shadow-md bg-slate-700 rounded-bl-none flex items-center space-x-2">
        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
      </div>
    </div>
  );
};