import React from 'react';
import { MessageCircleIcon, BookOpenIcon, ActivityIcon, CalendarIcon, HeartIcon, SparklesIcon } from 'lucide-react';
export function Dashboard() {
  return <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-purple-50 to-green-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartIcon className="w-6 h-6 text-blue-500" />
            <span className="font-semibold text-gray-800">Hỗ Trợ Tâm Lý</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-gray-600 hover:text-gray-800">Hồ sơ</button>
            <button className="text-gray-600 hover:text-gray-800">
              Đăng xuất
            </button>
          </div>
        </div>
      </nav>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Xin chào! 👋
          </h1>
          <p className="text-xl text-gray-600">
            Chúng tôi ở đây để hỗ trợ bạn mỗi ngày
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <MessageCircleIcon className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Bắt Đầu Trò Chuyện
            </h3>
            <p className="text-gray-600 text-sm">
              Chia sẻ cảm xúc và suy nghĩ của bạn
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <ActivityIcon className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Theo Dõi Tâm Trạng
            </h3>
            <p className="text-gray-600 text-sm">
              Ghi lại cảm xúc hàng ngày của bạn
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <BookOpenIcon className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Tài Nguyên
            </h3>
            <p className="text-gray-600 text-sm">Bài viết và bài tập hữu ích</p>
          </div>
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-8 text-white mb-12">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Lời Nhắc Hàng Ngày</h2>
              <p className="text-blue-100 mb-4">
                "Mỗi ngày là một cơ hội mới để bắt đầu. Hãy nhẹ nhàng với bản
                thân."
              </p>
              <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-all">
                Xem Thêm
              </button>
            </div>
            <SparklesIcon className="w-16 h-16 opacity-50" />
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <CalendarIcon className="w-6 h-6 text-blue-500" />
              <h3 className="text-lg font-semibold text-gray-800">
                Lịch Hoạt Động
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    Bài tập thở sâu
                  </p>
                  <p className="text-xs text-gray-600">10:00 AM</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    Ghi nhật ký cảm xúc
                  </p>
                  <p className="text-xs text-gray-600">2:00 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    Thiền định
                  </p>
                  <p className="text-xs text-gray-600">8:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <HeartIcon className="w-6 h-6 text-red-500" />
              <h3 className="text-lg font-semibold text-gray-800">
                Tiến Trình Của Bạn
              </h3>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Hoạt động hàng ngày</span>
                  <span className="font-semibold text-gray-800">7/7 ngày</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{
                  width: '100%'
                }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Bài tập hoàn thành</span>
                  <span className="font-semibold text-gray-800">12/15</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{
                  width: '80%'
                }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Cảm xúc tích cực</span>
                  <span className="font-semibold text-gray-800">65%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{
                  width: '65%'
                }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}