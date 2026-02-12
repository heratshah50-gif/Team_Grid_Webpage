
import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Loader2 } from 'lucide-react';
import { Message } from '../types';
import { getTeamGridStream } from '../services/geminiService';

const FloatingCardAI: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'user',
      content: "Where are we losing time to manual work?"
    },
    {
      role: 'assistant',
      content: "I've identified 3 major time sinks:\n\n**1. Excel Reporting**\n8.5 hrs/week across team\nAutomation potential: High\n\n**2. Data Entry**\n6.2 hrs/week\nCould integrate with CRM\n\n**3. Status Updates**\n4 hrs/week\nRecommend async tools"
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (text?: string) => {
    const messageText = text || inputValue;
    if (!messageText.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: messageText };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    let aiContent = '';
    const aiMessage: Message = { role: 'assistant', content: '' };
    setMessages(prev => [...prev, aiMessage]);

    try {
      await getTeamGridStream(messageText, (chunk) => {
        aiContent = chunk;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'assistant', content: aiContent };
          return newMessages;
        });
      });
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-[32px] shadow-[0_40px_80px_rgba(0,0,0,0.08)] border border-slate-100 overflow-hidden flex flex-col w-full h-[880px]">
      {/* Header */}
      <div className="px-10 py-7 border-b border-slate-100 flex items-center justify-between bg-white">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 bg-[#10b981] rounded-full"></div>
          <span className="text-[17px] font-bold text-slate-900 tracking-tight">Ask TeamGrid AI</span>
          <span className="ml-2 px-3 py-1 bg-[#e6fcf9] text-[#14b8a6] text-[10px] font-black rounded-full uppercase tracking-widest">Live</span>
        </div>
      </div>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-10 pt-10 pb-4 space-y-10 scroll-smooth"
      >
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} gap-4 items-start`}>
            {msg.role === 'assistant' && (
              <div className="w-11 h-11 bg-[#00d1c1] rounded-xl flex items-center justify-center text-black font-black text-xs flex-shrink-0">
                AI
              </div>
            )}
            
            <div className={`
              max-w-[75%] p-7 rounded-[22px] text-[15px] leading-relaxed
              ${msg.role === 'user' 
                ? 'bg-[#F0F0FA] text-slate-800' 
                : 'bg-[#F1F1F1] text-slate-800 font-medium'
              }
            `}>
              <div className="whitespace-pre-wrap">
                {msg.content || (isLoading && i === messages.length - 1 ? (
                  <div className="flex items-center gap-2 text-slate-400">
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </div>
                ) : null)}
              </div>
            </div>

            {msg.role === 'user' && (
              <div className="w-11 h-11 bg-[#7C72AF] rounded-xl flex items-center justify-center text-white font-black text-xs flex-shrink-0">
                You
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer Area */}
      <div className="px-10 pb-10 bg-white">
        <div className="mb-10">
          <p className="text-[12px] font-black text-slate-400 uppercase tracking-widest mb-6">Try Asking</p>
          <div className="grid grid-cols-2 gap-4">
            {[
              "Who's stuck on their current tasks?",
              "Where are we losing time to manual work?",
              "Which projects have bottlenecks?",
              "Show me team productivity trends this week"
            ].map((text, i) => (
              <button 
                key={i} 
                onClick={() => handleSendMessage(text)}
                disabled={isLoading}
                className="text-center px-6 py-5 text-[13px] font-bold text-slate-700 bg-[#F1F1F1] rounded-2xl hover:bg-slate-200 transition-all leading-tight active:scale-[0.98]"
              >
                {text}
              </button>
            ))}
          </div>
        </div>
        
        {/* Input Bar */}
        <div className="relative">
          <input 
            type="text" 
            placeholder="What did team work on today?" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="w-full pl-8 pr-28 py-6 bg-[#F1F1F1] rounded-3xl text-[16px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none transition-all"
          />
          <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-4">
            <button className="text-slate-900 hover:text-black transition-colors">
              <Mic className="w-6 h-6 stroke-[2.5px]" />
            </button>
            <button 
              onClick={() => handleSendMessage()}
              disabled={isLoading || !inputValue.trim()}
              className="text-slate-900 transition-colors"
            >
              <Send className={`w-6 h-6 stroke-[2.5px] ${isLoading ? 'animate-pulse' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingCardAI;
