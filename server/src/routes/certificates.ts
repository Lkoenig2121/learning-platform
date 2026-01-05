import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, AuthRequest } from '../middleware/auth.js';
import { generateCertificate } from '../utils/certificate.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get certificate for a course
router.get('/course/:courseId', authenticate, async (req: AuthRequest, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.userId!;

    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId
        }
      },
      include: {
        course: true,
        user: true
      }
    });

    if (!enrollment) {
      return res.status(404).json({ error: 'Not enrolled in this course' });
    }

    if (!enrollment.completedAt) {
      return res.status(400).json({ error: 'Course not completed yet' });
    }

    let certificate = await prisma.certificate.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId
        }
      }
    });

    // Generate certificate if it doesn't exist
    if (!certificate) {
      const certificateUrl = await generateCertificate(
        enrollment.user.name,
        enrollment.course.title,
        enrollment.completedAt
      );

      certificate = await prisma.certificate.create({
        data: {
          userId,
          courseId,
          certificateUrl: `http://localhost:${process.env.PORT || 5001}${certificateUrl}`
        }
      });
    }

    res.json(certificate);
  } catch (error) {
    console.error('Error fetching certificate:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all user certificates
router.get('/user', authenticate, async (req: AuthRequest, res) => {
  try {
    const certificates = await prisma.certificate.findMany({
      where: { userId: req.userId! },
      include: {
        course: {
          select: {
            id: true,
            title: true,
            description: true,
            thumbnail: true
          }
        }
      },
      orderBy: {
        issuedAt: 'desc'
      }
    });

    res.json(certificates);
  } catch (error) {
    console.error('Error fetching certificates:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

