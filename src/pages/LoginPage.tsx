import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MailIcon, LockIcon, ArrowRightIcon } from 'lucide-react';
import { motion } from 'framer-motion';
export function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formData.email || !formData.password) {
      setError('Vui lòng điền đầy đủ thông tin');
      return;
    }
    console.log('Login attempt:', formData);
    navigate('/home');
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
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.2,
          duration: 0.5
        }}>
            <h2 className="text-sm font-medium text-gray-500 mb-8">Calmify</h2>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Đăng nhập</h1>
            <p className="text-gray-600 mb-8">
              Chào mừng bạn trở lại với Calmify
            </p>
            <form onSubmit={handleSubmit} className="space-y-6">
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
              <motion.div initial={{
              opacity: 0,
              y: 10
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.4,
              duration: 0.5
            }}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mật khẩu
                </label>
                <div className="relative">
                  <LockIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="password" value={formData.password} onChange={e => setFormData({
                  ...formData,
                  password: e.target.value
                })} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none transition" placeholder="Nhập mật khẩu" />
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
              delay: 0.5,
              duration: 0.5
            }} whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }} type="submit" className="w-full bg-emerald-400 hover:bg-emerald-500 text-white py-3 rounded-lg font-semibold transition shadow-lg flex items-center justify-center gap-2">
                Đăng nhập
                <ArrowRightIcon className="w-5 h-5" />
              </motion.button>
              <motion.div initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} transition={{
              delay: 0.6,
              duration: 0.5
            }} className="text-center space-y-3">
                <Link to="/forgot-password" className="block text-sm text-emerald-600 hover:text-emerald-700 font-medium">
                  Quên mật khẩu?
                </Link>
                <p className="text-sm text-gray-600">
                  Bạn chưa có tài khoản?{' '}
                  <Link to="/register" className="text-emerald-600 hover:text-emerald-700 font-semibold">
                    Đăng ký ngay
                  </Link>
                </p>
              </motion.div>
            </form>
          </motion.div>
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