import React from 'react';
import { UserPlusIcon, MessageCircleIcon, HeartHandshakeIcon, SparklesIcon } from 'lucide-react';
export function HowItWorks() {
  const steps = [{
    icon: UserPlusIcon,
    title: 'Đăng Ký Miễn Phí',
    description: 'Tạo tài khoản an toàn và bắt đầu hành trình của bạn'
  }, {
    icon: MessageCircleIcon,
    title: 'Bắt Đầu Trò Chuyện',
    description: 'Chia sẻ suy nghĩ và cảm xúc của bạn trong không gian riêng tư'
  }, {
    icon: HeartHandshakeIcon,
    title: 'Nhận Hỗ Trợ',
    description: 'Được lắng nghe, thấu hiểu và nhận các lời khuyên phù hợp'
  }, {
    icon: SparklesIcon,
    title: 'Tiến Bộ Từng Ngày',
    description: 'Theo dõi cảm xúc và cải thiện sức khỏe tinh thần dần dần'
  }];
  return <div className="w-full py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Cách Hoạt Động
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Chỉ với 4 bước đơn giản, bạn có thể bắt đầu hành trình chăm sóc sức
            khỏe tinh thần
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => <div key={index} className="text-center">
              <div className="relative mb-6">
                <div className="bg-gradient-to-br from-blue-400 to-purple-400 w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md mx-auto" style={{
              marginLeft: 'calc(50% + 24px)'
            }}>
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
            </div>)}
        </div>
      </div>
    </div>;
}