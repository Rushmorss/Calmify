import React from 'react';
import { MessageCircleIcon, HeartIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
export function Hero() {
  return <div className="w-full bg-gradient-to-r from-blue-100 via-purple-50 to-green-100">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white p-4 rounded-full shadow-lg">
              <MessageCircleIcon className="w-12 h-12 text-blue-500" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Bạn Không Đơn Độc
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Hệ thống hỗ trợ hội thoại dành cho người mắc bệnh trầm cảm. Một
            không gian an toàn để bạn chia sẻ, lắng nghe và được hỗ trợ.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/register" className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition-all">
              Bắt Đầu Trò Chuyện
            </Link>
            <Link to="/login" className="bg-white hover:bg-gray-50 text-gray-700 px-8 py-4 rounded-full font-semibold shadow-lg transition-all border border-gray-200">
              Đăng Nhập
            </Link>
          </div>
          <div className="mt-12 flex items-center justify-center gap-2 text-sm text-gray-500">
            <HeartIcon className="w-4 h-4 text-red-400" />
            <span>Hỗ trợ 24/7 - An toàn & Bảo mật</span>
          </div>
        </div>
      </div>
    </div>;
}