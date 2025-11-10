import React, { useEffect, useState } from 'react';
import { ChatInterface } from '../ChatInterface';
import { useNavigate } from 'react-router-dom';
import { HeartIcon } from 'lucide-react';
interface Message {
  id: string;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
}
export function WelcomeFlow() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const addBotMessage = (content: string, delay: number = 0) => {
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        const newMessage: Message = {
          id: Date.now().toString(),
          type: 'bot',
          content,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, newMessage]);
        setIsTyping(false);
      }, 800);
    }, delay);
  };
  const addUserMessage = (content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };
  useEffect(() => {
    addBotMessage('Chào bạn! 👋 Mình là Calmify, AI đồng hành cùng bạn trên hành trình chăm sóc sức khỏe tâm thần.', 300);
    addBotMessage('Bạn có thể tâm sự, thực hành thiền định, hoặc ghi lại nhật ký cảm xúc một cách an toàn và kín đáo.', 2000);
    setTimeout(() => {
      setCurrentStep(1);
    }, 3500);
  }, []);
  const handleSendMessage = (message: string) => {
    addUserMessage(message);
    if (message === 'chat') {
      addBotMessage('Tuyệt vời! Để bắt đầu trò chuyện, bạn cần đăng nhập hoặc tạo tài khoản mới.', 500);
      setTimeout(() => {
        setCurrentStep(2);
      }, 2000);
    } else if (message === 'learn') {
      addBotMessage('Calmify cung cấp:', 500);
      addBotMessage('✨ Hội thoại thân thiện với AI được đào tạo về sức khỏe tâm thần\n🔒 Bảo mật tuyệt đối - thông tin của bạn được mã hóa\n⏰ Hỗ trợ 24/7 - luôn sẵn sàng lắng nghe\n🧘 Công cụ tâm lý - thiền định, thở sâu, ghi nhật ký\n📈 Theo dõi tiến trình cảm xúc của bạn', 1500);
      setTimeout(() => {
        setCurrentStep(1);
      }, 3500);
    } else if (message === 'login') {
      navigate('/chat-login');
    } else if (message === 'register') {
      navigate('/chat-register');
    }
  };
  const getQuickReplies = () => {
    if (currentStep === 1) {
      return [{
        label: '💬 Bắt đầu Trò chuyện',
        value: 'chat'
      }, {
        label: 'ℹ️ Tìm hiểu thêm',
        value: 'learn'
      }];
    }
    if (currentStep === 2) {
      return [{
        label: '🔐 Đăng nhập',
        value: 'login'
      }, {
        label: '✨ Đăng ký mới',
        value: 'register'
      }];
    }
    return [];
  };
  return <div className="min-h-screen w-full flex flex-col">
      <header className="bg-gradient-to-r from-teal-400 to-teal-500 py-4 px-6 shadow-md">
        <div className="flex items-center gap-2">
          <HeartIcon className="w-6 h-6 text-white" />
          <h1 className="text-white text-2xl font-bold" style={{
          fontFamily: 'cursive'
        }}>
            Calmify
          </h1>
        </div>
      </header>
      <div className="flex-1">
        <ChatInterface messages={messages} onSendMessage={handleSendMessage} quickReplies={getQuickReplies()} showInput={false} isTyping={isTyping} />
      </div>
    </div>;
}