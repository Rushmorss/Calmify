import React, { useEffect, useState } from 'react';
import { ChatInterface } from '../ChatInterface';
import { useNavigate } from 'react-router-dom';
import { HeartIcon, ArrowLeftIcon } from 'lucide-react';
interface Message {
  id: string;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
}
export function RegisterFlow() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    password: ''
  });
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
    addBotMessage('Rất vui được gặp bạn! 😊', 300);
    addBotMessage('Tên bạn là gì?', 1200);
    setTimeout(() => {
      setCurrentStep(1);
    }, 2500);
  }, []);
  const handleSendMessage = (message: string) => {
    addUserMessage(message);
    if (currentStep === 1) {
      setUserData(prev => ({
        ...prev,
        name: message
      }));
      addBotMessage(`Cảm ơn ${message}! Rất vui được làm quen với bạn. 🌟`, 500);
      addBotMessage('Vui lòng cung cấp Email để chúng mình xác minh và giữ an toàn cho dữ liệu của bạn.', 2000);
      setTimeout(() => {
        setCurrentStep(2);
      }, 3500);
    } else if (currentStep === 2) {
      if (!message.includes('@')) {
        addBotMessage('Ôi không, có vẻ như Email chưa đúng định dạng. Bạn có thể thử lại không? 😊', 500);
        return;
      }
      setUserData(prev => ({
        ...prev,
        email: message
      }));
      addBotMessage('Tuyệt vời! Bây giờ, hãy tạo Mật khẩu (tối thiểu 8 ký tự) để bảo vệ tài khoản của bạn nhé. 🔒', 500);
      setTimeout(() => {
        setCurrentStep(3);
      }, 2000);
    } else if (currentStep === 3) {
      if (message.length < 8) {
        addBotMessage('Mật khẩu cần có ít nhất 8 ký tự để đảm bảo an toàn. Bạn có thể thử lại không? 🔐', 500);
        return;
      }
      setUserData(prev => ({
        ...prev,
        password: message
      }));
      addBotMessage('Để tiếp tục, bạn có đồng ý với các Điều khoản Dịch vụ và Chính sách Bảo mật của chúng mình không?', 500);
      setTimeout(() => {
        setCurrentStep(4);
      }, 2000);
    } else if (currentStep === 4 && message === 'agree') {
      addBotMessage('Chúc mừng bạn! 🎉 Bạn đã đăng ký thành công.', 500);
      addBotMessage('Bắt đầu phiên trò chuyện đầu tiên nhé?', 2000);
      setTimeout(() => {
        setCurrentStep(5);
      }, 3500);
    } else if (currentStep === 5 && message === 'start') {
      navigate('/dashboard');
    }
  };
  const getQuickReplies = () => {
    if (currentStep === 4) {
      return [{
        label: '✅ Đồng ý',
        value: 'agree'
      }];
    }
    if (currentStep === 5) {
      return [{
        label: '🚀 Bắt đầu ngay',
        value: 'start'
      }];
    }
    return [];
  };
  return <div className="min-h-screen w-full flex flex-col">
      <header className="bg-gradient-to-r from-teal-400 to-teal-500 py-4 px-6 shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/')} className="text-white hover:text-teal-100 transition-colors">
            <ArrowLeftIcon className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <HeartIcon className="w-6 h-6 text-white" />
            <h1 className="text-white text-2xl font-bold" style={{
            fontFamily: 'cursive'
          }}>
              Đăng ký
            </h1>
          </div>
        </div>
      </header>
      <div className="flex-1">
        <ChatInterface messages={messages} onSendMessage={handleSendMessage} quickReplies={getQuickReplies()} showInput={currentStep >= 1 && currentStep <= 3} inputPlaceholder={currentStep === 1 ? 'Nhập tên của bạn...' : currentStep === 2 ? 'Nhập email...' : 'Nhập mật khẩu...'} isTyping={isTyping} />
      </div>
    </div>;
}