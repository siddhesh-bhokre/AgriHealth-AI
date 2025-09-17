import React from 'react';
import { CloseIcon } from './Icons';

interface ErrorBannerProps {
  message: string | null;
  onClose: () => void;
}

export const ErrorBanner: React.FC<ErrorBannerProps> = ({ message, onClose }) => {
  if (!message) {
    return null;
  }

  return (
    <div 
      className="absolute top-20 left-1/2 -translate-x-1/2 w-11/12 max-w-lg bg-red-600/90 text-white p-3 rounded-lg shadow-lg z-20 flex items-center justify-between animate-fade-in-down"
      role="alert"
    >
      <span className="flex-grow pr-2">{message}</span>
      <button 
        onClick={onClose} 
        className="p-1 rounded-full hover:bg-red-500/50 transition-colors flex-shrink-0"
        aria-label="Dismiss error message"
      >
        <CloseIcon className="w-5 h-5" />
      </button>
    </div>
  );
};
