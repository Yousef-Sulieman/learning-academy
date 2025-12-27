import { Course, Lesson, Review, Exam, LibraryItem } from '../types';

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'برمجة الألعاب باستخدام سكراتش',
    description: 'دورة ممتعة لتعلم أساسيات البرمجة من خلال بناء ألعاب تفاعلية. مناسبة للمبتدئين تماماً.',
    ageRange: '8-12',
    level: 'Beginner',
    thumbnail: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 49,
    rating: 4.8,
    reviewsCount: 120,
    lessonsCount: 12,
    category: 'Programming',
    instructor: 'م. سارة أحمد'
  },
  {
    id: '2',
    title: 'أساسيات تصميم الروبوتات',
    description: 'تعلم كيف تبني وتبرمج روبوتك الأول بخطوات بسيطة مع أدوات متوفرة في المنزل.',
    ageRange: '10-15',
    level: 'Intermediate',
    thumbnail: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 79,
    rating: 4.9,
    reviewsCount: 85,
    lessonsCount: 15,
    category: 'Robotics',
    instructor: 'د. عمر خالد'
  },
  {
    id: '3',
    title: 'مغامرة الرياضيات الذهنية',
    description: 'طور مهاراتك في الحساب الذهني وحل المشكلات بطرق إبداعية وسريعة.',
    ageRange: '7-11',
    level: 'Beginner',
    thumbnail: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 39,
    rating: 4.7,
    reviewsCount: 200,
    lessonsCount: 10,
    category: 'Math',
    instructor: 'أ. ليلى محمود'
  },
  {
    id: '4',
    title: 'فنون الرسم الرقمي للأطفال',
    description: 'أطلق العنان لإبداعك وتعلم الرسم على الأجهزة اللوحية باستخدام Procreate.',
    ageRange: '9-14',
    level: 'Beginner',
    thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 59,
    rating: 4.6,
    reviewsCount: 50,
    lessonsCount: 8,
    category: 'Art',
    instructor: 'الفنانة نورة'
  },
  {
    id: '5',
    title: 'علوم الفضاء والكواكب',
    description: 'رحلة مذهلة في أعماق الكون لنتعرف على الكواكب والنجوم والمجرات.',
    ageRange: '8-14',
    level: 'Beginner',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 45,
    rating: 4.9,
    reviewsCount: 310,
    lessonsCount: 20,
    category: 'Science',
    instructor: 'د. فادي الفلكي'
  }
];

export const mockLessons: Lesson[] = [
  { id: 'l1', courseId: '1', title: 'مقدمة في عالم سكراتش', duration: '05:30', order: 1, isCompleted: true },
  { id: 'l2', courseId: '1', title: 'واجهة المستخدم والأدوات', duration: '08:00', order: 2, isCompleted: true },
  { id: 'l3', courseId: '1', title: 'تصميم شخصيتك الأولى', duration: '12:15', order: 3, isCompleted: true },
  { id: 'l4', courseId: '1', title: 'تحريك الكائنات (Motion)', duration: '08:45', order: 4, isCompleted: false },
  { id: 'l5', courseId: '1', title: 'إضافة الأصوات والمؤثرات', duration: '10:20', order: 5, isCompleted: false },
  { id: 'l6', courseId: '1', title: 'استخدام الخلفيات المتعددة', duration: '09:10', order: 6, isCompleted: false },
  { id: 'l7', courseId: '1', title: 'بناء لعبة المتاهة - الجزء 1', duration: '15:00', order: 7, isCompleted: false },
  { id: 'l8', courseId: '1', title: 'بناء لعبة المتاهة - الجزء 2', duration: '14:30', order: 8, isCompleted: false },
];

export const mockReviews: Review[] = [
  { id: 'r1', userId: 'u1', userName: 'أحمد محمد', userAvatar: '', rating: 5, comment: 'دورة رائعة جداً، ابني استمتع كثيراً بالتعلم وأصبح يصنع ألعابه الخاصة!', date: '2023-10-15' },
  { id: 'r2', userId: 'u2', userName: 'سارة علي', userAvatar: '', rating: 4, comment: 'شرح مبسط وجميل، لكن كنت أتمنى وجود المزيد من التمارين العملية.', date: '2023-11-01' },
  { id: 'r3', userId: 'u3', userName: 'خالد يوسف', userAvatar: '', rating: 5, comment: 'من أفضل المنصات العربية، شكراً لكم.', date: '2023-11-05' },
];

export const mockExams: Exam[] = [
  { id: 'e1', title: 'اختبار أساسيات سكراتش', courseId: '1', duration: 30, questionsCount: 20, status: 'completed', score: 85, date: '2023-11-10' },
  { id: 'e2', title: 'اختبار المنطق البرمجي', courseId: '1', duration: 45, questionsCount: 25, status: 'available' },
  { id: 'e3', title: 'تحدي الروبوت النهائي', courseId: '2', duration: 60, questionsCount: 30, status: 'locked' },
];

export const mockLibrary: LibraryItem[] = [
  { id: 'lib1', title: 'دليل المبرمج الصغير', type: 'PDF', category: 'Programming', thumbnail: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=300&q=80', author: 'أكاديمية المستقبل', downloads: 1200 },
  { id: 'lib2', title: 'أوراق عمل الرياضيات', type: 'WORKSHEET', category: 'Math', thumbnail: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=300&q=80', author: 'أ. ليلى', downloads: 850 },
  { id: 'lib3', title: 'قصة الروبوت بيبو', type: 'EBOOK', category: 'Stories', thumbnail: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=300&q=80', author: 'فريق المحتوى', downloads: 3000 },
  { id: 'lib4', title: 'فيديو: كيف تعمل الطائرات؟', type: 'VIDEO', category: 'Science', thumbnail: 'https://images.unsplash.com/photo-1483304528321-0674f0040030?auto=format&fit=crop&w=300&q=80', author: 'د. فادي', downloads: 5000 },
  { id: 'lib5', title: 'مقدمة في الذكاء الاصطناعي', type: 'PDF', category: 'Tech', thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=300&q=80', author: 'أكاديمية المستقبل', downloads: 920 },
];

export const getCourseById = (id: string): Course | undefined => mockCourses.find(c => c.id === id);
export const getLessonsByCourseId = (id: string): Lesson[] => mockLessons; 
export const getReviewsByCourseId = (id: string): Review[] => mockReviews;