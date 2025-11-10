import React, { useEffect, useState, useRef } from 'react';
import { Sidebar } from '../components/Sidebar';
import { SendIcon, SparklesIcon, MicIcon, StopCircleIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}
export function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([{
    id: '1',
    text: 'Xin chào! Tôi là trợ lý AI của Calmify. Tôi ở đây để lắng nghe và hỗ trợ bạn. Hôm nay bạn cảm thấy thế nào?',
    sender: 'ai',
    timestamp: new Date()
  }]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  const handleSend = () => {
    if (!input.trim()) return;
    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages([...messages, userMessage]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      const aiResponses = ['Tôi hiểu bạn đang cảm thấy như vậy. Bạn có thể chia sẻ thêm về điều gì đang khiến bạn cảm thấy như vậy không?', 'Cảm ơn bạn đã chia sẻ. Đó là một cảm xúc hoàn toàn bình thường. Bạn đã thử những phương pháp nào để cải thiện tâm trạng chưa?', 'Tôi nghĩ bạn đang làm rất tốt khi nhận ra và chia sẻ cảm xúc của mình. Có điều gì tôi có thể giúp bạn không?', 'Điều đó nghe có vẻ thử thách. Bạn có muốn thử một số bài tập thở hoặc thiền để giúp bạn cảm thấy tốt hơn không?'];
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponses[Math.floor(Math.random() * aiResponses.length)],
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };
  const handleVoiceRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      // Simulate voice recording
      setTimeout(() => {
        setIsRecording(false);
        setInput('Tôi cảm thấy hơi căng thẳng hôm nay');
      }, 2000);
    } else {
      setIsRecording(false);
    }
  };
  const quickReplies = ['Tôi cảm thấy căng thẳng', 'Tôi muốn thư giãn', 'Tôi cần lời khuyên', 'Tôi muốn nói chuyện'];
  return <div className="flex min-h-screen w-full bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b border-gray-200 p-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full flex items-center justify-center">
                <SparklesIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">Trợ lý AI</h2>
                <p className="text-sm text-gray-600">
                  Luôn sẵn sàng lắng nghe bạn
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-4">
            <AnimatePresence>
              {messages.map(message => <motion.div key={message.id} initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} exit={{
              opacity: 0,
              y: -20
            }} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-2xl ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                    <div className={`rounded-2xl px-6 py-4 ${message.sender === 'user' ? 'bg-emerald-400 text-white' : 'bg-white text-gray-800 shadow-sm'}`}>
                      <p className="text-sm leading-relaxed">{message.text}</p>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 px-2">
                      {message.timestamp.toLocaleTimeString('vi-VN', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                    </p>
                  </div>
                </motion.div>)}
            </AnimatePresence>
            {isTyping && <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} className="flex justify-start">
                <div className="bg-white rounded-2xl px-6 py-4 shadow-sm">
                  <div className="flex gap-2">
                    {[0, 1, 2].map(i => <motion.div key={i} animate={{
                  scale: [1, 1.2, 1]
                }} transition={{
                  repeat: Infinity,
                  duration: 1,
                  delay: i * 0.2
                }} className="w-2 h-2 bg-gray-400 rounded-full" />)}
                  </div>
                </div>
              </motion.div>}
            <div ref={messagesEndRef} />
          </div>
        </div>
        {messages.length === 1 && <div className="px-6 pb-4">
            <div className="max-w-4xl mx-auto">
              <p className="text-sm text-gray-600 mb-3">Câu trả lời nhanh:</p>
              <div className="flex gap-2 flex-wrap">
                {quickReplies.map((reply, i) => <motion.button key={i} whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={() => setInput(reply)} className="px-4 py-2 bg-white hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-lg text-sm text-gray-700 transition">
                    {reply}
                  </motion.button>)}
              </div>
            </div>
          </div>}
        <div className="bg-white border-t border-gray-200 p-6">
          <div className="max-w-4xl mx-auto">
            {isRecording && <motion.div initial={{
            opacity: 0,
            y: 10
          }} animate={{
            opacity: 1,
            y: 0
          }} className="mb-4 flex items-center justify-center gap-2 text-emerald-600">
                <motion.div animate={{
              scale: [1, 1.2, 1]
            }} transition={{
              repeat: Infinity,
              duration: 1
            }} className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="text-sm font-medium">Đang ghi âm...</span>
              </motion.div>}
            <div className="flex gap-3">
              <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend()} placeholder="Nhập tin nhắn của bạn..." className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none" />
              <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={handleVoiceRecord} className={`p-3 rounded-lg font-semibold transition flex items-center gap-2 ${isRecording ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}>
                {isRecording ? <StopCircleIcon className="w-5 h-5" /> : <MicIcon className="w-5 h-5" />}
              </motion.button>
              <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={handleSend} className="px-6 py-3 bg-emerald-400 hover:bg-emerald-500 text-white rounded-lg font-semibold transition flex items-center gap-2">
                <SendIcon className="w-5 h-5" />
                Gửi
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>;
}