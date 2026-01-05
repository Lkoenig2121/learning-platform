import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Update lesson progress
router.post('/lesson/:lessonId', authenticate, async (req: AuthRequest, res) => {
  try {
    const { lessonId } = req.params;
    const { progress, completed } = req.body;
    const userId = req.userId!;

    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { course: true }
    });

    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    // Check enrollment
    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId: lesson.courseId
        }
      }
    });

    if (!enrollment) {
      return res.status(403).json({ error: 'Not enrolled in this course' });
    }

    const lessonProgress = await prisma.lessonProgress.upsert({
      where: {
        userId_lessonId: {
          userId,
          lessonId
        }
      },
      update: {
        progress: progress !== undefined ? progress : undefined,
        completed: completed !== undefined ? completed : undefined,
        completedAt: completed ? new Date() : undefined
      },
      create: {
        userId,
        lessonId,
        progress: progress || 0,
        completed: completed || false,
        completedAt: completed ? new Date() : undefined
      }
    });

    // Check if course is completed
    if (completed) {
      const allLessons = await prisma.lesson.findMany({
        where: { courseId: lesson.courseId }
      });

      const completedLessons = await prisma.lessonProgress.findMany({
        where: {
          userId,
          lessonId: { in: allLessons.map(l => l.id) },
          completed: true
        }
      });

      if (completedLessons.length === allLessons.length) {
        // Mark enrollment as completed
        await prisma.enrollment.update({
          where: {
            userId_courseId: {
              userId,
              courseId: lesson.courseId
            }
          },
          data: {
            completedAt: new Date()
          }
        });
      }
    }

    res.json(lessonProgress);
  } catch (error) {
    console.error('Error updating progress:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user's progress for a course
router.get('/course/:courseId', authenticate, async (req: AuthRequest, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.userId!;

    const lessons = await prisma.lesson.findMany({
      where: { courseId },
      orderBy: { order: 'asc' }
    });

    const progress = await prisma.lessonProgress.findMany({
      where: {
        userId,
        lessonId: { in: lessons.map(l => l.id) }
      }
    });

    const progressMap = new Map(
      progress.map(p => [p.lessonId, p])
    );

    const courseProgress = lessons.map(lesson => ({
      lesson: {
        id: lesson.id,
        title: lesson.title,
        order: lesson.order
      },
      progress: progressMap.get(lesson.id) || {
        completed: false,
        progress: 0
      },
      locked: lesson.order > 1 && !progressMap.get(lessons[lesson.order - 2]?.id)?.completed
    }));

    res.json(courseProgress);
  } catch (error) {
    console.error('Error fetching course progress:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user's overall progress
router.get('/overview', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;

    const enrollments = await prisma.enrollment.findMany({
      where: { userId },
      include: {
        course: {
          include: {
            lessons: true
          }
        }
      }
    });

    const lessonIds = enrollments.flatMap(e => e.course.lessons.map(l => l.id));
    
    const allProgress = await prisma.lessonProgress.findMany({
      where: {
        userId,
        lessonId: { in: lessonIds },
        completed: true
      }
    });

    const progressMap = new Set(allProgress.map(p => p.lessonId));

    const overview = enrollments.map(enrollment => {
      const totalLessons = enrollment.course.lessons.length;
      const completedLessons = enrollment.course.lessons.filter(lesson => 
        progressMap.has(lesson.id)
      ).length;

      return {
        courseId: enrollment.courseId,
        courseTitle: enrollment.course.title,
        totalLessons,
        completedLessons,
        progress: totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0,
        completed: !!enrollment.completedAt
      };
    });

    res.json(overview);
  } catch (error) {
    console.error('Error fetching progress overview:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

