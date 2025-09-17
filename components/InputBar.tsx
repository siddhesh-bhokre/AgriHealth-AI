
import React, { useState, useRef } from 'react';
import { SendIcon, MicIcon, ImageIcon, CloseIcon } from './Icons';

interface InputBarProps {
  onSendMessage: (text: string, image?: File) => void;
  isListening: boolean;
  onMicClick: () => void;
  isLoading: boolean;
}

export const InputBar: React.FC<InputBarProps> = ({
  onSendMessage,
  isListening,
  onMicClick,
  isLoading,
}) => {
  const [text, setText] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if ((text.trim() || imageFile) && !isLoading) {
      onSendMessage(text, imageFile);
      setText('');
      setImageFile(null);
      setImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };
  
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const isDisabled = isLoading || isListening;

  return (
    <div className="p-4 border-t border-slate-700">
      {imagePreview && (
        <div className="mb-3 relative w-24 h-24 bg-slate-700 p-1 rounded-lg">
            <img src={imagePreview} alt="Selected preview" className="w-full h-full object-cover rounded" />
            <button
                onClick={removeImage}
                className="absolute -top-2 -right-2 bg-slate-800 rounded-full p-1 text-slate-300 hover:bg-slate-600 transition-colors"
                aria-label="Remove image"
            >
                <CloseIcon className="w-4 h-4" />
            </button>
        </div>
      )}
      <div className="flex items-center gap-3">
        <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/*"
            className="hidden"
        />
        <button
            onClick={() => fileInputRef.current?.click()}
            className="p-3 rounded-full bg-slate-700 hover:bg-slate-500 text-slate-300 transition-all duration-200 ease-in-out hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800"
            disabled={isDisabled}
        >
            <ImageIcon className="w-5 h-5" />
        </button>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isListening ? "Listening..." : "Ask about a topic or upload a leaf... "}
          className="flex-grow bg-slate-800/40 border border-slate-600 text-white placeholder-slate-400 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition duration-200 disabled:opacity-50"
          disabled={isDisabled}
        />
        <button
          onClick={onMicClick}
          className={`p-3 rounded-full transition-all duration-200 ease-in-out hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 ${
            isListening
              ? 'bg-red-500 text-white animate-pulse'
              : 'bg-slate-700 hover:bg-slate-500 text-slate-300'
          }`}
          disabled={isLoading}
        >
          <MicIcon className="w-5 h-5" />
        </button>
        <button
          onClick={handleSend}
          className="p-3 bg-emerald-600 text-white rounded-full hover:bg-emerald-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200 ease-in-out hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-emerald-500"
          disabled={(!text.trim() && !imageFile) || isDisabled}
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
