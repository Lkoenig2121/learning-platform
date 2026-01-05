'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { getEnrolledCourses, getUserCertificates, getProgressOverview } from '@/lib/api'
import Link from 'next/link'

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([])
  const [certificates, setCertificates] = useState<any[]>([])
  const [progressOverview, setProgressOverview] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
    } else if (user) {
      loadData()
    }
  }, [user, authLoading])

  const loadData = async () => {
    try {
      const [courses, certs, progress] = await Promise.all([
        getEnrolledCourses(),
        getUserCertificates(),
        getProgressOverview()
      ])
      setEnrolledCourses(courses)
      setCertificates(certs)
      setProgressOverview(progress)
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (authLoading || loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const completedCourses = progressOverview.filter((p: any) => p.completed)

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Welcome back, {user.name}!
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">My Courses</h2>
          {enrolledCourses.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <p className="text-gray-500 mb-4">You haven't enrolled in any courses yet.</p>
              <Link
                href="/"
                className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition"
              >
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {enrolledCourses.map((course) => {
                const courseProgress = progressOverview.find((p: any) => p.courseId === course.id)
                const progressPercent = courseProgress?.progress || 0
                
                return (
                  <Link
                    key={course.id}
                    href={`/courses/${course.id}`}
                    className="block bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{course.title}</h3>
                        <p className="text-gray-600 mb-2">{course.description}</p>
                        {courseProgress && (
                          <div className="mt-3">
                            {progressPercent === 100 ? (
                              <div className="flex items-center gap-2">
                                <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  <span className="text-sm font-semibold">Complete</span>
                                </div>
                              </div>
                            ) : progressPercent > 0 && progressPercent < 100 ? (
                              <div className="flex items-center gap-2">
                                <div className="flex-1 bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-primary-600 h-2 rounded-full transition-all"
                                    style={{ width: `${progressPercent}%` }}
                                  />
                                </div>
                                <span className="text-sm font-medium text-gray-700">
                                  {Math.round(progressPercent)}%
                                </span>
                              </div>
                            ) : null}
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Completed Courses</h2>
            {completedCourses.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <p className="text-gray-500">You haven't completed any courses yet.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Complete all lessons in a course to mark it as completed!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {completedCourses.map((progress: any) => (
                  <Link
                    key={progress.courseId}
                    href={`/courses/${progress.courseId}`}
                    className="block bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg shadow p-6 hover:shadow-lg transition"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <h3 className="text-xl font-semibold text-gray-900">{progress.courseTitle}</h3>
                        </div>
                        <p className="text-sm text-gray-600">
                          {progress.completedLessons} of {progress.totalLessons} lessons completed
                        </p>
                      </div>
                      <div className="flex items-center justify-center w-16 h-16 bg-green-500 rounded-full">
                        <span className="text-white font-bold text-lg">100%</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">My Certificates</h2>
            {certificates.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <p className="text-gray-500">You haven't earned any certificates yet.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Complete courses to earn certificates!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="bg-white rounded-lg shadow p-6"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {cert.course.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-4">
                      Issued on {new Date(cert.issuedAt).toLocaleDateString()}
                    </p>
                    {cert.certificateUrl && (
                      <a
                        href={`http://localhost:5001${cert.certificateUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700"
                      >
                        View Certificate →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
