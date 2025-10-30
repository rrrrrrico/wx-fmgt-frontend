import axios from 'axios'
import axiosRetry from 'axios-retry'
import { ENV } from '@/configs/environments'
import { LOCAL_STORAGE_KEYS } from '@/configs/constants'

// Create axios instance
const axiosInstance = axios.create({
  baseURL: ENV.API_HOST,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Configure axios-retry
axiosRetry(axiosInstance, {
  retries: 3,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error) => {
    return axiosRetry.isNetworkOrIdempotentRequestError(error) ||
      (error.response?.status !== undefined && error.response?.status >= 500)
  },
})

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // Add token to headers
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem(LOCAL_STORAGE_KEYS.TOKEN)
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      
      // Add locale header
      const locale = localStorage.getItem(LOCAL_STORAGE_KEYS.LOCALE) || 'en'
      config.headers['X-Locale'] = locale
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      // Don't redirect for login/register endpoints
      const url = error.config?.url || ''
      if (!url.includes('/login') && !url.includes('/register')) {
        if (typeof window !== 'undefined') {
          localStorage.removeItem(LOCAL_STORAGE_KEYS.TOKEN)
          localStorage.removeItem(LOCAL_STORAGE_KEYS.USER)
          window.location.href = '/auth/admin/login'
        }
      }
    }
    
    return Promise.reject(error)
  }
)

export default axiosInstance

