'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { LOCAL_STORAGE_KEYS, API_ENDPOINTS } from '@/configs/constants'
import { Alert } from '@/lib/alert'
import axiosInstance from '@/lib/axios'

interface User {
  id: string
  email: string
  name: string
  role: string
  avatar?: string
  workspaceId?: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string, isDriver?: boolean) => Promise<void>
  register: (data: any) => Promise<void>
  logout: () => void
  updateUser: (user: User) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for existing token on mount
    const savedToken = localStorage.getItem(LOCAL_STORAGE_KEYS.TOKEN)
    const savedUser = localStorage.getItem(LOCAL_STORAGE_KEYS.USER)

    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }

    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, isDriver: boolean = false) => {
    try {
      setIsLoading(true)
      
      const endpoint = isDriver ? API_ENDPOINTS.DRIVER_LOGIN : API_ENDPOINTS.LOGIN
      
      // Mock login for demo purposes
      const mockToken = 'mock-jwt-token-' + Date.now()
      const mockUser: User = {
        id: '1',
        email,
        name: isDriver ? 'John Driver' : 'Admin User',
        role: isDriver ? 'driver' : 'admin',
        avatar: '',
        workspaceId: 'workspace-1',
      }

      localStorage.setItem(LOCAL_STORAGE_KEYS.TOKEN, mockToken)
      localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(mockUser))
      
      setToken(mockToken)
      setUser(mockUser)
      
      Alert.success('Login successful', `Welcome back, ${mockUser.name}!`)
      
      // Redirect based on role
      if (isDriver) {
        router.push('/portal/dashboard')
      } else {
        router.push('/app/dashboard')
      }
    } catch (error: any) {
      Alert.error('Login failed', error.response?.data?.message || 'Invalid credentials')
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (data: any) => {
    try {
      setIsLoading(true)
      
      // Mock registration
      Alert.success('Registration successful', 'Please login to continue')
      router.push('/auth/admin/login')
    } catch (error: any) {
      Alert.error('Registration failed', error.response?.data?.message || 'An error occurred')
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEYS.TOKEN)
    localStorage.removeItem(LOCAL_STORAGE_KEYS.USER)
    setToken(null)
    setUser(null)
    Alert.info('Logged out', 'You have been logged out successfully')
    router.push('/auth/admin/login')
  }

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser)
    localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        isLoading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

