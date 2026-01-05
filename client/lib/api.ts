import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'

console.log('🌐 API URL:', API_URL)

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests and prevent caching for course data
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    // Add cache-busting for course-related endpoints
    if (config.url?.includes('/courses/') && !config.url?.includes('/enroll')) {
      config.params = {
        ...config.params,
        _t: Date.now() // Add timestamp to prevent caching
      }
    }
  }
  return config
})

// Handle 401 errors (invalid token)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      // Clear invalid token
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      // Dispatch custom event to notify AuthContext
      window.dispatchEvent(new Event('storage'))
      // Only redirect if we're not already on login/register page
      if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/register')) {
        // Use a small delay to allow state updates
        setTimeout(() => {
          window.location.href = '/login'
        }, 100)
      }
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  register: async (data: { email: string; password: string; name: string; role?: string }) => {
    const response = await api.post('/auth/register', data)
    return response.data
  },
  login: async (data: { email: string; password: string }) => {
    const response = await api.post('/auth/login', data)
    if (response.data.token) {
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.user))
    }
    return response.data
  },
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },
  getCurrentUser: async () => {
    const response = await api.get('/auth/me')
    return response.data
  },
}

// Courses API
export const getCourses = async () => {
  try {
    const response = await api.get('/courses')
    return response.data
  } catch (error: any) {
    console.error('API Error:', error.response?.data || error.message)
    throw error
  }
}

export const getCourse = async (id: string) => {
  // Remove cache-busting parameter if it exists in the id
  const courseId = id.split('?')[0]
  const response = await api.get(`/courses/${courseId}`, {
    params: {
      _t: Date.now() // Always add timestamp to prevent caching
    }
  })
  return response.data
}

export const createCourse = async (data: { title: string; description: string; thumbnail?: string }) => {
  const response = await api.post('/courses', data)
  return response.data
}

export const enrollInCourse = async (courseId: string) => {
  const response = await api.post(`/courses/${courseId}/enroll`)
  return response.data
}

export const getEnrolledCourses = async () => {
  const response = await api.get('/courses/user/enrolled')
  return response.data
}

// Lessons API
export const getLessons = async (courseId: string) => {
  const response = await api.get(`/lessons/course/${courseId}`)
  return response.data
}

export const getLesson = async (id: string) => {
  const response = await api.get(`/lessons/${id}`)
  return response.data
}

export const createLesson = async (data: {
  courseId: string
  title: string
  description?: string
  content: string
  videoUrl?: string
  order: number
  duration?: number
}) => {
  const response = await api.post('/lessons', data)
  return response.data
}

// Progress API
export const updateProgress = async (lessonId: string, data: { progress?: number; completed?: boolean }) => {
  const response = await api.post(`/progress/lesson/${lessonId}`, data)
  return response.data
}

export const getCourseProgress = async (courseId: string) => {
  const response = await api.get(`/progress/course/${courseId}`)
  return response.data
}

export const getProgressOverview = async () => {
  const response = await api.get('/progress/overview')
  return response.data
}

// Certificates API
export const getCertificate = async (courseId: string) => {
  const response = await api.get(`/certificates/course/${courseId}`)
  return response.data
}

export const getUserCertificates = async () => {
  const response = await api.get('/certificates/user')
  return response.data
}

// Upload API
export const uploadFile = async (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  const response = await api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return response.data
}

export default api

