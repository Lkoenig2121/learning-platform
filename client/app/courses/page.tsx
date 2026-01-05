'use client'

import { useEffect, useState } from 'react'
import { getCourses, getProgressOverview } from '@/lib/api'
import { useAuth } from '@/contexts/AuthContext'
import CourseCard from '@/components/CourseCard'

export default function CoursesPage() {
  const { user } = useAuth()
  const [courses, setCourses] = useState<any[]>([])
  const [progressOverview, setProgressOverview] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCourses()
  }, [user])

  const loadCourses = async () => {
    try {
      console.log('🔄 Loading courses from API...')
      const [coursesData, progressData] = await Promise.all([
        getCourses(),
        user ? getProgressOverview().catch(() => []) : Promise.resolve([])
      ])
      console.log('✅ Courses loaded:', coursesData)
      console.log('📊 Progress loaded:', progressData)
      setCourses(coursesData || [])
      setProgressOverview(progressData || [])
    } catch (error: any) {
      console.error('❌ Error loading courses:', error)
      console.error('Error message:', error.message)
      console.error('Error response:', error.response?.data)
      console.error('Error URL:', error.config?.url)
      setCourses([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">All Courses</h1>

      {loading ? (
        <div className="text-center py-12">Loading courses...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course: any) => {
            const courseProgress = progressOverview.find((p: any) => p.courseId === course.id)
            const isCompleted = courseProgress?.completed === true
            return (
              <CourseCard 
                key={course.id} 
                course={course} 
                isCompleted={isCompleted}
              />
            )
          })}
        </div>
      )}

      {!loading && courses.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No courses available yet.</p>
        </div>
      )}
    </div>
  )
}

