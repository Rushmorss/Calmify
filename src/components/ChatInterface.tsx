import React, { useEffect, useState, useRef } from 'react';
import { SendIcon } from 'lucide-react';
interface Message {
  id: string;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
}
interface QuickReply {
  label: string;
  value: string;
}
interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  quickReplies?: QuickReply[];
  inputPlaceholder?: string;
  showInput?: boolean;
  isTyping?: boolean;
}
export function ChatInterface({
  messages,
  onSendMessage,
  quickReplies = [],
  inputPlaceholder = 'Nhập tin nhắn...',
  showInput = true,
  isTyping = false
}: ChatInterfaceProps) {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);
  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };
  const handleQuickReply = (value: string) => {
    onSendMessage(value);
  };
  return <div className="flex flex-col h-full bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((message, index) => <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`} style={{
        animationDelay: `${index * 0.1}s`
      }}>
            <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl shadow-sm transform transition-all duration-300 hover:scale-105 ${message.type === 'user' ? 'bg-teal-500 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none'}`}>
              <p className="text-sm leading-relaxed whitespace-pre-line">
                {message.content}
              </p>
            </div>
          </div>)}
        {isTyping && <div className="flex justify-start animate-fadeIn">
            <div className="max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl shadow-sm bg-white text-gray-800 rounded-bl-none">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{
              animationDelay: '0ms'
            }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{
              animationDelay: '150ms'
            }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{
              animationDelay: '300ms'
            }}></div>
              </div>
            </div>
          </div>}
        <div ref={messagesEndRef} />
      </div>
      {quickReplies.length > 0 && <div className="px-4 py-3 flex flex-wrap gap-2 animate-fadeIn">
          {quickReplies.map((reply, index) => <button key={index} onClick={() => handleQuickReply(reply.value)} className="px-4 py-2 bg-white text-teal-600 rounded-full text-sm font-medium hover:bg-teal-50 hover:shadow-md transition-all duration-200 shadow-sm border border-teal-200 transform hover:scale-105" style={{
        animationDelay: `${index * 0.1}s`
      }}>
              {reply.label}
            </button>)}
        </div>}
      {showInput && <div className="px-4 py-4 bg-white border-t border-gray-200">
          <div className="flex gap-2">
            <input type="text" value={inputValue} onChange={e => setInputValue(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend()} placeholder={inputPlaceholder} className="flex-1 px-4 py-3 bg-gray-100 border-0 rounded-full focus:ring-2 focus:ring-teal-400 transition-all duration-200 focus:bg-white" />
            <button onClick={handleSend} disabled={!inputValue.trim()} className="p-3 bg-teal-500 text-white rounded-full hover:bg-teal-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
              <SendIcon className="w-5 h-5" />
            </button>
          </div>
        </div>}
    </div>;
}