export interface User {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'ADMIN';
  avatar?: string;
  bio?: string;
  level?: number;
  xp?: number;
  badges?: string[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  ageRange: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  thumbnail: string;
  price: number;
  rating: number;
  reviewsCount: number;
  lessonsCount: number;
  category: string;
  instructor?: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string; // e.g., "10:00"
  order: number;
  isCompleted?: boolean;
  videoUrl?: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Exam {
  id: string;
  title: string;
  courseId: string;
  duration: number; // minutes
  questionsCount: number;
  status: 'locked' | 'available' | 'completed';
  score?: number;
  date?: string;
}

export interface LibraryItem {
  id: string;
  title: string;
  type: 'PDF' | 'EBOOK' | 'VIDEO' | 'WORKSHEET';
  category: string;
  thumbnail: string;
  author: string;
  downloads: number;
}