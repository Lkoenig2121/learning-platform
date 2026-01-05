'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getCourses } from '@/lib/api'
import CourseCard from '@/components/CourseCard'

export default function Home() {
  const [courses, setCourses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCourses()
  }, [])

  const loadCourses = async () => {
    try {
      console.log('Loading courses from API...')
      const data = await getCourses()
      console.log('Courses loaded:', data)
      console.log('Number of courses:', data?.length || 0)
      setCourses(data || [])
    } catch (error: any) {
      console.error('Error loading courses:', error)
      console.error('Error details:', error.response?.data || error.message)
      console.error('Error URL:', error.config?.url || 'unknown')
      setCourses([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Learning Platform
        </h1>
        <p className="text-xl text-gray-600">
          Discover courses, learn new skills, and earn certificates
        </p>
      </div>

      {loading ? (
        <div className="text-center py-12">Loading courses...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course: any) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          {courses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No courses available yet.</p>
              <Link
                href="/courses/create"
                className="mt-4 inline-block bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition"
              >
                Create Your First Course
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  )
}

