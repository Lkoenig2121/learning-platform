'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { getCourse, enrollInCourse, getCourseProgress } from '@/lib/api'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

export default function CoursePage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [course, setCourse] = useState<any>(null)
  const [progress, setProgress] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [enrolling, setEnrolling] = useState(false)
  const [error, setError] = useState<string>('')
  const [currentPage, setCurrentPage] = useState(0)
  const lessonsPerPage = 3

  useEffect(() => {
    if (params.id) {
      loadCourse()
    }
  }, [params.id])

  // Keyboard navigation for pagination
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!course?.lessons) return
      
      const totalPages = Math.ceil(course.lessons.length / lessonsPerPage)
      
      if (e.key === 'ArrowLeft' && currentPage > 0) {
        setCurrentPage(prev => prev - 1)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else if (e.key === 'ArrowRight' && currentPage < totalPages - 1) {
        setCurrentPage(prev => prev + 1)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [currentPage, course?.lessons])

  const loadCourse = async (forceRefresh = false) => {
    try {
      setError(''); // Clear any previous errors
      console.log('🔄 Loading course with ID:', params.id);
      // Add cache-busting parameter if force refresh
      const courseData = forceRefresh 
        ? await getCourse(`${params.id}?_t=${Date.now()}`)
        : await getCourse(params.id as string)
      
      console.log('📚 Course data loaded:', {
        id: courseData.id,
        title: courseData.title,
        isEnrolled: courseData.isEnrolled,
        userId: user?.id,
        userEmail: user?.email,
        forceRefresh,
        hasLessons: !!courseData.lessons,
        lessonCount: courseData.lessons?.length || 0
      })
      
      if (!courseData || !courseData.id) {
        console.error('❌ Invalid course data received:', courseData);
        setError('Course data is invalid');
        setLoading(false);
        return;
      }
      
      // Create a new object to ensure React detects the state change
      setCourse({ ...courseData })
      // Reset to first page when course changes
      setCurrentPage(0)

      if (user) {
        try {
          const progressData = await getCourseProgress(params.id as string)
          setProgress([...progressData]) // Create new array reference
          console.log('✅ Progress loaded:', progressData)
        } catch (err: any) {
          console.log('⚠️ Not enrolled or no progress:', err.response?.data?.error || err.message)
          // Not enrolled or no progress yet - clear progress
          setProgress([])
        }
      } else {
        setProgress([])
      }
    } catch (error: any) {
      console.error('❌ Error loading course:', error);
      console.error('Error details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        courseId: params.id
      });
      
      if (error.response?.status === 404) {
        setError(`Course not found. The course ID "${params.id}" does not exist.`);
      } else {
        setError(error.response?.data?.error || error.message || 'Failed to load course');
      }
    } finally {
      setLoading(false)
    }
  }

  const handleEnroll = async () => {
    if (!user) {
      router.push('/login')
      return
    }

    setEnrolling(true)
    try {
      console.log('📝 Enrolling in course:', params.id)
      console.log('👤 Current user:', user.email, user.id)
      const enrollmentResult = await enrollInCourse(params.id as string)
      console.log('✅ Enrollment successful:', enrollmentResult)
      
      // Force reload course data to update enrollment status
      console.log('🔄 Reloading course data after enrollment...')
      
      // Add a small delay to ensure the enrollment is committed to the database
      await new Promise(resolve => setTimeout(resolve, 300))
      
      // Force reload course data with cache-busting
      await loadCourse(true)
      
      // Show success message
      alert('Successfully enrolled in the course! You can now access all lessons.')
    } catch (error: any) {
      console.error('❌ Enrollment error:', error)
      console.error('Error response:', error.response?.data)
      const errorMessage = error.response?.data?.error || error.message || 'Failed to enroll'
      const errorStatus = error.response?.status
      
      // If token is invalid, redirect to login
      if (errorMessage.includes('token') || errorStatus === 401) {
        // Clear invalid token
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        alert('Your session has expired. Please log in again.')
        router.push('/login')
        return
      }
      
      // If already enrolled (200 status), reload the course
      if (errorMessage.includes('Already enrolled') || errorStatus === 200) {
        console.log('ℹ️ User already enrolled, reloading course data...')
        // Force reload
        setCourse(null)
        setProgress([])
        await new Promise(resolve => setTimeout(resolve, 100))
        await loadCourse()
        // Don't show an error, just silently update the UI
        return
      }
      
      alert(errorMessage)
    } finally {
      setEnrolling(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p className="font-semibold mb-2">Error loading course:</p>
          <p>{error}</p>
        </div>
        <button
          onClick={() => router.push('/')}
          className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition"
        >
          Back to Home
        </button>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-lg text-gray-600 mb-4">Course not found</p>
          <p className="text-sm text-gray-500 mb-4">Course ID: {params.id}</p>
          <button
            onClick={() => router.push('/')}
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  // Check enrollment: use the isEnrolled flag from API, or check if we have progress data
  // If we have progress data, we're definitely enrolled
  // Also check course.isEnrolled flag from the API
  const isEnrolled = course.isEnrolled === true || progress.length > 0
  
  // Calculate progress percentage
  const completedLessons = progress.filter((p: any) => p.progress.completed).length
  const totalLessons = course.lessons?.length || 0
  const progressPercent = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0
  
  console.log('📊 Enrollment check for course:', course?.id, {
    courseIsEnrolled: course.isEnrolled,
    progressLength: progress.length,
    finalIsEnrolled: isEnrolled,
    courseId: course?.id,
    courseTitle: course?.title,
    userId: user?.id,
    userEmail: user?.email,
    progressPercent: Math.round(progressPercent),
    totalLessons,
    completedLessons
  })

  const courseImage = course.thumbnail 
    ? (course.thumbnail.startsWith('http') ? course.thumbnail : `http://localhost:5001${course.thumbnail}`)
    : null

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Hero Section with Image */}
      <div className="relative h-96 w-full overflow-hidden">
        {courseImage ? (
          <img
            src={courseImage}
            alt={course.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-500 via-purple-500 to-pink-500" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="container mx-auto">
            <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">{course.title}</h1>
            <p className="text-xl text-gray-200 mb-6 max-w-3xl drop-shadow">
              {course.description}
            </p>
            <div className="flex items-center gap-6 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold border-2 border-white/30">
                  {course.instructor.name.charAt(0)}
                </div>
                <span className="text-gray-200 font-medium">{course.instructor.name}</span>
              </div>
              <div className="h-6 w-px bg-white/30" />
              <div className="flex items-center gap-2 text-gray-200">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span>{course._count.lessons} Lessons</span>
              </div>
              {isEnrolled && progressPercent > 0 && progressPercent < 100 && (
                <>
                  <div className="h-6 w-px bg-white/30" />
                  <div className="flex items-center gap-3">
                    <div className="relative w-16 h-16">
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          stroke="rgba(255,255,255,0.3)"
                          strokeWidth="6"
                          fill="none"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          stroke="white"
                          strokeWidth="6"
                          fill="none"
                          strokeDasharray={`${2 * Math.PI * 28}`}
                          strokeDashoffset={`${2 * Math.PI * 28 * (1 - progressPercent / 100)}`}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">{Math.round(progressPercent)}%</span>
                      </div>
                    </div>
                    <span className="text-gray-200 text-sm font-medium">In Progress</span>
                  </div>
                </>
              )}
              {isEnrolled && progressPercent === 100 && (
                <>
                  <div className="h-6 w-px bg-white/30" />
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 bg-green-500/90 backdrop-blur-sm rounded-full border-2 border-white/30">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-white font-bold text-sm">Complete</span>
                    </div>
                  </div>
                </>
              )}
            </div>
            {!isEnrolled && (
              <button
                onClick={handleEnroll}
                disabled={enrolling}
                className="bg-white text-primary-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl disabled:opacity-50"
              >
                {enrolling ? 'Enrolling...' : 'Enroll Now'}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 -mt-20 relative z-10">
        {/* Enrollment Banner - Show if not enrolled */}
        {!isEnrolled && user && (
          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Ready to start learning?</h3>
                <p className="text-blue-700">Enroll in this course to access all lessons and track your progress.</p>
              </div>
              <button
                onClick={handleEnroll}
                disabled={enrolling}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {enrolling ? 'Enrolling...' : 'Enroll in Course'}
              </button>
            </div>
          </div>
        )}

        {/* Not logged in message */}
        {!user && (
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-yellow-900 mb-2">Sign in to enroll</h3>
                <p className="text-yellow-700">Please log in to enroll in this course and start learning.</p>
              </div>
              <Link
                href="/login"
                className="bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-all transform hover:scale-105 shadow-lg whitespace-nowrap"
              >
                Sign In
              </Link>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-sm">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Course Lessons</h2>
              <p className="text-gray-600">Progress through each lesson to complete the course</p>
            </div>
            {(user?.role === 'instructor' || user?.role === 'admin') && course.instructorId === user.id && (
              <Link
                href={`/courses/${course.id}/lessons/create`}
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-full hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                + Add Lesson
              </Link>
            )}
          </div>
          
          {/* Paginated Lessons */}
          {(() => {
            const totalPages = Math.ceil((course.lessons?.length || 0) / lessonsPerPage)
            const startIndex = currentPage * lessonsPerPage
            const endIndex = startIndex + lessonsPerPage
            const currentLessons = course.lessons?.slice(startIndex, endIndex) || []
            const isFirstPage = currentPage === 0
            const isLastPage = currentPage === totalPages - 1

            return (
              <>
                <div className="space-y-3">
                  {currentLessons.map((lesson: any, relativeIndex: number) => {
                    const index = startIndex + relativeIndex
              const lessonProgress = progress.find((p: any) => p.lesson.id === lesson.id)
              const previousLesson = index > 0 ? course.lessons[index - 1] : null
              const previousProgress = previousLesson ? progress.find((p: any) => p.lesson.id === previousLesson.id) : null
              
              // First lesson is never locked if enrolled
              // Other lessons are locked if previous lesson is not completed
              const isLocked = !isEnrolled ? true : (index > 0 && (!previousProgress || !previousProgress.progress.completed))
              
              console.log(`📖 Lesson ${index + 1} (${lesson.title}):`, {
                lessonId: lesson.id,
                courseId: course.id,
                isEnrolled,
                isLocked,
                hasProgress: !!lessonProgress,
                previousCompleted: previousProgress?.progress.completed,
                index,
                isFirstLesson: index === 0
              })

              return (
                <div
                  key={lesson.id}
                  className={`group relative rounded-xl p-6 transition-all duration-300 ${
                    isLocked 
                      ? 'bg-gray-50 border-2 border-gray-200 opacity-60' 
                      : 'bg-gradient-to-r from-white to-gray-50 border-2 border-transparent hover:border-primary-200 hover:shadow-lg hover:-translate-y-1'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-5 flex-1">
                      <div className={`relative w-14 h-14 rounded-xl flex items-center justify-center font-bold text-lg shadow-lg ${
                        isLocked
                          ? 'bg-gray-300 text-gray-500'
                          : lessonProgress?.progress.completed
                          ? 'bg-gradient-to-br from-green-400 to-emerald-600 text-white'
                          : 'bg-gradient-to-br from-primary-500 to-primary-600 text-white'
                      }`}>
                        {lessonProgress?.progress.completed ? (
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          lesson.order
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className={`text-lg font-bold mb-1 ${
                          isLocked ? 'text-gray-400' : 'text-gray-900 group-hover:text-primary-600'
                        }`}>
                          {lesson.title}
                        </h3>
                        {lesson.description && (
                          <p className={`text-sm ${
                            isLocked ? 'text-gray-400' : 'text-gray-600'
                          }`}>
                            {lesson.description}
                          </p>
                        )}
                        {lesson.duration && (
                          <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {lesson.duration} min
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {lessonProgress?.progress.completed && (
                        <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                          ✓ Completed
                        </span>
                      )}
                      {isLocked ? (
                        <div className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-500 rounded-full text-sm font-medium">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                          Locked
                        </div>
                      ) : (
                        <Link
                          href={`/lessons/${lesson.id}`}
                          className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-full font-semibold hover:from-primary-700 hover:to-primary-800 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 inline-block text-center"
                          onClick={(e) => {
                            e.stopPropagation()
                          }}
                        >
                          {lessonProgress?.progress.completed ? 'Review' : 'Start'}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
                  )
                  })}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                    <button
                      onClick={() => {
                        setCurrentPage(prev => Math.max(0, prev - 1))
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }}
                      disabled={isFirstPage}
                      className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-300"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                      Previous
                    </button>

                    <div className="flex items-center gap-2">
                      {Array.from({ length: totalPages }, (_, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setCurrentPage(i)
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                          }}
                          className={`w-2 h-2 rounded-full transition ${
                            i === currentPage
                              ? 'bg-primary-600 w-8'
                              : 'bg-gray-300 hover:bg-gray-400'
                          }`}
                          aria-label={`Go to page ${i + 1}`}
                        />
                      ))}
                    </div>

                    <div className="text-sm text-gray-600 font-medium">
                      Page {currentPage + 1} of {totalPages}
                    </div>

                    <button
                      onClick={() => {
                        setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }}
                      disabled={isLastPage}
                      className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-300"
                    >
                      Next
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                )}
              </>
            )
          })()}
        </div>
      </div>
    </div>
  )
}

