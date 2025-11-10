import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { CalendarIcon, PlusIcon, SmileIcon, MehIcon, FrownIcon, EditIcon, TrashIcon, EyeIcon, ImageIcon, XIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../contexts/AppContext';
const emotions = [{
  emoji: '😊',
  label: 'Rất tốt'
}, {
  emoji: '😌',
  label: 'Tốt'
}, {
  emoji: '😐',
  label: 'Bình thường'
}, {
  emoji: '😕',
  label: 'Không tốt'
}, {
  emoji: '😢',
  label: 'Tệ'
}, {
  emoji: '😰',
  label: 'Rất tệ'
}, {
  emoji: '😡',
  label: 'Giận dữ'
}];
export function EmotionalDiaryPage() {
  const {
    diaryEntries,
    addDiaryEntry,
    updateDiaryEntry,
    deleteDiaryEntry
  } = useAppContext();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<string | null>(null);
  const [viewingEntry, setViewingEntry] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    emotion: 0,
    note: '',
    activities: '',
    images: [] as string[]
  });
  const handleSubmit = () => {
    const entry = {
      id: editingEntry || Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      emotion: emotions[formData.emotion].label,
      emoji: emotions[formData.emotion].emoji,
      note: formData.note,
      activities: formData.activities.split(',').map(a => a.trim()).filter(Boolean),
      images: formData.images
    };
    if (editingEntry) {
      updateDiaryEntry(editingEntry, entry);
    } else {
      addDiaryEntry(entry);
    }
    setShowAddForm(false);
    setEditingEntry(null);
    setFormData({
      emotion: 0,
      note: '',
      activities: '',
      images: []
    });
  };
  const handleEdit = (id: string) => {
    const entry = diaryEntries.find(e => e.id === id);
    if (entry) {
      setFormData({
        emotion: emotions.findIndex(e => e.label === entry.emotion),
        note: entry.note,
        activities: entry.activities.join(', '),
        images: entry.images || []
      });
      setEditingEntry(id);
      setShowAddForm(true);
    }
  };
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const readers = Array.from(files).map(file => {
        return new Promise<string>(resolve => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      });
      Promise.all(readers).then(images => {
        setFormData({
          ...formData,
          images: [...formData.images, ...images]
        });
      });
    }
  };
  const stats = {
    good: diaryEntries.filter(e => ['Rất tốt', 'Tốt'].includes(e.emotion)).length,
    neutral: diaryEntries.filter(e => e.emotion === 'Bình thường').length,
    bad: diaryEntries.filter(e => ['Không tốt', 'Tệ', 'Rất tệ', 'Giận dữ'].includes(e.emotion)).length
  };
  const viewEntry = diaryEntries.find(e => e.id === viewingEntry);
  return <div className="flex min-h-screen w-full bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  Nhật ký cảm xúc
                </h1>
                <p className="text-gray-600">
                  Ghi lại hành trình cảm xúc của bạn mỗi ngày
                </p>
              </div>
              <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={() => {
              setShowAddForm(!showAddForm);
              setEditingEntry(null);
              setFormData({
                emotion: 0,
                note: '',
                activities: '',
                images: []
              });
            }} className="flex items-center gap-2 px-6 py-3 bg-emerald-400 hover:bg-emerald-500 text-white rounded-lg font-semibold transition">
                <PlusIcon className="w-5 h-5" />
                Thêm mới
              </motion.button>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[{
              icon: SmileIcon,
              label: 'Ngày tốt',
              count: stats.good,
              color: 'bg-green-100',
              iconColor: 'text-green-600'
            }, {
              icon: MehIcon,
              label: 'Ngày bình thường',
              count: stats.neutral,
              color: 'bg-yellow-100',
              iconColor: 'text-yellow-600'
            }, {
              icon: FrownIcon,
              label: 'Ngày khó khăn',
              count: stats.bad,
              color: 'bg-red-100',
              iconColor: 'text-red-600'
            }].map((stat, i) => <motion.div key={i} initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: i * 0.1
            }} whileHover={{
              scale: 1.05,
              y: -5
            }} className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-10 h-10 ${stat.color} rounded-full flex items-center justify-center`}>
                      <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-800">
                        {stat.count}
                      </p>
                    </div>
                  </div>
                </motion.div>)}
            </div>
            <AnimatePresence>
              {showAddForm && <motion.div initial={{
              opacity: 0,
              height: 0
            }} animate={{
              opacity: 1,
              height: 'auto'
            }} exit={{
              opacity: 0,
              height: 0
            }} className="bg-gradient-to-br from-white to-emerald-50 rounded-2xl p-6 shadow-lg mb-6 overflow-hidden border-2 border-emerald-200">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">
                    {editingEntry ? 'Chỉnh sửa nhật ký' : 'Thêm nhật ký mới'}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Cảm xúc hôm nay
                      </label>
                      <div className="flex gap-2 flex-wrap">
                        {emotions.map((emotion, i) => <motion.button key={i} whileHover={{
                      scale: 1.2
                    }} whileTap={{
                      scale: 0.9
                    }} onClick={() => setFormData({
                      ...formData,
                      emotion: i
                    })} className={`w-14 h-14 ${formData.emotion === i ? 'bg-emerald-200 ring-2 ring-emerald-400' : 'bg-gray-100'} hover:bg-emerald-100 rounded-full text-3xl transition`}>
                            {emotion.emoji}
                          </motion.button>)}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ghi chú
                      </label>
                      <textarea value={formData.note} onChange={e => setFormData({
                    ...formData,
                    note: e.target.value
                  })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none" rows={4} placeholder="Viết về cảm xúc và suy nghĩ của bạn..." />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Hoạt động (phân cách bằng dấu phẩy)
                      </label>
                      <input type="text" value={formData.activities} onChange={e => setFormData({
                    ...formData,
                    activities: e.target.value
                  })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none" placeholder="Ví dụ: Tập thể dục, Đọc sách, Gặp bạn bè" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Thêm ảnh
                      </label>
                      <div className="flex gap-2 items-center flex-wrap mb-2">
                        {formData.images.map((img, i) => <div key={i} className="relative">
                            <img src={img} alt="" className="w-20 h-20 object-cover rounded-lg" />
                            <button onClick={() => setFormData({
                        ...formData,
                        images: formData.images.filter((_, idx) => idx !== i)
                      })} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center">
                              <XIcon className="w-4 h-4" />
                            </button>
                          </div>)}
                        <label className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-emerald-400 transition">
                          <ImageIcon className="w-8 h-8 text-gray-400" />
                          <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
                        </label>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <motion.button whileHover={{
                    scale: 1.05
                  }} whileTap={{
                    scale: 0.95
                  }} onClick={handleSubmit} className="px-6 py-3 bg-emerald-400 hover:bg-emerald-500 text-white rounded-lg font-semibold transition">
                        {editingEntry ? 'Cập nhật' : 'Lưu nhật ký'}
                      </motion.button>
                      <motion.button whileHover={{
                    scale: 1.05
                  }} whileTap={{
                    scale: 0.95
                  }} onClick={() => {
                    setShowAddForm(false);
                    setEditingEntry(null);
                    setFormData({
                      emotion: 0,
                      note: '',
                      activities: '',
                      images: []
                    });
                  }} className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-semibold transition">
                        Hủy
                      </motion.button>
                    </div>
                  </div>
                </motion.div>}
            </AnimatePresence>
            <div className="space-y-4">
              {diaryEntries.map((entry, i) => <motion.div key={entry.id} initial={{
              opacity: 0,
              x: -20
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              delay: i * 0.1
            }} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
                  <div className="flex items-start gap-4">
                    <motion.div whileHover={{
                  rotate: 360
                }} transition={{
                  duration: 0.5
                }} className="text-4xl">
                      {entry.emoji}
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-800">
                          {entry.emotion}
                        </h3>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <CalendarIcon className="w-4 h-4" />
                            {new Date(entry.date).toLocaleDateString('vi-VN')}
                          </div>
                          <div className="flex gap-2">
                            <motion.button whileHover={{
                          scale: 1.1
                        }} whileTap={{
                          scale: 0.9
                        }} onClick={() => setViewingEntry(entry.id)} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition">
                              <EyeIcon className="w-4 h-4" />
                            </motion.button>
                            <motion.button whileHover={{
                          scale: 1.1
                        }} whileTap={{
                          scale: 0.9
                        }} onClick={() => handleEdit(entry.id)} className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition">
                              <EditIcon className="w-4 h-4" />
                            </motion.button>
                            <motion.button whileHover={{
                          scale: 1.1
                        }} whileTap={{
                          scale: 0.9
                        }} onClick={() => deleteDiaryEntry(entry.id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition">
                              <TrashIcon className="w-4 h-4" />
                            </motion.button>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-3 line-clamp-2">
                        {entry.note}
                      </p>
                      {entry.activities.length > 0 && <div className="flex gap-2 flex-wrap">
                          {entry.activities.map((activity, i) => <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm">
                              {activity}
                            </span>)}
                        </div>}
                    </div>
                  </div>
                </motion.div>)}
            </div>
            <AnimatePresence>
              {viewEntry && <motion.div initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} exit={{
              opacity: 0
            }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setViewingEntry(null)}>
                  <motion.div initial={{
                scale: 0.9,
                opacity: 0
              }} animate={{
                scale: 1,
                opacity: 1
              }} exit={{
                scale: 0.9,
                opacity: 0
              }} onClick={e => e.stopPropagation()} className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <span className="text-5xl">{viewEntry.emoji}</span>
                        <div>
                          <h2 className="text-2xl font-bold text-gray-800">
                            {viewEntry.emotion}
                          </h2>
                          <p className="text-gray-600">
                            {new Date(viewEntry.date).toLocaleDateString('vi-VN', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                          </p>
                        </div>
                      </div>
                      <button onClick={() => setViewingEntry(null)} className="p-2 hover:bg-gray-100 rounded-lg transition">
                        <XIcon className="w-6 h-6" />
                      </button>
                    </div>
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-2">
                          Ghi chú
                        </h3>
                        <p className="text-gray-600">{viewEntry.note}</p>
                      </div>
                      {viewEntry.activities.length > 0 && <div>
                          <h3 className="font-semibold text-gray-800 mb-2">
                            Hoạt động
                          </h3>
                          <div className="flex gap-2 flex-wrap">
                            {viewEntry.activities.map((activity, i) => <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm">
                                {activity}
                              </span>)}
                          </div>
                        </div>}
                      {viewEntry.images && viewEntry.images.length > 0 && <div>
                          <h3 className="font-semibold text-gray-800 mb-2">
                            Ảnh
                          </h3>
                          <div className="grid grid-cols-2 gap-4">
                            {viewEntry.images.map((img, i) => <img key={i} src={img} alt="" className="w-full h-48 object-cover rounded-lg" />)}
                          </div>
                        </div>}
                    </div>
                  </motion.div>
                </motion.div>}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>;
}