'use client'

import Link from 'next/link'

interface CourseCardProps {
  course: {
    id: string
    title: string
    description: string
    thumbnail?: string
    instructor: {
      name: string
    }
    _count: {
      lessons: number
      enrollments: number
    }
  }
  isCompleted?: boolean
}

// Get placeholder image based on course title
const getPlaceholderImage = (title: string): string => {
  const images: { [key: string]: string } = {
    'Web Development': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop',
    'Python': 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop',
    'Data Science': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
    'React': 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
    'Machine Learning': 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop',
  }
  
  for (const [key, url] of Object.entries(images)) {
    if (title.includes(key)) {
      return url
    }
  }
  
  // Default placeholder
  return `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop`
}

export default function CourseCard({ course, isCompleted = false }: CourseCardProps) {
  const imageUrl = course.thumbnail 
    ? (course.thumbnail.startsWith('http') ? course.thumbnail : `http://localhost:5001${course.thumbnail}`)
    : getPlaceholderImage(course.title)

  return (
    <Link href={`/courses/${course.id}`}>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer h-full flex flex-col group transform hover:-translate-y-2">
        <div className="relative h-56 w-full flex-shrink-0 overflow-hidden">
          {/* Completion Badge - Above the image */}
          {isCompleted && (
            <div className="absolute top-4 left-4 z-20">
              <div className="flex items-center gap-2 px-4 py-2 bg-green-500 rounded-full shadow-2xl border-3 border-white backdrop-blur-sm">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-white font-bold text-sm">Complete</span>
              </div>
            </div>
          )}
          <img
            src={imageUrl}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              // Fallback to gradient if image fails to load
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
              const parent = target.parentElement
              if (parent) {
                parent.innerHTML = `<div class="h-full w-full bg-gradient-to-br from-primary-400 via-purple-500 to-pink-500 flex items-center justify-center"><span class="text-white text-5xl font-bold drop-shadow-lg">${course.title.charAt(0)}</span></div>`
              }
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-800 shadow-lg z-10">
            {course._count.lessons} {course._count.lessons === 1 ? 'Lesson' : 'Lessons'}
          </div>
        </div>
        <div className="p-6 flex-1 flex flex-col bg-gradient-to-b from-white to-gray-50">
          <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">{course.title}</h3>
          <p className="text-gray-600 mb-4 line-clamp-3 flex-1 text-sm leading-relaxed">{course.description}</p>
          <div className="flex items-center justify-between pt-4 border-t border-gray-200 mt-auto">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-sm">
                {course.instructor.name.charAt(0)}
              </div>
              <span className="text-sm text-gray-600 font-medium">{course.instructor.name}</span>
            </div>
            <div className="flex items-center gap-1 text-primary-600 group-hover:gap-2 transition-all">
              <span className="text-sm font-semibold">View Course</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
