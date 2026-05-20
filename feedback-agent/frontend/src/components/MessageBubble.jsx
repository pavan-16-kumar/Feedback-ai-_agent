import React from 'react';
import { User, Bot } from 'lucide-react';

const MessageBubble = ({ message, sender }) => {
  const isUser = sender === 'user';
  
  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-end gap-2`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isUser ? 'bg-indigo-600' : 'bg-emerald-600'}`}>
          {isUser ? <User size={16} className="text-white" /> : <Bot size={16} className="text-white" />}
        </div>
        
        {/* Message Bubble */}
        <div 
          className={`px-4 py-3 rounded-2xl shadow-sm text-sm sm:text-base ${
            isUser 
              ? 'bg-indigo-600 text-white rounded-br-none' 
              : 'bg-slate-800 text-slate-100 border border-slate-700 rounded-bl-none'
          }`}
        >
          {message}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
