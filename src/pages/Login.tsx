import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MailIcon, LockIcon } from 'lucide-react';
export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login:', {
      email,
      password
    });
  };
  return <div className="min-h-screen w-full bg-gray-50">
      <header className="bg-gradient-to-r from-teal-400 to-teal-500 py-4 px-8 shadow-md">
        <h1 className="text-white text-3xl font-bold" style={{
        fontFamily: 'cursive'
      }}>
          Calmify
        </h1>
      </header>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="p-12">
              <div className="max-w-md mx-auto">
                <h2 className="text-3xl font-bold text-gray-800 mb-2" style={{
                fontFamily: 'cursive'
              }}>
                  Chào mừng trở lại
                </h2>
                <p className="text-gray-600 mb-8">Đăng nhập để tiếp tục</p>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <MailIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-blue-50 border-0 rounded-2xl focus:ring-2 focus:ring-teal-400 transition-all text-gray-800" placeholder="email@example.com" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mật khẩu
                    </label>
                    <div className="relative">
                      <LockIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-blue-50 border-0 rounded-2xl focus:ring-2 focus:ring-teal-400 transition-all text-gray-800" placeholder="••••••••" required />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="flex items-center cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-teal-500 border-gray-300 rounded focus:ring-teal-400" />
                      <span className="ml-2 text-sm text-gray-600">
                        Ghi nhớ đăng nhập
                      </span>
                    </label>
                    <Link to="/forgot-password" className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                      Quên mật khẩu?
                    </Link>
                  </div>
                  <button type="submit" className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-4 rounded-2xl font-semibold shadow-lg transition-all">
                    Đăng nhập
                  </button>
                </form>
                <div className="mt-8 text-center">
                  <p className="text-gray-600">
                    Chưa có tài khoản?{' '}
                    <Link to="/register" className="text-teal-600 hover:text-teal-700 font-semibold">
                      Đăng ký
                    </Link>
                  </p>
                </div>
                <div className="mt-6 text-center">
                  <Link to="/" className="text-sm text-gray-500 hover:text-gray-700">
                    ← Quay lại trang chủ
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-12 flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-200/30 to-blue-200/30 rounded-full blur-3xl"></div>
                <img src="/image.png" alt="Welcome illustration" className="relative w-full max-w-md mx-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}