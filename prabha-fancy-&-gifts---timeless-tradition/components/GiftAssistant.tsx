
import React, { useState, useRef, useEffect } from 'react';
import { getGiftRecommendations } from '../services/geminiService';
import { ChatMessage } from '../types';

interface GiftAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const GiftAssistant: React.FC<GiftAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "Namaste! I am Prabha's AI Gift Assistant. Tell me who you are shopping for or the occasion, and I will find the perfect match from our collection!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const recommendation = await getGiftRecommendations(userMsg);
      setMessages(prev => [...prev, { role: 'assistant', content: recommendation }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm having a bit of trouble connecting to my shop records. Could you try again?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-md bg-[#fffdf5] h-full shadow-2xl flex flex-col fade-in">
        <div className="p-6 bg-[#b8860b] text-white flex justify-between items-center">
          <div>
            <h3 className="font-serif text-2xl">Personal Shopper</h3>
            <p className="text-xs opacity-80 uppercase tracking-widest">Powered by Gemini AI</p>
          </div>
          <button onClick={onClose} className="text-2xl hover:rotate-90 transition-transform">✕</button>
        </div>

        <div 
          ref={scrollRef}
          className="flex-grow p-6 overflow-y-auto space-y-4"
        >
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm text-sm ${
                msg.role === 'user' 
                  ? 'bg-[#800000] text-white rounded-tr-none' 
                  : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white p-4 rounded-2xl shadow-sm animate-pulse flex gap-2">
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-200 bg-white">
          <div className="flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="E.g. Gift for a wedding under ₹2000"
              className="flex-grow p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#b8860b] text-sm"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="bg-[#b8860b] text-white p-3 rounded-lg hover:bg-[#800000] transition-colors disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GiftAssistant;
