import React from 'react';
import { PhoneIcon, BookOpenIcon, HeartIcon, AlertCircleIcon } from 'lucide-react';
export function Resources() {
  return <div className="w-full py-20 px-6 bg-gradient-to-b from-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Nguồn Hỗ Trợ Khẩn Cấp
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Nếu bạn đang gặp khủng hoảng, vui lòng liên hệ ngay với các đường
            dây nóng dưới đây
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-red-50 border-2 border-red-200 p-8 rounded-2xl">
            <div className="flex items-start gap-4">
              <div className="bg-red-500 p-3 rounded-full">
                <AlertCircleIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-red-700 mb-2">
                  Khẩn Cấp - Cần Trợ Giúp Ngay
                </h3>
                <p className="text-gray-700 mb-4">
                  Nếu bạn có ý định tự tử hoặc đang trong tình trạng nguy hiểm
                </p>
                <div className="flex items-center gap-2 text-2xl font-bold text-red-600">
                  <PhoneIcon className="w-6 h-6" />
                  <span>115 hoặc 113</span>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-blue-50 border-2 border-blue-200 p-8 rounded-2xl">
            <div className="flex items-start gap-4">
              <div className="bg-blue-500 p-3 rounded-full">
                <HeartIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-700 mb-2">
                  Đường Dây Tâm Lý
                </h3>
                <p className="text-gray-700 mb-4">
                  Tư vấn tâm lý miễn phí, bảo mật 24/7
                </p>
                <div className="flex items-center gap-2 text-2xl font-bold text-blue-600">
                  <PhoneIcon className="w-6 h-6" />
                  <span>1800 6969</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <div className="flex items-start gap-4">
            <div className="bg-green-500 p-3 rounded-full">
              <BookOpenIcon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Tài Nguyên Hữu Ích
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">
                    Bài Viết Về Trầm Cảm
                  </h4>
                  <p className="text-sm text-gray-600">
                    Hiểu rõ hơn về bệnh và cách đối phó
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">
                    Bài Tập Thư Giãn
                  </h4>
                  <p className="text-sm text-gray-600">
                    Kỹ thuật giảm căng thẳng hiệu quả
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">
                    Câu Chuyện Truyền Cảm Hứng
                  </h4>
                  <p className="text-sm text-gray-600">
                    Những người đã vượt qua khó khăn
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">
                    Tìm Chuyên Gia
                  </h4>
                  <p className="text-sm text-gray-600">
                    Danh sách bác sĩ và tâm lý viên
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}