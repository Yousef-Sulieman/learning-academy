import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Star, Users, ArrowRight } from 'lucide-react';
import { Course } from '../types';
import { motion } from 'framer-motion';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-300 flex flex-col h-full"
    >
      {/* Thumbnail */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={course.thumbnail} 
          alt={course.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary-700 shadow-sm">
          {course.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-3 text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md">
            <Users size={14} className="text-primary-500" />
            {course.ageRange} سنة
          </span>
          <span className="flex items-center gap-1 text-amber-500">
            <Star size={14} fill="currentColor" />
            {course.rating} ({course.reviewsCount})
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight group-hover:text-primary-600 transition-colors">
          {course.title}
        </h3>
        
        <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-1">
          {course.description}
        </p>

        <div className="pt-4 border-t border-slate-50 flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-slate-900">
            {course.price === 0 ? 'مجاناً' : `$${course.price}`}
          </span>
          <Link 
            to={`/courses/${course.id}`}
            className="flex items-center gap-2 text-primary-600 text-sm font-bold hover:gap-3 transition-all"
          >
            عرض التفاصيل
            <ArrowRight size={16} className="rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;