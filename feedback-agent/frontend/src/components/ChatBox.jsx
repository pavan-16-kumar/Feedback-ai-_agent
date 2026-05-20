import React, { useRef, useEffect, useState } from 'react';
import MessageBubble from './MessageBubble';
import { ArrowDown } from 'lucide-react';

const ChatBox = ({ messages }) => {
  const containerRef = useRef(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  const scrollToBottom = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    const timer = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timer);
  }, [messages]);

  const handleScroll = () => {
    if (containerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
      // Show button if the user has scrolled up more than 200px from the bottom
      const isScrolledUp = scrollHeight - scrollTop - clientHeight > 200;
      setShowScrollButton(isScrolledUp);
    }
  };

  return (
    <div className="relative flex-1 min-h-0 flex flex-col w-full">
      {/* Scrollable messages container */}
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 bg-[#0f172a] scroll-smooth"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full mt-20 text-slate-400 space-y-4">
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center shadow-inner">
                <span className="text-3xl">👋</span>
              </div>
              <p className="text-lg text-center font-medium">Hello! How can we improve your experience today?</p>
              <p className="text-sm text-center max-w-md text-slate-500">
                Share your feedback, report an issue, or tell us what you love. Our AI agent is here to help!
              </p>
            </div>
          ) : (
            messages.map((msg, index) => (
              <MessageBubble key={index} message={msg.text} sender={msg.sender} />
            ))
          )}
        </div>
      </div>

      {/* Floating Scroll-to-Bottom Button */}
      {showScrollButton && (
        <button
          onClick={scrollToBottom}
          className="absolute bottom-6 right-6 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center animate-bounce z-30 border border-indigo-500/30 cursor-pointer"
          aria-label="Scroll to bottom"
        >
          <ArrowDown size={20} />
        </button>
      )}
    </div>
  );
};

export default ChatBox;

