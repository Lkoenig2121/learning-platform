import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get all courses
router.get('/', async (req, res) => {
  try {
    console.log('Fetching courses from database...');
    const courses = await prisma.course.findMany({
      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        _count: {
          select: {
            lessons: true,
            enrollments: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    console.log(`Found ${courses.length} courses`);
    res.json(courses);
  } catch (error: any) {
    console.error('Error fetching courses:', error);
    console.error('Error details:', error.message, error.stack);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
});

// Get single course
router.get('/:id', async (req, res) => {
  try {
    console.log('🔍 Fetching course with ID:', req.params.id);
    const course = await prisma.course.findUnique({
      where: { id: req.params.id },
      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        lessons: {
          orderBy: {
            order: 'asc'
          },
          select: {
            id: true,
            title: true,
            description: true,
            order: true,
            duration: true
          }
        },
        _count: {
          select: {
            lessons: true,
            enrollments: true
          }
        }
      }
    });

    console.log('📚 Course found:', course ? course.title : 'NOT FOUND');
    
    if (!course) {
      console.log('❌ Course not found with ID:', req.params.id);
      // List all available course IDs for debugging
      const allCourses = await prisma.course.findMany({
        select: { id: true, title: true }
      });
      console.log('📋 Available courses:', allCourses.map(c => ({ id: c.id, title: c.title })));
      return res.status(404).json({ error: 'Course not found' });
    }

    // Check if user is enrolled (if authenticated)
    let isEnrolled = false;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      try {
        const jwt = require('jsonwebtoken');
        const token = authHeader.substring(7);
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
        
        console.log('🔍 Checking enrollment for course:', course.id, {
          userId: decoded.userId,
          courseId: course.id
        });
        
        const enrollment = await prisma.enrollment.findUnique({
          where: {
            userId_courseId: {
              userId: decoded.userId,
              courseId: course.id
            }
          }
        });
        
        isEnrolled = !!enrollment;
        console.log('📊 Enrollment check result:', {
          courseId: course.id,
          courseTitle: course.title,
          userId: decoded.userId,
          isEnrolled,
          enrollmentId: enrollment?.id
        });
      } catch (error) {
        console.log('⚠️ Token verification failed or user not authenticated:', error);
        // Invalid token, user not authenticated
      }
    }

    res.json({
      ...course,
      isEnrolled
    });
  } catch (error) {
    console.error('Error fetching course:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create course (instructor/admin only)
router.post('/', authenticate, requireRole('instructor', 'admin'), async (req: AuthRequest, res) => {
  try {
    const { title, description, thumbnail } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description required' });
    }

    const course = await prisma.course.create({
      data: {
        title,
        description,
        thumbnail,
        instructorId: req.userId!
      },
      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    res.status(201).json(course);
  } catch (error) {
    console.error('Error creating course:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update course (instructor/admin only)
router.put('/:id', authenticate, requireRole('instructor', 'admin'), async (req: AuthRequest, res) => {
  try {
    const { title, description, thumbnail } = req.body;
    const courseId = req.params.id;

    const course = await prisma.course.findUnique({
      where: { id: courseId }
    });

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    if (course.instructorId !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to update this course' });
    }

    const updatedCourse = await prisma.course.update({
      where: { id: courseId },
      data: {
        title,
        description,
        thumbnail
      },
      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    res.json(updatedCourse);
  } catch (error) {
    console.error('Error updating course:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Enroll in course
router.post('/:id/enroll', authenticate, async (req: AuthRequest, res) => {
  try {
    const courseId = req.params.id;
    const userId = req.userId!;

    console.log('Enrollment request:', { courseId, userId });

    if (!userId) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const course = await prisma.course.findUnique({
      where: { id: courseId }
    });

    if (!course) {
      console.log('Course not found:', courseId);
      return res.status(404).json({ error: 'Course not found' });
    }

    console.log('Course found:', course.title);

    // Check for existing enrollment
    const existingEnrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId
        }
      }
    });

    if (existingEnrollment) {
      console.log('User already enrolled, returning existing enrollment');
      // Return the existing enrollment instead of an error
      return res.status(200).json({
        id: existingEnrollment.id,
        userId: existingEnrollment.userId,
        courseId: existingEnrollment.courseId,
        enrolledAt: existingEnrollment.enrolledAt,
        message: 'Already enrolled in this course'
      });
    }

    console.log('Creating enrollment...');
    console.log('Enrollment data:', { userId, courseId });
    
    // Verify user exists
    const userExists = await prisma.user.findUnique({
      where: { id: userId }
    });
    
    if (!userExists) {
      console.error('User not found:', userId);
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Verify course exists
    if (!course) {
      console.error('Course not found:', courseId);
      return res.status(404).json({ error: 'Course not found' });
    }
    
    const enrollment = await prisma.enrollment.create({
      data: {
        userId,
        courseId
      }
    });

    console.log('✅ Enrollment created successfully:', {
      id: enrollment.id,
      userId: enrollment.userId,
      courseId: enrollment.courseId,
      enrolledAt: enrollment.enrolledAt
    });
    
    res.status(201).json({
      id: enrollment.id,
      userId: enrollment.userId,
      courseId: enrollment.courseId,
      enrolledAt: enrollment.enrolledAt
    });
  } catch (error: any) {
    console.error('Error enrolling in course:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      meta: error.meta,
      stack: error.stack
    });
    
    // Provide more specific error messages
    if (error.code === 'P2002') {
      return res.status(400).json({ 
        error: 'Already enrolled in this course',
        message: 'You are already enrolled in this course'
      });
    }
    
    if (error.code === 'P2003') {
      return res.status(400).json({ 
        error: 'Invalid course or user',
        message: 'The course or user does not exist'
      });
    }
    
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message,
      code: error.code
    });
  }
});

// Get user's enrolled courses
router.get('/user/enrolled', authenticate, async (req: AuthRequest, res) => {
  try {
    const enrollments = await prisma.enrollment.findMany({
      where: { userId: req.userId! },
      include: {
        course: {
          include: {
            instructor: {
              select: {
                id: true,
                name: true
              }
            },
            _count: {
              select: {
                lessons: true
              }
            }
          }
        }
      },
      orderBy: {
        enrolledAt: 'desc'
      }
    });

    res.json(enrollments.map(e => e.course));
  } catch (error) {
    console.error('Error fetching enrolled courses:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

