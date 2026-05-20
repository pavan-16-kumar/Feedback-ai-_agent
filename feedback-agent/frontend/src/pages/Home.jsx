import React, { useState, useEffect } from 'react';
import ChatBox from '../components/ChatBox';
import InputBar from '../components/InputBar';
import { sendMessage, getChatHistory } from '../services/api';
import { MessageSquarePlus } from 'lucide-react';

const Home = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');

  // Fetch or generate persistent session ID and load past chat history on mount
  useEffect(() => {
    let storedSessionId = localStorage.getItem('feedback_agent_session_id');
    if (!storedSessionId) {
      storedSessionId = 'session_' + Math.random().toString(36).substring(2, 15);
      localStorage.setItem('feedback_agent_session_id', storedSessionId);
    }
    setSessionId(storedSessionId);

    const loadHistory = async () => {
      try {
        const history = await getChatHistory(storedSessionId);
        if (history && history.length > 0) {
          const formattedHistory = history.map(msg => ({
            text: msg.message,
            sender: msg.sender === 'ai' ? 'bot' : 'user'
          }));
          setMessages(formattedHistory);
        }
      } catch (error) {
        console.error("Failed to load conversation history:", error);
      }
    };

    loadHistory();
  }, []);

  const handleSendMessage = async (text) => {
    // Add user message to UI immediately
    const userMessage = { text, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Send to backend with session ID
      const response = await sendMessage(text, sessionId);
      
      // Add bot response to UI
      const botMessage = { text: response.reply || "Sorry, I couldn't process that.", sender: 'bot' };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      // Handle error
      const errorMessage = { text: "Network error. Please try again later.", sender: 'bot' };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="flex flex-col h-dvh bg-[#0f172a] text-slate-100 font-sans overflow-hidden">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 p-4 shadow-sm z-10 flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <MessageSquarePlus size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-emerald-400">
            Customer Feedback AI
          </h1>
          <p className="text-xs text-slate-400 font-medium">Intelligent Support Agent</p>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-hidden min-h-0 flex flex-col relative">
        {/* Background Decorative Gradient */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 blur-[100px] rounded-full pointer-events-none" />
        
        <ChatBox messages={messages} />
        <InputBar onSendMessage={handleSendMessage} isLoading={isLoading} />
      </main>
    </div>
  );
};

export default Home;
