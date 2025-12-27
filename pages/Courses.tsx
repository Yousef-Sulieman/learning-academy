import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { mockCourses } from '../services/api';
import CourseCard from '../components/CourseCard';
import SectionHeader from '../components/shared/SectionHeader';

const Courses = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Programming', 'Robotics', 'Math', 'Art', 'Science'];

  const filteredCourses = filter === 'All' 
    ? mockCourses 
    : mockCourses.filter(c => c.category === filter);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-white border-b border-slate-100 pt-10 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="تصفح الدورات" 
            subtitle="اختر من بين مجموعة متنوعة من الدورات التعليمية الممتعة والمفيدة."
          />
          
          <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <input 
                type="text" 
                placeholder="ابحث عن دورة..." 
                className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            </div>

            {/* Filter Pills */}
            <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-all ${
                    filter === cat 
                      ? 'bg-primary-600 text-white shadow-md shadow-primary-600/20' 
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cat === 'All' ? 'الكل' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
        
        {filteredCourses.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg">لا توجد دورات مطابقة لبحثك.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;