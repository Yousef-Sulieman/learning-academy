import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowLeft, BookOpen, CheckCircle } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-white flex relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 -ml-20 -mt-20 w-96 h-96 bg-accent-100 rounded-full blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 -mr-20 -mb-20 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl opacity-50"></div>

      {/* Right Side - Image/Banner */}
      <div className="hidden lg:block w-1/2 relative bg-slate-900 order-last">
        <div className="absolute inset-0 bg-gradient-to-bl from-accent-900/90 to-slate-900 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80" 
          alt="Register Banner" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale mix-blend-overlay"
        />
        <div className="relative z-20 h-full flex flex-col justify-end p-12 text-white">
           <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
             <div className="w-16 h-1 bg-white rounded-full mb-6"></div>
             <h2 className="text-4xl font-extrabold mb-4 leading-tight">انضم إلى مجتمع المستقبل.</h2>
             <ul className="space-y-3">
               {[
                 'وصول غير محدود لجميع الدورات',
                 'شهادات معتمدة عالمياً',
                 'مجتمع تعليمي تفاعلي وآمن'
               ].map((item, i) => (
                 <li key={i} className="flex items-center gap-3 text-slate-200">
                   <CheckCircle className="text-accent-500 w-5 h-5" />
                   {item}
                 </li>
               ))}
             </ul>
          </motion.div>
        </div>
      </div>

      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 sm:p-12 z-10">
        <div className="max-w-md w-full mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 mb-8 transition-colors">
            <ArrowLeft size={20} className="rtl:rotate-180" />
            العودة للرئيسية
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent-500 rounded-xl flex items-center justify-center shadow-lg shadow-accent-500/30">
                <BookOpen className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-slate-800">أكاديمية المستقبل</span>
            </div>

            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">إنشاء حساب جديد 🚀</h1>
            <p className="text-slate-500 mb-8">ابدأ رحلتك التعليمية اليوم مجاناً.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">الاسم الكامل</label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                    <User className="text-slate-400 w-5 h-5" />
                  </div>
                  <input 
                    type="text" 
                    required
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent-500 focus:bg-white outline-none transition-all"
                    placeholder="الاسم الكامل"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">البريد الإلكتروني</label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                    <Mail className="text-slate-400 w-5 h-5" />
                  </div>
                  <input 
                    type="email" 
                    required
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent-500 focus:bg-white outline-none transition-all"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">كلمة المرور</label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                    <Lock className="text-slate-400 w-5 h-5" />
                  </div>
                  <input 
                    type="password" 
                    required
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent-500 focus:bg-white outline-none transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-start gap-3 mt-4">
                <input type="checkbox" className="mt-1 w-4 h-4 text-accent-500 rounded border-slate-300 focus:ring-accent-500" required />
                <label className="text-sm text-slate-500">
                  أوافق على <a href="#" className="text-accent-600 font-bold hover:underline">الشروط والأحكام</a> و <a href="#" className="text-accent-600 font-bold hover:underline">سياسة الخصوصية</a>.
                </label>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-accent-600 hover:bg-accent-700 text-white font-bold rounded-xl shadow-lg shadow-accent-600/20 transition-all hover:scale-[1.02] mt-4"
              >
                إنشاء الحساب
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-slate-500">
              لديك حساب بالفعل؟ 
              <Link to="/login" className="text-accent-600 font-bold hover:underline mx-1">سجل الدخول</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Register;