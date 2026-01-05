import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get lessons for a course
router.get('/course/:courseId', async (req, res) => {
  try {
    const lessons = await prisma.lesson.findMany({
      where: { courseId: req.params.courseId },
      orderBy: { order: 'asc' },
      select: {
        id: true,
        title: true,
        description: true,
        order: true,
        duration: true,
        createdAt: true
      }
    });

    res.json(lessons);
  } catch (error) {
    console.error('Error fetching lessons:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single lesson with access check
router.get('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    console.log('Fetching lesson with ID:', req.params.id);
    console.log('User ID:', req.userId);
    
    const lesson = await prisma.lesson.findUnique({
      where: { id: req.params.id },
      include: {
        course: {
          include: {
            instructor: {
              select: {
                id: true,
                name: true
              }
            }
          }
        }
      }
    });

    if (!lesson) {
      console.log('Lesson not found in database');
      return res.status(404).json({ error: 'Lesson not found' });
    }
    
    console.log('Lesson found:', lesson.title);
    console.log('Course ID:', lesson.courseId);
    console.log('User ID:', req.userId);
    console.log('User Role:', req.userRole);

    // Check if user is enrolled
    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: req.userId!,
          courseId: lesson.courseId
        }
      }
    });

    // Also check all enrollments for debugging
    const allEnrollments = await prisma.enrollment.findMany({
      where: { courseId: lesson.courseId },
      include: { user: { select: { email: true } } }
    });
    
    console.log('🔍 Enrollment check:', {
      enrollmentExists: !!enrollment,
      enrollmentId: enrollment?.id,
      userId: req.userId,
      courseId: lesson.courseId,
      allEnrollmentsForCourse: allEnrollments.map(e => ({ id: e.id, userEmail: e.user.email }))
    });

    // Allow instructors/admins to access their own courses
    const isInstructor = lesson.course.instructorId === req.userId || req.userRole === 'admin';
    console.log('Is instructor:', isInstructor);

    if (!enrollment && !isInstructor) {
      console.log('Access denied: User not enrolled and not instructor');
      return res.status(403).json({ 
        error: 'Not enrolled in this course',
        courseId: lesson.courseId 
      });
    }
    
    console.log('Access granted - user is enrolled or instructor');

    // Check if previous lessons are completed (for students)
    if (!isInstructor) {
      const previousLessons = await prisma.lesson.findMany({
        where: {
          courseId: lesson.courseId,
          order: { lt: lesson.order }
        },
        orderBy: { order: 'asc' }
      });

      for (const prevLesson of previousLessons) {
        const progress = await prisma.lessonProgress.findUnique({
          where: {
            userId_lessonId: {
              userId: req.userId!,
              lessonId: prevLesson.id
            }
          }
        });

        if (!progress || !progress.completed) {
          return res.status(403).json({
            error: 'Previous lessons must be completed',
            locked: true,
            requiredLessonId: prevLesson.id
          });
        }
      }
    }

    // Include questions if they exist
    const questions = await prisma.question.findMany({
      where: { lessonId: lesson.id },
      orderBy: { order: 'asc' }
    });

    console.log(`📝 Found ${questions.length} questions for lesson ${lesson.id}`);

    // Parse options JSON for each question
    const questionsWithParsedOptions = questions.map(q => {
      try {
        return {
          ...q,
          options: JSON.parse(q.options)
        };
      } catch (error) {
        console.error(`Error parsing options for question ${q.id}:`, error);
        return {
          ...q,
          options: []
        };
      }
    });

    console.log(`✅ Returning lesson with ${questionsWithParsedOptions.length} questions`);

    res.json({
      ...lesson,
      questions: questionsWithParsedOptions
    });
  } catch (error) {
    console.error('Error fetching lesson:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create lesson (instructor/admin only)
router.post('/', authenticate, requireRole('instructor', 'admin'), async (req: AuthRequest, res) => {
  try {
    const { courseId, title, description, content, videoUrl, order, duration } = req.body;

    if (!courseId || !title || !content) {
      return res.status(400).json({ error: 'Course ID, title, and content required' });
    }

    // Verify course ownership
    const course = await prisma.course.findUnique({
      where: { id: courseId }
    });

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    if (course.instructorId !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to add lessons to this course' });
    }

    const lesson = await prisma.lesson.create({
      data: {
        courseId,
        title,
        description,
        content,
        videoUrl,
        order: order || 0,
        duration
      }
    });

    res.status(201).json(lesson);
  } catch (error) {
    console.error('Error creating lesson:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update lesson (instructor/admin only)
router.put('/:id', authenticate, requireRole('instructor', 'admin'), async (req: AuthRequest, res) => {
  try {
    const { title, description, content, videoUrl, order, duration } = req.body;
    const lessonId = req.params.id;

    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: {
        course: true
      }
    });

    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    if (lesson.course.instructorId !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to update this lesson' });
    }

    const updatedLesson = await prisma.lesson.update({
      where: { id: lessonId },
      data: {
        title,
        description,
        content,
        videoUrl,
        order,
        duration
      }
    });

    res.json(updatedLesson);
  } catch (error) {
    console.error('Error updating lesson:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

