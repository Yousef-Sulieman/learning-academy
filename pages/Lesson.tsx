import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, CheckCircle, MessageSquare, ThumbsUp, Star, MoreVertical } from 'lucide-react';
import { getLessonsByCourseId } from '../services/api';
import { motion } from 'framer-motion';

const LessonPage = () => {
  const { id } = useParams<{ id: string }>();
  const lessons = getLessonsByCourseId('1');
  const currentLesson = lessons.find(l => l.id === id) || lessons[0];
  const [activeTab, setActiveTab] = useState('discussion');

  return (
    <div className="flex h-[calc(100vh-80px)] overflow-hidden bg-white">
      {/* Sidebar List */}
      <div className="w-80 border-l border-slate-200 flex flex-col hidden lg:flex bg-slate-50">
        <div className="p-5 border-b border-slate-200 bg-white">
          <h3 className="font-bold text-slate-800 mb-2">محتوى الدورة</h3>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>التقدم الكلي</span>
            <span>35%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-primary-600 w-1/3 rounded-full"></div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {lessons.map((lesson, idx) => (
            <Link 
              key={lesson.id} 
              to={`/lessons/${lesson.id}`}
              className={`p-4 flex items-start gap-3 border-b border-slate-100 hover:bg-white transition-colors relative group ${
                lesson.id === currentLesson.id ? 'bg-white' : ''
              }`}
            >
              {lesson.id === currentLesson.id && (
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-primary-600"></div>
              )}
              <div className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                lesson.isCompleted 
                  ? 'bg-green-500 border-green-500 text-white' 
                  : lesson.id === currentLesson.id ? 'border-primary-600 text-primary-600' : 'border-slate-300'
              }`}>
                {lesson.isCompleted ? <CheckCircle size={12} /> : lesson.id === currentLesson.id ? <div className="w-2 h-2 bg-primary-600 rounded-full"></div> : null}
              </div>
              <div>
                <p className={`text-sm font-bold ${lesson.id === currentLesson.id ? 'text-primary-700' : 'text-slate-600 group-hover:text-slate-900'}`}>
                  {idx + 1}. {lesson.title}
                </p>
                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                   {lesson.duration} دقيقة
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-white">
        <div className="max-w-5xl mx-auto">
          {/* Video Area */}
          <div className="bg-black aspect-video relative group">
             {/* Simulating Video Player */}
             <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-2xl">
                  <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[24px] border-l-white border-b-[12px] border-b-transparent ml-2"></div>
                </button>
             </div>
             <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex items-center justify-between text-white mb-2">
                   <span className="font-bold">{currentLesson.title}</span>
                </div>
                <div className="h-1 bg-white/20 rounded-full cursor-pointer hover:h-2 transition-all">
                  <div className="h-full w-1/3 bg-primary-500 rounded-full relative">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg scale-0 group-hover:scale-100 transition-transform"></div>
                  </div>
                </div>
             </div>
          </div>

          <div className="p-6 lg:p-10">
            <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8 border-b border-slate-100 pb-8">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 mb-2">{currentLesson.title}</h1>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span>الدرس رقم {currentLesson.order}</span>
                  <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                  <span>{currentLesson.duration} دقيقة</span>
                  <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                  <div className="flex text-amber-400">★★★★★</div>
                </div>
              </div>
              <div className="flex gap-3">
                 <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg font-bold text-sm transition-colors">
                  <ThumbsUp size={18} />
                  إعجاب
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-bold text-sm transition-colors shadow-lg shadow-primary-600/20">
                  <CheckCircle size={18} />
                  اكتمال الدرس
                </button>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                 <div className="flex gap-6 border-b border-slate-200 mb-6">
                    {['overview', 'discussion', 'notes'].map(tab => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-3 font-bold text-sm border-b-2 transition-all ${
                          activeTab === tab ? 'border-primary-600 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        {tab === 'overview' ? 'نظرة عامة' : tab === 'discussion' ? 'المناقشة' : 'ملاحظاتي'}
                      </button>
                    ))}
                 </div>

                 {activeTab === 'overview' && (
                   <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="prose prose-slate max-w-none">
                     <h3 className="font-bold text-slate-900">وصف الدرس</h3>
                     <p>
                       في هذا الدرس الشيق، سنغوص في أعماق المفاهيم الأساسية التي ستمكنك من بناء مشروعك الأول بكل ثقة.
                       تم تصميم المحتوى ليكون تفاعلياً وسهلاً للفهم.
                     </p>
                     <h4 className="font-bold text-slate-900 mt-4">المصادر المرفقة:</h4>
                     <ul className="not-prose space-y-2 mt-2">
                       <li className="flex items-center gap-2 text-primary-600 font-medium cursor-pointer hover:underline">
                         <div className="w-8 h-8 bg-primary-50 rounded flex items-center justify-center">PDF</div>
                         ملخص الدرس.pdf
                       </li>
                        <li className="flex items-center gap-2 text-primary-600 font-medium cursor-pointer hover:underline">
                         <div className="w-8 h-8 bg-primary-50 rounded flex items-center justify-center">ZIP</div>
                         ملفات المشروع.zip
                       </li>
                     </ul>
                   </motion.div>
                 )}

                 {activeTab === 'discussion' && (
                   <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                     <div className="flex gap-4 mb-8 bg-slate-50 p-4 rounded-xl">
                        <div className="w-10 h-10 rounded-full bg-slate-200 shrink-0"></div>
                        <div className="flex-1">
                          <textarea 
                            placeholder="هل لديك سؤال؟ اكتبه هنا..." 
                            className="w-full p-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:outline-none min-h-[80px] text-sm"
                          ></textarea>
                          <div className="flex justify-end mt-2">
                            <button className="px-6 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold">
                              إرسال
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-6">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="group">
                             <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm shrink-0">
                                  A
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-baseline justify-between mb-1">
                                    <h4 className="font-bold text-slate-900 text-sm">أحمد علي</h4>
                                    <span className="text-xs text-slate-400">منذ ساعتين</span>
                                  </div>
                                  <p className="text-slate-600 text-sm leading-relaxed mb-2">
                                    شكراً جزيلاً على الشرح الواضح! هل يمكن توضيح النقطة المتعلقة بالمتغيرات مرة أخرى؟
                                  </p>
                                  <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
                                    <button className="hover:text-primary-600">رد</button>
                                    <button className="hover:text-primary-600">إعجاب (2)</button>
                                  </div>
                                </div>
                             </div>
                          </div>
                        ))}
                      </div>
                   </motion.div>
                 )}
              </div>

              {/* Lesson Sidebar Info */}
              <div className="space-y-6">
                 <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white text-center shadow-lg">
                    <h3 className="font-bold text-lg mb-2">اختبر معلوماتك!</h3>
                    <p className="text-indigo-100 text-sm mb-4">أكمل الاختبار القصير لهذا الدرس لتحصل على 50 نقطة.</p>
                    <button className="w-full py-2 bg-white text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition-colors">
                      بدء الاختبار
                    </button>
                 </div>
                 
                 <div className="bg-white border border-slate-200 rounded-2xl p-6">
                    <h3 className="font-bold text-slate-900 mb-4">ملاحظات المدرب</h3>
                    <div className="text-sm text-slate-600 space-y-2">
                       <p>• ركز جيدا في الدقيقة 05:30</p>
                       <p>• لا تنس حفظ المشروع كل 10 دقائق</p>
                       <p>• راجع الملحق رقم 3 لمزيد من التفاصيل</p>
                    </div>
                 </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonPage;