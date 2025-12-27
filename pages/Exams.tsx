import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Clock, AlertCircle, CheckCircle, Lock } from 'lucide-react';
import SectionHeader from '../components/shared/SectionHeader';
import { mockExams } from '../services/api';

const Exams = () => {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-white border-b border-slate-100 pt-10 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="مركز الاختبارات" 
            subtitle="قيم مستواك واختبر معلوماتك من خلال مجموعة من الاختبارات التفاعلية."
          />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-6">
        {mockExams.map((exam, i) => (
          <motion.div 
            key={exam.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`relative bg-white p-6 md:p-8 rounded-2xl border shadow-sm flex flex-col md:flex-row items-start md:items-center gap-6 overflow-hidden ${
              exam.status === 'locked' ? 'border-slate-100 bg-slate-50/50' : 'border-slate-100 hover:border-primary-200 hover:shadow-md transition-all'
            }`}
          >
            {exam.status === 'locked' && (
              <div className="absolute top-0 left-0 w-1 h-full bg-slate-300"></div>
            )}
            {exam.status === 'available' && (
              <div className="absolute top-0 left-0 w-1 h-full bg-primary-500"></div>
            )}
             {exam.status === 'completed' && (
              <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
            )}

            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
              exam.status === 'locked' ? 'bg-slate-200 text-slate-400' : 
              exam.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-primary-50 text-primary-600'
            }`}>
              {exam.status === 'locked' ? <Lock size={24} /> : 
               exam.status === 'completed' ? <CheckCircle size={24} /> : <FileText size={24} />}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className={`text-xl font-bold ${exam.status === 'locked' ? 'text-slate-400' : 'text-slate-900'}`}>
                  {exam.title}
                </h3>
                {exam.status === 'available' && (
                  <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold animate-pulse">جديد</span>
                )}
              </div>
              <p className="text-slate-500 text-sm mb-4 md:mb-0">
                اختبار شامل يغطي محتوى الدورة. يتكون من {exam.questionsCount} سؤال.
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1"><Clock size={16} /> {exam.duration} دقيقة</span>
                <span className="flex items-center gap-1"><AlertCircle size={16} /> {exam.questionsCount} سؤال</span>
              </div>

              {exam.status === 'available' ? (
                <button className="w-full md:w-auto px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-600/20 transition-transform hover:scale-105">
                  ابدأ الاختبار
                </button>
              ) : exam.status === 'completed' ? (
                <div className="text-center md:text-left">
                  <div className="text-2xl font-extrabold text-green-600">{exam.score}%</div>
                  <span className="text-xs text-green-600 font-bold">تم الاجتياز</span>
                </div>
              ) : (
                <button disabled className="w-full md:w-auto px-8 py-3 bg-slate-200 text-slate-400 font-bold rounded-xl cursor-not-allowed">
                  مغلق
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Exams;