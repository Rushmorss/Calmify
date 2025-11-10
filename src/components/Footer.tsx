import React from 'react';
import { HeartIcon, MailIcon, MapPinIcon } from 'lucide-react';
export function Footer() {
  return <footer className="w-full bg-gray-900 text-gray-300 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <HeartIcon className="w-5 h-5 text-red-400" />
              Hệ Thống Hỗ Trợ
            </h3>
            <p className="text-sm leading-relaxed">
              Chúng tôi cam kết cung cấp môi trường an toàn và hỗ trợ toàn diện
              cho những người đang đối mặt với trầm cảm.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Liên Kết Nhanh</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Về Chúng Tôi
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Dịch Vụ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Câu Hỏi Thường Gặp
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Chính Sách Bảo Mật
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Liên Hệ</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MailIcon className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>support@hotrotramcam.vn</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPinIcon className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Hà Nội, Việt Nam</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>
            © 2024 Hệ Thống Hỗ Trợ Trầm Cảm. Được phát triển với tình yêu
            thương.
          </p>
          <p className="mt-2 text-gray-500">
            Lưu ý: Đây không phải là dịch vụ thay thế cho điều trị y tế chuyên
            nghiệp.
          </p>
        </div>
      </div>
    </footer>;
}