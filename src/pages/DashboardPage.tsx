import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartIcon, LogOutIcon } from 'lucide-react';
export function DashboardPage() {
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate('/login');
  };
  return <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full">
                <HeartIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Trang chủ</h1>
                <p className="text-gray-600">
                  Chào mừng bạn đến với hệ thống hỗ trợ
                </p>
              </div>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition">
              <LogOutIcon className="w-5 h-5" />
              Đăng xuất
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
              <h3 className="font-semibold text-gray-800 mb-2">
                Tài liệu hỗ trợ
              </h3>
              <p className="text-sm text-gray-600">
                Truy cập tài liệu và hướng dẫn
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
              <h3 className="font-semibold text-gray-800 mb-2">Cộng đồng</h3>
              <p className="text-sm text-gray-600">
                Kết nối với những người khác
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-xl">
              <h3 className="font-semibold text-gray-800 mb-2">Chuyên gia</h3>
              <p className="text-sm text-gray-600">
                Tư vấn với chuyên gia tâm lý
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>;
}