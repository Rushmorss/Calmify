import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MailIcon, LockIcon, KeyIcon, ArrowRightIcon, CheckCircleIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'email' | 'code' | 'newPassword'>('email');
  const [formData, setFormData] = useState({
    email: '',
    verificationCode: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formData.email) {
      setError('Vui lòng nhập email');
      return;
    }
    console.log('Sending verification code to:', formData.email);
    setTimeout(() => {
      setStep('code');
    }, 1000);
  };
  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formData.verificationCode) {
      setError('Vui lòng nhập mã xác nhận');
      return;
    }
    console.log('Verifying code:', formData.verificationCode);
    setTimeout(() => {
      setStep('newPassword');
    }, 1000);
  };
  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formData.newPassword || !formData.confirmPassword) {
      setError('Vui lòng điền đầy đủ thông tin');
      return;
    }
    if (formData.newPassword !== formData.confirmPassword) {
      setError('Mật khẩu xác nhận không khớp');
      return;
    }
    if (formData.newPassword.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự');
      return;
    }
    console.log('Password reset successful');
    setSuccess(true);
    setTimeout(() => {
      navigate('/login');
    }, 2000);
  };
  return <div className="min-h-screen w-full flex">
      <motion.div initial={{
      opacity: 0,
      x: -50
    }} animate={{
      opacity: 1,
      x: 0
    }} transition={{
      duration: 0.6
    }} className="w-full lg:w-1/2 bg-white flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            {!success ? <motion.div key={step} initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} exit={{
            opacity: 0,
            y: -20
          }} transition={{
            duration: 0.5
          }}>
                <h2 className="text-sm font-medium text-gray-500 mb-8">
                  Calmify
                </h2>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                  {step === 'email' && 'Quên mật khẩu'}
                  {step === 'code' && 'Nhập mã xác minh'}
                  {step === 'newPassword' && 'Nhập mật khẩu mới'}
                </h1>
                <p className="text-gray-600 mb-8">
                  {step === 'email' && 'Nhập email để nhận mã xác nhận'}
                  {step === 'code' && 'Chúng tôi đã gửi mã xác minh đến email của bạn'}
                  {step === 'newPassword' && 'Tạo mật khẩu mới cho tài khoản của bạn'}
                </p>
                {step === 'email' && <form onSubmit={handleSendCode} className="space-y-6">
                    <motion.div initial={{
                opacity: 0,
                y: 10
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                delay: 0.2,
                duration: 0.5
              }}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <div className="relative">
                        <MailIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input type="email" value={formData.email} onChange={e => setFormData({
                    ...formData,
                    email: e.target.value
                  })} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none transition" placeholder="Nhập email của bạn" />
                      </div>
                    </motion.div>
                    {error && <motion.div initial={{
                opacity: 0,
                scale: 0.9
              }} animate={{
                opacity: 1,
                scale: 1
              }} className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                        {error}
                      </motion.div>}
                    <motion.button initial={{
                opacity: 0,
                y: 10
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                delay: 0.3,
                duration: 0.5
              }} whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }} type="submit" className="w-full bg-emerald-400 hover:bg-emerald-500 text-white py-3 rounded-lg font-semibold transition shadow-lg flex items-center justify-center gap-2">
                      Gửi mã
                      <ArrowRightIcon className="w-5 h-5" />
                    </motion.button>
                    <motion.div initial={{
                opacity: 0
              }} animate={{
                opacity: 1
              }} transition={{
                delay: 0.4,
                duration: 0.5
              }} className="text-center">
                      <p className="text-sm text-gray-600">
                        Nhớ mật khẩu?{' '}
                        <Link to="/login" className="text-emerald-600 hover:text-emerald-700 font-semibold">
                          Đăng nhập
                        </Link>
                      </p>
                    </motion.div>
                  </form>}
                {step === 'code' && <form onSubmit={handleVerifyCode} className="space-y-6">
                    <motion.div initial={{
                opacity: 0,
                y: 10
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                delay: 0.2,
                duration: 0.5
              }}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mã xác minh
                      </label>
                      <div className="relative">
                        <KeyIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input type="text" value={formData.verificationCode} onChange={e => setFormData({
                    ...formData,
                    verificationCode: e.target.value
                  })} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none transition text-center text-2xl tracking-widest" placeholder="000000" maxLength={6} />
                      </div>
                    </motion.div>
                    {error && <motion.div initial={{
                opacity: 0,
                scale: 0.9
              }} animate={{
                opacity: 1,
                scale: 1
              }} className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                        {error}
                      </motion.div>}
                    <motion.button initial={{
                opacity: 0,
                y: 10
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                delay: 0.3,
                duration: 0.5
              }} whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }} type="submit" className="w-full bg-emerald-400 hover:bg-emerald-500 text-white py-3 rounded-lg font-semibold transition shadow-lg flex items-center justify-center gap-2">
                      Xác nhận
                      <ArrowRightIcon className="w-5 h-5" />
                    </motion.button>
                    <motion.div initial={{
                opacity: 0
              }} animate={{
                opacity: 1
              }} transition={{
                delay: 0.4,
                duration: 0.5
              }} className="text-center space-y-3">
                      <button type="button" onClick={() => setStep('email')} className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
                        Gửi lại mã
                      </button>
                      <p className="text-sm text-gray-600">
                        Quay lại{' '}
                        <Link to="/login" className="text-emerald-600 hover:text-emerald-700 font-semibold">
                          Đăng nhập
                        </Link>
                      </p>
                    </motion.div>
                  </form>}
                {step === 'newPassword' && <form onSubmit={handleResetPassword} className="space-y-6">
                    <motion.div initial={{
                opacity: 0,
                y: 10
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                delay: 0.2,
                duration: 0.5
              }}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mật khẩu mới
                      </label>
                      <div className="relative">
                        <LockIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input type="password" value={formData.newPassword} onChange={e => setFormData({
                    ...formData,
                    newPassword: e.target.value
                  })} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none transition" placeholder="Tối thiểu 6 ký tự" />
                      </div>
                    </motion.div>
                    <motion.div initial={{
                opacity: 0,
                y: 10
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                delay: 0.3,
                duration: 0.5
              }}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Xác nhận mật khẩu
                      </label>
                      <div className="relative">
                        <LockIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input type="password" value={formData.confirmPassword} onChange={e => setFormData({
                    ...formData,
                    confirmPassword: e.target.value
                  })} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none transition" placeholder="Nhập lại mật khẩu" />
                      </div>
                    </motion.div>
                    {error && <motion.div initial={{
                opacity: 0,
                scale: 0.9
              }} animate={{
                opacity: 1,
                scale: 1
              }} className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                        {error}
                      </motion.div>}
                    <motion.button initial={{
                opacity: 0,
                y: 10
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                delay: 0.4,
                duration: 0.5
              }} whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }} type="submit" className="w-full bg-emerald-400 hover:bg-emerald-500 text-white py-3 rounded-lg font-semibold transition shadow-lg flex items-center justify-center gap-2">
                      Đặt lại mật khẩu
                      <ArrowRightIcon className="w-5 h-5" />
                    </motion.button>
                    <motion.div initial={{
                opacity: 0
              }} animate={{
                opacity: 1
              }} transition={{
                delay: 0.5,
                duration: 0.5
              }} className="text-center">
                      <p className="text-sm text-gray-600">
                        Quay lại{' '}
                        <Link to="/login" className="text-emerald-600 hover:text-emerald-700 font-semibold">
                          Đăng nhập
                        </Link>
                      </p>
                    </motion.div>
                  </form>}
              </motion.div> : <motion.div key="success" initial={{
            opacity: 0,
            scale: 0.9
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: 0.5
          }} className="text-center">
                <motion.div initial={{
              scale: 0
            }} animate={{
              scale: 1
            }} transition={{
              delay: 0.2,
              type: 'spring',
              stiffness: 200
            }} className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircleIcon className="w-16 h-16 text-emerald-500" />
                </motion.div>
                <motion.h2 initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.4
            }} className="text-3xl font-bold text-gray-800 mb-4">
                  Đổi mật khẩu thành công!
                </motion.h2>
                <motion.p initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} transition={{
              delay: 0.6
            }} className="text-gray-600">
                  Mật khẩu của bạn đã được thay đổi. Bạn sẽ được chuyển hướng
                  đến trang đăng nhập...
                </motion.p>
              </motion.div>}
          </AnimatePresence>
        </div>
      </motion.div>
      <motion.div initial={{
      opacity: 0,
      x: 50
    }} animate={{
      opacity: 1,
      x: 0
    }} transition={{
      duration: 0.6
    }} className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20" />
        <img src="/tai_xuong_%282%29.jpg" alt="Background" className="w-full h-full object-cover" />
      </motion.div>
    </div>;
}