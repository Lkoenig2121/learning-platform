# Learning Platform - Mini LMS

A full-stack online learning platform built with Next.js, TypeScript, Express, and Prisma.

## Features

- **Course Management**: Create and manage courses with lessons
- **Progress Tracking**: Track student progress through lessons
- **Lesson Locking**: Lessons are locked until previous ones are completed
- **Certificates**: Automatic certificate generation upon course completion
- **Media Handling**: Upload and serve course content (images, videos, PDFs)
- **Authentication**: User registration, login, and role-based access control
- **Authorization**: Different roles (student, instructor, admin) with appropriate permissions

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Markdown
- React Player

### Backend
- Node.js
- Express
- TypeScript
- Prisma (SQLite)
- JWT Authentication
- Multer (File Uploads)
- Canvas (Certificate Generation)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install all dependencies:
```bash
npm run install:all
```

2. Set up the database:
```bash
cd server
npx prisma generate
npx prisma migrate dev --name init
```

3. Create environment files:
```bash
# Server
cd server
cp .env.example .env
# Edit .env and set JWT_SECRET

# Client
cd ../client
cp .env.local.example .env.local
# Edit .env.local if needed
```

4. Start the development servers:
```bash
# From root directory
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend on http://localhost:3000

## Project Structure

```
learning-platform/
├── client/                 # Next.js frontend
│   ├── app/               # App router pages
│   ├── components/        # React components
│   ├── contexts/          # React contexts
│   └── lib/               # API utilities
├── server/                # Express backend
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth middleware
│   │   └── utils/         # Utilities
│   └── prisma/            # Database schema
└── package.json           # Root package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get single course
- `POST /api/courses` - Create course (instructor/admin)
- `POST /api/courses/:id/enroll` - Enroll in course
- `GET /api/courses/user/enrolled` - Get user's enrolled courses

### Lessons
- `GET /api/lessons/course/:courseId` - Get lessons for course
- `GET /api/lessons/:id` - Get single lesson (with access check)
- `POST /api/lessons` - Create lesson (instructor/admin)

### Progress
- `POST /api/progress/lesson/:lessonId` - Update lesson progress
- `GET /api/progress/course/:courseId` - Get course progress

### Certificates
- `GET /api/certificates/course/:courseId` - Get certificate for course
- `GET /api/certificates/user` - Get all user certificates

### Upload
- `POST /api/upload` - Upload file (instructor/admin)

## Database Schema

- **User**: Users with roles (student, instructor, admin)
- **Course**: Courses created by instructors
- **Lesson**: Lessons within courses (ordered)
- **Enrollment**: User enrollments in courses
- **LessonProgress**: User progress on individual lessons
- **Certificate**: Certificates issued upon course completion

## Features in Detail

### Lesson Locking
Lessons are locked until the previous lesson is completed. The backend checks this when accessing a lesson, and the frontend displays locked lessons with appropriate UI.

### Progress Tracking
Progress is tracked per lesson with a completion status and percentage. Course completion is automatically detected when all lessons are completed.

### Certificate Generation
Certificates are automatically generated when a course is completed. They are created as PNG images using the Canvas library and stored on the server.

### Media Handling
Instructors can upload images, videos, and PDFs for course content. Files are stored in the `uploads` directory and served statically.

## Development

### Running in Development
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```

### Database Migrations
```bash
cd server
npx prisma migrate dev
npx prisma studio  # View database in browser
```

### Seed Sample Data
To populate the database with sample courses and lessons:
```bash
cd server
npm run seed
```

This will create:
- An instructor account (email: `instructor@example.com`, password: `instructor123`)
- 5 courses with multiple lessons:
  - Web Development Fundamentals (3 lessons)
  - Python Programming for Beginners (3 lessons)
  - Data Science with Python (2 lessons)
  - Modern React Development (2 lessons)
  - Machine Learning Fundamentals (2 lessons)

## License

MIT

