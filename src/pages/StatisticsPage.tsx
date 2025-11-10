import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TrendingUpIcon, ActivityIcon, HeartIcon, BrainIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppContext } from '../contexts/AppContext';
type TimeRange = 'week' | 'month' | 'year';
export function StatisticsPage() {
  const {
    diaryEntries
  } = useAppContext();
  const [timeRange, setTimeRange] = useState<TimeRange>('week');
  const getDataForRange = () => {
    const now = new Date();
    let labels: string[] = [];
    let dataPoints: number[] = [];
    if (timeRange === 'week') {
      labels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
      dataPoints = [7, 8, 6, 9, 7, 8, 9];
    } else if (timeRange === 'month') {
      labels = ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'];
      dataPoints = [7.5, 8.2, 7.0, 8.5];
    } else {
      labels = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
      dataPoints = [7.0, 7.5, 8.0, 7.8, 8.2, 8.5, 8.0, 7.5, 7.8, 8.3, 8.0, 8.5];
    }
    return {
      labels,
      dataPoints
    };
  };
  const {
    labels,
    dataPoints
  } = getDataForRange();
  const maxValue = 10;
  const emotionBreakdown = [{
    emotion: 'Rất tốt',
    count: 12,
    percentage: 35,
    color: 'bg-green-500'
  }, {
    emotion: 'Tốt',
    count: 8,
    percentage: 24,
    color: 'bg-emerald-400'
  }, {
    emotion: 'Bình thường',
    count: 7,
    percentage: 21,
    color: 'bg-yellow-400'
  }, {
    emotion: 'Không tốt',
    count: 4,
    percentage: 12,
    color: 'bg-orange-400'
  }, {
    emotion: 'Tệ',
    count: 3,
    percentage: 8,
    color: 'bg-red-400'
  }];
  const activities = [{
    name: 'Tập thể dục',
    count: 15,
    impact: '+2.5',
    icon: '🏃'
  }, {
    name: 'Thiền',
    count: 10,
    impact: '+3.0',
    icon: '🧘'
  }, {
    name: 'Gặp bạn bè',
    count: 8,
    impact: '+2.8',
    icon: '👥'
  }, {
    name: 'Đọc sách',
    count: 12,
    impact: '+1.5',
    icon: '📚'
  }, {
    name: 'Nghe nhạc',
    count: 20,
    impact: '+1.8',
    icon: '🎵'
  }];
  const insights = [{
    title: 'Thời gian tốt nhất',
    value: 'Buổi sáng',
    description: 'Bạn có tâm trạng tốt nhất vào buổi sáng',
    icon: '🌅'
  }, {
    title: 'Hoạt động yêu thích',
    value: 'Nghe nhạc',
    description: 'Hoạt động bạn thực hiện nhiều nhất',
    icon: '🎵'
  }, {
    title: 'Cải thiện',
    value: '+25%',
    description: 'So với tháng trước',
    icon: '📈'
  }, {
    title: 'Chuỗi ngày tốt',
    value: '5 ngày',
    description: 'Kỷ lục cá nhân của bạn',
    icon: '🔥'
  }];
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
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  Thống kê
                </h1>
                <p className="text-gray-600">
                  Theo dõi hành trình cảm xúc của bạn
                </p>
              </div>
              <div className="flex gap-2">
                {(['week', 'month', 'year'] as const).map(range => <motion.button key={range} whileHover={{
                scale: 1.05
              }} whileTap={{
                scale: 0.95
              }} onClick={() => setTimeRange(range)} className={`px-4 py-2 rounded-lg font-medium transition ${timeRange === range ? 'bg-emerald-400 text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100'}`}>
                    {range === 'week' ? 'Tuần' : range === 'month' ? 'Tháng' : 'Năm'}
                  </motion.button>)}
              </div>
            </div>
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <motion.div whileHover={{
              scale: 1.02
            }} className="bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-2xl p-6 text-white shadow-lg">
                <p className="text-sm opacity-90 mb-2">Điểm trung bình</p>
                <p className="text-4xl font-bold mb-1">7.8</p>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUpIcon className="w-4 h-4" />
                  <span>
                    +15% so với{' '}
                    {timeRange === 'week' ? 'tuần' : timeRange === 'month' ? 'tháng' : 'năm'}{' '}
                    trước
                  </span>
                </div>
              </motion.div>
              <motion.div whileHover={{
              scale: 1.02
            }} className="bg-white rounded-2xl p-6 shadow-sm">
                <p className="text-sm text-gray-600 mb-2">Ngày tốt nhất</p>
                <p className="text-4xl font-bold text-gray-800 mb-1">9.0</p>
                <p className="text-sm text-gray-600">
                  Thứ 5{' '}
                  {timeRange === 'week' ? 'tuần này' : timeRange === 'month' ? 'tháng này' : 'năm nay'}
                </p>
              </motion.div>
              <motion.div whileHover={{
              scale: 1.02
            }} className="bg-white rounded-2xl p-6 shadow-sm">
                <p className="text-sm text-gray-600 mb-2">Chuỗi ngày tốt</p>
                <p className="text-4xl font-bold text-gray-800 mb-1">5</p>
                <p className="text-sm text-gray-600">ngày liên tiếp</p>
              </motion.div>
              <motion.div whileHover={{
              scale: 1.02
            }} className="bg-white rounded-2xl p-6 shadow-sm">
                <p className="text-sm text-gray-600 mb-2">Tổng số nhật ký</p>
                <p className="text-4xl font-bold text-gray-800 mb-1">
                  {diaryEntries.length}
                </p>
                <p className="text-sm text-gray-600">bài đã viết</p>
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
          }} className="bg-white rounded-2xl p-6 shadow-sm mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-6">
                Biểu đồ tâm trạng
              </h3>
              <div className="relative h-64">
                <svg className="w-full h-full" viewBox="0 0 800 250">
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#34d399" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                    <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#34d399" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#34d399" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>
                  {/* Grid lines */}
                  {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1="50" y1={50 + i * 40} x2="750" y2={50 + i * 40} stroke="#e5e7eb" strokeWidth="1" />)}
                  {/* Y-axis labels */}
                  {[10, 8, 6, 4, 2, 0].map((value, i) => <text key={i} x="30" y={55 + i * 40} fontSize="12" fill="#6b7280" textAnchor="end">
                      {value}
                    </text>)}
                  {/* Line path */}
                  <motion.path initial={{
                  pathLength: 0
                }} animate={{
                  pathLength: 1
                }} transition={{
                  duration: 2,
                  ease: 'easeInOut'
                }} d={`M ${dataPoints.map((value, i) => {
                  const x = 50 + i * (700 / (dataPoints.length - 1));
                  const y = 250 - value / maxValue * 200 - 50;
                  return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')}`} fill="none" stroke="url(#lineGradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  {/* Area under line */}
                  <motion.path initial={{
                  opacity: 0
                }} animate={{
                  opacity: 1
                }} transition={{
                  duration: 2,
                  ease: 'easeInOut'
                }} d={`M 50 250 ${dataPoints.map((value, i) => {
                  const x = 50 + i * (700 / (dataPoints.length - 1));
                  const y = 250 - value / maxValue * 200 - 50;
                  return `L ${x} ${y}`;
                }).join(' ')} L ${50 + (dataPoints.length - 1) * (700 / (dataPoints.length - 1))} 250 Z`} fill="url(#areaGradient)" />
                  {/* Data points */}
                  {dataPoints.map((value, i) => {
                  const x = 50 + i * (700 / (dataPoints.length - 1));
                  const y = 250 - value / maxValue * 200 - 50;
                  return <motion.g key={i} initial={{
                    scale: 0
                  }} animate={{
                    scale: 1
                  }} transition={{
                    delay: 0.1 * i
                  }}>
                        <circle cx={x} cy={y} r="6" fill="white" stroke="#10b981" strokeWidth="3" />
                        <circle cx={x} cy={y} r="3" fill="#10b981" />
                      </motion.g>;
                })}
                  {/* X-axis labels */}
                  {labels.map((label, i) => {
                  const x = 50 + i * (700 / (labels.length - 1));
                  return <text key={i} x={x} y="270" fontSize="12" fill="#6b7280" textAnchor="middle">
                        {label}
                      </text>;
                })}
                </svg>
              </div>
            </motion.div>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <motion.div initial={{
              opacity: 0,
              x: -20
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              delay: 0.3
            }} className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-800 mb-6">
                  Phân bố cảm xúc
                </h3>
                <div className="space-y-4">
                  {emotionBreakdown.map((item, i) => <motion.div key={i} initial={{
                  opacity: 0,
                  x: -20
                }} animate={{
                  opacity: 1,
                  x: 0
                }} transition={{
                  delay: 0.4 + i * 0.1
                }}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">
                          {item.emotion}
                        </span>
                        <span className="text-sm text-gray-600">
                          {item.count} ngày ({item.percentage}%)
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div initial={{
                      width: 0
                    }} animate={{
                      width: `${item.percentage}%`
                    }} transition={{
                      delay: 0.5 + i * 0.1,
                      duration: 0.5
                    }} className={`h-2 rounded-full ${item.color}`} />
                      </div>
                    </motion.div>)}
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
            }} className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-800 mb-6">
                  Hoạt động tích cực
                </h3>
                <div className="space-y-3">
                  {activities.map((activity, i) => <motion.div key={i} initial={{
                  opacity: 0,
                  x: 20
                }} animate={{
                  opacity: 1,
                  x: 0
                }} transition={{
                  delay: 0.4 + i * 0.1
                }} whileHover={{
                  scale: 1.02,
                  x: 5
                }} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-emerald-50 rounded-lg hover:from-emerald-50 hover:to-emerald-100 transition cursor-pointer">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{activity.icon}</span>
                        <div>
                          <p className="font-medium text-gray-800">
                            {activity.name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {activity.count} lần
                          </p>
                        </div>
                      </div>
                      <div className="px-3 py-1 bg-emerald-400 text-white rounded-full text-sm font-medium">
                        {activity.impact}
                      </div>
                    </motion.div>)}
                </div>
              </motion.div>
            </div>
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.5
          }}>
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Thông tin chi tiết
              </h3>
              <div className="grid md:grid-cols-4 gap-4">
                {insights.map((insight, i) => <motion.div key={i} initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                delay: 0.6 + i * 0.1
              }} whileHover={{
                scale: 1.05,
                y: -5
              }} className="bg-gradient-to-br from-white to-emerald-50 rounded-2xl p-6 shadow-sm border-2 border-emerald-100 cursor-pointer">
                    <div className="text-4xl mb-3">{insight.icon}</div>
                    <p className="text-sm text-gray-600 mb-1">
                      {insight.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-800 mb-1">
                      {insight.value}
                    </p>
                    <p className="text-xs text-gray-600">
                      {insight.description}
                    </p>
                  </motion.div>)}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>;
}