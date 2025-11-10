import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TrendingUpIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
const emotions = [{
  emoji: '😊',
  label: 'Rất tốt',
  color: 'bg-green-400'
}, {
  emoji: '😌',
  label: 'Tốt',
  color: 'bg-emerald-300'
}, {
  emoji: '😐',
  label: 'Bình thường',
  color: 'bg-yellow-300'
}, {
  emoji: '😕',
  label: 'Không tốt',
  color: 'bg-orange-400'
}, {
  emoji: '😢',
  label: 'Tệ',
  color: 'bg-red-400'
}, {
  emoji: '😰',
  label: 'Rất tệ',
  color: 'bg-red-500'
}, {
  emoji: '😡',
  label: 'Giận dữ',
  color: 'bg-red-600'
}];
const recommendations = [{
  title: 'Bài thở 4-6 trong vòng 2 phút',
  description: 'Giúp bạn thư giãn và giảm căng thẳng'
}, {
  title: 'Viết ra những điều đã giúp bạn tốt hơn',
  description: 'Ghi nhận những khoảnh khắc tích cực'
}, {
  title: 'Nghe playlist dễ chịu 5 phút',
  description: 'Âm nhạc giúp cải thiện tâm trạng'
}];
export function HomePage() {
  const navigate = useNavigate();
  const {
    userName,
    addDiaryEntry
  } = useAppContext();
  const [selectedEmotion, setSelectedEmotion] = useState<number | null>(null);
  const [moodNote, setMoodNote] = useState('');
  const handleSaveMood = () => {
    if (selectedEmotion === null) return;
    const newEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      emotion: emotions[selectedEmotion].label,
      emoji: emotions[selectedEmotion].emoji,
      note: moodNote,
      activities: [],
      images: []
    };
    addDiaryEntry(newEntry);
    setSelectedEmotion(null);
    setMoodNote('');
  };
  return <div className="flex min-h-screen w-full bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5
        }}>
            <div className="bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-3xl p-8 mb-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">
                    Chào {userName},
                  </h2>
                  <p className="text-xl text-white text-opacity-90">
                    hôm nay của bạn thế nào
                  </p>
                </div>
                <motion.div whileHover={{
                scale: 1.1
              }} className="w-12 h-12 bg-white rounded-full flex items-center justify-center cursor-pointer" onClick={() => navigate('/settings')}>
                  <span className="text-2xl">👤</span>
                </motion.div>
              </div>
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.2
            }} className="bg-white bg-opacity-20 rounded-2xl p-6 mb-6">
                <h3 className="text-white font-semibold mb-4">
                  Cảm xúc bây giờ của bạn
                </h3>
                <div className="flex gap-3 mb-4 flex-wrap">
                  {emotions.map((emotion, index) => <motion.button key={index} whileHover={{
                  scale: 1.1
                }} whileTap={{
                  scale: 0.9
                }} onClick={() => setSelectedEmotion(index)} className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition ${selectedEmotion === index ? 'ring-4 ring-white' : ''} ${emotion.color}`}>
                      {emotion.emoji}
                    </motion.button>)}
                </div>
                <div className="flex gap-2">
                  <input type="text" placeholder="Bạn muốn ghi chú gì thêm không..." value={moodNote} onChange={e => setMoodNote(e.target.value)} className="flex-1 px-4 py-3 rounded-lg bg-white bg-opacity-30 text-white placeholder-white placeholder-opacity-70 outline-none" />
                  <motion.button whileHover={{
                  scale: 1.05
                }} whileTap={{
                  scale: 0.95
                }} onClick={handleSaveMood} disabled={selectedEmotion === null} className="px-6 py-3 bg-emerald-300 hover:bg-emerald-200 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed">
                    Gửi luôn
                  </motion.button>
                </div>
              </motion.div>
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div initial={{
                opacity: 0,
                x: -20
              }} animate={{
                opacity: 1,
                x: 0
              }} transition={{
                delay: 0.3
              }} whileHover={{
                scale: 1.02
              }} className="bg-white rounded-2xl p-6 cursor-pointer" onClick={() => navigate('/statistics')}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-800">Tổng quan</h3>
                    <button className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium">
                      Tuần
                    </button>
                  </div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold text-gray-800">
                      3 ngày
                    </span>
                    <TrendingUpIcon className="w-5 h-5 text-emerald-500" />
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Tâm trạng tốt
                    <br />
                    Tăng 25% - Tốt lắm
                  </p>
                  <div className="flex items-end justify-between h-24 gap-2">
                    {[40, 60, 45, 70, 55, 80, 75].map((height, i) => <motion.div key={i} initial={{
                    height: 0
                  }} animate={{
                    height: `${height}%`
                  }} transition={{
                    delay: 0.5 + i * 0.1,
                    duration: 0.5
                  }} className="flex-1 flex flex-col justify-end">
                        <div className="bg-emerald-300 rounded-t" />
                      </motion.div>)}
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>Thứ 2</span>
                    <span>Thứ 3</span>
                    <span>Thứ 4</span>
                    <span>Thứ 5</span>
                    <span>Thứ 6</span>
                    <span>Thứ 7</span>
                    <span>CN</span>
                  </div>
                </motion.div>
                <motion.div initial={{
                opacity: 0,
                x: 20
              }} animate={{
                opacity: 1,
                x: 0
              }} transition={{
                delay: 0.3
              }} whileHover={{
                scale: 1.02
              }} className="bg-white rounded-2xl p-6 cursor-pointer" onClick={() => navigate('/chat')}>
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Trò chuyện ngay
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Bạn có muốn chia sẻ về cảm xúc của bạn hôm nay không?
                  </p>
                  <motion.button whileHover={{
                  scale: 1.05
                }} whileTap={{
                  scale: 0.95
                }} className="w-full px-6 py-3 bg-emerald-400 hover:bg-emerald-500 text-white rounded-lg font-semibold transition">
                    Bắt đầu
                  </motion.button>
                </motion.div>
              </div>
            </div>
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4
          }} className="mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Gợi ý dành riêng cho bạn
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {recommendations.map((rec, index) => <motion.div key={index} initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                delay: 0.5 + index * 0.1
              }} whileHover={{
                scale: 1.05,
                y: -5
              }} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition cursor-pointer">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      {rec.title}
                    </h4>
                    <p className="text-sm text-gray-600 mb-4">
                      {rec.description}
                    </p>
                    <motion.button whileHover={{
                  scale: 1.05
                }} whileTap={{
                  scale: 0.95
                }} className="px-4 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded-lg text-sm font-medium transition">
                      Thực hiện
                    </motion.button>
                  </motion.div>)}
              </div>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.6
          }} className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <motion.div animate={{
                rotate: [0, 10, -10, 0]
              }} transition={{
                repeat: Infinity,
                duration: 2
              }} className="w-8 h-8 bg-emerald-400 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm">AI</span>
                </motion.div>
                <div className="flex-1">
                  <p className="text-gray-700 mb-2">
                    AI nhận thấy rằng: Bạn có thể thử những bài tập sau để cải
                    thiện tâm trạng
                  </p>
                  <motion.button whileHover={{
                  scale: 1.05
                }} whileTap={{
                  scale: 0.95
                }} onClick={() => navigate('/test')} className="px-4 py-2 bg-emerald-400 hover:bg-emerald-500 text-white rounded-lg text-sm font-medium transition">
                    Tìm hiểu về bản thân
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>;
}