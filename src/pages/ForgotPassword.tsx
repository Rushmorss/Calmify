import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MailIcon, KeyIcon, CheckCircleIcon } from 'lucide-react';
export function ForgotPassword() {
  const [step, setStep] = useState<'email' | 'code' | 'success'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Sending code to:', email);
    setStep('code');
  };
  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Verifying code:', code);
    setStep('success');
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
                <div className="mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-4">
                    <KeyIcon className="w-8 h-8 text-teal-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2" style={{
                  fontFamily: 'cursive'
                }}>
                    Quên mật khẩu
                  </h2>
                  <p className="text-gray-600">
                    {step === 'email' && 'Nhập email để nhận mã xác thực'}
                    {step === 'code' && 'Nhập mã xác thực đã gửi tới email'}
                    {step === 'success' && 'Mật khẩu đã được đặt lại thành công'}
                  </p>
                </div>
                {step === 'email' && <form onSubmit={handleSendCode} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email của bạn
                      </label>
                      <div className="relative">
                        <MailIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-blue-50 border-0 rounded-2xl focus:ring-2 focus:ring-teal-400 transition-all text-gray-800" placeholder="email@example.com" required />
                      </div>
                    </div>
                    <button type="submit" className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-4 rounded-2xl font-semibold shadow-lg transition-all">
                      Gửi mã xác thực
                    </button>
                  </form>}
                {step === 'code' && <form onSubmit={handleVerifyCode} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mã xác thực (6 số)
                      </label>
                      <input type="text" value={code} onChange={e => setCode(e.target.value)} className="w-full px-4 py-4 bg-blue-50 border-0 rounded-2xl text-center text-2xl tracking-widest focus:ring-2 focus:ring-teal-400 transition-all text-gray-800" placeholder="000000" maxLength={6} required />
                      <p className="mt-3 text-sm text-gray-600 text-center">
                        Mã đã được gửi tới{' '}
                        <span className="font-semibold text-teal-600">
                          {email}
                        </span>
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mật khẩu mới
                      </label>
                      <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="w-full px-4 py-4 bg-blue-50 border-0 rounded-2xl focus:ring-2 focus:ring-teal-400 transition-all text-gray-800" placeholder="••••••••" required />
                    </div>
                    <button type="submit" className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-4 rounded-2xl font-semibold shadow-lg transition-all">
                      Đặt lại mật khẩu
                    </button>
                    <button type="button" onClick={() => setStep('email')} className="w-full text-teal-600 hover:text-teal-700 text-sm font-medium">
                      Gửi lại mã
                    </button>
                  </form>}
                {step === 'success' && <div className="text-center py-6">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
                      <CheckCircleIcon className="w-14 h-14 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                      Thành công!
                    </h3>
                    <p className="text-gray-600 mb-8">
                      Mật khẩu của bạn đã được đặt lại. Bạn có thể đăng nhập với
                      mật khẩu mới.
                    </p>
                    <Link to="/login" className="inline-block bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-10 py-4 rounded-2xl font-semibold shadow-lg transition-all">
                      Đăng nhập ngay
                    </Link>
                  </div>}
                <div className="mt-8 text-center">
                  <Link to="/login" className="text-sm text-gray-500 hover:text-gray-700">
                    ← Quay lại đăng nhập
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-12 flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-200/30 to-blue-200/30 rounded-full blur-3xl"></div>
                <img src="/image.png" alt="Reset password illustration" className="relative w-full max-w-md mx-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}