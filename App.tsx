import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import LessonPage from './pages/Lesson';
import Dashboard from './pages/Dashboard';
import Library from './pages/Library';
import Exams from './pages/Exams';
import Login from './pages/Login';
import Register from './pages/Register';
import Subscription from './pages/Subscription';
import NotFound from './pages/NotFound';

// Layout wrapper to conditionally render Navbar/Footer
const Layout = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  const isLessonPage = location.pathname.startsWith('/lessons/');
  const isAuthPage = ['/login', '/register'].includes(location.pathname);
  
  // Don't show Nav/Footer on Auth pages or Lesson Viewer for cleaner experience
  const showNavFooter = !isLessonPage && !isAuthPage;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      {showNavFooter && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      {showNavFooter && <Footer />}
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/lessons/:id" element={<LessonPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/library" element={<Library />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;