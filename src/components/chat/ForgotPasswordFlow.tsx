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
export function ForgotPasswordFlow() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [recoveryData, setRecoveryData] = useState({
    email: '',
    code: '',
    newPassword: ''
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
    addBotMessage('Đừng lo lắng, mình sẽ giúp bạn lấy lại mật khẩu. 🔑', 300);
    addBotMessage('Vui lòng cho mình biết Email bạn dùng để đăng ký.', 1500);
    setTimeout(() => {
      setCurrentStep(1);
    }, 3000);
  }, []);
  const handleSendMessage = (message: string) => {
    addUserMessage(message);
    if (currentStep === 1) {
      setRecoveryData(prev => ({
        ...prev,
        email: message
      }));
      addBotMessage(`Mình đã gửi một mã xác nhận gồm 6 chữ số tới ${message}. 📧`, 500);
      addBotMessage('Vui lòng nhập mã đó vào đây.', 2000);
      setTimeout(() => {
        setCurrentStep(2);
      }, 3500);
    } else if (currentStep === 2) {
      if (message.length !== 6) {
        addBotMessage('Mã xác nhận phải có đúng 6 chữ số. Vui lòng kiểm tra lại nhé. 😊', 500);
        return;
      }
      setRecoveryData(prev => ({
        ...prev,
        code: message
      }));
      addBotMessage('Mã hợp lệ! ✅', 500);
      addBotMessage('Bây giờ, bạn hãy nhập mật khẩu mới mà bạn muốn sử dụng nhé. (Tối thiểu 8 ký tự)', 2000);
      setTimeout(() => {
        setCurrentStep(3);
      }, 3500);
    } else if (currentStep === 3) {
      if (message.length < 8) {
        addBotMessage('Mật khẩu cần có ít nhất 8 ký tự để đảm bảo an toàn. Bạn có thể thử lại không? 🔐', 500);
        return;
      }
      setRecoveryData(prev => ({
        ...prev,
        newPassword: message
      }));
      addBotMessage('Hoàn tất! 🎉', 500);
      addBotMessage('Mật khẩu của bạn đã được cập nhật. Bạn có thể đăng nhập lại ngay bây giờ.', 2000);
      setTimeout(() => {
        setCurrentStep(4);
      }, 3500);
    } else if (currentStep === 4 && message === 'login') {
      navigate('/chat-login');
    }
  };
  const getQuickReplies = () => {
    if (currentStep === 4) {
      return [{
        label: '🔐 Đăng nhập ngay',
        value: 'login'
      }];
    }
    return [];
  };
  return <div className="min-h-screen w-full flex flex-col">
      <header className="bg-gradient-to-r from-teal-400 to-teal-500 py-4 px-6 shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/chat-login')} className="text-white hover:text-teal-100 transition-colors">
            <ArrowLeftIcon className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <HeartIcon className="w-6 h-6 text-white" />
            <h1 className="text-white text-2xl font-bold" style={{
            fontFamily: 'cursive'
          }}>
              Quên mật khẩu
            </h1>
          </div>
        </div>
      </header>
      <div className="flex-1">
        <ChatInterface messages={messages} onSendMessage={handleSendMessage} quickReplies={getQuickReplies()} showInput={currentStep >= 1 && currentStep <= 3} inputPlaceholder={currentStep === 1 ? 'Nhập email...' : currentStep === 2 ? 'Nhập mã 6 số...' : 'Nhập mật khẩu mới...'} isTyping={isTyping} />
      </div>
    </div>;
}