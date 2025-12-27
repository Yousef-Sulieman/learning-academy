import React from 'react';
import { BookOpen, Instagram, Twitter, Youtube, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <BookOpen className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-slate-800">
                أكاديمية المستقبل
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              منصة تعليمية رائدة تهدف إلى بناء جيل مبدع من خلال دورات تقنية وعلمية مصممة خصيصاً للأطفال واليافعين.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-6">الأقسام</h4>
            <ul className="space-y-3">
              <li><a href="#/courses" className="text-slate-500 hover:text-primary-600 text-sm">جميع الدورات</a></li>
              <li><a href="#/library" className="text-slate-500 hover:text-primary-600 text-sm">المكتبة الرقمية</a></li>
              <li><a href="#/exams" className="text-slate-500 hover:text-primary-600 text-sm">الاختبارات</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary-600 text-sm">المسارات التعليمية</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-800 mb-6">عن الأكاديمية</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-500 hover:text-primary-600 text-sm">من نحن</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary-600 text-sm">فريق العمل</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary-600 text-sm">وظائف</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary-600 text-sm">اتصل بنا</a></li>
            </ul>
          </div>

           <div>
            <h4 className="font-bold text-slate-800 mb-6">الدعم والمساعدة</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-500 hover:text-primary-600 text-sm">الأسئلة الشائعة</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary-600 text-sm">سياسة الخصوصية</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary-600 text-sm">الشروط والأحكام</a></li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">© 2024 أكاديمية المستقبل. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-1 text-xs text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                <Heart size={10} className="text-red-400 fill-red-400" />
                <span>Designed with Frmer</span>
             </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs font-medium text-slate-500">جميع الأنظمة تعمل بكفاءة</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;