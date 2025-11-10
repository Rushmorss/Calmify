import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HomeIcon, BookOpenIcon, ClipboardListIcon, BarChart3Icon, MessageCircleIcon, SettingsIcon } from 'lucide-react';
export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const menuItems = [{
    path: '/home',
    icon: HomeIcon,
    label: 'Trang chủ'
  }, {
    path: '/diary',
    icon: BookOpenIcon,
    label: 'Nhật ký'
  }, {
    path: '/test',
    icon: ClipboardListIcon,
    label: 'Bài test'
  }, {
    path: '/statistics',
    icon: BarChart3Icon,
    label: 'Thống kê'
  }, {
    path: '/chat',
    icon: MessageCircleIcon,
    label: 'Trò chuyện'
  }, {
    path: '/settings',
    icon: SettingsIcon,
    label: 'Cài đặt'
  }];
  return <div className="w-64 bg-emerald-400 min-h-screen p-6 flex flex-col">
      <div className="mb-8 cursor-pointer" onClick={() => navigate('/login')}>
        <h1 className="text-2xl font-bold text-white hover:text-white/90 transition">
          Calmify
        </h1>
      </div>
      <nav className="flex-1 space-y-2">
        {menuItems.map(item => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return <Link key={item.path} to={item.path} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive ? 'bg-white bg-opacity-20 text-white' : 'text-white text-opacity-80 hover:bg-white hover:bg-opacity-10'}`}>
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>;
      })}
      </nav>
    </div>;
}