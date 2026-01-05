import { createCanvas, loadImage, registerFont } from 'canvas';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure certificates directory exists
const certificatesDir = path.join(__dirname, '../../certificates');
if (!fs.existsSync(certificatesDir)) {
  fs.mkdirSync(certificatesDir, { recursive: true });
}

export async function generateCertificate(
  studentName: string,
  courseTitle: string,
  completedAt: Date
): Promise<string> {
  const width = 1200;
  const height = 800;

  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // White content area
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(50, 50, width - 100, height - 100);

  // Border
  ctx.strokeStyle = '#667eea';
  ctx.lineWidth = 10;
  ctx.strokeRect(50, 50, width - 100, height - 100);

  // Title
  ctx.fillStyle = '#667eea';
  ctx.font = 'bold 48px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Certificate of Completion', width / 2, 150);

  // This is to certify
  ctx.fillStyle = '#333333';
  ctx.font = '28px Arial';
  ctx.fillText('This is to certify that', width / 2, 250);

  // Student name
  ctx.fillStyle = '#667eea';
  ctx.font = 'bold 36px Arial';
  ctx.fillText(studentName, width / 2, 320);

  // Course title
  ctx.fillStyle = '#333333';
  ctx.font = '24px Arial';
  ctx.fillText('has successfully completed the course', width / 2, 380);
  ctx.fillText(courseTitle, width / 2, 420);

  // Date
  ctx.fillStyle = '#666666';
  ctx.font = '20px Arial';
  const dateStr = completedAt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  ctx.fillText(`Completed on ${dateStr}`, width / 2, 500);

  // Signature line
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 150, 650);
  ctx.lineTo(width / 2 + 150, 650);
  ctx.stroke();

  ctx.fillStyle = '#666666';
  ctx.font = '18px Arial';
  ctx.fillText('Instructor Signature', width / 2, 680);

  // Generate filename
  const filename = `certificate-${Date.now()}.png`;
  const filepath = path.join(certificatesDir, filename);

  // Save certificate
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(filepath, buffer);

  return `/certificates/${filename}`;
}

