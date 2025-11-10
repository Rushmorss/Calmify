import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { UserIcon, BellIcon, ShieldIcon, LogOutIcon, SaveIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
export function SettingsPage() {
  const navigate = useNavigate();
  const {
    userName,
    setUserName
  } = useAppContext();
  const [settings, setSettings] = useState({
    name: userName,
    email: 'abc@example.com',
    age: '25',
    occupation: 'Nhân viên văn phòng',
    notifications: {
      daily: true,
      weekly: true,
      achievements: true
    },
    privacy: {
      shareData: false,
      analytics: true
    },
    theme: 'light'
  });
  const [saved, setSaved] = useState(false);
  const handleSave = () => {
    setUserName(settings.name);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  const handleLogout = () => {
    navigate('/login');
  };
  return <div className="flex min-h-screen w-full bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }}>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Cài đặt</h1>
              <p className="text-gray-600">
                Quản lý tài khoản và tùy chọn của bạn
              </p>
            </div>
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.1
          }} className="bg-white rounded-2xl p-6 shadow-sm mb-6">
              <div className="flex items-center gap-3 mb-6">
                <UserIcon className="w-6 h-6 text-emerald-600" />
                <h2 className="text-xl font-bold text-gray-800">
                  Thông tin cá nhân
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tên
                  </label>
                  <input type="text" value={settings.name} onChange={e => setSettings({
                  ...settings,
                  name: e.target.value
                })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input type="email" value={settings.email} onChange={e => setSettings({
                  ...settings,
                  email: e.target.value
                })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tuổi
                  </label>
                  <input type="number" value={settings.age} onChange={e => setSettings({
                  ...settings,
                  age: e.target.value
                })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Công việc
                  </label>
                  <input type="text" value={settings.occupation} onChange={e => setSettings({
                  ...settings,
                  occupation: e.target.value
                })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none" />
                </div>
              </div>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.2
          }} className="bg-white rounded-2xl p-6 shadow-sm mb-6">
              <div className="flex items-center gap-3 mb-6">
                <BellIcon className="w-6 h-6 text-emerald-600" />
                <h2 className="text-xl font-bold text-gray-800">Thông báo</h2>
              </div>
              <div className="space-y-4">
                {[{
                key: 'daily',
                title: 'Nhắc nhở hàng ngày',
                desc: 'Nhận thông báo để ghi lại cảm xúc mỗi ngày'
              }, {
                key: 'weekly',
                title: 'Báo cáo tuần',
                desc: 'Nhận tổng kết cảm xúc hàng tuần'
              }, {
                key: 'achievements',
                title: 'Thành tích',
                desc: 'Thông báo khi đạt được mục tiêu mới'
              }].map(item => <div key={item.key} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-800">{item.title}</p>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                    <button onClick={() => setSettings({
                  ...settings,
                  notifications: {
                    ...settings.notifications,
                    [item.key]: !settings.notifications[item.key as keyof typeof settings.notifications]
                  }
                })} className={`w-12 h-6 rounded-full transition ${settings.notifications[item.key as keyof typeof settings.notifications] ? 'bg-emerald-400' : 'bg-gray-300'}`}>
                      <motion.div animate={{
                    x: settings.notifications[item.key as keyof typeof settings.notifications] ? 24 : 0
                  }} className="w-6 h-6 bg-white rounded-full shadow" />
                    </button>
                  </div>)}
              </div>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.3
          }} className="bg-white rounded-2xl p-6 shadow-sm mb-6">
              <div className="flex items-center gap-3 mb-6">
                <ShieldIcon className="w-6 h-6 text-emerald-600" />
                <h2 className="text-xl font-bold text-gray-800">
                  Quyền riêng tư
                </h2>
              </div>
              <div className="space-y-4">
                {[{
                key: 'shareData',
                title: 'Chia sẻ dữ liệu',
                desc: 'Cho phép chia sẻ dữ liệu ẩn danh để cải thiện dịch vụ'
              }, {
                key: 'analytics',
                title: 'Phân tích sử dụng',
                desc: 'Cho phép thu thập dữ liệu phân tích'
              }].map(item => <div key={item.key} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-800">{item.title}</p>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                    <button onClick={() => setSettings({
                  ...settings,
                  privacy: {
                    ...settings.privacy,
                    [item.key]: !settings.privacy[item.key as keyof typeof settings.privacy]
                  }
                })} className={`w-12 h-6 rounded-full transition ${settings.privacy[item.key as keyof typeof settings.privacy] ? 'bg-emerald-400' : 'bg-gray-300'}`}>
                      <motion.div animate={{
                    x: settings.privacy[item.key as keyof typeof settings.privacy] ? 24 : 0
                  }} className="w-6 h-6 bg-white rounded-full shadow" />
                    </button>
                  </div>)}
              </div>
            </motion.div>
            <div className="flex gap-3">
              <motion.button whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }} onClick={handleSave} className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-emerald-400 hover:bg-emerald-500 text-white rounded-lg font-semibold transition">
                <SaveIcon className="w-5 h-5" />
                {saved ? 'Đã lưu!' : 'Lưu thay đổi'}
              </motion.button>
              <motion.button whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }} onClick={handleLogout} className="flex items-center gap-2 px-6 py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg font-semibold transition">
                <LogOutIcon className="w-5 h-5" />
                Đăng xuất
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>;
}