import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlayCircle, Award, Users, CheckCircle, Zap, Shield, Star, HelpCircle, ChevronDown, ArrowRight } from 'lucide-react';
import { mockCourses } from '../services/api';
import CourseCard from '../components/CourseCard';

const Home = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-32 lg:pb-32 bg-gradient-to-b from-white to-slate-50 overflow-hidden">
        {/* Background Blobs */}
        <motion.div 
           animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
           transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
           className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30"
        />
        <motion.div 
           animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
           className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl opacity-30"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="text-center lg:text-right"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-sm font-bold mb-6 border border-primary-100 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-primary-600 animate-pulse"></span>
                منصة التعليم الأولى للأطفال العرب
              </motion.div>
              <motion.h1 variants={fadeInUp} className="text-4xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                نصنع مستقبل أطفالكم <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-purple-600 to-accent-500">بالعلم والإبداع</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                منصة تعليمية تفاعلية تقدم دورات في البرمجة، الروبوتات، والمهارات الحياتية بأسلوب ممتع وآمن يضمن تطور طفلك.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link 
                  to="/register" 
                  className="w-full sm:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-2xl shadow-xl shadow-primary-600/20 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  ابدأ رحلتك مجاناً
                  <ArrowRight size={20} className="rtl:rotate-180" />
                </Link>
                <button className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all hover:shadow-lg">
                  <PlayCircle className="text-primary-600" />
                  شاهد الفيديو التعريفي
                </button>
              </motion.div>

              <motion.div variants={fadeInUp} className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-slate-500">
                 <div className="flex -space-x-2 space-x-reverse">
                    {[1,2,3,4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                            <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="" />
                        </div>
                    ))}
                 </div>
                 <div className="text-sm font-bold">
                    <span className="text-slate-900 block">+10,000 طالب</span>
                    يثقون بنا
                 </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -50, rotate: -5 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white bg-white">
                <img 
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80" 
                  alt="Happy student" 
                  className="w-full object-cover h-[600px]"
                />
                
                {/* Floating Card 1 */}
                <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-10 left-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50 max-w-xs"
                >
                  <div className="flex items-center gap-3 mb-2">
                     <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <CheckCircle size={20} />
                     </div>
                     <div>
                        <h4 className="font-bold text-slate-800 text-sm">تم إنجاز المهمة!</h4>
                        <p className="text-[10px] text-slate-500">قبل دقيقتين</p>
                     </div>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                     <div className="h-full w-full bg-green-500 rounded-full"></div>
                  </div>
                </motion.div>

                {/* Floating Card 2 */}
                <motion.div 
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-10 right-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50 flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-accent-500/30">
                    A+
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">نتائج مذهلة</h4>
                    <p className="text-xs text-slate-500">98% نسبة التحسن</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             {[
               { icon: Users, label: 'طالب نشط', value: '+10,000' },
               { icon: Award, label: 'شهادة ممنوحة', value: '+5,000' },
               { icon: PlayCircle, label: 'درس تعليمي', value: '+1,200' },
               { icon: Zap, label: 'مشروع منجز', value: '+25k' }
             ].map((stat, i) => (
               <div key={i} className="text-center group">
                 <div className="w-12 h-12 mx-auto bg-primary-50 rounded-2xl flex items-center justify-center mb-3 group-hover:bg-primary-600 transition-colors duration-300">
                   <stat.icon className="text-primary-600 w-6 h-6 group-hover:text-white transition-colors duration-300" />
                 </div>
                 <h3 className="text-3xl font-extrabold text-slate-900 mb-1">{stat.value}</h3>
                 <p className="text-slate-500 font-medium">{stat.label}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16 max-w-3xl mx-auto">
               <span className="text-primary-600 font-bold text-sm tracking-wider uppercase mb-2 block">لماذا نحن؟</span>
               <h2 className="text-4xl font-extrabold text-slate-900 mb-4">تجربة تعليمية لا مثيل لها</h2>
               <p className="text-slate-500 text-lg">نجمع بين التكنولوجيا الحديثة والمناهج التربوية المتطورة لنقدم تجربة فريدة لطفلك.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
               {[
                 { title: 'مناهج عالمية', desc: 'محتوى تعليمي مصمم وفق أحدث المعايير العالمية.', icon: BookOpen },
                 { title: 'بيئة آمنة', desc: 'مجتمع خالي من الإعلانات والمحتوى غير اللائق.', icon: Shield },
                 { title: 'تعلم باللعب', desc: 'نستخدم التلعيب (Gamification) لجعل التعلم ممتعاً.', icon: Zap },
                 { title: 'متابعة الأهل', desc: 'لوحة تحكم خاصة لأولياء الأمور لمتابعة التقدم.', icon: Users },
                 { title: 'شهادات معتمدة', desc: 'شهادات توثق إنجازات طفلك وتعزز ملفه.', icon: Award },
                 { title: 'دعم مستمر', desc: 'فريق من المعلمين جاهز للإجابة على الاستفسارات.', icon: HelpCircle },
               ].map((item, i) => (
                 <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-300 group"
                 >
                    <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                       <item.icon className="w-7 h-7 text-primary-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-4">أحدث الدورات المضافة</h2>
              <p className="text-slate-500 max-w-xl">اختر المسار المناسب لطفلك من بين مجموعة واسعة من الدورات المصممة بعناية.</p>
            </div>
            <Link to="/courses" className="hidden sm:flex text-primary-600 font-bold items-center gap-2 hover:gap-3 transition-all">
              عرض الجميع
              <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                <ArrowRight size={16} className="rtl:rotate-180" />
              </div>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          
          <div className="mt-12 text-center sm:hidden">
             <Link to="/courses" className="btn-primary w-full block text-center py-3 rounded-xl bg-primary-600 text-white font-bold">عرض جميع الدورات</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
           <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-slate-900 mb-4">ماذا يقول أولياء الأمور؟</h2>
           </div>
           
           <div className="grid md:grid-cols-3 gap-8">
             {[
               { name: 'أم سارة', role: 'ولية أمر', text: 'تغير مستوى ابنتي تماماً، أصبحت أكثر ثقة بنفسها وتحب البرمجة.', avatar: 1 },
               { name: 'أبو خالد', role: 'ولي أمر', text: 'أفضل استثمار قمت به لأطفالي. المنصة سهلة الاستخدام والمحتوى رائع.', avatar: 2 },
               { name: 'مريم أحمد', role: 'معلمة', text: 'أرشح هذه المنصة لجميع طلابي. الأسلوب التعليمي مبتكر وجذاب.', avatar: 3 },
             ].map((review, i) => (
               <motion.div 
                 key={i}
                 whileHover={{ y: -5 }}
                 className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative"
               >
                 <div className="flex text-amber-400 mb-4">★★★★★</div>
                 <p className="text-slate-600 mb-6 leading-relaxed">"{review.text}"</p>
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                     <img src={`https://i.pravatar.cc/100?img=${review.avatar + 20}`} alt={review.name} />
                   </div>
                   <div>
                     <h4 className="font-bold text-slate-900">{review.name}</h4>
                     <span className="text-xs text-slate-500">{review.role}</span>
                   </div>
                 </div>
               </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* Learning Journey */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
           <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-slate-900 mb-4">رحلة التعلم في الأكاديمية</h2>
             <p className="text-slate-500">خطوات بسيطة تفصلك عن الانطلاق في عالم المعرفة</p>
           </div>
           
           <div className="grid md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-200 -z-10"></div>
              
              {[
                { step: 1, title: 'اختر المسار', desc: 'تصفح الدورات واختر ما يناسب شغف طفلك.' },
                { step: 2, title: 'تعلم وتفاعل', desc: 'دروس مسجلة ومباشرة مع نخبة من المدربين.' },
                { step: 3, title: 'احصل على الشهادة', desc: 'إتمام المشاريع والحصول على شهادة معتمدة.' }
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 relative text-center group hover:-translate-y-2 transition-transform duration-300">
                   <div className="w-20 h-20 mx-auto bg-primary-600 text-white text-3xl font-bold rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary-600/30 group-hover:scale-110 transition-transform">
                     {item.step}
                   </div>
                   <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                   <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">الأسئلة الشائعة</h2>
          <div className="space-y-4">
            {[
              { q: 'هل الشهادات معتمدة؟', a: 'نعم، جميع شهاداتنا معتمدة من قبل شركائنا التعليميين ويمكن إضافتها لملف الطالب.' },
              { q: 'ما هي الأعمار المناسبة؟', a: 'نقدم دورات مناسبة للأعمار من 6 وحتى 16 سنة، مقسمة حسب الفئات العمرية.' },
              { q: 'هل يمكنني استرداد المبلغ؟', a: 'نعم، نقدم ضمان استرجاع الأموال لمدة 30 يوم في حال عدم رضاك عن المحتوى.' },
            ].map((faq, i) => (
              <div key={i} className="border border-slate-100 rounded-2xl p-6 bg-slate-50 hover:bg-white transition-colors cursor-pointer">
                <h3 className="font-bold text-slate-900 flex justify-between items-center mb-2">
                  {faq.q}
                  <ChevronDown className="text-slate-400" size={20} />
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-primary-800"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-accent-500 rounded-full blur-[128px] opacity-20"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-primary-500 rounded-full blur-[128px] opacity-20"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8">هل أنت مستعد لبدء الرحلة؟</h2>
          <p className="text-primary-100 text-xl mb-12 leading-relaxed max-w-2xl mx-auto">
            انضم لأكثر من 10,000 طالب وطالبة يطورون مهاراتهم يومياً معنا.
            سجل الآن واحصل على خصم 20% على دورتك الأولى.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/subscription" className="px-10 py-5 bg-accent-500 hover:bg-accent-400 text-white text-lg font-bold rounded-2xl shadow-lg shadow-accent-500/30 transition-all transform hover:scale-105">
              اشترك الآن
            </Link>
            <Link to="/contact" className="px-10 py-5 bg-white/10 hover:bg-white/20 text-white text-lg font-bold rounded-2xl backdrop-blur-sm transition-all">
              تواصل معنا
            </Link>
          </div>
        </div>
      </section>

      {/* Helper import component if needed locally, but lucide icons are imported globally in this file */}
    </div>
  );
};

// Helper for BookOpen component used in map
const BookOpen = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
);

export default Home;