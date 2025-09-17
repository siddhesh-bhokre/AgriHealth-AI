import React from 'react';
import { Role } from '../types';
import type { Message as MessageType } from '../types';
import { UserIcon, BotIcon } from './Icons';

interface MessageProps {
  message: MessageType;
}

export const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.role === Role.USER;

  return (
    <div className={`flex items-start gap-4 my-4 animate-fade-in-up ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-sky-400 flex items-center justify-center shadow-lg">
          <BotIcon className="w-6 h-6 text-white" />
        </div>
      )}
      <div className={`max-w-xl ${isUser ? '' : 'gradient-border rounded-2xl rounded-bl-none'}`}>
        <div
          className={`px-5 py-3 rounded-2xl shadow-md backdrop-blur-md ${
            isUser
              ? 'bg-sky-600/20 border border-sky-400/30 rounded-br-none'
              : 'bg-slate-800/70 rounded-bl-none h-full w-full'
          }`}
        >
          {isUser && message.imageUrl && (
            <img 
              src={message.imageUrl} 
              alt="User upload" 
              className="rounded-lg mb-2 max-w-full h-auto max-h-64 object-cover" 
            />
          )}
          {message.content && (
             <p className="text-slate-100 whitespace-pre-wrap leading-relaxed">{message.content}</p>
          )}
        </div>
      </div>
       {isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center shadow-lg">
          <UserIcon className="w-6 h-6 text-slate-200" />
        </div>
      )}
    </div>
  );
};