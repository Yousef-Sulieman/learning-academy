import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Book, FileText, Video, Download, Play } from 'lucide-react';
import SectionHeader from '../components/shared/SectionHeader';
import { mockLibrary } from '../services/api';

const Library = () => {
  const [filter, setFilter] = useState('All');
  
  const categories = [
    { id: 'All', label: 'الكل' },
    { id: 'PDF', label: 'كتب PDF' },
    { id: 'VIDEO', label: 'فيديوهات' },
    { id: 'WORKSHEET', label: 'أوراق عمل' },
    { id: 'EBOOK', label: 'قصص تفاعلية' },
  ];

  const filteredItems = filter === 'All' ? mockLibrary : mockLibrary.filter(item => item.type === filter);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'PDF': return <FileText size={16} />;
      case 'VIDEO': return <Video size={16} />;
      case 'EBOOK': return <Book size={16} />;
      default: return <FileText size={16} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-white border-b border-slate-100 pt-10 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="المكتبة الرقمية" 
            subtitle="مجموعة ضخمة من المصادر التعليمية والكتب والقصص لإثراء معرفتك."
          />
          
          <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="relative w-full md:w-96">
              <input 
                type="text" 
                placeholder="ابحث عن كتاب، فيديو، أو ورقة عمل..." 
                className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            </div>

            <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                    filter === cat.id 
                      ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20' 
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {filteredItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 text-slate-700 shadow-sm">
                  {getTypeIcon(item.type)}
                  {item.type}
                </div>
                {item.type === 'VIDEO' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                    <div className="w-12 h-12 bg-white/30 backdrop-blur rounded-full flex items-center justify-center text-white border border-white/50">
                      <Play fill="currentColor" size={20} />
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-4">
                <div className="text-xs text-primary-600 font-bold mb-1">{item.category}</div>
                <h3 className="font-bold text-slate-900 mb-2 line-clamp-1">{item.title}</h3>
                <p className="text-xs text-slate-400 mb-4">{item.author}</p>
                
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                   <span className="text-xs text-slate-500 flex items-center gap-1">
                     <Download size={12} /> {item.downloads} تحميل
                   </span>
                   <button className="p-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-primary-600 hover:text-white transition-colors">
                     <Download size={16} />
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Library;