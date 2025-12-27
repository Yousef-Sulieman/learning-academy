# 🎓 Learning Academy Platform

A modern **Full-Stack Learning Academy** built with **Next.js**, designed as a 2024/2025 **EdTech SaaS** product.

The platform provides an engaging and kid-friendly learning experience, while maintaining a clean, modern, and scalable architecture suitable for real production use.

---

## 🚀 Features

### 🌐 Public Website (Arabic – RTL)
- Modern landing page (6+ sections)
- Courses listing with filters
- Course details with lessons
- Lesson pages with video content
- Reviews & ratings
- Comments system
- Progress tracking

### 🧑‍💻 Admin Dashboard
- Courses management (CRUD)
- Lessons management
- Students management
- Reviews moderation
- Progress tracking

### 🔐 Authentication
- Secure login & registration
- Role-based access (Admin / Student)

---

## 🛠 Tech Stack

- **Next.js 14 (App Router)**
- **PostgreSQL**
- **Prisma ORM**
- **Tailwind CSS**
- **Framer Motion**
- **Server Actions**
- **Cloudinary**
- **NextAuth / Clerk**

---

## 📁 Project Structure

src/
├─ app/
├─ components/
├─ prisma/
├─ actions/
├─ lib/

yaml
Copy code

Clean, scalable, and production-ready architecture.

---

## ⚙️ Setup & Installation

```bash
git clone https://github.com/USERNAME/learning-academy.git
cd learning-academy
npm install
Create .env file:

makefile
Copy code
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
CLOUDINARY_URL=
Run database:

bash
Copy code
npx prisma migrate dev
Run project:

bash
Copy code
npm run dev
📌 Notes
This project is built as a real-world production-ready platform

Designed with a modern EdTech SaaS UI/UX

Fully extensible for payments, certificates, and gamification

