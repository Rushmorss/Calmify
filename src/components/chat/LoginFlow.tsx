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
export function LoginFlow() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [loginData, setLoginData] = useState({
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
    addBotMessage('Chào mừng bạn trở lại! 👋', 300);
    addBotMessage('Vui lòng nhập Email hoặc Tên đăng nhập của bạn.', 1200);
    setTimeout(() => {
      setCurrentStep(1);
    }, 2500);
  }, []);
  const handleSendMessage = (message: string) => {
    addUserMessage(message);
    if (currentStep === 1) {
      setLoginData(prev => ({
        ...prev,
        email: message
      }));
      addBotMessage('Vui lòng nhập Mật khẩu của bạn. 🔒', 500);
      setTimeout(() => {
        setCurrentStep(2);
      }, 1800);
    } else if (currentStep === 2) {
      setLoginData(prev => ({
        ...prev,
        password: message
      }));
      const isValid = Math.random() > 0.3;
      if (isValid) {
        addBotMessage('Đăng nhập thành công! ✨', 500);
        addBotMessage('Hãy tiếp tục hành trình của bạn nhé.', 2000);
        setTimeout(() => {
          navigate('/dashboard');
        }, 3500);
      } else {
        addBotMessage('Ôi không, có vẻ như Email hoặc Mật khẩu chưa chính xác. 😔', 500);
        addBotMessage('Bạn có muốn thử lại không?', 2000);
        setTimeout(() => {
          setCurrentStep(3);
        }, 3500);
      }
    } else if (currentStep === 3) {
      if (message === 'retry') {
        setCurrentStep(1);
        addBotMessage('Không sao, hãy thử lại nhé. Vui lòng nhập Email của bạn.', 500);
      } else if (message === 'forgot') {
        navigate('/chat-forgot-password');
      }
    }
  };
  const getQuickReplies = () => {
    if (currentStep === 3) {
      return [{
        label: '🔄 Thử lại',
        value: 'retry'
      }, {
        label: '🔑 Quên mật khẩu',
        value: 'forgot'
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
              Đăng nhập
            </h1>
          </div>
        </div>
      </header>
      <div className="flex-1">
        <ChatInterface messages={messages} onSendMessage={handleSendMessage} quickReplies={getQuickReplies()} showInput={currentStep >= 1 && currentStep <= 2} inputPlaceholder={currentStep === 1 ? 'Nhập email...' : 'Nhập mật khẩu...'} isTyping={isTyping} />
      </div>
    </div>;
}