import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MailIcon, LockIcon, BriefcaseIcon, ArrowRightIcon, CheckCircleIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    occupation: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!formData.age || !formData.gender || !formData.occupation || !formData.email || !formData.password) {
      setError('Vui lòng điền đầy đủ thông tin');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Mật khẩu xác nhận không khớp');
      return;
    }
    if (formData.password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự');
      return;
    }
    console.log('Registration attempt:', formData);
    setSuccess(true);
    setTimeout(() => {
      navigate('/login');
    }, 2000);
  };
  return <div className="min-h-screen w-full flex">
      <AnimatePresence mode="wait">
        {!success ? <motion.div key="form" initial={{
        opacity: 0,
        x: -50
      }} animate={{
        opacity: 1,
        x: 0
      }} exit={{
        opacity: 0,
        x: -50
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
                <h2 className="text-sm font-medium text-gray-500 mb-8">
                  Calmify
                </h2>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                  Đăng ký
                </h1>
                <p className="text-gray-600 mb-8">
                  Tạo tài khoản mới để bắt đầu
                </p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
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
                        Tuổi
                      </label>
                      <input type="number" value={formData.age} onChange={e => setFormData({
                    ...formData,
                    age: e.target.value
                  })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none transition" placeholder="Tuổi" min="13" max="120" />
                    </motion.div>
                    <motion.div initial={{
                  opacity: 0,
                  y: 10
                }} animate={{
                  opacity: 1,
                  y: 0
                }} transition={{
                  delay: 0.35,
                  duration: 0.5
                }}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Giới tính
                      </label>
                      <select value={formData.gender} onChange={e => setFormData({
                    ...formData,
                    gender: e.target.value
                  })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none transition">
                        <option value="">Chọn</option>
                        <option value="male">Nam</option>
                        <option value="female">Nữ</option>
                        <option value="other">Khác</option>
                      </select>
                    </motion.div>
                  </div>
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
                      Nghề nghiệp
                    </label>
                    <div className="relative">
                      <BriefcaseIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="text" value={formData.occupation} onChange={e => setFormData({
                    ...formData,
                    occupation: e.target.value
                  })} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none transition" placeholder="Công việc của bạn" />
                    </div>
                  </motion.div>
                  <motion.div initial={{
                opacity: 0,
                y: 10
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                delay: 0.45,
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
                  })} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none transition" placeholder="email@example.com" />
                    </div>
                  </motion.div>
                  <motion.div initial={{
                opacity: 0,
                y: 10
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                delay: 0.5,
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
                delay: 0.55,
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
                delay: 0.6,
                duration: 0.5
              }} whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }} type="submit" className="w-full bg-emerald-400 hover:bg-emerald-500 text-white py-3 rounded-lg font-semibold transition shadow-lg flex items-center justify-center gap-2">
                    Đăng ký
                    <ArrowRightIcon className="w-5 h-5" />
                  </motion.button>
                  <motion.div initial={{
                opacity: 0
              }} animate={{
                opacity: 1
              }} transition={{
                delay: 0.65,
                duration: 0.5
              }} className="text-center">
                    <p className="text-sm text-gray-600">
                      Đã có tài khoản?{' '}
                      <Link to="/login" className="text-emerald-600 hover:text-emerald-700 font-semibold">
                        Đăng nhập
                      </Link>
                    </p>
                  </motion.div>
                </form>
              </motion.div>
            </div>
          </motion.div> : <motion.div key="success" initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} exit={{
        opacity: 0,
        scale: 0.9
      }} transition={{
        duration: 0.5
      }} className="w-full lg:w-1/2 bg-white flex items-center justify-center p-8">
            <div className="text-center">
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
                Đăng ký thành công!
              </motion.h2>
              <motion.p initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            delay: 0.6
          }} className="text-gray-600">
                Chào mừng bạn đến với Calmify! Bạn sẽ được chuyển hướng đến
                trang đăng nhập...
              </motion.p>
            </div>
          </motion.div>}
      </AnimatePresence>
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