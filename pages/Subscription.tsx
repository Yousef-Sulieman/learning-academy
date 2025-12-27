import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Zap, Shield, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/shared/SectionHeader';

const Subscription = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'الأساسية',
      price: billingCycle === 'monthly' ? '0' : '0',
      description: 'مثالية لتجربة المنصة والبدء في التعلم.',
      features: ['الوصول لـ 3 دورات مجانية', 'مشاهدة المقدمات لجميع الدورات', 'دعم فني عبر البريد', 'شهادات مشاركة بسيطة'],
      cta: 'ابدأ مجاناً',
      popular: false,
      color: 'slate'
    },
    {
      name: 'المحترف',
      price: billingCycle === 'monthly' ? '29' : '290',
      description: 'الخيار الأفضل للطلاب الجادين في التعلم.',
      features: ['وصول غير محدود لجميع الدورات', 'مشاريع عملية وتفاعلية', 'شهادات معتمدة', 'أولوية في الدعم الفني', 'تقارير أداء مفصلة'],
      cta: 'اشترك الآن',
      popular: true,
      color: 'primary'
    },
    {
      name: 'العائلية',
      price: billingCycle === 'monthly' ? '49' : '490',
      description: 'وفر المال واشترك لجميع أطفالك.',
      features: ['حسابات لـ 4 طلاب', 'لوحة تحكم للأهالي', 'جميع مميزات باقة المحترف', 'جلسات توجيه شهرية', 'خصومات على المعسكرات'],
      cta: 'اختر العائلية',
      popular: false,
      color: 'accent'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-slate-900 text-white pt-20 pb-32 relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
         <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl opacity-50"></div>
         
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6">استثمر في مستقبل أطفالك</h1>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">اختر الباقة التي تناسب احتياجاتك. يمكنك تغيير الباقة أو إلغاء الاشتراك في أي وقت.</p>
              
              {/* Billing Toggle */}
              <div className="flex items-center justify-center gap-4 mb-8">
                <span className={`text-sm font-bold ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-400'}`}>شهري</span>
                <button 
                  onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                  className="w-16 h-8 bg-white/20 rounded-full p-1 relative transition-colors"
                >
                  <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${billingCycle === 'yearly' ? '-translate-x-8' : 'translate-x-0'}`}></div>
                </button>
                <span className={`text-sm font-bold ${billingCycle === 'yearly' ? 'text-white' : 'text-slate-400'}`}>
                  سنوي <span className="text-accent-400 text-xs">(وفر 20%)</span>
                </span>
              </div>
            </motion.div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`bg-white rounded-2xl overflow-hidden shadow-xl border-2 flex flex-col relative ${
                plan.popular ? 'border-primary-500 transform md:-translate-y-4' : 'border-slate-100'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 inset-x-0 bg-primary-500 text-white text-center text-xs font-bold py-1">
                  الأكثر طلباً
                </div>
              )}
              
              <div className="p-8 flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-slate-500 text-sm mb-6 min-h-[40px]">{plan.description}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-extrabold text-slate-900">${plan.price}</span>
                  <span className="text-slate-400">/{billingCycle === 'monthly' ? 'شهر' : 'سنة'}</span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                      <Check size={18} className={`shrink-0 ${plan.popular ? 'text-primary-500' : 'text-slate-400'}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 pt-0 mt-auto">
                <button className={`w-full py-4 rounded-xl font-bold transition-all shadow-lg hover:scale-105 ${
                  plan.popular 
                    ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-primary-600/20' 
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}>
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Teaser / Guarantee */}
        <div className="mt-20 grid md:grid-cols-3 gap-8 text-center">
           {[
             { icon: Shield, title: 'ضمان استرجاع الأموال', desc: 'استرجع أموالك خلال 30 يوم إذا لم تكن راضياً.' },
             { icon: Zap, title: 'إلغاء في أي وقت', desc: 'لا توجد عقود طويلة الأمد أو رسوم مخفية.' },
             { icon: Star, title: 'دعم فني مميز', desc: 'فريقنا جاهز لمساعدتك على مدار الساعة.' }
           ].map((item, i) => (
             <div key={i} className="p-6">
                <div className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center mx-auto mb-4 text-slate-700">
                  <item.icon size={24} />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Subscription;