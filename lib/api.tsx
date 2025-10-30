import axiosInstance from './axios'
import { Alert } from './alert'
import { AxiosError } from 'axios'

export interface ApiResponse<T = any> {
  data: T
  message?: string
  success?: boolean
}

export interface PaginatedResponse<T = any> {
  data: T[]
  page: {
    total: number
    current: number
    pageSize: number
  }
}

export async function apiRequest<T = any>(
  method: 'get' | 'post' | 'put' | 'patch' | 'delete',
  url: string,
  data?: any,
  config?: any
): Promise<T> {
  try {
    const response = await axiosInstance.request<ApiResponse<T>>({
      method,
      url,
      data,
      ...config,
    })
    
    return response.data.data
  } catch (error) {
    const axiosError = error as AxiosError<ApiResponse>
    const message = axiosError.response?.data?.message || 'An error occurred'
    Alert.error('Error', message)
    throw error
  }
}

export const api = {
  get: <T = any>(url: string, config?: any) => apiRequest<T>('get', url, undefined, config),
  post: <T = any>(url: string, data?: any, config?: any) => apiRequest<T>('post', url, data, config),
  put: <T = any>(url: string, data?: any, config?: any) => apiRequest<T>('put', url, data, config),
  patch: <T = any>(url: string, data?: any, config?: any) => apiRequest<T>('patch', url, data, config),
  delete: <T = any>(url: string, config?: any) => apiRequest<T>('delete', url, undefined, config),
}

