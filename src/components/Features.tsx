import React from 'react';
import { MessageSquareIcon, ShieldCheckIcon, ClockIcon, UsersIcon, BrainIcon, TrendingUpIcon } from 'lucide-react';
export function Features() {
  const features = [{
    icon: MessageSquareIcon,
    title: 'Hội Thoại Thân Thiện',
    description: 'Trò chuyện với hệ thống AI được đào tạo để lắng nghe và hỗ trợ bạn một cách nhẹ nhàng'
  }, {
    icon: ShieldCheckIcon,
    title: 'Bảo Mật Tuyệt Đối',
    description: 'Thông tin của bạn được mã hóa và bảo vệ hoàn toàn. Chúng tôi tôn trọng sự riêng tư của bạn'
  }, {
    icon: ClockIcon,
    title: 'Hỗ Trợ 24/7',
    description: 'Luôn sẵn sàng lắng nghe bạn bất cứ lúc nào, ngày hay đêm'
  }, {
    icon: BrainIcon,
    title: 'Công Cụ Tâm Lý',
    description: 'Các bài tập thở, thiền định và kỹ thuật giảm căng thẳng được cá nhân hóa'
  }, {
    icon: TrendingUpIcon,
    title: 'Theo Dõi Tiến Trình',
    description: 'Ghi nhận cảm xúc và theo dõi hành trình phục hồi của bạn theo thời gian'
  }, {
    icon: UsersIcon,
    title: 'Cộng Đồng Hỗ Trợ',
    description: 'Kết nối với những người cùng hoàn cảnh trong môi trường an toàn và thấu hiểu'
  }];
  return <div className="w-full py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Tính Năng Nổi Bật
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Chúng tôi cung cấp các công cụ và hỗ trợ toàn diện để giúp bạn vượt
            qua khó khăn
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <feature.icon className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>)}
        </div>
      </div>
    </div>;
}