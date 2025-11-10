import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { ClipboardListIcon, CheckCircleIcon, PlayIcon, CheckIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../contexts/AppContext';
interface Test {
  id: string;
  title: string;
  description: string;
  duration: string;
  questions: number;
  category: string;
}
const availableTests: Test[] = [{
  id: '1',
  title: 'Đánh giá mức độ căng thẳng',
  description: 'Bài test giúp đánh giá mức độ căng thẳng hiện tại của bạn',
  duration: '5-7 phút',
  questions: 10,
  category: 'Căng thẳng'
}, {
  id: '2',
  title: 'Thang đo trầm cảm Beck',
  description: 'Đánh giá các triệu chứng và mức độ trầm cảm',
  duration: '10-15 phút',
  questions: 10,
  category: 'Trầm cảm'
}, {
  id: '3',
  title: 'Đánh giá lo âu GAD-7',
  description: 'Đo lường mức độ lo âu trong 2 tuần qua',
  duration: '3-5 phút',
  questions: 7,
  category: 'Lo âu'
}, {
  id: '4',
  title: 'Chất lượng giấc ngủ',
  description: 'Đánh giá chất lượng và thói quen ngủ của bạn',
  duration: '5-7 phút',
  questions: 10,
  category: 'Giấc ngủ'
}];
const sampleQuestions = [{
  question: 'Trong 2 tuần qua, bạn có cảm thấy buồn chán hoặc tuyệt vọng không?',
  options: ['Không bao giờ', 'Thỉnh thoảng', 'Thường xuyên', 'Rất thường xuyên']
}, {
  question: 'Bạn có gặp khó khăn trong việc tập trung vào công việc không?',
  options: ['Không bao giờ', 'Thỉnh thoảng', 'Thường xuyên', 'Rất thường xuyên']
}, {
  question: 'Bạn có cảm thấy mệt mỏi hoặc thiếu năng lượng không?',
  options: ['Không bao giờ', 'Thỉnh thoảng', 'Thường xuyên', 'Rất thường xuyên']
}, {
  question: 'Bạn có gặp khó khăn trong việc ngủ hoặc ngủ quá nhiều không?',
  options: ['Không bao giờ', 'Thỉnh thoảng', 'Thường xuyên', 'Rất thường xuyên']
}, {
  question: 'Bạn có cảm thấy lo lắng, căng thẳng hoặc bồn chồn không?',
  options: ['Không bao giờ', 'Thỉnh thoảng', 'Thường xuyên', 'Rất thường xuyên']
}];
export function TestPage() {
  const {
    testResults,
    addTestResult
  } = useAppContext();
  const [selectedTest, setSelectedTest] = useState<Test | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const startTest = (test: Test) => {
    setSelectedTest(test);
    setCurrentQuestion(0);
    setAnswers(new Array(test.questions).fill(-1));
    setShowResults(false);
  };
  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };
  const handleNext = () => {
    if (selectedTest && currentQuestion < selectedTest.questions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };
  const calculateScore = () => {
    return answers.reduce((sum, answer) => sum + (answer >= 0 ? answer : 0), 0);
  };
  const getLevel = (score: number, maxScore: number) => {
    const percentage = score / maxScore * 100;
    if (percentage < 25) return 'Rất nhẹ';
    if (percentage < 50) return 'Nhẹ';
    if (percentage < 75) return 'Trung bình';
    return 'Nặng';
  };
  const handleSaveResult = () => {
    if (!selectedTest) return;
    const score = calculateScore();
    const maxScore = selectedTest.questions * 3;
    addTestResult({
      id: Date.now().toString(),
      testId: selectedTest.id,
      testName: selectedTest.title,
      date: new Date().toISOString(),
      score,
      totalQuestions: selectedTest.questions,
      answers
    });
    setSelectedTest(null);
    setShowResults(false);
    setAnswers([]);
  };
  if (selectedTest && !showResults) {
    const currentQ = sampleQuestions[currentQuestion % sampleQuestions.length];
    return <div className="flex min-h-screen w-full bg-gray-50">
        <Sidebar />
        <div className="flex-1 p-8">
          <div className="max-w-3xl mx-auto">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-800">
                    {selectedTest.title}
                  </h2>
                  <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium">
                    Câu {currentQuestion + 1}/{selectedTest.questions}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <motion.div initial={{
                  width: 0
                }} animate={{
                  width: `${(currentQuestion + 1) / selectedTest.questions * 100}%`
                }} className="bg-gradient-to-r from-emerald-400 to-emerald-500 h-3 rounded-full transition-all" />
                </div>
              </div>
              <div className="mb-8">
                <h3 className="text-xl text-gray-800 mb-6 font-medium leading-relaxed">
                  {currentQ.question}
                </h3>
                <div className="space-y-3">
                  {currentQ.options.map((option, i) => <motion.button key={i} whileHover={{
                  scale: 1.02
                }} whileTap={{
                  scale: 0.98
                }} onClick={() => handleAnswer(i)} className={`w-full px-6 py-4 rounded-xl text-left transition flex items-center justify-between ${answers[currentQuestion] === i ? 'bg-emerald-400 text-white border-2 border-emerald-500 shadow-lg' : 'bg-gray-50 hover:bg-emerald-50 border-2 border-gray-200 hover:border-emerald-300'}`}>
                      <span className="font-medium">{option}</span>
                      {answers[currentQuestion] === i && <CheckIcon className="w-6 h-6" />}
                    </motion.button>)}
                </div>
              </div>
              <div className="flex gap-3">
                <motion.button whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }} onClick={() => {
                setSelectedTest(null);
                setAnswers([]);
              }} className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-semibold transition">
                  Thoát
                </motion.button>
                <motion.button whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }} onClick={handleNext} disabled={answers[currentQuestion] === -1} className="flex-1 px-6 py-3 bg-emerald-400 hover:bg-emerald-500 text-white rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed">
                  {currentQuestion < selectedTest.questions - 1 ? 'Câu tiếp theo' : 'Hoàn thành'}
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>;
  }
  if (showResults && selectedTest) {
    const score = calculateScore();
    const maxScore = selectedTest.questions * 3;
    const level = getLevel(score, maxScore);
    return <div className="flex min-h-screen w-full bg-gray-50">
        <Sidebar />
        <div className="flex-1 p-8">
          <div className="max-w-3xl mx-auto">
            <motion.div initial={{
            opacity: 0,
            scale: 0.9
          }} animate={{
            opacity: 1,
            scale: 1
          }} className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <motion.div initial={{
              scale: 0
            }} animate={{
              scale: 1
            }} transition={{
              delay: 0.2,
              type: 'spring'
            }} className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircleIcon className="w-16 h-16 text-emerald-500" />
              </motion.div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Kết quả đánh giá
              </h2>
              <p className="text-gray-600 mb-8">
                Bạn đã hoàn thành bài test: {selectedTest.title}
              </p>
              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-8 mb-8">
                <p className="text-sm text-gray-600 mb-2">Điểm số của bạn</p>
                <p className="text-6xl font-bold text-emerald-600 mb-2">
                  {score}/{maxScore}
                </p>
                <p className="text-xl text-gray-700 font-semibold">
                  Mức độ: {level}
                </p>
              </div>
              <div className="text-left bg-gray-50 rounded-2xl p-6 mb-8">
                <h3 className="font-semibold text-gray-800 mb-3">Nhận xét</h3>
                <p className="text-gray-600 mb-4">
                  Kết quả cho thấy bạn đang ở mức độ {level.toLowerCase()}.
                  {level === 'Rất nhẹ' || level === 'Nhẹ' ? ' Đây là điều tốt! Hãy tiếp tục duy trì các hoạt động tích cực.' : ' Bạn nên cân nhắc tham khảo ý kiến chuyên gia để được hỗ trợ tốt hơn.'}
                </p>
                <h4 className="font-semibold text-gray-800 mb-2">Gợi ý:</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• Thực hành hít thở sâu 10 phút mỗi ngày</li>
                  <li>• Duy trì lịch ngủ đều đặn</li>
                  <li>• Tham gia các hoạt động thể chất nhẹ nhàng</li>
                  <li>• Chia sẻ cảm xúc với người thân hoặc chuyên gia</li>
                </ul>
              </div>
              <div className="flex gap-3">
                <motion.button whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }} onClick={() => {
                setSelectedTest(null);
                setShowResults(false);
                setAnswers([]);
              }} className="flex-1 px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-semibold transition">
                  Quay lại
                </motion.button>
                <motion.button whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }} onClick={handleSaveResult} className="flex-1 px-6 py-3 bg-emerald-400 hover:bg-emerald-500 text-white rounded-lg font-semibold transition">
                  Lưu kết quả
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>;
  }
  return <div className="flex min-h-screen w-full bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }}>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Bài test đánh giá
              </h1>
              <p className="text-gray-600">
                Các bài test giúp bạn hiểu rõ hơn về tình trạng sức khỏe tinh
                thần
              </p>
            </div>
            {testResults.length > 0 && <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} className="bg-white rounded-2xl p-6 mb-8 shadow-sm">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Kết quả đã lưu
                </h3>
                <div className="space-y-3">
                  {testResults.slice(0, 3).map(result => <div key={result.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-800">
                          {result.testName}
                        </p>
                        <p className="text-sm text-gray-600">
                          {new Date(result.date).toLocaleDateString('vi-VN')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-emerald-600">
                          {result.score}/{result.totalQuestions * 3}
                        </p>
                        <p className="text-sm text-gray-600">
                          {getLevel(result.score, result.totalQuestions * 3)}
                        </p>
                      </div>
                    </div>)}
                </div>
              </motion.div>}
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.1
          }} className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-emerald-400 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-sm">ℹ️</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Lưu ý quan trọng
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Các bài test này chỉ mang tính chất tham khảo và không thay
                    thế cho chẩn đoán y khoa chuyên nghiệp.
                  </p>
                </div>
              </div>
            </motion.div>
            <div className="grid md:grid-cols-2 gap-6">
              {availableTests.map((test, i) => <motion.div key={test.id} initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.2 + i * 0.1
            }} whileHover={{
              scale: 1.03,
              y: -5
            }} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <ClipboardListIcon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                        {test.category}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {test.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {test.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span>⏱️ {test.duration}</span>
                    <span>📝 {test.questions} câu hỏi</span>
                  </div>
                  <motion.button whileHover={{
                scale: 1.05
              }} whileTap={{
                scale: 0.95
              }} onClick={() => startTest(test)} className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-white rounded-xl font-semibold transition shadow-lg">
                    <PlayIcon className="w-5 h-5" />
                    Bắt đầu test
                  </motion.button>
                </motion.div>)}
            </div>
          </motion.div>
        </div>
      </div>
    </div>;
}