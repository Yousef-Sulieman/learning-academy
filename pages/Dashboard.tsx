import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Clock, Award, TrendingUp, Settings, LogOut, 
  Edit, MapPin, Mail, Calendar, GraduationCap, FileText, 
  CheckCircle, Zap, Star, LayoutDashboard
} from 'lucide-react';
import { mockCourses, mockExams } from '../services/api';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'exams' | 'certificates' | 'settings'>('overview');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Profile Header */}
      <div className="bg-white border-b border-slate-200">
        {/* Cover Image */}
        <div className="h-48 bg-gradient-to-r from-primary-800 to-primary-600 relative overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
           <div className="absolute bottom-4 left-4 text-white/50 text-xs font-mono">frmer-profile-v2.1</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16 mb-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-2xl bg-white p-1 shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" 
                  alt="Profile" 
                  className="w-full h-full rounded-xl object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-accent-500 text-white text-xs font-bold px-2 py-1 rounded-lg border-2 border-white">
                مستوى 12
              </div>
            </div>
            
            <div className="flex-1 text-center md:text-right pb-2">
              <h1 className="text-3xl font-extrabold text-slate-900 mb-1">عمر خالد</h1>
              <p className="text-slate-500 font-medium mb-3">طالب مجتهد • شغوف بالبرمجة</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-slate-400">
                <span className="flex items-center gap-1"><MapPin size={14} /> الرياض، السعودية</span>
                <span className="flex items-center gap-1"><Calendar size={14} /> انضم منذ 2023</span>
                <span className="flex items-center gap-1"><Mail size={14} /> omar@example.com</span>
              </div>
            </div>

            <div className="flex gap-3 pb-2 w-full md:w-auto">
              <button className="flex-1 md:flex-none px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary-600/20 flex items-center justify-center gap-2">
                <Edit size={16} /> تعديل الملف
              </button>
              <button className="px-4 py-2.5 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
                <Settings size={18} />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex overflow-x-auto gap-8 border-t border-slate-100 scrollbar-hide">
            {[
              { id: 'overview', label: 'نظرة عامة', icon: LayoutDashboard },
              { id: 'courses', label: 'دوراتي', icon: BookOpen },
              { id: 'exams', label: 'الاختبارات', icon: FileText },
              { id: 'certificates', label: 'الشهادات', icon: Award },
              { id: 'settings', label: 'الإعدادات', icon: Settings },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 pb-4 pt-4 border-b-2 transition-all whitespace-nowrap font-bold text-sm ${
                  activeTab === tab.id 
                    ? 'border-primary-600 text-primary-600' 
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Stats Row */}
                <motion.div variants={itemVariants} className="lg:col-span-3 grid grid-cols-1 md:grid-cols-4 gap-6">
                  {[
                    { label: 'ساعات التعلم', value: '142', unit: 'ساعة', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'الدورات المكتملة', value: '8', unit: 'دورة', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'معدل الدرجات', value: '94%', unit: '', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
                    { label: 'نقاط التفاعل', value: '1,250', unit: 'نقطة', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg}`}>
                        <stat.icon className={stat.color} size={28} />
                      </div>
                      <div>
                        <p className="text-slate-500 text-sm font-medium mb-1">{stat.label}</p>
                        <h3 className="text-2xl font-extrabold text-slate-900 flex items-baseline gap-1">
                          {stat.value} <span className="text-sm text-slate-400 font-normal">{stat.unit}</span>
                        </h3>
                      </div>
                    </div>
                  ))}
                </motion.div>

                {/* Left Column */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Continue Learning */}
                  <motion.div variants={itemVariants}>
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl font-bold text-slate-900">استأنف التعلم</h2>
                      <span className="text-primary-600 text-sm font-bold cursor-pointer">عرض الجدول</span>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                      
                      <div className="flex flex-col md:flex-row gap-6 relative z-10">
                        <img src={mockCourses[0].thumbnail} alt="" className="w-full md:w-48 h-32 object-cover rounded-xl shadow-md" />
                        <div className="flex-1 flex flex-col justify-center">
                          <div className="flex items-center gap-2 mb-2">
                             <span className="bg-primary-100 text-primary-700 px-2 py-0.5 rounded text-xs font-bold">جارِ التعلم</span>
                             <span className="text-slate-400 text-xs">آخر نشاط: اليوم</span>
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 mb-2">{mockCourses[0].title}</h3>
                          <div className="mb-4">
                            <div className="flex justify-between text-xs mb-1">
                               <span className="text-slate-500">التقدم: 65%</span>
                               <span className="text-slate-500">12/8 درس</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-2.5">
                              <div className="bg-primary-600 h-2.5 rounded-full relative" style={{ width: '65%' }}>
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow"></div>
                              </div>
                            </div>
                          </div>
                          <button className="self-start px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold rounded-lg transition-colors flex items-center gap-2">
                            <BookOpen size={16} />
                            متابعة الدرس
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Recent Achievements */}
                  <motion.div variants={itemVariants}>
                    <h2 className="text-xl font-bold text-slate-900 mb-4">أحدث الإنجازات</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { title: 'مبرمج الأسبوع', date: 'منذ يومين', icon: '🏆', color: 'bg-yellow-100 text-yellow-600' },
                        { title: 'المفكر المبدع', date: 'الأسبوع الماضي', icon: '💡', color: 'bg-blue-100 text-blue-600' },
                      ].map((badge, i) => (
                         <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
                           <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${badge.color}`}>
                             {badge.icon}
                           </div>
                           <div>
                             <h4 className="font-bold text-slate-900">{badge.title}</h4>
                             <p className="text-xs text-slate-500">{badge.date}</p>
                           </div>
                         </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Right Column / Sidebar */}
                <div className="space-y-8">
                  {/* Schedule */}
                  <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Calendar size={18} className="text-primary-600" />
                      جدول اليوم
                    </h3>
                    <div className="space-y-4">
                      {[
                        { time: '14:00', title: 'مراجعة الرياضيات', type: 'Live' },
                        { time: '16:30', title: 'مشروع الروبوت', type: 'Task' },
                      ].map((event, i) => (
                        <div key={i} className="flex gap-4 items-start relative pb-4 last:pb-0 border-l-2 border-slate-100 pl-4 last:border-l-0">
                          <div className="absolute -right-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-primary-500"></div>
                          <div>
                            <span className="text-xs font-bold text-slate-400 block mb-1">{event.time}</span>
                            <h4 className="font-bold text-slate-800 text-sm">{event.title}</h4>
                            <span className="inline-block mt-1 text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 rounded font-medium">{event.type}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Frmer Widget */}
                  <motion.div variants={itemVariants} className="bg-slate-900 rounded-2xl p-6 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <h4 className="font-bold mb-2">Frmer AI Analysis</h4>
                      <p className="text-slate-400 text-sm mb-4">أداؤك هذا الأسبوع أفضل بنسبة 15% من الأسبوع الماضي.</p>
                      <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-accent-500 w-[85%]"></div>
                      </div>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/20 blur-3xl rounded-full"></div>
                  </motion.div>
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockCourses.map((course) => (
                   <div key={course.id} className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow">
                     <div className="h-40 overflow-hidden relative">
                       <img src={course.thumbnail} className="w-full h-full object-cover" alt="" />
                       <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur text-white text-xs px-2 py-1 rounded">
                         {course.lessonsCount} درس
                       </div>
                     </div>
                     <div className="p-5">
                       <h3 className="font-bold text-slate-900 mb-2">{course.title}</h3>
                       <div className="w-full bg-slate-100 rounded-full h-2 mb-3">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                       </div>
                       <div className="flex justify-between items-center">
                         <span className="text-xs text-green-600 font-bold bg-green-50 px-2 py-1 rounded">مكتمل</span>
                         <button className="text-sm font-bold text-slate-600 hover:text-primary-600">عرض الشهادة</button>
                       </div>
                     </div>
                   </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'exams' && (
              <motion.div variants={itemVariants} className="space-y-4">
                 <div className="flex justify-between items-center mb-6">
                   <h2 className="text-xl font-bold text-slate-900">سجل الاختبارات</h2>
                   <button className="text-primary-600 font-bold text-sm">تنزيل التقرير</button>
                 </div>
                 
                 <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                   <table className="w-full text-right">
                     <thead className="bg-slate-50 border-b border-slate-100">
                       <tr>
                         <th className="p-4 text-sm font-bold text-slate-500">اسم الاختبار</th>
                         <th className="p-4 text-sm font-bold text-slate-500">التاريخ</th>
                         <th className="p-4 text-sm font-bold text-slate-500">المدة</th>
                         <th className="p-4 text-sm font-bold text-slate-500">الدرجة</th>
                         <th className="p-4 text-sm font-bold text-slate-500">الحالة</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-50">
                       {mockExams.map((exam) => (
                         <tr key={exam.id} className="hover:bg-slate-50 transition-colors">
                           <td className="p-4 font-bold text-slate-800">{exam.title}</td>
                           <td className="p-4 text-sm text-slate-500">{exam.date || '-'}</td>
                           <td className="p-4 text-sm text-slate-500">{exam.duration} دقيقة</td>
                           <td className="p-4 font-bold text-slate-800">{exam.score ? `${exam.score}%` : '-'}</td>
                           <td className="p-4">
                             <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                               exam.status === 'completed' ? 'bg-green-100 text-green-700' :
                               exam.status === 'available' ? 'bg-blue-100 text-blue-700' :
                               'bg-slate-100 text-slate-500'
                             }`}>
                               {exam.status === 'completed' ? 'ناجح' : 
                                exam.status === 'available' ? 'متاح' : 'مغلق'}
                             </span>
                           </td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div variants={itemVariants} className="max-w-2xl mx-auto">
                <div className="bg-white rounded-2xl border border-slate-100 p-8 space-y-6">
                  <h3 className="font-bold text-lg border-b border-slate-100 pb-4">إعدادات الحساب</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">الاسم الكامل</label>
                      <input type="text" value="عمر خالد" className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">البريد الإلكتروني</label>
                      <input type="email" value="omar@example.com" className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 outline-none" />
                    </div>
                  </div>

                  <div className="pt-4">
                    <h4 className="font-bold text-sm text-slate-900 mb-3">تفضيلات الإشعارات</h4>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-5 h-5 rounded text-primary-600" defaultChecked />
                        <span className="text-slate-600">إشعارات الدروس الجديدة</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" className="w-5 h-5 rounded text-primary-600" defaultChecked />
                        <span className="text-slate-600">تذكير بمواعيد الاختبارات</span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                    <button className="text-red-500 font-bold flex items-center gap-2 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors">
                      <LogOut size={18} /> تسجيل الخروج
                    </button>
                    <button className="px-6 py-2 bg-primary-600 text-white font-bold rounded-xl shadow-lg shadow-primary-600/20">
                      حفظ التغييرات
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Dashboard;