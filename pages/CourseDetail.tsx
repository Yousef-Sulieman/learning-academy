import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PlayCircle, CheckCircle, Lock, Clock, BarChart, User, Star, MessageSquare, Share2 } from 'lucide-react';
import { getCourseById, getLessonsByCourseId, getReviewsByCourseId } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const course = getCourseById(id || '1');
  const lessons = getLessonsByCourseId(id || '1');
  const reviews = getReviewsByCourseId(id || '1');
  const [activeTab, setActiveTab] = useState<'content' | 'reviews' | 'instructor'>('content');

  if (!course) return <div>Course not found</div>;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header / Intro */}
      <div className="bg-slate-900 text-white pt-24 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 to-slate-900"></div>
        {/* Animated background elements (Frmer style) */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary-500/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/10 rounded-full blur-[120px]"></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="flex gap-2 mb-6">
                <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-bold backdrop-blur-sm border border-white/10 text-primary-200">
                  {course.category}
                </span>
                <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-bold backdrop-blur-sm border border-white/10 text-white">
                  تحديث 2024
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
                {course.title}
              </h1>
              <p className="text-slate-300 text-lg mb-8 max-w-2xl leading-relaxed">
                {course.description}
              </p>
              
              <div className="flex flex-wrap gap-6 text-sm font-medium text-slate-300 border-t border-white/10 pt-6">
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-primary-400" />
                  <span>{course.lessonsCount} درس مسجل</span>
                </div>
                 <div className="flex items-center gap-2">
                  <BarChart size={18} className="text-primary-400" />
                  <span>{course.level}</span>
                </div>
                 <div className="flex items-center gap-2">
                  <Star size={18} className="text-amber-400 fill-amber-400" />
                  <span className="text-white font-bold">{course.rating}</span>
                  <span>({course.reviewsCount} تقييم)</span>
                </div>
                <div className="flex items-center gap-2">
                  <User size={18} className="text-primary-400" />
                  <span>{course.instructor}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-20 relative z-20">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Tabs Navigation */}
            <div className="flex gap-4 border-b border-slate-200 bg-white/80 backdrop-blur rounded-t-2xl px-6 pt-4 sticky top-20 z-30">
              {['content', 'reviews', 'instructor'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`pb-4 font-bold text-sm transition-all border-b-2 ${
                    activeTab === tab 
                      ? 'border-primary-600 text-primary-600' 
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab === 'content' ? 'محتوى الدورة' : tab === 'reviews' ? 'التقييمات' : 'المدرب'}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-b-2xl rounded-tr-2xl p-6 shadow-sm border border-slate-100 min-h-[400px]">
              <AnimatePresence mode="wait">
                {activeTab === 'content' && (
                  <motion.div 
                    key="content"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <div>
                      <h3 className="font-bold text-slate-900 mb-3 text-lg">ماذا ستتعلم؟</h3>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {[1,2,3,4].map(i => (
                          <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                            <CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
                            <span className="text-slate-600 text-sm">فهم أساسيات التفكير المنطقي وحل المشكلات البرمجية.</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-900 mb-4 text-lg">الدروس ({lessons.length})</h3>
                      <div className="border border-slate-100 rounded-xl divide-y divide-slate-50 overflow-hidden">
                        {lessons.map((lesson, index) => (
                          <div key={lesson.id} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors group cursor-pointer bg-white">
                            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-sm shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                              {index < 2 ? <PlayCircle size={20} /> : <Lock size={18} />}
                            </div>
                            <div className="flex-1">
                              <h4 className="text-sm font-bold text-slate-800 group-hover:text-primary-600 transition-colors">{lesson.title}</h4>
                              <span className="text-xs text-slate-400">{lesson.duration} دقيقة</span>
                            </div>
                            {index < 2 && (
                              <Link to={`/lessons/${lesson.id}`} className="px-4 py-2 bg-primary-50 text-primary-700 text-xs font-bold rounded-lg hover:bg-primary-100">
                                شاهد مجاناً
                              </Link>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'reviews' && (
                  <motion.div 
                    key="reviews"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <div className="flex items-center gap-4 mb-8 p-6 bg-slate-50 rounded-xl">
                      <div className="text-center">
                        <div className="text-4xl font-extrabold text-slate-900">{course.rating}</div>
                        <div className="flex text-amber-400 justify-center my-1 text-sm">★★★★★</div>
                        <div className="text-xs text-slate-500">{course.reviewsCount} تقييم</div>
                      </div>
                      <div className="flex-1 space-y-2 border-r border-slate-200 pr-6">
                        {[5,4,3,2,1].map(star => (
                          <div key={star} className="flex items-center gap-2 text-xs">
                             <span className="w-3">{star}</span>
                             <Star size={10} className="text-slate-400" />
                             <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                               <div className="h-full bg-amber-400" style={{ width: star === 5 ? '70%' : star === 4 ? '20%' : '5%' }}></div>
                             </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-6">
                      {reviews.map(review => (
                        <div key={review.id} className="border-b border-slate-50 last:border-0 pb-6">
                          <div className="flex justify-between items-start mb-2">
                             <div className="flex items-center gap-3">
                               <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                                 {review.userName.charAt(0)}
                               </div>
                               <div>
                                 <h4 className="font-bold text-slate-900 text-sm">{review.userName}</h4>
                                 <div className="flex text-amber-400 text-xs">{'★'.repeat(review.rating)}</div>
                               </div>
                             </div>
                             <span className="text-xs text-slate-400">{review.date}</span>
                          </div>
                          <p className="text-slate-600 text-sm leading-relaxed mt-2">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'instructor' && (
                  <motion.div 
                    key="instructor"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-center py-8"
                  >
                    <div className="w-24 h-24 mx-auto bg-slate-200 rounded-full mb-4 overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80" alt="" className="w-full h-full object-cover" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{course.instructor}</h3>
                    <p className="text-primary-600 font-medium mb-4">خبير في تقنيات التعليم</p>
                    <p className="text-slate-500 max-w-lg mx-auto mb-6">
                      يمتلك خبرة تزيد عن 10 سنوات في تدريس البرمجة للأطفال. ساعد الآلاف من الطلاب على بناء مشاريعهم الأولى.
                    </p>
                    <div className="flex justify-center gap-4">
                      <button className="px-6 py-2 border border-slate-200 rounded-full text-sm font-bold hover:bg-slate-50">عرض الملف الشخصي</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 sticky top-24">
              <div className="rounded-xl overflow-hidden mb-6 relative group shadow-lg">
                <img src={course.thumbnail} alt="" className="w-full h-48 object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <PlayCircle size={48} className="text-white drop-shadow-lg scale-110" />
                </div>
              </div>
              
              <div className="flex items-end gap-2 mb-6">
                 <span className="text-4xl font-extrabold text-slate-900">${course.price}</span>
                 <span className="text-slate-400 line-through mb-1 text-sm">$99</span>
                 <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-full mb-1 mr-auto">خصم 50%</span>
              </div>

              <button className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-600/20 mb-3 transition-all transform active:scale-95">
                اشترك الآن
              </button>
              <button className="w-full py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl mb-6 transition-colors flex items-center justify-center gap-2">
                 <Share2 size={16} /> مشاركة الدورة
              </button>
              
              <p className="text-center text-xs text-slate-400 mb-6 flex items-center justify-center gap-1">
                <Lock size={12} />
                دفع آمن 100% • ضمان استرجاع 30 يوم
              </p>

              <div className="space-y-4 pt-6 border-t border-slate-100">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">المدة:</span>
                  <span className="font-bold text-slate-800">4 ساعات</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">المستوى:</span>
                  <span className="font-bold text-slate-800">{course.level}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">اللغة:</span>
                  <span className="font-bold text-slate-800">العربية</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">شهادة:</span>
                  <span className="font-bold text-slate-800">نعم، معتمدة</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CourseDetail;